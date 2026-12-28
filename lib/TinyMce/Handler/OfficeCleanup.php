<?php

namespace FriendsOfRedaxo\TinyMce\Handler;

use FriendsOfRedaxo\TinyMce\Utils\OfficeCleaner;
use rex;
use rex_addon;
use rex_article_cache;
use rex_extension;
use rex_extension_point;
use rex_sql;
use rex_yform_manager_table;
use Throwable;

use function count;
use function in_array;
use function is_array;
use function is_numeric;
use function is_string;

/**
 * Server side of the Word cleanup: removes Word leftovers when slices or YForm datasets are saved
 * (see Utils\OfficeCleaner). Covers HTML that bypasses the editor plugin: imports, API, values saved by other
 * editors, old content opened and saved again. JSON values (MForm, MBlock, builder) are cleaned per string.
 *
 * Switch: paste settings "Word-Reste beim Speichern entfernen" (cleanpaste_settings.clean_on_save, default on).
 * Existing content: `php bin/console tinymce:clean-office --dry-run`.
 */
final class OfficeCleanup
{
    /** YForm field types that hold text (others such as e-mail, date, relation are skipped) */
    private const TEXT_DB_TYPES = ['text', 'mediumtext', 'longtext'];

    public static function register(): void
    {
        if (!self::enabled()) {
            return;
        }
        rex_extension::register(['SLICE_ADDED', 'SLICE_UPDATED'], static function (rex_extension_point $ep): void {
            $sliceId = $ep->getParam('slice_id');
            if (!is_numeric($sliceId) || !self::cleanSlice((int) $sliceId)) {
                return;
            }
            $article = $ep->getParam('article_id');
            $clang = $ep->getParam('clang');
            if (is_numeric($article)) {
                rex_article_cache::delete((int) $article, is_numeric($clang) ? (int) $clang : null);
            }
        });
        // early, so that other handlers (search index, plain text copies) see the cleaned value
        rex_extension::register(['YFORM_DATA_ADDED', 'YFORM_DATA_UPDATED'], static function (rex_extension_point $ep): void {
            $table = $ep->getParam('table');
            $id = $ep->getParam('data_id');
            if ($table instanceof rex_yform_manager_table && is_numeric($id)) {
                self::cleanRow($table->getTableName(), self::textColumns($table), (int) $id);
            }
        }, rex_extension::EARLY);
    }

    public static function enabled(): bool
    {
        $settings = rex_addon::get('tinymce')->getConfig('cleanpaste_settings', []);
        $settings = is_array($settings) ? $settings : [];

        return (bool) ($settings['strip_ms_office'] ?? true) && (bool) ($settings['clean_on_save'] ?? true);
    }

    /** true if the slice was changed (or would be, with $dryRun) */
    public static function cleanSlice(int $sliceId, bool $dryRun = false): bool
    {
        if (self::skipsSlice($sliceId)) {
            return false;
        }
        $columns = array_map(static fn (int $i): string => 'value' . $i, range(1, 20));

        return self::cleanRow(rex::getTable('article_slice'), $columns, $sliceId, $dryRun);
    }

    /** true if the slice belongs to an article whose template is excluded in the settings (e.g. newsletters) */
    private static function skipsSlice(int $sliceId): bool
    {
        $settings = rex_addon::get('tinymce')->getConfig('cleanpaste_settings', []);
        $skip = [];
        foreach (is_array($settings) && is_array($settings['clean_skip_templates'] ?? null) ? $settings['clean_skip_templates'] : [] as $id) {
            if (is_numeric($id)) {
                $skip[] = (int) $id;
            }
        }
        if ([] === $skip) {
            return false;
        }
        try {
            $rows = rex_sql::factory()->getArray(
                'SELECT a.template_id FROM ' . rex::getTable('article_slice') . ' s JOIN ' . rex::getTable('article') . ' a ON a.id = s.article_id AND a.clang_id = s.clang_id WHERE s.id = ?',
                [$sliceId],
            );
        } catch (Throwable) {
            return true;
        }

        return 1 !== count($rows) || in_array((int) $rows[0]['template_id'], $skip, true);
    }

    /**
     * Cleans the given columns of one row – only with UPDATE (tables may have delete triggers).
     *
     * @param list<string> $columns
     */
    public static function cleanRow(string $table, array $columns, int $id, bool $dryRun = false): bool
    {
        if ([] === $columns || $id < 1) {
            return false;
        }
        try {
            $sql = rex_sql::factory();
            $select = implode(', ', array_map($sql->escapeIdentifier(...), $columns));
            $rows = $sql->getArray('SELECT ' . $select . ' FROM ' . $sql->escapeIdentifier($table) . ' WHERE id = ?', [$id]);
            if (1 !== count($rows)) {
                return false;
            }
            $changes = [];
            foreach ($rows[0] as $column => $value) {
                if (is_string($value) && '' !== $value) {
                    $cleaned = OfficeCleaner::cleanValue($value);
                    if ($cleaned !== $value) {
                        $changes[(string) $column] = $cleaned;
                    }
                }
            }
            if ([] === $changes) {
                return false;
            }
            if (!$dryRun) {
                $update = rex_sql::factory();
                $update->setTable($table);
                $update->setWhere(['id' => $id]);
                foreach ($changes as $column => $cleaned) {
                    $update->setValue($column, $cleaned);
                }
                $update->update();
            }

            return true;
        } catch (Throwable) {
            // never break saving because of the cleanup
            return false;
        }
    }

    /**
     * Text columns of a YForm table (by database type).
     *
     * @return list<string>
     */
    public static function textColumns(rex_yform_manager_table $table): array
    {
        // Use the real table columns: some value fields (relations, virtual
        // fields) report a text type but have no column of their own.
        $columns = [];
        foreach (rex_sql::showColumns($table->getTableName()) as $column) {
            $type = strtolower((string) preg_replace('/\(.*$/', '', (string) $column['type']));
            if (in_array($type, self::TEXT_DB_TYPES, true)) {
                $columns[] = (string) $column['name'];
            }
        }

        return $columns;
    }
}

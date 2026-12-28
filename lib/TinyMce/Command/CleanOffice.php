<?php

namespace FriendsOfRedaxo\TinyMce\Command;

use FriendsOfRedaxo\TinyMce\Handler\OfficeCleanup;
use rex;
use rex_addon;
use rex_article_cache;
use rex_console_command;
use rex_sql;
use rex_yform_manager_table;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;

use function count;
use function in_array;

/**
 * Removes Word leftovers from existing content: slices (value1–20) and text fields of all YForm tables.
 * Repeatable; use --dry-run first and back up the database.
 */
final class CleanOffice extends rex_console_command
{
    private const CANDIDATES = 'REGEXP "mso|<o:|<w:|<m:|<st1:|<xml|Fragment-->|\\\\[if"';

    protected function configure(): void
    {
        $this->setDescription('Remove Word leftovers from slices and YForm text fields')
            ->addOption('dry-run', null, InputOption::VALUE_NONE, 'Only count, do not write')
            ->addOption('skip', null, InputOption::VALUE_REQUIRED | InputOption::VALUE_IS_ARRAY, 'Table to leave untouched (repeatable)', []);
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = $this->getStyle($input, $output);
        $dryRun = (bool) $input->getOption('dry-run');
        /** @var list<string> $skip */
        $skip = (array) $input->getOption('skip');
        $rows = [];

        if (!in_array(rex::getTable('article_slice'), $skip, true)) {
            $where = implode(' OR ', array_map(static fn (int $i): string => 'value' . $i . ' ' . self::CANDIDATES, range(1, 20)));
            $slices = rex_sql::factory()->getArray('SELECT id, article_id, clang_id FROM ' . rex::getTable('article_slice') . ' WHERE ' . $where);
            $changed = 0;
            foreach ($slices as $slice) {
                if (OfficeCleanup::cleanSlice((int) $slice['id'], $dryRun)) {
                    ++$changed;
                    if (!$dryRun) {
                        rex_article_cache::delete((int) $slice['article_id'], (int) $slice['clang_id']);
                    }
                }
            }
            $rows[] = [rex::getTable('article_slice'), 'value1–20', count($slices), $changed];
        }

        if (rex_addon::get('yform')->isAvailable() && class_exists(rex_yform_manager_table::class)) {
            foreach (rex_yform_manager_table::getAll() as $table) {
                $columns = OfficeCleanup::textColumns($table);
                if ([] === $columns || in_array($table->getTableName(), $skip, true)) {
                    continue;
                }
                $sql = rex_sql::factory();
                $where = implode(' OR ', array_map(static fn (string $c): string => $sql->escapeIdentifier($c) . ' ' . self::CANDIDATES, $columns));
                $ids = $sql->getArray('SELECT id FROM ' . $sql->escapeIdentifier($table->getTableName()) . ' WHERE ' . $where);
                $changed = 0;
                foreach ($ids as $row) {
                    if (OfficeCleanup::cleanRow($table->getTableName(), $columns, (int) $row['id'], $dryRun)) {
                        ++$changed;
                    }
                }
                if ([] !== $ids) {
                    $rows[] = [$table->getTableName(), implode(', ', $columns), count($ids), $changed];
                }
            }
        }

        $io->table(['Table', 'Fields', 'Candidates', $dryRun ? 'Would change' : 'Changed'], $rows);
        $io->success($dryRun ? 'Dry run finished.' : 'Word leftovers removed.');

        return 0;
    }
}

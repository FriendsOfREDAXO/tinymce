<?php

namespace FriendsOfRedaxo\TinyMce\Provider;

use FriendsOfRedaxo\TinyMce\PluginRegistry;
use FriendsOfRedaxo\TinyMce\Utils\AssetUrl;
use rex_addon;
use rex_addon_interface;
use rex_be_controller;
use rex_exception;
use rex_logger;
use rex_view;

class Assets
{
    private static function assetUrl(string $path): string
    {
        $addon = self::getAddon();
        $version = (string) $addon->getVersion();
        $assetFile = $addon->getAssetsPath($path);

        $cacheToken = $version;
        if (is_file($assetFile)) {
            $mtime = filemtime($assetFile);
            if (false !== $mtime) {
                $cacheToken .= '-' . (string) $mtime;
            }
        }

        return AssetUrl::getTinyAssetUrl($path) . '?v=' . rawurlencode($cacheToken);
    }

    public static function provideDemoAssets(): void
    {
        if ('tinymce' === rex_be_controller::getCurrentPagePart(1)) {
            try {
                rex_view::addCssFile(self::assetUrl('styles/demo.css'));
            } catch (rex_exception $e) {
                rex_logger::logException($e);
            }
        }
    }

    public static function provideBaseAssets(): void
    {
        static $called = false;
        if ($called) {
            return;
        }
        $called = true;

        try {
            rex_view::addCssFile(self::assetUrl('styles/base.css'));

            $assetBasePath = AssetUrl::getTinyAssetBaseUrl();
            \rex_view::setJsProperty('tinyAssetBasePath', $assetBasePath);
            \rex_view::setJsProperty('tinyPluginBasePath', AssetUrl::getTinyPluginBaseUrl());

            // Provide external plugins from PluginRegistry as JS property
            // This ensures correct URLs at runtime with rex_url::base()
            $externalPlugins = PluginRegistry::getExternalPlugins();
            \rex_view::setJsProperty('tinyExternalPlugins', $externalPlugins);

            $user = \rex::getUser();
            $canPasteImages = false;
            if (null !== $user) {
                $canPasteImages = $user->isAdmin() || $user->hasPerm('tinymce[paste_images]');
            }
            \rex_view::setJsProperty('tinyMediaUploadCapabilities', [
                'allow_image_paste' => $canPasteImages,
            ]);

            // Load active Style-Sets from database
            $styleSetsOptions = self::loadActiveStyleSets();
            $profileNamesById = self::loadProfileNamesById();

            // Global content_style to fix UIkit/Bootstrap focus outlines in editor
            // and keep a compact default padding inside the editor iframe.
            $contentStyle = 'body { padding: 6px !important; outline: none !important; box-shadow: none !important; } :focus { outline: none !important; box-shadow: none !important; }';

            // Fire extension point for addons to add profile options
            // These options will be merged into all profiles at runtime
            $globalOptions = \rex_extension::registerPoint(new \rex_extension_point('TINYMCE_GLOBAL_OPTIONS', [
                'content_css' => $styleSetsOptions['content_css'],
                'style_formats' => $styleSetsOptions['style_formats'],
                'style_formats_merge' => !empty($styleSetsOptions['style_formats']),
                'content_style' => $contentStyle,
                // Bildbreiten-/Ausrichtungs-/Effekt-Presets fuer das for_images-Plugin
                // (Bildbreiten-Dialog/-Menue). Leer per Default - andere Addons haengen
                // sich hier per Extension-Point-Handler an, gleiches profilbewusstes
                // {label, class, profiles}-Format wie content_css/style_formats oben
                // (leeres/fehlendes profiles = gilt fuer alle Profile). Gemergt in
                // assets/scripts/base.js, additiv zu profil-eigenen Presets aus dem
                // Profil-Builder (siehe dortiger imagewidth_presets-Merge-Block).
                'imagewidth_presets' => [],
                'imagealign_presets' => [],
                'imageeffect_presets' => [],
            ]));
            \rex_view::setJsProperty('tinyGlobalOptions', $globalOptions);
            \rex_view::setJsProperty('tinyProfileNamesById', $profileNamesById);

            rex_view::addJsFile(self::assetUrl('vendor/tinymce/tinymce.min.js'));
            rex_view::addJsFile(self::assetUrl('generated/profiles.js'));
            rex_view::addCssFile(self::assetUrl('css/toolbar_autohide.css'));
            rex_view::addJsFile(self::assetUrl('scripts/layout_rules.js'));
            rex_view::addJsFile(self::assetUrl('scripts/base.js'));
            rex_view::addJsFile(self::assetUrl('scripts/sticky_navbar_freeze.js'));
        } catch (rex_exception $e) {
            rex_logger::logException($e);
        }
    }

    /**
     * Load active Style-Sets from database.
     * Each Style-Set includes its profile assignment for client-side filtering.
     *
     * @return array{content_css: list<array{url: string, profiles: list<string>}>, style_formats: list<array{format: array<string, mixed>, profiles: list<string>}>}
     */
    private static function loadActiveStyleSets(): array
    {
        $contentCss = [];
        $styleFormats = [];

        try {
            $sql = \rex_sql::factory();
            /** @var list<array<string, mixed>> $styleSets */
            $styleSets = $sql->getArray(
                'SELECT name, content_css, style_formats, profiles FROM ' . \rex::getTable('tinymce_stylesets') . ' WHERE active = 1 ORDER BY prio ASC'
            );

            foreach ($styleSets as $set) {
                // Get styleset name for grouping
                $stylesetName = isset($set['name']) ? trim((string) $set['name']) : 'Unknown';

                // Parse profile assignment (comma- or pipe-separated, empty = all profiles).
                // Pipe kommt vor, falls der rex_form-Multi-Select seinen Default-Separator
                // genutzt hat; Komma ist der aktuell bevorzugte Separator.
                $profiles = [];
                $profilesRaw = trim(isset($set['profiles']) ? (string) $set['profiles'] : '', " ,|\t\n\r\0\x0B");
                if ('' !== $profilesRaw) {
                    $parts = preg_split('/[,|]/', $profilesRaw);
                    if (is_array($parts)) {
                        $profiles = array_values(array_filter(array_map('trim', $parts), static fn (string $v): bool => '' !== $v));
                    }
                }

                // Content CSS hinzufügen mit Profil-Info
                $contentCssRaw = isset($set['content_css']) ? (string) $set['content_css'] : '';
                if ('' !== $contentCssRaw) {
                    $contentCss[] = [
                        'url' => $contentCssRaw,
                        'profiles' => $profiles,
                    ];
                }

                // Style Formats dekodieren und hinzufügen mit Profil-Info
                $styleFormatsRaw = isset($set['style_formats']) ? (string) $set['style_formats'] : '';
                if ('' !== $styleFormatsRaw) {
                    $formats = json_decode($styleFormatsRaw, true);
                    // Validate JSON parse succeeded (null means invalid JSON)
                    if (null === $formats) {
                        rex_logger::factory()->warning(
                            'Invalid JSON in style_formats for style-set "{style_set}": {json_error}',
                            [
                                'style_set' => $stylesetName,
                                'json_error' => json_last_error_msg(),
                            ],
                        );
                    } elseif (is_array($formats)) {
                        foreach ($formats as $format) {
                            if (!is_array($format)) {
                                continue;
                            }
                            $styleFormats[] = [
                                'format' => $format,
                                'profiles' => $profiles,
                                'styleset' => $stylesetName,
                            ];
                        }
                    }
                }
            }
        } catch (\Throwable $e) {
            \rex_logger::logException($e);
        }

        return [
            'content_css' => $contentCss,
            'style_formats' => $styleFormats,
        ];
    }

    /**
     * @return array<int|string, string>
     */
    private static function loadProfileNamesById(): array
    {
        /** @var array<int|string, string> $map */
        $map = [];

        try {
            $sql = \rex_sql::factory();
            /** @var list<array<string, mixed>> $profiles */
            $profiles = $sql->getArray('SELECT id, name FROM ' . \rex::getTable('tinymce_profiles'));

            foreach ($profiles as $profile) {
                $id = isset($profile['id']) ? (string) ((int) $profile['id']) : '';
                $name = isset($profile['name']) ? trim((string) $profile['name']) : '';
                if ('' !== $id && '' !== $name) {
                    $map[$id] = $name;
                }
            }
        } catch (\Throwable $e) {
            \rex_logger::logException($e);
        }

        return $map;
    }

    /**
     * Provides the cleanpaste plugin configuration as a JS property.
     * Only used as a backend-only fallback. The primary config is embedded in profiles.js
     * via Profiles::profilesCreate() so it also works in the frontend.
     *
     * @deprecated Use Profiles::profilesCreate() – config is now embedded in profiles.js
     */
    public static function provideCleanPasteConfig(): void
    {
        $addon = self::getAddon();

        /** @var array<string, mixed> $cfg */
        $cfg = $addon->getConfig('cleanpaste_settings', [
            'strip_ms_office'        => true,
            'strip_google_docs'      => true,
            'remove_styles'          => true,
            'preserve_styles'        => [],
            'remove_classes'         => true,
            'preserve_classes'       => [],
            'remove_ids'             => true,
            'remove_data_attrs'      => true,
            'max_br'                 => 2,
            'max_empty_paragraphs'   => 2,
            'allowed_tags'           => [],
            'clean_internal_paste'   => false,
        ]);

        \rex_view::setJsProperty('tinyCleanPasteConfig', $cfg);
    }

    public static function provideProfileEditData(): void
    {
        if ('tinymce' === rex_be_controller::getCurrentPagePart(1) && 'profiles' === rex_be_controller::getCurrentPagePart(2)) {
            $i18n = [
                'profile_assistant' => \rex_i18n::msg('tinymce_profile_assistant'),
                'presets' => \rex_i18n::msg('tinymce_presets'),
                'simple' => \rex_i18n::msg('tinymce_simple'),
                'standard' => \rex_i18n::msg('tinymce_standard'),
                'full' => \rex_i18n::msg('tinymce_full'),
                'plugins' => \rex_i18n::msg('tinymce_plugins'),
                'toolbar' => \rex_i18n::msg('tinymce_toolbar'),
                'toolbar_help' => \rex_i18n::msg('tinymce_toolbar_help'),
                'toolbar_enabled' => \rex_i18n::msg('tinymce_toolbar_enabled'),
                'toolbar_enabled_help' => \rex_i18n::rawMsg('tinymce_toolbar_enabled_help'),
                'toolbar_mode' => \rex_i18n::msg('tinymce_toolbar_mode'),
                'toolbar_mode_help' => \rex_i18n::rawMsg('tinymce_toolbar_mode_help'),
                'toolbar_mode_sliding' => \rex_i18n::msg('tinymce_toolbar_mode_sliding'),
                'toolbar_mode_floating' => \rex_i18n::msg('tinymce_toolbar_mode_floating'),
                'toolbar_mode_wrap' => \rex_i18n::msg('tinymce_toolbar_mode_wrap'),
                'toolbar_mode_scrolling' => \rex_i18n::msg('tinymce_toolbar_mode_scrolling'),
                'toolbar_add_row' => \rex_i18n::msg('tinymce_toolbar_add_row'),
                'toolbar_row' => \rex_i18n::msg('tinymce_toolbar_row'),
                'toolbar_add_item' => \rex_i18n::msg('tinymce_toolbar_add_item'),
                'toolbar_remove_row' => \rex_i18n::msg('tinymce_toolbar_remove_row'),
                'toolbar_picker' => \rex_i18n::msg('tinymce_toolbar_picker'),
                'toolbar_item_placeholder' => \rex_i18n::msg('tinymce_toolbar_item_placeholder'),
                'toolbar_row_empty' => \rex_i18n::msg('tinymce_toolbar_row_empty'),
                'toolbar_click_to_pick' => \rex_i18n::msg('tinymce_toolbar_click_to_pick'),
                'no_results' => \rex_i18n::msg('tinymce_no_results'),
                'clear_all_toolbar' => \rex_i18n::msg('tinymce_clear_all_toolbar'),
                'delete_toolbar_item' => \rex_i18n::msg('tinymce_delete_toolbar_item'),
                'confirm_clear_all_toolbar' => \rex_i18n::msg('tinymce_confirm_clear_all_toolbar'),
                'available_items' => \rex_i18n::msg('tinymce_available_items'),
                'separator' => \rex_i18n::msg('tinymce_separator'),
                'selected_toolbar' => \rex_i18n::msg('tinymce_selected_toolbar'),
                'toolbar_result' => \rex_i18n::msg('tinymce_toolbar_result'),
                'common_settings' => \rex_i18n::msg('tinymce_common_settings'),
                'height' => \rex_i18n::msg('tinymce_height'),
                'height_help' => \rex_i18n::rawMsg('tinymce_height_help'),
                'width' => \rex_i18n::msg('tinymce_width'),
                'width_help' => \rex_i18n::rawMsg('tinymce_width_help'),
                'min_height' => \rex_i18n::msg('tinymce_min_height'),
                'max_height' => \rex_i18n::msg('tinymce_max_height'),
                'resize_handle' => \rex_i18n::msg('tinymce_resize_handle'),
                'resize_vertical' => \rex_i18n::msg('tinymce_resize_vertical'),
                'resize_off' => \rex_i18n::msg('tinymce_resize_off'),
                'resize_both' => \rex_i18n::msg('tinymce_resize_both'),
                'autoresize' => \rex_i18n::msg('tinymce_autoresize'),
                'autoresize_help' => \rex_i18n::rawMsg('tinymce_autoresize_help'),
                'menubar' => \rex_i18n::msg('tinymce_menubar'),
                'language' => \rex_i18n::msg('tinymce_language'),
                'advanced_settings' => \rex_i18n::msg('tinymce_advanced_settings'),
                'context_toolbar' => \rex_i18n::msg('tinymce_context_toolbar'),
                'context_toolbar_help' => \rex_i18n::msg('tinymce_context_toolbar_help'),
                'auto_hide_toolbar' => \rex_i18n::msg('tinymce_auto_hide_toolbar'),
                'image_caption' => \rex_i18n::msg('tinymce_image_caption'),
                'image_uploadtab' => \rex_i18n::msg('tinymce_image_uploadtab'),
                'media_manager_type' => \rex_i18n::msg('tinymce_media_manager_type'),
                'relative_urls' => \rex_i18n::msg('tinymce_relative_urls'),
                'remove_script_host' => \rex_i18n::msg('tinymce_remove_script_host'),
                'convert_urls' => \rex_i18n::msg('tinymce_convert_urls'),
                'document_base_url' => \rex_i18n::msg('tinymce_document_base_url'),
                'entity_encoding' => \rex_i18n::msg('tinymce_entity_encoding'),
                'link_schema_help' => \rex_i18n::rawMsg('tinymce_link_schema_help'),
                'extras_defaults' => \rex_i18n::msg('tinymce_extras_defaults'),
                'default_codesample_languages' => \rex_i18n::msg('tinymce_default_codesample_languages'),
                'default_rellist' => \rex_i18n::msg('tinymce_default_rellist'),
                'link_defaults' => \rex_i18n::msg('tinymce_link_defaults'),
                'link_target_list_label' => \rex_i18n::msg('tinymce_link_target_list_label'),
                'link_noreferrer_label' => \rex_i18n::msg('tinymce_link_noreferrer_label'),
                'link_default_https_label' => \rex_i18n::msg('tinymce_link_default_https_label'),
                'link_target_none' => \rex_i18n::msg('tinymce_link_target_none'),
                'link_target_blank' => \rex_i18n::msg('tinymce_link_target_blank'),
                'content_langs' => \rex_i18n::msg('tinymce_content_langs'),
                'content_langs_help' => \rex_i18n::rawMsg('tinymce_content_langs_help'),
                'content_langs_title' => \rex_i18n::msg('tinymce_content_langs_title'),
                'content_langs_code' => \rex_i18n::msg('tinymce_content_langs_code'),
                'content_langs_customcode' => \rex_i18n::msg('tinymce_content_langs_customcode'),
                'content_langs_customcode_placeholder' => \rex_i18n::msg('tinymce_content_langs_customcode_placeholder'),
                'content_langs_title_placeholder' => \rex_i18n::msg('tinymce_content_langs_title_placeholder'),
                'content_langs_default' => \rex_i18n::msg('tinymce_content_langs_default'),
                'content_langs_add' => \rex_i18n::msg('tinymce_content_langs_add'),
                'content_langs_presets' => \rex_i18n::msg('tinymce_content_langs_presets'),
                'content_langs_hint' => \rex_i18n::rawMsg('tinymce_content_langs_hint'),
                'autoreplace' => \rex_i18n::msg('tinymce_autoreplace'),
                'autoreplace_help' => \rex_i18n::rawMsg('tinymce_autoreplace_help'),
                'autoreplace_enabled' => \rex_i18n::msg('tinymce_autoreplace_enabled'),
                'autoreplace_defaults' => \rex_i18n::msg('tinymce_autoreplace_defaults'),
                'autoreplace_custom' => \rex_i18n::msg('tinymce_autoreplace_custom'),
                'autoreplace_type' => \rex_i18n::msg('tinymce_autoreplace_type'),
                'autoreplace_from' => \rex_i18n::msg('tinymce_autoreplace_from'),
                'autoreplace_to' => \rex_i18n::msg('tinymce_autoreplace_to'),
                'autoreplace_add' => \rex_i18n::msg('tinymce_autoreplace_add'),
                'autoreplace_examples' => \rex_i18n::msg('tinymce_autoreplace_examples'),
                'autoreplace_hint' => \rex_i18n::rawMsg('tinymce_autoreplace_hint'),
                'layout_rules' => \rex_i18n::msg('tinymce_layout_rules'),
                'layout_rules_help' => \rex_i18n::msg('tinymce_layout_rules_help'),
                'layout_no_images_in_headings' => \rex_i18n::msg('tinymce_layout_no_images_in_headings'),
                'layout_no_images_in_headings_help' => \rex_i18n::msg('tinymce_layout_no_images_in_headings_help'),
                'layout_collapse_empty' => \rex_i18n::msg('tinymce_layout_collapse_empty'),
                'layout_collapse_empty_help' => \rex_i18n::msg('tinymce_layout_collapse_empty_help'),
                'layout_delete_empty' => \rex_i18n::msg('tinymce_layout_delete_empty'),
                'layout_delete_empty_help' => \rex_i18n::msg('tinymce_layout_delete_empty_help'),
                'layout_lines_to_hr' => \rex_i18n::msg('tinymce_layout_lines_to_hr'),
                'layout_lines_to_hr_help' => \rex_i18n::msg('tinymce_layout_lines_to_hr_help'),
                'layout_clear_element' => \rex_i18n::msg('tinymce_layout_clear_element'),
                'layout_hr_class' => \rex_i18n::msg('tinymce_layout_hr_class'),
                'toc_depth' => \rex_i18n::msg('tinymce_toc_depth'),
                'toc_header_tag' => \rex_i18n::msg('tinymce_toc_header_tag'),
                'toc_class' => \rex_i18n::msg('tinymce_toc_class'),
                'protected_extras' => \rex_i18n::msg('tinymce_protected_extras'),
                'protected_extras_help' => \rex_i18n::rawMsg('tinymce_protected_extras_help'),
                'protected_extras_placeholder' => \rex_i18n::msg('tinymce_protected_extras_placeholder'),
                'generate_config' => \rex_i18n::msg('tinymce_generate_config'),
                'generate_and_save' => \rex_i18n::msg('tinymce_generate_and_save'),
                'overwrites_existing_config' => \rex_i18n::msg('tinymce_overwrites_existing_config'),
                'none' => \rex_i18n::msg('tinymce_none'),
                'imagewidth' => \rex_i18n::msg('tinymce_imagewidth'),
                'imagewidth_help' => \rex_i18n::rawMsg('tinymce_imagewidth_help'),
                'imagewidth_enable' => \rex_i18n::msg('tinymce_imagewidth_enable'),
                'imagewidth_plugin_hint' => \rex_i18n::rawMsg('tinymce_imagewidth_plugin_hint'),
                'imagewidth_framework' => \rex_i18n::msg('tinymce_imagewidth_framework'),
                'imagewidth_general' => \rex_i18n::msg('tinymce_imagewidth_general'),
                'imagewidth_dialog' => \rex_i18n::msg('tinymce_imagewidth_dialog'),
                'imagewidth_template' => \rex_i18n::msg('tinymce_imagewidth_template'),
                'imagewidth_breakpoint' => \rex_i18n::msg('tinymce_imagewidth_breakpoint'),
                'insert_menu' => \rex_i18n::msg('tinymce_insert_menu'),
                'insert_menu_help' => \rex_i18n::msg('tinymce_insert_menu_help'),
                'insert_menu_title' => \rex_i18n::msg('tinymce_insert_menu_title'),
                'insert_menu_result' => \rex_i18n::msg('tinymce_insert_menu_result'),
                'table_toolbar' => \rex_i18n::msg('tinymce_table_toolbar'),
                'mediapaste_profile_override_title' => \rex_i18n::msg('mediapaste_profile_paste_override'),
                'mediapaste_profile_category_override' => \rex_i18n::msg('mediapaste_profile_category_override'),
                'mediapaste_profile_category_placeholder' => \rex_i18n::msg('tinymce_profile_placeholder_media_category_id'),
                'mediapaste_profile_category_override_help' => \rex_i18n::msg('mediapaste_profile_category_override_help'),
                'mediapaste_profile_paste_override' => \rex_i18n::msg('mediapaste_profile_paste_override'),
                'mediapaste_profile_paste_inherit_global' => \rex_i18n::msg('mediapaste_profile_paste_inherit_global'),
                'mediapaste_profile_paste_allow' => \rex_i18n::msg('mediapaste_profile_paste_allow'),
                'mediapaste_profile_paste_block' => \rex_i18n::msg('mediapaste_profile_paste_block'),
                'mediapaste_profile_paste_override_help' => \rex_i18n::msg('mediapaste_profile_paste_override_help'),
                'load_from_config' => \rex_i18n::msg('tinymce_load_from_config'),
                'load_from_config_help' => \rex_i18n::msg('tinymce_load_from_config_help'),
                'loaded_from_config' => \rex_i18n::msg('tinymce_loaded_from_config'),
                'load_failed' => \rex_i18n::msg('tinymce_load_failed'),
                'custom_menu_items' => \rex_i18n::msg('tinymce_custom_menu_items'),
                'for_plugins_hint' => \rex_i18n::msg('tinymce_for_plugins_hint'),
                'addon_plugins_hint' => \rex_i18n::msg('tinymce_addon_plugins_hint'),
                'menu_format_title' => \rex_i18n::msg('tinymce_menu_format_title'),
                'default_styleset_label' => \rex_i18n::msg('tinymce_default_styleset_label'),
                'all_profiles_label' => \rex_i18n::msg('tinymce_stylesets_profiles_all'),
            ];

            \rex_view::setJsProperty('tinymceProfileI18n', $i18n);

            // Weitere Texte nur für den Profil-Assistenten. Eigene Eigenschaft, weil der visuelle Designer
            // tinymceProfileI18n mitbenutzt und für diese Schlüssel eigene, kürzere Texte hat.
            $builderI18n = [];
            foreach ([
                'auto_hide_toolbar_help', 'color_cols', 'color_map_raw_help', 'color_map_raw_label', 'color_mapping',
                'color_mapping_add', 'color_mapping_color', 'color_mapping_demo', 'color_mapping_enable', 'color_mapping_label',
                'context_items', 'context_result', 'convert_urls_help', 'custom_colors', 'disable_emoticons',
                'entity_encoding_help', 'group_advanced', 'group_basics', 'group_plugins', 'group_presets',
                'group_toolbar_extras', 'group_toolbars', 'imagewidth_compat_warn', 'imagewidth_compat_warn_help', 'insert_items',
                'insert_result', 'link_yform_section', 'list_bullet_styles', 'list_bullet_styles_help', 'list_number_styles',
                'list_number_styles_help', 'list_style_options', 'list_style_options_help', 'search', 'show_insert_toolbar',
                'table_advtab', 'table_appearance_options', 'table_cell_advtab', 'table_row_advtab', 'table_toolbar_example',
                'table_toolbar_help', 'toc_settings', 'url_encoding_options', 'yform_field_placeholder', 'yform_table_placeholder',
                'yform_title_placeholder', 'yform_url_placeholder',
            ] as $key) {
                $builderI18n[$key] = \rex_i18n::msg('tinymce_' . $key);
            }
            foreach (['auto_hide_toolbar_help', 'convert_urls_help', 'entity_encoding_help', 'imagewidth_compat_warn_help'] as $key) {
                $builderI18n[$key] = \rex_i18n::rawMsg('tinymce_' . $key);
            }
            \rex_view::setJsProperty('tinymceProfileBuilderI18n', $builderI18n);

            $options = [
                'plugins' => [
                    'preview', 'searchreplace', 'autolink', 'directionality', 'visualblocks', 'visualchars', 'fullscreen',
                    'image', 'link', 'media', 'codesample', 'table', 'charmap', 'pagebreak', 'nonbreaking', 'anchor',
                    'insertdatetime', 'advlist', 'lists', 'wordcount', 'help', 'emoticons', 'code', 'save',
                    'accordion', 'autoresize', 'autosave', 'importcss', 'quickbars', 'snippets', 'for_images'
                ],
                'toolbar' => [
                    'styles', 'stylesets', 'removeformat', 'undo', 'redo', 'bold', 'italic', 'underline', 'strikethrough', 'subscript', 'superscript',
                    'forecolor', 'backcolor', 'blocks', 'fontfamily', 'fontsize', 'fontsizeinput', 'lineheight', 'language',
                    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote',
                    'cut', 'copy', 'paste', 'pastetext', 'selectall', 'remove', 'newdocument', 'print',
                    'alignleft', 'aligncenter', 'alignright', 'alignjustify', 'alignnone', 'outdent', 'indent', 'numlist', 'bullist',
                    'ltr', 'rtl',
                    'tableprops', 'tabledelete', 'tablerowprops',
                    'tablecutrow', 'tablecopyrow', 'tablepasterowbefore', 'tablepasterowafter',
                    'tablecutcol', 'tablecopycol', 'tablepastecolbefore', 'tablepastecolafter',
                    'tableinsertrowbefore', 'tableinsertrowafter', 'tabledeleterow',
                    'tableinsertcolbefore', 'tableinsertcolafter', 'tabledeletecol',
                    'tablecellprops', 'tablemergecells', 'tablesplitcells',
                    'tablecellvalign', 'tablecellborderwidth', 'tablecellborderstyle', 'tablecellbackgroundcolor', 'tablecellbordercolor',
                    'tablecaption', 'tablerowheader', 'tablecolheader',
                    'table', 'link', 'unlink', 'openlink', 'image', 'media', 'codesample', 'charmap', 'emoticons', 'anchor',
                    'phonelink',
                    'hr', 'pagebreak', 'nonbreaking', 'insertdatetime',
                    'searchreplace', 'visualblocks', 'visualchars',
                    'fullscreen', 'preview', 'code', 'help', 'wordcount', 'visualaid',
                    'accordion', 'restoredraft', 'snippets', 'save', 'tableinsertdialog',
                ],
                // Default TinyMCE insert-menu items (from core plugins).
                'menu_insert_items' => [
                    'image', 'link', 'media', 'codesample', 'inserttable', 'inserttabledialog', 'accordion', 'charmap', 'emoticons',
                    'cell', 'row', 'column', 'tableprops', 'tablecellprops', 'tablecellvalign',
                    'hr', 'pagebreak', 'nonbreaking', 'anchor', 'insertdatetime',
                ],
                // Custom plugin menu items (name => label). Keeps the assistant aware of
                // menu entries registered by custom_plugins via editor.ui.registry.addMenuItem().
                'custom_menu_items' => [
                    'for_oembed'           => 'oEmbed (YouTube/Vimeo)',
                    'for_video'            => \rex_i18n::rawMsg('tinymce_menu_item_for_video'),
                    'for_htmlembed'        => 'HTML Embed',
                    'for_checklist'        => \rex_i18n::rawMsg('tinymce_menu_item_for_checklist'),
                    'for_checklist_feature' => \rex_i18n::rawMsg('tinymce_menu_item_for_checklist_feature'),
                    'for_footnote'         => \rex_i18n::rawMsg('tinymce_menu_item_for_footnote'),
                    'for_a11y'             => \rex_i18n::rawMsg('tinymce_menu_item_for_a11y'),
                    'for_toc'              => \rex_i18n::rawMsg('tinymce_menu_item_for_toc'),
                    'for_markdown_paste'   => \rex_i18n::rawMsg('tinymce_menu_item_for_markdown_paste'),
                    'for_chars_symbols'    => \rex_i18n::rawMsg('tinymce_menu_item_for_chars_symbols'),
                    'for_chars_symbols_invisibles' => \rex_i18n::rawMsg('tinymce_menu_item_for_chars_symbols_invisibles'),
                    'for_abbr'             => \rex_i18n::rawMsg('tinymce_menu_item_for_abbr'),
                    'for_linkoptions'      => \rex_i18n::rawMsg('tinymce_menu_item_for_linkoptions'),
                    'for_timeline'         => \rex_i18n::rawMsg('tinymce_menu_item_for_timeline'),
                    'phonelink'            => \rex_i18n::rawMsg('tinymce_menu_item_phonelink'),
                ],
                'external_plugins' => [],
                // Names of plugins registered by OTHER AddOns (not bundled with
                // the tinymce addon itself). Used by the profile assistant to
                // visually highlight them as "AddOn plugins" (green). Detection
                // happens via URL path: bundled plugins live under the tinymce
                // addon assets path, external ones don't.
                'addon_plugins' => [],
                'addon_toolbar_buttons' => [],
                // Names of plugins/buttons bundled with the tinymce addon itself
                // (FriendsOfREDAXO custom plugins). Includes legacy ones that
                // predate the `for_` naming convention (e.g. mediapaste, snippets,
                // cleanpaste, phonelink, quote, link_yform, …). Used by the
                // profile assistant to color these as FOR-plugins even if their
                // name does not start with `for_`.
                'for_plugins' => [],
                'for_toolbar_buttons' => [],
                // Flattened media categories for the profile assistant category picker.
                'media_categories' => self::loadMediaCategoriesForProfileAssistant(),
            ];

            // Split registered plugins into "bundled with tinymce addon" (FOR)
            // and "provided by other addons" (AddOn) based on the plugin URL path.
            $tinymceAssetsBase = AssetUrl::getTinyAssetBaseUrl();
            $addonPlugins = [];
            $addonToolbarButtons = [];
            $forPlugins = [];
            $forToolbarButtons = [];
            foreach (PluginRegistry::getPlugins() as $pluginName => $pluginData) {
                $pluginUrl = $pluginData['url'];
                if ('' === $pluginUrl) {
                    continue;
                }
                // Strip query string (cache-buster) before comparing
                $pluginUrlPath = (string) (parse_url($pluginUrl, PHP_URL_PATH) ?? $pluginUrl);
                $isBundled = str_contains($pluginUrlPath, rtrim($tinymceAssetsBase, '/'));
                $toolbarBtn = $pluginData['toolbar'];
                if ($isBundled) {
                    $forPlugins[] = (string) $pluginName;
                    if (null !== $toolbarBtn) {
                        $forToolbarButtons[] = $toolbarBtn;
                    }
                    continue;
                }
                $addonPlugins[] = (string) $pluginName;
                if (null !== $toolbarBtn) {
                    $addonToolbarButtons[] = $toolbarBtn;
                }
            }
            $options['addon_plugins'] = array_values(array_unique($addonPlugins));
            $options['addon_toolbar_buttons'] = array_values(array_unique($addonToolbarButtons));
            $options['for_plugins'] = array_values(array_unique($forPlugins));
            $options['for_toolbar_buttons'] = array_values(array_unique($forToolbarButtons));

            $options = \rex_extension::registerPoint(new \rex_extension_point('TINYMCE_PROFILE_OPTIONS', $options));

            \rex_view::setJsProperty('tinymceProfileOptions', $options);

            // Visueller Designer: Texte aus tinymce_designer_*
            $designerI18n = [];
            foreach ([
                'title', 'loading', 'toolbar', 'toolbar_hint', 'toolbar_locked', 'tools', 'tools_hint', 'filter', 'presets',
                'preset_minimal', 'preset_standard', 'preset_full', 'preset_confirm', 'group', 'row', 'empty_group',
                'move_left', 'move_right', 'remove_group', 'add_group', 'add_row', 'remove', 'used', 'unknown',
                'plugin_missing', 'moved', 'added', 'plugins', 'plugins_hint', 'plugins_enabled', 'needed', 'settings',
                'preview', 'preview_hint', 'preview_failed', 'write_failed', 'unreadable', 'category_edit',
                'category_format', 'category_text', 'category_paragraph', 'category_insert', 'category_view',
                'category_for', 'category_addon', 'category_table', 'category_other', 'tool_blocks', 'tool_styles',
                'tool_stylesets', 'tool_fontfamily', 'tool_fontsize', 'tool_fontsizeinput', 'tool_align', 'tool_language',
                'tool_quote', 'tool_forecolor', 'tool_backcolor', 'tool_lineheight', 'tool_remove', 'mode_default',
                'set_statusbar', 'set_toolbar_sticky', 'set_browser_spellcheck', 'set_paste_as_text', 'set_object_resizing',
                'set_headings', 'heading', 'paragraph', 'preformatted', 'set_table', 'table_cellspacing',
                'table_cellpadding', 'table_borderwidth', 'table_caption', 'sample', 'tab_functions', 'tab_toolbar',
                'tab_code', 'code_hint', 'open_tools', 'close', 'all', 'target', 'no_hits', 'removed', 'filter_plugins',
                'plugins_core', 'plugins_for', 'plugins_addon', 'plugin_removed', 'undo', 'undone', 'custom_value',
                'needs_plugin', 'enable', 'section_text', 'section_link', 'section_image', 'section_table', 'bar_toolbar',
                'bar_quickbars_selection_toolbar', 'bar_quickbars_insert_toolbar', 'bar_quickbars_image_toolbar',
                'bar_table_toolbar', 'bar_contextmenu', 'bar_menu_insert', 'barhint_toolbar',
                'barhint_quickbars_selection_toolbar', 'barhint_quickbars_insert_toolbar',
                'barhint_quickbars_image_toolbar', 'barhint_for_images', 'barhint_table_toolbar', 'barhint_contextmenu',
                'barhint_menu_insert', 'bar_show', 'bar_off', 'bar_reset', 'bar_locked', 'opt_auto_hide_toolbar_help',
                'opt_url_encoding_options', 'opt_convert_urls_help', 'opt_entity_encoding_help', 'opt_color_mapping',
                'opt_color_cols', 'opt_color_mapping_demo', 'opt_custom_colors', 'opt_color_mapping_add',
                'opt_color_mapping_color', 'opt_color_mapping_label', 'opt_color_help', 'opt_link_yform_section',
                'opt_yform_title', 'opt_yform_label', 'opt_yform_table', 'opt_yform_field', 'opt_yform_url',
                'opt_yform_add', 'opt_disable_emoticons', 'opt_imagewidth_compat_warn', 'opt_all_viewports',
                'opt_image_confirm', 'opt_general_template', 'opt_image_widths', 'opt_image_aligns', 'opt_image_effects',
                'opt_mediapaste', 'opt_table_tabs', 'opt_table_advtab', 'opt_table_row_advtab', 'opt_table_cell_advtab',
                'opt_list_style_options', 'opt_list_style_options_help', 'opt_list_number_styles', 'opt_list_bullet_styles',
                'opt_toc_settings', 'opt_toc_hint', 'opt_layout_hint',
                'opt_group_size', 'opt_group_bars', 'opt_group_language', 'opt_help_autoresize', 'opt_help_height',
                'opt_help_width', 'opt_help_toolbar_mode', 'opt_sidebar_type', 'opt_sidebar_static', 'opt_sidebar_floating', 'opt_help_sidebar_type', 'opt_a11y', 'opt_a11y_hint', 'opt_a11y_error',
                'opt_a11y_warn', 'opt_a11y_info', 'opt_a11y_contrast', 'opt_a11y_contrast_hint', 'opt_a11y_background',
                'opt_a11y_color',
            ] as $key) {
                $designerI18n[$key] = \rex_i18n::rawMsg('tinymce_designer_' . $key);
            }
            \rex_view::setJsProperty('tinymceDesignerI18n', $designerI18n);

            rex_view::addCssFile(self::assetUrl('css/profile_builder.css'));
            rex_view::addCssFile(self::assetUrl('css/profile_designer.css'));
            rex_view::addJsFile(self::assetUrl('scripts/profile.js'));
            rex_view::addJsFile(self::assetUrl('scripts/profile_builder.js'));
            rex_view::addJsFile(self::assetUrl('scripts/profile_source.js'));
            rex_view::addJsFile(self::assetUrl('scripts/profile_designer_settings.js'));
            rex_view::addJsFile(self::assetUrl('scripts/profile_designer.js'));
            rex_view::addJsFile(self::assetUrl('scripts/profiles-list.js'));
            rex_view::addJsFile(self::assetUrl('vendor/alphanum/jquery.alphanum.js'));
        }
    }

    public static function providePopupAssets(): void
    {
        try {
            rex_view::addJsFile(self::assetUrl('scripts/linkmap.js'));
        } catch (rex_exception $e) {
            rex_logger::logException($e);
        }
    }

    private static function getAddon(): rex_addon_interface|rex_addon
    {
        return rex_addon::get('tinymce');
    }

    /**
     * @return list<array{id: int, name: string, depth: int}>
     */
    private static function loadMediaCategoriesForProfileAssistant(): array
    {
        $flattened = [];

        $appendCategories = static function (array $categories, int $depth) use (&$appendCategories, &$flattened): void {
            foreach ($categories as $category) {
                $flattened[] = [
                    'id' => $category->getId(),
                    'name' => (string) $category->getName(),
                    'depth' => $depth,
                ];

                $appendCategories($category->getChildren(), $depth + 1);
            }
        };

        $appendCategories(\rex_media_category::getRootCategories(), 0);

        return $flattened;
    }
}

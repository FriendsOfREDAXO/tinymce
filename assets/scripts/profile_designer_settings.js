/**
 * Einstellungen des visuellen Profil-Designers: alle Optionen des Profil-Assistenten als Formular.
 * Jede Änderung schreibt nur die betroffene Eigenschaft (Designer.commit); Werte, die das Formular nicht abbilden
 * kann (eigene Listen, Funktionen), werden angezeigt, aber nicht überschrieben.
 */
(function (global) {
    'use strict';

    // Vorgabewerte (Presets, Beispiele) in der Sprache des Backend-Benutzers; t() ist in render() schon belegt
    var isDe = /^de/i.test(document.documentElement.lang || '');
    function byLang(deText, en) { return isDe ? deText : en; }

    var LANGUAGES = [[byLang('Deutsch', 'German'), 'de'], [byLang('Englisch', 'English'), 'en'], [byLang('Französisch', 'French'), 'fr'], [byLang('Spanisch', 'Spanish'), 'es'], [byLang('Italienisch', 'Italian'), 'it']];
    var COLORS = ['#1d4ed8', byLang('Blau', 'Blue'), '#0f766e', byLang('Türkis', 'Turquoise'), '#16a34a', byLang('Grün', 'Green'), '#ca8a04', 'Gold', '#dc2626', byLang('Rot', 'Red'), '#7c3aed', byLang('Violett', 'Violet')];
    var NUMBER_STYLES = ['default', 'lower-alpha', 'lower-greek', 'lower-roman', 'upper-alpha', 'upper-roman'];
    var BULLET_STYLES = ['default', 'disc', 'circle', 'square'];
    var NOREFERRER = "function (attrs) {\n    if (!attrs || attrs.target !== '_blank') { return; }\n    var rel = (attrs.rel || '').toLowerCase().split(/\\s+/).filter(Boolean);\n    if (rel.indexOf('noopener') === -1) { rel.push('noopener'); }\n    if (rel.indexOf('noreferrer') === -1) { rel.push('noreferrer'); }\n    attrs.rel = rel.join(' ');\n}";
    // vom Profil-Assistenten in setup geschrieben
    var LEGACY_AUTOHIDE = /\s*\/\/ Auto-Hide:[\s\S]*?editor\.on\('PostRender'[\s\S]*?document\.head\.appendChild\(style\);\s*\}\);/;

    function presets(list) { return list.map(function (p) { return { label: p[0], class: p[1] }; }); }

    function imagePresets(template, bp) {
        var none = [byLang('Keine', 'None'), ''], plain = [byLang('Kein Effekt', 'No effect'), ''], at = bp.charAt(0) === '@' ? bp : '', pre = bp && bp.charAt(0) !== '@' ? bp + '-' : '';
        if (template === 'uikit') {
            return [
                presets([['Original', ''], [byLang('Klein (150px)', 'Small (150px)'), 'uk-width-small' + at], [byLang('Mittel (300px)', 'Medium (300px)'), 'uk-width-medium' + at], [byLang('Groß (450px)', 'Large (450px)'), 'uk-width-large' + at], ['XL (600px)', 'uk-width-xlarge' + at], ['1/2 (50%)', 'uk-width-1-2' + at], ['1/3 (33%)', 'uk-width-1-3' + at], ['1/4 (25%)', 'uk-width-1-4' + at], ['2/3 (66%)', 'uk-width-2-3' + at], ['3/4 (75%)', 'uk-width-3-4' + at], ['100%', 'uk-width-1-1']]),
                presets([none, [byLang('Links (Text umfließt)', 'Left (text wraps)'), 'uk-float-left uk-margin-right uk-margin-bottom'], [byLang('Rechts (Text umfließt)', 'Right (text wraps)'), 'uk-float-right uk-margin-left uk-margin-bottom'], [byLang('Zentriert', 'Centered'), 'uk-display-block uk-margin-auto']]),
                presets([plain, [byLang('Schatten klein', 'Small shadow'), 'uk-box-shadow-small'], [byLang('Schatten mittel', 'Medium shadow'), 'uk-box-shadow-medium'], [byLang('Schatten groß', 'Large shadow'), 'uk-box-shadow-large'], [byLang('Abgerundet', 'Rounded'), 'uk-border-rounded'], [byLang('Rund (Kreis)', 'Round (circle)'), 'uk-border-circle'], [byLang('Rahmen', 'Border'), 'uk-border']])
            ];
        }
        if (template === 'bootstrap') {
            return [
                presets([['Original', ''], ['25%', 'col-' + pre + '3'], ['33%', 'col-' + pre + '4'], ['50%', 'col-' + pre + '6'], ['66%', 'col-' + pre + '8'], ['75%', 'col-' + pre + '9'], ['100%', 'col-12']]),
                presets([none, [byLang('Links (Text umfließt)', 'Left (text wraps)'), 'float-start me-3 mb-3'], [byLang('Rechts (Text umfließt)', 'Right (text wraps)'), 'float-end ms-3 mb-3'], [byLang('Zentriert', 'Centered'), 'd-block mx-auto']]),
                presets([plain, [byLang('Schatten klein', 'Small shadow'), 'shadow-sm'], [byLang('Schatten', 'Shadow'), 'shadow'], [byLang('Schatten groß', 'Large shadow'), 'shadow-lg'], [byLang('Abgerundet', 'Rounded'), 'rounded'], [byLang('Rund (Kreis)', 'Round (circle)'), 'rounded-circle'], [byLang('Rahmen', 'Border'), 'border']])
            ];
        }
        return [
            presets([['Original', ''], [byLang('Klein (150px)', 'Small (150px)'), 'img-width-small'], [byLang('Mittel (300px)', 'Medium (300px)'), 'img-width-medium'], [byLang('Groß (600px)', 'Large (600px)'), 'img-width-large'], ['XL (900px)', 'img-width-xlarge'], ['25%', 'img-width-25'], ['33%', 'img-width-33'], ['50%', 'img-width-50'], ['66%', 'img-width-66'], ['75%', 'img-width-75'], ['100%', 'img-width-full']]),
            presets([none, [byLang('Links (Text umfließt)', 'Left (text wraps)'), 'img-align-left'], [byLang('Rechts (Text umfließt)', 'Right (text wraps)'), 'img-align-right'], [byLang('Zentriert', 'Centered'), 'img-align-center']]),
            presets([plain, [byLang('Schatten klein', 'Small shadow'), 'img-shadow-small'], [byLang('Schatten mittel', 'Medium shadow'), 'img-shadow-medium'], [byLang('Schatten groß', 'Large shadow'), 'img-shadow-large'], [byLang('Abgerundet', 'Rounded'), 'img-rounded'], [byLang('Stark abgerundet', 'Strongly rounded'), 'img-rounded-large'], [byLang('Rund (Kreis)', 'Round (circle)'), 'img-circle'], [byLang('Rahmen', 'Border'), 'img-border'], [byLang('Rahmen (dunkel)', 'Border (dark)'), 'img-border-dark']])
        ];
    }

    /** @param {object} ui el, t, quote aus profile_designer.js */
    function render(designer, ui) {
        var el = ui.el, t = ui.t, quote = ui.quote, cfg = designer.cfg;
        var assistant = rex.tinymceProfileI18n || {}, options = rex.tinymceProfileOptions || {};
        // Texte des Profil-Assistenten mitbenutzen
        var a = function (key) { return assistant[key] || t('opt_' + key); };
        // Beschriftungen kommen teils HTML-maskiert an
        var plain = function (label) { var box = document.createElement('textarea'); box.innerHTML = label; return box.value; };
        var active = designer.plugins();
        var on = function (plugin) { return active.indexOf(plugin) !== -1; };

        var apply = function (key, code) { return applyAll([[key, code]]); };
        var applyAll = function (changes) {
            if (!designer.commit(changes)) { designer.renderSettings(); return false; }
            cfg = designer.cfg;
            designer.message('');
            designer.previewLater();
            return true;
        };

        var help = function (html) { return html ? el('p', { className: 'help-block', html: html }) : null; };
        // Zeile: Beschriftung und Hilfe links, Feld rechts (wide = Feld darunter in voller Breite)
        var field = function (label, input, hint, wide) {
            return el('label', { className: 'tpd-setting tpd-field' + (wide ? ' tpd-setting--wide' : '') }, el('span', { className: 'tpd-setting-text' }, el('span', { text: plain(label) }), hint ? el('small', { html: hint }) : null), input);
        };
        var checkbox = function (label, checked, change, hint, disabled) {
            return el('label', { className: 'tpd-setting tpd-option' }, el('span', { className: 'tpd-setting-text' }, el('span', { text: plain(label) }), hint ? el('small', { html: hint }) : null),
                el('input', { type: 'checkbox', className: 'tpd-switch', checked: checked, disabled: !!disabled, onchange: function () { change(this.checked, this); } }));
        };
        // kompakte Auswahl nebeneinander (H1 H2 …)
        var pill = function (label, checked, change) {
            return el('label', { className: 'tpd-pill' }, el('input', { type: 'checkbox', checked: checked, onchange: function () { change(this.checked); } }), ' ' + plain(label));
        };
        var pills = function (label, hint, items) { return el('div', { className: 'tpd-setting tpd-setting--wide' }, el('span', { className: 'tpd-setting-text' }, el('span', { text: plain(label) }), hint ? el('small', { html: hint }) : null), el('div', { className: 'tpd-inline' }, items)); };
        // fallback = Vorgabe ohne Eintrag; dann wird die Eigenschaft entfernt
        var bool = function (key, label, fallback, hint) {
            return checkbox(label, cfg[key] === undefined ? fallback : !!cfg[key], function (value) { apply(key, value === fallback ? null : String(value)); }, hint);
        };
        var text = function (key, label, hint, placeholder) {
            return field(label, el('input', { type: 'text', className: 'form-control input-sm', placeholder: placeholder || '', value: typeof cfg[key] === 'string' ? cfg[key] : '', onchange: function () { apply(key, this.value.trim() ? quote(this.value.trim()) : null); } }), hint);
        };
        var number = function (key, label, max) {
            return field(label, el('input', { type: 'number', min: '0', max: max || null, className: 'form-control input-sm', value: typeof cfg[key] === 'number' ? cfg[key] : '', onchange: function () { var n = parseInt(this.value, 10); apply(key, n > 0 ? String(n) : null); } }));
        };
        // Zahl = Pixel, sonst CSS-Wert
        var size = function (key, label, units, hint, placeholder) {
            return field(label, el('input', {
                type: 'text', className: 'form-control input-sm', placeholder: placeholder || '', value: cfg[key] === undefined ? '' : String(cfg[key]), onchange: function () {
                    var value = this.value.trim().toLowerCase(), valid = value === '' || value === 'auto' || /^\d+$/.test(value) || new RegExp('^\\d+(\\.\\d+)?(' + units + ')$').test(value);
                    this.closest('.tpd-field').classList.toggle('has-error', !valid);
                    if (valid) { apply(key, value === '' || value === 'auto' ? null : /^\d+$/.test(value) ? value : quote(value)); }
                }
            }), hint);
        };
        // values: [[Code, Beschriftung]]; '' = Vorgabe
        var select = function (key, label, values, hint) {
            var current = cfg[key] === undefined ? '' : typeof cfg[key] === 'string' ? quote(cfg[key]) : String(cfg[key]);
            if (!values.some(function (v) { return v[0] === current; })) { values = values.concat([[current, typeof cfg[key] === 'object' || typeof cfg[key] === 'function' ? t('custom_value') : String(cfg[key])]]); }
            var input = el('select', { className: 'form-control input-sm', onchange: function () { apply(key, this.value || null); } }, values.map(function (v) { return el('option', { value: v[0], text: plain(v[1]) }); }));
            input.value = current;
            return field(label, input, hint);
        };
        // Schalter für einen festen Wert; ein abweichender Wert aus dem Code bleibt unangetastet
        var fixed = function (key, label, code, same) {
            var isSet = cfg[key] !== undefined, own = isSet && !same(cfg[key]);
            return checkbox(label + (own ? ' – ' + t('custom_value') : ''), isSet, function (value) { apply(key, value ? code : null); }, '', own);
        };
        var sameJson = function (list) { return function (value) { return JSON.stringify(value) === JSON.stringify(list); }; };
        var fixedList = function (key, label, list) { return fixed(key, label, JSON.stringify(list), sameJson(list)); };

        // Tabelle mit Zeilen; unvollständige Zeilen bleiben im Formular, werden aber noch nicht geschrieben
        var table = function (columns, rows, save, buttons) {
            var body = el('tbody'), host;
            var changed = function () { save(rows.filter(function (row) { return columns.every(function (c) { return !c.required || String(row[c.key] || '').trim(); }); })); };
            var draw = function () {
                ui.replace(body, rows.map(function (row, i) {
                    return el('tr', {}, columns.map(function (c) {
                        var input;
                        if (c.options) {
                            input = el('select', { className: 'form-control input-sm', 'aria-label': c.label, onchange: function () { row[c.key] = this.value; changed(); } }, c.options.map(function (o) { return el('option', { value: o[0], text: o[1] }); }));
                            input.value = row[c.key] || c.options[0][0];
                            return el('td', {}, input);
                        }
                        input = el('input', { type: 'text', className: 'form-control input-sm', 'aria-label': c.label, value: row[c.key] || '', placeholder: c.placeholder || '', onchange: function () { row[c.key] = this.value; if (swatch && /^#[0-9a-f]{6}$/i.test(this.value)) { swatch.value = this.value; } changed(); } });
                        var swatch = c.color ? el('input', { type: 'color', 'aria-label': c.label, value: /^#[0-9a-f]{6}$/i.test(row[c.key] || '') ? row[c.key] : '#999999', oninput: function () { input.value = row[c.key] = this.value; }, onchange: function () { changed(); } }) : null;
                        return el('td', {}, swatch ? el('div', { className: 'tpd-color' }, swatch, input) : input);
                    }), el('td', { className: 'tpd-cell-remove' }, designer.small('trash', t('remove'), function () { rows.splice(i, 1); draw(); changed(); })));
                }));
                host.querySelector('table').hidden = !rows.length;
            };
            host = el('div', { className: 'tpd-table' },
                el('table', { className: 'table table-condensed' }, el('thead', {}, el('tr', {}, columns.map(function (c) { return el('th', { text: plain(c.label) }); }), el('th'))), body),
                el('div', { className: 'tpd-inline' }, buttons.map(function (b) {
                    return el('button', { type: 'button', className: 'btn btn-default btn-xs', text: plain(b[0]), onclick: function () { var added = b[1](rows); draw(); if (added) { changed(); } else { var last = body.querySelector('tr:last-child input'); if (last) { last.focus(); } } } });
                })));
            draw();
            return host;
        };

        var heading = function (label, hint) { return [el('h4', { text: plain(label) }), help(hint)]; };
        var fields = function () { return el('div', { className: 'tpd-list' }, [].slice.call(arguments)); };
        var checks = fields;
        var needs = function (plugin) {
            return on(plugin) ? null : el('p', { className: 'tpd-needs' }, t('needs_plugin').replace('{0}', plugin) + ' ', el('button', { type: 'button', className: 'btn btn-link tpd-link', text: t('enable'), onclick: function () { designer.togglePlugin(plugin, true); } }));
        };
        var section = function (id, icon, label) {
            var content = [].slice.call(arguments, 3);
            return el('details', { className: 'tpd-section', open: designer.openSections[id], ontoggle: function () { designer.openSections[id] = this.open; } },
                el('summary', {}, el('i', { className: 'rex-icon ' + icon, 'aria-hidden': 'true' }), ' ' + plain(label)),
                el('div', { className: 'tpd-section-body' }, [].concat.apply([], content)));
        };

        // ---- Ansicht und Größe

        var legacyAutohide = LEGACY_AUTOHIDE.test(designer.source());
        var autohide = checkbox(a('auto_hide_toolbar'), legacyAutohide || cfg.toolbar_autohide === true, function (value) {
            if (!legacyAutohide) { apply('toolbar_autohide', value ? 'true' : null); return; }
            // alte Fassung des Assistenten steht als Code in setup
            var source = designer.source(), list = TinyProfileSource.properties(source) || [];
            var setup = list.filter(function (p) { return p.key === 'setup'; }).pop();
            var code = setup ? source.slice(setup.valueStart, setup.valueEnd) : '';
            if (LEGACY_AUTOHIDE.test(code)) { apply('setup', code.replace(LEGACY_AUTOHIDE, '')); }
            designer.renderSettings();
        }, t('opt_auto_hide_toolbar_help'));
        var view = section('view', 'fa-window-maximize', a('common_settings'),
            heading(t('opt_group_size')),
            fields(
                checkbox(a('autoresize'), on('autoresize'), function (value) { designer.togglePlugin('autoresize', value); }, t('opt_help_autoresize')),
                on('autoresize') ? null : size('height', a('height'), 'px|pt|em|rem|cm|mm|in|pc', t('opt_help_height'), '400'),
                number('min_height', a('min_height')), number('max_height', a('max_height')),
                size('width', a('width'), 'px|pt|em|rem|%|vh|vw|cm|mm|in|pc', t('opt_help_width'), 'auto'),
                select('resize', a('resize_handle'), [['', a('resize_vertical')], ['false', a('resize_off')], ["'both'", a('resize_both')]])),
            heading(t('opt_group_bars')),
            fields(
                select('toolbar_mode', a('toolbar_mode'), [['', t('mode_default')], ["'sliding'", a('toolbar_mode_sliding')], ["'floating'", a('toolbar_mode_floating')], ["'wrap'", a('toolbar_mode_wrap')], ["'scrolling'", a('toolbar_mode_scrolling')]], t('opt_help_toolbar_mode')),
                bool('toolbar_sticky', t('set_toolbar_sticky'), false), autohide,
                select('sidebar_type', t('opt_sidebar_type'), [['', t('mode_default')], ["'static'", t('opt_sidebar_static')], ["'floating'", t('opt_sidebar_floating')]], t('opt_help_sidebar_type')),
                bool('menubar', a('menubar'), true), bool('statusbar', t('set_statusbar'), true)),
            heading(t('opt_group_language')),
            fields(text('language', a('language'), '', 'de')));

        // ---- Text

        var formats = typeof cfg.block_formats === 'string' ? cfg.block_formats.split(';').map(function (f) { return f.trim(); }).filter(Boolean) : null;
        var tag = function (f) { return f.split('=').pop().trim(); };
        var tags = formats ? formats.map(tag) : ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'pre'];
        var headings = pills(t('set_headings'), '', ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map(function (h) {
            return pill(h.toUpperCase(), tags.indexOf(h) !== -1, function (value) {
                var list = formats ? formats.slice() : tags.map(function (x) { return (x === 'p' ? t('paragraph') : x === 'pre' ? t('preformatted') : t('heading') + ' ' + x[1]) + '=' + x; });
                list = list.filter(function (f) { return tag(f) !== h; });
                if (value) {
                    // nach der nächstkleineren Ebene einsortieren
                    var at = list.findIndex(function (f) { var x = tag(f); return /^h[1-6]$/.test(x) ? x > h : x !== 'p'; });
                    list.splice(at === -1 ? list.length : at, 0, t('heading') + ' ' + h[1] + '=' + h);
                }
                apply('block_formats', quote(list.join('; ')));
                designer.renderSettings();
            });
        }));
        var langs = Array.isArray(cfg.content_langs) ? cfg.content_langs.map(function (l) { return Object.assign({}, l); }) : [];
        var rules = cfg.for_chars_symbols_autoreplace_rules, ownRules = Array.isArray(rules) && rules.some(function (r) { return !r || Object.keys(r).some(function (k) { return typeof r[k] !== 'string'; }); });
        var ruleRows = Array.isArray(rules) && !ownRules ? rules.map(function (r) {
            if (Array.isArray(r)) { return { type: 'text', from: r[0], to: r[1] }; }
            return { type: r.re !== undefined ? 'regex' : 'text', from: r.re !== undefined ? r.re : r.from, to: r.to, source: r };
        }) : [];
        var textSection = section('text', 'fa-paragraph', t('section_text'),
            checks(bool('paste_as_text', t('set_paste_as_text'), false), bool('browser_spellcheck', t('set_browser_spellcheck'), false),
                fixedList('codesample_languages', a('default_codesample_languages'), [['HTML/XML', 'markup'], ['JavaScript', 'javascript'], ['CSS', 'css'], ['PHP', 'php'], ['Ruby', 'ruby'], ['Python', 'python'], ['Java', 'java'], ['C', 'c'], ['C#', 'csharp'], ['C++', 'cpp']].map(function (l) { return { text: l[0], value: l[1] }; }))),
            headings,
            heading(a('content_langs'), a('content_langs_help')),
            table([{ key: 'title', label: a('content_langs_title'), required: true, placeholder: byLang('Deutsch', 'German') }, { key: 'code', label: a('content_langs_code'), required: true, placeholder: 'de' }, { key: 'customCode', label: a('content_langs_customcode') }], langs, function (list) {
                apply('content_langs', list.length ? JSON.stringify(list.map(function (l) { var copy = Object.assign({}, l); if (!copy.customCode) { delete copy.customCode; } return copy; })) : null);
            }, [[a('content_langs_add'), function (list) { list.push({}); }], [a('content_langs_presets'), function (list) {
                LANGUAGES.forEach(function (l) { if (!list.some(function (x) { return x.code === l[1]; })) { list.push({ title: l[0], code: l[1] }); } });
                return true;
            }]]),
            heading(a('autoreplace'), a('autoreplace_help')), needs('for_chars_symbols'),
            checks(bool('for_chars_symbols_autoreplace', a('autoreplace_enabled'), false), bool('for_chars_symbols_autoreplace_defaults', a('autoreplace_defaults'), true), bool('for_chars_symbols_disable_emoticons', a('disable_emoticons'), false)),
            ownRules ? el('p', { className: 'help-block', text: t('custom_value') }) : table([{ key: 'type', label: a('autoreplace_type'), options: [['text', 'Text'], ['regex', 'Regex']] }, { key: 'from', label: a('autoreplace_from'), required: true }, { key: 'to', label: a('autoreplace_to') }], ruleRows, function (list) {
                apply('for_chars_symbols_autoreplace_rules', list.length ? JSON.stringify(list.map(function (r) {
                    var rule = Object.assign({}, r.source);
                    delete rule.re; delete rule.from;
                    rule[r.type === 'regex' ? 're' : 'from'] = r.from;
                    rule.to = r.to || '';
                    return rule;
                })) : null);
            }, [[a('autoreplace_add'), function (list) { list.push({ type: 'text' }); }], [a('autoreplace_examples'), function (list) {
                list.push({ type: 'text', from: '-->', to: '→' }, { type: 'text', from: '<--', to: '←' }, { type: 'regex', from: '\\(kw(\\d{1,2})\\)', to: 'KW $1' });
                return true;
            }]]),
            help(a('autoreplace_hint')));

        // ---- Links und URLs

        var yform = cfg.link_yform_tables && typeof cfg.link_yform_tables === 'object' ? cfg.link_yform_tables : {};
        var yformRows = Array.isArray(yform.items) ? yform.items.map(function (i) { return Object.assign({}, i); }) : [];
        var yformTitle = yform.title || 'YForm';
        var saveYform = function (list) {
            apply('link_yform_tables', list.length ? JSON.stringify(Object.assign({}, yform, { title: yformTitle, items: list.map(function (i) { var copy = Object.assign({}, i); if (!copy.url) { delete copy.url; } return copy; }) }), null, 1) : null);
        };
        var complete = function () { return yformRows.filter(function (i) { return i.table && i.field; }); };
        var linkSection = section('link', 'fa-link', t('section_link'),
            checks(
                fixedList('link_target_list', a('link_target_list_label'), [{ title: '— ' + plain(a('link_target_none')), value: '' }, { title: plain(a('link_target_blank')), value: '_blank' }]),
                fixedList('link_rel_list', a('default_rellist'), [{ title: a('none'), value: '' }, { title: 'Nofollow', value: 'nofollow' }]),
                fixed('link_attributes_postprocess', a('link_noreferrer_label'), NOREFERRER, function (value) { return typeof value === 'function' && String(value).replace(/\s+/g, '') === NOREFERRER.replace(/\s+/g, ''); }),
                fixed('link_default_protocol', a('link_default_https_label'), "'https'", function (value) { return value === 'https'; })),
            heading(a('url_encoding_options')),
            checks(bool('relative_urls', a('relative_urls'), true), bool('remove_script_host', a('remove_script_host'), true), bool('convert_urls', a('convert_urls'), true, t('opt_convert_urls_help'))),
            fields(text('document_base_url', a('document_base_url'), '', '/'),
                select('entity_encoding', a('entity_encoding'), [['', t('mode_default')], ["'raw'", 'raw'], ["'named'", 'named'], ["'numeric'", 'numeric']], t('opt_entity_encoding_help'))),
            heading(a('link_yform_section')), needs('link_yform'),
            fields(field(t('opt_yform_title'), el('input', { type: 'text', className: 'form-control input-sm', value: yformTitle, onchange: function () { yformTitle = this.value.trim() || 'YForm'; if (complete().length) { saveYform(complete()); } } }))),
            table([{ key: 'title', label: t('opt_yform_label') }, { key: 'table', label: t('opt_yform_table'), required: true, placeholder: 'rex_…' }, { key: 'field', label: t('opt_yform_field'), required: true, placeholder: 'name' }, { key: 'url', label: t('opt_yform_url') }], yformRows, saveYform, [[t('opt_yform_add'), function (list) { list.push({}); }]]),
            help(a('link_schema_help')));

        // ---- Farben

        var flat = Array.isArray(cfg.color_map_raw) ? cfg.color_map_raw : [], colors = [];
        for (var i = 0; i + 1 < flat.length; i += 2) { colors.push({ color: String(flat[i]), label: String(flat[i + 1]) }); }
        var colorSection = section('color', 'fa-eyedropper', a('color_mapping'),
            checks(bool('custom_colors', a('custom_colors'), true)), fields(number('color_cols', a('color_cols'), 20)),
            help(t('opt_color_help')),
            table([{ key: 'color', label: a('color_mapping_color'), required: true, color: true, placeholder: '#1d4ed8' }, { key: 'label', label: a('color_mapping_label'), required: true }], colors, function (list) {
                apply('color_map_raw', list.length ? JSON.stringify([].concat.apply([], list.map(function (c) { return [/^[0-9a-f]{3,8}$/i.test(c.color) ? '#' + c.color : c.color, c.label]; }))) : null);
            }, [[a('color_mapping_add'), function (list) { list.push({}); }], [a('color_mapping_demo'), function (list) {
                for (var k = 0; k < COLORS.length; k += 2) { list.push({ color: COLORS[k], label: COLORS[k + 1] }); }
                return true;
            }]]));

        // ---- Bilder

        var json = function (key, label) {
            return field(label, el('textarea', {
                className: 'form-control input-sm tpd-json', rows: '5', spellcheck: 'false', placeholder: '[{"label": "…", "class": "…"}]', value: Array.isArray(cfg[key]) ? JSON.stringify(cfg[key], null, 1) : '', onchange: function () {
                    var value = this.value.trim(), parsed = null, valid = true;
                    try { parsed = value ? JSON.parse(value) : null; valid = parsed === null || Array.isArray(parsed); } catch (e) { valid = false; }
                    this.closest('.tpd-field').classList.toggle('has-error', !valid);
                    if (valid) { apply(key, parsed ? JSON.stringify(parsed) : null); }
                }
            }), '', true);
        };
        var breakpoint = el('select', { className: 'form-control input-sm' }, [['', t('opt_all_viewports')], ['@s', 'UIkit @s (≥640px)'], ['@m', 'UIkit @m (≥960px)'], ['@l', 'UIkit @l (≥1200px)'], ['sm', 'Bootstrap sm (≥576px)'], ['md', 'Bootstrap md (≥768px)'], ['lg', 'Bootstrap lg (≥992px)']].map(function (o) { return el('option', { value: o[0], text: o[1] }); }));
        breakpoint.value = designer.imageBreakpoint || '';
        breakpoint.addEventListener('change', function () { designer.imageBreakpoint = this.value; });
        var template = el('select', {
            className: 'form-control input-sm', onchange: function () {
                var keys = ['imagewidth_presets', 'imagealign_presets', 'imageeffect_presets'];
                var overwrite = keys.some(function (k) { return cfg[k] !== undefined; });
                if (!this.value || (overwrite && !window.confirm(t('opt_image_confirm')))) { this.value = ''; return; }
                var sets = imagePresets(this.value, breakpoint.value), changes = keys.map(function (k, n) { return [k, JSON.stringify(sets[n])]; });
                changes.push(['object_resizing', 'false']);
                if (cfg.extended_valid_elements === undefined) { changes.push(['extended_valid_elements', quote('figure[class|style|contenteditable],figcaption[contenteditable]')]); }
                if (!on('for_images')) { changes.push(['plugins', quote(active.concat('for_images').join(' '))]); }
                if (applyAll(changes)) { designer.render(); designer.renderSettings(); }
            }
        }, [['', '–'], ['uikit', 'UIkit 3'], ['bootstrap', 'Bootstrap 5'], ['general', t('opt_general_template')]].map(function (o) { return el('option', { value: o[0], text: o[1] }); }));
        var categories = [['', a('mediapaste_profile_paste_inherit_global')]].concat((options.media_categories || []).map(function (c) { return [String(c.id), new Array((c.depth || 0) + 1).join('– ') + c.name]; }));
        var imageSection = section('image', 'fa-image', t('section_image'),
            checks(bool('object_resizing', t('set_object_resizing'), true), bool('image_caption', a('image_caption'), false), bool('image_uploadtab', a('image_uploadtab'), true)),
            fields(text('tinymce_media_type', a('media_manager_type'), '', 'tiny')),
            heading(a('imagewidth'), a('imagewidth_help')), needs('for_images'),
            fields(field(a('imagewidth_breakpoint'), breakpoint), field(a('imagewidth_template'), template)),
            fields(json('imagewidth_presets', t('opt_image_widths')), json('imagealign_presets', t('opt_image_aligns')), json('imageeffect_presets', t('opt_image_effects'))),
            checks(bool('image_compat_warn', a('imagewidth_compat_warn'), false)),
            heading(t('opt_mediapaste')), needs('mediapaste'),
            fields(select('mediapaste_default_category', a('mediapaste_profile_category_override'), categories),
                select('mediapaste_allow_image_paste', a('mediapaste_profile_paste_override'), [['', a('mediapaste_profile_paste_inherit_global')], ['true', a('mediapaste_profile_paste_allow')], ['false', a('mediapaste_profile_paste_block')]])));

        // ---- Tabellen: table_appearance_options als Objekt (TinyMCE 8.11)

        var parts = ['cellspacing', 'cellpadding', 'borderwidth', 'caption'], raw = cfg.table_appearance_options, shown = {};
        parts.forEach(function (f) { shown[f] = raw === undefined || raw === true ? true : raw && typeof raw === 'object' ? raw[f] !== false : false; });
        var tableSection = section('table', 'fa-table', t('section_table'), needs('table'),
            pills(t('set_table'), '', parts.map(function (f) {
                return pill(t('table_' + f), shown[f], function (value) {
                    shown[f] = value;
                    var off = parts.filter(function (x) { return !shown[x]; });
                    apply('table_appearance_options', !off.length ? null : off.length === parts.length ? 'false' : '{ ' + off.map(function (x) { return x + ': false'; }).join(', ') + ' }');
                });
            })),
            pills(t('opt_table_tabs'), '', ['table_advtab', 'table_row_advtab', 'table_cell_advtab'].map(function (key) {
                return pill(a(key), cfg[key] === undefined ? true : !!cfg[key], function (value) { apply(key, value ? null : 'false'); });
            })));

        // ---- Listen

        var styles = function (key, label, known) {
            var value = cfg[key], current = value === undefined ? known.slice() : (Array.isArray(value) ? value : String(value).split(',')).map(function (s) { return String(s).trim(); }).filter(Boolean);
            return pills(label, '', known.concat(current.filter(function (s) { return known.indexOf(s) === -1; })).map(function (s) {
                return pill(s, current.indexOf(s) !== -1, function (checked) {
                    current = checked ? known.concat(current).filter(function (x, n, all) { return all.indexOf(x) === n && (x === s || current.indexOf(x) !== -1); }) : current.filter(function (x) { return x !== s; });
                    apply(key, current.join() === known.join() ? null : quote(current.join(',')));
                });
            }));
        };
        var listSection = section('list', 'fa-list-ol', a('list_style_options'), needs('advlist'), help(a('list_style_options_help')),
            styles('advlist_bullet_styles', a('list_bullet_styles'), BULLET_STYLES), styles('advlist_number_styles', a('list_number_styles'), NUMBER_STYLES));

        // ---- Layout-Regeln und Inhaltsverzeichnis

        var layoutSection = section('layout', 'fa-sitemap', a('layout_rules'), help(a('layout_rules_help') + ' ' + t('opt_layout_hint')),
            checks(
                bool('for_layout_rules_no_images_in_headings', a('layout_no_images_in_headings'), false, a('layout_no_images_in_headings_help')),
                bool('for_layout_rules_collapse_empty_paragraphs', a('layout_collapse_empty'), false, a('layout_collapse_empty_help')),
                bool('for_layout_rules_clear_empty_paragraphs', a('layout_delete_empty'), false, a('layout_delete_empty_help')),
                bool('for_layout_rules_convert_lines_to_hr', a('layout_lines_to_hr'), false, a('layout_lines_to_hr_help'))),
            fields(text('for_layout_rules_clear_element_class', a('layout_clear_element'), '', 'uk-margin'), text('for_layout_rules_hr_class', a('layout_hr_class'), '', 'uk-divider-icon')));
        var tocSection = section('toc', 'fa-list-alt', a('toc_settings'), needs('for_toc'), help(t('opt_toc_hint')),
            fields(number('toc_depth', a('toc_depth'), 6), select('toc_header', a('toc_header_tag'), [['', 'p']].concat(['div', 'strong', 'h2', 'h3', 'h4', 'h5', 'h6'].map(function (x) { return [quote(x), x]; }))), text('toc_class', a('toc_class'))));

        // ---- Barrierefreiheit: Regeln des Prüfers

        var a11y = designer.a11yRules || [], off = cfg.a11y_rules && typeof cfg.a11y_rules === 'object' ? Object.assign({}, cfg.a11y_rules) : {};
        var a11ySection = a11y.length ? section('a11y', 'fa-universal-access', t('opt_a11y'), needs('for_a11y'), help(t('opt_a11y_hint')),
            ['error', 'warn', 'info'].map(function (severity) {
                return [el('h4', { text: t('opt_a11y_' + severity) }), fields.apply(null, a11y.filter(function (r) { return r.severity === severity; }).map(function (r) {
                    return checkbox(r.label, off[r.id] !== false, function (value) {
                        if (value) { delete off[r.id]; } else { off[r.id] = false; }
                        apply('a11y_rules', Object.keys(off).length ? JSON.stringify(off) : null);
                    });
                }))];
            }).reduce(function (x, y) { return x.concat(y); }, []),
            heading(t('opt_a11y_contrast'), t('opt_a11y_contrast_hint')),
            fields(text('a11y_content_background', t('opt_a11y_background'), '', '#ffffff'), text('a11y_content_color', t('opt_a11y_color'), '', '#222222'))) : null;

        return [view, textSection, linkSection, colorSection, imageSection, tableSection, listSection, tocSection, layoutSection, a11ySection];
    }

    global.TinyProfileSettings = { render: render };
})(window);

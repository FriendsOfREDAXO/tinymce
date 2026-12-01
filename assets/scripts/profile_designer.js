/**
 * Visueller Profil-Designer: Toolbar per Drag & Drop, Klick oder Tastatur zusammenstellen, häufige Einstellungen
 * ohne Code, Live-Vorschau mit dem echten Editor. Schreibt über TinyProfileSource nur die geänderten Eigenschaften
 * in den Profiltext; eigener Code bleibt unangetastet.
 */
(function ($) {
    'use strict';
    if (!$) { return; }

    var PREVIEW = '__designer_preview__';
    var CATALOG = '__designer_catalog__';
    var i18n = {};

    function t(key) { return i18n[key] || key; }

    function el(tag, props) {
        var node = document.createElement(tag);
        Object.keys(props || {}).forEach(function (key) {
            var value = props[key];
            if (value === null || value === undefined || value === false) { return; }
            if (key === 'className') { node.className = value; }
            else if (key === 'text') { node.textContent = value; }
            else if (key === 'html') { node.innerHTML = value; }
            else if (key.slice(0, 2) === 'on') { node.addEventListener(key.slice(2).toLowerCase(), value); }
            else if (key === 'checked' || key === 'value' || key === 'disabled') { node[key] = value; }
            else { node.setAttribute(key, value === true ? '' : String(value)); }
        });
        for (var i = 2; i < arguments.length; i++) {
            [].concat(arguments[i]).forEach(function (child) { if (child) { node.append(child); } });
        }
        return node;
    }

    function replace(node, children) {
        node.replaceChildren.apply(node, children.filter(Boolean));
    }

    // ---- Werkzeuge: Bereiche der Palette

    var CATEGORIES = [
        ['edit', ['undo', 'redo', 'cut', 'copy', 'paste', 'pastetext', 'selectall', 'searchreplace', 'remove', 'newdocument', 'restoredraft', 'save']],
        ['format', ['blocks', 'styles', 'stylesets', 'fontfamily', 'fontsize', 'fontsizeinput', 'lineheight', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'quote']],
        ['text', ['bold', 'italic', 'underline', 'strikethrough', 'subscript', 'superscript', 'forecolor', 'backcolor', 'language', 'removeformat']],
        ['paragraph', ['bullist', 'numlist', 'outdent', 'indent', 'align', 'alignleft', 'aligncenter', 'alignright', 'alignjustify', 'alignnone', 'ltr', 'rtl']],
        ['insert', ['link', 'unlink', 'openlink', 'link_yform', 'phonelink', 'anchor', 'image', 'media', 'table', 'hr', 'charmap', 'emoticons', 'accordion', 'codesample', 'insertdatetime', 'pagebreak', 'nonbreaking', 'snippets']],
        ['view', ['code', 'fullscreen', 'preview', 'print', 'visualblocks', 'visualchars', 'visualaid', 'wordcount', 'help']],
        ['for', []], ['addon', []], ['table', []], ['other', []]
    ];
    // Auswahllisten ohne eigenen Eintrag in der Registry
    var SELECTS = { blocks: 'Blocks', styles: 'Formats', stylesets: 'Style-Sets', fontfamily: 'Fonts', fontsize: 'Font sizes', fontsizeinput: 'Font size', align: 'Align', language: 'Language' };
    var LABELS = { quote: true, forecolor: true, backcolor: true, lineheight: true, remove: true };
    // Nur für Kontextleisten gedacht
    var CONTEXT_ONLY = /^(cancel|accordion(toggle|remove)|quick(image|table)|phonelink_remove|for_(htmlembed|oembed|video|toc)_.+|imageshowpool|imageswappool)$/;
    var KEEP = { for_toc_insert: true, for_toc_update: true };
    var CORE_PLUGIN = { for_images: ['imagewidth', 'imageeffect', 'imagewidthdialog', 'imagealt', 'imagecaption', 'for_imagealignleft', 'for_imagealigncenter', 'for_imagealignright', 'for_imagealignnone'] };

    var PRESETS = {
        preset_minimal: [[['bold', 'italic'], ['bullist', 'numlist'], ['link', 'unlink'], ['undo', 'redo']]],
        preset_standard: [[['undo', 'redo'], ['blocks'], ['bold', 'italic', 'underline'], ['bullist', 'numlist', 'blockquote'], ['link', 'image', 'table'], ['removeformat', 'code', 'fullscreen']]],
        preset_full: [
            [['undo', 'redo'], ['blocks', 'stylesets'], ['bold', 'italic', 'underline', 'strikethrough'], ['forecolor', 'backcolor'], ['removeformat']],
            [['alignleft', 'aligncenter', 'alignright'], ['bullist', 'numlist', 'outdent', 'indent'], ['link', 'unlink', 'anchor', 'image', 'media', 'table'], ['blockquote', 'hr', 'charmap', 'accordion'], ['searchreplace', 'visualblocks', 'code', 'fullscreen', 'help']]
        ]
    };

    /**
     * Alle Schaltflächen des installierten Editors mit Icon, Bezeichnung und Plugin ermitteln:
     * ein unsichtbarer Editor mit allen Plugins; beim Start jedes Plugins wird mitgeschrieben, was es anmeldet.
     */
    function loadCatalog(done) {
        var options = rex.tinymceProfileOptions || {};
        var external = rex.tinyExternalPlugins || {};
        var plugins = Array.from(new Set((options.plugins || []).concat(Object.keys(external)))).filter(function (p) { return p !== 'autosave' && p !== 'autoresize'; });
        var owner = {}, current = '', manager = tinymce.PluginManager, originalGet = manager.get;
        manager.get = function (name) {
            var factory = originalGet.call(manager, name);
            if (typeof factory !== 'function') { return factory; }
            var wrapped = function () {
                current = name;
                try { return factory.apply(this, arguments); } finally { current = ''; }
            };
            return Object.assign(wrapped, factory);
        };
        var host = el('div', { className: 'tpd-catalog-host', 'aria-hidden': 'true' }, el('textarea', { className: 'tiny-editor', 'data-profile': CATALOG, id: 'tpd-catalog', tabindex: '-1' }));
        document.body.append(host);
        var finished = false;
        var finish = function (editor) {
            if (finished) { return; }
            finished = true;
            manager.get = originalGet;
            var catalog = {};
            if (editor) {
                var all = editor.ui.registry.getAll();
                var icons = Object.assign({}, (tinymce.IconManager.get('default') || {}).icons, all.icons);
                Object.keys(all.buttons).forEach(function (id) {
                    var spec = all.buttons[id];
                    catalog[id] = {
                        // Farbknöpfe hängen den Namen der Farbe an, einige Bezeichnungen fehlen in den Sprachdateien
                        label: LABELS[id] ? t('tool_' + id) : tinymce.translate(spec.tooltip || spec.text || id) || id,
                        text: spec.text ? tinymce.translate(spec.text) : '',
                        icon: spec.icon && icons[spec.icon] ? icons[spec.icon] : '',
                        menu: spec.type === 'menubutton' || spec.type === 'splitbutton',
                        plugin: owner[id] || ''
                    };
                });
                Object.keys(SELECTS).forEach(function (id) {
                    if (catalog[id] && catalog[id].icon) { return; }
                    catalog[id] = { label: t('tool_' + id), text: t('tool_' + id), icon: '', menu: true, plugin: '' };
                });
                var id = editor.id;
                setTimeout(function () { var e = tinymce.get(id); if (e) { e.remove(); } host.remove(); }, 0);
            } else {
                host.remove();
            }
            done(catalog);
        };
        tinyprofiles[CATALOG] = {
            plugins: plugins.join(' '), toolbar: false, menubar: false, statusbar: false, height: 120, promotion: false,
            language: (document.documentElement.lang || 'de').slice(0, 2) === 'en' ? undefined : (document.documentElement.lang || 'de').slice(0, 2),
            content_langs: [{ title: 'Deutsch', code: 'de' }],
            link_yform_tables: { title: 'YForm', items: [] },
            setup: function (editor) {
                var registry = editor.ui.registry;
                ['addButton', 'addToggleButton', 'addMenuButton', 'addSplitButton', 'addGroupToolbarButton'].forEach(function (method) {
                    var original = registry[method];
                    if (!original) { return; }
                    registry[method] = function (id) {
                        if (current) { owner[String(id).toLowerCase()] = current; }
                        return original.apply(registry, arguments);
                    };
                });
                editor.on('init', function () { setTimeout(function () { finish(editor); }, 50); });
            }
        };
        if (!tinyprofiles[CATALOG].language) { delete tinyprofiles[CATALOG].language; }
        try { tiny_init($(host)); } catch (e) { console.error(e); finish(null); }
        setTimeout(function () { finish(tinymce.get('tpd-catalog')); }, 8000);
    }

    // ---- Werte lesen

    function tokens(value) { return String(value || '').trim().split(/\s+/).filter(Boolean); }

    /** toolbar-Option → Zeilen aus Gruppen; null, wenn sie anders aufgebaut ist (z. B. benannte Gruppen) */
    function readToolbar(cfg) {
        var value = cfg.toolbar;
        if (Object.keys(cfg).some(function (k) { return /^toolbar\d$/.test(k); })) { return null; }
        if (value === undefined || value === true) { return tokensToRows(['undo redo | styles | bold italic | alignleft aligncenter alignright alignjustify | outdent indent']); }
        if (value === false) { return []; }
        if (typeof value === 'string') { return tokensToRows([value]); }
        if (Array.isArray(value) && value.every(function (r) { return typeof r === 'string'; })) { return tokensToRows(value); }
        return null;
    }

    function tokensToRows(rows) {
        return rows.map(function (row) {
            return row.split('|').map(tokens).filter(function (g) { return g.length; });
        }).filter(function (r) { return r.length; });
    }

    function quote(text) { return "'" + String(text).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, ' ') + "'"; }

    function toolbarCode(rows) {
        var lines = rows.map(function (row) {
            return row.filter(function (g) { return g.length; }).map(function (g) { return g.join(' '); }).join(' | ');
        }).filter(Boolean);
        if (!lines.length) { return 'false'; }
        return lines.length === 1 ? quote(lines[0]) : '[' + lines.map(quote).join(', ') + ']';
    }

    function Designer($textarea) {
        this.$textarea = $textarea;
        this.textarea = $textarea[0];
        this.catalog = null;
        this.rows = [];
        this.selected = [0, 0];
        this.drag = null;
        this.filter = '';
        this.root = el('section', { className: 'tpd', 'aria-label': t('title') }, el('p', { className: 'tpd-loading' }, el('i', { className: 'rex-icon fa-spinner fa-spin', 'aria-hidden': 'true' }), ' ' + t('loading')));
        var anchor = this.textarea.closest('dl') || this.textarea.parentNode;
        anchor.parentNode.insertBefore(this.root, anchor);
        var self = this;
        loadCatalog(function (catalog) {
            self.catalog = catalog;
            self.build();
            self.read();
        });
        // Änderungen im Textfeld oder durch den Profil-Assistenten übernehmen
        this.textarea.addEventListener('input', function () { self.readLater(); });
        $textarea.on('tinymce:profile-updated change', function () { self.readLater(); });
        var cm = this.codeMirror();
        if (cm) { cm.on('change', function () { self.readLater(); }); }
        setTimeout(function () {
            var late = self.codeMirror();
            if (late && late !== cm) { late.on('change', function () { self.readLater(); }); }
        }, 1500);
    }

    Designer.prototype.codeMirror = function () {
        var next = this.textarea.nextElementSibling;
        return next && next.classList.contains('CodeMirror') ? next.CodeMirror : null;
    };

    Designer.prototype.source = function () {
        var cm = this.codeMirror();
        return cm ? cm.getValue() : this.textarea.value;
    };

    /** Eine Eigenschaft in den Profiltext schreiben */
    Designer.prototype.write = function (key, code) {
        var next = TinyProfileSource.set(this.source(), key, code);
        if (next === null) {
            this.message(t('write_failed').replace('{0}', key), 'danger');
            return false;
        }
        this.writing = true;
        var cm = this.codeMirror();
        if (cm) { cm.setValue(next); }
        this.textarea.value = next;
        this.writing = false;
        this.cfg = TinyProfileSource.parse(next) || {};
        this.syncAssistant();
        return true;
    };

    /** Profil-Assistent nachziehen, sonst schriebe er beim Übernehmen den alten Stand zurück */
    Designer.prototype.syncAssistant = function () {
        clearTimeout(this.assistantTimer);
        var self = this;
        this.assistantTimer = setTimeout(function () {
            var $body = $('#tinymce-profile-assistant > .panel-body');
            if ($body.length && typeof loadFromConfig === 'function') { loadFromConfig(self.$textarea, $body); }
        }, 400);
    };

    Designer.prototype.readLater = function () {
        if (this.writing || !this.catalog) { return; }
        clearTimeout(this.readTimer);
        var self = this;
        this.readTimer = setTimeout(function () { self.read(); }, 400);
    };

    Designer.prototype.message = function (text, type) {
        this.messageEl.className = 'tpd-message alert alert-' + (type || 'info');
        this.messageEl.textContent = text || '';
        this.messageEl.hidden = !text;
    };

    Designer.prototype.read = function () {
        var source = this.source();
        if (source === this.lastSource) { return; }
        this.lastSource = source;
        var cfg = TinyProfileSource.parse(source);
        var editable = cfg !== null && TinyProfileSource.properties(source) !== null;
        this.body.hidden = !editable;
        if (!editable) {
            this.message(t('unreadable'), 'warning');
            return;
        }
        this.cfg = cfg;
        this.message('');
        var rows = readToolbar(cfg);
        this.toolbarLocked = rows === null;
        this.rows = rows || [];
        this.selected = [0, 0];
        this.render();
        this.renderSettings();
        this.previewLater();
    };

    // ---- Aufbau

    Designer.prototype.build = function () {
        var self = this;
        this.messageEl = el('div', { className: 'tpd-message', role: 'status', hidden: true });
        this.toolbarEl = el('div', { className: 'tpd-rows' });
        this.paletteEl = el('div', { className: 'tpd-palette' });
        this.pluginsEl = el('div', { className: 'tpd-plugins' });
        this.settingsEl = el('div', { className: 'tpd-settings' });
        this.previewEl = el('div', { className: 'tpd-preview' });
        this.liveEl = el('div', { className: 'tpd-sr', 'aria-live': 'polite' });
        var search = el('input', { type: 'search', className: 'form-control input-sm tpd-search', placeholder: t('filter'), 'aria-label': t('filter'), oninput: function () { self.filter = this.value.toLowerCase(); self.renderPalette(); } });
        var presets = el('div', { className: 'tpd-presets' }, el('span', { text: t('presets') + ':' }), Object.keys(PRESETS).map(function (key) {
            return el('button', {
                type: 'button', className: 'btn btn-default btn-xs', text: t(key), onclick: function () {
                    if (self.rows.length && !window.confirm(t('preset_confirm'))) { return; }
                    self.rows = PRESETS[key].map(function (r) { return r.map(function (g) { return g.filter(function (id) { return self.catalog[id]; }); }).filter(function (g) { return g.length; }); });
                    self.selected = [0, 0];
                    self.toolbarLocked = false;
                    self.changed([].concat.apply([], [].concat.apply([], self.rows)));
                }
            });
        }));
        this.body = el('div', { className: 'tpd-grid' },
            el('div', { className: 'tpd-main' },
                el('div', { className: 'tpd-card tpd-card--toolbar' },
                    el('div', { className: 'tpd-head' }, el('h3', { text: t('toolbar') }), presets),
                    this.toolbarEl,
                    el('p', { className: 'help-block', text: t('toolbar_hint') })),
                el('div', { className: 'tpd-card' },
                    el('div', { className: 'tpd-head' }, el('h3', { text: t('tools') }), search),
                    el('p', { className: 'help-block', text: t('tools_hint') }),
                    this.paletteEl),
                el('div', { className: 'tpd-card' }, el('h3', { text: t('settings') }), this.settingsEl),
                el('details', { className: 'tpd-card' }, el('summary', { text: t('plugins') }), el('p', { className: 'help-block', text: t('plugins_hint') }), this.pluginsEl)),
            el('div', { className: 'tpd-side' },
                el('div', { className: 'tpd-card' }, el('h3', { text: t('preview') }), el('p', { className: 'help-block', text: t('preview_hint') }), this.previewEl)));
        replace(this.root, [this.messageEl, this.body, this.liveEl]);
    };

    Designer.prototype.render = function () {
        this.renderToolbar();
        this.renderPalette();
        this.renderPlugins();
    };

    Designer.prototype.plugins = function () {
        var value = this.cfg.plugins;
        return Array.isArray(value) ? [].concat.apply([], value.map(tokens)) : tokens(value);
    };

    Designer.prototype.writePlugins = function (list) {
        return this.write('plugins', quote(Array.from(new Set(list)).join(' ')));
    };

    Designer.prototype.pluginOf = function (id) {
        var keys = Object.keys(CORE_PLUGIN);
        for (var i = 0; i < keys.length; i++) { if (CORE_PLUGIN[keys[i]].indexOf(id) !== -1) { return keys[i]; } }
        return (this.catalog[id] || {}).plugin || '';
    };

    /** Toolbar wurde geändert: speichern, fehlende Plugins der neuen Werkzeuge einschalten, Anzeige erneuern */
    Designer.prototype.changed = function (added) {
        var self = this;
        if (!this.write('toolbar', toolbarCode(this.rows))) { this.lastSource = null; this.read(); return; }
        var active = this.plugins();
        var missing = Array.from(new Set((added || []).map(function (id) { return self.pluginOf(id); }).filter(function (p) { return p && active.indexOf(p) === -1; })));
        if (missing.length && this.writePlugins(active.concat(missing))) {
            this.message(t('plugins_enabled').replace('{0}', missing.join(', ')), 'info');
        } else {
            this.message('');
        }
        this.lastSource = this.source();
        this.render();
        this.previewLater();
    };

    // ---- Toolbar

    Designer.prototype.iconOf = function (id) {
        var item = this.catalog[id] || {};
        if (item.icon) { return el('span', { className: 'tpd-icon', html: item.icon, 'aria-hidden': 'true' }); }
        return el('span', { className: 'tpd-icon tpd-icon--text', text: item.text || item.label || id, 'aria-hidden': 'true' });
    };

    Designer.prototype.small = function (icon, label, action, disabled) {
        return el('button', { type: 'button', className: 'tpd-small', title: label, 'aria-label': label, disabled: !!disabled, onclick: function (e) { e.stopPropagation(); action(); } }, el('i', { className: 'rex-icon fa-' + icon, 'aria-hidden': 'true' }));
    };

    Designer.prototype.renderToolbar = function () {
        var self = this;
        if (this.toolbarLocked) {
            replace(this.toolbarEl, [el('p', { className: 'tpd-locked', text: t('toolbar_locked') })]);
            return;
        }
        var rows = this.rows.map(function (row, r) {
            var groups = row.map(function (group, g) {
                var isSelected = self.selected[0] === r && self.selected[1] === g;
                var node = el('div', { className: 'tpd-group' + (isSelected ? ' is-selected' : ''), role: 'group', 'aria-label': t('group') + ' ' + (g + 1), onclick: function () { self.select(r, g); } },
                    el('div', { className: 'tpd-items' }, group.length ? group.map(function (id, p) { return self.chip(id, r, g, p); }) : el('span', { className: 'tpd-empty', text: t('empty_group') })),
                    el('div', { className: 'tpd-actions' },
                        self.small('chevron-left', t('move_left'), function () { self.moveGroup(r, g, -1); }, g === 0),
                        self.small('chevron-right', t('move_right'), function () { self.moveGroup(r, g, 1); }, g === row.length - 1),
                        self.small('trash', t('remove_group'), function () { row.splice(g, 1); if (!row.length) { self.rows.splice(r, 1); } self.selected = [Math.max(0, r - (row.length ? 0 : 1)), 0]; self.changed(); })));
                self.dropTarget(node, r, g);
                return node;
            });
            return el('div', { className: 'tpd-row', role: 'group', 'aria-label': t('row') + ' ' + (r + 1) }, groups,
                el('button', { type: 'button', className: 'tpd-add', title: t('add_group'), 'aria-label': t('add_group'), onclick: function () { row.push([]); self.selected = [r, row.length - 1]; self.renderToolbar(); } }, '+'));
        });
        rows.push(el('button', { type: 'button', className: 'btn btn-default btn-xs tpd-add-row', onclick: function () { self.rows.push([[]]); self.selected = [self.rows.length - 1, 0]; self.renderToolbar(); } }, el('i', { className: 'rex-icon fa-plus', 'aria-hidden': 'true' }), ' ' + t('add_row')));
        replace(this.toolbarEl, rows);
    };

    Designer.prototype.select = function (r, g) {
        this.selected = [r, g];
        var self = this;
        this.toolbarEl.querySelectorAll('.tpd-row').forEach(function (row, i) {
            row.querySelectorAll('.tpd-group').forEach(function (group, j) { group.classList.toggle('is-selected', i === self.selected[0] && j === self.selected[1]); });
        });
    };

    Designer.prototype.chip = function (id, r, g, p) {
        var self = this, item = this.catalog[id], plugin = this.pluginOf(id);
        var inactive = item && plugin && this.plugins().indexOf(plugin) === -1;
        var label = (item ? item.label : id) + (!item ? ' – ' + t('unknown') : inactive ? ' – ' + t('plugin_missing').replace('{0}', plugin) : '');
        var chip = el('span', { className: 'tpd-chip' + (!item ? ' is-unknown' : inactive ? ' is-inactive' : ''), draggable: 'true', tabindex: '0', role: 'button', title: label + ' (' + id + ')', 'aria-label': label, 'data-id': id },
            this.iconOf(id), item && item.menu ? el('span', { className: 'tpd-caret', 'aria-hidden': 'true' }) : null,
            el('button', { type: 'button', className: 'tpd-remove', tabindex: '-1', 'aria-label': t('remove') + ': ' + label, onclick: function (e) { e.stopPropagation(); self.rows[r][g].splice(p, 1); self.changed(); } }, '×'));
        chip.addEventListener('dragstart', function (e) {
            self.drag = { id: id, from: [r, g, p] };
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', id);
            chip.classList.add('is-dragging');
        });
        chip.addEventListener('dragend', function () { self.drag = null; chip.classList.remove('is-dragging'); });
        chip.addEventListener('focus', function () { self.select(r, g); });
        chip.addEventListener('keydown', function (e) {
            var dir = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
            if (e.key === 'Delete' || e.key === 'Backspace') {
                e.preventDefault();
                self.rows[r][g].splice(p, 1);
                self.changed();
                self.focusChip(r, g, Math.max(0, p - 1));
            } else if (dir && e.altKey) {
                e.preventDefault();
                self.moveItem(r, g, p, dir);
            } else if (dir) {
                e.preventDefault();
                var all = Array.from(self.toolbarEl.querySelectorAll('.tpd-chip')), next = all[all.indexOf(chip) + dir];
                if (next) { next.focus(); }
            }
        });
        return chip;
    };

    Designer.prototype.focusChip = function (r, g, p) {
        var self = this;
        requestAnimationFrame(function () {
            var row = self.toolbarEl.querySelectorAll('.tpd-row')[r];
            var group = row && row.querySelectorAll('.tpd-group')[g];
            var chip = group && group.querySelectorAll('.tpd-chip')[p];
            if (chip) { chip.focus(); }
        });
    };

    Designer.prototype.moveItem = function (r, g, p, dir) {
        var row = this.rows[r], list = row[g], target = p + dir;
        if (target >= 0 && target < list.length) {
            var swap = list[p]; list[p] = list[target]; list[target] = swap;
            this.changed();
            this.focusChip(r, g, target);
        } else if (row[g + dir]) {
            // über den Rand: in die Nachbargruppe
            var id = list.splice(p, 1)[0], next = row[g + dir];
            if (dir < 0) { next.push(id); } else { next.unshift(id); }
            this.selected = [r, g + dir];
            this.changed();
            this.focusChip(r, g + dir, dir < 0 ? next.length - 1 : 0);
        } else { return; }
        this.liveEl.textContent = t('moved');
    };

    Designer.prototype.moveGroup = function (r, g, dir) {
        var row = this.rows[r], swap = row[g];
        row[g] = row[g + dir];
        row[g + dir] = swap;
        this.selected = [r, g + dir];
        this.changed();
    };

    Designer.prototype.dropPosition = function (node, x, y) {
        var chips = Array.from(node.querySelectorAll('.tpd-chip'));
        for (var i = 0; i < chips.length; i++) {
            var rect = chips[i].getBoundingClientRect();
            if (y < rect.bottom && x < rect.left + rect.width / 2) { return i; }
        }
        return chips.length;
    };

    Designer.prototype.dropTarget = function (node, r, g) {
        var self = this;
        var clear = function () {
            node.classList.remove('is-over');
            node.querySelectorAll('.tpd-chip').forEach(function (c) { c.classList.remove('drop-before', 'drop-after'); });
        };
        node.addEventListener('dragover', function (e) {
            if (!self.drag) { return; }
            e.preventDefault();
            e.dataTransfer.dropEffect = self.drag.from ? 'move' : 'copy';
            clear();
            node.classList.add('is-over');
            var pos = self.dropPosition(node, e.clientX, e.clientY), chips = node.querySelectorAll('.tpd-chip');
            if (chips[pos]) { chips[pos].classList.add('drop-before'); } else if (chips.length) { chips[chips.length - 1].classList.add('drop-after'); }
        });
        node.addEventListener('dragleave', function (e) { if (!node.contains(e.relatedTarget)) { clear(); } });
        node.addEventListener('drop', function (e) {
            if (!self.drag) { return; }
            e.preventDefault();
            var pos = self.dropPosition(node, e.clientX, e.clientY), drag = self.drag;
            self.drag = null;
            if (drag.from) {
                self.rows[drag.from[0]][drag.from[1]].splice(drag.from[2], 1);
                if (drag.from[0] === r && drag.from[1] === g && drag.from[2] < pos) { pos--; }
            } else {
                var removed = self.removeEverywhere(drag.id);
                if (removed && removed[0] === r && removed[1] === g && removed[2] < pos) { pos--; }
            }
            self.rows[r][g].splice(pos, 0, drag.id);
            self.selected = [r, g];
            self.changed([drag.id]);
        });
    };

    Designer.prototype.removeEverywhere = function (id) {
        for (var r = 0; r < this.rows.length; r++) {
            for (var g = 0; g < this.rows[r].length; g++) {
                var p = this.rows[r][g].indexOf(id);
                if (p !== -1) { this.rows[r][g].splice(p, 1); return [r, g, p]; }
            }
        }
        return null;
    };

    Designer.prototype.add = function (id) {
        if (!this.rows.length) { this.rows.push([[]]); this.selected = [0, 0]; }
        this.removeEverywhere(id);
        var r = Math.min(this.selected[0], this.rows.length - 1), g = Math.min(this.selected[1], this.rows[r].length - 1);
        this.rows[r][g].push(id);
        this.selected = [r, g];
        this.changed([id]);
        this.liveEl.textContent = t('added').replace('{0}', this.catalog[id].label);
    };

    // ---- Palette

    Designer.prototype.renderPalette = function () {
        var self = this, options = rex.tinymceProfileOptions || {};
        var used = {}, assigned = {}, byCategory = {};
        this.rows.forEach(function (row) { row.forEach(function (group) { group.forEach(function (id) { used[id] = true; }); }); });
        CATEGORIES.forEach(function (c) { byCategory[c[0]] = c[1].filter(function (id) { assigned[id] = true; return self.catalog[id]; }); });
        Object.keys(this.catalog).forEach(function (id) {
            if (assigned[id] || (CONTEXT_ONLY.test(id) && !KEEP[id] && !used[id])) { return; }
            var plugin = self.pluginOf(id);
            var category = plugin === 'table' ? 'table' : (options.addon_plugins || []).indexOf(plugin) !== -1 ? 'addon' : (options.for_plugins || []).indexOf(plugin) !== -1 ? 'for' : 'other';
            byCategory[category].push(id);
        });
        replace(this.paletteEl, CATEGORIES.map(function (c) {
            var items = byCategory[c[0]].filter(function (id) {
                return !self.filter || (id + ' ' + self.catalog[id].label).toLowerCase().indexOf(self.filter) !== -1;
            });
            if (!items.length) { return null; }
            return el('div', { className: 'tpd-category' }, el('h4', { text: t('category_' + c[0]) }), el('div', { className: 'tpd-category-items' }, items.map(function (id) {
                var item = self.catalog[id];
                // kein <button>: Firefox zieht Schaltflächen nicht zuverlässig
                var tool = el('span', {
                    className: 'tpd-tool' + (used[id] ? ' is-used' : ''), draggable: 'true', tabindex: '0', role: 'button', title: id + (used[id] ? ' – ' + t('used') : ''),
                    onclick: function () { self.add(id); },
                    onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); self.add(id); } }
                }, item.icon ? self.iconOf(id) : null, el('span', { text: item.label }), used[id] ? el('i', { className: 'rex-icon fa-check tpd-check', 'aria-label': t('used') }) : null);
                tool.addEventListener('dragstart', function (e) {
                    self.drag = { id: id };
                    e.dataTransfer.effectAllowed = 'copy';
                    e.dataTransfer.setData('text/plain', id);
                });
                tool.addEventListener('dragend', function () { self.drag = null; });
                return tool;
            })));
        }));
    };

    // ---- Plugins

    Designer.prototype.renderPlugins = function () {
        var self = this, active = this.plugins(), options = rex.tinymceProfileOptions || {};
        var needed = {};
        this.rows.forEach(function (row) { row.forEach(function (group) { group.forEach(function (id) { var p = self.pluginOf(id); if (p) { needed[p] = true; } }); }); });
        var all = Array.from(new Set((options.plugins || []).concat(active))).sort();
        replace(this.pluginsEl, all.map(function (name) {
            var isFor = (options.for_plugins || []).indexOf(name) !== -1, isAddon = (options.addon_plugins || []).indexOf(name) !== -1;
            return el('label', { className: 'tpd-plugin' + (needed[name] ? ' is-needed' : '') },
                el('input', {
                    type: 'checkbox', checked: active.indexOf(name) !== -1, onchange: function () {
                        var list = self.plugins().filter(function (p) { return p !== name; });
                        if (this.checked) { list.push(name); }
                        if (!self.writePlugins(list)) { this.checked = !this.checked; return; }
                        self.lastSource = self.source();
                        self.render();
                        self.previewLater();
                    }
                }), ' ' + name, isFor || isAddon ? el('span', { className: 'tpd-badge' + (isAddon ? ' tpd-badge--addon' : ''), text: isAddon ? 'AddOn' : 'FOR' }) : null,
                needed[name] ? el('small', { text: t('needed') }) : null);
        }));
    };

    // ---- Einstellungen

    Designer.prototype.renderSettings = function () {
        var self = this, cfg = this.cfg;
        // code = null entfernt die Eigenschaft (Vorgabe von TinyMCE)
        var apply = function (key, code) {
            if (self.write(key, code)) {
                self.lastSource = self.source();
                self.message('');
                self.previewLater();
            } else {
                self.renderSettings();
            }
        };
        var check = function (key, fallback) {
            var value = cfg[key] === undefined ? fallback : !!cfg[key];
            return el('label', { className: 'tpd-check-label' }, el('input', { type: 'checkbox', checked: value, onchange: function () { apply(key, this.checked === fallback ? null : String(this.checked)); } }), ' ' + t('set_' + key));
        };
        var number = function (key) {
            var input = el('input', { type: 'number', min: '0', step: '10', className: 'form-control input-sm', value: typeof cfg[key] === 'number' ? cfg[key] : '', onchange: function () { var n = parseInt(this.value, 10); apply(key, n > 0 ? String(n) : null); } });
            return el('label', { className: 'tpd-field' }, el('span', { text: t('set_' + key) }), input);
        };
        var mode = el('select', { className: 'form-control input-sm', onchange: function () { apply('toolbar_mode', this.value ? quote(this.value) : null); } },
            ['', 'floating', 'sliding', 'wrap', 'scrolling'].map(function (value) { return el('option', { value: value, text: t('mode_' + (value || 'default')) }); }));
        mode.value = ['floating', 'sliding', 'wrap', 'scrolling'].indexOf(cfg.toolbar_mode) !== -1 ? cfg.toolbar_mode : '';

        // Überschriften im Menü „Absatz“ (block_formats): Bezeichnungen und weitere Formate bleiben erhalten
        var formats = typeof cfg.block_formats === 'string' ? cfg.block_formats.split(';').map(function (f) { return f.trim(); }).filter(Boolean) : null;
        var tags = formats ? formats.map(function (f) { return f.split('=').pop().trim(); }) : ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'pre'];
        var headings = el('div', { className: 'tpd-inline' }, ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map(function (tag) {
            return el('label', { className: 'tpd-check-label' }, el('input', {
                type: 'checkbox', checked: tags.indexOf(tag) !== -1, onchange: function () {
                    var list = formats ? formats.slice() : tags.map(function (x) { return (x === 'p' ? t('paragraph') : x === 'pre' ? t('preformatted') : t('heading') + ' ' + x[1]) + '=' + x; });
                    list = list.filter(function (f) { return f.split('=').pop().trim() !== tag; });
                    if (this.checked) {
                        // nach der nächstkleineren Ebene einsortieren
                        var at = list.findIndex(function (f) { var x = f.split('=').pop().trim(); return /^h[1-6]$/.test(x) ? x > tag : x !== 'p'; });
                        list.splice(at === -1 ? list.length : at, 0, t('heading') + ' ' + tag[1] + '=' + tag);
                    }
                    apply('block_formats', quote(list.join('; ')));
                    self.renderSettings();
                }
            }), ' ' + tag.toUpperCase());
        }));

        // Felder im Tabellen-Dialog (TinyMCE 8.11: table_appearance_options als Objekt)
        var fields = ['cellspacing', 'cellpadding', 'borderwidth', 'caption'], raw = cfg.table_appearance_options;
        var shown = {};
        fields.forEach(function (f) { shown[f] = raw === undefined || raw === true ? true : raw && typeof raw === 'object' ? raw[f] !== false : false; });
        var table = el('div', { className: 'tpd-inline' }, fields.map(function (f) {
            return el('label', { className: 'tpd-check-label' }, el('input', {
                type: 'checkbox', checked: shown[f], onchange: function () {
                    shown[f] = this.checked;
                    var off = fields.filter(function (x) { return !shown[x]; });
                    apply('table_appearance_options', !off.length ? null : off.length === fields.length ? 'false' : '{ ' + off.map(function (x) { return x + ': false'; }).join(', ') + ' }');
                }
            }), ' ' + t('table_' + f));
        }));

        replace(this.settingsEl, [
            el('div', { className: 'tpd-fields' }, el('label', { className: 'tpd-field' }, el('span', { text: t('set_toolbar_mode') }), mode), number('min_height'), number('max_height')),
            el('div', { className: 'tpd-inline' }, check('menubar', true), check('statusbar', true), check('toolbar_sticky', false), check('browser_spellcheck', false), check('paste_as_text', false), check('object_resizing', true)),
            el('h4', { text: t('set_headings') }), headings,
            el('h4', { text: t('set_table') }), table
        ]);
    };

    // ---- Vorschau

    Designer.prototype.previewLater = function () {
        clearTimeout(this.previewTimer);
        var self = this;
        this.previewTimer = setTimeout(function () { self.preview(); }, 350);
    };

    Designer.prototype.preview = function () {
        var id = 'tpd-preview-editor', old = tinymce.get(id);
        if (old) { this.previewContent = old.getContent(); old.remove(); }
        // frisch auswerten: base.js verändert die Optionen beim Start
        var cfg = TinyProfileSource.parse(this.source());
        if (!cfg) { return; }
        var name = document.getElementById('tinymce-name-input');
        rex.tinyProfileNamesById = rex.tinyProfileNamesById || {};
        rex.tinyProfileNamesById[PREVIEW] = name ? name.value : '';
        delete cfg.auto_focus;
        tinyprofiles[PREVIEW] = cfg;
        var area = el('textarea', { className: 'tiny-editor', 'data-profile': PREVIEW, id: id });
        area.value = this.previewContent || t('sample');
        replace(this.previewEl, [area]);
        try {
            tiny_init($(this.previewEl));
        } catch (e) {
            console.error(e);
            replace(this.previewEl, [el('p', { className: 'text-danger', text: t('preview_failed') })]);
        }
    };

    $(document).on('rex:ready', function (event, container) {
        var $textarea = container.find('.tinymce_profile_edit textarea.tinymce-options');
        if (!$textarea.length || $textarea.data('tpd')) { return; }
        if (typeof tinymce === 'undefined' || typeof tiny_init !== 'function' || typeof tinyprofiles === 'undefined') { return; }
        i18n = rex.tinymceDesignerI18n || {};
        $textarea.data('tpd', new Designer($textarea));
    });
})(window.jQuery);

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

    function t(key) { return i18n[key] === undefined ? key : i18n[key]; }

    function el(tag, props) {
        var node = document.createElement(tag);
        Object.keys(props || {}).forEach(function (key) {
            var value = props[key];
            if (value === null || value === undefined || value === false) { return; }
            if (key === 'className') { node.className = value; }
            else if (key === 'text') { node.textContent = value; }
            else if (key === 'html') { node.innerHTML = value; }
            else if (key.slice(0, 2) === 'on') { node.addEventListener(key.slice(2).toLowerCase(), value); }
            else if (key === 'open') { node.open = !!value; }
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
    // Plugins, die ohne ein anderes nicht arbeiten
    var REQUIRES = { advlist: 'lists' };
    var TABS = ['functions', 'toolbar', 'code'];
    var TAB_KEY = 'tinymce-profile-designer-tab';
    // Werkzeuge, deren Plugin sich nicht aus der Anmeldung ergibt (advlist übernimmt die Listenknöpfe von lists)
    var CORE_PLUGIN = { lists: ['bullist', 'numlist'], for_images: ['imagewidth', 'imageeffect', 'imagewidthdialog', 'imagealt', 'imagecaption', 'for_imagealignleft', 'for_imagealigncenter', 'for_imagealignright', 'for_imagealignnone'] };

    var PRESETS = {
        preset_minimal: [[['bold', 'italic'], ['bullist', 'numlist'], ['link', 'unlink'], ['undo', 'redo']]],
        preset_standard: [[['undo', 'redo'], ['blocks'], ['bold', 'italic', 'underline'], ['bullist', 'numlist', 'blockquote'], ['link', 'image', 'table'], ['removeformat', 'code', 'fullscreen']]],
        preset_full: [
            [['undo', 'redo'], ['blocks', 'stylesets'], ['bold', 'italic', 'underline', 'strikethrough'], ['forecolor', 'backcolor'], ['removeformat']],
            [['alignleft', 'aligncenter', 'alignright'], ['bullist', 'numlist', 'outdent', 'indent'], ['link', 'unlink', 'anchor', 'image', 'media', 'table'], ['blockquote', 'hr', 'charmap', 'accordion'], ['searchreplace', 'visualblocks', 'code', 'fullscreen', 'help']]
        ]
    };

    /**
     * Bearbeitbare Leisten. plugin = muss aktiv sein, def = Vorgabe ohne Eintrag (TinyMCE bzw. base.js),
     * menu = besteht aus Menüpunkten statt Schaltflächen, off = Code zum Abschalten
     */
    var BARS = [
        { key: 'toolbar', off: 'false', def: '' },
        { key: 'quickbars_selection_toolbar', plugin: 'quickbars', off: 'false', def: 'bold italic | link h2 h3 blockquote' },
        { key: 'quickbars_insert_toolbar', plugin: 'quickbars', off: 'false', def: 'quickimage quicktable' },
        { key: 'quickbars_image_toolbar', plugin: 'quickbars', off: 'false', def: 'alignleft aligncenter alignright' },
        { key: 'table_toolbar', plugin: 'table', off: "''", def: 'tableprops tabledelete | tableinsertrowbefore tableinsertrowafter tabledeleterow | tableinsertcolbefore tableinsertcolafter tabledeletecol' },
        { key: 'contextmenu', menu: true, off: 'false', def: 'link image table' },
        { key: 'menu_insert', menu: true, off: 'false', def: 'image link media codesample inserttable accordion | charmap emoticons hr | pagebreak nonbreaking | anchor insertdatetime' }
    ];
    function barOf(key) { return BARS.filter(function (b) { return b.key === key; })[0]; }

    /**
     * Alle Schaltflächen des installierten Editors mit Icon, Bezeichnung und Plugin ermitteln:
     * ein unsichtbarer Editor mit allen Plugins; beim Start jedes Plugins wird mitgeschrieben, was es anmeldet.
     */
    function loadCatalog(done) {
        var options = rex.tinymceProfileOptions || {};
        var external = rex.tinyExternalPlugins || {};
        var plugins = Array.from(new Set((options.plugins || []).concat(Object.keys(external)))).filter(function (p) { return p !== 'autosave' && p !== 'autoresize'; });
        var owners = {}, menuOwners = {}, current = '', manager = tinymce.PluginManager, originalGet = manager.get;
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
            var catalog = {}, menus = {};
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
                        plugins: owners[id] || []
                    };
                });
                Object.keys(SELECTS).forEach(function (id) {
                    if (catalog[id] && catalog[id].icon) { return; }
                    catalog[id] = { label: t('tool_' + id), text: t('tool_' + id), icon: '', menu: true, plugins: [] };
                });
                Object.keys(all.menuItems).forEach(function (id) {
                    var spec = all.menuItems[id];
                    menus[id] = { label: tinymce.translate(spec.text || id) || id, text: '', icon: spec.icon && icons[spec.icon] ? icons[spec.icon] : '', menu: spec.type === 'nestedmenuitem', plugins: menuOwners[id] || [] };
                });
                // Einträge, die ihre Punkte je nach Stelle selbst liefern (Link, Bild, Tabelle …) – nur im Kontextmenü
                Object.keys(all.contextMenus).forEach(function (id) {
                    if (menus[id]) { menus[id].context = true; return; }
                    var name = id.charAt(0).toUpperCase() + id.slice(1);
                    menus[id] = { label: tinymce.translate(name) || name, text: '', icon: icons[id] || '', menu: true, context: true, contextOnly: true, plugins: menuOwners[id] || [] };
                });
                var a11y = editor.plugins.for_a11y;
                if (a11y && typeof a11y.getRules === 'function') { menus.__a11y = a11y.getRules(); }
                var id = editor.id;
                setTimeout(function () { var e = tinymce.get(id); if (e) { e.remove(); } host.remove(); }, 0);
            } else {
                host.remove();
            }
            done(catalog, menus);
        };
        tinyprofiles[CATALOG] = {
            plugins: plugins.join(' '), toolbar: false, menubar: false, statusbar: false, height: 120, promotion: false,
            language: (document.documentElement.lang || 'de').slice(0, 2) === 'en' ? undefined : (document.documentElement.lang || 'de').slice(0, 2),
            content_langs: [{ title: 'Deutsch', code: 'de' }],
            link_yform_tables: { title: 'YForm', items: [] },
            setup: function (editor) {
                var registry = editor.ui.registry;
                ['addButton', 'addToggleButton', 'addMenuButton', 'addSplitButton', 'addGroupToolbarButton', 'addMenuItem', 'addToggleMenuItem', 'addNestedMenuItem', 'addContextMenu'].forEach(function (method) {
                    var map = /MenuItem$|ContextMenu$/.test(method) ? menuOwners : owners, original = registry[method];
                    if (!original) { return; }
                    registry[method] = function (id) {
                        // mehrere Plugins können dasselbe Werkzeug anmelden
                        var key = String(id).toLowerCase();
                        map[key] = map[key] || [];
                        if (current && map[key].indexOf(current) === -1) { map[key].push(current); }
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
        this.selected = [0, 0];
        this.drag = null;
        this.filter = '';
        this.pluginFilter = '';
        this.category = '';
        this.tab = 'functions';
        this.openSections = { view: true };
        this.bars = {};
        this.lastBars = {};
        this.bar = 'toolbar';
        try { if (TABS.indexOf(sessionStorage.getItem(TAB_KEY)) !== -1) { this.tab = sessionStorage.getItem(TAB_KEY); } } catch (e) { /* ohne Speicher */ }
        this.root = el('section', { className: 'tpd', 'aria-label': t('title') }, el('p', { className: 'tpd-loading' }, el('i', { className: 'rex-icon fa-spinner fa-spin', 'aria-hidden': 'true' }), ' ' + t('loading')));
        this.codeField = this.textarea.closest('dl') || this.textarea.parentNode;
        this.codeField.parentNode.insertBefore(this.root, this.codeField);
        this.trackHeader();
        var self = this;
        loadCatalog(function (catalog, menus) {
            self.buttons = self.catalog = catalog;
            self.a11yRules = menus.__a11y || [];
            delete menus.__a11y;
            self.menus = menus;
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

    /** Eigenschaften in den Profiltext schreiben – alle oder keine: [[Name, Code|null], …] */
    Designer.prototype.commit = function (changes) {
        var next = this.source();
        for (var i = 0; i < changes.length; i++) {
            next = TinyProfileSource.set(next, changes[i][0], changes[i][1]);
            if (next === null) {
                this.message(t('write_failed').replace('{0}', changes[i][0]), 'danger');
                return false;
            }
        }
        this.setSource(next);
        this.cfg = TinyProfileSource.parse(next) || {};
        this.lastSource = next;
        return true;
    };

    Designer.prototype.write = function (key, code) { return this.commit([[key, code]]); };

    Designer.prototype.setSource = function (text) {
        this.writing = true;
        var cm = this.codeMirror();
        if (cm) { cm.setValue(text); }
        this.textarea.value = text;
        this.writing = false;
        this.syncAssistant();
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

    /** Fehler stehen fest über dem Designer, Hinweise erscheinen kurz am unteren Rand (dort auch „Rückgängig“) */
    Designer.prototype.message = function (text, type, action) {
        var self = this, toast = type === 'info' || !type;
        clearTimeout(this.toastTimer);
        this.messageEl.hidden = toast || !text;
        this.toastEl.hidden = !toast || !text;
        if (!text) { return; }
        if (!toast) {
            this.messageEl.className = 'tpd-message alert alert-' + type;
            this.messageEl.textContent = text;
            return;
        }
        replace(this.toastEl, [
            el('span', { text: text }),
            action ? el('button', { type: 'button', className: 'tpd-toast-action', text: action.label, onclick: action.run }) : null,
            el('button', { type: 'button', className: 'tpd-toast-close', 'aria-label': t('close'), text: '×', onclick: function () { self.message(''); } })
        ]);
        // mit Aktion bleibt die Meldung bis zur nächsten Änderung stehen
        if (!action) { this.toastTimer = setTimeout(function () { self.message(''); }, 8000); }
    };

    Designer.prototype.read = function () {
        var source = this.source();
        if (source === this.lastSource) { return; }
        this.lastSource = source;
        var cfg = TinyProfileSource.parse(source);
        var editable = cfg !== null && TinyProfileSource.properties(source) !== null;
        this.editable = editable;
        this.showTab(this.tab);
        if (!editable) {
            this.closeTools();
            this.message(t('unreadable'), 'warning');
            return;
        }
        this.cfg = cfg;
        this.message('');
        this.readBars();
        this.selected = [0, 0];
        this.render();
        this.renderSettings();
        this.previewLater();
    };

    // ---- Leisten

    // rows = die gerade bearbeitete Leiste
    Object.defineProperty(Designer.prototype, 'rows', { get: function () { return this.bars[this.bar] || []; }, set: function (rows) { this.bars[this.bar] = rows; } });
    Object.defineProperty(Designer.prototype, 'toolbarLocked', { get: function () { return this.bars[this.bar] === null; } });

    /** Wert einer Leiste; undefined = nicht gesetzt */
    Designer.prototype.barValue = function (key) {
        if (key !== 'menu_insert') { return this.cfg[key]; }
        var menu = this.cfg.menu;
        if (menu === undefined) { return undefined; }
        // nur lesbar, wenn das Menü ausschließlich aus Texten besteht
        var plain = menu && typeof menu === 'object' && Object.keys(menu).every(function (k) { return menu[k] && typeof menu[k].items === 'string'; });
        return !plain ? {} : menu.insert ? menu.insert.items : undefined;
    };

    Designer.prototype.readBars = function () {
        var self = this;
        this.bars = {};
        BARS.forEach(function (bar) {
            var value = self.barValue(bar.key);
            if (bar.key === 'toolbar') { self.bars.toolbar = readToolbar(self.cfg); return; }
            if (value === undefined || value === true) { value = bar.def; }
            if (value === false || value === null) { value = ''; }
            if (Array.isArray(value) && value.every(function (v) { return typeof v === 'string'; })) { value = value.join(' '); }
            self.bars[bar.key] = typeof value !== 'string' ? null : tokensToRows([bar.key === 'contextmenu' ? value.replace(/,/g, ' ') : value]);
        });
    };

    Designer.prototype.barOn = function (key) {
        var bar = barOf(key), value = this.barValue(key);
        if (bar.plugin && this.plugins().indexOf(bar.plugin) === -1) { return false; }
        if (key === 'menu_insert') { return this.cfg.menubar !== false; }
        return value !== false && value !== '' && !(Array.isArray(value) && !value.length);
    };

    /** Eigenschaft und Code einer Leiste; rows = null setzt auf die Vorgabe zurück */
    Designer.prototype.barChange = function (key, rows) {
        var self = this, code = rows === null ? null : toolbarCode(rows);
        if (code === 'false') { code = barOf(key).off; }
        if (key !== 'menu_insert') { return [key, code]; }
        var menu = Object.assign({}, this.cfg.menu);
        if (rows === null || code === 'false') { delete menu.insert; } else {
            menu.insert = { title: (menu.insert && menu.insert.title) || 'Insert', items: rows[0].filter(function (g) { return g.length; }).map(function (g) { return g.join(' '); }).join(' | ') };
        }
        return ['menu', Object.keys(menu).length ? '{ ' + Object.keys(menu).map(function (k) {
            return JSON.stringify(k) + ': { ' + Object.keys(menu[k]).map(function (p) { return p + ': ' + quote(menu[k][p]); }).join(', ') + ' }';
        }).join(', ') + ' }' : null];
    };

    Designer.prototype.selectBar = function (key) {
        this.bar = key;
        this.catalog = barOf(key).menu ? this.menus : this.buttons;
        this.selected = [0, 0];
        this.category = '';
        this.render();
    };

    Designer.prototype.toggleBar = function (key, on) {
        var bar = barOf(key), value = this.barValue(key), active = this.plugins(), changes = [], self = this;
        if (key === 'menu_insert') {
            changes.push(['menubar', on ? null : 'false']);
        } else if (!on) {
            // für das Wiedereinschalten merken
            if (value !== undefined && this.bars[key]) { this.lastBars[key] = toolbarCode(this.bars[key]); }
            changes.push([key, bar.off]);
        } else {
            if (value === false || value === '' || (Array.isArray(value) && !value.length)) {
                // eine leere Haupt-Toolbar beginnt mit der Standard-Vorlage
                changes.push([key, this.lastBars[key] || (key === 'toolbar' ? toolbarCode(PRESETS.preset_standard) : null)]);
            }
            if (bar.plugin && active.indexOf(bar.plugin) === -1) {
                changes.push(['plugins', pluginCode(active.concat(bar.plugin))]);
                // das Plugin brächte sonst seine übrigen Leisten ungefragt mit
                BARS.forEach(function (other) { if (other.plugin === bar.plugin && other.key !== key && self.barValue(other.key) === undefined) { changes.push([other.key, other.off]); } });
            }
        }
        if (!changes.length || !this.commit(changes)) { this.render(); return; }
        this.message('');
        this.readBars();
        this.selected = [0, 0];
        this.render();
        this.renderSettings();
        this.previewLater();
    };

    Designer.prototype.resetBar = function (key) {
        if (!this.commit([this.barChange(key, null)])) { return; }
        this.message('');
        this.readBars();
        this.selected = [0, 0];
        this.render();
        this.previewLater();
    };

    Designer.prototype.renderBars = function () {
        var self = this, key = this.bar, isOn = this.barOn(key);
        replace(this.barsEl, BARS.map(function (bar) {
            return el('button', { type: 'button', className: 'tpd-bar' + (bar.key === key ? ' is-active' : '') + (self.barOn(bar.key) ? ' is-on' : ''), 'aria-pressed': String(bar.key === key), 'data-bar': bar.key, onclick: function () { self.selectBar(bar.key); } },
                el('span', { className: 'tpd-dot', 'aria-hidden': 'true' }), t('bar_' + bar.key), el('span', { className: 'tpd-sr', text: self.barOn(bar.key) ? '' : ' (' + t('bar_off') + ')' }));
        }));
        replace(this.barHeadEl, [
            el('label', { className: 'tpd-check-label' }, el('input', { type: 'checkbox', checked: isOn, onchange: function () { self.toggleBar(key, this.checked); } }), ' ' + t('bar_show')),
            el('span', { className: 'tpd-bar-hint', text: t('barhint_' + key) + (key === 'quickbars_image_toolbar' && this.plugins().indexOf('for_images') !== -1 ? ' ' + t('barhint_for_images') : '') }),
            key !== 'toolbar' && isOn && this.barValue(key) !== undefined ? el('button', { type: 'button', className: 'btn btn-default btn-xs', text: t('bar_reset'), onclick: function () { self.resetBar(key); } }) : null
        ]);
        this.presetsEl.hidden = key !== 'toolbar';
        this.openButton.disabled = !isOn || this.toolbarLocked;
        if (this.openButton.disabled) { this.closeTools(); }
        this.toolbarEl.hidden = this.hintEl.hidden = !isOn;
    };

    // ---- Aufbau

    Designer.prototype.build = function () {
        var self = this;
        this.messageEl = el('div', { className: 'tpd-message', role: 'status', hidden: true });
        this.toolbarEl = el('div', { className: 'tpd-rows' });
        this.toolsEl = el('div', { className: 'tpd-drawer-tools' });
        this.categoriesEl = el('div', { className: 'tpd-drawer-nav', role: 'group', 'aria-label': t('tools') });
        this.targetEl = el('span', { className: 'tpd-drawer-target', 'aria-live': 'polite' });
        this.pluginsEl = el('div', { className: 'tpd-plugins' });
        this.settingsEl = el('div', { className: 'tpd-settings' });
        this.previewEl = el('div', { className: 'tpd-preview' });
        this.liveEl = el('div', { className: 'tpd-sr', 'aria-live': 'polite' });
        this.toastEl = el('div', { className: 'tpd-toast', role: 'status', hidden: true });
        this.searchEl = el('input', { type: 'search', className: 'form-control input-sm tpd-search', placeholder: t('filter'), 'aria-label': t('filter'), oninput: function () { self.filter = this.value.trim().toLowerCase(); self.renderTools(); } });
        // Enter im Suchfeld würde das Formular absenden
        var noSubmit = function (e) { if (e.key === 'Enter') { e.preventDefault(); } };
        this.searchEl.addEventListener('keydown', noSubmit);
        var pluginSearch = el('input', { type: 'search', className: 'form-control input-sm tpd-search', placeholder: t('filter_plugins'), 'aria-label': t('filter_plugins'), oninput: function () { self.pluginFilter = this.value.trim().toLowerCase(); self.renderPlugins(); } });
        pluginSearch.addEventListener('keydown', noSubmit);
        this.barsEl = el('div', { className: 'tpd-bars', role: 'group', 'aria-label': t('tab_toolbar') });
        this.barHeadEl = el('div', { className: 'tpd-bar-head' });
        this.hintEl = el('p', { className: 'help-block', text: t('toolbar_hint') });
        var presets = this.presetsEl = el('div', { className: 'tpd-presets' }, el('span', { text: t('presets') + ':' }), Object.keys(PRESETS).map(function (key) {
            return el('button', {
                type: 'button', className: 'btn btn-default btn-xs', text: t(key), onclick: function () {
                    if (self.rows.length && !window.confirm(t('preset_confirm'))) { return; }
                    self.rows = PRESETS[key].map(function (r) { return r.map(function (g) { return g.filter(function (id) { return self.catalog[id]; }); }).filter(function (g) { return g.length; }); });
                    self.selected = [0, 0];
                    self.changed([].concat.apply([], [].concat.apply([], self.rows)));
                }
            });
        }));
        this.openButton = el('button', { type: 'button', className: 'btn btn-primary btn-sm tpd-open', 'aria-expanded': 'false', 'aria-controls': 'tpd-drawer', onclick: function () { if (self.drawer.hidden) { self.openTools(this); } else { self.closeTools(); } } }, el('i', { className: 'rex-icon fa-plus', 'aria-hidden': 'true' }), ' ' + t('open_tools'));
        this.panes = {
            functions: el('div', { className: 'tpd-pane' },
                el('div', { className: 'tpd-card' }, el('h3', { text: t('settings') }), this.settingsEl),
                el('div', { className: 'tpd-card' },
                    el('div', { className: 'tpd-head' }, el('h3', { text: t('plugins') }), pluginSearch),
                    el('p', { className: 'help-block', text: t('plugins_hint') }), this.pluginsEl)),
            toolbar: el('div', { className: 'tpd-pane tpd-pane--toolbar' },
                el('div', { className: 'tpd-card tpd-card--toolbar' },
                    this.barsEl, this.barHeadEl,
                    el('div', { className: 'tpd-head' }, this.openButton, presets),
                    this.toolbarEl, this.hintEl)),
            code: el('div', { className: 'tpd-pane tpd-pane--code tpd-card' }, el('p', { className: 'help-block', text: t('code_hint') }), this.codeField)
        };
        this.body = el('div', { className: 'tpd-grid' },
            el('div', { className: 'tpd-main' }, this.panes.functions, this.panes.toolbar),
            el('div', { className: 'tpd-side' },
                el('div', { className: 'tpd-card' }, el('h3', { text: t('preview') }), el('p', { className: 'help-block', text: t('preview_hint') }), this.previewEl)));
        this.tabButtons = TABS.map(function (tab) {
            return el('button', {
                type: 'button', role: 'tab', id: 'tpd-tab-' + tab, className: 'tpd-tab', 'aria-controls': 'tpd-pane-' + tab, text: t('tab_' + tab),
                onclick: function () { self.showTab(tab, true); },
                onkeydown: function (e) {
                    var dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
                    if (!dir) { return; }
                    e.preventDefault();
                    var next = (TABS.indexOf(tab) + dir + TABS.length) % TABS.length;
                    self.showTab(TABS[next], true);
                    self.tabButtons[next].focus();
                }
            });
        });
        TABS.forEach(function (tab) {
            self.panes[tab].id = 'tpd-pane-' + tab;
            self.panes[tab].setAttribute('role', 'tabpanel');
            self.panes[tab].setAttribute('aria-labelledby', 'tpd-tab-' + tab);
        });
        // Werkzeugkasten: nicht modal, damit Toolbar und Vorschau bedienbar bleiben
        this.drawer = el('div', { className: 'tpd-drawer', id: 'tpd-drawer', role: 'dialog', 'aria-label': t('tools'), hidden: true },
            el('div', { className: 'tpd-drawer-head' }, el('strong', { text: t('tools') }), this.targetEl, this.searchEl,
                el('button', { type: 'button', className: 'tpd-drawer-close', title: t('close'), 'aria-label': t('close'), text: '×', onclick: function () { self.closeTools(); } })),
            el('div', { className: 'tpd-drawer-body' }, this.categoriesEl,
                el('div', { className: 'tpd-drawer-main' }, el('p', { className: 'help-block', text: t('tools_hint') }), this.toolsEl)));
        this.root.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !self.drawer.hidden) { e.preventDefault(); e.stopPropagation(); self.closeTools(); }
        });
        replace(this.root, [el('div', { className: 'tpd-tabs', role: 'tablist', 'aria-label': t('title') }, this.tabButtons), this.messageEl, this.body, this.panes.code, this.drawer, this.toastEl, this.liveEl]);
        this.editable = true;
        this.showTab(this.tab);
    };

    // ---- Reiter

    Designer.prototype.showTab = function (tab, remember) {
        var self = this, before = this.tab;
        this.tab = tab;
        if (remember) { try { sessionStorage.setItem(TAB_KEY, tab); } catch (e) { /* ohne Speicher */ } }
        if (tab !== 'toolbar') { this.closeTools(); }
        TABS.forEach(function (name, i) {
            self.panes[name].hidden = name !== tab;
            self.tabButtons[i].classList.toggle('is-active', name === tab);
            self.tabButtons[i].setAttribute('aria-selected', String(name === tab));
            self.tabButtons[i].tabIndex = name === tab ? 0 : -1;
        });
        this.body.hidden = tab === 'code' || !this.editable;
        if (tab === 'code') {
            // CodeMirror misst sich nur, wenn es sichtbar ist
            var cm = this.codeMirror();
            if (cm) { requestAnimationFrame(function () { cm.refresh(); }); }
        } else if (before === 'code') {
            // sofort übernehmen, was gerade im Code geändert wurde
            clearTimeout(this.readTimer);
            this.read();
            if (this.previewDirty) { this.previewLater(); }
        }
    };

    // ---- Kopf von REDAXO: blendet beim Scrollen aus, die klebende Toolbar rückt nach

    Designer.prototype.trackHeader = function () {
        var root = this.root, nav = document.getElementById('rex-js-nav-top'), until = 0, running = false, last = null;
        var update = function () {
            var fixed = nav && nav.isConnected && getComputedStyle(nav).position === 'fixed';
            var top = fixed ? Math.max(0, Math.round(nav.getBoundingClientRect().bottom)) : 0;
            if (top !== last) { last = top; root.style.setProperty('--tpd-top', top + 'px'); }
        };
        var frame = function () {
            update();
            running = performance.now() < until && root.isConnected;
            if (running) { requestAnimationFrame(frame); }
        };
        // der Kopf fährt animiert ein und aus: bis zum Ende der Bewegung mitlaufen
        var follow = function () {
            if (!root.isConnected) {
                window.removeEventListener('scroll', follow);
                window.removeEventListener('resize', follow);
                if (observer) { observer.disconnect(); }
                return;
            }
            until = performance.now() + 600;
            if (!running) { running = true; requestAnimationFrame(frame); }
        };
        var observer = nav ? new MutationObserver(follow) : null;
        if (observer) { observer.observe(nav, { attributes: true, attributeFilter: ['class', 'style'] }); }
        window.addEventListener('scroll', follow, { passive: true });
        window.addEventListener('resize', follow);
        update();
    };

    Designer.prototype.render = function () {
        this.renderBars();
        this.renderToolbar();
        this.renderTools();
        this.renderPlugins();
    };

    Designer.prototype.plugins = function () {
        var value = this.cfg.plugins;
        return Array.isArray(value) ? [].concat.apply([], value.map(tokens)) : tokens(value);
    };

    /** Plugins, die ein Werkzeug bereitstellen; leer = gehört zum Editor selbst oder unbekannt */
    Designer.prototype.ownersOf = function (id, catalog) {
        catalog = catalog || this.catalog;
        if (catalog === this.menus) { return (catalog[id] || {}).plugins || []; }
        var keys = Object.keys(CORE_PLUGIN);
        for (var i = 0; i < keys.length; i++) { if (CORE_PLUGIN[keys[i]].indexOf(id) !== -1) { return [keys[i]]; } }
        return (catalog[id] || {}).plugins || [];
    };

    Designer.prototype.available = function (id, active, catalog) {
        var owners = this.ownersOf(id, catalog);
        return !owners.length || owners.some(function (p) { return active.indexOf(p) !== -1; });
    };

    /** Das Plugin, das für ein Werkzeug eingeschaltet wird */
    Designer.prototype.pluginOf = function (id) {
        return this.ownersOf(id)[0] || '';
    };

    Designer.prototype.labelOf = function (id, catalog) { return ((catalog || this.catalog)[id] || {}).label || id; };

    function pluginCode(list) { return quote(Array.from(new Set(list)).join(' ')); }

    /** Toolbar wurde geändert: speichern, fehlende Plugins der neuen Werkzeuge einschalten, Anzeige erneuern */
    Designer.prototype.changed = function (added) {
        var self = this, active = this.plugins(), changes = [this.barChange(this.bar, this.rows)];
        var missing = Array.from(new Set((added || []).filter(function (id) { return !self.available(id, active); }).map(function (id) { return self.pluginOf(id); })));
        if (missing.length) { changes.push(['plugins', pluginCode(active.concat(missing))]); }
        if (!this.commit(changes)) { this.lastSource = null; this.read(); this.message(t('write_failed').replace('{0}', this.bar), 'danger'); return; }
        this.message(missing.length ? t('plugins_enabled').replace('{0}', missing.join(', ')) : '');
        if (missing.length) { this.renderSettings(); }
        this.render();
        this.previewLater();
    };

    /** Plugin ein- oder ausschalten. Beim Ausschalten verschwinden seine Werkzeuge aus Toolbar, Schnellleisten und Kontextmenü. */
    Designer.prototype.togglePlugin = function (name, on) {
        var self = this, before = this.source(), active = this.plugins().filter(function (p) { return p !== name; });
        if (on) {
            active.push(name);
            if (REQUIRES[name]) { active.push(REQUIRES[name]); }
        } else {
            active = active.filter(function (p) { return REQUIRES[p] !== name; });
        }
        var changes = [['plugins', pluginCode(active)]], removed = {};
        if (!on) {
            BARS.forEach(function (bar) {
                var rows = self.bars[bar.key], catalog = bar.menu ? self.menus : self.buttons, lost = false;
                // nicht lesbar, nur Vorgabe, oder die Leiste hängt selbst am Plugin: Wert stehen lassen
                if (rows === null || self.barValue(bar.key) === undefined || bar.plugin === name) { return; }
                rows = rows.map(function (row) {
                    return row.map(function (group) {
                        return group.filter(function (id) {
                            var gone = self.ownersOf(id, catalog).indexOf(name) !== -1 && !self.available(id, active, catalog) || (bar.key === 'contextmenu' && id === name);
                            if (gone) { lost = true; removed[self.labelOf(id, catalog)] = true; }
                            return !gone;
                        });
                    }).filter(function (group) { return group.length; });
                }).filter(function (row) { return row.length; });
                if (lost) { changes.push(self.barChange(bar.key, rows)); }
            });
        }
        if (!this.commit(changes)) { this.renderPlugins(); return; }
        this.readBars();
        this.selected = [0, 0];
        this.render();
        this.renderSettings();
        this.previewLater();
        removed = Object.keys(removed);
        if (!removed.length) { this.message(''); return; }
        this.message(t('plugin_removed').replace('{0}', name).replace('{1}', removed.join(', ')), 'info', {
            label: t('undo'), run: function () {
                self.setSource(before);
                self.lastSource = null;
                self.read();
                self.liveEl.textContent = t('undone');
            }
        });
    };

    // ---- Toolbar

    Designer.prototype.iconOf = function (id, catalog) {
        var item = (catalog || this.catalog)[id] || {};
        if (item.icon) { return el('span', { className: 'tpd-icon', html: item.icon, 'aria-hidden': 'true' }); }
        return el('span', { className: 'tpd-icon tpd-icon--text', text: item.text || item.label || id, 'aria-hidden': 'true' });
    };

    Designer.prototype.small = function (icon, label, action, disabled) {
        return el('button', { type: 'button', className: 'tpd-small', title: label, 'aria-label': label, disabled: !!disabled, onclick: function (e) { e.stopPropagation(); action(); } }, el('i', { className: 'rex-icon fa-' + icon, 'aria-hidden': 'true' }));
    };

    Designer.prototype.renderToolbar = function () {
        var self = this;
        if (this.toolbarLocked) {
            replace(this.toolbarEl, [el('p', { className: 'tpd-locked', text: t(this.bar === 'toolbar' ? 'toolbar_locked' : 'bar_locked') })]);
            this.renderTarget();
            return;
        }
        var rows = this.rows.map(function (row, r) {
            var groups = row.map(function (group, g) {
                var isSelected = self.selected[0] === r && self.selected[1] === g;
                var node = el('div', { className: 'tpd-group' + (isSelected ? ' is-selected' : ''), role: 'group', 'aria-label': t('group') + ' ' + (g + 1), onclick: function () { self.select(r, g); } },
                    el('div', { className: 'tpd-items' }, group.length ? group.map(function (id, p) { return self.chip(id, r, g, p); }) : el('span', { className: 'tpd-empty', text: t('empty_group') }),
                        el('button', { type: 'button', className: 'tpd-group-add', title: t('open_tools'), 'aria-label': t('open_tools'), onclick: function (e) { e.stopPropagation(); self.select(r, g); self.openTools(this); } }, '+')),
                    el('div', { className: 'tpd-actions' },
                        self.small('chevron-left', t('move_left'), function () { self.moveGroup(r, g, -1); }, g === 0),
                        self.small('chevron-right', t('move_right'), function () { self.moveGroup(r, g, 1); }, g === row.length - 1),
                        self.small('trash', t('remove_group'), function () { row.splice(g, 1); if (!row.length) { self.rows.splice(r, 1); } self.selected = [Math.max(0, r - (row.length ? 0 : 1)), 0]; self.changed(); })));
                self.dropTarget(node, r, g);
                return node;
            });
            return el('div', { className: 'tpd-row', role: 'group', 'aria-label': t('row') + ' ' + (r + 1) }, groups,
                el('button', { type: 'button', className: 'tpd-add', title: t('add_group'), 'aria-label': t('add_group'), onclick: function () { row.push([]); self.selected = [r, row.length - 1]; self.renderToolbar(); self.openTools(self.openButton); } }, el('i', { className: 'rex-icon fa-plus', 'aria-hidden': 'true' }), ' ' + t('group')));
        });
        // nur die Haupt-Toolbar kennt mehrere Zeilen
        if (this.bar === 'toolbar' || !this.rows.length) { rows.push(el('button', { type: 'button', className: 'btn btn-default btn-xs tpd-add-row', onclick: function () { self.rows.push([[]]); self.selected = [self.rows.length - 1, 0]; self.renderToolbar(); self.openTools(self.openButton); } }, el('i', { className: 'rex-icon fa-plus', 'aria-hidden': 'true' }), ' ' + t(this.bar === 'toolbar' ? 'add_row' : 'add_group'))); }
        replace(this.toolbarEl, rows);
        this.renderTarget();
    };

    Designer.prototype.select = function (r, g) {
        this.selected = [r, g];
        this.renderTarget();
        var self = this;
        this.toolbarEl.querySelectorAll('.tpd-row').forEach(function (row, i) {
            row.querySelectorAll('.tpd-group').forEach(function (group, j) { group.classList.toggle('is-selected', i === self.selected[0] && j === self.selected[1]); });
        });
    };

    Designer.prototype.chip = function (id, r, g, p) {
        var self = this, item = this.catalog[id], plugin = this.pluginOf(id);
        var inactive = item && !this.available(id, this.plugins());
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
        if (this.toolbarLocked) { this.message(t('toolbar_locked'), 'warning'); return; }
        // bereits vorhanden: Klick nimmt das Werkzeug wieder heraus
        if (this.removeEverywhere(id)) {
            this.changed();
            this.liveEl.textContent = t('removed').replace('{0}', this.labelOf(id));
            return;
        }
        if (!this.rows.length) { this.rows.push([[]]); this.selected = [0, 0]; }
        var r = Math.min(this.selected[0], this.rows.length - 1), g = Math.min(this.selected[1], this.rows[r].length - 1);
        this.rows[r][g].push(id);
        this.selected = [r, g];
        this.changed([id]);
        this.liveEl.textContent = t('added').replace('{0}', this.catalog[id].label);
    };

    // ---- Werkzeugkasten

    Designer.prototype.openTools = function (opener) {
        this.opener = opener || null;
        this.drawer.hidden = false;
        if (this.filter) { this.filter = this.searchEl.value = ''; this.renderTools(); }
        this.root.classList.add('has-drawer');
        this.openButton.setAttribute('aria-expanded', 'true');
        this.renderTarget();
        this.placeDrawer();
        if (!this.onResize) {
            var self = this;
            this.onResize = function () { self.placeDrawer(); };
            window.addEventListener('resize', this.onResize);
        }
        // Toolbar sichtbar halten: sie ist das Ziel
        var card = this.toolbarEl.closest('.tpd-card'), rect = card.getBoundingClientRect(), limit = window.innerHeight - this.drawer.offsetHeight;
        if (rect.bottom > limit) { window.scrollBy({ top: Math.min(rect.bottom - limit + 12, rect.top - 60) }); }
        this.searchEl.focus({ preventScroll: true });
    };

    Designer.prototype.closeTools = function () {
        if (this.drawer.hidden) { return; }
        var inside = this.drawer.contains(document.activeElement);
        this.drawer.hidden = true;
        this.root.classList.remove('has-drawer');
        this.openButton.setAttribute('aria-expanded', 'false');
        window.removeEventListener('resize', this.onResize);
        this.onResize = null;
        // der auslösende Knopf kann durch Neuzeichnen verschwunden sein
        if (inside) { (this.opener && this.opener.isConnected ? this.opener : this.openButton).focus({ preventScroll: true }); }
    };

    /** Breite des Formulars übernehmen, damit die Navigation links frei bleibt */
    Designer.prototype.placeDrawer = function () {
        var rect = this.root.getBoundingClientRect();
        this.drawer.style.left = Math.max(0, rect.left) + 'px';
        this.drawer.style.right = Math.max(0, document.documentElement.clientWidth - rect.right) + 'px';
    };

    Designer.prototype.renderTarget = function () {
        this.targetEl.textContent = this.rows.length ? t('target').replace('{0}', this.selected[0] + 1).replace('{1}', this.selected[1] + 1) : '';
    };

    Designer.prototype.renderTools = function () {
        var self = this, options = rex.tinymceProfileOptions || {};
        var used = {}, assigned = {}, byCategory = {}, active = this.plugins(), names = CATEGORIES.map(function (c) { return c[0]; });
        this.rows.forEach(function (row) { row.forEach(function (group) { group.forEach(function (id) { used[id] = true; }); }); });
        CATEGORIES.forEach(function (c) { byCategory[c[0]] = c[1].filter(function (id) { assigned[id] = true; return self.catalog[id]; }); });
        Object.keys(this.catalog).forEach(function (id) {
            if (assigned[id] || (CONTEXT_ONLY.test(id) && !KEEP[id] && !used[id] && !(self.bar !== 'toolbar' && /^quick/.test(id)))) { return; }
            var plugin = self.pluginOf(id);
            var category = plugin === 'table' ? 'table' : (options.addon_plugins || []).indexOf(plugin) !== -1 ? 'addon' : (options.for_plugins || []).indexOf(plugin) !== -1 ? 'for' : 'other';
            byCategory[category].push(id);
        });
        if (this.bar === 'menu_insert') { names.forEach(function (name) { byCategory[name] = byCategory[name].filter(function (id) { return !self.catalog[id].contextOnly; }); }); }
        names.forEach(function (name) {
            byCategory[name] = byCategory[name].filter(function (id) {
                return !self.filter || (id + ' ' + self.labelOf(id) + ' ' + self.ownersOf(id).join(' ')).toLowerCase().indexOf(self.filter) !== -1;
            });
        });
        var total = names.reduce(function (sum, name) { return sum + byCategory[name].length; }, 0);
        // Suche geht immer über alle Bereiche
        var category = this.filter ? '' : this.category;
        var focusNav = this.categoriesEl.contains(document.activeElement), focusTool = this.toolsEl.contains(document.activeElement) ? document.activeElement.getAttribute('data-id') : '';
        var scroller = this.toolsEl.parentNode, top = scroller ? scroller.scrollTop : 0;
        replace(this.categoriesEl, [''].concat(names).map(function (name) {
            var count = name ? byCategory[name].length : total;
            if (name && !count) { return null; }
            return el('button', {
                type: 'button', className: 'tpd-nav' + (name === category ? ' is-active' : ''), 'aria-pressed': String(name === category), onclick: function () {
                    self.category = name;
                    self.filter = self.searchEl.value = '';
                    self.renderTools();
                    if (scroller) { scroller.scrollTop = 0; }
                }
            }, el('span', { text: name ? t('category_' + name) : t('all') }), el('span', { className: 'tpd-count', text: String(count) }));
        }));
        replace(this.toolsEl, total ? names.filter(function (name) { return byCategory[name].length && (!category || name === category); }).map(function (name) {
            return el('div', { className: 'tpd-category' }, el('h4', { text: t('category_' + name) }), el('div', { className: 'tpd-category-items' }, byCategory[name].map(function (id) {
                return self.tool(id, used[id], self.available(id, active));
            })));
        }) : [el('p', { className: 'tpd-empty', text: t('no_hits') })]);
        if (scroller) { scroller.scrollTop = top; }
        if (focusNav) { var nav = this.categoriesEl.querySelector('.is-active'); if (nav) { nav.focus({ preventScroll: true }); } }
        if (focusTool) { var again = this.toolsEl.querySelector('[data-id="' + CSS.escape(focusTool) + '"]'); if (again) { again.focus({ preventScroll: true }); } }
    };

    Designer.prototype.tool = function (id, used, available) {
        var self = this, item = this.catalog[id];
        var title = id + (used ? ' – ' + t('used') : available ? '' : ' – ' + t('plugin_missing').replace('{0}', this.pluginOf(id)));
        // kein <button>: Firefox zieht Schaltflächen nicht zuverlässig
        var tool = el('span', {
            className: 'tpd-tool' + (used ? ' is-used' : '') + (available ? '' : ' is-off'), draggable: 'true', tabindex: '0', role: 'button', 'aria-pressed': String(!!used), 'data-id': id, title: title,
            onclick: function () { self.add(id); },
            onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); self.add(id); } }
        }, item.icon ? this.iconOf(id) : null, el('span', { text: item.label }), used ? el('i', { className: 'rex-icon fa-check tpd-check', 'aria-hidden': 'true' }) : null);
        tool.addEventListener('dragstart', function (e) {
            self.drag = { id: id };
            e.dataTransfer.effectAllowed = 'copy';
            e.dataTransfer.setData('text/plain', id);
        });
        tool.addEventListener('dragend', function () { self.drag = null; });
        return tool;
    };

    // ---- Plugins

    Designer.prototype.renderPlugins = function () {
        var self = this, active = this.plugins(), options = rex.tinymceProfileOptions || {};
        var needed = {}, provides = {};
        BARS.forEach(function (bar) {
            var catalog = bar.menu ? self.menus : self.buttons;
            if (!self.bars[bar.key] || !self.barOn(bar.key) || (bar.key !== 'toolbar' && self.barValue(bar.key) === undefined)) { return; }
            if (bar.plugin) { needed[bar.plugin] = true; }
            self.bars[bar.key].forEach(function (row) {
                row.forEach(function (group) {
                    group.forEach(function (id) {
                        var by = self.ownersOf(id, catalog).filter(function (p) { return active.indexOf(p) !== -1; });
                        if (by.length === 1) { needed[by[0]] = true; }
                    });
                });
            });
        });
        Object.keys(this.buttons).forEach(function (id) {
            if (CONTEXT_ONLY.test(id) && !KEEP[id]) { return; }
            self.ownersOf(id, self.buttons).forEach(function (p) { (provides[p] = provides[p] || []).push(id); });
        });
        var groups = { core: [], for: [], addon: [] };
        Array.from(new Set((options.plugins || []).concat(active))).sort().forEach(function (name) {
            var text = (name + ' ' + (provides[name] || []).map(function (id) { return self.labelOf(id, self.buttons); }).join(' ')).toLowerCase();
            if (self.pluginFilter && text.indexOf(self.pluginFilter) === -1) { return; }
            groups[(options.addon_plugins || []).indexOf(name) !== -1 ? 'addon' : (options.for_plugins || []).indexOf(name) !== -1 ? 'for' : 'core'].push(name);
        });
        var focused = this.pluginsEl.contains(document.activeElement) ? document.activeElement.value : '';
        var sections = ['core', 'for', 'addon'].filter(function (g) { return groups[g].length; }).map(function (g) {
            return el('div', {}, el('h4', { text: t('plugins_' + g) }), el('div', { className: 'tpd-plugin-list' }, groups[g].map(function (name) {
                var tools = provides[name] || [];
                return el('label', { className: 'tpd-plugin' },
                    el('input', { type: 'checkbox', value: name, checked: active.indexOf(name) !== -1, onchange: function () { self.togglePlugin(name, this.checked); } }),
                    el('span', { className: 'tpd-plugin-name', text: name }),
                    needed[name] ? el('small', { text: t('needed') }) : null,
                    el('span', { className: 'tpd-plugin-tools', title: tools.map(function (id) { return self.labelOf(id, self.buttons); }).join(', ') },
                        tools.filter(function (id) { return self.buttons[id].icon; }).map(function (id) { return self.iconOf(id, self.buttons); })));
            })));
        });
        replace(this.pluginsEl, sections.length ? sections : [el('p', { className: 'tpd-empty', text: t('no_hits') })]);
        if (focused) { var box = Array.from(this.pluginsEl.querySelectorAll('input')).filter(function (i) { return i.value === focused; })[0]; if (box) { box.focus({ preventScroll: true }); } }
    };

    // ---- Einstellungen

    /** Formular: profile_designer_settings.js */
    Designer.prototype.renderSettings = function () {
        replace(this.settingsEl, TinyProfileSettings.render(this, { el: el, t: t, quote: quote, replace: replace }));
    };

    // ---- Vorschau

    Designer.prototype.previewLater = function () {
        clearTimeout(this.previewTimer);
        // im Reiter „Code“ ist die Vorschau unsichtbar: beim Zurückwechseln aufbauen
        this.previewDirty = this.tab === 'code';
        if (this.previewDirty) { return; }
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

/**
 * Gemeinsame Weiche klassischer Medienpool <-> MediaPlace, rein
 * feature-detected (kein Setting, keine harte Abhaengigkeit dieses Addons
 * auf MediaPlace): existiert MP.open()/.openFile() auf der Seite, wird
 * MediaPlace benutzt, sonst bleibt jeder Aufrufer bei seinem eigenen
 * klassischen Fallback. Zentral hier statt in jedem Plugin einzeln
 * dupliziert (rex5_picker_function unten sowie custom_plugins/for_images,
 * custom_plugins/for_video nutzen dieselbe Instanz). MediaPlace hiess
 * intern frueher "mp3" (MediaPool 3.0), das globale JS-Objekt war
 * entsprechend "MP3" -- seit MediaPlace 2.0.0 "MP".
 */
window.rex5MediaplaceBridge = {
    isActive: function () {
        return typeof MP !== 'undefined' && typeof MP.open === 'function';
    },
    // onSelect(filename) wie bei den klassischen Popups; options.filter
    // waehlt optional den Start-Typ-Tab vor (z.B. 'images', 'videos'), rein
    // als Startwert. options.allowedExtensions (Array, z.B. ['jpg','png'])
    // ist dagegen eine harte Einschraenkung (MediaPlace >=1.3.6) -- blendet
    // nicht passende Dateien aus dem Grid aus und blockiert die Auswahl,
    // analog zum args[types]-Parameter des klassischen Popups.
    pick: function (onSelect, options) {
        MP.open(onSelect, options || {});
    },
    // Oeffnet den Overlay direkt im Detail-Panel einer Datei (Browse-only).
    show: function (filename) {
        if (typeof MP.openFile === 'function') {
            MP.openFile(filename);
        }
    }
};

// Deutsch oder Englisch: Sprache des Editors (Option language), sonst die des
// Backends (<html lang>); ohne beides Deutsch wie bisher.
function rex5IsGerman(editor) {
    let lang = '';
    try {
        lang = (editor && editor.options) ? String(editor.options.get('language') || '') : '';
    } catch (e) {
        lang = '';
    }
    return /^de/i.test(lang || document.documentElement.lang || 'de');
}

// Text je nach Sprache (siehe rex5IsGerman)
function rex5Tr(editor, de, en) {
    return rex5IsGerman(editor) ? de : en;
}

// Sprach-ID aus dem clang-Parameter der aktuellen Seiten-URL, oder null
// wenn keiner gesetzt ist (z.B. auf Seiten ausserhalb der Struktur).
function getClangFromUrl() {
    let url = location.search,
        query_string = url.substring(url.indexOf('?') + 1).split('&');
    for (let i = 0; i < query_string.length; i++) {
        let pair = query_string[i].split('=');
        if (pair[0] === 'clang' && /^\d+$/.test(pair[1])) {
            return parseInt(pair[1], 10);
        }
    }
    return null;
}

// Kompaktes Sprach-Dropdown fuer den seltenen Fall "kein Sprachkontext +
// mehrere ALT-Sprachversionen vorhanden" (identisches UI-Muster wie
// redaxo-media-alt.js im cke5-Addon).
function showAltLanguagePicker(languages, callback) {
    let overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;z-index:100000;top:50%;left:50%;transform:translate(-50%,-50%);'
        + 'background:#fff;border:1px solid #ccc;border-radius:4px;box-shadow:0 4px 16px rgba(0,0,0,.2);padding:12px 14px;'
        + 'font:13px/1.4 sans-serif;color:#222;min-width:220px;';

    let editor = (typeof tinymce !== 'undefined') ? tinymce.activeEditor : null;
    let label = document.createElement('div');
    label.textContent = rex5Tr(editor, 'Sprache für ALT-Text wählen', 'Choose language for ALT text');
    label.style.cssText = 'margin-bottom:6px;font-weight:600;';
    overlay.appendChild(label);

    let select = document.createElement('select');
    select.style.cssText = 'width:100%;padding:4px;margin-bottom:8px;';
    languages.forEach(function (lang) {
        let opt = document.createElement('option');
        opt.value = String(lang.clangId);
        opt.textContent = lang.label + ': ' + lang.value;
        select.appendChild(opt);
    });
    overlay.appendChild(select);

    let actions = document.createElement('div');
    actions.style.cssText = 'text-align:right;';
    let okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.textContent = rex5Tr(editor, 'Übernehmen', 'Apply');
    okBtn.style.cssText = 'padding:4px 10px;';
    actions.appendChild(okBtn);
    overlay.appendChild(actions);

    function finish(value) {
        if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
        }
        callback(value);
    }

    okBtn.addEventListener('click', function () {
        let chosen = languages.filter(function (l) { return String(l.clangId) === select.value; })[0];
        finish(chosen ? chosen.value : '');
    });

    document.body.appendChild(overlay);
    select.focus();
}

/**
 * Media-Manager-Type fuer eingefuegte Bilder aus der Profil-Option tinymce_media_type
 * (Profil-Assistent: „Media-Manager-Type für Bild-URL“). Standard 'tiny', leer = direkter /media/-Pfad.
 */
function rex5PickerMediaType() {
    var editor = (typeof tinymce !== 'undefined') ? tinymce.activeEditor : null;
    if (!editor || !editor.options) {
        return 'tiny';
    }
    try {
        if (!editor.options.isRegistered('tinymce_media_type')) {
            editor.options.register('tinymce_media_type', { processor: 'string', default: 'tiny' });
        }
        var type = editor.options.get('tinymce_media_type');
        return typeof type === 'string' ? type.trim().replace(/[^a-z0-9_-]/gi, '') : 'tiny';
    } catch (e) {
        return 'tiny';
    }
}

let rex5_picker_function = function (callback, value, meta) {
    if (meta.filetype === 'file') {
        // use query parameter clang
        let clangFromUrl = getClangFromUrl(),
            clang = clangFromUrl !== null ? clangFromUrl : 1; // default 1

        let linkMap = openMyLinkMap('', '&clang=' + clang, value);

        $(linkMap).on('rex:selectLink', function (event, linkurl, linktext) {
            event.preventDefault();
            linkMap.close();

            callback(linkurl, {alt: '', text: linktext});
        });
    }

    /* Provide image and alt text for the image dialog */
    if (meta.filetype === 'image') {
        var handlePickedImage = function (filename) {
            // use media manager for raster images, direct path for SVG/TIFF/BMP
            var extension = filename.split('.').pop().toLowerCase();
            var useMediaManager = ['jpg', 'jpeg', 'png', 'gif', 'webp'].indexOf(extension) !== -1;
            var mediaType = rex5PickerMediaType();
            var imagePath = useMediaManager && mediaType !== '' ? '/media/' + mediaType + '/' + filename : '/media/' + filename;

            // Mediapool-Metadaten holen (MediaPlace-eigenes ALT-Feld,
            // metainfo_lang_fields oder klassisches med_alt, Title) und
            // Alt-Text vorbefuellen. Schlaegt der Request fehl, wird leer
            // als Alt uebergeben - wie zuvor. Ist die Struktursprache
            // bekannt (clang in der URL), wird sie automatisch verwendet;
            // existieren sonst mehrere Sprachversionen, wird kurz nachgefragt.
            var clangFromUrl = getClangFromUrl();
            var metaUrl = 'index.php?rex-api-call=tinymce_media_meta&file=' + encodeURIComponent(filename)
                + (clangFromUrl ? '&clang=' + clangFromUrl : '');

            $.getJSON(metaUrl).done(function (meta) {
                if (!clangFromUrl && meta && meta.altMultilingual && meta.altLanguages && meta.altLanguages.length > 1) {
                    showAltLanguagePicker(meta.altLanguages, function (alt) {
                        callback(imagePath, { alt: alt || '' });
                    });
                    return;
                }
                var alt = (meta && meta.alt) ? meta.alt : '';
                callback(imagePath, { alt: alt });
            }).fail(function () {
                callback(imagePath, { alt: '' });
            });
        };

        if (window.rex5MediaplaceBridge.isActive()) {
            window.rex5MediaplaceBridge.pick(handlePickedImage, {
                filter: 'images',
                allowedExtensions: ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'tiff', 'svg', 'webp']
            });
        } else {
            let mediaPool = openREXMedia('tinymce_medialink', '&args[types]=jpg%2Cjpeg%2Cpng%2Cgif%2Cbmp%2Ctiff%2Csvg%2Cwebp');

            $(mediaPool).on('rex:selectMedia', function (event, filename) {
                event.preventDefault();
                mediaPool.close();
                handlePickedImage(filename);
            });
        }
    }

    /* Provide alternative source and posted for the media dialog */
    if (meta.filetype === 'media') {
        var handlePickedMedia = function (filename) {
            // use direct media path for video/audio files
            callback('/media/' + filename, {alt: ''});
        };

        if (window.rex5MediaplaceBridge.isActive()) {
            window.rex5MediaplaceBridge.pick(handlePickedMedia, {
                filter: 'videos',
                allowedExtensions: ['mp4', 'mpeg']
            });
        } else {
            let mediaPool = openREXMedia('tinymce_medialink', '&args[types]=mp4%2Cmpeg');

            $(mediaPool).on('rex:selectMedia', function (event, filename) {
                event.preventDefault();
                mediaPool.close();
                handlePickedMedia(filename);
            });
        }
    }
};

let tinyareas = '.tiny-editor';

function getConfiguredTinyAssetPrefix() {
    let basePath = null;
    if (typeof rex !== 'undefined' && rex && typeof rex.tinyAssetBasePath === 'string') {
        basePath = rex.tinyAssetBasePath;
    } else if (typeof tinyAssetBasePath !== 'undefined' && typeof tinyAssetBasePath === 'string') {
        basePath = tinyAssetBasePath;
    }

    if (basePath === null) {
        return null;
    }

    if (basePath === '') {
        return null;
    }

    // Ignore relative values like "../assets/..." because extracting a prefix
    // from them would yield ".." and break absolute plugin URLs.
    if (basePath.charAt(0) !== '/') {
        return null;
    }

    let marker = '/assets/addons/tinymce';
    let idx = basePath.indexOf(marker);
    if (idx === -1) {
        return null;
    }

    return basePath.substring(0, idx);
}

function getConfiguredTinyPluginBase() {
    if (typeof rex !== 'undefined' && rex && typeof rex.tinyPluginBasePath === 'string' && rex.tinyPluginBasePath !== '') {
        return rex.tinyPluginBasePath;
    }

    if (typeof tinyPluginBasePath !== 'undefined' && typeof tinyPluginBasePath === 'string' && tinyPluginBasePath !== '') {
        return tinyPluginBasePath;
    }

    return null;
}

function getTinyAssetPrefix() {
    let configuredPrefix = getConfiguredTinyAssetPrefix();
    // Only short-circuit for non-empty prefixes. Empty prefix is ambiguous
    // and may come from misconfigured server base paths on subfolder installs.
    if (configuredPrefix !== null && configuredPrefix !== '') {
        return configuredPrefix;
    }

    // Derive prefix from loaded TinyMCE assets (e.g. /test_tiny/assets/...).
    let selectors = [
        'script[src*="/assets/addons/tinymce/"]',
        'link[href*="/assets/addons/tinymce/"]'
    ];

    for (let i = 0; i < selectors.length; i++) {
        let nodes = document.querySelectorAll(selectors[i]);
        for (let j = 0; j < nodes.length; j++) {
            let attrName = nodes[j].tagName.toLowerCase() === 'link' ? 'href' : 'src';
            let raw = nodes[j].getAttribute(attrName);
            if (!raw) {
                continue;
            }

            try {
                let url = new URL(raw, window.location.origin);
                let idx = url.pathname.indexOf('/assets/addons/tinymce/');
                if (idx !== -1) {
                    return url.pathname.substring(0, idx);
                }
            } catch (e) {
                // ignore malformed URLs
            }
        }
    }

    // If configured prefix was explicitly empty and we did not detect better data,
    // keep it as final fallback for root installs.
    if (configuredPrefix === '') {
        return '';
    }

    // Fallback: use first path segment from current location (common subfolder setup).
    let parts = window.location.pathname.split('/').filter(Boolean);
    if (parts.length > 0) {
        return '/' + parts[0];
    }

    return '';
}

function normalizeTinyAssetUrl(url, prefix) {
    if (typeof url !== 'string' || url === '') {
        return url;
    }

    if (/^data:/.test(url)) {
        return url;
    }

    // For same-origin absolute URLs, normalize by pathname and keep query/hash.
    if (/^(?:https?:)?\/\//.test(url)) {
        try {
            let abs = new URL(url, window.location.origin);
            if (abs.origin === window.location.origin) {
                if (abs.pathname.indexOf('/assets/') === 0 && prefix !== '') {
                    abs.pathname = prefix + abs.pathname;
                }
                return abs.pathname + abs.search + abs.hash;
            }
        } catch (e) {
            return url;
        }

        // Keep external absolute URLs untouched.
        return url;
    }

    // Normalize known asset variants to /assets/... first.
    let normalized = url
        .replace(/^\.\.\/assets\//, '/assets/')
        .replace(/^assets\//, '/assets/');

    // For subfolder installations, rewrite /assets/... to /subfolder/assets/...
    if (normalized.indexOf('/assets/') === 0 && prefix !== '') {
        return prefix + normalized;
    }

    return normalized;
}

function stripUrlQuery(url) {
    return String(url).replace(/[?#].*$/, '');
}

function forceCanonicalTinyPluginUrls(externalPlugins, prefix) {
    if (!externalPlugins || typeof externalPlugins !== 'object') {
        return externalPlugins;
    }

    let configuredPluginBase = getConfiguredTinyPluginBase();
    if (configuredPluginBase && prefix !== '' && configuredPluginBase.indexOf('/assets/') === 0) {
        configuredPluginBase = prefix + configuredPluginBase;
    }

    let canonicalBase = configuredPluginBase ? (configuredPluginBase.replace(/\/+$/, '') + '/') : ((prefix ? prefix : '') + '/assets/addons/tinymce/scripts/tinymce/plugins/');
    let rewritten = {};

    for (let pluginName in externalPlugins) {
        if (!Object.prototype.hasOwnProperty.call(externalPlugins, pluginName)) {
            continue;
        }

        let rawUrl = externalPlugins[pluginName];
        if (typeof rawUrl !== 'string' || rawUrl === '') {
            rewritten[pluginName] = rawUrl;
            continue;
        }

        let normalized = normalizeTinyAssetUrl(rawUrl, prefix);
        let isTinyAddonPluginUrl = normalized.indexOf('/assets/addons/tinymce/') !== -1 || normalized.indexOf('/tinymce/plugins/') !== -1;

        if (!isTinyAddonPluginUrl) {
            rewritten[pluginName] = normalized;
            continue;
        }

        let query = '';
        let hash = '';
        try {
            let parsed = new URL(normalized, window.location.origin);
            query = parsed.search;
            hash = parsed.hash;
        } catch (e) {
            let queryPos = normalized.indexOf('?');
            let hashPos = normalized.indexOf('#');
            if (queryPos !== -1) {
                query = hashPos !== -1 ? normalized.substring(queryPos, hashPos) : normalized.substring(queryPos);
            }
            if (hashPos !== -1) {
                hash = normalized.substring(hashPos);
            }
        }

        rewritten[pluginName] = canonicalBase + pluginName + '/plugin.min.js' + query + hash;
    }

    return rewritten;
}

function releaseTinyDialogScrollLock() {
    document.documentElement.classList.remove('tox-dialog__disable-scroll');
    document.documentElement.style.removeProperty('overflow');
    document.documentElement.style.removeProperty('overflow-y');

    document.body.classList.remove('tox-dialog__disable-scroll');
    document.body.style.removeProperty('overflow');
    document.body.style.removeProperty('overflow-y');
}

// Fix: Bootstrap 3's enforceFocus() steals focus from TinyMCE popups that are
// rendered in .tox-tinymce-aux (appended to <body>, outside any modal DOM).
// When the overflow toolbar or other TinyMCE popups open, Bootstrap detects
// a focusin outside the modal and redirects focus back – closing the popup immediately.
// We register this handler early (before Bootstrap's modal opens and registers its
// own focusin.bs.modal handler), so ours runs first and stops Bootstrap's handler
// via stopImmediatePropagation().
$(document).on('focusin', function (e) {
    if ($(e.target).closest('.tox-tinymce-aux, .tox-dialog, .tox-dialog-wrap').length) {
        e.stopImmediatePropagation();
    }
});

$(document).on('rex:ready', function (e, container) {
    if (container.find(tinyareas).length) {
        tiny_init(container);
    }
});

$(document).on('rex:change', function (e, container) {
    if (container.find(tinyareas).length) {
        tiny_restart(container);
    }
});

// Handle dynamically added content (e.g., from yform inline relations)
$(document).on('rex:ready', function (e, container) {
    if (container.find(tinyareas).length) {
        tiny_init(container);
    }
});

// Store TinyMCE content before DOM manipulation (move up/down in relations)
let tinyEditorCache = {};
let tinyRestoringContent = false;
let tinyEditorSequence = 0;

function ensureTinyEditorId($elm) {
    let editorId = $elm.attr('id');
    if (editorId) {
        return editorId;
    }

    do {
        tinyEditorSequence += 1;
        editorId = 'tiny-editor-' + tinyEditorSequence;
    } while (document.getElementById(editorId));

    $elm.attr('id', editorId);

    return editorId;
}

function saveTinyEditorContent() {
    if (typeof tinymce === 'undefined' || !tinymce.editors || tinymce.editors.length === 0) {
        return;
    }
    
    // Simply save all current content to their textareas or divs
    // This way it's preserved when DOM is reorganized
    try {
        tinymce.editors.forEach(function(editor) {
            if (editor && editor.targetElm) {
                let $elm = $(editor.targetElm);
                let content = editor.getContent();
                
                // ============================================
                // FIX: Universelle LÃ¶sung fÃ¼r textarea UND div
                // ============================================
                if ($elm.is('textarea')) {
                    $elm.val(content);
                } else {
                    $elm.html(content);
                }
            }
        });
    } catch (e) {
        // Silent fail - editors may be destroyed
    }
}

// Hook into yform relation move events (only, not mblock)
// This prevents conflicts with mblock which has its own event system
$(document).on('click', '[data-yform-be-relation-moveup], [data-yform-be-relation-movedown]', function(e) {
    // Skip if inside mblock - mblock has its own handlers
    if ($(this).closest('.mblock_wrapper').length > 0) {
        return;
    }
    
    // Find the container that will be moved
    let $container = $(this).closest('[data-yform-be-relation-item]');
    
    // Save content from current editors BEFORE yform reorganizes DOM
    saveTinyEditorContent();
    
    // After yform reorganizes DOM (small delay to ensure DOM is updated),
    // re-initialize TinyMCE in the affected container
    setTimeout(function() {
        if ($container.length > 0) {
            tiny_restart($container);
        }
    }, 100);
});

/**
 * Groups style formats by their profile assignments and styleset.
 * Adds separators with profile+styleset labels between different groups.
 *
 * @param {Array} formatsWithProfiles - Array with {format: {...}, profiles: [...], styleset: "..."}
 * @returns {Array} - Grouped formats with separators
 */
function groupFormatsByProfiles(formatsWithProfiles) {
    if (!Array.isArray(formatsWithProfiles) || formatsWithProfiles.length === 0) {
        return [];
    }

    // Group by profile string + styleset (empty profiles = all profiles)
    let groupedByKey = {};
    
    formatsWithProfiles.forEach(function(item) {
        if (!item.format) return;
        
        // Convert profiles array to a key (sort for consistent grouping)
        let profileKey = '';
        if (item.profiles && item.profiles.length > 0) {
            profileKey = item.profiles.sort().join(', ');
        }
        
        let styleset = item.styleset || ((rex.tinyGlobalOptions && rex.tinyGlobalOptions.default_styleset_label) ? rex.tinyGlobalOptions.default_styleset_label : '');
        let groupKey = styleset + '|' + profileKey;
        
        if (!groupedByKey[groupKey]) {
            groupedByKey[groupKey] = {
                profileKey: profileKey,
                styleset: styleset,
                formats: []
            };
        }
        groupedByKey[groupKey].formats.push(item.format);
    });

    // Convert to ordered array with separators
    let result = [];
    let groupKeys = Object.keys(groupedByKey).sort();
    
    groupKeys.forEach(function(key, index) {
        let group = groupedByKey[key];
        
        // Add separator with profile label (except for first group)
        if (index > 0) {
            let profileLabel = group.profileKey === '' ? ((rex.tinyGlobalOptions && rex.tinyGlobalOptions.all_profiles_label) ? rex.tinyGlobalOptions.all_profiles_label : '') : group.profileKey;
            let label = group.styleset + ' (' + profileLabel + ')';
            result.push({
                title: '─ ' + label + ' ─',
                isDisabled: true,
                onSelect: function() { return false; }
            });
        }
        
        // Add formats from this group
        result = result.concat(group.formats);
    });

    return result;
}

function tiny_init(container) {
    let profiles = {};

    container.find(tinyareas).each(function() {
        let $this = $(this);
        let e_id = ensureTinyEditorId($this);

        // Skip if already initialized
        if ($this.hasClass('mce-initialized')) {
            return true;
        }

        let profileName = $this.data('profile');
        if (!profiles[profileName]) {
            profiles[profileName] = [];
        }
        profiles[profileName].push(e_id);

        // ============================================
        // FIX: Content VOR Init bereinigen
        // Entferne Ã¤uÃŸere <p>-Tags und leere <p> am Anfang/Ende
        // ============================================
        let currentContent = '';
        if ($this.is('textarea')) {
            currentContent = $this.val();
        } else {
            currentContent = $this.html();
        }
        
        // Trimme Whitespace am Anfang und Ende
        currentContent = currentContent.trim();
        // Profil-Option: leere Absätze am Rand behalten (z. B. Altbestände, deren Abstände daran hängen)
        const keepEmptyParagraphs = !!(profileName in tinyprofiles && tinyprofiles[profileName].keep_empty_paragraphs);
        
        // Entferne mehrere aufeinanderfolgende leere <p>-Tags am Anfang
        if (!keepEmptyParagraphs) currentContent = currentContent.replace(/^(?:\s*<p[^>]*>\s*(?:(?:&nbsp;|<br\s*\/?>)\s*)?<\/p>)+\s*/i, '');
        
        // Entferne mehrere aufeinanderfolgende leere <p>-Tags am Ende
        if (!keepEmptyParagraphs) currentContent = currentContent.replace(/(?:\s*<p[^>]*>\s*(?:(?:&nbsp;|<br\s*\/?>)\s*)?<\/p>)+\s*$/i, '');
        
        // ============================================
        // FIX: Speichere zurÃ¼ck - universell fÃ¼r textarea und div
        // ============================================
        if ($this.is('textarea')) {
            $this.val(currentContent);
        } else {
            $this.html(currentContent);
        }

        // Remove existing TinyMCE instance if it exists
        if(tinymce.get(e_id)) {
            $this.removeClass('mce-initialized');
            tinymce.remove('#'+e_id);
        }
    });

    // If no profiles found, skip initialization
    if (Object.keys(profiles).length === 0) {
        return;
    }

    Object.keys(profiles).forEach(function(profile) {
        let editorIds = profiles[profile];

        let options = {};
        if (profile in tinyprofiles) {
            // Shallow copy to avoid mutating the shared tinyprofiles cache.
            // Without this, repeated calls (e.g., multiple editors with the same
            // profile) would accumulate style_formats on the global object, causing
            // duplicated entries in the Styles dropdown.
            options = Object.assign({}, tinyprofiles[profile]);
        } else {
            options = {
                license_key: 'gpl',
                branding: false,
                plugins: 'autoresize'
            }
        }

        if (!options.hasOwnProperty('license_key')) {
            options.license_key = 'gpl';
        }

        if (!options.hasOwnProperty('convert_newlines_to_brs')) {
            options.convert_newlines_to_brs = false;
        }
        if (!options.hasOwnProperty('remove_trailing_brs')) {
            options.remove_trailing_brs = true;
        }

        // TinyMCE's URL-Konvertierung ist im CMS-Backend immer falsch: der
        // Editor laeuft unter /redaxo/index.php, der Content wird im Frontend
        // ausgeliefert. convert_urls: true wuerde /media/datei.pdf gegen die
        // Backend-URL aufloesen und unerwuenscht zu einer absoluten URL mit
        // Protokoll und Hostname machen (siehe Issue #175). Profile, die das
        // wirklich brauchen, koennen weiterhin explizit convert_urls: true
        // setzen.
        if (!options.hasOwnProperty('convert_urls')) {
            options.convert_urls = false;
        }

        // link_assume_external_targets: 'https' laesst das link-Plugin URLs
        // ohne erkanntes Schema stillschweigend mit https:// praefixen.
        // Fuer Mediapool-Pfade wie /media/datei.pdf entsteht dabei das kaputte
        // https:///media/datei.pdf (leerer Host, weil der Pfad mit / beginnt).
        // Default auf false; Profile koennen explizit 'https'/'http'/true setzen.
        if (!options.hasOwnProperty('link_assume_external_targets')) {
            options.link_assume_external_targets = false;
        }

        // Use the full link dialog (with REDAXO internal picker) instead of
        // TinyMCE's quicklink bubble unless a profile explicitly opts in.
        if (!options.hasOwnProperty('link_quicklink')) {
            options.link_quicklink = false;
        }

        // TinyMCE's default quickbars selection toolbar uses "quicklink".
        // Replace it with "link" so selecting text opens the full dialog.
        if (!options.hasOwnProperty('quickbars_selection_toolbar')) {
            options.quickbars_selection_toolbar = 'bold italic | link h2 h3 blockquote';
        }

        // IMPORTANT: Merge global options FIRST before any other processing
        // This ensures style_formats are available when TinyMCE registers the 'styles' button
        if (typeof rex !== 'undefined' && rex.tinyGlobalOptions) {
            let globalOpts = rex.tinyGlobalOptions;
            let profileNamesById = (typeof rex.tinyProfileNamesById === 'object' && rex.tinyProfileNamesById) ? rex.tinyProfileNamesById : {};

            function normalizeProfileName(value) {
                if (typeof value !== 'string') {
                    return '';
                }
                return value.trim().toLowerCase();
            }

            function getNormalizedProfileCandidates(profileValue) {
                let candidates = [];
                let profileRaw = (profileValue === undefined || profileValue === null) ? '' : String(profileValue).trim();
                let normalizedProfile = normalizeProfileName(profileRaw);
                if (normalizedProfile !== '') {
                    candidates.push(normalizedProfile);
                }

                if (profileRaw !== '' && Object.prototype.hasOwnProperty.call(profileNamesById, profileRaw)) {
                    let mappedName = normalizeProfileName(String(profileNamesById[profileRaw]));
                    if (mappedName !== '' && candidates.indexOf(mappedName) === -1) {
                        candidates.push(mappedName);
                    }
                }

                return candidates;
            }

            let profileCandidates = getNormalizedProfileCandidates(profile);

            function normalizeStylesetsInToolbar(toolbarValue) {
                if (typeof toolbarValue === 'string') {
                    return toolbarValue.replace(/\bstyles\b/g, 'stylesets');
                }

                if (Array.isArray(toolbarValue)) {
                    return toolbarValue.map(function(row) {
                        if (typeof row !== 'string') {
                            return row;
                        }
                        return row.replace(/\bstyles\b/g, 'stylesets');
                    });
                }

                return toolbarValue;
            }
            
            // Helper function to check if a Style-Set applies to this profile
            // Empty profiles array means it applies to ALL profiles
            function appliesToProfile(profilesList) {
                if (!profilesList || profilesList.length === 0) {
                    return true; // Empty = applies to all profiles
                }

                for (let i = 0; i < profilesList.length; i++) {
                    let profileEntry = String(profilesList[i] || '').trim();
                    if (profileEntry === '') {
                        continue;
                    }

                    let normalizedEntry = normalizeProfileName(profileEntry);
                    if (profileCandidates.indexOf(normalizedEntry) !== -1) {
                        return true;
                    }

                    if (Object.prototype.hasOwnProperty.call(profileNamesById, profileEntry)) {
                        let mappedEntry = normalizeProfileName(String(profileNamesById[profileEntry]));
                        if (profileCandidates.indexOf(mappedEntry) !== -1) {
                            return true;
                        }
                    }
                }

                return false;
            }
            
            // Merge content_css (array) - filter by profile
            // New format: [{url: "...", profiles: ["uikit", "bootstrap"]}]
            // Legacy format: ["url1", "url2"]
            if (globalOpts.content_css && globalOpts.content_css.length > 0) {
                let filteredCss = [];
                globalOpts.content_css.forEach(function(item) {
                    if (typeof item === 'string') {
                        // Legacy format - always include
                        filteredCss.push(item);
                    } else if (item.url && appliesToProfile(item.profiles)) {
                        // New format with profile filter
                        filteredCss.push(item.url);
                    }
                });
                
                if (filteredCss.length > 0) {
                    if (!options.content_css) {
                        options.content_css = filteredCss;
                    } else if (typeof options.content_css === 'string') {
                        // Profile CSS at the end to override global styles
                        options.content_css = filteredCss.concat([options.content_css]);
                    } else {
                        // Profile CSS array at the end to override global styles
                        options.content_css = filteredCss.concat(options.content_css);
                    }
                }
            }
            
            // Merge content_style (string) - fixes focus outlines for UIkit/Bootstrap
            if (globalOpts.content_style) {
                if (!options.content_style) {
                    options.content_style = globalOpts.content_style;
                } else {
                    // Append global styles to existing content_style
                    options.content_style = globalOpts.content_style + ' ' + options.content_style;
                }
            }
            
            // Merge style_formats - filter by profile, group by profile with separators
            // New format: [{format: {...}, profiles: ["uikit"]}]
            // Format can be a group: {title: "...", items: [...]}
            if (globalOpts.style_formats && globalOpts.style_formats.length > 0) {
                let formatsWithProfiles = [];
                let legacyFormats = [];
                
                globalOpts.style_formats.forEach(function(item) {
                    if (item.format && appliesToProfile(item.profiles)) {
                        // New format with profile info - keep for grouping
                        formatsWithProfiles.push(item);
                    } else if (item.title) {
                        // Legacy format (has title = is a format group) - always include
                        legacyFormats.push(item);
                    }
                });
                
                if (formatsWithProfiles.length > 0 || legacyFormats.length > 0) {
                    // Enable merging with default formats (Headings, Inline, Blocks, Align)
                    options.style_formats_merge = true;
                    
                    if (!options.style_formats) {
                        options.style_formats = [];
                    }
                    
                    // Group new formats by profile and add separators
                    let groupedFormats = groupFormatsByProfiles(formatsWithProfiles);
                    
                    // Append grouped formats first, then legacy formats
                    options.style_formats = options.style_formats.concat(groupedFormats).concat(legacyFormats);
                    
                    // Keep user-defined toolbar order; only normalize legacy 'styles' -> 'stylesets'.
                    if (options.toolbar) {
                        options.toolbar = normalizeStylesetsInToolbar(options.toolbar);
                    }
                    
                    // Add stylesets to Format menu
                    if (!options.menu) {
                        options.menu = {};
                    }
                    options.menu.format = {
                        // 'Format' übersetzt TinyMCE selbst (leerer Titel ergab ein Menü ohne Beschriftung)
                        title: (typeof globalOpts.menu_format_title === 'string' && globalOpts.menu_format_title !== '') ? globalOpts.menu_format_title : 'Format',
                        // wie das Standard-Format-Menü von TinyMCE 8.12, mit Style-Sets statt styles
                        items: 'bold italic underline strikethrough superscript subscript codeformat | stylesets blocks fontfamily fontsize align lineheight | numlist bullist | forecolor backcolor | language | removeformat'
                    };
                    
                    // Add stylesets to context menu if available
                    // false bzw. '' = bewusst ausgeschaltet
                    if (options.contextmenu === undefined || options.contextmenu === null) {
                        options.contextmenu = 'link image table';
                    }
                    // Add stylesets to existing contextmenu if not already there
                    if (typeof options.contextmenu === 'string' && options.contextmenu !== '' && options.contextmenu.indexOf('stylesets') === -1) {
                        options.contextmenu = options.contextmenu + ' | stylesets';
                    }

                }
            }

            // Merge imagewidth/imagealign/imageeffect presets (for_images plugin) -
            // filter by profile, additive to profile-own presets from the Profile
            // Builder. Same {label, class, profiles} shape and appliesToProfile()
            // filter as content_css/style_formats above (empty/missing profiles =
            // applies to all profiles). Presets are DEDUPED by class (a profile's
            // own preset for the same class wins over a global one) so an addon's
            // global default doesn't shadow an explicit per-profile override.
            function mergePresetOption(optionKey) {
                let globalPresets = globalOpts[optionKey];
                if (!globalPresets || globalPresets.length === 0) {
                    return;
                }

                let existing = Array.isArray(options[optionKey]) ? options[optionKey] : [];
                let seenClasses = {};
                existing.forEach(function(p) {
                    if (p && typeof p.class === 'string') {
                        seenClasses[p.class] = true;
                    }
                });

                let additions = [];
                globalPresets.forEach(function(preset) {
                    if (!preset || typeof preset.label !== 'string' || typeof preset.class !== 'string') {
                        return;
                    }
                    if (!appliesToProfile(preset.profiles)) {
                        return;
                    }
                    if (seenClasses[preset.class]) {
                        return;
                    }
                    seenClasses[preset.class] = true;
                    additions.push({ label: preset.label, class: preset.class });
                });

                if (additions.length > 0) {
                    options[optionKey] = existing.concat(additions);
                }
            }

            mergePresetOption('imagewidth_presets');
            mergePresetOption('imagealign_presets');
            mergePresetOption('imageeffect_presets');
        }

        // Merge external plugins from PluginRegistry into profile options
        // First try rex.tinyExternalPlugins (set via PHP at runtime), fallback to global tinyExternalPlugins from profiles.js
        let externalPluginsSource = (typeof rex !== 'undefined' && rex.tinyExternalPlugins) ? rex.tinyExternalPlugins : 
                                    (typeof tinyExternalPlugins !== 'undefined' ? tinyExternalPlugins : {});
        
        let tinyAssetPrefix = getTinyAssetPrefix();
        let normalizedExternalPluginsSource = {};
        for (let pluginName in externalPluginsSource) {
            if (Object.prototype.hasOwnProperty.call(externalPluginsSource, pluginName)) {
                normalizedExternalPluginsSource[pluginName] = normalizeTinyAssetUrl(
                    externalPluginsSource[pluginName],
                    tinyAssetPrefix
                );
            }
        }
        
        if (Object.keys(normalizedExternalPluginsSource).length > 0) {
            if (!options.hasOwnProperty('external_plugins')) {
                options['external_plugins'] = {};
            }
            // Merge registered external plugins (profile-specific ones take precedence).
            // Zeigt das Profil auf dieselbe Datei, gewinnt die registrierte URL: nur sie trägt den
            // aktuellen Cache-Token, gespeicherte Profile enthalten noch den ?v= von damals.
            let profileExternalPlugins = Object.assign({}, options['external_plugins']);
            for (let pluginName in profileExternalPlugins) {
                if (
                    Object.prototype.hasOwnProperty.call(normalizedExternalPluginsSource, pluginName)
                    && typeof profileExternalPlugins[pluginName] === 'string'
                    && stripUrlQuery(normalizeTinyAssetUrl(profileExternalPlugins[pluginName], tinyAssetPrefix)) === stripUrlQuery(normalizedExternalPluginsSource[pluginName])
                ) {
                    delete profileExternalPlugins[pluginName];
                }
            }
            options['external_plugins'] = Object.assign({}, normalizedExternalPluginsSource, profileExternalPlugins);
        }

        // Also normalize any path variants in profile-defined external plugins.
        if (options['external_plugins']) {
            for (let pluginName in options['external_plugins']) {
                if (typeof options['external_plugins'][pluginName] === 'string') {
                    options['external_plugins'][pluginName] = normalizeTinyAssetUrl(
                        options['external_plugins'][pluginName],
                        tinyAssetPrefix
                    );
                }
            }

            // Final safety-net: enforce canonical TinyMCE addon plugin paths.
            options['external_plugins'] = forceCanonicalTinyPluginUrls(options['external_plugins'], tinyAssetPrefix);
        }

        function removeTokenFromStringList(value, token) {
            if (typeof value !== 'string' || value.trim() === '') {
                return value;
            }

            let cleaned = value
                .split(/\s+/)
                .filter(Boolean)
                .filter(function(part) { return part !== token; })
                .join(' ')
                .replace(/\|\s+\|/g, '|')
                .replace(/^\|\s*/, '')
                .replace(/\s*\|$/, '')
                .replace(/\s{2,}/g, ' ')
                .trim();

            return cleaned;
        }

        function replaceTokenInStringList(value, oldToken, newToken) {
            if (typeof value !== 'string' || value.trim() === '') {
                return value;
            }

            let replaced = value
                .split(/\s+/)
                .filter(Boolean)
                .map(function(part) {
                    return part === oldToken ? newToken : part;
                })
                .join(' ')
                .replace(/\|\s+\|/g, '|')
                .replace(/^\|\s*/, '')
                .replace(/\s*\|$/, '')
                .replace(/\s{2,}/g, ' ')
                .trim();

            return replaced;
        }

        function removeTokenFromToolbar(value, token) {
            if (typeof value === 'string') {
                return removeTokenFromStringList(value, token);
            }

            if (Array.isArray(value)) {
                return value
                    .map(function(row) {
                        if (typeof row !== 'string') {
                            return row;
                        }
                        return removeTokenFromStringList(row, token);
                    })
                    .filter(function(row) {
                        return typeof row !== 'string' || row.trim() !== '';
                    });
            }

            return value;
        }

        // The dedicated phonelink plugin is deprecated.
        // Strip stale profile config values so old profiles continue to work cleanly.
        if (Array.isArray(options.plugins)) {
            options.plugins = options.plugins.filter(function(pluginName) {
                return String(pluginName || '').trim() !== 'phonelink';
            });
        } else if (typeof options.plugins === 'string') {
            options.plugins = removeTokenFromStringList(options.plugins, 'phonelink');
        }

        if (options.external_plugins && Object.prototype.hasOwnProperty.call(options.external_plugins, 'phonelink')) {
            delete options.external_plugins.phonelink;
        }

        options.toolbar = (function(value) {
            if (typeof value === 'string') {
                return replaceTokenInStringList(value, 'tel_link', 'phonelink');
            }

            if (Array.isArray(value)) {
                return value.map(function(row) {
                    if (typeof row !== 'string') {
                        return row;
                    }
                    return replaceTokenInStringList(row, 'tel_link', 'phonelink');
                });
            }

            return value;
        })(options.toolbar);

        if (typeof options.contextmenu === 'string') {
            options.contextmenu = replaceTokenInStringList(options.contextmenu, 'tel_link', 'phonelink');
        }

        if (options.menu && typeof options.menu === 'object') {
            Object.keys(options.menu).forEach(function(menuKey) {
                let menuDef = options.menu[menuKey];
                if (!menuDef || typeof menuDef !== 'object' || typeof menuDef.items !== 'string') {
                    return;
                }
                menuDef.items = replaceTokenInStringList(menuDef.items, 'tel_link', 'phonelink');
            });
        }

        let activePlugins = [];
        if (Array.isArray(options.plugins)) {
            activePlugins = options.plugins.map(function(pluginName) {
                return String(pluginName || '').trim();
            }).filter(Boolean);
        } else if (typeof options.plugins === 'string') {
            activePlugins = options.plugins.split(/\s+/).filter(Boolean);
        }

        // Issue #171: external_plugins entries are loaded AND initialized by TinyMCE
        // regardless of the `plugins:` list. Without filtering, every registered custom
        // plugin (e.g. for_images) would activate in every profile and add its buttons/
        // toolbars even when the profile explicitly disabled it. Drop entries that are
        // not part of the profile's active plugin list.
        if (options.external_plugins && typeof options.external_plugins === 'object') {
            let filteredExternal = {};
            for (let extName in options.external_plugins) {
                if (!Object.prototype.hasOwnProperty.call(options.external_plugins, extName)) {
                    continue;
                }
                if (activePlugins.indexOf(extName) !== -1) {
                    filteredExternal[extName] = options.external_plugins[extName];
                }
            }
            options.external_plugins = filteredExternal;
        }

        if (activePlugins.indexOf('quickbars') === -1) {
            delete options.quickbars_selection_toolbar;
            delete options.quickbars_insert_toolbar;
            delete options.quickbars_image_toolbar;
        }

        // Store the original setup function if it exists
        let originalSetup = options['setup'] || null;
        
        // Create a new setup function that handles editor events and calls the original
        options['setup'] = function(editor) {
            function normalizePhoneInput(rawValue) {
                if (typeof rawValue !== 'string') {
                    return '';
                }

                let value = rawValue.trim();
                if (value === '') {
                    return '';
                }

                value = value.replace(/^tel:/i, '').trim();
                let normalizedValue = value.replace(/[^\d+()\-./\s]/g, '').trim();

                return normalizedValue;
            }

            function getSelectedTelValue() {
                let node = editor.selection ? editor.selection.getNode() : null;
                let linkNode = node ? editor.dom.getParent(node, 'a[href]') : null;
                if (!linkNode) {
                    return '';
                }

                let href = linkNode.getAttribute('href') || '';
                if (!/^tel:/i.test(href)) {
                    return '';
                }

                return href.replace(/^tel:/i, '').trim();
            }

            function openTelLinkDialog() {
                let initialPhone = getSelectedTelValue();

                editor.windowManager.open({
                    title: rex5Tr(editor, 'Telefonlink einfügen', 'Insert phone link'),
                    body: {
                        type: 'panel',
                        items: [
                            {
                                type: 'input',
                                name: 'phone',
                                label: rex5Tr(editor, 'Telefonnummer', 'Phone number'),
                                placeholder: '+49 221 1234567'
                            }
                        ]
                    },
                    initialData: {
                        phone: initialPhone
                    },
                    buttons: [
                        {
                            type: 'cancel',
                            name: 'cancel',
                            text: rex5Tr(editor, 'Abbrechen', 'Cancel')
                        },
                        {
                            type: 'submit',
                            name: 'save',
                            text: rex5Tr(editor, 'Einfügen', 'Insert'),
                            buttonType: 'primary'
                        }
                    ],
                    onSubmit: function(api) {
                        let data = api.getData();
                        let normalizedPhone = normalizePhoneInput(data.phone || '');
                        if (normalizedPhone === '') {
                            api.close();
                            return;
                        }

                        editor.execCommand('mceInsertLink', false, {
                            href: 'tel:' + normalizedPhone
                        });
                        api.close();
                    }
                });
            }

            function normalizePhoneHref(rawHref) {
                if (typeof rawHref !== 'string') {
                    return rawHref;
                }

                let href = rawHref.trim();
                if (href === '') {
                    return href;
                }

                let isTelHref = /^tel:/i.test(href);
                // Do not auto-convert plain numbers to tel: because numeric values
                // can also represent REDAXO IDs. Only normalize explicit tel: links.
                if (!isTelHref) {
                    return href;
                }

                let numberPart = isTelHref ? href.slice(4) : href;
                let normalizedNumber = numberPart.replace(/[^\d+()\-./\s]/g, '').trim();

                if (normalizedNumber === '') {
                    return href;
                }

                return 'tel:' + normalizedNumber;
            }

            // Keep phone link handling conservative: only normalize explicit tel: values.
            editor.on('BeforeExecCommand', function(event) {
                if (!event || event.command !== 'mceInsertLink') {
                    return;
                }

                if (typeof event.value === 'string') {
                    if (!/^tel:/i.test(String(event.value).trim())) {
                        return;
                    }
                    event.value = normalizePhoneHref(event.value);
                    return;
                }

                if (!event.value || typeof event.value !== 'object' || typeof event.value.href !== 'string') {
                    return;
                }

                if (!/^tel:/i.test(String(event.value.href).trim())) {
                    return;
                }

                event.value.href = normalizePhoneHref(event.value.href);
            });

            let pendingLinkDialogAttrs = null;

            function hasDialogFieldByName(container, name) {
                if (!container || typeof container !== 'object') {
                    return false;
                }

                if (container.name === name) {
                    return true;
                }

                if (Array.isArray(container.items)) {
                    for (let i = 0; i < container.items.length; i++) {
                        if (hasDialogFieldByName(container.items[i], name)) {
                            return true;
                        }
                    }
                }

                if (Array.isArray(container.tabs)) {
                    for (let i = 0; i < container.tabs.length; i++) {
                        if (hasDialogFieldByName(container.tabs[i], name)) {
                            return true;
                        }
                    }
                }

                return false;
            }

            function isLinkDialogSpec(spec) {
                if (!spec || typeof spec !== 'object' || !spec.body || typeof spec.onSubmit !== 'function') {
                    return false;
                }

                return hasDialogFieldByName(spec.body, 'url')
                    && hasDialogFieldByName(spec.body, 'target')
                    && hasDialogFieldByName(spec.body, 'rel');
            }

            function normalizeRelForTarget(relValue, targetValue) {
                let rel = String(relValue || '').trim();
                if (targetValue !== '_blank') {
                    return rel;
                }

                let parts = rel === '' ? [] : rel.toLowerCase().split(/\s+/).filter(Boolean);
                if (parts.indexOf('noopener') === -1) {
                    parts.push('noopener');
                }
                if (parts.indexOf('noreferrer') === -1) {
                    parts.push('noreferrer');
                }

                return parts.join(' ');
            }

            if (editor.windowManager && typeof editor.windowManager.open === 'function') {
                const originalWindowOpen = editor.windowManager.open.bind(editor.windowManager);
                editor.windowManager.open = function(spec, params) {
                    if (!isLinkDialogSpec(spec)) {
                        return originalWindowOpen(spec, params);
                    }

                    const originalSubmit = spec.onSubmit;
                    const wrappedSpec = Object.assign({}, spec, {
                        onSubmit: function(api) {
                            let data = api && typeof api.getData === 'function' ? api.getData() : {};
                            pendingLinkDialogAttrs = {
                                target: Object.prototype.hasOwnProperty.call(data, 'target') ? String(data.target || '') : null,
                                rel: Object.prototype.hasOwnProperty.call(data, 'rel') ? String(data.rel || '') : null
                            };

                            return originalSubmit.call(this, api);
                        }
                    });

                    return originalWindowOpen(wrappedSpec, params);
                };
            }

            editor.on('ExecCommand', function(event) {
                if (!event || event.command !== 'mceInsertLink' || !pendingLinkDialogAttrs) {
                    return;
                }

                const attrs = pendingLinkDialogAttrs;
                pendingLinkDialogAttrs = null;

                const linkNode = editor.dom.getParent(editor.selection.getNode(), 'a[href]');
                if (!linkNode) {
                    return;
                }

                if (attrs.target !== null) {
                    if (attrs.target === '') {
                        linkNode.removeAttribute('target');
                    } else {
                        linkNode.setAttribute('target', attrs.target);
                    }
                }

                if (attrs.rel !== null) {
                    const effectiveTarget = attrs.target === null ? String(linkNode.getAttribute('target') || '') : attrs.target;
                    const normalizedRel = normalizeRelForTarget(attrs.rel, effectiveTarget);

                    if (normalizedRel === '') {
                        linkNode.removeAttribute('rel');
                    } else {
                        linkNode.setAttribute('rel', normalizedRel);
                    }
                }
            });

            editor.ui.registry.addIcon('phonelink', '<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M6.6 10.8c1.6 3.1 3.5 5 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.1 21 3 13.9 3 5c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2.2 2.2z"/></svg>');

            editor.ui.registry.addButton('phonelink', {
                icon: 'phonelink',
                tooltip: rex5Tr(editor, 'Telefonlink einfügen', 'Insert phone link'),
                onAction: function() {
                    openTelLinkDialog();
                }
            });

            editor.ui.registry.addMenuItem('phonelink', {
                text: rex5Tr(editor, 'Telefonlink', 'Phone link'),
                onAction: function() {
                    openTelLinkDialog();
                }
            });

            // Register custom Style-Sets button and menu item
            if (options.style_formats && options.style_formats.length > 0) {
                
                // Helper function to build menu items recursively
                function buildMenuItems(formats) {
                    let items = [];
                    formats.forEach(function(format) {
                        if (format.items) {
                            // It's a submenu/group
                            items.push({
                                type: 'nestedmenuitem',
                                text: format.title,
                                getSubmenuItems: function() {
                                    return buildMenuItems(format.items);
                                }
                            });
                        } else {
                            // It's a format item
                            let formatName = format.name || format.format || 'custom-' + format.title.toLowerCase().replace(/\s+/g, '-');
                            items.push({
                                type: 'togglemenuitem',
                                text: format.title,
                                onAction: function() {
                                    editor.formatter.toggle(formatName);
                                },
                                onSetup: function(api) {
                                    let callback = function() {
                                        api.setActive(editor.formatter.match(formatName));
                                    };
                                    editor.on('NodeChange', callback);
                                    return function() {
                                        editor.off('NodeChange', callback);
                                    };
                                }
                            });
                        }
                    });
                    return items;
                }
                
                // Register toolbar button 'stylesets'
                editor.ui.registry.addMenuButton('stylesets', {
                    text: 'Styles',
                    tooltip: rex5Tr(editor, 'Style-Sets', 'Style sets'),
                    fetch: function(callback) {
                        callback(buildMenuItems(options.style_formats));
                    }
                });
                
                // Register menu item 'stylesets' for Format menu
                editor.ui.registry.addNestedMenuItem('stylesets', {
                    text: rex5Tr(editor, 'Style-Sets', 'Style sets'),
                    getSubmenuItems: function() {
                        return buildMenuItems(options.style_formats);
                    }
                });
                
                // FIX: TinyMCE 8 HTML5-Schema beschränkt <span> auf [class|title] und
                // strippt deshalb beim Serialisieren das style-Attribut (z. B. forecolor,
                // backcolor, font-size). Wir erweitern die span-Regel hier explizit, damit
                // inline-styled Spans (Farben, Größen, etc.) im getContent()-Output erhalten
                // bleiben. Ohne diesen Patch verlieren Color-Toolbars und Style-Formate mit
                // inline:'span' ihre style-Attribute beim Speichern.
                // Wichtig: Einige Plugins (for_footnotes, for_video) registrieren eigene
                // PreInit-Handler, die span auf [class] bzw. [class|title] reduzieren und
                // dabei unser style-Recht überschreiben. Deshalb patchen wir das Schema
                // sowohl in PreInit (Default-Fall) als auch in init (läuft NACH allen
                // Plugin-PreInits und gewinnt damit gegen die einschränkenden Aufrufe).
                function patchSpanSchemaForStyles() {
                    if (editor.schema && typeof editor.schema.addValidElements === 'function') {
                        editor.schema.addValidElements('span[class|style|title|id|lang|dir|data-mce-*]');
                    }
                }
                editor.on('PreInit', patchSpanSchemaForStyles);
                editor.on('init', patchSpanSchemaForStyles);

                // Register all formats so they work when applied.
                // Only include defined properties in the spec â€“ passing undefined values
                // can confuse TinyMCE's internal format detection logic.
                editor.on('init', function() {
                    function registerFormats(formats) {
                        formats.forEach(function(format) {
                            if (format.items) {
                                registerFormats(format.items);
                            } else if (format.inline || format.block || format.selector) {
                                let formatName = format.name || format.format || 'custom-' + format.title.toLowerCase().replace(/\s+/g, '-');
                                let spec = {};
                                ['inline', 'block', 'selector', 'classes', 'styles', 'attributes', 'wrapper', 'exact', 'collapse', 'split', 'deep', 'expand', 'remove', 'mixed'].forEach(function(key) {
                                    if (format[key] !== undefined && format[key] !== null) {
                                        spec[key] = format[key];
                                    }
                                });
                                editor.formatter.register(formatName, spec);
                            }
                        });
                    }
                    registerFormats(options.style_formats);
                });
            }
            
            // ============================================
            // FIX: Set up correct change handler
            // Universelle LÃ¶sung fÃ¼r TEXTAREA und DIV
            // ============================================
            editor.on('change', function(e) {
                let $elm = $(editor.targetElm);
                let content = editor.getContent();
                
                // Speichere den Content im richtigen Format
                if ($elm.is('textarea')) {
                    // FÃ¼r textarea: .val() verwenden
                    $elm.val(content);
                } else {
                    // FÃ¼r div/contenteditable: .html() verwenden
                    $elm.html(content);
                }
            });

            // Fix: TinyMCE setzt beim Oeffnen von Dialogen Scroll-Locks auf html/body.
            // Wenn diese haengen bleiben, wirkt es so, als ob der Editor verschwindet
            // und die Seite nicht mehr scrollt.
            editor.on('OpenWindow', function() {
                window.setTimeout(function() {
                    let hasVisibleDialog = !!document.querySelector('.tox-dialog-wrap, .tox-dialog, .tox-tinymce-aux .tox-dialog');
                    if (!hasVisibleDialog) {
                        releaseTinyDialogScrollLock();
                    }
                }, 0);
            });

            editor.on('CloseWindow', function() {
                releaseTinyDialogScrollLock();
            });

            // Filter padding nodes (leere <p>-Tags) beim Speichern und für den Quelltext-Dialog.
            // TinyMCE fügt intern leere <p> an den Rändern für den Cursor ein.
            editor.on('GetContent', function (e) {
                if (options.keep_empty_paragraphs) {
                    return;
                }
                // Betrifft standard html format, source_view (code plugin) etc.
                // Ersetzt <p></p>, <p>&nbsp;</p>, <p><br></p> und Whitespace.
                e.content = e.content.replace(/^(?:\s*<p[^>]*>\s*(?:(?:&nbsp;|<br\s*\/?>)\s*)?<\/p>)+\s*/i, '');
                e.content = e.content.replace(/(?:\s*<p[^>]*>\s*(?:(?:&nbsp;|<br\s*\/?>)\s*)?<\/p>)+\s*$/i, '');
            });            

            // Layout-Regeln des Profils (for_layout_rules_*)
            if (window.TinyLayoutRules) {
                window.TinyLayoutRules.setup(editor, options);
            }

            // Menü, Toolbar und Statusleiste nur bei Fokus oder Hover zeigen; Gestaltung: css/toolbar_autohide.css
            if (options.toolbar_autohide === true) {
                editor.on('PostRender', function () {
                    let container = editor.getContainer();
                    if (container) {
                        container.classList.add('tmce-autohide');
                    }
                });
            }

            // Call original setup if it existed
            if (originalSetup && typeof originalSetup === 'function') {
                originalSetup(editor);
            }
        };

        if (!options.hasOwnProperty('selector')) {
            options['selector'] = editorIds.map(function(editorId) {
                return '#' + editorId;
            }).join(', ');
        }

        tinymce.init(options).then(function(editors) {
            for(let i in editors) {
                $(editors[i].targetElm).addClass('mce-initialized');
                watchEditorWidth(editors[i]);
            }
        });
    });
}

/**
 * Wird ein Editor in einem ausgeblendeten Bereich gestartet (zugeklappter Repeater-Eintrag, Reiter,
 * Bedingungsfeld), misst TinyMCE die Breite 0 und legt alle Werkzeuge ins „…“-Menü. Neu angeordnet wird
 * nur bei Größenänderungen des Fensters, und nicht jeder Browser meldet das Einblenden (Safari).
 * Deshalb bei jeder Breitenänderung des Editors nachhelfen.
 */
function watchEditorWidth(editor) {
    if (typeof ResizeObserver === 'undefined' || !editor || editor.inline) {
        return;
    }
    let container = editor.getContainer();
    if (!container) {
        return;
    }
    let lastWidth = container.offsetWidth;
    let frame = 0;
    let observer = new ResizeObserver(function () {
        let width = container.offsetWidth;
        if (width === lastWidth || 0 === width) {
            return;
        }
        lastWidth = width;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(function () {
            if (!editor.removed) {
                editor.dispatch('ResizeEditor');
            }
        });
    });
    observer.observe(container);
    editor.on('remove', function () {
        observer.disconnect();
    });
}

function tiny_restart(container) {
    // Speichere Content vor dem Restart
    saveTinyEditorContent();
    
    // Don't restart during content restoration to avoid conflicts
    if (tinyRestoringContent) {
        return;
    }
    
    // For inline relations in yform, we need to find the parent wrapper differently
    let $wrapper = container;
    
    // Try to find yform-be-relation-wrapper parent (for inline relations)
    if (container.closest('[data-yform-be-relation-form]').length) {
        $wrapper = container.closest('[data-yform-be-relation-form]');
    }
    // Try to find mblock_wrapper parent (for mblock scenarios)
    else if (container.parents('.mblock_wrapper').length) {
        $wrapper = container.parents('.mblock_wrapper');
    }
    
    // Only restart TinyMCE in the affected wrapper, not globally
    // This prevents restarting unrelated editors
    let $editorsInWrapper = $wrapper.find('.tiny-editor');
    
    // Clean up existing TinyMCE instances in this wrapper
    $editorsInWrapper.each(function() {
        let e_id = $(this).attr('id');
        if (e_id && tinymce.get(e_id)) {
            tinymce.remove('#' + e_id);
        }
        $(this).removeClass('mce-initialized');
    });
    
    // Remove TinyMCE UI elements in this wrapper
    $wrapper.find('.tox.tox-tinymce').remove();
    
    // Re-initialize TinyMCE only in this wrapper
    tiny_init($wrapper);
}

// Validate and fix TinyMCE instances that may have lost DOM references
function validateTinyEditors() {
    if (typeof tinymce === 'undefined' || !tinymce.editors || tinymce.editors.length === 0) {
        return;
    }
    
    try {
        // Check for orphaned editors (target no longer in DOM)
        tinymce.editors.forEach(function(editor) {
            if (!editor || !editor.targetElm || !document.contains(editor.targetElm)) {
                if (editor) {
                    editor.remove();
                }
            }
        });
    } catch (e) {
        // Silent fail
    }
}



function openMyLinkMap(id, param, value)
{
    if (typeof(id) == 'undefined') {
        id = '';
    }

    if (typeof(param) == 'undefined') {
        param = '';
    }

    if (typeof(value) != 'undefined' && value.indexOf('/media') > -1) {
        return newLinkMapWindow('index.php?page=mediapool/media&addon=tiny&opener_input_field=REX_MEDIA_tinymce_medialink');
    } else {
        return newLinkMapWindow('index.php?page=insertlink&opener_input_field=' + id + param);
    }
}
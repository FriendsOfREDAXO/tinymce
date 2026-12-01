/**
 * Layout-Regeln (Profil-Optionen for_layout_rules_*). Alle Regeln sind aus, solange sie im Profil nicht auf true stehen.
 * Sie greifen beim Einfügen und beim Speichern eines tatsächlich bearbeiteten Textes – ein nur geöffneter Text bleibt
 * unverändert.
 */
(function (global) {
    'use strict';

    var PREFIX = 'for_layout_rules_';

    function read(options) {
        var rules = {
            images: options[PREFIX + 'no_images_in_headings'] === true,
            collapse: options[PREFIX + 'collapse_empty_paragraphs'] === true,
            clear: options[PREFIX + 'clear_empty_paragraphs'] === true,
            lines: options[PREFIX + 'convert_lines_to_hr'] === true,
            clearClass: typeof options[PREFIX + 'clear_element_class'] === 'string' ? options[PREFIX + 'clear_element_class'].trim() : 'uk-margin',
            hrClass: typeof options[PREFIX + 'hr_class'] === 'string' ? options[PREFIX + 'hr_class'].trim() : 'uk-divider-icon'
        };
        return rules.images || rules.collapse || rules.clear || rules.lines ? rules : null;
    }

    function text(node) { return node.textContent.replace(/[\s ​﻿]+/g, ''); }

    function isEmpty(node) {
        return node.nodeName === 'P' && !node.id && text(node) === '' && !Array.prototype.some.call(node.querySelectorAll('*'), function (n) { return n.nodeName !== 'BR' && n.nodeName !== 'SPAN' || n.id; });
    }

    /** Inhalt eines Elements an Ort und Stelle ändern; true = es hat sich etwas geändert */
    function apply(root, rules) {
        var doc = root.ownerDocument, changed = false;

        if (rules.images) {
            Array.prototype.forEach.call(root.querySelectorAll('h1,h2,h3,h4,h5,h6'), function (heading) {
                Array.prototype.forEach.call(heading.querySelectorAll('figure,picture,img'), function (media) {
                    if (media.parentNode.closest('figure,picture')) { return; }
                    // einen Link oder ein Element, das nur das Bild enthält, mitnehmen
                    var node = media;
                    while (node.parentNode !== heading && text(node.parentNode) === text(node) && node.parentNode.querySelectorAll('figure,picture,img').length === node.querySelectorAll('figure,picture,img').length + (node === media ? 1 : 0)) { node = node.parentNode; }
                    var target = node;
                    if (media.nodeName !== 'FIGURE') {
                        target = doc.createElement('p');
                        target.appendChild(node);
                    }
                    heading.parentNode.insertBefore(target, heading);
                    changed = true;
                });
                if (changed && text(heading) === '' && !heading.querySelector('img,figure,picture,iframe,video') && !heading.id) { heading.remove(); }
            });
        }

        if (rules.lines) {
            Array.prototype.forEach.call(root.querySelectorAll('p'), function (p) {
                if (!/^-{3,}$/.test(text(p)) || p.querySelector('img,figure,picture')) { return; }
                var hr = doc.createElement('hr');
                if (rules.hrClass) { hr.className = rules.hrClass; }
                p.replaceWith(hr);
                changed = true;
            });
        }

        // Ränder vor dem Zusammenfassen räumen, sonst stünde dort ein Abstandselement
        if (rules.clear) {
            while (root.firstElementChild && isEmpty(root.firstElementChild) && root.children.length > 1) { root.firstElementChild.remove(); changed = true; }
            while (root.lastElementChild && isEmpty(root.lastElementChild) && root.children.length > 1) { root.lastElementChild.remove(); changed = true; }
        }

        if (rules.collapse) {
            Array.prototype.forEach.call(root.querySelectorAll('p'), function (p) {
                if (!root.contains(p) || !isEmpty(p) || (p.previousElementSibling && isEmpty(p.previousElementSibling))) { return; }
                var run = [p], next = p.nextElementSibling;
                while (next && isEmpty(next)) { run.push(next); next = next.nextElementSibling; }
                if (run.length < 2) { return; }
                var div = doc.createElement('div');
                if (rules.clearClass) { div.className = rules.clearClass; }
                p.before(div);
                run.forEach(function (node) { node.remove(); });
                changed = true;
            });
        }
        // TinyMCE füllt ein leeres Abstandselement beim Laden mit &nbsp; – sonst stünde die Leerzeile wieder da
        if (rules.collapse) {
            Array.prototype.forEach.call(root.querySelectorAll('div'), function (div) {
                var spacer = rules.clearClass ? div.className === rules.clearClass : !div.attributes.length;
                if (!spacer || div.id || !div.firstChild || text(div) !== '' || Array.prototype.some.call(div.querySelectorAll('*'), function (n) { return n.nodeName !== 'BR'; })) { return; }
                div.textContent = '';
                changed = true;
            });
        }
        return changed;
    }

    /** HTML-Text; ohne Treffer kommt er Zeichen für Zeichen unverändert zurück */
    function applyToHtml(html, rules) {
        // template: lädt keine Bilder und führt nichts aus
        var template = document.createElement('template');
        template.innerHTML = html;
        var root = document.createElement('div');
        root.appendChild(template.content);
        return apply(root, rules) ? root.innerHTML : html;
    }

    function setup(editor, options) {
        var rules = read(options);
        if (!rules) { return; }
        var touched = false;
        editor.on('Dirty input Undo Redo', function () { touched = true; });
        editor.on('PastePostProcess', function (e) { if (e.node) { apply(e.node, Object.assign({}, rules, { clear: false })); } });
        // nicht SaveContent: dort verwirft TinyMCE geänderten Inhalt
        editor.on('GetContent', function (e) {
            if (e.save && touched && typeof e.content === 'string') { e.content = applyToHtml(e.content, rules); }
        });
    }

    global.TinyLayoutRules = { read: read, apply: apply, applyToHtml: applyToHtml, setup: setup };
})(window);

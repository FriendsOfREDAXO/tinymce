/* Quickfixes von for_a11y. Jeder Fix läuft in einem Undo-Schritt; Links und Formatierungen bleiben erhalten. */

import { Finding, fakeListOf, isBlankParagraph, parseMarker } from './rules';
import { tr } from './i18n';

/** done() nach der Änderung aufrufen – bei Dialogen also erst nach dem Speichern. label: [deutsch, englisch] */
type Fix = { label: [string, string]; run: (element: HTMLElement, editor: any, done: () => void) => void };

/** Quickfix mit Bezeichnung in der Editorsprache */
export type ResolvedFix = { label: string; run: Fix['run'] };

/** Ändern in einem Undo-Schritt */
function change(editor: any, done: () => void, action: () => void): void {
    editor.undoManager.transact(action);
    editor.nodeChanged();
    editor.setDirty(true);
    done();
}

function simple(label: [string, string], action: (element: HTMLElement, editor: any) => void): Fix {
    return { label, run: (element, editor, done) => change(editor, done, () => action(element, editor)) };
}

function unwrap(node: Element): void {
    while (node.firstChild) node.parentNode!.insertBefore(node.firstChild, node);
    node.remove();
}

function rename(editor: any, el: HTMLElement, tag: string): HTMLElement {
    return editor.dom.rename(el, tag) as HTMLElement;
}

/** Aufzählungszeichen am Anfang entfernen, ohne das übrige Markup anzufassen */
function stripMarker(el: HTMLElement): void {
    let rest = (parseMarker(el)?.marker || '').length;
    let trimming = true;
    const walk = (node: Node): void => {
        Array.from(node.childNodes).forEach((child) => {
            if (!trimming) return;
            if (child.nodeType !== 3) { walk(child); return; }
            let text = child.nodeValue || '';
            text = text.replace(/^[\s ]+/, '');
            const cut = Math.min(rest, text.length);
            text = text.slice(cut);
            rest -= cut;
            if (rest === 0) text = text.replace(/^[\s ]+/, '');
            child.nodeValue = text;
            if (rest === 0 && text !== '') trimming = false;
        });
    };
    walk(el);
}

function textDialog(editor: any, title: string, label: string, value: string, save: (value: string) => void, multiline = false): void {
    editor.windowManager.open({
        title,
        body: { type: 'panel', items: [{ type: multiline ? 'textarea' : 'input', name: 'value', label }] },
        initialData: { value },
        buttons: [{ type: 'cancel', text: tr(editor, 'Abbrechen', 'Cancel') }, { type: 'submit', text: tr(editor, 'Übernehmen', 'Apply'), primary: true }],
        onSubmit: (api: any) => {
            const text = String(api.getData().value || '').trim();
            api.close();
            if (text) save(text);
        },
    });
}

const altDialog: Fix = {
    label: ['Alt-Text bearbeiten', 'Edit alt text'],
    run: (img, editor, done) => {
        editor.windowManager.open({
            title: tr(editor, 'Alt-Text', 'Alt text'),
            body: { type: 'panel', items: [
                { type: 'textarea', name: 'alt', label: tr(editor, 'Was ist auf dem Bild zu sehen?', 'What does the image show?') },
                { type: 'checkbox', name: 'deco', label: tr(editor, 'Rein schmückendes Bild (wird nicht vorgelesen)', 'Purely decorative image (not read out)') },
            ] },
            initialData: { alt: img.getAttribute('alt') || '', deco: false },
            buttons: [{ type: 'cancel', text: tr(editor, 'Abbrechen', 'Cancel') }, { type: 'submit', text: tr(editor, 'Übernehmen', 'Apply'), primary: true }],
            onSubmit: (api: any) => {
                const data = api.getData();
                const alt = String(data.alt || '').replace(/\s+/g, ' ').trim();
                api.close();
                if (!alt && !data.deco) return;
                change(editor, done, () => {
                    img.setAttribute('alt', data.deco ? '' : alt);
                    if (data.deco) { img.setAttribute('role', 'presentation'); } else if (/^(presentation|none)$/.test(img.getAttribute('role') || '')) { img.removeAttribute('role'); }
                });
            },
        });
    },
};

const linkDialog: Fix = {
    label: ['Link bearbeiten', 'Edit link'],
    run: (a, editor, done) => {
        editor.selection.select(a);
        editor.focus();
        editor.once('CloseWindow', () => setTimeout(done, 0));
        editor.execCommand('mceLink');
    },
};

const emptyAlt = simple(['Als dekorativ setzen', 'Mark as decorative'], (img) => { img.setAttribute('alt', ''); });

const FIXES: Record<string, Fix> = {
    'img-alt-in-text-link': emptyAlt,
    'img-empty-alt-nondeco': altDialog,
    'img-alt-too-long': altDialog,
    'img-alt-filename': altDialog,
    'img-alt-meaningless': altDialog,
    'img-alt-equals-caption': altDialog,
    'img-alt-redundant': simple(['Anfang entfernen', 'Remove start'], (img) => {
        const alt = (img.getAttribute('alt') || '').replace(/^\s*(bild|foto|grafik|abbildung|image|picture|photo)\s+(von|vom|mit|eines?|einer|der|des|the|of)\s+/i, '');
        if (alt) img.setAttribute('alt', alt.charAt(0).toUpperCase() + alt.slice(1));
    }),
    'link-no-accname': linkDialog,
    'link-generic-text': linkDialog,
    'link-raw-url': linkDialog,
    'link-no-target': linkDialog,
    'link-anchor-missing': linkDialog,
    'link-new-window': simple(['Im selben Fenster öffnen', 'Open in same window'], (a) => {
        a.removeAttribute('target');
        const rel = (a.getAttribute('rel') || '').split(/\s+/).filter((r) => r && r !== 'noopener' && r !== 'noreferrer').join(' ');
        if (rel) { a.setAttribute('rel', rel); } else { a.removeAttribute('rel'); }
    }),
    'link-file-no-format': simple(['Format ergänzen', 'Add format'], (a, editor) => {
        const m = (a.getAttribute('data-mce-href') || a.getAttribute('href') || '').toLowerCase().match(/\.([a-z0-9]{2,4})(?:$|[?#])/);
        if (m) a.appendChild(editor.getDoc().createTextNode(` (${m[1].toUpperCase()})`));
    }),
    'heading-empty': simple(['Überschrift entfernen', 'Remove heading'], (h, editor) => { editor.dom.remove(h); }),
    'heading-skip': {
        label: ['Ebene anpassen', 'Adjust level'],
        run: (h, editor, done) => change(editor, done, () => {
            const all = Array.from(editor.getBody().querySelectorAll('h1,h2,h3,h4,h5,h6')) as HTMLElement[];
            const before = all.slice(0, all.indexOf(h)).filter((x) => (x.textContent || '').trim() && !x.closest('nav.for-toc')).pop();
            if (before) rename(editor, h, 'h' + Math.min(6, Number(before.tagName[1]) + 1));
        }),
    },
    'heading-h1': simple(['In h2 ändern', 'Change to h2'], (h, editor) => { rename(editor, h, 'h2'); }),
    'heading-too-long': simple(['In Absatz umwandeln', 'Convert to paragraph'], (h, editor) => { rename(editor, h, 'p'); }),
    'text-bold-as-heading': simple(['In Überschrift umwandeln', 'Convert to heading'], (p, editor) => {
        const heads = (Array.from(editor.getBody().querySelectorAll('h1,h2,h3,h4,h5,h6')) as HTMLElement[]).filter((h) => !!(h.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING));
        const last = heads.pop();
        Array.from(p.querySelectorAll('strong, b')).forEach(unwrap);
        rename(editor, p, 'h' + (last ? Math.min(6, Number(last.tagName[1]) + 1) : 2));
    }),
    'text-bold-too-long': simple(['Fettung entfernen', 'Remove bold'], (p) => { Array.from(p.querySelectorAll('strong, b')).forEach(unwrap); }),
    'text-low-contrast': simple(['Farben entfernen', 'Remove colours'], (el, editor) => {
        const body = editor.getBody();
        for (let n: HTMLElement | null = el; n && n !== body; n = n.parentElement) {
            if (n.style.color || n.style.backgroundColor || n.style.background) editor.dom.setStyles(n, { color: null, 'background-color': null, background: null });
        }
        if (el.tagName === 'SPAN' && !el.getAttribute('style') && !el.className && !el.id) unwrap(el);
    }),
    'text-justify': simple(['Linksbündig setzen', 'Align left'], (el, editor) => { editor.dom.setStyle(el, 'text-align', null); el.removeAttribute('align'); }),
    'text-underline': simple(['Unterstreichung entfernen', 'Remove underline'], (el, editor) => {
        if (el.tagName === 'U') { unwrap(el); return; }
        editor.dom.setStyles(el, { 'text-decoration': null, 'text-decoration-line': null });
        if (el.tagName === 'SPAN' && !el.getAttribute('style') && !el.className && !el.id) unwrap(el);
    }),
    'text-small': simple(['Schriftgröße entfernen', 'Remove font size'], (el, editor) => { editor.dom.setStyle(el, 'font-size', null); }),
    'text-too-many-spaces': simple(['Leerzeichen bereinigen', 'Clean up spaces'], (el) => {
        let space = false;
        const walk = (node: Node): void => {
            if (node.nodeType === 3) {
                // auch über Element-Grenzen hinweg nur ein Leerzeichen; einzelne geschützte bleiben
                let text = (node.nodeValue || '').replace(/[  ]{2,}/g, ' ');
                if (space) text = text.replace(/^[  ]+/, '');
                node.nodeValue = text;
                if (text) space = /[  ]$/.test(text);
            } else if (node.nodeName === 'BR') { space = false; } else { node.childNodes.forEach(walk); }
        };
        walk(el);
    }),
    'text-br-paragraph': simple(['In Absätze aufteilen', 'Split into paragraphs'], (p, editor) => {
        const brs = Array.from(p.childNodes);
        const groups: Node[][] = [[]];
        for (let i = 0; i < brs.length; i++) {
            let j = i, count = 0;
            while (j < brs.length && (brs[j].nodeName === 'BR' || (brs[j].nodeType === 3 && !(brs[j].nodeValue || '').trim() && count > 0))) { if (brs[j].nodeName === 'BR') count++; j++; }
            if (count >= 2) { groups.push([]); i = j - 1; } else { groups[groups.length - 1].push(brs[i]); }
        }
        const parts = groups.filter((g) => g.some((n) => (n.textContent || '').trim() || (n.nodeType === 1 && n.nodeName !== 'BR')));
        if (parts.length < 2) return;
        parts.forEach((g, i) => {
            const part = p.cloneNode(false) as HTMLElement;
            if (i) part.removeAttribute('id');
            g.forEach((n) => part.appendChild(n));
            p.parentNode!.insertBefore(part, p);
        });
        editor.dom.remove(p);
    }),
    'blank-paragraphs': simple(['Leere Absätze entfernen', 'Remove empty paragraphs'], (p, editor) => {
        let el: Element | null = p;
        while (isBlankParagraph(el)) {
            const next: Element | null = el!.nextElementSibling;
            if (editor.getBody().children.length > 1) editor.dom.remove(el);
            el = next;
        }
    }),
    'list-fake': simple(['In Liste umwandeln', 'Convert to list'], (p, editor) => {
        const nodes = fakeListOf(p);
        if (!nodes.length) return;
        const first = parseMarker(nodes[0])!;
        const list = editor.dom.create(first.type) as HTMLElement;
        if (first.style === 'letter') list.style.listStyleType = 'lower-alpha';
        if (first.type === 'ol' && first.order > 1) list.setAttribute('start', String(first.order));
        nodes[0].parentNode!.insertBefore(list, nodes[0]);
        nodes.forEach((node) => {
            stripMarker(node);
            const li = editor.dom.create('li') as HTMLElement;
            while (node.firstChild) li.appendChild(node.firstChild);
            list.appendChild(li);
            editor.dom.remove(node);
        });
    }),
    'list-single-item': simple(['In Absatz umwandeln', 'Convert to paragraph'], (list, editor) => {
        const li = list.querySelector('li');
        if (!li) return;
        if (li.querySelector('p, div, table, blockquote, figure')) {
            while (li.firstChild) list.parentNode!.insertBefore(li.firstChild, list);
        } else {
            const p = editor.dom.create('p') as HTMLElement;
            while (li.firstChild) p.appendChild(li.firstChild);
            list.parentNode!.insertBefore(p, list);
        }
        editor.dom.remove(list);
    }),
    'table-no-th': simple(['Erste Zeile als Kopfzeile', 'Use first row as header'], (table, editor) => {
        const row = table.querySelector('tr');
        if (!row) return;
        Array.from(row.children).forEach((cell) => { rename(editor, cell as HTMLElement, 'th').setAttribute('scope', 'col'); });
        if (!table.querySelector('thead')) {
            const body = row.parentElement!;
            const head = editor.dom.create('thead') as HTMLElement;
            body.parentNode!.insertBefore(head, body.tagName === 'TABLE' ? row : body);
            head.appendChild(row);
            if (body.tagName === 'TBODY' && !body.children.length) body.remove();
        }
    }),
    'table-no-caption': {
        label: ['Beschriftung ergänzen', 'Add caption'],
        run: (table, editor, done) => textDialog(editor, tr(editor, 'Tabelle', 'Table'), tr(editor, 'Worum geht es in der Tabelle?', 'What is the table about?'), table.querySelector('caption')?.textContent?.trim() || '', (text) => change(editor, done, () => {
            let caption = table.querySelector('caption');
            if (!caption) { caption = editor.dom.create('caption') as HTMLTableCaptionElement; table.insertBefore(caption, table.firstChild); }
            caption.textContent = text;
        })),
    },
    'table-th-no-scope': simple(['scope setzen', 'Set scope'], (table) => {
        const rows = (Array.from(table.querySelectorAll('tr')) as HTMLElement[]).filter((r) => r.closest('table') === table);
        rows.forEach((row, i) => Array.from(row.children).forEach((cell) => {
            if (cell.tagName === 'TH' && !cell.getAttribute('scope') && (cell.textContent || '').trim()) cell.setAttribute('scope', i === 0 ? 'col' : 'row');
        }));
    }),
    'iframe-no-title': {
        label: ['Titel ergänzen', 'Add title'],
        run: (el, editor, done) => textDialog(editor, tr(editor, 'Eingebetteter Inhalt', 'Embedded content'), tr(editor, 'Titel', 'Title'), '', (text) => change(editor, done, () => {
            // Vorschau des Medien-Plugins: Attribut am Platzhalter, sonst ginge es beim Speichern verloren
            if (el.tagName === 'IFRAME') { el.setAttribute('title', text); return; }
            el.setAttribute('data-mce-p-title', text);
            el.querySelector('iframe')?.setAttribute('title', text);
        })),
    },
    'abbr-no-title': {
        label: ['Erklärung ergänzen', 'Add explanation'],
        run: (abbr, editor, done) => textDialog(editor, tr(editor, 'Abkürzung', 'Abbreviation'), tr(editor, `Wofür steht „${(abbr.textContent || '').trim()}“?`, `What does “${(abbr.textContent || '').trim()}” stand for?`), '', (text) => change(editor, done, () => { abbr.setAttribute('title', text); })),
    },
    'duplicate-id': simple(['ID entfernen', 'Remove ID'], (el) => { el.removeAttribute('id'); }),
};

export function fixFor(finding: Finding, editor: any): ResolvedFix | null {
    const fix = finding.id === 'img-missing-alt' ? (finding.severity === 'warn' ? emptyAlt : altDialog) : FIXES[finding.id];
    return fix ? { label: tr(editor, fix.label[0], fix.label[1]), run: fix.run } : null;
}

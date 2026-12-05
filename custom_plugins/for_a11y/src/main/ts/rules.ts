/* Prüfregeln von for_a11y: runAudit() liest den Inhalt, verändert ihn nicht. */

import { tr } from './i18n';

export type Severity = 'error' | 'warn' | 'info';

export interface Finding {
    id: string;         // Regel-Id (z.B. img-missing-alt)
    severity: Severity;
    title: string;      // Kurze Überschrift
    message: string;    // Beschreibung / Tipp
    element: HTMLElement;
    preview: string;    // kurzer HTML/Text-Auszug
}

export interface RuleInfo { id: string; severity: Severity; label: string; }

/** Alle Regeln; per Option `a11y_rules: { 'id': false }` einzeln abschaltbar. Bezeichnung: [deutsch, englisch] */
const RULE_DEFS: { id: string; severity: Severity; label: [string, string] }[] = [
    { id: 'img-missing-alt', severity: 'error', label: ['Bild ohne alt-Attribut', 'Image without alt attribute'] },
    { id: 'img-alt-in-text-link', severity: 'warn', label: ['Bild im Textlink mit doppeltem alt-Text', 'Image in text link with duplicate alt text'] },
    { id: 'img-empty-alt-nondeco', severity: 'warn', label: ['Leerer alt-Text', 'Empty alt text'] },
    { id: 'img-alt-too-long', severity: 'warn', label: ['alt-Text zu lang', 'Alt text too long'] },
    { id: 'img-alt-filename', severity: 'warn', label: ['alt-Text ist ein Dateiname', 'Alt text is a file name'] },
    { id: 'img-alt-meaningless', severity: 'warn', label: ['alt-Text ohne Aussage („Bild“, „Foto“ …)', 'Meaningless alt text (“image”, “photo” …)'] },
    { id: 'img-alt-equals-caption', severity: 'info', label: ['alt-Text gleich Bildunterschrift', 'Alt text same as caption'] },
    { id: 'img-alt-redundant', severity: 'info', label: ['alt-Text beginnt mit „Bild von …“', 'Alt text starts with “Image of …”'] },
    { id: 'link-no-accname', severity: 'error', label: ['Link ohne Beschriftung', 'Link without label'] },
    { id: 'link-no-target', severity: 'error', label: ['Link ohne Ziel', 'Link without target'] },
    { id: 'link-anchor-missing', severity: 'info', label: ['Sprungziel fehlt im Text', 'Anchor target missing in text'] },
    { id: 'link-generic-text', severity: 'warn', label: ['Nichtssagender Linktext („hier“, „mehr“ …)', 'Non-descriptive link text (“here”, “more” …)'] },
    { id: 'link-raw-url', severity: 'warn', label: ['Webadresse als Linktext', 'Web address as link text'] },
    { id: 'link-new-window', severity: 'info', label: ['Neues Fenster ohne Hinweis', 'New window without notice'] },
    { id: 'link-duplicate-text', severity: 'info', label: ['Gleicher Linktext, anderes Ziel', 'Same link text, different target'] },
    { id: 'link-file-no-format', severity: 'info', label: ['Download ohne Format-Hinweis', 'Download without format notice'] },
    { id: 'heading-empty', severity: 'warn', label: ['Leere Überschrift', 'Empty heading'] },
    { id: 'heading-skip', severity: 'warn', label: ['Überschriften-Ebene übersprungen', 'Heading level skipped'] },
    { id: 'heading-h1', severity: 'info', label: ['h1 im Text', 'h1 in text'] },
    { id: 'heading-allcaps', severity: 'warn', label: ['Überschrift in Großbuchstaben', 'Heading in capital letters'] },
    { id: 'heading-too-long', severity: 'info', label: ['Sehr lange Überschrift', 'Very long heading'] },
    { id: 'text-bold-as-heading', severity: 'warn', label: ['Fetter Absatz statt Überschrift', 'Bold paragraph instead of heading'] },
    { id: 'text-bold-too-long', severity: 'warn', label: ['Langer Absatz komplett fett', 'Long paragraph entirely in bold'] },
    { id: 'text-low-contrast', severity: 'warn', label: ['Zu wenig Farbkontrast', 'Insufficient colour contrast'] },
    { id: 'text-allcaps', severity: 'info', label: ['Langer Text in Großbuchstaben', 'Long text in capital letters'] },
    { id: 'text-underline', severity: 'info', label: ['Unterstrichener Text ohne Link', 'Underlined text without link'] },
    { id: 'text-justify', severity: 'info', label: ['Blocksatz', 'Justified text'] },
    { id: 'text-small', severity: 'info', label: ['Sehr kleine Schrift', 'Very small font'] },
    { id: 'text-too-many-spaces', severity: 'info', label: ['Mehrfache Leerzeichen', 'Multiple spaces'] },
    { id: 'text-br-paragraph', severity: 'info', label: ['Absatz aus Zeilenumbrüchen', 'Paragraph made of line breaks'] },
    { id: 'blank-paragraphs', severity: 'info', label: ['Mehrere leere Absätze', 'Several empty paragraphs'] },
    { id: 'list-fake', severity: 'info', label: ['Getippte statt echter Liste', 'Typed instead of real list'] },
    { id: 'list-single-item', severity: 'info', label: ['Liste mit nur einem Eintrag', 'List with only one item'] },
    { id: 'table-no-th', severity: 'warn', label: ['Tabelle ohne Kopfzellen', 'Table without header cells'] },
    { id: 'table-th-empty', severity: 'info', label: ['Leere Kopfzelle', 'Empty header cell'] },
    { id: 'table-no-caption', severity: 'info', label: ['Tabelle ohne Beschriftung', 'Table without caption'] },
    { id: 'table-th-no-scope', severity: 'info', label: ['Kopfzelle ohne scope', 'Header cell without scope'] },
    { id: 'iframe-no-title', severity: 'error', label: ['Eingebetteter Inhalt ohne Titel', 'Embedded content without title'] },
    { id: 'media-no-captions', severity: 'info', label: ['Video ohne Untertitel', 'Video without captions'] },
    { id: 'media-autoplay', severity: 'warn', label: ['Video oder Audio startet von selbst', 'Video or audio starts automatically'] },
    { id: 'media-no-controls', severity: 'warn', label: ['Video oder Audio ohne Bedienelemente', 'Video or audio without controls'] },
    { id: 'abbr-no-title', severity: 'info', label: ['Abkürzung ohne Erklärung', 'Abbreviation without explanation'] },
    { id: 'duplicate-id', severity: 'warn', label: ['Doppelte Anker-ID', 'Duplicate anchor ID'] },
];

/** Alle Regeln mit Bezeichnung in der Editorsprache */
export function rulesFor(editor: any): RuleInfo[] {
    return RULE_DEFS.map((r) => ({ id: r.id, severity: r.severity, label: tr(editor, r.label[0], r.label[1]) }));
}

export const SEVERITY_ORDER: Record<Severity, number> = { error: 0, warn: 1, info: 2 };

const DEFAULT_GENERIC_LINK_TEXTS = [
    'hier', 'klick hier', 'klicken', 'klicke hier', 'klicken sie hier', 'bitte hier klicken', 'hier klicken',
    'mehr', 'mehr erfahren', 'mehr lesen', 'mehr dazu', 'mehr informationen', 'weitere informationen',
    'weiter', 'weiterlesen', 'weiter lesen', 'zum artikel', 'ansehen', 'anzeigen', 'öffnen', 'download', 'herunterladen',
    'link', 'dieser link', 'mehr infos', 'infos', 'website', 'webseite', 'homepage',
    'read more', 'click here', 'more', 'here', 'learn more', 'details', 'this link',
    'läs mer', 'här', 'klicka här'
];

// Von anderen Plugins erzeugt und verwaltet: dort lässt sich im Text nichts beheben
const GENERATED = 'nav.for-toc, .for-footnote-back, .for-footnote-ref, figure.for-oembed, figure.for-video, [data-for-oembed-url], [data-for-video-src], .for-htmlembed, .mce-preview-object, .mce-offscreen-selection, [data-mce-bogus="all"]';

const MEANINGLESS_ALT = /^(bild|foto|grafik|abbildung|image|picture|photo|img|alt|alt-?text|unbenannt|ohne titel|untitled|platzhalter|placeholder|test|[-–—._*\s]+)\d*$/i;
const FILE_LINK = /\.(pdf|docx?|xlsx?|pptx?|odt|ods|odp|zip|rar|7z|epub|csv)(?:$|[?#])/;

function option(editor: any, name: string): any {
    try { return editor.options.isRegistered(name) ? editor.options.get(name) : editor.getParam(name); } catch (_e) { return undefined; }
}

function getRules(editor: any): Record<string, boolean> {
    const rules: Record<string, boolean> = {};
    RULE_DEFS.forEach((r) => { rules[r.id] = true; });
    const raw = option(editor, 'a11y_rules');
    return raw && typeof raw === 'object' ? { ...rules, ...raw } : rules;
}

function getGenericLinkTexts(editor: any): string[] {
    const raw = option(editor, 'a11y_generic_link_texts');
    return Array.isArray(raw) && raw.length ? raw.map((s) => normalizeLinkText(String(s))).filter(Boolean) : DEFAULT_GENERIC_LINK_TEXTS;
}

function squash(s: string | null | undefined): string {
    return String(s || '').replace(/[\s ​﻿]+/g, ' ').trim();
}

/** Kleinschreibung ohne Pfeile und Satzzeichen am Rand: „» Mehr …“ → „mehr“ */
function normalizeLinkText(s: string): string {
    return squash(s).toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
}

function truncate(s: string, n = 80): string {
    const trimmed = squash(s);
    return trimmed.length > n ? trimmed.slice(0, n - 1) + '…' : trimmed;
}

function shortHtml(el: HTMLElement, empty: string): string {
    const tag = el.tagName.toLowerCase();
    const txt = truncate(el.textContent || '', 60);
    if (tag === 'img') {
        const alt = el.getAttribute('alt');
        return `<img src="${truncate(el.getAttribute('src') || '', 40)}"${alt === null ? '' : ` alt="${truncate(alt, 20)}"`}>`;
    }
    if (tag === 'a') return `<a href="${truncate(el.getAttribute('href') || '', 40)}">${txt || empty}</a>`;
    if (tag === 'iframe' || tag === 'video' || tag === 'audio') return `<${tag} src="${truncate(el.getAttribute('src') || '', 40)}">`;
    return `<${tag}>${txt || empty}</${tag}>`;
}

/** Beschriftung, die ein Screenreader vorliest (vereinfacht nach accname) */
export function accessibleName(el: Element): string {
    const ids = squash(el.getAttribute('aria-labelledby'));
    if (ids) {
        const text = ids.split(' ').map((id) => squash(el.ownerDocument.getElementById(id)?.textContent)).filter(Boolean).join(' ');
        if (text) return text;
    }
    const label = squash(el.getAttribute('aria-label'));
    if (label) return label;
    const parts: string[] = [];
    const walk = (node: Node): void => {
        if (node.nodeType === 3) { parts.push(node.nodeValue || ''); return; }
        if (node.nodeType !== 1) return;
        const e = node as Element;
        if (e.getAttribute('aria-hidden') === 'true') return;
        if (e.tagName.toLowerCase() === 'img') { parts.push(' ' + (e.getAttribute('alt') || '') + ' '); return; }
        const own = squash(e.getAttribute('aria-label'));
        if (own) { parts.push(' ' + own + ' '); return; }
        e.childNodes.forEach(walk);
    };
    el.childNodes.forEach(walk);
    return squash(parts.join('')) || squash(el.getAttribute('title'));
}

function isGenerated(el: Element): boolean {
    return !!el.closest(GENERATED);
}

function isInTextLink(img: HTMLElement): boolean {
    const link = img.closest('a[href]');
    return !!link && squash(link.textContent) !== '';
}

/** Leerer Absatz: weder Text noch Bild, Medien oder Sprungziel */
export function isBlankParagraph(el: Element | null): boolean {
    return !!el && el.tagName === 'P' && squash(el.textContent) === ''
        && !el.querySelector('img, picture, video, audio, iframe, object, embed, svg, input, hr, table, a[id], a[name], [contenteditable="false"]');
}

/** true, wenn der ganze Text des Absatzes fett ist */
export function isAllBold(p: Element): boolean {
    if (!p.querySelector('strong, b')) return false;
    const walk = (node: Node): boolean => {
        if (node.nodeType === 3) return squash(node.nodeValue) === '';
        if (node.nodeType !== 1) return true;
        const tag = (node as Element).tagName.toLowerCase();
        if (tag === 'strong' || tag === 'b') return true;
        if (tag === 'img' || tag === 'iframe' || tag === 'video') return false;
        return Array.from(node.childNodes).every(walk);
    };
    return Array.from(p.childNodes).every(walk);
}

export interface ListMarker { type: 'ul' | 'ol'; style: 'bullet' | 'number' | 'letter'; marker: string; order: number; }

export function parseMarker(el: Element | null): ListMarker | null {
    if (!el || el.tagName !== 'P') return null;
    const match = squash(el.textContent).match(/^([-–*•·●○▪►▶]|(\d{1,2})[.)]|([a-z])\))\s+\S/i);
    if (!match) return null;
    if (match[2]) return { type: 'ol', style: 'number', marker: match[1], order: parseInt(match[2], 10) };
    if (match[3]) return { type: 'ol', style: 'letter', marker: match[1], order: match[3].toLowerCase().charCodeAt(0) - 96 };
    return { type: 'ul', style: 'bullet', marker: match[1], order: 0 };
}

/**
 * Zusammenhängende getippte Liste um einen Absatz. Nummern müssen fortlaufen – ein einzelner Absatz „3. März …“
 * ist ein Datum und keine Liste.
 */
export function fakeListOf(p: Element): HTMLElement[] {
    const own = parseMarker(p);
    if (!own) return [];
    const fits = (a: Element | null, b: Element | null): boolean => {
        const x = parseMarker(a), y = parseMarker(b);
        return !!x && !!y && x.style === y.style && (x.style === 'bullet' ? x.marker === y.marker : y.order === x.order + 1);
    };
    const run = [p as HTMLElement];
    while (fits(run[0].previousElementSibling, run[0])) run.unshift(run[0].previousElementSibling as HTMLElement);
    while (fits(run[run.length - 1], run[run.length - 1].nextElementSibling)) run.push(run[run.length - 1].nextElementSibling as HTMLElement);
    // ein einzelner Gedankenstrich kann auch ein Zitat oder Einschub sein
    return run.length >= 2 ? run : [];
}

/* ---------------- Farben ---------------- */

type Rgb = [number, number, number];

function parseColor(value: string): Rgb | null {
    const m = value.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+%?))?\s*\)$/);
    if (!m) return null;
    const alpha = m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    // Halbtransparentes lässt sich ohne echten Hintergrund nicht beurteilen
    return alpha < 1 ? null : [Number(m[1]), Number(m[2]), Number(m[3])];
}

/** Beliebige CSS-Farbe über den Browser auflösen */
function resolveColor(doc: Document, value: string): Rgb | null {
    if (!value) return null;
    const probe = doc.createElement('span');
    probe.style.color = value;
    if (!probe.style.color) return null;
    probe.setAttribute('data-mce-bogus', 'all');
    doc.documentElement.appendChild(probe);
    const result = parseColor(doc.defaultView ? doc.defaultView.getComputedStyle(probe).color : '');
    probe.remove();
    return result;
}

function luminance(rgb: Rgb): number {
    const [r, g, b] = rgb.map((c) => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: Rgb, b: Rgb): number {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function inlineStyle(el: Element, body: Element, prop: 'color' | 'backgroundColor'): string {
    for (let n: Element | null = el; n && n !== body; n = n.parentElement) {
        const style = (n as HTMLElement).style;
        if (!style) continue;
        const value = style[prop] || (prop === 'backgroundColor' ? style.background : '');
        if (value && !/^(inherit|initial|unset|transparent|currentcolor)$/i.test(value) && !/url\(|gradient/i.test(value)) return value;
    }
    return '';
}

/* ---------------- Analyse ---------------- */

export function runAudit(body: HTMLElement, editor: any): Finding[] {
    const rules = getRules(editor);
    const genericTexts = getGenericLinkTexts(editor);
    const severities = new Map(RULE_DEFS.map((r) => [r.id, r.severity] as [string, Severity]));
    const findings: Finding[] = [];
    const comma = (n: string): string => tr(editor, n.replace('.', ','), n);
    const add = (id: string, element: Element, title: string, message: string, severity?: Severity): void => {
        if (!rules[id]) return;
        findings.push({ id, severity: severity || severities.get(id) || 'info', title, message, element: element as HTMLElement, preview: shortHtml(element as HTMLElement, tr(editor, '(leer)', '(empty)')) });
    };
    const all = (selector: string): HTMLElement[] => (Array.from(body.querySelectorAll(selector)) as HTMLElement[]).filter((el) => !isGenerated(el));

    /* --- Bilder --- */
    all('img').forEach((img) => {
        if (img.hasAttribute('data-mce-object') || img.hasAttribute('data-mce-placeholder')) return;
        if (img.closest('[aria-hidden="true"]')) return;
        const rawAlt = img.getAttribute('alt');
        const alt = squash(rawAlt);
        const role = squash(img.getAttribute('role')).toLowerCase();
        const decorative = role === 'presentation' || role === 'none';
        const inTextLink = isInTextLink(img);
        const named = squash(img.getAttribute('aria-label')) !== '' || img.hasAttribute('aria-labelledby');

        if (rawAlt === null) {
            if (decorative || named) return;
            if (inTextLink) {
                add('img-missing-alt', img, tr(editor, 'Bild in Textlink ohne alt-Attribut', 'Image in text link without alt attribute'), tr(editor, 'Das Bild steht in einem Link mit sichtbarem Text. Setze es als dekorativ (alt=""), damit Screenreader den Linktext nicht doppelt ausgeben.', 'The image is inside a link with visible text. Mark it as decorative (alt="") so that screen readers do not announce the link text twice.'), 'warn');
            } else {
                add('img-missing-alt', img, tr(editor, 'Bild ohne alt-Attribut', 'Image without alt attribute'), tr(editor, 'Beschreibe kurz, was auf dem Bild zu sehen ist. Rein schmückende Bilder bekommen ein leeres alt.', 'Briefly describe what the image shows. Purely decorative images get an empty alt.'));
            }
            return;
        }
        if (alt === '') {
            // der Link ohne Beschriftung wird unten als Fehler gemeldet
            const link = img.closest('a[href]');
            if (!inTextLink && !decorative && !named && !(link && !accessibleName(link))) {
                add('img-empty-alt-nondeco', img, tr(editor, 'Leerer alt-Text', 'Empty alt text'), tr(editor, 'Ein leeres alt ist nur für rein schmückende Bilder gedacht. Trägt das Bild eine Information, ergänze eine Beschreibung. Ist es wirklich schmückend, kannst du es als dekorativ kennzeichnen.', 'An empty alt is only meant for purely decorative images. If the image conveys information, add a description. If it really is decorative, you can mark it as such.'));
            }
            return;
        }
        if (inTextLink) {
            add('img-alt-in-text-link', img, tr(editor, 'Bild in Textlink mit alt-Text', 'Image in text link with alt text'), tr(editor, 'Der Link hat bereits sichtbaren Text. Ein leeres alt ist hier meist besser, sonst wird beides vorgelesen.', 'The link already has visible text. An empty alt is usually better here, otherwise both are read out.'));
            return;
        }
        if (alt.length > 150) {
            add('img-alt-too-long', img, tr(editor, `alt-Text zu lang (${alt.length} Zeichen)`, `Alt text too long (${alt.length} characters)`), tr(editor, 'Halte alt-Texte knapp (Faustregel: unter 150 Zeichen). Lange Beschreibungen gehören in den Text oder die Bildunterschrift.', 'Keep alt texts short (rule of thumb: under 150 characters). Long descriptions belong in the text or the caption.'));
        }
        if (/^(img[_-]?\d+|dscn?[_-]?\d+|p\d{6,}|pxl[_-]?\d+|screenshot[\s_-].*|bildschirmfoto[\s_-].*|[^\s]+\.(jpe?g|png|gif|webp|svg|avif|heic|tiff?))$/i.test(alt)) {
            add('img-alt-filename', img, tr(editor, 'alt-Text ist ein Dateiname', 'Alt text is a file name'), tr(editor, `„${truncate(alt, 50)}“ sagt nichts über das Bild aus. Beschreibe, was zu sehen ist.`, `“${truncate(alt, 50)}” says nothing about the image. Describe what it shows.`));
        } else if (MEANINGLESS_ALT.test(alt)) {
            add('img-alt-meaningless', img, tr(editor, 'alt-Text ohne Aussage', 'Meaningless alt text'), tr(editor, `„${truncate(alt, 50)}“ beschreibt das Bild nicht. Beschreibe, was zu sehen ist.`, `“${truncate(alt, 50)}” does not describe the image. Describe what it shows.`));
        } else if (/^(bild|foto|grafik|abbildung|image|picture|photo)\s+(von|vom|mit|eines?|einer|der|des|the|of)\b/i.test(alt)) {
            add('img-alt-redundant', img, tr(editor, 'Überflüssiger Anfang im alt-Text', 'Redundant start of alt text'), tr(editor, 'Screenreader kündigen Bilder bereits als „Grafik“ an. „Bild von …“ kann entfallen.', 'Screen readers already announce images as “graphic”. “Image of …” can be omitted.'));
        }
        const caption = img.closest('figure')?.querySelector('figcaption');
        if (caption && squash(caption.textContent).toLowerCase() === alt.toLowerCase()) {
            add('img-alt-equals-caption', img, tr(editor, 'alt-Text gleich Bildunterschrift', 'Alt text same as caption'), tr(editor, 'Beides wird vorgelesen. Beschreibe im alt-Text, was zu sehen ist, und lass die Einordnung in der Bildunterschrift.', 'Both are read out. Describe what the image shows in the alt text and leave the context to the caption.'));
        }
    });

    /* --- Links --- */
    const links = all('a[href]');
    const byText = new Map<string, { hrefs: Set<string>; first: HTMLElement }>();
    links.forEach((a) => {
        const name = accessibleName(a);
        const text = squash(a.textContent);
        const href = squash(a.getAttribute('data-mce-href') || a.getAttribute('href'));

        if (!name) {
            add('link-no-accname', a, tr(editor, 'Link ohne Beschriftung', 'Link without label'), tr(editor, 'Der Link hat weder Text noch ein beschriebenes Bild. Screenreader können das Ziel nicht benennen.', 'The link has neither text nor a described image. Screen readers cannot name the target.'));
            return;
        }
        if (href === '' || href === '#' || /^javascript:/i.test(href)) {
            add('link-no-target', a, tr(editor, 'Link ohne Ziel', 'Link without target'), tr(editor, 'Der Link führt nirgendwohin. Trage ein Ziel ein oder entferne den Link.', 'The link leads nowhere. Enter a target or remove the link.'));
        } else if (/^#./.test(href)) {
            let id = href.slice(1);
            try { id = decodeURIComponent(id); } catch (_e) { /* unverändert */ }
            const found = Array.from(body.querySelectorAll('[id], [name]')).some((n) => n.id === id || n.getAttribute('name') === id);
            if (!found) add('link-anchor-missing', a, tr(editor, `Sprungziel „${truncate(href, 30)}“ fehlt`, `Anchor target “${truncate(href, 30)}” missing`), tr(editor, 'Im Text gibt es dieses Sprungziel nicht. Es kann auf der Seite außerhalb des Textes liegen – bitte prüfen.', 'This anchor target does not exist in the text. It may be on the page outside the text – please check.'));
        }
        if (genericTexts.indexOf(normalizeLinkText(name)) !== -1) {
            add('link-generic-text', a, tr(editor, `Nichtssagender Linktext: „${truncate(name, 30)}“`, `Non-descriptive link text: “${truncate(name, 30)}”`), tr(editor, 'Linktexte sollten das Ziel nennen. Screenreader listen Links ohne den umgebenden Text auf.', 'Link texts should name the target. Screen readers list links without the surrounding text.'));
        }
        if (squash(a.getAttribute('target')).toLowerCase() === '_blank' && option(editor, 'a11y_new_window_warning') !== false) {
            const described = squash(a.getAttribute('aria-describedby')).split(' ').map((id) => (id && body.ownerDocument.getElementById(id)?.textContent) || '').join(' ');
            const hint = /neue[mnrs]?\s*(browser-?)?(fenster|tab)|new\s*(window|tab)|öffnet in|opens in|nytt\s*(fönster|flik)/i;
            if (!hint.test([name, text, a.getAttribute('title'), described].join(' '))) {
                add('link-new-window', a, tr(editor, 'Link öffnet ein neues Fenster', 'Link opens a new window'), tr(editor, 'Kündige das an, etwa mit „(öffnet in neuem Fenster)“ im Linktext oder title – oder lass den Link im selben Fenster öffnen.', 'Announce this, e.g. with “(opens in a new window)” in the link text or title – or let the link open in the same window.'));
            }
        }
        if (/^(https?:\/\/|www\.)\S+$/i.test(text) || /^[\w-]+(\.[\w-]+)*\.[a-z]{2,}\/\S+$/i.test(text)) {
            add('link-raw-url', a, tr(editor, 'Webadresse als Linktext', 'Web address as link text'), tr(editor, 'Screenreader lesen Adressen Zeichen für Zeichen vor. Beschreibe stattdessen kurz das Ziel.', 'Screen readers read addresses character by character. Briefly describe the target instead.'));
        }
        const file = href.toLowerCase().match(FILE_LINK);
        if (file) {
            const short = file[1].replace(/x$/, '');
            const haystack = (name + ' ' + (a.getAttribute('title') || '')).toLowerCase();
            if (haystack.indexOf(short) === -1) {
                add('link-file-no-format', a, tr(editor, `Download ohne Format-Hinweis (${file[1].toUpperCase()})`, `Download without format notice (${file[1].toUpperCase()})`), tr(editor, `Ergänze das Format im Linktext, etwa „Jahresbericht (${file[1].toUpperCase()})“.`, `Add the format to the link text, e.g. “Annual report (${file[1].toUpperCase()})”.`));
            }
        }
        const key = normalizeLinkText(name);
        if (key && href && genericTexts.indexOf(key) === -1) {
            const entry = byText.get(key) || { hrefs: new Set<string>(), first: a };
            entry.hrefs.add(href);
            byText.set(key, entry);
        }
    });
    byText.forEach((entry, key) => {
        if (entry.hrefs.size > 1) {
            add('link-duplicate-text', entry.first, tr(editor, `Gleicher Linktext, ${entry.hrefs.size} verschiedene Ziele`, `Same link text, ${entry.hrefs.size} different targets`), tr(editor, `„${truncate(key, 40)}“ führt an verschiedene Stellen. Mach die Linktexte unterscheidbar.`, `“${truncate(key, 40)}” leads to different places. Make the link texts distinguishable.`));
        }
    });

    /* --- Überschriften --- */
    let prevLevel = 0;
    all('h1, h2, h3, h4, h5, h6').forEach((h) => {
        const level = Number(h.tagName[1]);
        const text = squash(h.textContent);
        if (!accessibleName(h)) {
            add('heading-empty', h, tr(editor, `Leere Überschrift (h${level})`, `Empty heading (h${level})`), tr(editor, 'Leere Überschriften tauchen in der Gliederung ohne Namen auf. Entferne sie oder ergänze Text.', 'Empty headings appear in the outline without a name. Remove them or add text.'));
            return;
        }
        if (prevLevel > 0 && level > prevLevel + 1) {
            add('heading-skip', h, tr(editor, `Ebene übersprungen: h${prevLevel} → h${level}`, `Level skipped: h${prevLevel} → h${level}`), tr(editor, `Nach h${prevLevel} sollte höchstens h${prevLevel + 1} folgen. Wähle Überschriften nach der Gliederung, nicht nach der Größe.`, `After h${prevLevel}, at most h${prevLevel + 1} should follow. Choose headings by structure, not by size.`));
        }
        if (level === 1) {
            add('heading-h1', h, tr(editor, 'h1 im Text', 'h1 in text'), tr(editor, 'Die h1 ist meist der Seitentitel und kommt aus der Vorlage. Im Text beginnt die Gliederung in der Regel mit h2.', 'The h1 is usually the page title and comes from the template. In the text, the outline usually starts with h2.'));
        }
        const letters = text.replace(/[^\p{L}]/gu, '');
        if (letters.length >= 6 && letters === letters.toUpperCase() && letters !== letters.toLowerCase()) {
            add('heading-allcaps', h, tr(editor, `Überschrift (h${level}) in Großbuchstaben`, `Heading (h${level}) in capital letters`), tr(editor, 'Großbuchstaben sind schwerer lesbar und werden teils buchstabiert. Schreibe normal; für die Optik ist das Design zuständig.', 'Capital letters are harder to read and are sometimes spelled out. Write normally; the design takes care of the look.'));
        }
        if (text.length > 120) {
            add('heading-too-long', h, tr(editor, `Sehr lange Überschrift (${text.length} Zeichen)`, `Very long heading (${text.length} characters)`), tr(editor, 'Überschriften dienen der Orientierung. Kürze sie oder mache einen Absatz daraus.', 'Headings are for orientation. Shorten it or turn it into a paragraph.'));
        }
        prevLevel = level;
    });

    /* --- Absätze --- */
    const paragraphs = all('p');
    const handledLists = new Set<Element>();
    paragraphs.forEach((p) => {
        if (isBlankParagraph(p)) {
            // nur der erste einer Folge direkt benachbarter leerer Absätze
            if (isBlankParagraph(p.previousElementSibling)) return;
            let count = 1;
            for (let n = p.nextElementSibling; isBlankParagraph(n); n = n!.nextElementSibling) count++;
            if (count >= 2) add('blank-paragraphs', p, tr(editor, `${count} leere Absätze hintereinander`, `${count} empty paragraphs in a row`), tr(editor, 'Leere Absätze werden teils als „leer“ vorgelesen. Abstände gehören ins Design.', 'Empty paragraphs are sometimes read out as “blank”. Spacing belongs in the design.'));
            return;
        }
        const plain = squash(p.textContent);
        const allBold = plain !== '' && isAllBold(p);
        const inFlow = !p.closest('li, td, th, dt, dd, figcaption, blockquote, caption, details > summary');
        if (allBold && inFlow && plain.length <= 120 && !/[.!?…:,;]$/.test(plain)) {
            add('text-bold-as-heading', p, tr(editor, 'Fetter Absatz statt Überschrift', 'Bold paragraph instead of heading'), tr(editor, 'Der Absatz wirkt wie eine Überschrift, taucht aber in der Gliederung nicht auf. Wandle ihn in eine Überschrift um, falls er eine ist.', 'The paragraph looks like a heading but does not appear in the outline. Convert it to a heading if it is one.'));
        }
        if (allBold && plain.length > 120) {
            add('text-bold-too-long', p, tr(editor, 'Langer Absatz komplett fett', 'Long paragraph entirely in bold'), tr(editor, 'Hebe nur einzelne Wörter hervor, sonst wird der Text schwer lesbar.', 'Only emphasise individual words, otherwise the text becomes hard to read.'));
        }
        if (!p.closest('ul, ol') && !handledLists.has(p)) {
            const run = fakeListOf(p);
            if (run.length) {
                run.forEach((n) => handledLists.add(n));
                add('list-fake', p, tr(editor, `Getippte Liste (${run.length} Absätze)`, `Typed list (${run.length} paragraphs)`), tr(editor, 'Als echte Liste wird die Anzahl der Einträge angesagt, und man kann von Punkt zu Punkt springen.', 'In a real list, the number of items is announced and users can jump from item to item.'));
            }
        }
        if (Array.from(p.querySelectorAll('br')).some((br) => {
            let n: Node | null = br.nextSibling;
            while (n && n.nodeType === 3 && squash(n.nodeValue) === '') n = n.nextSibling;
            return !!n && n.nodeName === 'BR' && !!n.nextSibling && squash(p.textContent) !== '';
        })) {
            add('text-br-paragraph', p, tr(editor, 'Absatz aus Zeilenumbrüchen', 'Paragraph made of line breaks'), tr(editor, 'Zwei Umbrüche hintereinander sehen wie ein Absatz aus, sind aber keiner. Trenne mit Enter in echte Absätze.', 'Two line breaks in a row look like a paragraph but are not one. Press Enter to split into real paragraphs.'));
        }
    });

    /* --- Text in Absätzen, Listen und Zellen --- */
    all('p, li, td, th, dd, dt, blockquote, figcaption').forEach((el) => {
        if (el.querySelector('p, li, ul, ol, table, div')) return;
        const raw = (el.textContent || '').replace(/ /g, ' ');
        if (/\S {2,}\S/.test(raw) && !el.closest('pre, code')) {
            add('text-too-many-spaces', el, tr(editor, 'Mehrfache Leerzeichen', 'Multiple spaces'), tr(editor, 'Mehrere Leerzeichen hintereinander sind meist ein Versehen. Für Abstände und Spalten gibt es Tabellen und Formate.', 'Several spaces in a row are usually a mistake. Use tables and formats for spacing and columns.'));
        }
        const letters = raw.replace(/[^\p{L}]/gu, '');
        if (letters.length >= 25 && letters === letters.toUpperCase() && letters !== letters.toLowerCase()) {
            add('text-allcaps', el, tr(editor, 'Langer Text in Großbuchstaben', 'Long text in capital letters'), tr(editor, 'Durchgehende Großbuchstaben sind schwer lesbar. Schreibe normal und nutze ein Format für die Optik.', 'Text in all capitals is hard to read. Write normally and use a format for the look.'));
        }
    });
    all('[style*="justify"], [align="justify"]').forEach((el) => {
        if (el.style.textAlign === 'justify' || el.getAttribute('align') === 'justify') {
            add('text-justify', el, tr(editor, 'Blocksatz', 'Justified text'), tr(editor, 'Blocksatz erzeugt ungleiche Wortabstände und erschwert das Lesen, etwa bei Leseschwäche. Linksbündig ist besser.', 'Justified text creates uneven word spacing and makes reading harder, e.g. for people with dyslexia. Left-aligned is better.'));
        }
    });
    all('u, [style*="underline"]').forEach((el) => {
        if (el.closest('a[href]') || el.querySelector('a[href]') || squash(el.textContent) === '') return;
        if (el.tagName !== 'U' && !/underline/.test(el.style.textDecoration + el.style.textDecorationLine)) return;
        if (el.parentElement?.closest('u')) return;
        add('text-underline', el, tr(editor, 'Unterstrichener Text ohne Link', 'Underlined text without link'), tr(editor, 'Unterstreichung wird als Link verstanden. Hebe besser mit fett oder kursiv hervor.', 'Underlining is taken for a link. Use bold or italics for emphasis instead.'));
    });
    all('[style*="font-size"]').forEach((el) => {
        const m = el.style.fontSize.match(/^([\d.]+)(px|pt)$/);
        if (m && squash(el.textContent) && (m[2] === 'pt' ? Number(m[1]) * 4 / 3 : Number(m[1])) < 12) {
            add('text-small', el, tr(editor, `Sehr kleine Schrift (${el.style.fontSize})`, `Very small font (${el.style.fontSize})`), tr(editor, 'Unter 12 px ist Text für viele nicht lesbar.', 'Below 12 px, text is unreadable for many people.'));
        }
    });

    /* --- Kontrast: nur im Text gesetzte Farben; alles andere entscheidet das Design --- */
    if (rules['text-low-contrast']) {
        const doc = body.ownerDocument;
        const pageBg = resolveColor(doc, String(option(editor, 'a11y_content_background') || '#ffffff')) || [255, 255, 255];
        const pageColor = resolveColor(doc, String(option(editor, 'a11y_content_color') || '#222222')) || [34, 34, 34];
        const seen = new Set<string>();
        all('[style*="color"], [style*="background"]').forEach((el) => {
            // nur Elemente mit eigenem Text
            if (!Array.from(el.childNodes).some((n) => n.nodeType === 3 && squash(n.nodeValue) !== '')) {
                if (!squash(el.textContent) || el.querySelector('[style*="color"], [style*="background"]')) return;
            }
            const fgValue = inlineStyle(el, body, 'color'), bgValue = inlineStyle(el, body, 'backgroundColor');
            if (!fgValue && !bgValue) return;
            const fg = fgValue ? resolveColor(doc, fgValue) : pageColor as Rgb;
            const bg = bgValue ? resolveColor(doc, bgValue) : pageBg as Rgb;
            if (!fg || !bg) return;
            const view = doc.defaultView;
            const css = view ? view.getComputedStyle(el) : null;
            const size = css ? parseFloat(css.fontSize) : 16, bold = css ? Number(css.fontWeight) >= 700 : false;
            const needed = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
            const ratio = contrast(fg, bg);
            if (ratio >= needed) return;
            const key = fg.join() + '/' + bg.join() + '/' + squash(el.textContent);
            if (seen.has(key)) return;
            seen.add(key);
            add('text-low-contrast', el, tr(editor, `Zu wenig Kontrast (${comma(ratio.toFixed(1))} : 1)`, `Insufficient contrast (${comma(ratio.toFixed(1))} : 1)`),
                tr(editor, `Nötig sind ${comma(String(needed))} : 1. `, `Required: ${comma(String(needed))} : 1. `) + (fgValue && bgValue ? tr(editor, 'Wähle eine dunklere Schrift oder einen helleren Hintergrund.', 'Choose a darker text colour or a lighter background.') : fgValue ? tr(editor, 'Gerechnet wurde mit dem üblichen hellen Seitenhintergrund.', 'Calculated against the usual light page background.') : tr(editor, 'Gerechnet wurde mit der üblichen dunklen Schrift.', 'Calculated with the usual dark text colour.')));
        });
    }

    /* --- Listen --- */
    all('ul, ol').forEach((list) => {
        if (list.parentElement?.closest('ul, ol') || list.classList.contains('for-checklist') || list.closest('.for-footnotes')) return;
        const items = Array.from(list.children).filter((c) => c.tagName === 'LI');
        if (items.length === 1 && !items[0].querySelector('ul, ol')) {
            add('list-single-item', list, tr(editor, 'Liste mit nur einem Eintrag', 'List with only one item'), tr(editor, 'Eine Liste lohnt sich ab zwei Einträgen. Ergänze weitere oder mache einen Absatz daraus.', 'A list is worthwhile from two items. Add more or turn it into a paragraph.'));
        }
    });

    /* --- Tabellen --- */
    all('table').forEach((table) => {
        const role = squash(table.getAttribute('role')).toLowerCase();
        if (role === 'presentation' || role === 'none') return;
        const own = (selector: string): HTMLElement[] => (Array.from(table.querySelectorAll(selector)) as HTMLElement[]).filter((n) => n.closest('table') === table);
        const ths = own('th');
        const rows = own('tr');
        if (!ths.length) {
            add('table-no-th', table, tr(editor, 'Tabelle ohne Kopfzellen', 'Table without header cells'), tr(editor, 'Ohne Kopfzellen weiß man beim Vorlesen nicht, zu welcher Spalte ein Wert gehört.', 'Without header cells, listeners cannot tell which column a value belongs to.'));
        }
        ths.forEach((th, i) => {
            // die Ecke oben links darf leer sein
            if (i > 0 && !accessibleName(th)) add('table-th-empty', th, tr(editor, 'Leere Kopfzelle', 'Empty header cell'), tr(editor, 'Die Spalte oder Zeile hat keine Bezeichnung. Ergänze einen Text.', 'The column or row has no label. Add some text.'));
        });
        if (!own('caption').some((c) => squash(c.textContent)) && !squash(table.getAttribute('aria-label')) && !table.hasAttribute('aria-labelledby')) {
            add('table-no-caption', table, tr(editor, 'Tabelle ohne Beschriftung', 'Table without caption'), tr(editor, 'Eine Beschriftung sagt, worum es geht, bevor die Werte vorgelesen werden.', 'A caption says what the table is about before the values are read out.'));
        }
        // Zeilenköpfe erst ab der zweiten Zeile: die Kopfzeile selbst zählt nicht
        const colHead = rows.length > 0 && Array.from(rows[0].children).length > 1 && Array.from(rows[0].children).every((c) => c.tagName === 'TH' || !squash(c.textContent));
        const rowHead = rows.slice(1).some((r) => r.children[0]?.tagName === 'TH');
        const missing = ths.filter((th) => !th.getAttribute('scope') && squash(th.textContent));
        if (colHead && rowHead && missing.length) {
            add('table-th-no-scope', table, tr(editor, `${missing.length} Kopfzellen ohne scope`, `${missing.length} header cells without scope`), tr(editor, 'Bei Kopfzeile und Kopfspalte braucht jede Kopfzelle die Angabe, ob sie für die Spalte oder die Zeile gilt.', 'With both a header row and a header column, every header cell needs to state whether it applies to the column or the row.'));
        }
    });

    /* --- Eingebettetes --- */
    (Array.from(body.querySelectorAll('iframe')) as HTMLElement[]).forEach((frame) => {
        const preview = frame.closest('.mce-preview-object');
        if (frame.closest('figure.for-oembed, figure.for-video, [data-for-oembed-url], [data-mce-bogus="all"]')) return;
        const role = squash(frame.getAttribute('role')).toLowerCase();
        if (role === 'presentation' || role === 'none' || frame.getAttribute('aria-hidden') === 'true') return;
        const name = squash(frame.getAttribute('title')) || squash(frame.getAttribute('aria-label')) || squash(preview?.getAttribute('data-mce-p-title')) || squash(preview?.getAttribute('data-mce-p-aria-label'));
        if (!name) add('iframe-no-title', preview || frame, tr(editor, 'Eingebetteter Inhalt ohne Titel', 'Embedded content without title'), tr(editor, 'Screenreader nennen den Titel, bevor man hineinspringt. Beschreibe kurz, was eingebettet ist.', 'Screen readers announce the title before entering. Briefly describe what is embedded.'));
    });
    (Array.from(body.querySelectorAll('figure[data-for-video-src]')) as HTMLElement[]).forEach((figure) => {
        if (!squash(figure.getAttribute('data-for-video-track-src'))) {
            add('media-no-captions', figure, tr(editor, 'Video ohne Untertitel', 'Video without captions'), tr(editor, 'Gesprochenes braucht Untertitel. Hinterlege eine Untertitel-Datei (VTT) im Video-Dialog. Ohne Sprache kannst du den Hinweis ignorieren.', 'Speech needs captions. Add a caption file (VTT) in the video dialog. If there is no speech, you can ignore this notice.'));
        }
    });
    (Array.from(body.querySelectorAll('video, audio')) as HTMLElement[]).forEach((media) => {
        if (media.closest('figure.for-video, figure.for-oembed, [data-for-video-src]')) return;
        const holder = media.closest('.mce-preview-object');
        const attr = (name: string): boolean => media.hasAttribute(name) || !!holder?.hasAttribute('data-mce-p-' + name);
        const target = holder || media;
        if (media.tagName === 'VIDEO' && !media.querySelector('track[kind="captions"], track[kind="subtitles"], track:not([kind])') && !/<track|%3Ctrack/i.test(holder?.getAttribute('data-mce-html') || '') && !(attr('muted') && attr('loop'))) {
            add('media-no-captions', target, tr(editor, 'Video ohne Untertitel', 'Video without captions'), tr(editor, 'Gesprochenes braucht Untertitel. Ohne Sprache kannst du den Hinweis ignorieren.', 'Speech needs captions. If there is no speech, you can ignore this notice.'));
        }
        if (attr('autoplay') && !attr('muted')) {
            add('media-autoplay', target, tr(editor, 'Startet von selbst mit Ton', 'Starts automatically with sound'), tr(editor, 'Ton, der von selbst startet, überdeckt den Screenreader. Entferne den automatischen Start.', 'Sound that starts automatically drowns out the screen reader. Remove autoplay.'));
        }
        if (!attr('controls')) {
            add('media-no-controls', target, tr(editor, 'Keine Bedienelemente', 'No controls'), tr(editor, 'Ohne Bedienelemente lässt sich die Wiedergabe nicht anhalten.', 'Without controls, playback cannot be stopped.'));
        }
    });
    all('abbr').forEach((abbr) => {
        if (!squash(abbr.getAttribute('title')) && squash(abbr.textContent)) {
            add('abbr-no-title', abbr, tr(editor, `Abkürzung ohne Erklärung: „${truncate(abbr.textContent || '', 20)}“`, `Abbreviation without explanation: “${truncate(abbr.textContent || '', 20)}”`), tr(editor, 'Trage die ausgeschriebene Form ein.', 'Enter the full form.'));
        }
    });

    /* --- Doppelte IDs --- */
    const ids = new Set<string>();
    (Array.from(body.querySelectorAll('[id]')) as HTMLElement[]).forEach((el) => {
        if (!el.id || /^(mce_|mcesel)/.test(el.id) || el.closest('[data-mce-bogus="all"]')) return;
        if (ids.has(el.id)) add('duplicate-id', el, tr(editor, `Doppelte ID „${truncate(el.id, 30)}“`, `Duplicate ID “${truncate(el.id, 30)}”`), tr(editor, 'Sprungmarken landen nur beim ersten Vorkommen. Vergib eine andere ID.', 'Anchor links only reach the first occurrence. Assign a different ID.'));
        ids.add(el.id);
    });

    // Schwere, dann Reihenfolge im Text
    findings.sort((a, b) => {
        const s = SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity];
        if (s !== 0) return s;
        const pos = a.element.compareDocumentPosition(b.element);
        return pos & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : pos & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
    });
    return findings;
}

/* ==================================================================
 *  for_a11y plugin for TinyMCE (FriendsOfREDAXO)
 *  -------------------------------------------------------------
 *  On-Demand Accessibility-Check des aktuellen Editor-Inhalts.
 *
 *  Regeln:     rules.ts (per Option `a11y_rules` einzeln abschaltbar)
 *  Quickfixes: quickfixes.ts
 *
 *  Weitere Optionen: a11y_generic_link_texts (string[]), a11y_new_window_warning (bool),
 *  a11y_content_background / a11y_content_color (Seitenfarben für die Kontrastprüfung)
 *
 *  Toolbar:  for_a11y
 *  Menü:     for_a11y
 *  Command:  forA11yCheck
 * ================================================================== */

declare const tinymce: any;

import { Finding, rulesFor, RuleInfo, Severity, SEVERITY_ORDER, runAudit } from './rules';
import { fixFor } from './quickfixes';
import { tr } from './i18n';

const severityLabel = (editor: any, severity: Severity): string => ({
    error: tr(editor, 'Fehler', 'Error'),
    warn:  tr(editor, 'Warnung', 'Warning'),
    info:  tr(editor, 'Hinweis', 'Notice')
})[severity];
const SEVERITY_ICON: Record<Severity, string> = {
    error: '⛔',
    warn:  '⚠️',
    info:  'ℹ️'
};

function escHtml(s: string): string {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const DIALOG_CSS = `
.for-a11y-panel {
    position: fixed;
    /* unter den Dialogen von TinyMCE (Alt-Text, Link …) */
    z-index: 1150;
    width: 420px; max-width: calc(100vw - 20px);
    background: #fff; color: #222;
    border-radius: 8px;
    box-shadow: 0 10px 40px rgba(0,0,0,.2), 0 2px 6px rgba(0,0,0,.1);
    font: 13px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    display: flex; flex-direction: column;
    user-select: none;
}
.for-a11y-panel__drag {
    display: flex; align-items: center; gap: 8px;
    padding: 8px 12px;
    background: linear-gradient(135deg, #e91e63, #9c27b0);
    color: #fff;
    border-top-left-radius: 8px; border-top-right-radius: 8px;
    cursor: move;
    font-weight: 600; font-size: 12px;
    letter-spacing: .3px;
}
.for-a11y-panel__drag-grip { opacity: .7; font-size: 14px; line-height: 1; }
.for-a11y-panel__drag-title { flex: 1 1 auto; }
.for-a11y-panel__close { background: transparent; border: 0; color: #fff; cursor: pointer; font-size: 16px; padding: 0 4px; line-height: 1; opacity: .85; }
.for-a11y-panel__close:hover { opacity: 1; }
.for-a11y-panel__body {
    padding: 14px 16px;
    user-select: text;
    max-height: 50vh; overflow: auto;
}
.for-a11y-panel__foot {
    padding: 8px 12px;
    border-top: 1px solid #eee;
    display: flex; gap: 6px; flex-wrap: wrap; align-items: center;
    background: #fafafa;
    border-bottom-left-radius: 8px; border-bottom-right-radius: 8px;
}
.for-a11y-panel__foot .for-a11y-btn { font: inherit; padding: 6px 12px; border: 1px solid #d0d0d0; background: #fff; color: #222; border-radius: 4px; cursor: pointer; font-size: 13px; line-height: 1.2; }
.for-a11y-panel__foot .for-a11y-btn:hover:not(:disabled) { background: #f0f0f0; }
.for-a11y-panel__foot .for-a11y-btn:disabled { opacity: .4; cursor: not-allowed; }
.for-a11y-panel__foot .for-a11y-btn--nav { min-width: 36px; padding: 6px 10px; }
.for-a11y-panel__foot .for-a11y-btn--primary { background: #1976d2; color: #fff; border-color: #1976d2; }
.for-a11y-panel__foot .for-a11y-btn--primary:hover:not(:disabled) { background: #1565c0; border-color: #1565c0; }
.for-a11y-panel__foot .for-a11y-spacer { flex: 1 1 auto; }

.for-a11y-dlg { color: inherit; }
.for-a11y-dlg__progress { font-size: 11px; text-transform: uppercase; letter-spacing: .5px; opacity: .6; margin-bottom: 10px; }
.for-a11y-dlg__head { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; flex-wrap: wrap; }
.for-a11y-dlg__badge {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px;
    padding: 4px 10px; border-radius: 999px;
}
.for-a11y-dlg__badge--error { background: rgba(229, 57, 53, .12); color: #c62828; }
.for-a11y-dlg__badge--warn  { background: rgba(251, 140, 0, .14); color: #ef6c00; }
.for-a11y-dlg__badge--info  { background: rgba(30, 136, 229, .12); color: #1565c0; }
.for-a11y-dlg__title { margin: 0; font-size: 15px; font-weight: 600; flex: 1 1 auto; min-width: 0; }
.for-a11y-dlg__rule { font-size: 10px; opacity: .5; font-family: Menlo, Consolas, monospace; }

.for-a11y-dlg__msg { margin: 0 0 12px; font-size: 13px; line-height: 1.55; }
.for-a11y-dlg__preview-label { font-size: 11px; text-transform: uppercase; letter-spacing: .5px; opacity: .6; margin-bottom: 4px; }
.for-a11y-dlg__preview { margin: 0; font-family: Menlo, Consolas, monospace; font-size: 11px; background: #f6f6f6; color: #222; font-style: normal; padding: 8px 10px; border-radius: 4px; white-space: pre-wrap; word-break: break-all; border-left: 3px solid #bbb; }
.for-a11y-dlg__preview--error { border-left-color: #e53935; }
.for-a11y-dlg__preview--warn  { border-left-color: #fb8c00; }
.for-a11y-dlg__preview--info  { border-left-color: #1e88e5; }
.for-a11y-dlg__quickfix {
    margin-top: 10px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font: inherit;
    font-weight: 600;
    padding: 8px 12px;
    border: 1px solid #1976d2;
    background: #1976d2;
    color: #fff;
    border-radius: 6px;
    cursor: pointer;
}
.for-a11y-dlg__quickfix:hover {
    background: #1565c0;
    border-color: #1565c0;
}
.for-a11y-dlg__quickfix:focus-visible {
    outline: 2px solid #90caf9;
    outline-offset: 2px;
}

.for-a11y-dlg--ok { text-align: center; padding: 20px 0; }
.for-a11y-dlg--ok .for-a11y-dlg__icon { font-size: 40px; color: #4caf50; margin-bottom: 8px; }
.for-a11y-dlg--ok h3 { margin: 0 0 4px; font-size: 16px; font-weight: 600; }
.for-a11y-dlg--ok p { margin: 0; opacity: .7; font-size: 12px; }

/* dark mode */
body.rex-theme-dark .for-a11y-panel,
body.tox-dialog__body-iframe-dark .for-a11y-panel { background: #2d2d2d; color: #eee; }
body.rex-theme-dark .for-a11y-panel__foot { background: #222; border-top-color: #3a3a3a; }
body.rex-theme-dark .for-a11y-panel__foot .for-a11y-btn { background: #3a3a3a; color: #eee; border-color: #4a4a4a; }
body.rex-theme-dark .for-a11y-panel__foot .for-a11y-btn:hover:not(:disabled) { background: #4a4a4a; }
body.rex-theme-dark .for-a11y-dlg__preview { background: #222; color: #eee; }
body.rex-theme-dark .for-a11y-dlg__quickfix {
    background: #1e88e5;
    border-color: #1e88e5;
    color: #fff;
}
body.rex-theme-dark .for-a11y-dlg__quickfix:hover {
    background: #1976d2;
    border-color: #1976d2;
}
@media (prefers-color-scheme: dark) {
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-panel { background: #2d2d2d; color: #eee; }
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-panel__foot { background: #222; border-top-color: #3a3a3a; }
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-panel__foot .for-a11y-btn { background: #3a3a3a; color: #eee; border-color: #4a4a4a; }
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-panel__foot .for-a11y-btn:hover:not(:disabled) { background: #4a4a4a; }
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-dlg__preview { background: #222; color: #eee; }
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-dlg__quickfix {
        background: #1e88e5;
        border-color: #1e88e5;
        color: #fff;
    }
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-dlg__quickfix:hover {
        background: #1976d2;
        border-color: #1976d2;
    }
}

/* List-View Styles */
.for-a11y-list { }
.for-a11y-list__table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
}
.for-a11y-list__th {
    text-align: left;
    padding: 8px 10px;
    background: #f5f5f5;
    border-bottom: 2px solid #ddd;
    font-weight: 600;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: .3px;
    color: #666;
}
.for-a11y-list__th--severity { width: 100px; }
.for-a11y-list__th--title { flex: 1; }
.for-a11y-list__th--actions { width: 130px; text-align: right; }
.for-a11y-list__row {
    border-bottom: 1px solid #eee;
    transition: background-color .15s ease;
}
.for-a11y-list__row:hover {
    background: #fafafa;
}
.for-a11y-list__cell {
    padding: 10px;
    vertical-align: top;
}
.for-a11y-list__cell--severity {
    text-align: center;
}
.for-a11y-list__cell--title {
    word-break: break-word;
}
.for-a11y-list__link {
    background: none;
    border: none;
    color: #1976d2;
    cursor: pointer;
    padding: 0;
    text-align: left;
    font: inherit;
    font-size: 13px;
    text-decoration: underline;
}
.for-a11y-list__link:hover {
    color: #1565c0;
}
.for-a11y-list__link:focus-visible {
    outline: 2px solid #90caf9;
    outline-offset: 2px;
    border-radius: 2px;
}
.for-a11y-list__rule {
    color: #999;
    font-family: Menlo, Consolas, monospace;
    font-size: 10px;
    opacity: .7;
}
.for-a11y-list__actions {
    display: flex;
    gap: 6px;
    justify-content: flex-end;
}
.for-a11y-btn--sm {
    padding: 4px 8px !important;
    font-size: 12px !important;
    min-width: auto !important;
    line-height: 1 !important;
}
.for-a11y-btn--list {
    background: #fffacd !important;
    color: #666 !important;
    border-color: #f0e68c !important;
}
.for-a11y-btn--list:hover {
    background: #fff8dc !important;
    border-color: #ffe4b5 !important;
}
.for-a11y-panel__view-toggle {
    background: transparent;
    border: 0;
    color: #fff;
    cursor: pointer;
    font-size: 18px;
    padding: 0 4px;
    line-height: 1;
    opacity: .85;
    transition: opacity .15s ease;
}
.for-a11y-panel__view-toggle:hover {
    opacity: 1;
}

/* Dark mode für List-View */
body.rex-theme-dark .for-a11y-list__th,
body.tox-dialog__body-iframe-dark .for-a11y-list__th {
    background: #3a3a3a;
    border-bottom-color: #555;
    color: #aaa;
}
body.rex-theme-dark .for-a11y-list__row:hover,
body.tox-dialog__body-iframe-dark .for-a11y-list__row:hover {
    background: #383838;
}
body.rex-theme-dark .for-a11y-list__row,
body.tox-dialog__body-iframe-dark .for-a11y-list__row {
    border-bottom-color: #444;
}
body.rex-theme-dark .for-a11y-list__link,
body.tox-dialog__body-iframe-dark .for-a11y-list__link {
    color: #64b5f6;
}
body.rex-theme-dark .for-a11y-list__link:hover,
body.tox-dialog__body-iframe-dark .for-a11y-list__link:hover {
    color: #90caf9;
}
body.rex-theme-dark .for-a11y-list__rule,
body.tox-dialog__body-iframe-dark .for-a11y-list__rule {
    color: #888;
}
@media (prefers-color-scheme: dark) {
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-list__th {
        background: #3a3a3a;
        border-bottom-color: #555;
        color: #aaa;
    }
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-list__row:hover {
        background: #383838;
    }
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-list__row {
        border-bottom-color: #444;
    }
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-list__link {
        color: #64b5f6;
    }
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-list__link:hover {
        color: #90caf9;
    }
    body.rex-has-theme:not(.rex-theme-light) .for-a11y-list__rule {
        color: #888;
    }
}
`;

/** In den Editor-IFrame injizierte Marker-Styles. Werden nur hinzugefügt, solange der Report-Dialog offen ist. */
const EDITOR_MARKER_CSS = `
[data-mce-a11y-mark] {
    outline-offset: 2px !important;
    transition: outline-color .15s ease, box-shadow .15s ease !important;
}
[data-mce-a11y-mark="error"] {
    outline: 2px solid #e53935 !important;
    box-shadow: 0 0 0 4px rgba(229, 57, 53, .15) !important;
}
[data-mce-a11y-mark="warn"] {
    outline: 2px solid #fb8c00 !important;
    box-shadow: 0 0 0 4px rgba(251, 140, 0, .15) !important;
}
[data-mce-a11y-mark="info"] {
    outline: 2px dashed #1e88e5 !important;
    box-shadow: 0 0 0 4px rgba(30, 136, 229, .10) !important;
}
[data-mce-a11y-active="1"] {
    outline-width: 3px !important;
    box-shadow: 0 0 0 6px rgba(255, 152, 0, .25) !important;
    animation: for-a11y-pulse 1s ease-in-out 0s 2;
}
@keyframes for-a11y-pulse {
    0%, 100% { outline-color: #ff9800; }
    50% { outline-color: #ffc107; }
}
`;

const markerStyleEditors = new WeakSet<object>();
const activePanels = new Map<string, HTMLElement>();

function getEditorStateKey(editor: any): string {
    return String(editor?.id || editor?.targetElm?.id || 'default');
}

/** Fügt die Marker-CSS-Regeln einmalig in den Editor-IFrame ein. */
function ensureMarkerStyle(editor: any): void {
    if (markerStyleEditors.has(editor)) return;
    try {
        editor.dom.addStyle(EDITOR_MARKER_CSS);
        markerStyleEditors.add(editor);
    } catch (_e) { /* noop */ }
}

/** Setzt `data-mce-a11y-mark` auf allen Befund-Elementen. Gleiches Element mit mehreren
 *  Befunden bekommt die höchste Schwere (error > warn > info). */
function applyMarkers(editor: any, findings: Finding[]): void {
    ensureMarkerStyle(editor);
    clearMarkers(editor); // evtl. vorherige zuerst entfernen

    // Pro Element die höchste Schwere bestimmen
    const map = new Map<HTMLElement, Severity>();
    findings.forEach((f) => {
        if (!f.element || !f.element.isConnected) return;
        const cur = map.get(f.element);
        if (!cur || SEVERITY_ORDER[f.severity] < SEVERITY_ORDER[cur]) {
            map.set(f.element, f.severity);
        }
    });
    map.forEach((sev, el) => {
        el.setAttribute('data-mce-a11y-mark', sev);
    });
}

/** Entfernt alle Marker-Attribute aus dem Editor-Body. */
function clearMarkers(editor: any): void {
    try {
        const body = editor.getBody();
        if (!body) return;
        const marked = body.querySelectorAll('[data-mce-a11y-mark], [data-mce-a11y-active]');
        marked.forEach((el: Element) => {
            el.removeAttribute('data-mce-a11y-mark');
            el.removeAttribute('data-mce-a11y-active');
        });
    } catch (_e) { /* noop */ }
}

/** Hebt ein einzelnes Element temporär hervor (Pulse-Animation + „active"-Marker). */
function pulseActive(el: HTMLElement): void {
    // andere „active"-Marker entfernen
    const doc = el.ownerDocument;
    if (doc) {
        doc.querySelectorAll('[data-mce-a11y-active]').forEach((n) => n.removeAttribute('data-mce-a11y-active'));
    }
    el.setAttribute('data-mce-a11y-active', '1');
    setTimeout(() => {
        if (el.getAttribute('data-mce-a11y-active') === '1') {
            el.removeAttribute('data-mce-a11y-active');
        }
    }, 2000);
}

function highlightElement(editor: any, el: HTMLElement): void {
    try {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (_e) { /* noop */ }
    try {
        editor.selection.select(el);
        editor.nodeChanged();
        editor.focus();
    } catch (_e) { /* noop */ }

    // Pulse-Highlight (Marker-Attribut, CSS-Animation)
    pulseActive(el);
}

let styleInjected = false;
function ensurePanelStyle(): void {
    if (styleInjected) return;
    const style = document.createElement('style');
    style.id = 'for-a11y-panel-style';
    style.textContent = DIALOG_CSS;
    document.head.appendChild(style);
    styleInjected = true;
}

function openReportDialog(editor: any, findings: Finding[]): void {
    // Schwebendes, draggbares Panel – KEIN Modal-Backdrop, KEIN Overlay.
    // Element bleibt sichtbar, Panel kann verschoben werden.
    const editorKey = getEditorStateKey(editor);
    const existingPanel = activePanels.get(editorKey);
    if (existingPanel) {
        try { existingPanel.remove(); } catch (_e) { /* noop */ }
        activePanels.delete(editorKey);
    }
    ensurePanelStyle();

    // Ignoriertes bleibt ignoriert, solange das Panel offen ist
    const ignored = new Map<HTMLElement, Set<string>>();
    const audit = (): Finding[] => runAudit(editor.getBody() as HTMLElement, editor).filter((f) => !ignored.get(f.element)?.has(f.id));
    const ignore = (f: Finding): void => {
        const ids = ignored.get(f.element) || new Set<string>();
        ids.add(f.id);
        ignored.set(f.element, ids);
        fireEvent('A11ycheckIgnore', { issue: f });
    };
    const applyFix = (f: Finding, index: number): void => {
        const fix = fixFor(f, editor);
        if (!fix || !f.element.isConnected) return;
        fix.run(f.element, editor, () => {
            if (!panel.isConnected) return;
            remaining = audit();
            // an derselben Stelle weitermachen statt von vorn
            currentIndex = Math.max(0, Math.min(index, remaining.length - 1));
            applyMarkers(editor, remaining);
            render();
            focusCurrent();
        });
    };

    let remaining = findings.slice();
    let currentIndex = 0;
    let viewMode: 'sequential' | 'list' = 'sequential';

    const fireEvent = (name: string, data?: any) => {
        try { editor.dispatch(name, data || {}); } catch (_e) { /* noop */ }
    };

    const panel = document.createElement('div');
    panel.className = 'for-a11y-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', tr(editor, 'Barrierefreiheits-Check', 'Accessibility check'));

    // Initial-Position: rechts-unten im Viewport, sodass der Editor-Content meist sichtbar bleibt.
    panel.style.right = '24px';
    panel.style.bottom = '24px';

    const onResize = () => {
        if (!panel.isConnected) return;
        const r = panel.getBoundingClientRect();
        if (r.right > window.innerWidth) panel.style.left = Math.max(4, window.innerWidth - panel.offsetWidth - 4) + 'px';
        if (r.bottom > window.innerHeight) panel.style.top = Math.max(4, window.innerHeight - panel.offsetHeight - 4) + 'px';
    };

    const closePanel = () => {
        window.removeEventListener('resize', onResize);
        try { panel.remove(); } catch (_e) { /* noop */ }
        if (activePanels.get(editorKey) === panel) {
            activePanels.delete(editorKey);
        }
        clearMarkers(editor);
        fireEvent('A11ycheckStop');
    };

    const renderListViewHtml = (): string => {
        if (remaining.length === 0) {
            return `<div class="for-a11y-dlg for-a11y-dlg--ok">` +
                `<div class="for-a11y-dlg__icon">✓</div>` +
                `<h3>${tr(editor, 'Keine Auffälligkeiten', 'No issues found')}</h3>` +
                `<p>${tr(editor, 'Die aktiven Regeln finden nichts. Ob alt-Texte zutreffen und Texte verständlich sind, kann nur ein Mensch beurteilen.', 'The active rules found nothing. Whether alt texts are accurate and texts are understandable can only be judged by a human.')}</p>` +
            `</div>`;
        }
        let html = `<div class="for-a11y-list">
            <table class="for-a11y-list__table">
                <thead>
                    <tr>
                        <th class="for-a11y-list__th for-a11y-list__th--severity">${tr(editor, 'Schwere', 'Severity')}</th>
                        <th class="for-a11y-list__th for-a11y-list__th--title">${tr(editor, 'Problem', 'Issue')}</th>
                        <th class="for-a11y-list__th for-a11y-list__th--actions">${tr(editor, 'Aktionen', 'Actions')}</th>
                    </tr>
                </thead>
                <tbody>`;
        remaining.forEach((f, idx) => {
            const fix = fixFor(f, editor);
            html += `<tr class="for-a11y-list__row" data-finding-idx="${idx}">
                <td class="for-a11y-list__cell for-a11y-list__cell--severity">
                    <span class="for-a11y-dlg__badge for-a11y-dlg__badge--${f.severity}" style="white-space: nowrap;">
                        ${SEVERITY_ICON[f.severity]} ${escHtml(severityLabel(editor, f.severity))}
                    </span>
                </td>
                <td class="for-a11y-list__cell for-a11y-list__cell--title">
                    <button type="button" class="for-a11y-list__link" data-act="focus-finding" data-idx="${idx}" title="${escHtml(f.title)}">
                        <strong>${escHtml(f.title)}</strong>
                    </button>
                    <br><small class="for-a11y-list__rule">${escHtml(f.id)}</small>
                </td>
                <td class="for-a11y-list__cell for-a11y-list__cell--actions">
                    <div class="for-a11y-list__actions">
                        ${fix ? `<button type="button" class="for-a11y-btn for-a11y-btn--sm for-a11y-btn--list" data-act="quickfix" data-idx="${idx}" title="${escHtml(fix.label)}" aria-label="${escHtml(fix.label)}">⚡</button>` : ''}
                        <button type="button" class="for-a11y-btn for-a11y-btn--sm" data-act="ignore-list" data-idx="${idx}" title="${escHtml(tr(editor, 'Ignorieren', 'Ignore'))}" aria-label="${escHtml(tr(editor, 'Ignorieren', 'Ignore'))}">✕</button>
                        <button type="button" class="for-a11y-btn for-a11y-btn--sm" data-act="edit-list" data-idx="${idx}" title="${escHtml(tr(editor, 'Element bearbeiten', 'Edit element'))}" aria-label="${escHtml(tr(editor, 'Element bearbeiten', 'Edit element'))}">✎</button>
                    </div>
                </td>
            </tr>`;
        });
        html += `</tbody>
            </table>
        </div>`;
        return html;
    };

    const summary = (): string => (['error', 'warn', 'info'] as Severity[]).map((sev) => {
        const n = remaining.filter((f) => f.severity === sev).length;
        const names: Record<Severity, [string, string]> = {
            error: [tr(editor, 'Fehler', 'error'), tr(editor, 'Fehler', 'errors')],
            warn: [tr(editor, 'Warnung', 'warning'), tr(editor, 'Warnungen', 'warnings')],
            info: [tr(editor, 'Hinweis', 'notice'), tr(editor, 'Hinweise', 'notices')],
        };
        return n ? `${n} ${names[sev][n === 1 ? 0 : 1]}` : '';
    }).filter(Boolean).join(', ');

    const renderBodyHtml = (): string => {
        if (remaining.length === 0) {
            return `<div class="for-a11y-dlg for-a11y-dlg--ok">` +
                `<div class="for-a11y-dlg__icon">✓</div>` +
                `<h3>${tr(editor, 'Keine Auffälligkeiten', 'No issues found')}</h3>` +
                `<p>${tr(editor, 'Die aktiven Regeln finden nichts. Ob alt-Texte zutreffen und Texte verständlich sind, kann nur ein Mensch beurteilen.', 'The active rules found nothing. Whether alt texts are accurate and texts are understandable can only be judged by a human.')}</p>` +
            `</div>`;
        }
        const f = remaining[currentIndex];
        const fix = fixFor(f, editor);
        return `<div class="for-a11y-dlg">` +
            `<div class="for-a11y-dlg__progress">${tr(editor, `Befund ${currentIndex + 1} von ${remaining.length}`, `Issue ${currentIndex + 1} of ${remaining.length}`)} · ${escHtml(summary())}</div>` +
            `<div class="for-a11y-dlg__head">` +
                `<span class="for-a11y-dlg__badge for-a11y-dlg__badge--${f.severity}">` +
                    `${SEVERITY_ICON[f.severity]} ${escHtml(severityLabel(editor, f.severity))}` +
                `</span>` +
                `<h3 class="for-a11y-dlg__title">${escHtml(f.title)}</h3>` +
                `<span class="for-a11y-dlg__rule">${escHtml(f.id)}</span>` +
            `</div>` +
            `<p class="for-a11y-dlg__msg">${escHtml(f.message)}</p>` +
            `<div class="for-a11y-dlg__preview-label">${tr(editor, 'Betroffenes Element', 'Affected element')}</div>` +
            `<pre class="for-a11y-dlg__preview for-a11y-dlg__preview--${f.severity}">${escHtml(f.preview)}</pre>` +
            (fix ? `<button type="button" class="for-a11y-btn for-a11y-dlg__quickfix" data-act="quickfix">${escHtml(fix.label)}</button>` : '') +
        `</div>`;
    };

    const render = () => {
        const hasCurrent = remaining.length > 0;
        const focused = panel.contains(document.activeElement) ? (document.activeElement as HTMLElement).getAttribute('data-act') : null;
        const bodyHtml = viewMode === 'list' ? renderListViewHtml() : renderBodyHtml();
        panel.innerHTML =
            `<div class="for-a11y-panel__drag" data-role="drag">` +
                `<span class="for-a11y-panel__drag-grip" aria-hidden="true">⠿</span>` +
                `<span class="for-a11y-panel__drag-title">${tr(editor, 'Barrierefreiheits-Check', 'Accessibility check')}</span>` +
                `<button type="button" class="for-a11y-panel__view-toggle" data-act="toggle-view" aria-label="${tr(editor, 'Ansicht umschalten', 'Toggle view')}" title="${viewMode === 'sequential' ? tr(editor, 'Zur Liste wechseln', 'Switch to list') : tr(editor, 'Zur Sequenzansicht wechseln', 'Switch to step-by-step view')}">${viewMode === 'sequential' ? '☰' : '⊕'}</button>` +
                `<button type="button" class="for-a11y-panel__close" data-act="close" aria-label="${tr(editor, 'Schließen', 'Close')}" title="${tr(editor, 'Schließen', 'Close')}">✕</button>` +
            `</div>` +
            `<div class="for-a11y-panel__body" aria-live="polite">${bodyHtml}</div>` +
            `<div class="for-a11y-panel__foot">` +
                (hasCurrent && viewMode === 'sequential' ? (
                    `<button type="button" class="for-a11y-btn for-a11y-btn--nav" data-act="prev" ${currentIndex <= 0 ? 'disabled' : ''} title="${tr(editor, 'Vorheriger Befund', 'Previous issue')}">◀</button>` +
                    `<button type="button" class="for-a11y-btn for-a11y-btn--nav" data-act="next" ${currentIndex >= remaining.length - 1 ? 'disabled' : ''} title="${tr(editor, 'Nächster Befund', 'Next issue')}">▶</button>` +
                    `<button type="button" class="for-a11y-btn" data-act="ignore">${tr(editor, 'Ignorieren', 'Ignore')}</button>` +
                    `<button type="button" class="for-a11y-btn for-a11y-btn--primary" data-act="edit">${tr(editor, 'Element bearbeiten', 'Edit element')}</button>`
                ) : '') +
                `<span class="for-a11y-spacer"></span>` +
                `<button type="button" class="for-a11y-btn" data-act="recheck">${tr(editor, 'Neu prüfen', 'Check again')}</button>` +
            `</div>`;
        if (focused) {
            const again = (panel.querySelector(`[data-act="${focused}"]:not(:disabled)`) || panel.querySelector('[data-act="close"]')) as HTMLElement | null;
            if (again) again.focus({ preventScroll: true });
        }
    };

    const focusCurrent = () => {
        const curr = remaining[currentIndex];
        if (curr && curr.element && curr.element.isConnected) {
            try { curr.element.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (_e) { /* noop */ }
            pulseActive(curr.element);
        }
    };

    // Klick-Delegation
    panel.addEventListener('click', (ev) => {
        const t = (ev.target as HTMLElement).closest('[data-act]') as HTMLElement | null;
        if (!t) return;
        const act = t.getAttribute('data-act');
        
        // List-View spezifische Actions
        if (viewMode === 'list') {
            const idxAttr = t.getAttribute('data-idx');
            const idx = idxAttr ? parseInt(idxAttr, 10) : -1;
            if (idx >= 0 && idx < remaining.length) {
                const f = remaining[idx];
                switch (act) {
                    case 'focus-finding':
                        if (f && f.element && f.element.isConnected) {
                            try { f.element.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (_e) { /* noop */ }
                            pulseActive(f.element);
                        }
                        return;
                    case 'quickfix':
                        applyFix(f, idx);
                        return;
                    case 'ignore-list':
                        ignore(f);
                        remaining.splice(idx, 1);
                        applyMarkers(editor, remaining);
                        render();
                        return;
                    case 'edit-list':
                        if (f && f.element && f.element.isConnected) {
                            highlightElement(editor, f.element);
                            closePanel();
                            return;
                        }
                        return;
                    case 'toggle-view':
                        viewMode = viewMode === 'sequential' ? 'list' : 'sequential';
                        render();
                        return;
                }
            }
        }
        
        // Sequential-View Standardlöigik
        const curr = remaining[currentIndex];
        switch (act) {
            case 'close': closePanel(); return;
            case 'toggle-view':
                viewMode = viewMode === 'sequential' ? 'list' : 'sequential';
                break;
            case 'prev':
                if (currentIndex > 0) currentIndex--;
                break;
            case 'next':
                if (currentIndex < remaining.length - 1) currentIndex++;
                break;
            case 'ignore':
                if (curr) {
                    ignore(curr);
                    remaining.splice(currentIndex, 1);
                    if (currentIndex >= remaining.length) currentIndex = Math.max(0, remaining.length - 1);
                    applyMarkers(editor, remaining);
                }
                break;
            case 'edit':
                if (curr && curr.element && curr.element.isConnected) {
                    highlightElement(editor, curr.element);
                    closePanel();
                    return;
                }
                break;
            case 'recheck':
                ignored.clear();
                remaining = audit();
                currentIndex = 0;
                applyMarkers(editor, remaining);
                break;
            case 'quickfix':
                if (curr) applyFix(curr, currentIndex);
                return;
        }
        render();
        focusCurrent();
    });

    // Drag – Panel per Header-Balken verschieben.
    const onDragStart = (ev: MouseEvent) => {
        const handle = (ev.target as HTMLElement).closest('[data-role="drag"]');
        if (!handle) return;
        if ((ev.target as HTMLElement).closest('[data-act="close"]')) return;
        ev.preventDefault();
        const rect = panel.getBoundingClientRect();
        const offX = ev.clientX - rect.left;
        const offY = ev.clientY - rect.top;
        // Von right/bottom auf left/top umstellen, damit Drag eindeutig ist.
        panel.style.right = 'auto';
        panel.style.bottom = 'auto';
        panel.style.left = rect.left + 'px';
        panel.style.top = rect.top + 'px';

        const onMove = (e: MouseEvent) => {
            const maxX = window.innerWidth - panel.offsetWidth - 4;
            const maxY = window.innerHeight - panel.offsetHeight - 4;
            const nx = Math.max(4, Math.min(maxX, e.clientX - offX));
            const ny = Math.max(4, Math.min(maxY, e.clientY - offY));
            panel.style.left = nx + 'px';
            panel.style.top = ny + 'px';
        };
        const onUp = () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
        };
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    };
    panel.addEventListener('mousedown', onDragStart);

    // Tastatur: Esc schließt; der Fokus bleibt nach dem Neuzeichnen auf derselben Schaltfläche
    panel.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape') {
            ev.preventDefault();
            ev.stopPropagation();
            closePanel();
            editor.focus();
        }
    });

    // Reposition bei Viewport-Resize, falls das Panel sonst rausläuft.
    window.addEventListener('resize', onResize);

    // Auto-Close wenn Editor entfernt wird.
    editor.once('remove', closePanel);

    render();
    document.body.appendChild(panel);
    activePanels.set(editorKey, panel);

    applyMarkers(editor, remaining);
    fireEvent('A11ycheckStart', { total: remaining.length });
    const start = panel.querySelector('[data-act="next"]:not(:disabled), [data-act="quickfix"], [data-act="recheck"]') as HTMLElement | null;
    if (start) start.focus({ preventScroll: true });
    setTimeout(focusCurrent, 80);
}

function runAndShow(editor: any): void {
    const body = editor.getBody();
    if (!body) return;
    const findings = runAudit(body as HTMLElement, editor);
    openReportDialog(editor, findings);
}

/* ==================================================================
 *  Plugin
 * ================================================================== */

const Plugin = (): void => {
    tinymce.PluginManager.add('for_a11y', (editor: any) => {

        editor.options.register('a11y_content_background', { processor: 'string', default: '#ffffff' });
        editor.options.register('a11y_content_color', { processor: 'string', default: '#222222' });

        // Markierungen gehören nie in den gespeicherten Inhalt
        editor.on('PreInit', () => {
            editor.serializer.addTempAttr('data-mce-a11y-mark');
            editor.serializer.addTempAttr('data-mce-a11y-active');
        });

        editor.addCommand('forA11yCheck', () => runAndShow(editor));

        // Beim Neusetzen von Content / Undo-Restore etwaige Marker-Reste entfernen
        editor.on('SetContent Undo Redo', () => {
            clearMarkers(editor);
        });
        editor.on('remove', () => {
            clearMarkers(editor);
        });

        editor.ui.registry.addIcon('for-a11y-icon',
            '<svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21Zm0 3.75a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM17.3 9.6a.75.75 0 0 0-.94-.5l-3.2.97c-.75.23-1.57.23-2.32 0l-3.2-.97a.75.75 0 0 0-.44 1.43l3.3 1v2.2l-1.75 4.5a.8.8 0 0 0 1.5.57L12 14.9l1.75 3.9a.8.8 0 0 0 1.5-.57l-1.75-4.5v-2.2l3.3-1c.4-.12.62-.54.5-.93Z"/></svg>'
        );

        editor.ui.registry.addButton('for_a11y', {
            icon: 'for-a11y-icon',
            tooltip: tr(editor, 'Barrierefreiheit prüfen', 'Check accessibility'),
            onAction: () => editor.execCommand('forA11yCheck')
        });

        editor.ui.registry.addMenuItem('for_a11y', {
            icon: 'for-a11y-icon',
            text: tr(editor, 'Barrierefreiheit prüfen…', 'Check accessibility…'),
            onAction: () => editor.execCommand('forA11yCheck')
        });

        /* Public API – vergleichbar mit dem kommerziellen a11ychecker.
         * Verwendung:
         *   tinymce.activeEditor.plugins.for_a11y.toggleaudit();
         *   const issues = tinymce.activeEditor.plugins.for_a11y.getReport();
         */
        return {
            getMetadata: () => ({
                name: 'FriendsOfREDAXO Accessibility Check',
                url: 'https://github.com/FriendsOfREDAXO/tinymce'
            }),
            toggleaudit: () => {
                runAndShow(editor);
            },
            /** Regeln für Einstellungsseiten */
            getRules: (): RuleInfo[] => rulesFor(editor),
            getReport: (): Finding[] => {
                const body = editor.getBody();
                if (!body) return [];
                return runAudit(body as HTMLElement, editor);
            }
        };
    });
};

export default Plugin;

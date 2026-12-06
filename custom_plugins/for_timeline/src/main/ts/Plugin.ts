/* ==================================================================
 *  Timeline plugin for TinyMCE (FriendsOfREDAXO)
 *  -------------------------------------------------------------
 *  Zeitleisten, Meilensteine und Veranstaltungsabläufe (Programm/Agenda)
 *  in mehreren Varianten – als normales, im Editor bearbeitbares HTML.
 *
 *    Toolbar / Menü:  for_timeline (Einfügen bzw. Variante ändern)
 *    Kontextleiste:   for_timeline_variant, for_timeline_add_before, for_timeline_add_after,
 *                     for_timeline_up, for_timeline_down, for_timeline_highlight,
 *                     for_timeline_remove_item, for_timeline_remove
 *    Commands:        forTimelineInsert, forTimelineVariant (value = Variante)
 *
 *  HTML-Format:
 *    <ol class="for-timeline for-timeline--agenda">
 *      <li class="for-timeline__item [for-timeline__item--highlight]">
 *        <p class="for-timeline__time">09:00</p>
 *        <p class="for-timeline__title">Opening</p>
 *        <p>Beliebiger Inhalt …</p>
 *      </li>
 *    </ol>
 *
 *  Frontend-CSS: assets/css/for_timeline.css (wird auch im Editor geladen,
 *  abschaltbar mit for_timeline_css: false oder eigene Adresse angeben).
 * ================================================================== */

declare const tinymce: any;

const LIST_CLASS = 'for-timeline';
const ITEM_CLASS = 'for-timeline__item';
const TIME_CLASS = 'for-timeline__time';
const TITLE_CLASS = 'for-timeline__title';
const HIGHLIGHT_CLASS = 'for-timeline__item--highlight';

type Variant = 'vertical' | 'alternating' | 'agenda' | 'horizontal' | 'compact';
const VARIANTS: Variant[] = ['vertical', 'alternating', 'agenda', 'horizontal', 'compact'];

/** Sprache des Editors (Option language), sonst die des Backends (<html lang>) */
const isGerman = (editor: any): boolean =>
    /^de/i.test(String(editor.options.get('language') || document.documentElement.lang || 'de'));

const tr = (editor: any, de: string, en: string): string => (isGerman(editor) ? de : en);

const variantLabel = (editor: any, variant: Variant): string => ({
    vertical: tr(editor, 'Zeitleiste (vertikal)', 'Timeline (vertical)'),
    alternating: tr(editor, 'Zeitleiste (wechselseitig)', 'Timeline (alternating)'),
    agenda: tr(editor, 'Programm / Ablauf', 'Schedule / agenda'),
    horizontal: tr(editor, 'Schritte (horizontal)', 'Steps (horizontal)'),
    compact: tr(editor, 'Kompakte Liste', 'Compact list'),
}[variant]);

/** Beispielzeilen je Variante (Zeit | Titel | Text) */
const sample = (editor: any, variant: Variant): string => {
    if ('agenda' === variant) {
        return tr(editor,
            '09:00 | Ankunft und Kaffee |\n09:30 | Begrüßung | Eröffnung durch die Veranstalter\n10:00 | Vortrag | Thema und Vortragende\n12:00 | Mittagspause |',
            '09:00 | Arrival and coffee |\n09:30 | Welcome | Opening by the organisers\n10:00 | Presentation | Topic and speakers\n12:00 | Lunch break |');
    }
    if ('horizontal' === variant) {
        return tr(editor,
            'Schritt 1 | Planung | Ziele festlegen\nSchritt 2 | Umsetzung | Maßnahmen durchführen\nSchritt 3 | Auswertung | Ergebnisse berichten',
            'Step 1 | Planning | Set the goals\nStep 2 | Implementation | Carry out the measures\nStep 3 | Review | Report the results');
    }
    return tr(editor,
        '2013 | Beschluss | Kurze Beschreibung\n2015 | Abkommen | Kurze Beschreibung\n2026 | Heute | Kurze Beschreibung',
        '2013 | Decision | Short description\n2015 | Agreement | Short description\n2026 | Today | Short description');
};

/** Leerer Absatz im Editor (Cursorposition), wird beim Speichern zu einem leeren Absatz */
const EMPTY = '<br data-mce-bogus="1">';

const escapeHtml = (text: string): string =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Ein Eintrag als HTML; leere Teile entfallen, ein Eintrag hat immer mindestens den Titel */
const itemHtml = (time: string, title: string, text: string, highlight = false): string => {
    let html = `<li class="${ITEM_CLASS}${highlight ? ' ' + HIGHLIGHT_CLASS : ''}">`;
    if (time) {
        html += `<p class="${TIME_CLASS}">${time === EMPTY ? EMPTY : escapeHtml(time)}</p>`;
    }
    html += `<p class="${TITLE_CLASS}">${title ? escapeHtml(title) : EMPTY}</p>`;
    if (text) {
        html += `<p>${escapeHtml(text)}</p>`;
    }
    return html + '</li>';
};

/** Zeilen „Zeit | Titel | Text“ in Einträge umwandeln; „!“ am Zeilenanfang hebt den Eintrag hervor */
const parseLines = (lines: string): string => lines
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
        const highlight = line.startsWith('!');
        const parts = (highlight ? line.slice(1) : line).split('|').map((part) => part.trim());
        if (1 === parts.length) {
            return itemHtml('', parts[0], '', highlight);
        }
        return itemHtml(parts[0], parts[1] || '', parts.slice(2).join(' | '), highlight);
    })
    .join('');

const variantOf = (list: Element): Variant => {
    for (const variant of VARIANTS) {
        if (list.classList.contains(`${LIST_CLASS}--${variant}`)) {
            return variant;
        }
    }
    return 'vertical';
};

const setVariant = (list: Element, variant: Variant): void => {
    VARIANTS.forEach((v) => list.classList.remove(`${LIST_CLASS}--${v}`));
    list.classList.add(`${LIST_CLASS}--${variant}`);
};

/** Adresse des Frontend-CSS: neben dem Plugin-Ordner (assets/scripts/tinymce/plugins/for_timeline → assets/css) */
const cssUrl = (editor: any): string => {
    const option = editor.options.get('for_timeline_css');
    if (false === option) {
        return '';
    }
    if ('string' === typeof option && '' !== option) {
        return option;
    }
    const base = String((tinymce.PluginManager.urls || {}).for_timeline || '');
    return base ? base.replace(/\/scripts\/tinymce\/plugins\/for_timeline\/?$/, '/css/for_timeline.css') : '';
};

const Plugin = (): void => {
    tinymce.PluginManager.add('for_timeline', (editor: any) => {
        editor.options.register('for_timeline_css', { processor: (value: unknown) => ({ valid: true, value }), default: '' });

        const listOf = (node?: Node | null): HTMLOListElement | null =>
            editor.dom.getParent(node || editor.selection.getNode(), `ol.${LIST_CLASS}`) as HTMLOListElement | null;
        const itemOf = (node?: Node | null): HTMLLIElement | null => {
            const li = editor.dom.getParent(node || editor.selection.getNode(), `li.${ITEM_CLASS}`) as HTMLLIElement | null;
            return li && li.parentElement && li.parentElement.classList.contains(LIST_CLASS) ? li : null;
        };
        const change = (fn: () => void): void => {
            editor.undoManager.transact(fn);
            editor.nodeChanged();
        };
        /** Cursor in einen Eintrag setzen: Platzhalter (leer/geschütztes Leerzeichen) wird beim Tippen ersetzt */
        const focusItem = (li: Element, first = false): void => {
            const target = (first ? li.firstElementChild : li.querySelector(`.${TITLE_CLASS}`)) || li.firstElementChild || li;
            editor.focus();
            editor.selection.setCursorLocation(target, '' === (target.textContent || '').trim() ? 0 : target.childNodes.length);
        };
        /** Nur der erste Absatz mit Zeit- bzw. Titelklasse behält sie (Enter, Einfügen erzeugen Kopien) */
        const normalizeItem = (li: Element | null): void => {
            if (!li) {
                return;
            }
            [TIME_CLASS, TITLE_CLASS].forEach((cls) => {
                Array.from(li.querySelectorAll(`:scope > .${cls}`)).slice(1).forEach((el) => {
                    el.classList.remove(cls);
                    if ('' === el.className) {
                        el.removeAttribute('class');
                    }
                });
            });
        };

        // --- CSS im Editor (dasselbe wie im Frontend) ---
        editor.on('init', () => {
            const url = cssUrl(editor);
            if (url) {
                editor.dom.loadCSS(url);
            }
        });

        // --- Schema: Klassen an ol/li/p erlauben (auch bei eingeschränkten valid_elements) ---
        editor.on('PreInit', () => {
            ['ol', 'li', 'p'].forEach((name) => {
                const rule = editor.schema.getElementRule(name);
                if (rule) {
                    rule.attributes.class = {};
                    rule.attributesOrder = rule.attributesOrder || [];
                    if (-1 === rule.attributesOrder.indexOf('class')) {
                        rule.attributesOrder.push('class');
                    }
                }
            });
        });

        // --- Enter im Eintrag: TinyMCE würde wie in einer Liste den ganzen Eintrag teilen ---
        //  - in einem Absatz: Absatz teilen, der neue Teil ist normaler Text (ohne Zeit-/Titelklasse)
        //  - in einem leeren letzten Absatz: neuer Eintrag danach (wie in Listen)
        //  Umschalt+Enter bleibt ein Zeilenumbruch.
        editor.on('keydown', (e: KeyboardEvent) => {
            if ('Enter' !== e.key || e.shiftKey || e.isComposing) {
                return;
            }
            const li = itemOf();
            const block = li ? editor.dom.getParent(editor.selection.getNode(), 'p', li) as HTMLElement | null : null;
            if (!li || !block || block.parentElement !== li) {
                return;
            }
            e.preventDefault();
            const empty = '' === (block.textContent || '').trim();
            const plain = !block.classList.contains(TIME_CLASS) && !block.classList.contains(TITLE_CLASS);
            if (empty && plain && !block.nextElementSibling && li.children.length > 1) {
                let fresh: HTMLElement | null = null;
                change(() => {
                    block.remove();
                    const tpl = editor.dom.create('div', {}, itemHtml(li.querySelector(`.${TIME_CLASS}`) ? EMPTY : '', '', ''));
                    fresh = tpl.firstElementChild as HTMLElement;
                    li.parentNode!.insertBefore(fresh, li.nextSibling);
                });
                if (fresh) {
                    focusItem(fresh, true);
                }
                return;
            }
            let next: HTMLElement | null = null;
            change(() => {
                if (!editor.selection.isCollapsed()) {
                    editor.selection.getRng().deleteContents();
                }
                const rng = editor.selection.getRng().cloneRange();
                rng.setEndAfter(block.lastChild || block);
                const rest = rng.extractContents();
                next = editor.dom.create('p');
                next!.appendChild(rest);
                if ('' === (next!.textContent || '').trim() && !next!.querySelector('img,iframe,video')) {
                    next!.innerHTML = EMPTY;
                }
                if ('' === (block.textContent || '').trim() && !block.querySelector('img,iframe,video')) {
                    block.innerHTML = EMPTY;
                }
                block.parentNode!.insertBefore(next!, block.nextSibling);
            });
            if (next) {
                editor.selection.setCursorLocation(next, 0);
                editor.nodeChanged();
            }
        });
        editor.on('PastePostProcess', () => editor.getBody().querySelectorAll(`li.${ITEM_CLASS}`).forEach((li: Element) => normalizeItem(li)));

        // --- Dialog: einfügen bzw. Variante ändern ---
        const openDialog = (): void => {
            const existing = listOf();
            const variants = VARIANTS.map((v) => ({ value: v, text: variantLabel(editor, v) }));
            const initialVariant: Variant = existing ? variantOf(existing) : 'vertical';
            const items: any[] = [{
                type: 'listbox',
                name: 'variant',
                label: tr(editor, 'Darstellung', 'Layout'),
                items: variants,
            }];
            if (!existing) {
                items.push({
                    type: 'textarea',
                    name: 'lines',
                    label: tr(editor, 'Einträge – je Zeile: Zeit | Titel | Text', 'Entries – one per line: time | title | text'),
                    maximized: false,
                }, {
                    type: 'htmlpanel',
                    html: '<p style="margin:0;color:#6b7280;font-size:12px">' + escapeHtml(tr(editor,
                        '„!“ am Zeilenanfang hebt einen Eintrag hervor (z. B. Pause). Alles lässt sich danach direkt im Text bearbeiten.',
                        'Start a line with “!” to highlight an entry (e.g. a break). You can edit everything in the text afterwards.')) + '</p>',
                });
            }
            let lastVariant: Variant = initialVariant;
            editor.windowManager.open({
                title: existing ? tr(editor, 'Zeitleiste bearbeiten', 'Edit timeline') : tr(editor, 'Zeitleiste / Ablauf einfügen', 'Insert timeline / schedule'),
                body: { type: 'panel', items },
                initialData: existing ? { variant: initialVariant } : { variant: initialVariant, lines: sample(editor, initialVariant) },
                buttons: [
                    { type: 'cancel', text: tr(editor, 'Abbrechen', 'Cancel') },
                    { type: 'submit', text: existing ? tr(editor, 'Übernehmen', 'Apply') : tr(editor, 'Einfügen', 'Insert'), primary: true },
                ],
                onChange: (api: any, details: any) => {
                    // Beispiel passend zur Variante, solange es nicht verändert wurde
                    if (existing || 'variant' !== details.name) {
                        return;
                    }
                    const data = api.getData();
                    if (data.lines.trim() === sample(editor, lastVariant).trim()) {
                        api.setData({ lines: sample(editor, data.variant) });
                    }
                    lastVariant = data.variant;
                },
                onSubmit: (api: any) => {
                    const data = api.getData();
                    const variant: Variant = -1 !== VARIANTS.indexOf(data.variant) ? data.variant : 'vertical';
                    if (existing) {
                        change(() => setVariant(existing, variant));
                    } else {
                        const body = parseLines(String(data.lines || '')) || itemHtml('', tr(editor, 'Titel', 'Title'), '');
                        editor.undoManager.transact(() => {
                            editor.insertContent(`<ol class="${LIST_CLASS} ${LIST_CLASS}--${variant}">${body}</ol><p></p>`);
                        });
                    }
                    api.close();
                },
            });
        };

        // --- Einträge bearbeiten ---
        const addItem = (after: boolean): void => {
            const li = itemOf();
            if (!li) {
                return;
            }
            const withTime = !!li.querySelector(`.${TIME_CLASS}`);
            let fresh: HTMLElement | null = null;
            change(() => {
                const tpl = editor.dom.create('div', {}, itemHtml(withTime ? EMPTY : '', '', ''));
                fresh = tpl.firstElementChild as HTMLElement;
                li.parentNode!.insertBefore(fresh, after ? li.nextSibling : li);
            });
            if (fresh) {
                focusItem(fresh, true);
                editor.nodeChanged();
            }
        };
        const moveItem = (down: boolean): void => {
            const li = itemOf();
            const other = li && (down ? li.nextElementSibling : li.previousElementSibling);
            if (!li || !other) {
                return;
            }
            const bookmark = editor.selection.getBookmark(2, true);
            change(() => {
                li.parentNode!.insertBefore(li, down ? other.nextSibling : other);
            });
            editor.selection.moveToBookmark(bookmark);
        };
        const removeItem = (): void => {
            const li = itemOf();
            if (!li) {
                return;
            }
            const list = li.parentElement!;
            const next = li.nextElementSibling || li.previousElementSibling;
            change(() => {
                li.remove();
                if (!next) {
                    removeList(list);
                }
            });
            if (next) {
                focusItem(next);
                editor.nodeChanged();
            }
        };
        /** Zeitleiste auflösen: Inhalte bleiben als Absätze erhalten */
        const removeList = (list: Element): void => {
            const doc = editor.getDoc() as Document;
            const frag = doc.createDocumentFragment();
            Array.from(list.querySelectorAll(`:scope > li`)).forEach((li) => {
                Array.from(li.childNodes).forEach((child) => {
                    if (child.nodeType === 1) {
                        (child as Element).classList.remove(TIME_CLASS, TITLE_CLASS);
                        if ('' === (child as Element).className) {
                            (child as Element).removeAttribute('class');
                        }
                        frag.appendChild(child);
                    } else if ((child.textContent || '').trim()) {
                        const p = doc.createElement('p');
                        p.appendChild(child);
                        frag.appendChild(p);
                    }
                });
            });
            list.parentNode!.replaceChild(frag, list);
        };

        editor.addCommand('forTimelineInsert', openDialog);
        editor.addCommand('forTimelineVariant', (_ui: any, value: any) => {
            const list = listOf();
            if (list && -1 !== VARIANTS.indexOf(value)) {
                change(() => setVariant(list, value));
            }
        });

        // --- Icons ---
        editor.ui.registry.addIcon('for-timeline',
            '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M7 3v18" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="7" cy="6" r="2.2" fill="currentColor"/><circle cx="7" cy="12" r="2.2" fill="#fff" stroke="currentColor" stroke-width="1.5"/><circle cx="7" cy="18" r="2.2" fill="#fff" stroke="currentColor" stroke-width="1.5"/><path d="M12 6h8M12 12h6M12 18h7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>');
        editor.ui.registry.addIcon('for-timeline-highlight',
            '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="10" rx="3" fill="currentColor" opacity=".25"/><path d="M8 12h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>');

        const inTimeline = (api: any) => {
            const handler = () => api.setEnabled(!!itemOf());
            handler();
            editor.on('NodeChange', handler);
            return () => editor.off('NodeChange', handler);
        };

        editor.ui.registry.addToggleButton('for_timeline', {
            icon: 'for-timeline',
            tooltip: tr(editor, 'Zeitleiste / Ablauf', 'Timeline / schedule'),
            onAction: openDialog,
            onSetup: (api: any) => {
                const handler = () => api.setActive(!!listOf());
                editor.on('NodeChange', handler);
                return () => editor.off('NodeChange', handler);
            },
        });
        editor.ui.registry.addMenuItem('for_timeline', {
            icon: 'for-timeline',
            text: tr(editor, 'Zeitleiste / Ablauf …', 'Timeline / schedule …'),
            onAction: openDialog,
        });

        editor.ui.registry.addMenuButton('for_timeline_variant', {
            icon: 'for-timeline',
            text: tr(editor, 'Darstellung', 'Layout'),
            tooltip: tr(editor, 'Darstellung der Zeitleiste', 'Timeline layout'),
            fetch: (callback: any) => {
                const list = listOf();
                const current = list ? variantOf(list) : null;
                callback(VARIANTS.map((v) => ({
                    type: 'togglemenuitem',
                    text: variantLabel(editor, v),
                    active: v === current,
                    onAction: () => editor.execCommand('forTimelineVariant', false, v),
                })));
            },
        });
        const button = (name: string, icon: string, de: string, en: string, action: () => void): void => {
            editor.ui.registry.addButton(name, { icon, tooltip: tr(editor, de, en), onAction: action, onSetup: inTimeline });
        };
        button('for_timeline_add_before', 'table-insert-row-above', 'Eintrag davor einfügen', 'Insert entry before', () => addItem(false));
        button('for_timeline_add_after', 'table-insert-row-after', 'Eintrag danach einfügen', 'Insert entry after', () => addItem(true));
        button('for_timeline_up', 'chevron-up', 'Eintrag nach oben', 'Move entry up', () => moveItem(false));
        button('for_timeline_down', 'chevron-down', 'Eintrag nach unten', 'Move entry down', () => moveItem(true));
        button('for_timeline_remove_item', 'table-delete-row', 'Eintrag löschen', 'Delete entry', removeItem);
        button('for_timeline_remove', 'remove', 'Zeitleiste auflösen (Text bleibt)', 'Remove timeline (keep the text)', () => {
            const list = listOf();
            if (list) {
                change(() => removeList(list));
            }
        });
        editor.ui.registry.addToggleButton('for_timeline_highlight', {
            icon: 'for-timeline-highlight',
            tooltip: tr(editor, 'Eintrag hervorheben (z. B. Pause)', 'Highlight entry (e.g. a break)'),
            onAction: () => {
                const li = itemOf();
                if (li) {
                    change(() => li.classList.toggle(HIGHLIGHT_CLASS));
                }
            },
            onSetup: (api: any) => {
                const handler = () => {
                    const li = itemOf();
                    api.setEnabled(!!li);
                    api.setActive(!!li && li.classList.contains(HIGHLIGHT_CLASS));
                };
                handler();
                editor.on('NodeChange', handler);
                return () => editor.off('NodeChange', handler);
            },
        });

        editor.ui.registry.addContextToolbar('for_timeline', {
            predicate: (node: Node) => !!itemOf(node),
            items: 'for_timeline_variant | for_timeline_add_before for_timeline_add_after for_timeline_up for_timeline_down | for_timeline_highlight for_timeline_remove_item | for_timeline_remove',
            position: 'node',
            scope: 'node',
        });

        return {
            getMetadata: () => ({
                name: 'FriendsOfREDAXO Timeline',
                url: 'https://github.com/FriendsOfREDAXO/tinymce',
            }),
        };
    });
};

export default Plugin;

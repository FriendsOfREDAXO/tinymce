/* Sprache: Deutsch bei language de*, sonst Englisch */

/** Sprache des Editors (Option language), sonst die des Backends (<html lang>) */
export const isGerman = (editor: any): boolean =>
    /^de/i.test(String(editor.options.get('language') || document.documentElement.lang || 'de'));

/** Text je nach Editorsprache: deutsch oder englisch */
export const tr = (editor: any, de: string, en: string): string => (isGerman(editor) ? de : en);

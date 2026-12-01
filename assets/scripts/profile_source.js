/**
 * Profiltext (Inhalt eines JS-Objekts ohne äußere Klammern) lesen und gezielt ändern.
 *
 * Eigenschaften werden an Ort und Stelle ersetzt, alles andere – Kommentare, Funktionen, Formatierung – bleibt
 * Zeichen für Zeichen stehen. Jede Änderung wird geprüft: lässt sich das Ergebnis nicht lesen oder ändert sich
 * eine andere Eigenschaft mit, bleibt der Text unverändert.
 */
(function (global) {
    'use strict';

    // Nach diesen Zeichen beginnt mit „/“ ein regulärer Ausdruck, sonst ist es eine Division
    var REGEX_BEFORE = '(,=:[!&|?{};+-*%<>~^';

    /** Ende eines Kommentars, einer Zeichenkette oder eines regulären Ausdrucks ab i – oder i, wenn dort nichts davon steht */
    function skip(src, i, previous) {
        var char = src[i], next = src[i + 1], end;
        if (char === '/' && next === '/') {
            end = src.indexOf('\n', i);
            return end === -1 ? src.length : end + 1;
        }
        if (char === '/' && next === '*') {
            end = src.indexOf('*/', i + 2);
            return end === -1 ? src.length : end + 2;
        }
        if (char === '"' || char === '\'' || char === '`') {
            for (end = i + 1; end < src.length; end++) {
                if (src[end] === '\\') { end++; } else if (src[end] === char) { return end + 1; }
            }
            return src.length;
        }
        if (char === '/' && (previous === '' || REGEX_BEFORE.indexOf(previous) !== -1)) {
            var inClass = false;
            for (end = i + 1; end < src.length && src[end] !== '\n'; end++) {
                if (src[end] === '\\') { end++; } else if (src[end] === '[') { inClass = true; } else if (src[end] === ']') { inClass = false; } else if (src[end] === '/' && !inClass) {
                    end++;
                    while (/[a-z]/i.test(src[end] || '')) { end++; }
                    return end;
                }
            }
        }
        return i;
    }

    /** Eigenschaften der obersten Ebene: [{key, start, valueStart, valueEnd, end}] – end zeigt hinter das Komma */
    function properties(src) {
        var list = [], i = 0;
        while (i < src.length) {
            // Leerraum, Kommas und Kommentare vor dem Schlüssel
            while (i < src.length) {
                if (/[\s,]/.test(src[i])) { i++; continue; }
                if (src[i] === '/' && (src[i + 1] === '/' || src[i + 1] === '*')) { i = skip(src, i, ','); continue; }
                break;
            }
            if (i >= src.length) { break; }
            var start = i, key;
            if (src[i] === '"' || src[i] === '\'') {
                i = skip(src, i, ',');
                key = src.slice(start + 1, i - 1);
            } else {
                while (i < src.length && /[\w$]/.test(src[i])) { i++; }
                key = src.slice(start, i);
            }
            while (/\s/.test(src[i] || '')) { i++; }
            if (!key || src[i] !== ':') { return null; } // Methodenkurzform, Spread … – nicht anfassen
            i++;
            while (/\s/.test(src[i] || '')) { i++; }
            var valueStart = i, depth = 0, previous = ':', valueEnd = i;
            while (i < src.length) {
                var jump = skip(src, i, previous);
                if (jump !== i) {
                    var isComment = src[i] === '/' && (src[i + 1] === '/' || src[i + 1] === '*');
                    if (!isComment) { previous = 'x'; valueEnd = jump; }
                    i = jump;
                    continue;
                }
                var char = src[i];
                if (char === ',' && depth === 0) { break; }
                if ('([{'.indexOf(char) !== -1) { depth++; } else if (')]}'.indexOf(char) !== -1) { depth--; }
                if (depth < 0) { return null; }
                if (!/\s/.test(char)) { previous = char; valueEnd = i + 1; }
                i++;
            }
            list.push({ key: key, start: start, valueStart: valueStart, valueEnd: valueEnd, end: src[i] === ',' ? i + 1 : i });
            i++;
        }
        return list;
    }

    /** Profil auswerten; null, wenn der Text kein gültiges Objekt ergibt */
    function parse(src) {
        try {
            return new Function('"use strict"; return ({' + String(src || '') + '\n});')();
        } catch (e) {
            return null;
        }
    }

    function fingerprint(value) {
        return JSON.stringify(value, function (key, v) {
            return typeof v === 'function' || v instanceof RegExp ? String(v) : v;
        });
    }

    /**
     * Eigenschaft setzen (code = JS-Ausdruck) oder mit null entfernen.
     * @returns {string|null} neuer Text, null wenn die Änderung nicht sicher möglich ist
     */
    function set(src, key, code) {
        src = String(src || '');
        var before = parse(src), list = properties(src);
        if (before === null || list === null) { return null; }
        var hits = list.filter(function (p) { return p.key === key; });
        // bei doppelten Schlüsseln gilt in JavaScript der letzte
        var hit = hits[hits.length - 1], result;
        if (hits.length > 1 && code === null) { return null; }
        if (hit && code !== null) {
            result = src.slice(0, hit.valueStart) + code + src.slice(hit.valueEnd);
        } else if (hit) {
            var from = hit.start, to = hit.end;
            // allein stehende Zeile ganz entfernen
            var lineStart = src.lastIndexOf('\n', from - 1) + 1;
            var lineEnd = /^\r?\n/.exec(src.slice(to, to + 2));
            if (/^\s*$/.test(src.slice(lineStart, from)) && lineEnd) { from = lineStart; to += lineEnd[0].length; }
            result = src.slice(0, from) + src.slice(to);
        } else if (code === null) {
            return src;
        } else if (list.length === 0) {
            result = key + ': ' + code + ',\n' + src;
        } else {
            // vor der ersten Eigenschaft: danach kann das Komma fehlen oder ein Kommentar stehen
            result = src.slice(0, list[0].start) + key + ': ' + code + ',\n' + src.slice(list[0].start);
        }
        var after = parse(result);
        if (after === null) { return null; }
        var keys = Object.keys(Object.assign({}, before, after));
        for (var i = 0; i < keys.length; i++) {
            if (keys[i] !== key && fingerprint(before[keys[i]]) !== fingerprint(after[keys[i]])) { return null; }
        }
        if (code === null ? key in after : fingerprint(after[key]) !== fingerprint(parse(key + ': ' + code)[key])) { return null; }
        return result;
    }

    global.TinyProfileSource = { parse: parse, properties: properties, set: set };
})(typeof window !== 'undefined' ? window : globalThis);

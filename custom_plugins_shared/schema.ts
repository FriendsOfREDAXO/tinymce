/**
 * Erlaubte Attribute eines Elements ergänzen, ohne die vorhandene Schema-Regel zu ersetzen.
 *
 * `schema.addValidElements('img[class|src]')` ersetzt die Regel vollständig: alle anderen Attribute
 * (width, style, title, id, data-* …) gehen beim Speichern verloren (Issue #191). Auch direktes Ändern der
 * Regel wäre falsch, weil TinyMCE die Standardregeln zwischen allen Editoren einer Seite teilt.
 */
export const extendElement = (schema: any, name: string, attributes: string[]): void => {
    const rule = schema.getElementRule(name);
    if (!rule) {
        schema.addValidElements(name + '[' + attributes.join('|') + ']');
        return;
    }
    const names = new Set<string>([...(rule.attributesOrder ?? []), ...attributes]);
    schema.addValidElements(name + '[' + Array.from(names).join('|') + ']');

    // Eigenschaften der bisherigen Regel übernehmen (Verhalten bei leeren Elementen, Muster wie data-*)
    const next = schema.getElementRule(name);
    ['removeEmpty', 'removeEmptyAttrs', 'paddEmpty', 'paddInEmptyBlock', 'attributesDefault', 'attributesForced', 'attributesRequired', 'outputName'].forEach((key) => {
        if (rule[key] !== undefined && next[key] === undefined) {
            next[key] = rule[key];
        }
    });
    if (rule.attributePatterns) {
        next.attributePatterns = [...(next.attributePatterns ?? []), ...rule.attributePatterns];
    }
    Object.keys(rule.attributes ?? {}).forEach((attr) => {
        // Details wie validValues/defaultValue behalten
        next.attributes[attr] = rule.attributes[attr];
    });
};

/**
 * FriendsOfREDAXO - TinyMCE Plugin: for_linkoptions
 *
 * Schalter für Link-Eigenschaften, z. B. „Als Button darstellen“ oder „Herunterladbar“ – wie die Link-Decorators
 * von CKEditor 5. Die Schalter erscheinen in einer Leiste am Link (Cursor in den Link setzen) und optional als
 * Menü-Button `for_linkoptions` in der Toolbar.
 *
 * Option `for_link_options` – eigene Schreibweise oder CKE5-Decorators (auch gemischt):
 *   for_link_options: [
 *     { name: 'button', label: 'Als Button darstellen', attributes: { class: 'uk-button uk-button-primary' } },
 *     { name: 'download', label: 'Herunterladbar', attributes: { download: 'file' } },
 *     { buttonlink: { mode: 'manual', label: 'Als Button', attributes: { class: 'btn' } } }   // CKE5
 *   ]
 * CKE5-Decorators mit `mode: 'automatic'` werden nicht übernommen (sie haben keinen Schalter).
 */
import { extendElement } from "../../../../../custom_plugins_shared/schema";

declare const tinymce: any;

const PLUGIN = "for_linkoptions";

interface LinkOption {
  name: string;
  label: string;
  icon?: string;
  classes: string[];
  attributes: Record<string, string>;
}

/** Bezeichnung des Menüs: deutsch bei language de*, sonst englisch */
const linkPropsLabel = (editor: any): string =>
  /^de/i.test(String(editor.options.get("language") || document.documentElement.lang || "de")) ? "Link-Eigenschaften" : "Link properties";

const FORBIDDEN = /^(href|on.*)$/i;

const toOption = (name: string, def: any): LinkOption | null => {
  if (!def || typeof def !== "object" || def.mode === "automatic") return null;
  const raw = { ...(def.attributes || {}) } as Record<string, any>;
  const classes = [raw.class, def.classes]
    .reduce<string[]>((all, v) => all.concat(Array.isArray(v) ? v : String(v ?? "").split(/\s+/)), [])
    .filter(Boolean);
  const attributes: Record<string, string> = {};
  Object.keys(raw).forEach((key) => {
    if (key !== "class" && !FORBIDDEN.test(key) && /^[a-z][\w:-]*$/i.test(key)) {
      attributes[key] = raw[key] === true || raw[key] === null ? "" : String(raw[key]);
    }
  });
  if (!classes.length && !Object.keys(attributes).length) return null;
  return {
    name: String(name).replace(/[^\w-]/g, "") || "option",
    label: String(def.label || name),
    icon: def.icon ? String(def.icon) : undefined,
    classes: Array.from(new Set(classes)),
    attributes,
  };
};

export const parseOptions = (value: any): LinkOption[] => {
  const list = Array.isArray(value) ? value : value && typeof value === "object" ? [value] : [];
  const out: LinkOption[] = [];
  list.forEach((entry: any, i: number) => {
    if (!entry || typeof entry !== "object") return;
    const found = entry.attributes || entry.classes
      ? [toOption(entry.name || "option" + i, entry)]
      : Object.keys(entry).map((key) => toOption(key, entry[key]));
    found.forEach((option) => {
      if (!option) return;
      const base = option.name;
      for (let n = 2; out.some((o) => o.name === option.name); n++) option.name = base + n;
      out.push(option);
    });
  });
  return out;
};

/** Alle Links der Auswahl, sonst der Link am Cursor */
const selectedLinks = (editor: any): HTMLAnchorElement[] => {
  const current = editor.dom.getParent(editor.selection.getNode(), "a[href]");
  if (current) return [current];
  if (editor.selection.isCollapsed()) return [];
  const range = editor.selection.getRng();
  return editor.dom.select("a[href]").filter((a: Node) => range.intersectsNode(a));
};

/** download gilt mit jedem Wert als gesetzt (CKE5 schreibt download="file"), andere Attribute nur mit genau dem Wert */
const isActive = (link: HTMLElement, option: LinkOption): boolean =>
  option.classes.every((c) => link.classList.contains(c)) &&
  Object.keys(option.attributes).every((key) =>
    key === "download" ? link.hasAttribute(key) : link.getAttribute(key) === option.attributes[key],
  );

const apply = (link: HTMLElement, option: LinkOption, on: boolean): void => {
  option.classes.forEach((c) => link.classList.toggle(c, on));
  if (!link.classList.length) link.removeAttribute("class");
  // setAttribute statt dom.setAttrib: dort löscht ein leerer Wert das Attribut (download)
  Object.keys(option.attributes).forEach((key) => (on ? link.setAttribute(key, option.attributes[key]) : link.removeAttribute(key)));
};

const toggle = (editor: any, option: LinkOption): void => {
  const links = selectedLinks(editor);
  if (!links.length) return;
  const on = !links.every((link) => isActive(link, option));
  editor.undoManager.transact(() => links.forEach((link) => apply(link, option, on)));
  editor.nodeChanged();
};

const bind = (editor: any, api: any, option: LinkOption | null): (() => void) => {
  const update = () => {
    const links = selectedLinks(editor);
    api.setEnabled(links.length > 0 && editor.mode.get() !== "readonly");
    if (option && api.setActive) api.setActive(links.length > 0 && links.every((link) => isActive(link, option)));
  };
  editor.on("NodeChange", update);
  update();
  return () => editor.off("NodeChange", update);
};

const register = (editor: any): void => {
  editor.options.register("for_link_options", { processor: (value: any) => ({ valid: value === null || typeof value === "object", value, message: "Must be an array or object." }), default: [] });
  const options = parseOptions(editor.options.get("for_link_options"));

  editor.ui.registry.addIcon(
    PLUGIN,
    '<svg width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M9 14l5-5M11 6.5l1-1a3.5 3.5 0 0 1 5 5l-1 1M12 16.5l-1 1a3.5 3.5 0 0 1-5-5l1-1"/><path d="M15 17h6M15 21h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  );

  options.forEach((option) => {
    editor.ui.registry.addToggleButton(PLUGIN + "_" + option.name, {
      ...(option.icon ? { icon: option.icon, tooltip: option.label } : { text: option.label }),
      onAction: () => toggle(editor, option),
      onSetup: (api: any) => bind(editor, api, option),
    });
  });

  const items = () =>
    options.map((option) => ({
      type: "togglemenuitem",
      text: option.label,
      onAction: () => toggle(editor, option),
      onSetup: (api: any) => {
        const links = selectedLinks(editor);
        api.setEnabled(links.length > 0);
        api.setActive(links.length > 0 && links.every((link) => isActive(link, option)));
        return () => undefined;
      },
    }));

  editor.ui.registry.addMenuButton(PLUGIN, {
    icon: PLUGIN,
    tooltip: linkPropsLabel(editor),
    fetch: (callback: any) => callback(items()),
    onSetup: (api: any) => bind(editor, api, null),
  });
  editor.ui.registry.addNestedMenuItem(PLUGIN, {
    icon: PLUGIN,
    text: linkPropsLabel(editor),
    getSubmenuItems: items,
    onSetup: (api: any) => bind(editor, api, null),
  });

  if (!options.length) return;

  editor.on("PreInit", () => {
    const names = new Set<string>();
    options.forEach((option) => Object.keys(option.attributes).forEach((key) => names.add(key)));
    if (options.some((option) => option.classes.length)) names.add("class");
    extendElement(editor.schema, "a", Array.from(names));
  });

  editor.ui.registry.addContextToolbar(PLUGIN, {
    predicate: (node: Node) => node.nodeName === "A" && (node as HTMLElement).hasAttribute("href") && editor.getBody().contains(node),
    items: options.map((option) => PLUGIN + "_" + option.name).join(" ") + " | link unlink openlink",
    position: "node",
    scope: "node",
  });
};

const Plugin = (): void => {
  if (typeof tinymce !== "undefined" && tinymce && tinymce.PluginManager) {
    tinymce.PluginManager.add(PLUGIN, (editor: any) => {
      register(editor);
      return { getMetadata: () => ({ name: "FriendsOfREDAXO Link Options", url: "https://github.com/FriendsOfREDAXO/tinymce" }) };
    });
  }
};

export default Plugin;

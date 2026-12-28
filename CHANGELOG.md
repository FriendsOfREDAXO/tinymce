Changelog
=========

Version 8.24.0
--------------

### Neu

* **cleanpaste bereinigt auch den Quellcode-Dialog:** Word-Reste (Words bedingte Kommentare mit `<xml>`, `<o:p>`, `Mso…`-Klassen, `mso-…`-Stile) werden jetzt auch entfernt, wenn HTML über den Quellcode-Dialog oder beim Laden in den Editor kommt. Entfernt werden nur Word-Fingerabdrücke: Outlook-Blöcke von E-Mail-HTML (`<!--[if mso]>…`, VML), eigene Klassen, Stile und Kommentare, leere Absätze des Autors und Text, der nur wie Markup aussieht, bleiben stehen. Rückgängig/Wiederholen und `insertContent()` anderer Plugins sind nicht betroffen. Beim Einfügen gilt weiter die vollständige Bereinigung.
* **Bereinigung beim Speichern:** Kommt Word-HTML an TinyMCE vorbei in die Datenbank (Import, alte Inhalte, andere Editoren), entfernt TinyMCE dieselben Word-Reste beim Speichern von Slices und YForm-Datensätzen (Textspalten, auch JSON-Inhalte wie Builder-Blöcke). Abschaltbar in den Einfügen-Einstellungen („Beim Speichern bereinigen“), aktiv nur zusammen mit „MS Office bereinigen“. Geändert wird nur per `UPDATE`.
* **Templates ausnehmen:** Slices ausgewählter Templates (z. B. Newsletter mit absichtlichen Outlook-Stilen) werden nie bereinigt – weder beim Speichern noch durch `tinymce:clean-office`.
* **Konsolenbefehl `tinymce:clean-office`:** bereinigt vorhandene Inhalte in Slices und YForm-Tabellen. `--dry-run` zeigt nur, was sich ändern würde, `--skip=<tabelle>` lässt Tabellen aus. Vorher eine Datenbanksicherung anlegen.

Version 8.23.0
--------------

### Vendor

* **TinyMCE 8.11.1 → 8.12.0**, Sprachpakete 26.12.21. Für Redakteure:
  * Das Format-Menü hat jetzt „Nummerierte Liste“ und „Aufzählung“. Mit `advlist` öffnen sie eine Auswahl der Listenstile.
  * Wechselt man zwischen Tippen und Löschen, entsteht ein eigener Rückgängig-Schritt.
  * Bei fehlender Breite oder Höhe hält der Bild-Dialog das Seitenverhältnis.
  * Autoresize passt die Höhe an, wenn sich die Höhe der Werkzeugleiste ändert, etwa beim ausklappenden „…“-Bereich.
  * CSS-Variablen in `style`-Attributen bleiben bei Enter erhalten.
  * Der Knopf `help` erscheint nur noch, wenn das Plugin `help` geladen ist.
  * Screenreader: Vorschläge in Adressfeldern werden als Liste angesagt, Farbregler als Schieberegler mit Wert.

### Fixes

* **Format-Menü ohne Beschriftung:** In Profilen mit Menüleiste stand über dem Format-Menü kein Text, nur ein kleiner Pfeil. Es heißt wieder „Format“ (übersetzt).

### Neu

* **Abgleich mit der freien TinyMCE-Version:** Alle 28 freien Plugins waren schon wählbar. Ergänzt wurden:
  * das Format-Menü mit „Nummerierte Liste“, „Aufzählung“ und Sprache wie im Standard-Menü von 8.12;
  * im Einfügen-Menü „Akkordeon“ und „Tabelle (Dialog)“;
  * in der Werkzeugliste `tableinsertdialog` (Tabelle mit Zeilen- und Spaltenzahl per Dialog) und `save`.

  Entfernt wurde der Menüeintrag `toc`, den es in der freien Version nicht mehr gibt. Dafür gibt es `for_toc`.
* **Schwebende Seitenleisten:** Im Profil-Designer unter „Seitenleisten“ lässt sich wählen, ob Seitenleisten von Plugins im Editor stehen oder als verschiebbares Fenster über der Seite schweben (`sidebar_type: 'static'` bzw. `'floating'`). Wie Plugins das nutzen, steht in der DEVS.md.

Version 8.22.4
--------------

### Vendor

* TinyMCE-Sprachpakete 26.12.7.

Version 8.22.3
--------------

### Vendor

* **TinyMCE 8.11.0 → 8.11.1** – Sicherheitskorrekturen: gespeichertes XSS über `iframe`-Adressen mit eingebetteter `data:`-URI behoben; Medien in `video`/`audio` umgehen `sandbox_iframes` und `convert_unsafe_embeds` nicht mehr; DOMPurify 3.5.0. Außerdem: Screenreader melden relative Links im Link-Dialog nicht mehr als ungültig; Enter mitten in einem Listenpunkt mit Unterliste löscht keinen Text mehr.
* `for_chars_symbols`: ausgelieferte Kopie (`custom_plugins/…/dist`) mit der Laufzeitdatei abgeglichen.

Version 8.22.2
--------------

### Fixes

* **Werkzeugleiste in eingeblendeten Bereichen:** Startet ein Editor in einem ausgeblendeten Bereich (zugeklappter Repeater-Eintrag, Reiter, Bedingungsfeld), lagen nach dem Einblenden alle Werkzeuge im „…“-Menü – vor allem in Safari, das die Größenänderung nicht meldet. Erst ein Verändern der Fenstergröße half. Der Editor ordnet die Leiste jetzt selbst neu, sobald sich seine Breite ändert.

Version 8.22.1
--------------

### Fixes

* **Update-Log:** Nach einem Update stand im Systemlog die alte Version („TinyMCE addon updated to v8.20.1“ beim Update auf 8.22.0), weil `$this->getVersion()` in der `update.php` noch die installierte Version liefert. Jetzt: „updated from v8.20.1 to v8.22.1“, die neue Version kommt aus der `package.yml` des neuen Pakets.

Version 8.22.0
--------------

### Neues Plugin: `for_timeline` – Zeitleisten und Veranstaltungsabläufe

Zeitleisten, Meilensteine, Prozessschritte und Programme (Agenda) als normales, im Editor bearbeitbares HTML – statt Layout-Tabellen, die auf Telefonen zu breit werden und von Screenreadern als Datentabelle vorgelesen werden.

* **Varianten:** Zeitleiste vertikal, wechselseitig (links/rechts einer Mittellinie), Programm/Ablauf (Zeitspalte links), Schritte horizontal, kompakte Liste. Wechselseitig und horizontal werden unter 768 px vertikal, das Programm unter 640 px einspaltig.
* **Einfügen per Dialog:** Variante wählen, Einträge zeilenweise als `Zeit | Titel | Text` (Beispiel passend zur Variante), `!` am Zeilenanfang hebt einen Eintrag hervor (z. B. Pause).
* **Kontextleiste im Eintrag:** Darstellung wechseln, Eintrag davor/danach, nach oben/unten, hervorheben, löschen, Zeitleiste auflösen (Text bleibt als Absätze).
* **Enter im Eintrag:** neuer Absatz im selben Eintrag (statt den Listeneintrag zu teilen), Enter in einem leeren letzten Absatz legt einen neuen Eintrag an; Umschalt+Enter bleibt ein Zeilenumbruch.
* **Format:** `<ol class="for-timeline for-timeline--agenda"><li class="for-timeline__item"><p class="for-timeline__time">…</p><p class="for-timeline__title">…</p><p>…</p></li></ol>` – semantische Liste, Inhalte frei formatierbar (Links, Fußnoten, Abkürzungen).
* **CSS:** `assets/css/for_timeline.css` für Frontend und Editor (wird im Editor automatisch geladen; Option `for_timeline_css: false` oder eigene Adresse). Farben und Maße über CSS-Variablen (`--for-timeline-accent`, `--for-timeline-line`, `--for-timeline-time-width` …), keine Abhängigkeit von UIkit/Bootstrap.
* Deutsch und Englisch nach Profilsprache wie die übrigen Plugins.

Version 8.21.0
--------------

### Sprache: alle Dialoge und Meldungen auch auf Englisch

Alle eigenen Plugins richten sich jetzt nach der Sprache des Profils (Option `language`, sonst Sprache des Backends): bei `de*` Deutsch wie bisher, sonst Englisch. Bisher galt das nur für `for_images` und `for_linkoptions`.

* **Editor-Plugins:** `for_video`, `for_oembed`, `for_a11y` (Regeln, Befunde, Schnellkorrekturen, Panel), `for_abbr`, `for_checklist`, `for_footnotes`, `for_htmlembed`, `for_markdown`, `for_toc`, `for_chars_symbols`, `mediapaste`, `snippets`, Telefonlink, Style-Sets und hierarchische Nummerierung – Dialoge, Schaltflächen, Kontextleisten, Auswahllisten (z. B. Ausrichtung, Breite, Seitenverhältnis), Tooltips, Menüeinträge, Hinweise und Fehlermeldungen.
* **Neue Inhalte in englischen Profilen:** Standardtitel des Inhaltsverzeichnisses „Contents“, Untertitel-Spur „Subtitles“/`en`, Längenangabe der HTML-Einbettung „characters“. Bestehende Inhalte bleiben unverändert.
* **Backend:** Profil-Assistent und Designer-Einstellungen (Gruppen, Hilfen, Voreinstellungen), Hinweise der Demo-Seite, Profil-Reparatur und CKEditor-5-Umwandlung kommen aus den Sprachdateien. Fehlende englische Schlüssel ergänzt.

### Fixes

* Neun Meldungen (Profil-Reparatur, Style-Set-Import und -Demo, CKEditor-5-Umwandlung) zeigten ein wörtliches `%s` statt des Werts (REDAXO erwartet `{0}`) – in allen Sprachen behoben.
* Drei Sprachschlüssel, die im Code verwendet wurden, fehlten ganz.
* Platzhalter der Farbzuordnung im Profil-Assistenten war fehlerhaft maskiert.

Version 8.20.2
--------------

### Fixes

* **`for_images` und `for_linkoptions` – Sprache:** Dialoge, Tooltips, Hinweise, Standard-Voreinstellungen und der Platzhalter der Bildunterschrift erscheinen auf Englisch, wenn das Profil (Option `language`) bzw. das Backend nicht Deutsch ist. Bei `language: de` bleibt alles wie bisher.

Version 8.20.1
--------------

### Fixes

* **`for_images` – Bildunterschriften:**
  * Die Bildunterschrift ist immer so breit wie das Bild, auch wenn das Theme `figure` als Block darstellt (vorher wurde sie auf das längste Wort zusammengeschoben).
  * Bildunterschriften an Bildern mit `class="image"` (z. B. aus CKEditor 5) sind beschreibbar; TinyMCE sperrt diese `figure`. Auch leer gespeicherte Bildunterschriften lassen sich wieder anklicken.
  * Löschen, Kopieren und Ausschneiden in der Bildunterschrift betreffen den Text, nicht mehr das ganze Bild.
  * Leere Bildunterschriften werden nicht gespeichert.
* **`for_images` – Hinweis:** `title="50 % · Links"` ist nur noch ein Hinweis im Editor und wird nicht mehr gespeichert; früher gespeicherte Hinweise werden beim Laden entfernt, eigene `title`-Angaben bleiben.
* **`for_images` – CKEditor-5-Import:** Beim erneuten Laden bekommt ein Bild mit Breiten-Voreinstellung keine zweite Voreinstellung (`width: 100%` am Bild galt als eigene Breite).

Version 8.20.0
--------------

### Features

* **Visueller Profil-Designer** auf der Profilseite:
  * Drei Reiter: **Funktionen & Einstellungen**, **Toolbar**, **Code** (Profiltext und Profil-Assistent). Neben den ersten beiden läuft die Live-Vorschau mit dem echten Editor samt Style-Sets, CSS und `setup` des Profils.
  * Toolbar aus Zeilen und Gruppen mit den echten Editor-Icons – per Ziehen, Klick oder Tastatur (Alt + ←/→, Entf) zusammenstellen.
  * Werkzeugkasten als einblendbares Feld am unteren Rand, mit Bereichen und Suche. Er wird aus dem installierten Editor gelesen und ist damit immer vollständig, auch für Plugins anderer AddOns.
  * Plugins und Toolbar bleiben stimmig: Hinzugefügte Werkzeuge schalten ihr Plugin ein, ein ausgeschaltetes Plugin nimmt seine Werkzeuge aus Toolbar, Schnellleisten und Kontextmenü mit – mit „Rückgängig“. Stellt ein anderes aktives Plugin das Werkzeug bereit, bleibt es stehen.
  * Alle Leisten an einer Stelle: Haupt-Toolbar, Quickbars (Textauswahl, leere Zeile, Bild), Tabellen-Leiste, Kontextmenü und das Menü „Einfügen“ – einzeln ein- und ausschaltbar, auf die Vorgabe rücksetzbar.
  * Alle Einstellungen des Profil-Assistenten als Formular, dazu Überschriften-Ebenen, Einfügen als Text und die Felder im Tabellen-Dialog (neu in TinyMCE 8.11). Eigene Werte aus dem Code werden angezeigt, aber nicht überschrieben.
  * Vorlagen „Minimal“, „Standard“, „Umfangreich“.
* Der Designer ändert **nur die betroffenen Eigenschaften** im Profiltext. Kommentare, Funktionen (`setup`, Callbacks) und eigene Optionen bleiben Zeichen für Zeichen erhalten; jede Änderung wird vorher geprüft. Profil-Assistent und Textfeld bleiben wie bisher und werden abgeglichen.

* **`for_a11y` erweitert** – 18 neue Prüfungen, u. a. Farbkontrast, Links ohne Ziel, fehlende Sprungziele, nichtssagende alt-Texte, Untertitel und Autoplay, leere Kopfzellen, Abkürzungen, Unterstreichung, Blocksatz, doppelte IDs. Fast jeder Befund hat einen Quickfix (z. B. Alt-Text-Dialog, Kopfzeile setzen, Ebene anpassen). Regeln im Profil-Designer einzeln abschaltbar. Panel per Tastatur bedienbar.

* **Neues Plugin `for_linkoptions`:** Schalter am Link, z. B. „Als Button darstellen“ oder „Herunterladbar“ – Ersatz für die Link-Decorators von CKEditor 5, deren Definition unverändert übernommen werden kann (`for_link_options`, siehe `FOR_PLUGINS.md`).
* Profil-Option `keep_empty_paragraphs: true`: leere Absätze am Anfang und Ende bleiben beim Laden und Speichern erhalten (Standard wie bisher: werden entfernt).

### Fixes

* **Browser fror beim Speichern ein:** Das Entfernen leerer Absätze am Ende brauchte bei vielen leeren Absätzen mitten im Text exponentiell lange.
* **`for_oembed`: Videos gingen beim Laden verloren** – `<oembed>` war nicht im Schema freigegeben, TinyMCE entfernte das Element. Betroffen waren auch Videos, die mit dem Plugin selbst eingefügt und später erneut bearbeitet wurden.
* **`for_images`: CKE5-Bilder ohne Breite** erhielten `width:100%`. Jetzt nur noch Bilder mit eigener Breite.
* **`for_a11y`: Quickfixes konnten Inhalte verlieren** – „Leere Absätze entfernen“ löschte Absätze, die nur ein Bild enthielten; „In Liste umwandeln“ hielt „3. März“ oder „z. B.“ für Listenpunkte und entfernte den Anfang; Links und Formatierungen gingen beim Umwandeln verloren. Behoben, und jeder Quickfix ist jetzt mit Rückgängig umkehrbar.
* `for_a11y`: Fehlalarme beseitigt (Vorschaubilder von Videos, Inhaltsverzeichnis, Fußnoten, `scope` bei einfacher Kopfzeile, fette Tabellenzellen, Überschriften mit beschriebenem Bild); Markierungen gelangen nicht mehr in den gespeicherten Inhalt; Ignoriertes bleibt nach einem Quickfix ignoriert.
* **Layout-Regeln** (`for_layout_rules_*`) waren im Profil-Assistenten und in der Doku vorhanden, wurden aber nie ausgeführt. Jetzt greifen sie – beim Einfügen und beim Speichern bearbeiteter Texte; nur geöffnete Texte bleiben unverändert. Ohne Eintrag im Profil ist jede Regel aus. **Bitte prüfen:** Profile, in denen die Regeln schon standen, wenden sie ab jetzt an.
* **`for_chars_symbols_disable_emoticons`** wirkt wieder (seit 8.7.0 ohne Funktion).
* **`toc_depth`, `toc_header`, `toc_class`** werden von `for_toc` für neu eingefügte Verzeichnisse übernommen; vorhandene behalten ihre Einstellungen. `toc_depth` ist die letzte Ebene (3 = bis h3).
* `contextmenu: false` bzw. leer schaltet das Kontextmenü auch dann ab, wenn Style-Sets aktiv sind.
* „Toolbar automatisch ausblenden“ als Option `toolbar_autohide: true` statt Code in `setup`.
* `for_a11y` hat ein eigenes Icon (Figur im gefüllten Kreis) – vorher war es dasselbe wie „Alt-Text bearbeiten“.
* Der Profil-Assistent überschreibt eine eigene `quickbars_insert_toolbar` nicht mehr.

Version 8.19.0
--------------

### Vendor

* **TinyMCE 8.9.3 → 8.11.0**, `tinymce-i18n` 26.9.28 → 26.11.2. Enthält die aktualisierte Bereinigung (DOMPurify 3.4.17, Sicherheit). Für Redakteure spürbar:
  * Listen: Verlassen einer Liste mit Enter übernimmt die Stile des Listenpunkts nicht mehr in den neuen Absatz; Fett/Kursiv lässt sich in verschachtelten Punkten wieder entfernen.
  * Tabellen: Text ging beim Ziehen eines Spaltenrands verloren – behoben; Zeilenumbruch in eingerückten Zellen behält den Einzug; die Breite einer Zelle passt jetzt die Nachbarspalte an, die Tabelle bleibt gleich breit.
  * `table_appearance_options` nimmt auch ein Objekt (`cellspacing`, `cellpadding`, `borderwidth`, `caption`) – `false` blendet einzelne Felder im Tabellen-Dialog aus, ohne vorhandene Werte zu löschen.
  * Barrierefreiheit: Der Editor-Rahmen hat in allen Browsern einen Titel (`iframe_aria_text`), auf macOS/iOS zusätzlich `role="textbox"`.
  * Bilder: Ein nicht lesbares Bild blockiert den Bild-Dialog nicht mehr.
* `for_markdown`: `markdown-it` aktualisiert (Neubau).

### Features

* **Mehr Schaltflächen im Profil-Assistenten:** Überschriften `h1`–`h6`, `blockquote`, `fontsizeinput`, `pastetext`, `cut`/`copy`/`paste`, `selectall`, `remove`, `newdocument`, `print`, `alignnone`, `unlink`, `openlink`, `wordcount`, `visualaid`, `tablerowprops` sowie Zeilen und Spalten ausschneiden, kopieren und einfügen. Sie gehören zum freien TinyMCE, fehlten aber in der Auswahl.

### Fixes

* **Formulare sprangen beim Laden nach unten (`for_footnotes`):** Das Plugin rief beim Laden `execCommand('mceAutoResize')` auf – das setzt den Fokus in den Editor, der Browser scrollt dorthin. Bei mehreren Editoren landete man beim letzten. Ohne Fußnoten im Text passiert jetzt nichts mehr; mit Fußnoten bleibt der Fokus, wo er war.
* **Attribute gingen beim Speichern verloren (#191):** `for_video`, `for_footnotes`, `for_toc` und `phonelink` ersetzten Schema-Regeln von TinyMCE, statt sie zu ergänzen. Betroffen waren `img` (`width`, `height`, `style`, `title`), `div` und `nav` (`id`, `title`), `a` (`id`, `download`, `hreflang`), `li` (`class`, `style`, `value`) und `sup` (`title`). Neuer gemeinsamer Helfer `custom_plugins_shared/schema.ts` (`extendElement()`).
* **Snippets ließen sich nicht einfügen (#196):** `e.dom.cloneNode is not a function`.

### CI

* rexstan nutzt einen eigenen MariaDB-Container (das Runner-Image bringt kein MySQL mehr mit).
* Das wöchentliche Vendor-Update scheiterte seit Oktober am Plugin-Build (`markdown-it` fehlte) und installiert jetzt auch die Abhängigkeiten der Plugins.
* Neuer Job „Build“ prüft Vendor- und Plugin-Build in jedem PR; Actions auf Node-24-Versionen aktualisiert.

Version 8.18.1
--------------

### Fixes

* **Bilder im Editor kopieren, ausschneiden, verschieben:** Ein Bild ließ sich nicht an eine andere Stelle im Text bringen – Strg/⌘+V tat nichts, Ziehen mit der Maus auch nicht.
  * `mediapaste` entfernte beim Einfügen jedes `<img>`, wenn das Einfügen von Bilddateien nicht erlaubt ist – auch Bilder der eigenen Website (Medienpool). Jetzt werden nur eingebettete Daten (`data:`, `blob:`) und Bilder fremder Websites entfernt.
  * `for_images` legte beim Kopieren/Ausschneiden das interne Editor-HTML (mit `data-mce-*`-Attributen) in die Zwischenablage; jetzt das bereinigte HTML über den Serializer.
  * `for_images`: Ziehen eines Bildes verschiebt die ganze `figure` (Ausrichtung, Breite, Bildunterschrift bleiben) vor den Absatz unter dem Mauszeiger – mit Rückgängig. Vorher zog der Browser nur das `<img>`, die `figure` ging verloren.

Version 8.18.0
--------------

### Features

* **`for_images`: CKEditor-5-Bilder werden übernommen (Plugin 1.2.0):** Beim Umstieg von cke5 auf TinyMCE gingen Ausrichtung und Breite von Bildern verloren. CKE5 speichert Inline-Bilder als `<p><img class="image-style-align-right image_resized" style="width:25%;">Text…</p>`. `for_images` packte das `<img>` beim Laden in eine leere `<figure>` vor den Absatz, Klasse und Breite blieben am `<img>` – der Text floss nicht mehr um das Bild. Jetzt wandern Ausrichtung und Breite auf die `figure` und werden auf die Presets des Profils abgebildet: `image-style-align-left/right/center` (und `image-style-side`, `image-style-block-align-*`) auf das passende `imagealign_presets`-Preset, `width:N%` auf das `imagewidth_presets`-Preset mit derselben Breite. Ohne passendes Breiten-Preset bleibt `style="width:N%"` an der `figure`. `image_resized` entfällt. Block-Bilder (`figure.image`) behalten ihre `figure` samt Klassen und `figcaption`. Der Import läuft beim Laden und beim Einfügen, erkennt CKE5-Markup wie `image_compat_warn` und lässt sich mit `image_cke5_import: false` abschalten. Neue Option `image_cke5_map` für eine feste Zuordnung CKE5-Klasse → Preset-Klasse. Ein Inline-Bild mitten im Absatz landet vor dem Absatz, der Text bleibt zusammen. Ist `image_compat_warn` aktiv, meldet der Hinweis jetzt, dass das Markup übernommen wurde. Beschreibung und Zuordnungstabelle in `FOR_PLUGINS.md`.
* **CKE5-Konverter für Style-Sets versteht die Style-Gruppen des cke5-AddOns:** Das cke5-AddOn speichert Style-Gruppen (`rex_cke5_style_groups`, Spalte `json_config`) als `[{"name": "Einleitung (Lead)", "element": "p", "classes": ["uk-text-lead"]}, …]`. Der Konverter (`lib/TinyMce/Utils/Cke5Converter.php`) erkannte nur Objekte mit `label` und meldete „Keine verwertbaren Styles erkannt“. Jetzt gilt `name` als Titel, und das `element` bestimmt das Format: Block-, Listen-, Tabellen-Elemente, `img`, `figure` und `a` werden zu `selector` (Klasse auf das markierte Element, wie im CKE5-Style-Plugin), `span`, `strong`, `mark` usw. zu `inline`. Kommagetrennte Klassen (`"a,b"`) werden aufgeteilt. Link-Decorators und `heading.options` werden wie bisher übersetzt.

### Fixes

* **Media-Manager-Type für Bild-URL wurde ignoriert:** Die Profil-Option `tinymce_media_type` (Profil-Assistent: „Media-Manager-Type für Bild-URL“) wurde gespeichert, die Bildauswahl aus dem Medienpool setzte aber immer `/media/tiny/<datei>`. Jetzt gilt der eingestellte Typ (Standard weiterhin `tiny`, leer = direkter `/media/<datei>`-Pfad).
* **`for_images`: verlinkte Bilder:** `<figure class="image"><a href><img></a></figure>` wurde beim Laden zu einer zweiten `figure` innerhalb des Links verschachtelt; `<p><a href><img></a>Text</p>` hinterließ zusätzliche leere Absätze. Ein Link, der nur das Bild umschließt, wandert jetzt mit in die `figure`: `<figure><a href><img></a></figure>`.
* **`for_images`: Bild in Inline-Formatierung** (`<p><strong><img></strong>…</p>`) wurde in eine `figure` innerhalb von `<strong>` gesetzt. Die `figure` steht jetzt vor dem Absatz.

Version 8.17.0
--------------

Finales Release. Enthält zusätzlich alle Änderungen aus 8.17.0-beta.1 (siehe unten).

### Vendor

* **TinyMCE 8.8.2 → 8.9.3**, `tinymce-i18n` 26.8.2 → 26.9.28. Enthält einen Security-Fix aus 8.9.3: Stored XSS im Media-Plugin über Event-Handler-Attribute (TINYMCE-14932). Aus 8.9.0: Sidebars lassen sich per Ziehen in der Breite ändern (neue Option `sidebar_width`), leerer `alt`-Text bei Bildern wird nicht mehr durch `role="presentation"` ersetzt, das Öffnen von Sidebars scrollt den Editor nicht mehr zum Cursor.

### Features

* **Eigene Plugins im Hilfe-Dialog:** Seit TinyMCE 8.9 listet der Tab „Plugins“ im Hilfe-Dialog alle aktiven Plugins anhand ihrer Metadaten. Bisher lieferten nur 4 der 17 mitgelieferten Plugins Metadaten. Jetzt erscheinen alle mit Namen und Link, etwa „FriendsOfREDAXO Footnotes“. `for_markdown` heißt dort nicht mehr nur `for_markdown`.

### Fixes

* **Snippet-Absicherung war nicht im ausgelieferten Plugin enthalten:** Der Fix aus #189 (Snippet-Inhalt vor dem Einfügen gegen das Editor-Schema parsen und serialisieren) stand nur im Quellcode. Das gebaute `snippets/plugin.min.js` war nicht neu erzeugt worden. Mit diesem Build ist er aktiv.
* **Geänderte Plugins kamen nach einem Update aus dem Browser-Cache:** Gespeicherte Profile (auch die mitgelieferten `full` und `demo`) enthalten in `external_plugins` die Plugin-URLs mit einem festen `?v=…` aus der Zeit ihrer Erstellung. Beim Zusammenführen in `base.js` gewannen diese URLs gegen die frisch registrierten. Zeigt eine Profil-URL auf dieselbe Plugin-Datei, wird jetzt die registrierte URL mit aktuellem Cache-Token verwendet. Abweichende, eigene Plugin-URLs im Profil haben weiterhin Vorrang.

* **`assets/generated/profiles.js` nicht mehr im Repository:** Die Datei wird zur Laufzeit nach `public/assets/addons/tinymce/generated/` erzeugt. Die eingecheckte Kopie stammte aus einer Entwicklungsinstanz und wurde bei jedem `assets:sync` mit den lokalen Profilen überschrieben. Sie steht jetzt in der `.gitignore`.

### Getestet

* MForm (Feld und Flex-Repeater inkl. neu hinzugefügter Items), MBlock (inkl. neuer Blöcke), YForm (Textarea mit `tiny-editor`) und bloecks (Slice kopieren und einfügen, eingefügten Slice bearbeiten), jeweils in Chrome und WebKit: Editoren starten, Eingaben werden gespeichert.

Version 8.17.0-beta.1
---------------------

### Features

* **`for_images`-Bildbreiten-/Ausrichtungs-Presets jetzt von anderen AddOns erweiterbar:** `imagewidth_presets`, `imagealign_presets` und `imageeffect_presets` kamen bisher ausschließlich aus dem profil-eigenen JSON im TinyMCE-Profil-Builder – ein AddOn wie ein CSS-Framework-Bundle hatte keine Möglichkeit, eigene Presets global anzubieten, ohne den Profil-Builder-Text jedes einzelnen Profils manuell zu editieren. `TINYMCE_GLOBAL_OPTIONS` (bereits vorhanden für `content_css`/`style_formats`) kennt jetzt zusätzlich diese drei Keys; `assets/scripts/base.js` mergt sie additiv (nach `class` dedupliziert, profil-eigene Presets gewinnen bei Namenskollision) in jedes Profil, analog zum bestehenden `style_formats`-Merge. Betrifft `lib/TinyMce/Provider/Assets.php` (neue Keys im Extension-Point-Subject) und `assets/scripts/base.js` (`mergePresetOption()`).

### Changed

* **`removeformat` in der Standard-Toolbar näher an `stylesets` positioniert:** stand bisher erst nach der kompletten Bold/Italic/Underline/…-Button-Gruppe, oft im „…“-Overflow verborgen – gerade bei einem umfangreichen, gruppierten Style-Set (z. B. viele Untermenüs wie „Größe“/„Farbe“) ist ein schnell erreichbarer Weg, eine angewendete Formatierung wieder loszuwerden, hilfreich. Jetzt direkt neben `styles`/`stylesets` in der Default-Toolbar-Reihenfolge. Betrifft nur die eingebaute Standard-Toolbar-Liste (`lib/TinyMce/Provider/Assets.php`); individuell im Profil-Builder gespeicherte Toolbar-Konfigurationen sind davon unberührt.

### Docs

* `TINYMCE_GLOBAL_OPTIONS` in `DEVS.md` um die drei neuen `imagewidth_presets`/`imagealign_presets`/`imageeffect_presets`-Keys inkl. Beispiel-Code ergänzt.

Version 8.15.0
---------------

> **Voraussetzung: [MediaPlace](https://github.com/FriendsOfREDAXO/mediaplace) ≥ 2.0.0.** Wer MediaPlace einsetzt, sollte vor diesem Update auf Version 2.0.0 oder neuer aktualisieren (siehe "Fixes" unten) – mit einer älteren MediaPlace-Version wird das Overlay sonst nicht mehr erkannt und es öffnet sich wieder der klassische Medienpool-Popup.

### Features

* **ALT-Text-Übernahme unterstützt jetzt MediaPlace-eigenes ALT-Feld und mehrsprachige Metainfo-Felder:** Der Bild-Einfügedialog übernahm bisher nur den klassischen `med_alt`-Wert. Nutzt jetzt zusätzlich das MediaPlace-eigene ALT-Feld (`med_json_data`, Widget-Typ "alt") sowie mehrsprachige Metainfo-Felder über das Addon [metainfo_lang_fields](https://github.com/FriendsOfREDAXO/metainfo_lang_fields). Ist die aktuelle Struktursprache bekannt (`clang` in der URL), wird sie automatisch verwendet; existieren mehrere Sprachversionen ohne bekannten Sprachkontext (z.B. außerhalb der Struktur), erscheint vor dem Übernehmen eine kompakte Sprachauswahl. Betrifft `lib/api_tinymce_media_meta.php` (Endpoint `rex-api-call=tinymce_media_meta`, neuer `clang`-Parameter) und `assets/scripts/base.js` (`rex5_picker_function`). Identische Auflösungslogik wie im cke5-Addon.

### Fixes

* **MediaPlace-Erkennung nutzte noch das alte globale JS-Objekt `MP3`:** `window.rex5MediaplaceBridge` in `assets/scripts/base.js` prüfte auf `MP3.open()`/`MP3.openFile()`, MediaPlace hat sein globales Overlay-Objekt seit Version 2.0.0 aber in `MP` umbenannt. Dadurch öffnete sich bei aktuellem MediaPlace wieder der klassische Medienpool-Popup statt des Overlays. Auf `MP` aktualisiert.

Version 8.14.1
---------------

### Fixes

* **MediaPlace-Bildauswahl erzwingt Dateityp wieder hart:** Der Bild- und Medien-Einfügedialog schränkte im klassischen Medienpool-Popup die Auswahl fest auf bestimmte Endungen ein (z.B. nur jpg/png/gif/... fürs Bild-Einfügen, nur mp4/mpeg für Medien) – bei aktivem MediaPlace ging diese Einschränkung verloren, da nur der Start-Tab gesetzt wurde. Nutzt jetzt MediaPlaces neue `allowedExtensions`-Option (MediaPlace ≥1.3.6), die die Auswahl wieder hart durchsetzt statt nur einen Tab vorzuschlagen.

Version 8.14.0
---------------

### Features

* **Added support for MediaPlace:** Bild/Medien-Auswahl (Einfügen, "Austauschen aus Medienpool", "Zeige Medium im Medienpool") nutzt automatisch das [MediaPlace](https://github.com/FriendsOfREDAXO/mediaplace)-Addon statt des klassischen Medienpool-Popups, sobald es installiert und aktiv ist – rein feature-detected über eine gemeinsame Bruecke (`window.rex5MediaplaceBridge` in `assets/scripts/base.js`), keine harte Abhängigkeit dieses Addons auf MediaPlace. Ohne MediaPlace bleibt das bisherige Verhalten unverändert.
* Betrifft `base.js` (Bild-/Medien-Einfügedialog), `for_images` ("Austauschen aus Medienpool" delegiert an den Standarddialog, "Zeige Medium im Medienpool" öffnet direkt das Detail-Panel) sowie `for_video` (Quelle/Poster-Auswahl im Video-Dialog, mit passendem Typ-Filter).

Version 8.13.0
---------------

### Features

* **Globale Paste-Steuerung für Bilder:** In den Einstellungen gibt es jetzt die Option „Bilder beim Einfügen erlauben“. Ist sie deaktiviert, werden Bild-Pastes grundsätzlich unterdrückt (auch aus Word/Google Docs).
* **Paste-Verhalten je Profil übersteuerbar:** Zusätzlich zur globalen Einstellung kann pro Profil festgelegt werden, ob Bilder per Copy/Paste erlaubt oder blockiert sind. Damit lassen sich z. B. strikte Redaktionsprofile und offene Demo-/Admin-Profile parallel betreiben.
* **Profilbezogener Upload-Ordner:** In der Profilbearbeitung kann optional eine abweichende Mediapool-Kategorie gesetzt werden. Ohne Auswahl greift weiterhin die globale Kategorie aus den Einstellungen.

### Änderungen

* `media_upload_settings` um `paste_images_enabled` erweitert (Default: `false`).
* Profile können `mediapaste_allow_image_paste` setzen und damit die globale Paste-Regel gezielt pro Profil übersteuern.
* `mediapaste` respektiert jetzt sowohl den globalen Schalter als auch den Profil-Override `mediapaste_default_category`.
* `mediapaste` konvertiert BMP-Clipboard-Bilder vor dem Upload best effort nach PNG (statt nur Dateiendungen umzubenennen), damit webtaugliche Bildformate im Mediapool landen.
* Update-Migration ergänzt: Legacy-Felder (`mediatype`, `mediacategory`, `upload_default`) werden beim Update einmalig in die Profil-Konfiguration (`profile`) überführt, sofern dort noch keine entsprechenden Keys gesetzt sind.
* Import-/Programmier-API ist jetzt JSON-first: Legacy-Felder aus älteren Payloads werden beim Import weiterhin akzeptiert und in `profile` gemappt.
* Sprachkeys für `de_de`, `en_gb`, `sv_se` ergänzt.

### Dependency-Check

* TinyMCE-Registry geprüft (Stand Release 8.13.0): **8.8.2**.
* TinyMCE i18n auf **26.8.2** aktualisiert (`^26.7.13` → `^26.8.2`).
* Für TinyMCE selbst kein Vendor-Update erforderlich, da bereits auf dem neuesten Stand.

Version 8.12.0
---------------

### Features

* **Profil-Assistent: Listenstile jetzt mit Picker/Pills statt Freitext konfigurierbar.** Die Optionen `advlist_number_styles` und `advlist_bullet_styles` nutzen jetzt denselben Workflow wie die anderen Toolbar-/Menü-Selektoren (Suche, Add/Remove, Drag-and-drop-Sortierung, Alles-leeren).
* **Konsistentes Laden bestehender Profile für Listenstile:** Bereits gespeicherte `advlist_*`-Werte werden beim Öffnen korrekt in die neue Auswahl-UI übernommen und synchron als Konfigurationswert serialisiert.

**Änderungen:**
- TinyMCE: `^8.7.0` → `8.8.2`
- TinyMCE i18n: `^26.6.8` → `26.7.13`
- `package.json` aktualisiert
- `pnpm-lock.yaml` aktualisiert
- Neue Assets wurden gebaut und committet

Version 8.11.0
---------------

### Features

* **Profil-Assistent: Tabellen-Toolbar jetzt wie andere Toolbars konfigurierbar.** Die Option `table_toolbar` wurde von Freitext auf den bekannten Pill-/Picker-Workflow umgestellt (klickbare Auswahl, Suche, Drag-and-drop-Sortierung, Entfernen/Alles-leeren).
* **Tabellenoptionen im Profil-Assistent ergänzt:** `table_toolbar`, `table_appearance_options`, `table_advtab`, `table_row_advtab`, `table_cell_advtab` sind jetzt direkt im UI steuerbar und werden beim Laden bestehender Profile korrekt übernommen.
* **Mehr Tabellen-Aktionen im Assistenten auswählbar:** u. a. `tablecellprops`, `tablecellvalign`, Merge/Split, Header-Optionen sowie weitere Table-Buttons für Toolbar- und Insert-Menü-Auswahl.
* **Demo-Profil erweitert:** Standardmäßig aktivierte Tabellen-Optionen für eine sofort nutzbare Tabellenbearbeitung im Demo-Setup.

Version 8.10.9
---------------

### Update

* TinyMCE Vendor auf **8.7.0** aktualisiert (`assets/vendor/tinymce`).
* Sprachpaket `tinymce-i18n` auf **26.6.8** aktualisiert.

### Prüfung

* Build-Pipeline (`pnpm run build`) inklusive Vendor-Copy und Asset-Sync erfolgreich durchgelaufen.
* Keine Merge-Konflikte durch das Vendor-Update; Änderungen betreffen erwartungsgemäß die Upstream-TinyMCE-Dateien.
* Relevante Upstream-Fixes aus 8.7.0 enthalten, u. a. für Bild-DnD (`width`/`height`), Dark-Mode-Link-Fokus und Selektions-/Listenverhalten.

Version 8.10.8
---------------

### Fixes

* **Issue #180 – Editor-Padding reduziert:** Das globale `content_style` setzt den Body-Abstand im Editor nun auf `6px` statt `10px`. Dadurch wirkt der Editor standardmäßig kompakter, ohne bestehende Profile oder Plugin-Optionen zu brechen.

Version 8.10.7
---------------

### Update

* TinyMCE auf **8.6.0** aktualisiert (inkl. aktualisierter Vendor-Assets).

### Kompatibilität

* Deprecated API-Nutzung bereinigt:
  * `editor.fire(...)` wurde auf `editor.dispatch(...)` umgestellt.
  * `selection.setContent(...)` wurde auf `editor.insertContent(...)` umgestellt.
* Build und Live-Asset-Sync geprüft; Link-Flow (`target`/`rel`) bleibt stabil.

Version 8.10.6
---------------

### Fixes

* **Link-Attribute bleiben erhalten (target/rel/title):** Mehrere Plugin-Schema-Regeln wurden so korrigiert, dass `a`-Attribute nicht mehr auf eine zu kleine Menge reduziert werden. Betroffen waren insbesondere `for_footnotes` (inkl. Legacy-`footnotes`-Dist-Artefakte) und `phonelink`.
* **Plugin-first-Fix statt globalem Workaround:** Die Korrektur liegt jetzt in den betroffenen Plugins selbst, damit `target="_blank"`, `rel="nofollow"` und `title` beim Serialisieren (`getContent`) stabil erhalten bleiben.
* **Verifiziert im Editor-Flow:** Link-Dialog-Auswahl wird korrekt in den finalen HTML-Output übernommen; bei `_blank` wird `noopener` wie vorgesehen ergänzt.

Version 8.10.5
---------------

### Fixes

* **Issue #175 – Absolute URLs (Protokoll + Domain) bei Mediapool-Links:** Neue Default-Profile setzen jetzt `convert_urls: false`. Zusätzlich greift in `base.js` ein Default-Guard: setzt ein Profil `convert_urls` nicht explizit, wird es auf `false` erzwungen. Damit bleiben aus dem Mediapool eingefügte URLs wie `/media/datei.pdf` verbatim erhalten und werden nicht mehr durch TinyMCEs URL-Konvertierung zu `https://domain.test/media/datei.pdf` umgeschrieben – **bestehende Profile profitieren ohne manuelle Änderung**. Der Profil-Assistent setzt die Option ebenfalls per Default auf `false` und enthält einen erklärenden Hinweis. Profile, die das wirklich brauchen, können weiterhin explizit `convert_urls: true` setzen.
* **linkmap.js:** `selectLink()` feuert den `rex:selectLink`-jQuery-Event jetzt korrekt via `opener.jQuery(window).trigger(...)` und nutzt damit den Callback-Pfad aus `base.js`. Bisher wurde das Event zwar erzeugt, aber nie ausgelöst – stattdessen wurde das TinyMCE-Dialog-Input direkt per `getElementsByClassName('tox-textfield')[0].value` beschrieben (DOM-Hack, brüchig bei TinyMCE-Updates).
* **`link_assume_external_targets: 'https'` als Folgefehler zu #175:** Das Link-Plugin von TinyMCE 8 präfixt URLs ohne erkanntes Schema stillschweigend mit `https://`. Für Mediapool-Pfade wie `/media/datei.pdf` entstand dadurch nach „Speichern" im Link-Dialog die kaputte URL `https:///media/datei.pdf` (leerer Host). Fix: Default-Guard in `base.js` (`link_assume_external_targets: false`, sofern nicht explizit gesetzt), Seed-Profile umgestellt, Profil-Assistent erzeugt die Option nicht mehr (das harmlose `link_default_protocol: 'https'` bleibt erhalten).
* Dank an [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent) für den Hinweis und die Implementierungsskizze in [#176](https://github.com/FriendsOfREDAXO/tinymce/pull/176).

Version 8.10.4
---------------

* Update TinyMCE auf Version 8.5.1 ([#173](https://github.com/FriendsOfREDAXO/tinymce/pull/173), @github-actions[bot]).
* Update `Profiles.php` ([#174](https://github.com/FriendsOfREDAXO/tinymce/pull/174), [@dtpop](https://github.com/dtpop)).

Version 8.10.3
---------------

### Fixes

* **for_images:** „Aus Mediapool austauschen“ – Swap-Button delegiert jetzt an `mceImage` und nutzt damit den Standard-`file_picker_callback`.
* **Issue #171:** Deaktivierte `for_*`-Plugins werden nicht mehr initialisiert. `base.js` filtert `external_plugins` jetzt gegen die `plugins:`-Liste des Profils.

### Profil-Assistent

* Pluginliste ↔ Optionen sind jetzt bidirektional gekoppelt: `for_images` deaktivieren entfernt automatisch den Bildbreiten-Block; `autoresize`-Checkbox ↔ `autoresize`-Plugin synchron.
* **Auto-Hide Toolbar** neu implementiert: Menü/Toolbar/Statusleiste klappen via CSS `:focus-within`/`:hover` ein/aus statt per fragilem Inline-`display:none`. Status wird beim Reload korrekt erkannt.
* Sub-Bereich „Bild- und FOR Images Einstellungen“ umbenannt (vorher „Bildbreiten“).
* Schritt 1 kompakter gruppiert: Menüleiste + Auto-Hide Toolbar in einer Zeile, URL/Encoding in einer statt zwei Zeilen, einheitliche Bar-Style-Gruppentitel mit Light/Dark-Mode-Support.

### Build-Pipeline

* Custom-Plugins werden nur noch nach `assets/scripts/tinymce/plugins/` gebaut; `assets/vendor/tinymce/` ist ab sofort reserviert für upstream TinyMCE. `clean-build.js` räumt Altlasten. Details in `DEVS.md`.

### Intern (`for_images`)

* `Plugin.ts` entrümpelt: einheitliche Klassenbereinigung über `cleanupFigureClasses`, einfacher Traversal in `normalizeFigures`, Cut/Copy/Delete-Handler durch zwei Helper konsolidiert (~40 Zeilen weniger, gleiches Verhalten).

### Docs

Überarbeitet und besser strukturiert 

Version 8.10.2
---------------

### cleanpaste: Optionales Bereinigen interner Pastes

* Neue Option **„Auch interne Pastes bereinigen“** (`clean_internal_paste`, Default `false`) in den Paste-Settings.
* Bisheriges Verhalten bleibt Standard: Copy/Paste innerhalb desselben Editors wird nicht bereinigt, damit Style-Sets, Snippets und bewusst gesetzte Inline-Formate (z. B. eingefärbte Schrift) erhalten bleiben.
* Mit aktivierter Option werden auch interne Pastes durch die normale `cleanpaste`-Pipeline geschickt – z. B. verliert eine kopierte eingefärbte Passage beim erneuten Einfügen ihre Inline-Styles (sofern `Inline-Styles entfernen` aktiv ist).
* Lang-Keys für `de_de`, `en_gb` und `sv_se` ergänzt.

### Span-Inline-Styles (Farbe) bleiben beim Speichern erhalten

* TinyMCE 8 reduziert das `<span>`-Schema serverseitig auf `[class|title]`, wodurch Inline-Styles wie `style="color:…"` beim Serialisieren entfernt wurden.
* Neu: In `assets/scripts/base.js` wird das Span-Schema in `PreInit` **und** `init` defensiv um `style|id|lang|dir|data-mce-*` ergänzt (`editor.schema.addValidElements(...)`), sodass Plugin-Reduktionen unsere Regel nicht mehr überschreiben.
* `for_footnotes` und `for_video` ergänzen ihre Span-Schema-Regeln jetzt **additiv** (`span[class|style|title|id|lang|dir|data-mce-*]`) statt das Schema auf `[class|title]` zu reduzieren.

### Ladeoptimierung: `quote` und `link_yform` registrieren sich wieder zuverlässig

* Die plugin-eigenen `build.js`-Skripte von `quote` und `link_yform` bündelten bisher `src/main/ts/Plugin.ts` als Entry-Point. Plugin.ts exportiert in der TinyMCE-Konvention jedoch nur die Setup-Funktion (`export default (): void => { … }`) – `tinymce.PluginManager.add(...)` wurde damit nie aufgerufen.
* Entry-Point in beiden `build.js` auf `src/main/ts/Main.ts` umgestellt (ruft `Plugin()` korrekt auf). Die kaputten vorgebauten `dist/`-Artefakte wurden entfernt und neu erzeugt.
* `scripts/build-plugins.js` priorisiert im Fallback-Pfad jetzt `Main.ts` vor `Plugin.ts`, damit dieser Fehler bei neuen Plugins nicht erneut auftritt.

Version 8.10 (in development)
-------------------------------

### Hardcoded Texte und Sprachdateien bereinigt

* [Tobias Krais](https://github.com/FriendsOfREDAXO/tinymce/commit/47c106d873ecb7993ef4898cf20f9e0e0c7e2b7c) hat die Unterstützung für Subfolder verbessert.
* Lotte hat die Übersetzungen ergänzt und die Sprachdateien auf den aktuellen Stand gebracht.
* Die Laufzeitkopie unter `public/assets/addons/tinymce/scripts/base.js` wurde mit den aktuellen Text-/Label-Änderungen nachgezogen.

### Profil-Assistent: Color-Mapping für Farbauswahl erweitert

* Der Profil-Assistent unterstützt jetzt `color_map_raw` und `color_cols` direkt im UI (inkl. Demo-Mapping für schnelle Tests).
* Neu: Visueller Mapping-Editor mit Farbe/Label-Zeilen, Live-Sync zum JSON-Textarea und Roundtrip beim Laden bestehender Profile.
* Neu: Option `custom_colors` ist im Assistenten steuerbar, damit die freie Farbeingabe im TinyMCE-Farbpicker gezielt deaktiviert werden kann.
* `color_map_raw`, `color_cols` und `custom_colors` sind als verwaltete Keys eingebunden und bleiben beim Generieren konsistent.

### Link-Widget: Telefonlinks direkt im Core-Dialog verbessert

* Das dedizierte `phonelink`-Plugin wird nicht mehr aktiv registriert; der normale TinyMCE-Linkdialog ist wieder der zentrale Einstiegspunkt.
* Für Alt-Profile werden veraltete `phonelink`-Einträge defensiv aus Plugin-Liste, `external_plugins`, Toolbar, Contextmenü und Menüdefinitionen entfernt.
* Der Core-Link-Flow bleibt bewusst konservativ: Nur explizite `tel:`-Werte werden bereinigt, reine Nummern werden nicht automatisch umgewandelt (wichtig für numerische REDAXO-IDs).
* Neu: Als expliziter Opt-in stehen `phonelink` (Toolbar-Button mit Telefonsymbol) und der Menüeintrag „Telefonlink“ bereit; damit lassen sich Telefonlinks gezielt ohne Nummern-Automatik einfügen.
* Runtime- und Source-Assets wurden für den Profile-Assistant-Workflow synchronisiert, um Abweichungen zwischen `redaxo/src` und `assets/addons` zu vermeiden.

### for_footnotes: Initiales Sync-/Resize-Verhalten stabilisiert

* Für `for_footnotes` wurde ein gemeinsamer `syncAndResize`-Pfad ergänzt, der nach dem Synchronisieren der Fußnoten explizit `nodeChanged`, `mceAutoResize` und `ResizeEditor` auslöst.
* Der Sync reagiert jetzt zusätzlich auf `input`, `cut` und `LoadContent` (neben `KeyUp`, `Undo`, `Redo`, `SetContent`), damit Layout- und Höhenänderungen früher greifen.
* Beim `init` werden gestaffelte Nachläufe (`scheduleSync`/`syncAndResize`) ausgeführt, damit vorhandene Fußnoten im initial geladenen HTML den Editorzustand bereits vor dem ersten Fokus korrekt beeinflussen.

### for_a11y: Quickfixes direkt im Befund-Panel integriert

* Das `for_a11y`-Panel unterstützt jetzt kontextbezogene Quickfix-Aktionen direkt am jeweiligen Befund (statt nur „Ignorieren“/„Element bearbeiten“).
* Neu ist eine modulare Quickfix-Registry pro Regel-ID (`rule id -> handler`), damit weitere Autofixes später ohne Umbau der Panel-Logik ergänzt werden können.
* Für folgende Befundtypen sind Quickfixes integriert:
  * `list-fake`: Absatz mit manuell getippter Aufzählung wird in eine echte Liste umgewandelt.
  * `list-single-item`: Liste mit nur einem Eintrag wird in einen normalen Absatz umgewandelt.
  * `blank-paragraphs`: aufeinanderfolgende leere Absätze werden entfernt.
  * `text-bold-as-heading`: fetter Pseudo-Absatz wird in eine echte Überschrift (`h3`) umgewandelt.
  * `text-bold-too-long`: bei langen komplett fett formatierten Absätzen wird die Fettung entfernt.
  * `text-too-many-spaces`: Mehrfach-Leerzeichen werden bereinigt.
  * `link-generic-text`: öffnet den Link-Dialog direkt am betroffenen Element.
* Nach Anwendung eines Quickfixes wird der Audit automatisch erneut ausgeführt und die Marker werden aktualisiert.

### for_video: Einfügen im Editor robuster gemacht

* Die Plugin-Basis wurde auf den ursprünglichen `for_video`-Workflow zurückgeführt, um Seiteneffekte aus Zwischenständen zu vermeiden.
* Neu: Videos können als dekorativ markiert werden (`aria-hidden`/`role="presentation"`).
* Neu: Optionale Verlinkung einer Untertitel-Datei (`.vtt`) inklusive `srclang` und Label im Dialog; beim Speichern wird ein `track kind="captions"` erzeugt.

### for_images: Kollision mit for_video behoben

* Die Figure-Bereinigung in `for_images` entfernt nicht mehr pauschal alle `figure` ohne `img`.
* Dadurch bleiben `for_video`-Preview-Figures ohne Poster erhalten und werden nicht mehr fälschlich als „leer“ gelöscht.


Version 8.9.2
-------------------------------

### Stylesets: Profil-Gruppierung und Kontext-Menü-Integration

* **Hierarchische Stylesets-Struktur**: Styles werden jetzt nach Profil und Styleset-Zuweisung gruppiert mit visuellen Trennlinien angezeigt.
* **Trennlinien mit Labels**: Separator-Items zeigen das Styleset-Name und zugehörige Profile (z.B. "─ UIkit3 (light) ─") für bessere Übersichtlichkeit.
* **Kontext-Menü-Integration**: Stylesets werden automatisch ins Kontext-Menü hinzugefügt (rechtsklick), sofern aktive Stylesets vorhanden sind.
* **Intelligente Gruppierung**: Formate werden nach ihrer Profil-Zuordnung sortiert und gruppiert, ohne die Filterung nach `selector`/`block`/`inline` zu beeinträchtigen.

Version 8.9.1
-------------------------------

### for_images: Mediapool- und Figure-Workflow stabilisiert

* Mediapool-Integration erweitert: Bilder koennen direkt im Medienpool angezeigt und bestehende Bilder aus dem Medienpool ausgetauscht werden.
* Beim Austauschen eines Bildes werden inkompatible Preset-/Legacy-Klassen bereinigt, damit keine Verzerrungen durch alte Formatierung entstehen.
* Figure-Verhalten verbessert: Delete/Backspace/Cut/Copy behandeln Bild und Caption als eine zusammenhaengende Einheit.
* Einfuegen robuster gemacht: Figure-Wrapper werden nach Paste/SetContent wiederhergestellt, leere Figure-Container werden bereinigt.
* Toolbar-Icon fuer Bildaustausch ueberarbeitet (klareres Swap-Symbol).

### cleanpaste: Schutz von for_images-Formatierung erweitert

* Figure-Klassen aus dem for_images-Workflow (u. a. `img-*`, relevante `uk-*`- und Bootstrap-Klassen) werden beim Einfuegen nicht mehr entfernt.
* Dadurch bleiben Bildbreite, Ausrichtung und Effekte auf Figure-Basis beim Paste erhalten.

### Profilverwaltung: fehlende Uebersetzung ergaenzt

* Fehlender Sprachschluessel `tinymce_profile_definition` in den Sprachdateien (`de_de`, `en_gb`, `sv_se`) ergaenzt.

### Dokumentation aktualisiert

* README: for_images-Abschnitt inhaltlich ueberarbeitet und Empfehlung zur gemeinsamen Nutzung von `image` + `for_images` klar dokumentiert.
* README: Feature-Highlights am Anfang um den aktuellen for_images-Workflow ergaenzt.
* FOR_PLUGINS.md: Uebersicht, Detailabschnitt und Empfehlungen fuer `for_images` entsprechend aktualisiert.

Version 8.9.0
-------------------------------

* Legacy-Spalten `plugins` und `toolbar` wurden entfernt; Profilkonfiguration läuft ohne Spalten-Sync nur noch über eine Quelle.
* Spalte `extra` wurde nach `profile` umbenannt (inkl. Migration im Update).
* Import bleibt rückwärtskompatibel: alte JSON-Profile mit `extra` werden beim Import automatisch nach `profile` migriert.
* `update.php` wurde deutlich reduziert und auf den aktuellen, wartbaren Migrationspfad bereinigt.
* Mindest-Ausgangsversion für den Updatepfad auf `8.9.0` ist `8.8.1`.
* Entwickler-API für programmatische Profile geprüft und dokumentiert: `ProfileHelper`-Doku in `DEVS.md`/`README.md` auf `profile` aktualisiert, inklusive Hinweis auf Legacy-Mapping `extra` → `profile`.
* Profil-Fixer (`migration`-Seite) auf TinyMCE-8-relevante Korrekturen fokussiert; mutierende Aktionen (`repair`, `repair_all`) laufen jetzt über POST + CSRF.

Version 8.8.0 - 8.8.1
-------------------------------

### Feature: Profil-Assistent mit Multi-Row-Toolbar, Popover-Picker und Protected Extras

* **Toolbar-Editor**: Der Profil-Assistent unterstützt native TinyMCE-Multi-Row-Toolbars (`toolbar` als String-Array), `toolbar_mode` sowie `toolbar: false`.
* **Inline-Picker UX**: Toolbar-Elemente werden als sortierbare Pills mit Herkunfts-Badges (Core/FOR/AddOn) bearbeitet. Auswahl erfolgt über ein suchbares Popover direkt am Klickpunkt.
* **Zeilenaktionen im Picker**: Aktionen wie „Alle löschen“ und „Löschen“ sind direkt im Popover verfügbar; „Alle löschen“ erfordert eine explizite Bestätigung.
* **Separator-Handling**: Der Separator (`|`) bleibt im Picker immer verfügbar und wird immer am Listenanfang angezeigt.
* **Protected Extras**: Nicht vom Assistenten verwaltete Optionen bleiben in `protected extras` erhalten und werden beim Generieren wieder angehängt.


### Feature: PHP-Code-Generator in der Profilverwaltung

* In der Profilliste gibt es im Aktionsmenü jedes Profils den neuen Eintrag **„PHP-Code generieren"**.
* Ein Klick öffnet ein Modal mit fertigem PHP-Code, der `ProfileHelper::ensureProfile()` mit allen Einstellungen des aktuellen Profils aufruft – inkl. `extra`, Media-Typ, -Pfad und -Kategorie.
* Der generierte Code kann direkt in die `install.php` eines anderen Addons eingefügt werden, um ein Profil programmatisch bereitzustellen.
* Ein **„Kopieren"**-Button überträgt den Code per Clipboard-API in die Zwischenablage und bestätigt den Vorgang visuell.

### Feature: Demo-Snippets bei Erstinstallation

* Bei einer frischen Installation werden automatisch drei Demo-Snippets eingefügt (sofern die Snippet-Tabelle noch leer ist): **Kontaktinformationen**, **Öffnungszeiten** und eine **witzige Stellenausschreibung**.
* Die Demo-Snippets dienen als direkt einsetzbare Vorlagen und zeigen die Möglichkeiten des Snippet-Managers.

### Feature: Aktiv/Inaktiv-Funktion für Snippets

* Jeder Snippet kann im Backend einzeln aktiviert oder deaktiviert werden. Ein Klick auf das Status-Icon in der Liste schaltet den Zustand um.
* Inaktive Snippets werden im TinyMCE-Editor (Snippet-Dropdown) **nicht** angeboten.
* Das Bearbeitungsformular enthält ein neues Feld zum direkten Setzen des Aktivierungsstatus.

### Fixes aus Review und Round-Trip-Verhalten

* **Managed Keys**: `quickbars_image_toolbar` ist nicht mehr als vom Assistenten verwaltet markiert und wird dadurch nicht mehr versehentlich entfernt.
* **Load-Reihenfolge**: Beim Laden von Profilen wird der Toolbar-Enabled-State nach dem Rendern der Zeilen gesetzt, damit deaktivierte Toolbars konsistent deaktiviert bleiben.
* **Protected-Extras Parsing**: Fallback für „eine Property pro Zeile“ verbessert, damit raw-line Eingaben ohne Top-Level-Kommas stabil verarbeitet werden.

### UI: Dark-Mode Lesbarkeit verbessert

* Kontraste für Panel-Header, Panel-Bodies und Item-Buttons im betroffenen Assistentenbereich erhöht.
* Gleiche Werte für expliziten Dark-Mode und Auto-Dark-Mode umgesetzt.

Version 8.7.10
-------------------------------

### Feature: Programmatische Bereitstellung von Profilen für Dritt-AddOns
* **API**: Andere AddOns können nun via `\FriendsOfRedaxo\TinyMce\Utils\ProfileHelper::ensureProfile()` und der neuen Einzeiler-Methode `\FriendsOfRedaxo\TinyMce\Utils\ProfileHelper::importProfileFromJson()` maßgeschneiderte TinyMCE-Profile programmatisch in REDAXO installieren (z.B. über deren `install.php`). Die Dokumentation hierzu, inkl. Beispielen für den automatisierten JSON-Import (aus exportierten Profilen), wurde in der `DEVS.md` deutlich vereinfacht und ergänzt.

### Fix: Inline-Styles und Attribute von Block-Level-Elementen bleiben jetzt erhalten

* **Ursache**: Die Custom-Plugins `for_toc`, `for_htmlembed`, `for_oembed` und `for_video` haben über `editor.schema.addValidElements(...)` harte Schema-Definitionen für Standard-HTML5-Tags (wie `p`, `a`, `h1`-`h6`, `div`, `figure`, `iframe` etc.) im TinyMCE Core überschrieben. Dies führte dazu, dass alle dort nicht explizit genannten globalen Attribute wie `style="text-align: center"`, `dir`, `lang` etc. aus Block-Elementen gelöscht wurden.
* **Fix**: Die fehlerhaften Redefinitionen der Standard-Tags bei den betroffenen Custom-Plugins wurden restlos aus dem Code entfernt. In `addValidElements()` werden nun ausschließlich die wirklichen Custom-DOM-Nodes (z.B. `nav`, `oembed`) registriert. Die betroffenen Plugins wurden mit esbuild neu transpiliert und als Minified-Asset bereitgestellt. Ausrichtung (`text-align: center`) und andere Inline-Attribute beleiben nun vollumfänglich und persistent erhalten.

Version 8.7.9
-------------------------------

### Fix: Leere `<p>`-Tags beim Speichern/Öffnen

* **Ursache**: Der Pre-Init-Code entfernte fälschlicherweise äußere `<p>`-Tags aus mehrstufigem Content. Der greedy `.*`-Regex mit `s`-Flag matchte bei `<p>Para 1</p><p>Para 2</p>` von der ersten `<p>` bis zur letzten `</p>`, sodass `innerContent = 'Para 1</p><p>Para 2'` nicht mit `</p>` endete – die Prüfung schlug fälschlich an und lieferte kaputtes HTML an TinyMCE. TinyMCE reparierte das durch Einfügen leerer `<p>`-Tags.
* **Fix (base.js)**: Der fehlerhafte `pTagMatch`-Block wurde vollständig entfernt. Die Pre-Init-Regex für leere `<p>` am Anfang/Ende wurde auf das gleiche Pattern wie der `GetContent`-Handler vereinheitlicht (inkl. `&nbsp;` und `<br>`).

Version 8.7.8
-------------------------------

### Fix: Overflow-Toolbar (`...`-Button) funktioniert jetzt in Bootstrap-Modals

* **Ursache**: Bootstrap 3's `enforceFocus()` registriert beim Öffnen eines Modals einen `focusin.bs.modal`-Handler am Dokument. Sobald TinyMCE's Overflow-Toolbar-Popup in `.tox-tinymce-aux` (außerhalb des Modal-DOMs am `<body>`) den Fokus erhielt, hat Bootstrap diesen Fokus sofort zurück in das Modal gezwungen – das Popup schloss sich dadurch unmittelbar wieder.
* **Fix (base.js)**: Ein `focusin`-Handler wird früh am Dokument registriert – noch vor Bootstrap's Modal-Open-Handler. Wenn das Fokus-Event von einem Element in `.tox-tinymce-aux`, `.tox-dialog` oder `.tox-dialog-wrap` kommt, wird `stopImmediatePropagation()` aufgerufen, sodass Bootstrap's Handler nie ausgeführt wird.

Version 8.7.7
-------------------------------

### Fix: TinyMCE quickbars-Option-Guards (PR #155, @TobiasKrais)

* **JS**: `quickbars_*_toolbar`-Optionen werden aus den TinyMCE-Init-Optionen entfernt, wenn das `quickbars`-Plugin nicht aktiv ist – verhindert Konsolen-Warnungen.
* **Profiles.php**: `mapProfile()` entfernt `quickbars_*_toolbar`-Einträge aus dem Extra-Feld, wenn das Profil kein `quickbars`-Plugin enthält. Nicht verwendete `use`-Statements (`PluginRegistry`) entfernt.
* **PluginRegistry.php**: Cache-Token nutzt jetzt zusätzlich den `mtime`-Wert der Plugin-Datei (wenn es sich um eine lokale Addon-Asset-Datei handelt), für präziseres Cache-Busting nach Plugin-Updates.

Version 8.7.6
-------------------------------

### Fix: Quellcode-Dialog Scroll-Lock (PR #154, @TobiasKrais)

* `releaseTinyDialogScrollLock()` entfernt `tox-dialog__disable-scroll`-Klasse und `overflow`-Styles von `html` und `body`.
* Neuer `OpenWindow`-Handler prüft via `setTimeout(0)`, ob ein Dialog tatsächlich sichtbar ist – falls nicht, wird der Scroll-Lock sofort freigegeben.
* `CloseWindow`-Handler nutzt jetzt die neue Funktion statt nur `documentElement` zu bereinigen.
* CSS: `body.tox-dialog__disable-scroll { overflow: visible !important }` verhindert das Verstecken des Editors. `z-index: 1300` für `.tox-tinymce-aux` stellt sicher, dass Dialoge über anderen Elementen erscheinen.

Version 8.7.5
-------------------------------

### Refactor: `installation_root` entfernt – URL-Auflösung vollautomatisch

* Das manuelle Einstellungsfeld "Installations-Root" entfällt komplett. `AssetUrl::getTinyAssetBaseUrl()` nutzt jetzt ausschließlich `makeRootRelative(rex_url::addonAssets())`, das für Root-, Unterverzeichnis- und Backend-Kontexte zuverlässig korrekte absolute Pfade liefert.
* `sanitizeInstallationRoot()` und `getInstallationRoot()` aus `AssetUrl` entfernt.
* `installation_root`-Config-Key wird beim Update automatisch gelöscht (`removeConfig`).
* Settings-Seite zeigt nur noch die automatisch ermittelten URLs und einen "profiles.js neu generieren"-Button.

Version 8.7.4
-------------------------------

### Fix: Stabile Asset-/Plugin-URLs in allen Kontexten

* Relative Basispfade wie `../assets/...` werden in der URL-Normalisierung nicht mehr als Prefix-Quelle verwendet. Damit werden korrekte absolute Plugin-URLs nicht mehr auf fehlerhafte relative Pfade umgeschrieben.
* Fallback in `AssetUrl` normalisiert relative `rex_url::addonAssets()`-Ergebnisse auf absolute `/assets/...`-Pfade.

### Fix: Link-Quickbar mit internem REDAXO-Linkdialog

* Standardverhalten ist jetzt der normale TinyMCE-Linkdialog statt des eingeschränkten Quicklink-Bubbles, damit die interne Link-Auswahl verfügbar ist.
* Dafür werden `link_quicklink: false` und eine `quickbars_selection_toolbar` mit `link` als Default gesetzt.

### Installation und Reset-Profile geprüft und angeglichen

* Installations-Defaults in `install.php` enthalten jetzt ebenfalls die Link-Defaults (`link_quicklink: false` + `quickbars_selection_toolbar` mit `link`).
* Reset-Defaults in `DefaultProfiles` sowie das gesperrte `demo`-Profil wurden entsprechend ergänzt, damit Neuinstallation und "Standardprofile zurücksetzen" beim Link-Verhalten konsistent sind.

**Vendor Version:** TinyMCE 8.5.0 (unverändert)

Version 8.7.3
-------------------------------

### Audit: Robustheit und Fehlerbehandlung verbessert

* **Exception-Logging:** Fehler bei der Regeneration von `profiles.js` werden jetzt geloggt, um Berechtigungsfehler oder Disk-Space-Probleme sichtbar zu machen (statt silently zu fehlschlagen).
* **JSON-Fehlerbehandlung:** Ungültiges JSON in Style-Formats wird erkannt und geloggt, statt silently ignoriert zu werden. Verhindert Datenverlust.
* **Profil-Import Sicherheit:** File-Size-Limit (5MB) und maximale Anzahl von Profilen (1000) beim Import hinzugefügt, um DOS und Large-Object-Attacken zu verhindern.
* **installation_root Fallback:** Config wird bei Installation und Updates initialisiert (Standard: `/`), um sicherzustellen, dass die URL-Auflösung nach Updates konsistent arbeitet.
* **Dokumentation:** Extension Points (`TINYMCE_GLOBAL_OPTIONS`, `TINYMCE_PROFILE_OPTIONS`, `TINY_PROFILE_CLONE`, `TINY_PROFILE_DELETE`) sind jetzt im README mit Beispielen dokumentiert.
* **Code-Kommentare korrigiert:** JS-Dokumentation in `for_toc.js` und `for_oembed.js` verwenden jetzt `rex_url::addonAssets()` als primary Beispiel statt hardcodierter Pfade.

**Vendor Version:** TinyMCE 8.5.0 (unverändert)

Version 8.7.2
-------------------------------

### Fix: Zuverlässige TinyMCE-Asset- und Plugin-URLs bei Subfolder-Installationen

Bei REDAXO-Installationen im Unterverzeichnis konnten TinyMCE-Plugins je nach Kontext mit relativen Pfaden wie `../assets/...` aufgelöst werden und in 404 laufen.

* Neue zentrale URL-Helferklasse `FriendsOfRedaxo\TinyMce\Utils\AssetUrl`.
* Neue AddOn-Einstellung fuer den Installations-Root (`/` oder z. B. `/test_tiny`) unter **TinyMCE -> Einstellungen**.
* Asset- und Plugin-Basis-URLs werden jetzt konsistent aus dieser einen Quelle erzeugt (Backend und Frontend).
* `profiles.js` wird beim Speichern der Einstellung automatisch neu generiert.

### Fix: Plugin-Registrierung verwendet zentrale Plugin-Base

Die Registrierung der FOR- und Legacy-Plugins in `boot.php` nutzt jetzt ebenfalls die zentrale Plugin-Base-URL. Dadurch bleiben externe TinyMCE-Plugin-Pfade auch bei abweichenden Web-Roots stabil.

### Verbesserung: Stärkere Cache-Invalidierung für Assets

Asset-URLs enthalten jetzt neben der AddOn-Version auch den Dateizeitstempel (`version-mtime`) als Query-Token. Damit werden geänderte JS/CSS-Dateien nach Deployments deutlich zuverlässiger neu geladen.

**Vendor Version:** TinyMCE 8.5.0

Version 8.7.0
-------------------------------

### TinyMCE Vendor auf 8.5.0 aktualisiert

- TinyMCE-Core von `8.4.0` auf `8.5.0` angehoben und Vendor-Dateien neu gebaut.
- Prüfung gegen das offizielle TinyMCE-Changelog: **keine AddOn-seitigen Code-Anpassungen notwendig**. Version `8.5.0` bringt vor allem Core-Fixes sowie die neue optionale Konfiguration `content_language`.

### Migrationen robuster gemacht

- Beim AddOn-Update werden veraltete TinyMCE-5-Plugin-Namen aus bestehenden Profilen bereinigt, damit TinyMCE 8 keine nicht mehr vorhandenen Plugins als externe Plugins nachlädt und Dialoge bzw. Editor-Initialisierung nicht abbrechen.
- Neue Reset-Funktion auf der Migrations-Seite: Die mitgelieferten Standardprofile `full`, `light`, `default` und das gesperrte `demo`-Profil lassen sich per Button auf den aktuellen AddOn-Standard zurücksetzen. Vorhandene Profile mit gleichem Namen werden ersetzt, eigene Profile bleiben erhalten.

### Weitere Fixes

- Doppelte Einbindung von `assets/addons/tinymce/styles/base.css` verhindert, wenn `provideBaseAssets()` mehrfach aus unterschiedlichen Integrationen aufgerufen wird.
-------------------------------

### TinyMCE Vendor auf 8.5.0 aktualisiert

- TinyMCE-Core von `8.4.0` auf `8.5.0` angehoben und Vendor-Dateien neu gebaut.
- Prüfung gegen das offizielle TinyMCE-Changelog: **keine AddOn-seitigen Code-Anpassungen notwendig**. Version `8.5.0` bringt vor allem Core-Fixes sowie die neue optionale Konfiguration `content_language`.

### Migrationen robuster gemacht

- Beim AddOn-Update werden veraltete TinyMCE-5-Plugin-Namen aus bestehenden Profilen bereinigt, damit TinyMCE 8 keine nicht mehr vorhandenen Plugins als externe Plugins nachlädt und Dialoge bzw. Editor-Initialisierung nicht abbrechen.
- Neue Reset-Funktion auf der Migrations-Seite: Die mitgelieferten Standardprofile `full`, `light`, `default` und das gesperrte `demo`-Profil lassen sich per Button auf den aktuellen AddOn-Standard zurücksetzen. Vorhandene Profile mit gleichem Namen werden ersetzt, eigene Profile bleiben erhalten.

### Weitere Fixes

- Doppelte Einbindung von `assets/addons/tinymce/styles/base.css` verhindert, wenn `provideBaseAssets()` mehrfach aus unterschiedlichen Integrationen aufgerufen wird.

Version 8.6.5
-------------------------------
Boddy padding korrigiert

Version 8.6.4
-------------------------------

### `for_images`: ALT-Text aus Medienpool

- Beim Auswahl eines Bildes aus dem Medienpool wird der ALT-Text ermittelt und übernommen:  med_alt (sofern vorhanden) -> fallback ist title


Version 8.6.3
-------------------------------

### `for_images`: Hinweis auf veraltetes CKE5-Bildmarkup

- Neue Plugin-Option `image_compat_warn` (default `false`).
- Wenn aktiviert, erkennt der Editor beim Laden und bei `SetContent` typisches CKEditor-5-Bildmarkup (`figure.image`, `figure.image_resized`, Klassen `image-style-…`) und zeigt einmalig eine Warnung an, die den Redakteur bittet, die betroffenen Bilder mit der neuen Bildformatierungs-Toolbar (Breite, Ausrichtung, Effekte) erneut zu formatieren.
- Es wird **nichts automatisch konvertiert** – ausschließlich Hinweis. Ziel: einheitliches, sauberes Markup nach erneutem Speichern.
- Im **Profil-Assistent** über die neue Checkbox „Auf veraltetes CKE5-Bildmarkup hinweisen“ im Bereich „Bildformatierung“ steuerbar.

Version 8.6.0
-------------------------------

### Neue Funktionen & Plugins

- **`for_chars_symbols` (Typografie & Symbole):** Komplett neues, schwebendes Panel für Sonderzeichen, Emojis und typografische Aktionen. Bietet Favoriten, Shortcuts, echtes Unicode-Handling, optionales Live-Autoreplace (z. B. `(c)` → ©) beim Tippen sowie die Option, den Emoji-Tab global über den Profil-Assistenten auszublenden.
- **`for_abbr` (Abkürzungen):** Neues Plugin zur semantischen Auszeichnung von Abkürzungen via `<abbr>` inkl. optionaler Sprach-Auszeichnung und Glossar-Vorschlägen.
- **`for_a11y` Erweiterung:** 11 neue redakteursfreundliche Accessibility-Regeln, z. B. zur Prüfung von Alt-Text-Qualität, Link-Benennungen, Überschriften-Logik und Pseudo-Listen.

### Profil-Assistent & UI

- **Verbesserter Profil-Assistent:** Neuer "Generieren & Speichern"-Button (1-Klick-Save), überarbeitete Link-Vorgaben (inkl. Defaults für HTTPS und Sichere Externe Links) sowie neue Konfigurations-Bereiche für Autoreplace und Sprach-Formatierungen (`content_langs`).
- **Profil-Optimierungen:** Das `image`-Toolbar-Element wurde im Backend durch eindeutige Einzel-Buttons ersetzt, Dummy/Paste-Plugins auf UI-Ebene versteckt.
- **Modernisierte Demo-Seite:** Die Demo-Profile und die Backend-Demoseite wurden komplett logisch neu gruppiert und um eine interaktive Feature-Helfer-Sidebar ergänzt.


Version 8.4.2
-------------------------------

### Profil-Assistent – Editor-Größe gemäß offizieller TinyMCE-Doku

Die Größen-Sektion wurde auf Basis der [TinyMCE-Doku *Editor size and resize options*](https://www.tiny.cloud/docs/tinymce/latest/editor-size-options/) komplett überarbeitet. Grund: ein bereits aktives `autoresize`-Plugin im Profil hat den neu gesetzten `height`-Wert schweigend ignoriert; außerdem sind `%`, `vh` und `auto` laut Doku für `height` gar nicht unterstützt (nur für `width`).

Neue Felder im Abschnitt „Allgemeine Einstellungen“:

* **Höhe** – Zahl (px) oder CSS-Wert mit erlaubten Einheiten `px|pt|em|rem|cm|mm|in|pc`. Ungültige Einheiten (`%`, `vh`, `auto`) werden ignoriert und fallen auf `400` zurück; der Hilfetext weist darauf hin.
* **Breite** (neu) – optional, Zahl oder CSS-Wert inkl. `%`, `em`, `vh`. Leer = volle Container-Breite.
* **Min-Höhe / Max-Höhe** (neu) – Zahlen in Pixel. Begrenzen entweder den manuellen Resize-Handle oder (bei aktivem Autoresize) das automatische Wachstum.
* **Resize-Handle** (neu) – Dropdown `vertikal` (Default) / `aus` / `beide Richtungen`. Gibt `resize`-Option in der Config aus.
* **Autoresize** (neu) – Checkbox, aktiviert das `autoresize`-Plugin und emittiert `min_height` + `autoresize_bottom_margin`. `height` wird in diesem Modus bewusst weggelassen, weil TinyMCE es sonst ignoriert.

Generator + Re-Import kennen jetzt alle fünf Optionen und halten das `autoresize`-Plugin synchron mit der Checkbox – ein bestehendes Profil mit `autoresize` im Plugin-String wird beim Laden automatisch erkannt und das Kreuz gesetzt, ein Abschalten entfernt das Plugin wieder.

### PowerPaste-Einstellungen entfernt

PowerPaste ist ein kostenpflichtiges TinyMCE-Cloud-Plugin und in diesem AddOn nicht enthalten (Paste-Handling läuft über `cleanpaste`/`smartpaste`). Die beiden Felder **PowerPaste Word Import** und **PowerPaste HTML Import** im Profil-Assistenten haben daher nichts bewirkt, außer unnötige `powerpaste_*`-Optionen in die generierte Config zu schreiben, die von der lokalen TinyMCE-Installation ohnehin ignoriert wurden.

* UI-Felder entfernt (`profile_builder.js`).
* Generator-Output produziert keine `powerpaste_*`-Zeilen mehr.
* Re-Import-Mapping entfernt.
* `install.php`: Default-Profile 1 (*full*) und 3 (*default*) enthalten die `powerpaste_*`-Zeilen nicht mehr.
* i18n-Keys `tinymce_powerpaste_word_import` / `…_html_import` sowie die Einträge in `Provider/Assets.php` entfernt.

### Link-Schema im YForm-Link-Config-Block ist jetzt erklärt

Die Spalte **Link-Schema (opt.)** in der YForm-Link-Konfiguration war in der UI bisher ohne Erklärung. Nutzer wussten nicht, wofür das Feld gedacht ist und was sie dort eintragen sollen.

* Direkt unter der Tabelle steht jetzt ein Hilfetext:
  * Platzhalter `[id]` = ID des YForm-Datensatzes
  * Platzhalter `[field]` = ausgewählter Feldwert
  * Beispiele: `index.php?article_id=5&news=[id]` oder `/produkt/[id]`
  * Leer lassen = es wird nur der reine Feldwert als Link-Text eingefügt.
* Neuer i18n-Key `tinymce_link_schema_help` (de/en).

### Profil-Assistent – Visuelle Unterscheidung nach Plugin-Herkunft

Die Plugin- und Toolbar-Listen zeigen jetzt auf einen Blick, woher ein Eintrag kommt. Das ersetzt die bisherige rein textuelle „FOR“-Kennzeichnung, die nur am `for_`-Namenspräfix hing.

* **Blau (#4b9ad9, REDAXO-Blau)** – in diesem AddOn mitgelieferte Plugins (die komplette `for_*`-Familie sowie Legacy-Plugins ohne `for_`-Präfix wie `mediapaste`, `snippets`, `cleanpaste`, `phonelink`, `quote`, `link_yform`). Die Erkennung basiert jetzt auf `PluginRegistry::getPlugins()` + URL-Abgleich gegen `rex_url::addonAssets('tinymce', '')`, nicht mehr auf dem Namen – dadurch werden auch Custom-Plugins korrekt markiert, die nicht dem `for_`-Schema folgen.
* **Grün (#5bb585)** – Plugins, die von externen REDAXO-AddOns in die Registry eingehängt werden (z. B. `writeassist`). Server-seitige Liste (`addon_plugins` / `addon_toolbar_buttons`) wird nach JS übergeben.
* Beide Farbschemata haben Varianten für Light- und Dark-Mode und wirken auf: Plugin-Reihe (Border/Background), Badge neben dem Namen, Toolbar-Button-Kachel, Hinzufügen-Button in der Verfügbar-Liste.
* Plugin- **und** Toolbar-Listen werden jetzt alphabetisch sortiert ausgeliefert, damit das Scannen bei vielen Plugins einfacher wird.

### Profil-Assistent – HTML in Hilfetexten wird korrekt gerendert

Die Hilfetexte zu Höhe, Breite, Autoresize, Link-Schema und Bildbreite enthalten `<code>`/`<br>`-Markup. Bisher wurden die Tags durch `rex_i18n::msg()` escaped und als Literal-Text ausgegeben. Betroffene Keys laufen jetzt über `rex_i18n::rawMsg()` in [lib/TinyMce/Provider/Assets.php](public/redaxo/src/addons/tinymce/lib/TinyMce/Provider/Assets.php):

* `tinymce_height_help`, `tinymce_width_help`, `tinymce_autoresize_help`, `tinymce_link_schema_help`, `tinymce_imagewidth_help`

Version 8.4.1
-------------------------------

### `for_toc` – Layout-Fix: Nummer und Text überschneiden sich bei tiefer Verschachtelung

Bei geordneten TOCs mit mehrstelligen Zählern (`1.12.5`, `2.10.3` …) reichte die feste `min-width: 2.2em` am `::before`-Pseudo nicht aus und der Text schob sich über die Nummer. Umstellung auf Flex-Layout:

* `li.for-toc__item` ist jetzt `display: flex` mit `align-items: baseline` und `gap: var(--for-toc-number-gap)`.
* Der `::before`-Counter ist ein `flex: 0 0 auto`-Item mit `white-space: nowrap`, wächst also mit längeren Zählern mit und kollidiert nie mit dem Titel-Text.
* Gilt für Frontend-CSS ([assets/css/for_toc.css](public/redaxo/src/addons/tinymce/assets/css/for_toc.css)) und das im Editor inline injizierte Parallel-Stylesheet.

### Install/Update: `Class "FriendsOfRedaxo\TinyMce\Utils\DemoProfile" not found` behoben

Bei einer frischen Installation (und in manchen Update-Szenarien) ist Composers Classmap-Cache noch nicht (neu) aufgebaut, bevor `install.php`/`update.php` läuft – der REDAXO-Autoloader findet die AddOn-Klassen dann nicht, und das Demo-Profil-Setup bricht mit `Class "FriendsOfRedaxo\TinyMce\Utils\DemoProfile" not found` ab. Weil install.php **in** der AddOn-Installation läuft, brach auch die ganze Installation ab (der temporäre Ordner `redaxo/src/addons/.new.tinymce/` wurde vom REDAXO-Installer wieder zurückgerollt).

* `install.php` und `update.php` laden jetzt alle PHP-Dateien unter `lib/TinyMce/` rekursiv via `RecursiveIteratorIterator` + `require_once` als Fallback. Funktioniert unabhängig vom Classmap-Status.
* Beim Update: Vor jedem `require_once` wird per `class_exists`/`interface_exists`/`trait_exists`/`enum_exists` geprüft, ob die Klasse bereits vom Autoloader geladen wurde (aus dem alten `tinymce/`-Pfad). Vermeidet `Cannot declare class … already in use`, weil die Update-Skripte im `.new.tinymce`-Pfad laufen.

### Cache-Busting für externe Plugin-URLs

Bisher lud TinyMCE die `plugin.min.js` der FOR-Plugins unter statischen URLs (`/assets/addons/tinymce/scripts/tinymce/plugins/<name>/plugin.min.js`) – ohne Versions-Querystring. Folge: Nach AddOn-Updates blieben alte Plugin-Dateien beliebig lange im Browser-Cache hängen, und Bugfixes wie der heutige `cleanpaste`-Schutz griffen erst nach manuellem Hard-Reload.

* `PluginRegistry::addPlugin()` hängt jetzt automatisch `?v={addon-version}` an jede Plugin-URL (sofern noch kein Querystring vorhanden). Browser lädt nach jedem AddOn-Update garantiert die neuen Plugin-Dateien.

### `cleanpaste` – FOR-Plugin-Markup geschützt (**Root-Cause für defektes `for_oembed`-Rendering**)

`cleanpaste` strippte per PastePreProcess alle `data-*`-Attribute und alle Klassen, die nicht in `preserve_classes` standen. Da `for_oembed` beim Einfügen einer YouTube/Vimeo-URL selbst im PastePreProcess die URL in seine Live-Preview-HTML (`<figure class="for-oembed …" data-for-oembed-url="…">…`) verwandelt, riss cleanpaste direkt danach alle `for-…` Klassen und `data-for-…` Attribute wieder raus – Ergebnis: rohes iframe ohne Overlay, Chrome oder Play-Button. Gleicher Konflikt potenziell auch mit `for_video`, `for_images`, `for_checklist`, `for_toc`, `for_footnotes`.

* Neue interne Schutzliste (nicht konfigurierbar, nicht überschreibbar):
    * Klassen mit Präfix `for-*` sowie `media` bleiben immer erhalten.
    * Attribute mit Präfix `data-for-*` sowie `data-mce-selected` werden nie entfernt.
* Elemente, die innerhalb eines geschützten FOR-Figures liegen (`<figure class="for-…">`, `<figure class="media">` oder `<oembed>`), werden komplett übersprungen – keine Klassen-/Style-/ID-/Data-Bereinigung, keine Tag-Whitelist-Anwendung.
* User-seitige Konfiguration (`preserve_classes`, `preserve_styles`, etc.) bleibt unverändert – die Schutzliste wirkt zusätzlich.

### Demo-Profil: Core-`image`/`media` entfernt – `for_oembed` funktioniert jetzt korrekt

Das Demo-Profil aktivierte versehentlich sowohl die Core-Plugins `image` + `media` als auch deren FOR-Nachfolger `for_images` + `for_oembed`. Das Core-`media`-Plugin hängt sich an `<figure class="media"><oembed></oembed></figure>` und ersetzt den Block während der Initialisierung durch ein eigenes Live-iframe – damit verliert `for_oembed` seine Overlay-/Chrome-/Play-Struktur und der im Screenshot sichtbare Zustand entsteht (iframe läuft roh, „YouTube"-Title klebt an der URL, Play-Button bricht).

* `image` und `media` aus der Demo-Plugins-Liste entfernt. `for_images` und `for_oembed` übernehmen die Aufgaben vollständig (siehe FOR_PLUGINS.md → Core-Plugins ersetzen).
* Verwaiste Core-`image`-/`quickbars`-Optionen (`image_caption`, `image_advtab`, `image_uploadtab`, `quickbars_image_toolbar`) aus dem Demo-Profil entfernt und `image` aus `contextmenu` gestrichen – TinyMCE 8.2+ gibt dafür sonst Konsolen-Warnings aus („… is not a registered option").
* `update.php` lief automatisch → Demo-Profil wurde überschrieben.
* Empfehlung bleibt: wer `for_images`/`for_oembed` nutzt, sollte `image` und `media` aus dem eigenen Profil entfernen.

### `for_images` – Option-Registrierung für TinyMCE 8.2+ gefixt

TinyMCE 8.2 validiert Option-Defaults jetzt strikt. Die drei `for_images`-Optionen (`imagewidth_presets`, `imagealign_presets`, `imageeffect_presets`) waren mit `processor: 'object[]', default: null` registriert – ein typischer Fall, der früher stillschweigend akzeptiert wurde, jetzt aber mit `Invalid default value passed for the "<option>" option. The value must be a object[].` in der Konsole abbricht. Folge: die Plugin-Initialisierung lief nicht sauber durch, nachfolgende Plugins (`for_oembed` Chrome/Play, Styles) wirkten "halb geladen".

* Defaults von `null` auf `[]` umgestellt (valide leere `object[]`-Arrays).
* `getConfig()` prüft jetzt zusätzlich auf leere Arrays, damit trotz legitimer `[]`-Werte die internen Fallback-Presets greifen (`defaultWidthPresets`, `defaultAlignPresets`, `defaultEffectPresets`).
* Plugin rebuilt + `assets:sync`.

### `for_checklist` – Feature-Variante: Default = gestrichelter Rahmen

Bisher griff die gestrichelte Rahmenoptik in der Feature-Liste nur bei explizit `data-checked="false"`. Bei frisch eingefügten `<li>`-Items oder Legacy-Markup ohne Attribut wurde kurzzeitig der solide Default-Rahmen gezeigt, erst beim zweiten Toggle-Klick wurde gestrichelt.

* CSS-Regel (Frontend + Editor-Inline) umgestellt auf `li.for-checklist__item:not([data-checked="true"])::before` → unchecked ist jetzt **by default** gestrichelt, unabhängig davon, ob das Attribut (noch) fehlt.
* Demo-Seite (`pages/main.php`) auf aktuelle Syntax (`data-checked="true|false"`) umgestellt – vorher veraltetes `for-checklist__item--done` Markup.

### `for_toc` – Heading-IDs bleiben erhalten (Backlinks im Editor funktionieren wieder)

Das `for_toc`-Plugin whitelistete in seinem `editor.schema.addValidElements()` nur ein minimales Set von Attributen für `<a>` (`a[href]`) und hatte `h1–h6` gar nicht erwähnt. Ergebnis: beim initialen `SetContent` (z. B. Demo-Seite im Backend) hat TinyMCE alle `id`-Attribute auf den Überschriften gestrippt – die Anker wie `#for-toc-beispiele` liefen ins Leere, Klicks im TOC taten im Editor nichts.

* Schema erweitert um `h1[id|class]` bis `h6[id|class]` sowie `a[href|id|class|name|target|rel|title]`.
* Heading-IDs werden jetzt zuverlässig durch `SetContent` und Re-Sync durchgereicht.
* Keine Migration nötig – existierende Inhalte profitieren automatisch beim nächsten Laden.

### `for_toc` – Hierarchische Nummerierung im Frontend-Stylesheet

`assets/css/for_toc.css` nummeriert **geordnete** Inhaltsverzeichnisse (`<ol class="for-toc__list">`) jetzt automatisch hierarchisch über CSS-Counters:

```
1. Hauptpunkt
   1.1 Unterpunkt
      1.1.1 Unter-Unterpunkt
```

* Umsetzung ohne JS über `counter-reset: for-toc-item` + `counters(for-toc-item, ".")` auf `li.for-toc__item::before`.
* **Editor-Parität:** Die gleichen Counter-Regeln werden zusätzlich via `editor.dom.addStyle()` beim Editor-Init im TinyMCE-Iframe angewendet. Redakteure sehen die Nummerierung **unmittelbar im Editor**, nicht erst im Frontend.
* Neue CSS-Variablen zum Anpassen: `--for-toc-number-separator`, `--for-toc-number-suffix`, `--for-toc-number-color`, `--for-toc-number-font-weight`, `--for-toc-number-min-width`, `--for-toc-number-gap`.
* `<ul>`-TOCs (unsortiert) bleiben unverändert beim klassischen Bullet-Look.
* Filler-Einträge (übersprungene Heading-Ebenen, z. B. h2 → h4) werden nicht mitgezählt (`counter-increment: none`) und erzeugen auch kein Nummern-Präfix.
* Dark-Mode-Override für `--for-toc-number-color` ergänzt.

### Neues Plugin: `for_markdown` – Markdown → HTML Konverter (Dialog)

Dialog-basierter Markdown-Import für TinyMCE. Kein Autodetect, keine Paste-Interception – der Redakteur öffnet bewusst den Dialog, fügt Markdown ein, das Ergebnis wird als sauberes HTML an der Cursor-Position eingesetzt.

* **Plugin-Name:** `for_markdown`
* **Toolbar-Button / Menüeintrag:** `for_markdown_paste` (Label „Markdown einfügen…")
* **Command:** `forMarkdownOpenDialog`
* **Kollisionsfrei** zum bestehenden `markdowneditor`-AddOn – komplett eigener Namespace `for_markdown*` / `for-markdown-*`.
* **Engine:** [markdown-it 14](https://github.com/markdown-it/markdown-it) gebundelt im Plugin-Bundle (kein CDN, offline-fähig). Features: CommonMark + GFM-Dialekte, Tables, Autolinks (`linkify: true`), SmartQuotes (`typographer: true`), harte Zeilenumbrüche (`breaks: true`), fenced Code.
* **Tasklist-Interop → `for_checklist`:** `- [ ]` und `- [x]` werden als Feature-Checkliste ausgegeben, d. h. `<ul class="for-checklist for-checklist--feature"><li class="for-checklist__item" data-checked="true|false">…</li></ul>`. Keine zusätzlichen Form-Inputs im Save-Output.
* **Fenced Code → `codesample`-kompatibel:** ```` ```php ```` erzeugt `<pre class="language-php"><code>…</code></pre>` und wird damit vom Core-Plugin `codesample` korrekt gerendert und erneut editierbar.
* **Registrierung:** `PluginRegistry::addPlugin('for_markdown', …, 'for_markdown_paste')` in `boot.php`. Menu-Item-Label zentral in `custom_menu_items` (Profil-Assistent, Einfügen-Menü-Builder).
* **Demo-Profil:** In der mitgelieferten `demo`-Konfiguration (`lib/TinyMce/Utils/DemoProfile.php`) sowohl in der Plugin-Liste, der Toolbar als auch im Einfügen-Menü aktiviert.
* **Build:** `custom_plugins/for_markdown/` – esbuild-IIFE, minified (`plugin.min.js`, ~150 KB inkl. markdown-it). `pnpm run build` kopiert automatisch nach `assets/scripts/tinymce/plugins/for_markdown/` und `assets/vendor/tinymce/plugins/for_markdown/`.

Version 8.4.0
-------------------------------

### Security: API-Endpoint `tinymce_get_snippets` gegen anonymen Zugriff geschützt

Der API-Endpoint `rex-api-call=tinymce_get_snippets` war zuvor uneingeschränkt erreichbar (`published = true`, keine Auth-Prüfung) und hat Name + HTML-Inhalt **aller** konfigurierten Snippets an beliebige Anfragende ausgeliefert. Snippets sind Redaktions-Bausteine, die Interna oder nicht-öffentliche HTML-Fragmente enthalten können.

* **Fix:** `execute()` prüft jetzt zu Beginn `rex::getUser()`; ohne Login wird mit HTTP 403 + JSON-Fehler abgebrochen.
* Die beiden anderen Endpoints bleiben unverändert:
  * `tinymce_media_upload` – bewusst auch anonym erreichbar, aber nur wenn `upload_enabled` in den Paste-Settings aktiv ist; ohne User wird zwingend die konfigurierte Default-Kategorie verwendet. Backend-User durchlaufen die volle `rex_media_perm`-Prüfung.
  * `tinymce_media_categories` – liefert ohne User nur die Root-Kategorie, also kein Informationsleck.

### Sticky Toolbar & Koexistenz mit REDAXO-Topnav

* **`toolbar_sticky: true` als neuer Default** in allen mitgelieferten Profilen (`full`, `light`, `default`, `demo`). Toolbar und Menüleiste kleben beim Scrollen im langen Editor-Content am oberen Viewport-Rand, `toolbar_sticky_offset: 0`.
* **Automatische Migration in bestehenden Profilen** (`update.php`): Profile ohne `toolbar_sticky`-Setting werden einmalig ergänzt; bereits vorhandener `toolbar_sticky_offset: 50` wird auf `0` normalisiert. Profile mit eigener Einstellung bleiben unberührt.
* **Neues JS `assets/scripts/sticky_navbar_freeze.js`** (automatisch geladen über `Provider\Assets::provideBaseAssets()`) – Workaround für die automatische Einblende-Logik der REDAXO-Topnav (`#rex-js-nav-top`, siehe `be_style/plugins/redaxo/assets/javascripts/redaxo.js`, Methode `navigationBar.update`): Beim Hochscrollen taucht der Kopf sonst während des Schreibens auf und überdeckt die sticky TinyMCE-Toolbar. Unser Script hält die Topnav versteckt, solange mindestens ein TinyMCE-Editor auf der Seite existiert und `window.scrollY >= 50`. Am Seitenanfang wird sie wieder freigegeben. Umgesetzt per `MutationObserver` auf der Klassen-Liste der Topnav + passivem Scroll-Listener (race-condition-sicher gegen schnelles Scrollen). Debug-Helper in der Browser-Konsole: `window.__tinyNavFreeze()`.

### Neues gesperrtes Demo-Profil (`demo`)

* **Dedicated profile** für die Demo-Seite (Backend → TinyMCE → Demo): aktiviert bewusst **alle FOR-Plugins**, volle Toolbar, alle Einfügen-/Format-/Werkzeuge-Menüs, Quickbars, `a11y_new_window_warning`, Bild-Presets, theme-aware Skin/Content-CSS.
* **Locked im Backend**: In der Profilliste per gelbem Lock-Badge (`<i class="fa-lock"></i>`) in der Beschreibungsspalte markiert. Edit, Clone und Delete sind für dieses Profil im UI gesperrt (`pages/profiles.php`). Ein Edit-Aufruf zeigt stattdessen einen Info-Kasten mit „Zurück zur Liste".
* **Auto-Refresh:** Die Config lebt in `lib/TinyMce/Utils/DemoProfile.php` als Single Source of Truth. `install.php` und `update.php` rufen `ProfileHelper::ensureProfile(..., forceUpdate: true)` auf – bei jedem AddOn-Update wird das Demo-Profil vollständig überschrieben.
* **Neue Lang-Keys** (de/en/sv): `tinymce_profile_demo_locked_badge`, `tinymce_profile_demo_locked`, `tinymce_profile_demo_locked_info`, `tinymce_back_to_list`.

### Profil-Assistent: Einfügen-Menü & Config-Loader

* **FOR-Plugin-Hervorhebung:** Eigene FriendsOfREDAXO-Plugins (`for_*`) bekommen im Assistenten ein farbiges **„FOR"-Badge** und werden bei Plugin-Liste, verfügbaren Toolbar-Buttons und Custom-Menu-Items optisch hervorgehoben.
* **Einfügen-Menü-Builder:** Neue Sektion im Profil-Assistenten zum Zusammenklicken der Einträge des Menüleisten-Menüs „Einfügen". Alle Custom-Plugin-Menüeinträge (`for_oembed`, `for_video`, `for_htmlembed`, `for_checklist`, `for_checklist_feature`, `for_footnote`, `for_a11y`) sind als eigene Button-Gruppe auswählbar. Drag & Drop zum Sortieren; Ergebnis wird als `menu: { insert: { title, items } }` in die Profilkonfiguration geschrieben.
* **Bestehende Konfiguration übernehmen:** Beim Öffnen eines Profils wird der Assistent automatisch mit den Werten aus der aktuell gespeicherten Konfiguration (Plugins, Toolbar, Menü, Quickbars, Image-Width-Presets, YForm-Link-Tabellen, Advanced-Settings, TOC …) befüllt. Zusätzlich steht ein „Bestehende Konfiguration übernehmen"-Button manuell zur Verfügung, falls nachträglich Änderungen ohne den Assistenten gemacht wurden.
* **Migration:** Keine DB-Änderung notwendig – die `extra`-Spalte speichert wie gehabt den rohen JS-Body. Bestehende Profile bleiben 1:1 funktionsfähig. Beim Addon-Update wird `profiles.js` automatisch neu generiert (über `update_profiles`-Flag in `update.php`).

### Neues Plugin: `for_a11y` – Accessibility-Checker (on-demand)

Prüft den aktuellen Editor-Inhalt gegen gängige Barrierefreiheits-Regeln und zeigt die Befunde in einem geführten Dialog an. Läuft ausschließlich auf Knopfdruck, verändert den Inhalt **nicht** automatisch. Inspiriert vom kommerziellen TinyMCE `a11ychecker`, aber Open Source.

* **Plugin-Name:** `for_a11y`
* **Toolbar-Button & Menüeintrag:** `for_a11y` ("Barrierefreiheit prüfen")
* **Command:** `forA11yCheck`
* **Geführter Dialog-Workflow:** Ein Befund nach dem anderen mit Severity-Badge, Titel, Regel-ID, Beschreibung und Preview des betroffenen Elements. Navigation per **◀ / ▶** durch alle Befunde.
* **Schwebendes, verschiebbares Panel (non-modal):** Der Befund-Dialog ist **kein Modal** mit Backdrop, sondern ein frei positionierbares Panel. Am Header-Balken (⠿) per Drag verschieben, um die Sicht auf das markierte Element freizugeben. Der Editor bleibt parallel voll bedienbar.
* **Pro-Befund-Aktionen:**
  * **Ignorieren** – entfernt den Befund aus der aktuellen Session (Event `A11ycheckIgnore`).
  * **Element bearbeiten** – schließt den Dialog, springt zum Element und selektiert es im Editor (z. B. um es über die normale Bild-/Link-/Tabellen-Toolbar zu reparieren).
  * **Neu prüfen** – führt ein frisches Audit aus.
* **Editor-Highlighting:** Solange der Dialog offen ist, werden alle Befund-Elemente im Editor markiert (rot = Fehler, orange = Warnung, blau-gestrichelt = Hinweis). Das aktuell ausgewählte Element pulsiert zusätzlich. Beim Schließen des Dialogs verschwinden die Marker.
* **Public API** am Plugin:
  ```javascript
  tinymce.activeEditor.plugins.for_a11y.toggleaudit();   // öffnet Dialog
  const issues = tinymce.activeEditor.plugins.for_a11y.getReport();  // nur Audit, ohne UI
  ```
* **Events:** `A11ycheckStart` (mit `total`), `A11ycheckStop`, `A11ycheckIgnore` (mit `issue`).
* **Regeln** (einzeln abschaltbar via `a11y_rules: { "regel-id": false }`):
  * `img-missing-alt` – Bild ohne alt-Attribut (Fehler; in Textlinks: Warnung, alt="" fehlt)
  * `img-alt-in-text-link` – alt-Text, obwohl das umschließende `<a>` schon sichtbaren Text hat (Warnung)
  * `img-empty-alt-nondeco` – alt="", ohne dass das Bild dekorativ (`role="presentation"`) oder in einem Textlink ist (Warnung)
  * `link-no-accname` – Link ohne erkennbaren accessible name (Fehler)
  * `link-generic-text` – „hier", „klicken", „weiterlesen", „read more", … (Warnung). Liste konfigurierbar über `a11y_generic_link_texts`
  * `link-new-window` – `target="_blank"` ohne Hinweis im Text/`aria-label`/`title` (Hinweis). Abschaltbar über `a11y_new_window_warning: false`
  * `heading-empty` – leere Überschrift (Warnung)
  * `heading-skip` – Hierarchie-Sprung (z.B. h1 → h3) (Warnung)
  * `table-no-th` – Datentabelle ohne `<th>` (Warnung)
  * `table-no-caption` – Tabelle ohne `<caption>` (Hinweis)
  * `table-th-no-scope` – Matrix-Tabelle mit Zeilen- und Spaltenköpfen, deren `<th>` kein `scope` haben (Hinweis)
  * `iframe-no-title` – `<iframe>` ohne title-Attribut (Warnung)
* **Default-Profile-Hinweis:** Wenn `for_images`, `for_oembed`, `for_video`, `for_htmlembed` genutzt werden, können die Core-Plugins `image` und `media` aus dem TinyMCE-Profil entfernt werden. Unsere Plugins liefern bessere Vorschau, konsistente Preset-Klassen und sauberere Save-Formate.

Verwendung im Profil:

```javascript
plugins: 'for_a11y ...',
toolbar: '... for_a11y',
```

### Neues Plugin: `for_toc` – Inhaltsverzeichnis (mit Live-Sync)

Generiert aus den Überschriften im Editor einen `<nav class="for-toc">`-Block mit verschachtelter Liste und springt automatisch bei jeder Änderung mit – ähnlich dem `for_footnotes`-Pattern.

* **Plugin-Name:** `for_toc`
* **Toolbar-Buttons:** `for_toc_insert`, `for_toc_update`
* **Menü-Item:** `for_toc` (fürs Insert-Menü)
* **Commands:** `forTocInsert`, `forTocUpdate`, `forTocSettings`
* **Live-Sync:** beim Tippen/Einfügen/Undo/Redo wird die TOC automatisch neu generiert. Verwaiste Einträge entfernt, neue ergänzt.
* **Stabile IDs:** Überschriften bekommen eindeutige Slug-IDs (`for-toc-<slug>`) und behalten diese beim Re-Edit.
* **Einstellungen (Dialog):** Titel, Ab-Ebene, Bis-Ebene, `<ol>` oder `<ul>` – gespeichert als `data-for-toc-*` am Block.
* **Context-Toolbar:** Aktualisieren, Einstellungen, Entfernen.
* **Intelligente Verschachtelung:** Überspringt ein Heading eine Ebene (z. B. h2 → h4), bleibt das TOC-Markup trotzdem valide (Filler-Items).
* **Frontend:** `assets/css/for_toc.css` – framework-agnostisch über CSS-Variablen (`--for-toc-*`), Dark-Mode ready, optional `.for-toc--sticky` für Sidebar-TOCs. Dazu optional `assets/js/for_toc.js` für Active-Section-Highlighting (IntersectionObserver, setzt `for-toc__link--active` + `aria-current`).

Verwendung im Profil:

```javascript
plugins: 'for_toc ...',
toolbar: 'for_toc_insert for_toc_update ...',
```

### Neues Plugin: `for_video` – Lokale Videos aus dem Mediapool

Einbettung von lokalen Videodateien (mp4, webm, ogg) aus dem REDAXO-Mediapool – mit Poster, Click-to-Play-Vorschau im Editor und den gleichen Breiten-/Ausrichtungs-/Seitenverhältnis-Presets wie `for_oembed`.

* **Plugin-Name:** `for_video`
* **Toolbar-Button / Menü / Context-Toolbar / Doppelklick** – Edit per Dialog.
* **Commands:** `forVideoInsert`, `forVideoEdit`
* **Save-Format (HTML5):**

  ```html
  <figure class="media for-video [user-klassen]">
      <video src="/media/movie.mp4" poster="/media/poster.jpg" controls playsinline preload="metadata">
          <a href="/media/movie.mp4">movie.mp4</a>
      </video>
  </figure>
  ```

* **Mediapool-Picker:** Dialog mit Feldern für Video-Datei und Poster-Bild, jeweils mit „Aus Mediapool wählen…"-Button (nutzt `openMediaPool()`).
* **Optionen im Dialog:** Controls, Autoplay (setzt automatisch `muted`), Loop, Muted, Playsinline.
* **Editor-Vorschau:** Poster-Bild + Play-Overlay + Toolbar-Header (Badge, Dateiname, Stop, Auswahl-Handle). Klick aufs Video aktiviert eine echte `<video>`-Instanz mit Controls, Stop-Button kehrt zur Vorschau zurück. `contenteditable="false"`.
* **Preset-Klassen** (analog zu `for_oembed`, mit Präfix `for-video--`):
  * Breite: `for-video--w-sm`, `-w-md`, `-w-lg`, `-w-full`
  * Ausrichtung: `for-video--align-left`, `-align-center`, `-align-right`
  * Seitenverhältnis: `for-video--ratio-4-3`, `-ratio-1-1`, `-ratio-9-16`, `-ratio-21-9` (16:9 = Default, keine Klasse)
* **Konfigurierbar per Profil-Option:** `videowidth_presets`, `videoalign_presets`, `videoratio_presets` (selbes Format wie `oembed*_presets`).
* **Frontend-CSS:** `assets/css/for_video.css` für Default-Klassen.
* **Zwei-stufiger Save-Schutz:** `GetContent`-String-Hook + `PreProcess`-DOM-Tree-Hook über `tinymce.html.DomParser` stellen sicher, dass niemals Preview-Markup (Toolbar/Buttons) in der Textarea landet.

Verwendung im Profil:

```javascript
plugins: 'for_video ...',
toolbar: 'for_video ...',
```

### Neues Plugin: `for_footnotes` – FriendsOfREDAXO Fußnoten

Eigenständige, freie Fußnoten-Funktion für den TinyMCE-Editor – entwickelt von FriendsOfREDAXO. **Keine Kompatibilität zu Tiny's kommerziellem Premium-Plugin** – eigener Namespace mit `for_`/`for-`-Prefix.

* **Plugin-Name:** `for_footnotes`
* **Toolbar-Buttons:** `for_footnote_insert` (Fußnote einfügen) und `for_footnote_update` (Nummerierung aktualisieren / Waisen entfernen).
* **Menüeintrag:** `for_footnote` (fürs Insert-Menü).
* **Commands:** `forFootnoteInsert` und `forFootnoteUpdate`.
* **Automatische Nummerierung:** Fußnoten werden nach DOM-Reihenfolge durchnummeriert. Einfügen zwischen bestehenden Fußnoten, Verschieben oder Löschen löst automatisch Neu-Nummerierung aus.
* **Bidirektionale Verlinkung:** Hochgestellte Nummer springt zum Eintrag, `^`-Caret am Eintrag zurück zur Nummer.
* **Sektion wird Auto-managed:** `<div class="for-footnotes">` mit `<hr>` + `<ol>` wird beim ersten Einfügen erzeugt und entfernt, wenn keine Fußnoten mehr vorhanden sind.
* **Idempotente Sync-Logik:** Existierende `<li>`-Einträge werden nicht neu erzeugt, wenn sich nichts geändert hat – so bleibt der Cursor beim Tippen erhalten.
* **Schutz vor TinyMCE-Klonen:** Beim Klick auf die hochgestellte Nummer klont TinyMCE intern kurzzeitig das `<sup>` für die Selection-Darstellung. Duplikate werden erkannt und entfernt, statt neue Fußnoten anzulegen.
* **Waisen-Cleanup:** `forFootnoteUpdate` entfernt Einträge, deren Referenz im Dokument nicht (mehr) existiert.
* **Eigene CSS-Klassen:** `for-footnotes`, `for-footnote-ref`, `for-footnote-back`, `for-footnote-text` – fürs Frontend-Styling entsprechend anpassen.

Verwendung im Profil:

```javascript
plugins: 'for_footnotes ...',
toolbar: 'for_footnote_insert for_footnote_update ...',
```

### Neues Plugin: `for_oembed` – YouTube/Vimeo-Einbettung (CKE5-kompatibel)

Video-Einbettung per URL-Paste mit Live-Preview im Editor, Save-Format voll kompatibel zu CKEditor 5.

* **Plugin-Name:** `for_oembed`
* **Toolbar-Button, Menü, Context-Toolbar, Doppelklick** – Edit per Dialog
* **Commands:** `forOembedInsert`, `forOembedEdit`
* **Save-Format (CKE5-kompatibel):** `<figure class="media"><oembed url="…"></oembed></figure>`
* **Editor-Preview:** echter iframe mit Provider-Badge (YouTube rot, Vimeo blau), Overlay fängt Klicks ab, Video spielt im Editor nicht ab, Cursor kann nicht reinrutschen. `contenteditable="false"`.
* **Paste-Erkennung:** Plain-URLs aus YouTube (watch, shorts, youtu.be, embed, nocookie) und Vimeo werden beim Paste automatisch in einen Video-Block umgewandelt.
* **Bidirektionale Konvertierung:** `SetContent` entfaltet vorhandene `<oembed>`-Tags in die Preview, `GetContent` baut sie beim Speichern wieder zusammen – so bleibt der gespeicherte Content immer im CKE5-Format.
* **PHP-Renderer** `\FriendsOfRedaxo\TinyMce\Renderer\OembedRenderer::render($html)` wandelt die `<oembed>`-Tags im Frontend in lauffähige Player um.
* **Optionale vidstack-Integration:** Ist das [`vidstack`-AddOn](https://github.com/FriendsOfREDAXO/vidstack) installiert, nutzt der Renderer automatisch `<media-player>` von vidstack. Ohne vidstack gibt es einen responsiven `<iframe>`-Fallback. `OembedRenderer::registerFrontendAssets()` bindet die vidstack-Assets ein, falls verfügbar.
* **JS-Helper** `assets/js/for_oembed.js` für clientseitiges Auffalten (auch vidstack-aware).

Verwendung im Profil:

```javascript
plugins: 'for_oembed ...',
toolbar: 'for_oembed ...',
```

Frontend (PHP):

```php
use FriendsOfRedaxo\TinyMce\Renderer\OembedRenderer;
echo OembedRenderer::render($article->getValue('art_text'));
```

### Neues Plugin: `for_htmlembed` – Geschützte HTML-/JS-Einbettung

Ideal für Widgets, Tracking-Pixel, Social-Embeds, `<iframe>`, Mini-Apps – Redakteure können den Block nicht versehentlich im Fließtext zerschießen.

* **Plugin-Name:** `for_htmlembed`
* **Toolbar-Button & Menü:** `for_htmlembed`
* **Commands:** `forHtmlEmbedInsert`, `forHtmlEmbedEdit`
* **HTML-Format (bleibt im Save-Output erhalten):** `<div class="for-htmlembed" contenteditable="false">…Code…</div>`
* **Bearbeitung per Dialog:** Toolbar-Button, Doppelklick oder Context-Toolbar-Edit-Button öffnen einen Dialog mit Textarea. Die Textarea bekommt die Klasse `rex-js-code-editor` und `data-mode="htmlmixed"` – das code-AddOn klinkt sich automatisch ein, Fallback ist Monospace.
* **Schutz im Editor:** `contenteditable="false"` auf dem Wrapper verhindert versehentliches Editieren, Cursor kann nicht in den Code reinrutschen. Das Plugin setzt das Attribut bei jedem `SetContent` neu, falls es verloren geht.
* **Schema-Erweiterung:** `<script>`, `<iframe>`, `<style>`, `<noscript>` werden als valide Elemente registriert, Sanitization wird deaktiviert (`xss_sanitization: false`, `allow_script_urls: true`).
* **Editor-Chrome per CSS:** gestrichelter Rahmen + blaues Badge mit Dateityp (`script · 248 Zeichen`) – **nur** im Editor-Iframe, im Frontend sichtbar als schlichtes `<div>`.
* **Context-Toolbar:** Edit- und Remove-Button erscheinen, wenn der Embed-Block angeklickt ist.

Verwendung im Profil:

```javascript
plugins: 'for_htmlembed ...',
toolbar: 'for_htmlembed ...',
```

### Neues Plugin: `for_checklist` – Moderne Checkliste mit CKEditor-5-Import

Eigenständige Checklist-Implementierung mit modernem CSS-Look (keine klassische Form-Checkbox).

* **Plugin-Name:** `for_checklist`
* **Zwei Varianten – zwei Toolbar-Buttons:**
  * `for_checklist` – klassische **To-Do-Liste** (erledigte Einträge durchgestrichen/ausgegraut).
  * `for_checklist_feature` – **Feature-/Benefit-Liste**: kein Strikethrough, grüner Check, offene Einträge mit gestricheltem Rahmen, neue Einträge sind per Default direkt als „erfüllt" markiert.
  * Nahtloses Umschalten zwischen den Varianten, ohne Inhaltsverlust – Klick auf den gleichen Button löst die Liste auf.
* **Command:** `forChecklistToggle` mit Parameter `'todo'` (Default) oder `'feature'`.
* **HTML-Format:** Schlank und semantisch –
  `<ul class="for-checklist"><li class="for-checklist__item" data-checked="true|false">…</li></ul>`
* **Automatischer CKEditor-5-Import:** Beim `SetContent`, `BeforeSetContent` und `PastePostProcess` werden `ul.todo-list`-Strukturen aus CKE5 automatisch ins neue Format konvertiert. Der Checked-Zustand aus dem versteckten `<input type="checkbox">` wird übernommen, Labels und `.todo-list__label__description`-Wrapper werden entfernt.
* **Modernes Design per CSS:** Die visuelle Checkbox wird als `::before`-Pseudo-Element gerendert – abgerundetes Quadrat, Hover-Zustand, gefüllter Check-State mit SVG-Häkchen, Dark-Mode über `prefers-color-scheme`, Print-Variante. Komplett über CSS-Variablen anpassbar (`--for-checkbox-size`, `--for-checkbox-radius`, `--for-checkbox-checked-bg` u. v. m.).
* **Toggle per Klick:** Klick auf die Checkbox-Zone (links vom Text) schaltet `data-checked` um – in eine `undoManager.transact`-Transaktion gewrappt.
* **Schema-Anpassung:** `ul[class]` und `li[class|data-checked]` werden im PreInit freigeschaltet, sodass TinyMCE die Auszeichnung beim Speichern nicht strippt.

Verwendung im Profil:

```javascript
plugins: 'for_checklist ...',
toolbar: 'for_checklist for_checklist_feature ...',
```

Beispiel-Einbindung der Styles im Frontend (direkt im Template, da `rex_view::addCssFile()` nur im Backend existiert):

```php
echo '<link rel="stylesheet" href="' . rex_addon::get('tinymce')->getAssetsUrl('css/for_checklist.css') . '">';
```

### Neues Plugin: `cleanpaste` – Intelligentes Paste-Cleanup

Komplett neues Paste-System, das PowerPaste (kostenpflichtig) ersetzt und speziell auf typische Copy-&-Paste-Quellen im Redaktionsalltag optimiert ist.

* **Office- & Google-Docs-Bereinigung:** Entfernt automatisch MS Word/Outlook/Google-Docs-spezifische Klassen (`MsoNormal`, `docs-*`), Conditional Comments, `<o:p>`-Namespaces, Smart-Tags und inline mso-Styles bereits auf String-Ebene – bevor das HTML in den Editor kommt.
* **DOM-Level-Cleanup:** Entfernt konfigurierbar `class`, `style`, `id`, `data-*`-Attribute, leere Paragraphen und reduziert `<br>`-Ketten. Füllzeichen (`&nbsp;`, Zero-Width-Space) werden normalisiert.
* **Positiv-Listen statt Blacklists:** Erlaubte Tags, Klassen, Styles, IDs und data-Attribute werden pro Profil definiert – alles andere wird verworfen. Einträge unterstützen **Regex-Patterns** (z. B. `^uk-.*` für alle UIkit-Klassen).
* **Konfigurierbare Cleanup-Stufen:** BR-Reduktion, Leer-Paragraph-Entfernung, Office-Strip und DOM-Bereinigung lassen sich einzeln ein-/ausschalten.
* **Neue Einstellungsseite:** _AddOn → TinyMCE → Paste-Einstellungen_ mit GUI für alle Allow-Lists, ohne Profil-JS anfassen zu müssen.
* **Frontend-kompatibel:** Konfiguration wird direkt in die generierte `profiles.js` als `tinyCleanPasteConfig` eingebettet (nicht mehr via `rex_view::setJsProperty`, das nur im Backend funktioniert).

### Neues Plugin: `mediapaste` – Direkter Medienpool-Upload aus Zwischenablage & Drag-&-Drop

Bilder landen beim Einfügen direkt im REDAXO Medienpool – kein manueller Upload-Umweg mehr.

* **Drag & Drop:** Bilder per Drag-&-Drop in den Editor werden über `images_upload_handler` automatisch in den Medienpool hochgeladen. Original-Dateiname (`<File>.name`) wird übernommen.
* **Copy-Image aus Browser:** "Bild kopieren" aus beliebigen Websites funktioniert – der Binär-Anteil aus der Zwischenablage wird abgegriffen, das Einfügen der externen URL blockiert (synchrones `preventDefault` + `stopImmediatePropagation`). Der Dateiname wird aus `<img src="…">` im Clipboard-HTML extrahiert, inkl. URL-Decoding und Strip von Query-/Fragment-Teilen.
* **Kategorien-Picker:** Dialog zur Auswahl der Medienkategorie beim Upload. Respektiert die Medienkategorie-Berechtigungen des REDAXO-Users (`rex_media_perm`) – inklusive verschachtelter Darstellung mit Einrückung.
* **Default-Kategorie konfigurierbar:** Profil kann eine feste Kategorie-ID vorgeben, dann entfällt der Dialog.
* **Screenshots & Clipboard-Binaries:** Auch reine Binär-Einfügungen ohne HTML-Begleitung (Screenshots, Ausschnitte aus Bildbearbeitung) werden sauber verarbeitet und bekommen einen `image-<timestamp>.<ext>`-Namen, wenn kein Original verfügbar ist.
* **TinyMCE-interne Blob-Namen neutralisiert:** `mceclip*`, `blobid*`, `imagetools*` werden erkannt und durch saubere Dateinamen ersetzt.
* **Upload-Progress & Fehlerbehandlung:** XHR mit Progress-Callback, Abbruch-Erkennung, JSON-Fehlerrückgabe.
* **Zwei neue API-Endpunkte:**
  * `rex-api-call=tinymce_media_upload` – nimmt `file` + `category_id` entgegen, nutzt `rex_media_service::addMedia()`, gibt `{ location }` zurück.
  * `rex-api-call=tinymce_media_categories` – liefert die erlaubten Kategorien für den aktuellen User (gecached auf Client-Seite).

### Infrastruktur

* **Config-Bridge:** `TinyMce\Creator\Profiles::profilesCreate()` bettet Plugin-Konfigurationen als JS-Konstanten (`tinyCleanPasteConfig`, `tinyMediaUploadConfig`, `tinyExternalPlugins`) in `assets/generated/profiles.js` ein. Damit funktionieren alle neuen Features nahtlos im Backend **und** im Frontend.
* **Neue Sprachkeys:** `tinymce_cleanpaste_*`, `tinymce_paste_settings`, `mediapaste_*`, `tinymce_media_no_category` (de_de / en_gb).
* **Rexstan-Clean:** Alle neuen und geänderten Dateien bestehen `php redaxo/bin/console rexstan:analyze`.


Version 8.2.6
-------------------------------

### Bugfixes
* Fix: Style-Sets wurden bei mehreren Editoren mit demselben Profil auf einer Seite doppelt in das Styles-Dropdown eingebunden. Ursache war eine direkte Objektreferenz auf `tinyprofiles[profile]` statt eines Klons – Mutationen wie `style_formats.concat(...)` haben das globale Cache-Objekt verändert. Behoben durch `Object.assign({}, tinyprofiles[profile])` in `base.js`
* Fix: `registerFormats` in `base.js` übergibt ab sofort nur definierte Properties an `editor.formatter.register()`. Undefinierte Properties (z.B. `inline: undefined` bei Selector-Formaten) konnten TinyMCEs internen Format-Typ-Erkennungsmechanismus stören und dazu führen, dass Listen-, Tabellen- und Bildstile nicht griffen
* Fix: Alle Format-Items in den Default Style-Sets (UIkit3, Bootstrap5) erhalten jetzt explizite `name`-Properties. Der zuvor automatisch aus dem Titel generierte Name war bei Sonderzeichen (Umlaute) und Leerzeichen unzuverlässig und konnte Kollisionen verursachen
* Fix: UIkit3 Style-Set "Überschriften" enthielt nur UIkit-spezifische Heading-Varianten. Ergänzt um normale `h1`–`h6` ohne Klasse als erste Einträge der Gruppe


Version 8.2.3
-------------------------------

### Bugfix
* Fix: `html`-Block in `assets/styles/base.css` entfernt, der `height: auto` und `min-height: 100%` setzte und damit die REDAXO-Backend-Navigation beim Scrollen blockierte (Backend-Header wurde nicht mehr aus- und eingeblendet) – Issue #139


Version 8.2.0
-------------------------------

### Neues Plugin: FOR Images

Komplett neues Bildformatierungs-Plugin mit umfangreichen Features:

* **Preset-basierte Konfiguration:** Breiten, Ausrichtung und Effekte werden über JSON-Arrays im Profil definiert
* **CSS-Framework Support:** Vordefinierte Templates für UIkit 3, Bootstrap 5 und allgemeine CSS-Klassen
* **Responsive Breakpoints:** Automatische Generierung von responsive Klassen (@s, @m, @l für UIkit; sm, md, lg für Bootstrap)
* **Figure-Wrapping:** Bilder werden automatisch in `<figure>` gewrappt für korrektes Float-Verhalten
* **Bildunterschriften:** Eigener Caption-Button zum Hinzufügen/Entfernen von `<figcaption>`
* **Alt-Text Button:** Schnelles Bearbeiten des Alt-Textes mit visuellem Status (aktiv = Alt-Text vorhanden)
* **Effekte:** Schatten, abgerundete Ecken, Rahmen als toggle-bare Klassen
* **Kein manuelles Resize:** Resize-Handles werden deaktiviert, Größen nur über Presets
* **Aspect Ratio erhalten:** width/height Attribute bleiben für Browser-Ratio-Berechnung erhalten

### Konfiguration im Profil

```javascript
plugins: 'for_images ...',
imagewidth_presets: [
    {label: 'Original', class: ''},
    {label: 'Klein', class: 'uk-width-small@m'},
    {label: '50%', class: 'uk-width-1-2@m'}
],
imagealign_presets: [
    {label: 'Links', class: 'uk-float-left uk-margin-right uk-margin-bottom'},
    {label: 'Rechts', class: 'uk-float-right uk-margin-left uk-margin-bottom'}
],
imageeffect_presets: [
    {label: 'Schatten', class: 'uk-box-shadow-medium'},
    {label: 'Abgerundet', class: 'uk-border-rounded'}
]
```

### Profil-Assistent

* Neue UI-Sektion "Bildformatierung" im Profil-Builder
* Template-Auswahl (UIkit 3, Bootstrap 5, Allgemein)
* Breakpoint-Selektor für responsive Klassen
* JSON-Textareas für individuelle Anpassungen

### Bugfixes & Verbesserungen
* Fix: Inline-Styles auf Bildern werden entfernt, nur CSS-Klassen verwendet
* Fix: Content-Styles für Editor-Preview aller Framework-Klassen


Version 8.1.1
-------------------------------
Vendor-Update TinyMCE: ^8.2.2 → 8.3.1


Version 8.1.0
-------------------------------

### Neue Features
* **Style-Sets:** Neue zentrale Verwaltung von CSS-Framework-spezifischen Styles.
    * UIkit 3, Bootstrap 5 und eigene Style-Definitionen.
    * Profil-Zuordnung: Style-Sets können einzelnen Profilen zugewiesen werden.
    * Import/Export von Style-Sets als JSON.
    * Demo-Sets für UIkit 3 und Bootstrap 5 vorinstallierbar.
* **Verbesserter Styles-Button:** Eigener "stylesets" Button mit vollständiger Unterstützung für verschachtelte Menüs.
* **Format-Menü Integration:** Style-Sets sind auch über das Format-Menü erreichbar.

### Bugfixes
* Fix: Button-Styles verwenden nun korrekt `selector` statt `inline` für `<a>`-Elemente.
* Fix: Eindeutige Format-Namen verhindern Kollisionen zwischen Buttons, Backgrounds, Cards etc.
* Fix: CSS-Ladereihenfolge korrigiert (Profil-CSS überschreibt globale Styles).

### Verbesserungen
* Style-Sets werden über die Datenbank verwaltet (`rex_tinymce_stylesets`).
* Extension Point `TINYMCE_GLOBAL_OPTIONS` für globale TinyMCE-Optionen.
* Bessere Debug-Ausgaben in der Browser-Konsole.

Version 8.0.0
-------------------------------

### Neue Features
* **Snippets (Textbausteine):** Neues Plugin zur Verwaltung und Nutzung von HTML-Snippets.
    * Eigene Backend-Seite zur Verwaltung der Snippets.
    * Dynamisches Nachladen der Snippets im Editor via API (`rex_api_tinymce_get_snippets`).
    * Integration in den Profil-Assistenten.
* **Link YForm Plugin:**
    * Konfigurations-Assistent im Profil-Builder hinzugefügt.
    * Dokumentation für Output-Filter und Konfiguration erweitert.
* **Entwickler-Tools:**
    * Neue `PluginRegistry` Klasse zur einfachen Registrierung externer Plugins.
    * Eigener "Entwickler"-Reiter im Backend mit Dokumentation.
    * `DEVS.md` hinzugefügt.

### TinyMCE 8.2.2 Update
* Upgrade auf TinyMCE 8.2.2
* TinyMCE i18n auf 25.11.17 aktualisiert
* Automatische GitHub Action für wöchentliche Vendor-Updates

### Build-System Modernisierung
* **Grunt komplett eliminiert** - Ersetzt durch esbuild
* **309 npm-Pakete weniger** - Alte Build-Tools entfernt (Grunt, Webpack, Rollup)
* **pnpm statt yarn** - Modernes Package-Management mit Workspaces
* Neue einfache build.js Scripts für custom_plugins
* Deutlich schnellere Build-Zeiten (< 1 Sekunde pro Plugin)
* Fix: Plugins werden nun korrekt sowohl nach `assets/scripts` als auch `assets/vendor` kopiert, um "Dynamic require" Fehler zu vermeiden.

### Media Manager Integration
* Automatische Media Manager Integration für Bildtypen (JPG, PNG, GIF, WebP)
* Intelligente Dateitypprüfung für selektive Nutzung
* SVG, TIFF, BMP, Video und Audio nutzen direkten /media/ Pfad
* Konfigurierbar über TinyMCE Profile (tinymce_media_type)

### Installation & Updates
* Separierte Install/Update-Logik mit manueller Migrations-Seite
* Transaction-basierte Datenbankupdates
* SQL-Escaping in profiles.sql korrigiert
* Neue ensure_table.php für strukturierte Migrations

### Profil-Management
* Import/Export von Profilen mit Überschreiben-Option
* Profile-Preview direkt in der Übersicht
* Verbesserte UI und Fehlervermeidungen
* Profile-JavaScript wird dynamisch generiert
* Profil "full" ist nun vor versehentlichem Löschen geschützt.

### Custom Plugins
* link_yform, phonelink, quote auf esbuild migriert
* Lizenz-Header optional
* @ephox/* und tinymce als external markiert
* README für Entwickler hinzugefügt

### CI/CD
* Automatische TinyMCE Vendor Updates via GitHub Action
* Wöchentliche Checks (Montag 2:00 UTC)
* Automatische PR-Erstellung bei neuen Versionen
* Dependabot entfernt (Updates selbst verwaltet)

### Bugfixes
* jQuery.alphanum auf Upstream aktualisiert
* Runtime-Copying vermieden
* Diverse Warnungen behoben
* TinyMCE 5 Reste aus Standard-Profilen entfernt

Version 8.0.0-beta1
-------------------------------

* Major migration to TinyMCE 8 and rework of installation/update flow
* Separate install / update logic — profile migrations are now manual via the admin migration page
* New build-time asset pipeline using pnpm + esbuild; TinyMCE vendor files are copied into the addon
* Custom plugins are built and copied into assets/scripts/tinymce/plugins and into vendor plugins so they work out-of-the-box
* Added import/export of profiles (with overwrite) and a preview action on the profiles list
* UI & bug fixes: avoid runtime copying, fix warnings, updated jquery.alphanum to upstream

Version 6.1.1
-------------------------------

* remove TinyMCE 5 stuff from default profiles and subsitute with TinyMCE 6 buttons

/* ==================================================================
 *  for_chars_symbols – TinyMCE plugin (FriendsOfREDAXO)
 *  ------------------------------------------------------------------
 *  Ein vereinter Picker für:
 *   - Sonderzeichen (nach Kategorien, suchbar)
 *   - Native Emojis (nach Kategorien, suchbar, Skintone optional)
 *   - Typografie-Helfer (unsichtbare Zeichen, Ellipse, Gedankenstrich,
 *     korrekte Anführungszeichen für DE/DE-CH/EN/FR, Dash-/NBSP-
 *     Normalisierung auf der Selektion)
 *   - Favoriten (pro Browser via localStorage) + Zuletzt verwendet
 *
 *  Toolbar:     for_chars_symbols
 *  Menü:        for_chars_symbols
 *  Shortcut:    Strg/⌘ + Shift + I
 *  Commands:    forCharsSymbolsOpen
 *
 *  Optionale Editor-Parameter:
 *      for_chars_symbols_locale: 'de' | 'de-ch' | 'en' | 'fr'   (default: 'de')
 *      for_chars_symbols_autoreplace: true|false                (default: false)
 *
 *  Save-Strategie: Es werden echte Unicode-Zeichen eingefügt
 *  (—, „, ", …), außer bei sonst unsichtbaren Steuerzeichen:
 *  &shy; und &nbsp; werden als HTML-Entity eingefügt, damit sie
 *  im Quelltext erkennbar bleiben.
 *  ================================================================== */

(function () {
    'use strict';

    /* ---------------- i18n: UI-Sprache = Editor-Sprache ---------------- */
    // Hinweis: for_chars_symbols_locale steuert nur den Anführungszeichen-Stil
    // (Typografie), nicht die Sprache der Oberfläche.

    function getLang(editor) {
        var lang = '';
        try { lang = editor && editor.options ? editor.options.get('language') : ''; } catch (_e) {}
        return /^de/i.test(String(lang || document.documentElement.lang || 'de')) ? 'de' : 'en';
    }
    function t(lang, de, en) { return lang === 'de' ? de : en; }
    function tr(editor, de, en) { return t(getLang(editor), de, en); }

    // Englische Namen für Zeichen, Gruppen, Flaggen und Länder (Schlüssel = deutscher Name).
    // Fehlt ein Eintrag, ist der Name in beiden Sprachen gleich.
    var NAMES_EN = {
        // Gruppen
        'Währung': 'Currency', 'Mathematik': 'Math', 'Pfeile': 'Arrows', 'Typografie': 'Typography',
        'Anführungszeichen': 'Quotation marks', 'Unsichtbar / Steuerzeichen': 'Invisible / control characters',
        'Griechisch': 'Greek', 'Gesten': 'Gestures', 'Menschen': 'People', 'Tiere': 'Animals',
        'Essen': 'Food & drink', 'Reisen': 'Travel', 'Objekte': 'Objects', 'Symbole': 'Symbols', 'Flaggen': 'Flags',
        // Währung
        'US-Dollar': 'US dollar', 'Pfund': 'Pound', 'Schekel': 'Shekel', 'Hrywnja': 'Hryvnia',
        'Rupie': 'Rupee', 'Rubel': 'Ruble', 'Gulden': 'Guilder',
        // Mathematik
        'Plus/Minus': 'Plus/minus', 'Mal': 'Multiplication', 'Geteilt': 'Division', 'Gleich': 'Equals',
        'Ungleich': 'Not equal', 'Ungefähr': 'Approximately', 'Identisch': 'Identical',
        'Kleiner-gleich': 'Less than or equal', 'Größer-gleich': 'Greater than or equal',
        'Unendlich': 'Infinity', 'Wurzel': 'Square root', 'Summe': 'Sum', 'Produkt': 'Product',
        'Partielle Ableitung': 'Partial derivative', 'Mikro': 'Micro', 'Grad': 'Degree',
        'Minute / Prime': 'Minute / prime', 'Sekunde / Doppelprime': 'Second / double prime',
        'Promille': 'Per mille', 'Ein Viertel': 'One quarter', 'Ein Halb': 'One half',
        'Drei Viertel': 'Three quarters', 'Hoch 1': 'Superscript 1', 'Hoch 2': 'Superscript 2', 'Hoch 3': 'Superscript 3',
        // Pfeile
        'Pfeil links': 'Left arrow', 'Pfeil rechts': 'Right arrow', 'Pfeil oben': 'Up arrow', 'Pfeil unten': 'Down arrow',
        'Pfeil links/rechts': 'Left-right arrow', 'Pfeil oben/unten': 'Up-down arrow',
        'Doppelpfeil links': 'Double left arrow', 'Doppelpfeil rechts': 'Double right arrow',
        'Doppelpfeil oben': 'Double up arrow', 'Doppelpfeil unten': 'Double down arrow',
        'Doppelpfeil links/rechts': 'Double left-right arrow',
        'Zurück': 'Return', 'Vorwärts': 'Forward', 'Wiederholen': 'Redo', 'Rückgängig': 'Undo',
        'Pfeil rechts (fett)': 'Right arrow (bold)', 'Pfeil rechts (schmal)': 'Right arrow (narrow)',
        // Typografie
        'Halbgeviertstrich (en-dash)': 'En dash', 'Geviertstrich (em-dash)': 'Em dash',
        'Auslassungspunkte': 'Ellipsis', 'Mittelpunkt': 'Middle dot', 'Hinweis': 'Reference mark',
        'Ausrufezeichen invers': 'Inverted exclamation mark', 'Fragezeichen invers': 'Inverted question mark',
        'Paragraph': 'Section sign', 'Absatz': 'Pilcrow (paragraph)', 'Double Dagger': 'Double dagger',
        'Nummer': 'Numero sign', 'Produced': 'Sound recording copyright',
        // Anführungszeichen
        'DE Anführung unten': 'German opening quote (low)', 'DE Anführung oben': 'German closing quote',
        'DE Halbanführung unten': 'German single opening quote (low)', 'DE Halbanführung oben': 'German single closing quote',
        'FR Guillemet links': 'French guillemet left', 'FR Guillemet rechts': 'French guillemet right',
        'FR Guillemet einfach links': 'French single guillemet left', 'FR Guillemet einfach rechts': 'French single guillemet right',
        'EN Anführung links': 'English opening quote', 'EN Anführung rechts': 'English closing quote',
        'EN Halbanführung links': 'English single opening quote', 'EN Halbanführung rechts': 'English single closing quote / apostrophe',
        'Gerade doppelt': 'Straight double quote', 'Gerade einfach': 'Straight single quote',
        // Unsichtbar / Steuerzeichen
        'Geschütztes Leerzeichen (nbsp)': 'Non-breaking space (nbsp)',
        'Schmales Leerzeichen (thinsp)': 'Thin space (thinsp)',
        'Schmales geschütztes Leerzeichen (nnbsp)': 'Narrow non-breaking space (nnbsp)',
        'Weiches Trennzeichen (shy)': 'Soft hyphen (shy)',
        'Nullbreites Leerzeichen (zwsp)': 'Zero-width space (zwsp)',
        'Left-to-right Mark': 'Left-to-right mark', 'Right-to-left Mark': 'Right-to-left mark',
        // Griechisch
        'omikron': 'omicron', 'ypsilon': 'upsilon',
        // Emoji
        'thumbs_up daumen hoch': 'thumbs_up', 'thumbs_down daumen runter': 'thumbs_down',
        'deutschland': 'germany', 'österreich': 'austria', 'schweiz': 'switzerland', 'frankreich': 'france',
        'italien': 'italy', 'spanien': 'spain', 'niederlande': 'netherlands', 'belgien': 'belgium',
        'polen': 'poland', 'tschechien': 'czechia', 'ungarn': 'hungary', 'dänemark': 'denmark',
        'schweden': 'sweden', 'norwegen': 'norway', 'finnland': 'finland', 'island': 'iceland',
        'irland': 'ireland', 'griechenland': 'greece', 'türkei': 'turkey', 'indien': 'india',
        'brasilien': 'brazil', 'kanada': 'canada', 'australien': 'australia', 'mexiko': 'mexico',
        'weiße_flagge': 'white_flag', 'schwarze_flagge': 'black_flag', 'regenbogen': 'rainbow', 'pirat': 'pirate',
        // Länder (Telefonnummern)
        'Deutschland': 'Germany', 'Österreich': 'Austria', 'Schweiz': 'Switzerland', 'Frankreich': 'France',
        'Italien': 'Italy', 'Spanien': 'Spain', 'Niederlande': 'Netherlands', 'Belgien': 'Belgium',
        'Luxemburg': 'Luxembourg', 'Dänemark': 'Denmark', 'Schweden': 'Sweden', 'Norwegen': 'Norway',
        'Finnland': 'Finland', 'Polen': 'Poland', 'Tschechien': 'Czechia', 'Slowakei': 'Slovakia',
        'Ungarn': 'Hungary', 'Griechenland': 'Greece', 'Irland': 'Ireland',
        'Großbritannien': 'United Kingdom', 'USA/Kanada': 'USA/Canada'
    };
    // Rückwärts-Tabelle, damit gespeicherte Favoriten/Zuletzt-Einträge (Label in der
    // Sprache zum Zeitpunkt des Speicherns) in der aktuellen Sprache erscheinen.
    var NAMES_DE = {};
    Object.keys(NAMES_EN).forEach(function (k) {
        if (!hasOwn(NAMES_DE, NAMES_EN[k])) { NAMES_DE[NAMES_EN[k]] = k; }
    });

    function hasOwn(obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); }

    // Name (deutsch oder englisch) in der UI-Sprache anzeigen.
    function localName(lang, name) {
        name = String(name == null ? '' : name);
        if (lang === 'de') {
            return hasOwn(NAMES_EN, name) ? name : (hasOwn(NAMES_DE, name) ? NAMES_DE[name] : name);
        }
        return hasOwn(NAMES_EN, name) ? NAMES_EN[name] : name;
    }

    // Suchbegriffe: deutscher und englischer Name.
    function searchTerms(name) {
        return localName('de', name) + ' ' + localName('en', name);
    }

    /* ---------------- Daten: Sonderzeichen ---------------- */

    var CHAR_GROUPS = [
        {
            name: 'Währung',
            items: [
                ['€', 'Euro'], ['$', 'US-Dollar'], ['£', 'Pfund'], ['¥', 'Yen / Yuan'],
                ['¢', 'Cent'], ['₣', 'Franc'], ['₤', 'Lira'], ['₩', 'Won'], ['₪', 'Schekel'],
                ['₫', 'Dong'], ['₱', 'Peso'], ['₲', 'Guaraní'], ['₴', 'Hrywnja'], ['₵', 'Cedi'],
                ['₹', 'Rupie'], ['₺', 'Lira (TR)'], ['₽', 'Rubel'], ['₡', 'Colón'], ['ƒ', 'Gulden']
            ]
        },
        {
            name: 'Mathematik',
            items: [
                ['±', 'Plus/Minus'], ['×', 'Mal'], ['÷', 'Geteilt'], ['=', 'Gleich'],
                ['≠', 'Ungleich'], ['≈', 'Ungefähr'], ['≡', 'Identisch'], ['≤', 'Kleiner-gleich'],
                ['≥', 'Größer-gleich'], ['∞', 'Unendlich'], ['√', 'Wurzel'], ['∑', 'Summe'],
                ['∏', 'Produkt'], ['∫', 'Integral'], ['∂', 'Partielle Ableitung'], ['∆', 'Delta'],
                ['π', 'Pi'], ['Ω', 'Omega'], ['µ', 'Mikro'], ['°', 'Grad'],
                ['′', 'Minute / Prime'], ['″', 'Sekunde / Doppelprime'], ['‰', 'Promille'],
                ['¼', 'Ein Viertel'], ['½', 'Ein Halb'], ['¾', 'Drei Viertel'],
                ['¹', 'Hoch 1'], ['²', 'Hoch 2'], ['³', 'Hoch 3']
            ]
        },
        {
            name: 'Pfeile',
            items: [
                ['←', 'Pfeil links'], ['→', 'Pfeil rechts'], ['↑', 'Pfeil oben'], ['↓', 'Pfeil unten'],
                ['↔', 'Pfeil links/rechts'], ['↕', 'Pfeil oben/unten'],
                ['⇐', 'Doppelpfeil links'], ['⇒', 'Doppelpfeil rechts'], ['⇑', 'Doppelpfeil oben'],
                ['⇓', 'Doppelpfeil unten'], ['⇔', 'Doppelpfeil links/rechts'],
                ['↩', 'Zurück'], ['↪', 'Vorwärts'], ['↻', 'Wiederholen'], ['↺', 'Rückgängig'],
                ['➜', 'Pfeil rechts (fett)'], ['➔', 'Pfeil rechts (schmal)']
            ]
        },
        {
            name: 'Typografie',
            items: [
                ['–', 'Halbgeviertstrich (en-dash)'], ['—', 'Geviertstrich (em-dash)'],
                ['…', 'Auslassungspunkte'], ['•', 'Bullet'], ['‣', 'Triangle bullet'],
                ['·', 'Mittelpunkt'], ['※', 'Hinweis'],
                ['¡', 'Ausrufezeichen invers'], ['¿', 'Fragezeichen invers'],
                ['©', 'Copyright'], ['®', 'Registered'], ['™', 'Trademark'],
                ['§', 'Paragraph'], ['¶', 'Absatz'], ['†', 'Dagger'], ['‡', 'Double Dagger'],
                ['№', 'Nummer'], ['℗', 'Produced'], ['℠', 'Service Mark']
            ]
        },
        {
            name: 'Anführungszeichen',
            items: [
                ['„', 'DE Anführung unten'], ['"', 'DE Anführung oben'],
                ['‚', 'DE Halbanführung unten'], ['\u2019', 'DE Halbanführung oben'],
                ['«', 'FR Guillemet links'], ['»', 'FR Guillemet rechts'],
                ['‹', 'FR Guillemet einfach links'], ['›', 'FR Guillemet einfach rechts'],
                ['\u201C', 'EN Anführung links'], ['\u201D', 'EN Anführung rechts'],
                ['\u2018', 'EN Halbanführung links'], ['\u2019', 'EN Halbanführung rechts'],
                ['"', 'Gerade doppelt'], ["'", 'Gerade einfach']
            ]
        },
        {
            name: 'Unsichtbar / Steuerzeichen',
            items: [
                ['\u00A0', 'Geschütztes Leerzeichen (nbsp)',            { invisible: true, glyph: '\u2423', hint: 'nbsp' }],
                ['\u2009', 'Schmales Leerzeichen (thinsp)',             { invisible: true, glyph: '\u2423', hint: 'thin' }],
                ['\u202F', 'Schmales geschütztes Leerzeichen (nnbsp)',  { invisible: true, glyph: '\u2423', hint: 'nnbsp' }],
                ['\u00AD', 'Weiches Trennzeichen (shy)',                { invisible: true, glyph: '\u00AC', hint: 'shy' }],
                ['\u200B', 'Zero-width space',                          { invisible: true, glyph: '\u25CC', hint: 'zwsp' }],
                ['\u200D', 'Zero-width joiner',                         { invisible: true, glyph: '\u25CC', hint: 'zwj' }],
                ['\u200C', 'Zero-width non-joiner',                     { invisible: true, glyph: '\u25CC', hint: 'zwnj' }],
                ['\u200E', 'Left-to-right Mark',                        { invisible: true, glyph: '\u2192', hint: 'lrm' }],
                ['\u200F', 'Right-to-left Mark',                        { invisible: true, glyph: '\u2190', hint: 'rlm' }]
            ]
        },
        {
            name: 'Griechisch',
            items: [
                ['α', 'alpha'], ['β', 'beta'], ['γ', 'gamma'], ['δ', 'delta'],
                ['ε', 'epsilon'], ['ζ', 'zeta'], ['η', 'eta'], ['θ', 'theta'],
                ['ι', 'iota'], ['κ', 'kappa'], ['λ', 'lambda'], ['μ', 'mu'],
                ['ν', 'nu'], ['ξ', 'xi'], ['ο', 'omikron'], ['π', 'pi'],
                ['ρ', 'rho'], ['σ', 'sigma'], ['τ', 'tau'], ['υ', 'ypsilon'],
                ['φ', 'phi'], ['χ', 'chi'], ['ψ', 'psi'], ['ω', 'omega'],
                ['Α', 'Alpha'], ['Β', 'Beta'], ['Γ', 'Gamma'], ['Δ', 'Delta'],
                ['Θ', 'Theta'], ['Λ', 'Lambda'], ['Π', 'Pi'], ['Σ', 'Sigma'],
                ['Φ', 'Phi'], ['Ψ', 'Psi'], ['Ω', 'Omega']
            ]
        }
    ];

    /* ---------------- Daten: Emojis (curated) ---------------- */

    var EMOJI_GROUPS = [
        {
            name: 'Smileys',
            items: [
                ['😀','grinning'],['😃','smiley'],['😄','smile'],['😁','grin'],['😆','laughing'],
                ['😅','sweat_smile'],['😂','joy'],['🤣','rofl'],['🙂','slight_smile'],['🙃','upside_down'],
                ['😉','wink'],['😊','blush'],['😇','innocent'],['🥰','smiling_face_with_hearts'],
                ['😍','heart_eyes'],['🤩','star_struck'],['😘','kissing_heart'],['😋','yum'],
                ['😛','stuck_out_tongue'],['😜','stuck_out_tongue_winking_eye'],['🤪','zany'],
                ['🤑','money_mouth'],['🤗','hugging'],['🤭','hand_over_mouth'],['🤫','shushing'],
                ['🤔','thinking'],['🤨','raised_eyebrow'],['😐','neutral'],['😑','expressionless'],
                ['😶','no_mouth'],['😏','smirk'],['😒','unamused'],['🙄','rolling_eyes'],
                ['😬','grimacing'],['😌','relieved'],['😔','pensive'],['😴','sleeping'],
                ['😷','mask'],['🤒','thermometer face'],['🤕','bandage'],['🤢','nauseated'],
                ['🤮','vomiting'],['🤧','sneezing'],['🥵','hot'],['🥶','cold'],['😵','dizzy'],
                ['🤯','exploding_head'],['🤠','cowboy'],['🥳','partying'],['😎','sunglasses'],
                ['🤓','nerd'],['🧐','monocle'],['😭','crying'],['😢','tear'],['😤','triumph'],
                ['😠','angry'],['😡','rage'],['🥺','pleading'],['🙏','pray'],['👻','ghost'],
                ['💀','skull'],['👽','alien'],['🤖','robot'],['💩','poop'],['😈','devil']
            ]
        },
        {
            name: 'Gesten',
            items: [
                ['👍','thumbs_up daumen hoch'],['👎','thumbs_down daumen runter'],['👌','ok'],
                ['🤏','pinch'],['✌️','victory'],['🤞','crossed_fingers'],['🤟','love_you'],
                ['🤘','rock'],['🤙','call_me'],['👈','left'],['👉','right'],['👆','up'],
                ['👇','down'],['☝️','index'],['✋','raised_hand'],['🤚','back_of_hand'],
                ['🖐️','open_hand'],['🖖','vulcan'],['👋','wave'],['🤝','handshake'],
                ['🙏','pray'],['💪','muscle'],['🙌','raising_hands'],['👏','clap'],['🫶','heart_hands']
            ]
        },
        {
            name: 'Menschen',
            items: [
                ['👶','baby'],['🧒','child'],['👦','boy'],['👧','girl'],['🧑','person'],
                ['👨','man'],['👩','woman'],['🧓','older'],['👴','grandpa'],['👵','grandma'],
                ['🙋','raising_hand'],['🤷','shrug'],['🙅','no_good'],['🙆','ok_person'],
                ['💁','tipping_hand'],['🙇','bowing'],['🤦','facepalm']
            ]
        },
        {
            name: 'Tiere',
            items: [
                ['🐶','dog'],['🐱','cat'],['🐭','mouse'],['🐹','hamster'],['🐰','rabbit'],
                ['🦊','fox'],['🐻','bear'],['🐼','panda'],['🐨','koala'],['🐯','tiger'],
                ['🦁','lion'],['🐮','cow'],['🐷','pig'],['🐸','frog'],['🐵','monkey'],
                ['🙈','see_no_evil'],['🐔','chicken'],['🐧','penguin'],['🦅','eagle'],
                ['🦉','owl'],['🦇','bat'],['🐺','wolf'],['🐴','horse'],['🦓','zebra'],
                ['🦒','giraffe'],['🐘','elephant'],['🐪','camel'],['🐝','bee'],['🐛','bug'],
                ['🦋','butterfly'],['🐌','snail'],['🐞','ladybug'],['🐜','ant'],['🦂','scorpion'],
                ['🐙','octopus'],['🦑','squid'],['🐠','fish'],['🐟','tropical_fish'],['🐬','dolphin'],
                ['🐳','whale'],['🦈','shark']
            ]
        },
        {
            name: 'Essen',
            items: [
                ['🍎','apple'],['🍐','pear'],['🍊','orange'],['🍋','lemon'],['🍌','banana'],
                ['🍉','watermelon'],['🍇','grapes'],['🍓','strawberry'],['🫐','blueberries'],
                ['🍒','cherries'],['🍑','peach'],['🥭','mango'],['🍍','pineapple'],['🥥','coconut'],
                ['🥝','kiwi'],['🍅','tomato'],['🍆','eggplant'],['🥑','avocado'],['🥦','broccoli'],
                ['🥕','carrot'],['🌽','corn'],['🌶️','chili'],['🥔','potato'],['🧄','garlic'],
                ['🧅','onion'],['🍞','bread'],['🥐','croissant'],['🧀','cheese'],['🥚','egg'],
                ['🍳','cooking'],['🥞','pancakes'],['🥩','steak'],['🍔','burger'],['🍟','fries'],
                ['🍕','pizza'],['🌮','taco'],['🌯','burrito'],['🥗','salad'],['🍝','spaghetti'],
                ['🍜','ramen'],['🍣','sushi'],['🍱','bento'],['🍪','cookie'],['🎂','birthday_cake'],
                ['🍰','cake'],['🧁','cupcake'],['🍩','doughnut'],['🍿','popcorn'],['🍫','chocolate'],
                ['☕','coffee'],['🫖','teapot'],['🍵','tea'],['🥤','drink'],['🧋','bubble_tea'],
                ['🍺','beer'],['🍷','wine'],['🥂','clinking_glasses'],['🍾','champagne']
            ]
        },
        {
            name: 'Reisen',
            items: [
                ['🚗','car'],['🚕','taxi'],['🚌','bus'],['🏎️','racing_car'],['🚓','police_car'],
                ['🚑','ambulance'],['🚒','fire_engine'],['🚚','delivery_truck'],['🚜','tractor'],
                ['🛴','scooter'],['🚲','bicycle'],['🛵','motor_scooter'],['🏍️','motorcycle'],
                ['🚨','police_light'],['🚆','train'],['🚇','metro'],['🚊','tram'],['🚄','high_speed_train'],
                ['✈️','airplane'],['🛫','takeoff'],['🛬','landing'],['🚀','rocket'],['🛸','ufo'],
                ['🚁','helicopter'],['⛵','sailboat'],['🚤','speedboat'],['🛳️','cruise_ship'],
                ['🚢','ship'],['⚓','anchor'],['⛽','fuel'],['🚧','construction'],['🚦','traffic_light'],
                ['🏁','checkered_flag'],['🗺️','map']
            ]
        },
        {
            name: 'Objekte',
            items: [
                ['📱','phone'],['💻','laptop'],['⌨️','keyboard'],['🖥️','desktop'],['🖨️','printer'],
                ['🖱️','mouse'],['💾','floppy'],['💿','cd'],['📀','dvd'],['📷','camera'],
                ['📹','videocamera'],['🎥','movie_camera'],['🎞️','film_strip'],['📞','phone_receiver'],
                ['📺','tv'],['📻','radio'],['🎙️','mic'],['⏰','alarm_clock'],['⌛','hourglass'],
                ['⏳','hourglass_flowing'],['🔋','battery'],['🔌','plug'],['💡','bulb'],
                ['🔦','flashlight'],['🕯️','candle'],['💸','money_with_wings'],['💵','dollar_banknote'],
                ['💴','yen_banknote'],['💶','euro_banknote'],['💷','pound_banknote'],['🪙','coin'],
                ['💰','money_bag'],['💳','credit_card'],['💎','diamond'],['⚖️','balance'],
                ['🔧','wrench'],['🔨','hammer'],['🛠️','hammer_and_wrench'],['⛏️','pick'],
                ['🔩','nut_and_bolt'],['⚙️','gear'],['🧲','magnet'],['🔭','telescope'],
                ['🔬','microscope'],['💊','pill'],['💉','syringe'],['🩸','blood'],['🌡️','thermometer']
            ]
        },
        {
            name: 'Symbole',
            items: [
                ['❤️','red_heart'],['🧡','orange_heart'],['💛','yellow_heart'],['💚','green_heart'],
                ['💙','blue_heart'],['💜','purple_heart'],['🖤','black_heart'],['🤍','white_heart'],
                ['🤎','brown_heart'],['💔','broken_heart'],['💕','two_hearts'],['💞','revolving_hearts'],
                ['💖','sparkling_heart'],['💘','heart_arrow'],['💝','heart_ribbon'],['💟','heart_decoration'],
                ['☮️','peace'],['✝️','cross'],['☸️','dharma'],['✡️','star_of_david'],['☯️','yin_yang'],
                ['⚛️','atom'],['☢️','radioactive'],['☣️','biohazard'],['❌','x'],['⭕','o'],['🛑','stop'],
                ['⛔','no_entry'],['🚫','prohibited'],['💯','100'],['‼️','exclamation_double'],
                ['⁉️','interrobang'],['⚠️','warning'],['🔰','beginner'],['♻️','recycling'],
                ['✅','check_mark'],['✔️','heavy_check'],['☑️','ballot_check'],['⭐','star'],
                ['🌟','glowing_star'],['🔥','fire'],['💥','boom'],['💢','anger'],['💤','zzz'],
                ['🔔','bell'],['🔕','bell_off'],['🎵','note'],['🎶','notes'],['💬','speech'],
                ['💭','thought'],['🗯️','anger_bubble']
            ]
        },
        {
            name: 'Flaggen',
            items: [
                ['🇩🇪','deutschland'],['🇦🇹','österreich'],['🇨🇭','schweiz'],['🇪🇺','eu'],
                ['🇬🇧','uk'],['🇺🇸','usa'],['🇫🇷','frankreich'],['🇮🇹','italien'],['🇪🇸','spanien'],
                ['🇳🇱','niederlande'],['🇧🇪','belgien'],['🇵🇱','polen'],['🇨🇿','tschechien'],
                ['🇭🇺','ungarn'],['🇩🇰','dänemark'],['🇸🇪','schweden'],['🇳🇴','norwegen'],
                ['🇫🇮','finnland'],['🇮🇸','island'],['🇮🇪','irland'],['🇵🇹','portugal'],
                ['🇬🇷','griechenland'],['🇹🇷','türkei'],['🇺🇦','ukraine'],['🇯🇵','japan'],
                ['🇨🇳','china'],['🇰🇷','korea'],['🇮🇳','indien'],['🇧🇷','brasilien'],['🇨🇦','kanada'],
                ['🇦🇺','australien'],['🇲🇽','mexiko'],['🏳️','weiße_flagge'],['🏴','schwarze_flagge'],
                ['🏳️‍🌈','regenbogen'],['🏴‍☠️','pirat']
            ]
        }
    ];

    /* ---------------- Typografie-Helfer ---------------- */

    var HELPER_INSERTS = [
        { label: 'Geschütztes Leerzeichen (nbsp)', value: '\u00A0', invisible: true, glyph: '\u2423' },
        { label: 'Schmales geschütztes Leerzeichen (nnbsp)', value: '\u202F', invisible: true, glyph: '\u2423' },
        { label: 'Weiches Trennzeichen (shy)', value: '\u00AD', invisible: true, glyph: '\u00AC' },
        { label: 'Halbgeviertstrich (en-dash)', value: '\u2013' },
        { label: 'Geviertstrich (em-dash)', value: '\u2014' },
        { label: 'Auslassungspunkte', value: '\u2026' },
        { label: 'Copyright', value: '\u00A9' },
        { label: 'Registered', value: '\u00AE' },
        { label: 'Trademark', value: '\u2122' }
    ];

    var HELPER_ACTIONS = [
        { id: 'quotes_de',    label: 'Markierung in „deutsche Anführungszeichen" setzen' },
        { id: 'quotes_dech',  label: 'Markierung in «Schweizer Anführungszeichen» setzen' },
        { id: 'quotes_en',    label: 'Markierung in "englische Anführungszeichen" setzen' },
        { id: 'quotes_fr',    label: 'Markierung in « französische Anführungszeichen » setzen' },
        { id: 'normalize',    label: 'Typografie normalisieren (Dashes, Ellipse, Quotes, ...)' },
        { id: 'dash_numbers', label: 'Bindestriche in Zahlenbereichen → en-dash (1990-2000 → 1990–2000)' },
        { id: 'nbsp_units',   label: 'Geschütztes Leerzeichen vor Einheiten setzen (5 kg → 5 kg)' },
        { id: 'softhyphen',   label: 'Weiche Trennstellen in langen Wörtern vorschlagen' },
        { id: 'phone_intl',   label: 'Telefonnummer(n) → international (E.164, +49 …)' },
        { id: 'phone_nat',    label: 'Telefonnummer(n) → national (0 …)' },
        { id: 'find_wrong',   label: 'Typografische „Sünden" im Editor visuell markieren' }
    ];

    var HELPER_ACTIONS_EN = {
        quotes_de:    'Wrap selection in „German quotation marks“',
        quotes_dech:  'Wrap selection in «Swiss quotation marks»',
        quotes_en:    'Wrap selection in “English quotation marks”',
        quotes_fr:    'Wrap selection in « French quotation marks »',
        normalize:    'Normalize typography (dashes, ellipsis, quotes, ...)',
        dash_numbers: 'Hyphens in number ranges → en dash (1990-2000 → 1990–2000)',
        nbsp_units:   'Insert non-breaking space before units (5 kg → 5 kg)',
        softhyphen:   'Suggest soft hyphens in long words',
        phone_intl:   'Phone number(s) → international (E.164, +49 …)',
        phone_nat:    'Phone number(s) → national (0 …)',
        find_wrong:   'Highlight typographic “sins” in the editor'
    };

    /* ---------------- Storage: Favoriten + Recent ---------------- */

    var LS_FAV = 'forCharsSymbols.favs';
    var LS_RECENT = 'forCharsSymbols.recent';
    var RECENT_MAX = 24;

    function readLs(key) {
        try { return JSON.parse(window.localStorage.getItem(key) || '[]'); }
        catch (_e) { return []; }
    }
    function writeLs(key, list) {
        try { window.localStorage.setItem(key, JSON.stringify(list.slice(0, 120))); }
        catch (_e) { /* quota / private mode – ignore */ }
    }
    function getFavs()   { return readLs(LS_FAV); }
    function getRecent() { return readLs(LS_RECENT); }

    function sameItem(a, b) {
        return a && b && a.kind === b.kind && a.value === b.value;
    }
    function toggleFav(item) {
        var list = getFavs();
        var idx = -1;
        for (var i = 0; i < list.length; i++) { if (sameItem(list[i], item)) { idx = i; break; } }
        if (idx >= 0) { list.splice(idx, 1); }
        else { list.unshift(item); }
        writeLs(LS_FAV, list);
        return idx < 0; // true, wenn neu aufgenommen
    }
    function isFav(item) {
        var list = getFavs();
        for (var i = 0; i < list.length; i++) { if (sameItem(list[i], item)) { return true; } }
        return false;
    }
    function addRecent(item) {
        var list = getRecent();
        for (var i = list.length - 1; i >= 0; i--) { if (sameItem(list[i], item)) { list.splice(i, 1); } }
        list.unshift(item);
        if (list.length > RECENT_MAX) { list.length = RECENT_MAX; }
        writeLs(LS_RECENT, list);
    }

    /* ---------------- Typografie-Transformationen ---------------- */

    var QUOTE_PRESETS = {
        de:    { open: '\u201E', close: '\u201C', innerOpen: '\u201A', innerClose: '\u2018' },
        'de-ch': { open: '\u00AB', close: '\u00BB', innerOpen: '\u2039', innerClose: '\u203A' },
        en:    { open: '\u201C', close: '\u201D', innerOpen: '\u2018', innerClose: '\u2019' },
        fr:    { open: '\u00AB\u00A0', close: '\u00A0\u00BB', innerOpen: '\u2039\u00A0', innerClose: '\u00A0\u203A' }
    };

    function wrapQuotes(text, locale) {
        var q = QUOTE_PRESETS[locale] || QUOTE_PRESETS.de;
        // Innere gerade Quotes hochleveln.
        var inner = text.replace(/"([^"]*)"/g, q.innerOpen + '$1' + q.innerClose)
                        .replace(/'([^']*)'/g, q.innerOpen + '$1' + q.innerClose);
        return q.open + inner + q.close;
    }

    // Unit-Liste für NBSP vor Einheiten.
    var UNITS = ['kg','g','mg','µg','t','l','ml','cl','dl','m','cm','mm','km','km/h','mph',
                 'h','min','s','ms','Hz','kHz','MHz','GHz','%','\u2030','\u00B0C','\u00B0F','K',
                 'W','kW','MW','V','mV','A','mA','\u03A9','\u00B0','\u20AC','EUR','USD','CHF','GBP'];

    function insertNbspBeforeUnits(text) {
        var pattern = new RegExp('(\\d)\\s+(' + UNITS.map(escRegex).join('|') + ')\\b', 'g');
        return text.replace(pattern, '$1\u00A0$2');
    }
    function escRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

    function enDashNumberRanges(text) {
        // 1990-2000, aber nicht in Bindestrich-Wörtern wie „E-Mail".
        return text.replace(/(\d)\s?-\s?(\d)/g, '$1\u2013$2');
    }

    function normalizeTypography(text, locale) {
        var out = text;
        // Dreipunkt → Ellipse.
        out = out.replace(/\.{3}/g, '\u2026');
        // Doppelter Bindestrich → em-dash.
        out = out.replace(/--/g, '\u2014');
        // Zahlenbereiche → en-dash.
        out = enDashNumberRanges(out);
        // Falsch gerade doppelte Quotes → locale-spezifisch (paarweise).
        var q = QUOTE_PRESETS[locale] || QUOTE_PRESETS.de;
        var flip = true;
        out = out.replace(/"/g, function () { flip = !flip; return flip ? q.close : q.open; });
        flip = true;
        out = out.replace(/'/g, function () { flip = !flip; return flip ? q.innerClose : q.innerOpen; });
        // Doppelte Spaces reduzieren.
        out = out.replace(/ {2,}/g, ' ');
        // NBSP vor Einheiten.
        out = insertNbspBeforeUnits(out);
        // z. B. / z.B. → z.\u00a0B.
        out = out.replace(/\bz\.\s?B\./g, 'z.\u00A0B.').replace(/\bd\.\s?h\./g, 'd.\u00A0h.').replace(/\bu\.\s?a\./g, 'u.\u00A0a.');
        return out;
    }

    function suggestSoftHyphens(text) {
        // Brich nur lange Wörter (>10 Zeichen) an typischen Silbengrenzen.
        return text.replace(/[A-Za-zÄÖÜäöüß]{11,}/g, function (word) {
            var out = '';
            for (var i = 0; i < word.length; i++) {
                out += word[i];
                if (i > 2 && i < word.length - 3 && (i - 3) % 4 === 0) {
                    out += '\u00AD'; // soft hyphen
                }
            }
            return out;
        });
    }

    function highlightWrongTypography(body, lang) {
        if (!body) { return 0; }
        var html = body.innerHTML;
        var count = 0;
        var patterns = [
            { re: /(?<!class="[^"]*fcs-warn[^"]*")"[^"<>]{1,200}?"/g, msg: t(lang, 'Gerade "Anführungszeichen"', 'Straight "quotation marks"') },
            { re: /'[^'<>\n]{1,80}'/g, msg: t(lang, "Gerade 'Halbanführungszeichen'", "Straight 'single quotation marks'") },
            { re: /\.{3}/g, msg: t(lang, 'Dreipunkt statt Ellipse', 'Three dots instead of ellipsis') },
            { re: /--/g, msg: t(lang, 'Doppelter Bindestrich statt Gedankenstrich', 'Double hyphen instead of dash') },
            { re: / {2,}/g, msg: t(lang, 'Doppelte Leerzeichen', 'Double spaces') }
        ];
        // Primitive Ersetzung – wir kapseln passende Textpassagen in <span class="fcs-warn">.
        // Achtung: Das passiert im Dom des Editors (Save würde die Spans mitnehmen), deshalb
        // fügen wir eine data-mce-temp Marker-Klasse nach, die beim Save wieder entfernt werden kann.
        html = html.replace(/>([^<]+)</g, function (_m, textSeg) {
            var seg = textSeg;
            patterns.forEach(function (p) {
                seg = seg.replace(p.re, function (hit) {
                    count++;
                    return '<span class="fcs-warn" data-mce-bogus="1" title="' + p.msg.replace(/"/g,'&quot;') + '">' + hit + '</span>';
                });
            });
            return '>' + seg + '<';
        });
        body.innerHTML = html;
        return count;
    }

    /* ---------------- HTML-Panels (für TinyMCE Dialog) ---------------- */

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;')
            .replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#039;');
    }

    function cellHtml(kind, rawValue, label, extra, lang) {
        extra = extra || {};
        var display = extra.invisible ? (extra.glyph || '\u2423') : esc(rawValue);
        var title = esc(label + ' · U+' + rawValue.codePointAt(0).toString(16).toUpperCase());
        return '<div class="fcs-cell" role="gridcell">'
            + '<button type="button" class="fcs-btn" title="' + title + '"'
            +   ' data-fcs-insert="' + esc(rawValue) + '"'
            +   ' data-fcs-kind="' + esc(kind) + '"'
            +   ' data-fcs-label="' + esc(label) + '"'
            +   ' data-fcs-terms="' + esc(searchTerms(label)) + '"'
            +   (extra.invisible ? ' data-fcs-invisible="1"' : '')
            +   (extra.hint ? ' data-fcs-hint="' + esc(extra.hint) + '"' : '')
            + '>'
            +   '<span class="fcs-glyph' + (extra.invisible ? ' fcs-glyph--invisible' : '') + '" aria-hidden="true">' + display + '</span>'
            +   '<span class="fcs-name">' + esc(label) + '</span>'
            + '</button>'
            + '<button type="button" class="fcs-fav" aria-label="' + esc(t(lang, 'Favorit umschalten', 'Toggle favorite')) + '"'
            +   ' data-fcs-fav-toggle="1"'
            +   ' data-fcs-kind="' + esc(kind) + '"'
            +   ' data-fcs-value="' + esc(rawValue) + '"'
            +   ' data-fcs-label="' + esc(label) + '"'
            +   (extra.invisible ? ' data-fcs-invisible="1"' : '')
            +   (extra.hint ? ' data-fcs-hint="' + esc(extra.hint) + '"' : '')
            + '></button>'
            + '</div>';
    }

    function groupsHtml(kind, groups, lang) {
        var html = ''
            + '<div class="fcs-searchbar">'
            +   '<input type="search" class="fcs-search" data-fcs-search placeholder="' + esc(t(lang, 'Suchen (Name, Zeichen, Codepoint) …', 'Search (name, character, code point) …')) + '" />'
            + '</div>';
        groups.forEach(function (g) {
            var gName = localName(lang, g.name);
            html += '<section class="fcs-group" data-fcs-group="' + esc(gName) + '">';
            html += '<h4 class="fcs-group-title">' + esc(gName) + '</h4>';
            html += '<div class="fcs-grid" role="grid">';
            g.items.forEach(function (it) {
                var val = it[0];
                var lbl = localName(lang, it[1]);
                var extra = it[2] || {};
                html += cellHtml(kind, val, lbl, extra, lang);
            });
            html += '</div></section>';
        });
        return html;
    }

    function charsPanelHtml(lang) {
        return groupsHtml('char', CHAR_GROUPS, lang);
    }
    function emojiPanelHtml(lang) { return groupsHtml('emoji', EMOJI_GROUPS, lang); }

    function emptyFavsText(lang) {
        return t(lang,
            'Noch keine Favoriten oder zuletzt verwendeten Zeichen. Nutze den Stern ☆ neben einem Zeichen, um es als Favorit zu markieren.',
            'No favorites or recently used characters yet. Click the star ☆ next to a character to mark it as a favorite.');
    }

    function panelLang(root) {
        var el = root && root.closest ? root.closest('[data-fcs-lang]') : null;
        return (el && el.getAttribute('data-fcs-lang')) || 'de';
    }

    function favsBlockHtml(lang) {
        var favs = getFavs();
        if (!favs.length) { return ''; }
        var html = '<section class="fcs-group fcs-group--pinned" data-fcs-pinned="favs">';
        html += '<h4 class="fcs-group-title"><span class="fcs-pin-icon" aria-hidden="true">★</span> ' + esc(t(lang, 'Favoriten', 'Favorites')) + '</h4>';
        html += '<div class="fcs-grid">';
        favs.forEach(function (f) { html += cellHtml(f.kind, f.value, localName(lang, f.label), { invisible: !!f.invisible, glyph: f.glyph, hint: f.hint }, lang); });
        html += '</div></section>';
        return html;
    }

    function recentBlockHtml(lang) {
        var recent = getRecent();
        if (!recent.length) { return ''; }
        var html = '<section class="fcs-group fcs-group--pinned" data-fcs-pinned="recent">';
        html += '<h4 class="fcs-group-title"><span class="fcs-pin-icon" aria-hidden="true">⏱</span> ' + esc(t(lang, 'Zuletzt verwendet', 'Recently used')) + '</h4>';
        html += '<div class="fcs-grid">';
        recent.forEach(function (f) { html += cellHtml(f.kind, f.value, localName(lang, f.label), { invisible: !!f.invisible, glyph: f.glyph, hint: f.hint }, lang); });
        html += '</div></section>';
        return html;
    }

    function favsPanelHtml(lang) {
        var html = ''
            + '<div data-fcs-favs-section>' + favsBlockHtml(lang) + '</div>'
            + '<div data-fcs-recent-section>' + recentBlockHtml(lang) + '</div>';
        if ('' === html.replace(/<div[^>]*><\/div>/g, '').trim()) {
            html += '<div class="fcs-empty">' + esc(emptyFavsText(lang)) + '</div>';
        }
        return html;
    }

    function refreshFavsAndRecent(root) {
        var lang = panelLang(root);
        root.querySelectorAll('[data-fcs-favs-section]').forEach(function (el) { el.innerHTML = favsBlockHtml(lang); });
        root.querySelectorAll('[data-fcs-recent-section]').forEach(function (el) { el.innerHTML = recentBlockHtml(lang); });
        // Wenn der Favoriten-Tab sichtbar ist und leer war, Empty-State aktualisieren.
        var favPane = root.querySelector('[data-fcs-pane="favs"]');
        if (favPane) {
            var hasContent = !!favPane.querySelector('.fcs-group--pinned');
            var empty = favPane.querySelector('.fcs-empty');
            if (hasContent && empty) { empty.remove(); }
            if (!hasContent && !empty) {
                var div = document.createElement('div');
                div.className = 'fcs-empty';
                div.textContent = emptyFavsText(lang);
                favPane.appendChild(div);
            }
        }
        refreshFavsIndicators(root);
    }

    function helpersPanelHtml(lang) {
        var html = '<div class="fcs-helpers">';
        html += '<h4 class="fcs-group-title">' + esc(t(lang, 'Einfügen', 'Insert')) + '</h4>';
        html += '<div class="fcs-list">';
        HELPER_INSERTS.forEach(function (h) {
            var hLabel = localName(lang, h.label);
            var display = h.invisible ? (h.glyph || '\u2423') : esc(h.value);
            html += '<div class="fcs-row">'
                + '<button type="button" class="fcs-row-btn"'
                + ' data-fcs-insert="' + esc(h.value) + '"'
                + ' data-fcs-kind="helper"'
                + ' data-fcs-label="' + esc(hLabel) + '"'
                + (h.invisible ? ' data-fcs-invisible="1"' : '')
                + ' title="' + esc(hLabel) + '">'
                + '<span class="fcs-glyph' + (h.invisible ? ' fcs-glyph--invisible' : '') + '" aria-hidden="true">' + display + '</span>'
                + '<span class="fcs-name">' + esc(hLabel) + '</span>'
                + '</button>'
                + '<button type="button" class="fcs-fav" aria-label="' + esc(t(lang, 'Favorit umschalten', 'Toggle favorite')) + '"'
                + ' data-fcs-fav-toggle="1" data-fcs-kind="helper"'
                + ' data-fcs-value="' + esc(h.value) + '"'
                + ' data-fcs-label="' + esc(hLabel) + '"'
                + (h.invisible ? ' data-fcs-invisible="1"' : '')
                + '></button>'
                + '</div>';
        });
        html += '</div>';

        html += '<h4 class="fcs-group-title">' + esc(t(lang, 'Aktionen auf der Markierung', 'Actions on the selection')) + '</h4>';
        html += '<div class="fcs-actions">';
        HELPER_ACTIONS.forEach(function (a) {
            html += '<button type="button" class="fcs-action" data-fcs-action="' + esc(a.id) + '">'
                + esc(t(lang, a.label, HELPER_ACTIONS_EN[a.id] || a.label)) + '</button>';
        });
        html += '</div>';
        html += '<p class="fcs-hint">' + esc(t(lang, 'Tipp: Text im Editor markieren, dann hier auf eine Aktion klicken. Das Ergebnis ist per „Rückgängig" umkehrbar.', 'Tip: select text in the editor, then click an action here. The result can be reverted with “Undo”.')) + '</p>';
        html += '</div>';
        return html;
    }

    function favsPanelHtmlLegacy() {
        // Legacy-Renderer (nicht aktiv): wurde frueher fuer einen separaten Favoriten-Tab genutzt.
        // Behalten wir nur zu Debug-Zwecken, damit die aktive favsPanelHtml()-Definition
        // mit data-fcs-favs-section/data-fcs-recent-section nicht ueberschrieben wird.
        return favsBlockHtml() + recentBlockHtml();
    }

    /* ---------------- CSS (einmalig in document.head) ---------------- */

    var CSS = '\
.fcs-panel{position:fixed;z-index:100100;width:520px;max-width:95vw;max-height:80vh;display:flex;flex-direction:column;background:#fff;color:#222;border:1px solid rgba(0,0,0,.15);border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.25);font:13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}\
.fcs-panel[hidden]{display:none!important}\
.fcs-panel__head{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid rgba(0,0,0,.08);cursor:move;user-select:none;background:linear-gradient(#fafafa,#f1f1f1);border-radius:6px 6px 0 0}\
.fcs-panel__title{flex:1;font-weight:600;font-size:13px}\
.fcs-panel__close{border:0;background:transparent;font-size:18px;line-height:1;cursor:pointer;width:24px;height:24px;border-radius:50%;color:#666}\
.fcs-panel__close:hover{background:rgba(0,0,0,.08);color:#222}\
.fcs-panel__tabs{display:flex;gap:2px;padding:6px 8px 0;border-bottom:1px solid rgba(0,0,0,.06);background:#f7f7f7}\
.fcs-panel__tab{border:0;background:transparent;padding:6px 12px;cursor:pointer;font:inherit;color:#555;border-radius:4px 4px 0 0;border:1px solid transparent;border-bottom:0;margin-bottom:-1px}\
.fcs-panel__tab:hover{background:rgba(0,0,0,.04)}\
.fcs-panel__tab.is-active{background:#fff;border-color:rgba(0,0,0,.08);color:#222;font-weight:600}\
.fcs-panel__body{flex:1;overflow:auto;padding:10px 12px}\
.fcs-panel__pane{display:none}\
.fcs-panel__pane.is-active{display:block}\
.fcs-searchbar{position:sticky;top:-10px;z-index:2;background:#fff;padding:8px 0;margin:-10px 0 8px;border-bottom:1px solid rgba(0,0,0,.06)}\
.fcs-search{width:100%;box-sizing:border-box;padding:6px 10px;border:1px solid rgba(0,0,0,.15);border-radius:4px;font:inherit}\
.fcs-group-title{margin:14px 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:#666;font-weight:600}\
.fcs-group--pinned{background:rgba(246,166,35,.06);border:1px solid rgba(246,166,35,.2);border-radius:6px;padding:6px 10px 8px;margin-bottom:10px}\
.fcs-group--pinned .fcs-group-title{margin-top:2px;color:#b07a16}\
.fcs-pin-icon{color:#f6a623;margin-right:4px}\
body.rex-theme-dark .fcs-group--pinned{background:rgba(246,166,35,.08);border-color:rgba(246,166,35,.28)}\
body.rex-theme-dark .fcs-group--pinned .fcs-group-title{color:#f6c772}\
.fcs-empty{padding:24px 16px;text-align:center;color:#888;font-size:13px;line-height:1.5;border:1px dashed rgba(0,0,0,.15);border-radius:6px;background:rgba(0,0,0,.02)}\
body.rex-theme-dark .fcs-empty{color:#aaa;border-color:rgba(255,255,255,.15);background:rgba(255,255,255,.03)}\
.fcs-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}\
.fcs-cell{position:relative;display:flex}\
.fcs-btn{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px 4px;background:transparent;border:1px solid transparent;border-radius:4px;cursor:pointer;min-height:60px;color:inherit;font:inherit;text-align:center;overflow:hidden}\
.fcs-btn:hover,.fcs-btn:focus-visible{background:rgba(75,154,217,.12);border-color:rgba(75,154,217,.4);outline:none}\
.fcs-glyph{font-size:22px;line-height:1;min-height:22px;display:inline-block}\
.fcs-glyph--invisible{color:#8a94a3;font-weight:400;opacity:.8}\
.fcs-name{font-size:11px;line-height:1.25;color:#666;word-break:break-word;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-overflow:ellipsis}\
.fcs-fav{position:absolute;top:2px;right:2px;width:20px;height:20px;border:0;background:transparent;color:#c0c4ca;cursor:pointer;padding:0;font-size:14px;line-height:20px;text-align:center;border-radius:50%}\
.fcs-fav:hover{color:#f6a623;background:rgba(246,166,35,.12)}\
.fcs-fav.is-fav{color:#f6a623}\
.fcs-fav::before{content:"☆"}\
.fcs-fav.is-fav::before{content:"★"}\
.fcs-list{display:flex;flex-direction:column;gap:2px}\
.fcs-row{position:relative;display:flex;align-items:stretch}\
.fcs-row-btn{flex:1;display:flex;align-items:center;gap:12px;padding:6px 32px 6px 10px;background:transparent;border:1px solid transparent;border-radius:4px;cursor:pointer;font:inherit;color:inherit;text-align:left;min-height:36px}\
.fcs-row-btn:hover,.fcs-row-btn:focus-visible{background:rgba(75,154,217,.12);border-color:rgba(75,154,217,.4);outline:none}\
.fcs-row-btn .fcs-glyph{font-size:16px;min-width:24px;text-align:center}\
.fcs-row-btn .fcs-name{font-size:12px;color:#333;flex:1}\
.fcs-row .fcs-fav{top:50%;transform:translateY(-50%);right:6px}\
.fcs-actions{display:flex;flex-wrap:wrap;gap:6px}\
.fcs-action{padding:6px 10px;border:1px solid rgba(0,0,0,.15);background:#fafafa;border-radius:4px;cursor:pointer;font:inherit;color:inherit}\
.fcs-action:hover{background:#eef4fb;border-color:#4b9ad9}\
.fcs-hint{color:#666;font-size:12px;margin:8px 0 0}\
.fcs-hide{display:none!important}\
body.rex-theme-dark .fcs-panel{background:#23272e;color:#e6e9ef;border-color:#3a3e47}\
body.rex-theme-dark .fcs-panel__head{background:linear-gradient(#2a2e36,#23272e);border-bottom-color:#3a3e47}\
body.rex-theme-dark .fcs-panel__close{color:#a9b0bc}\
body.rex-theme-dark .fcs-panel__close:hover{background:rgba(255,255,255,.08);color:#fff}\
body.rex-theme-dark .fcs-panel__tabs{background:#1e2127;border-bottom-color:#3a3e47}\
body.rex-theme-dark .fcs-panel__tab{color:#a9b0bc}\
body.rex-theme-dark .fcs-panel__tab:hover{background:rgba(255,255,255,.05)}\
body.rex-theme-dark .fcs-panel__tab.is-active{background:#23272e;border-color:#3a3e47;color:#fff}\
body.rex-theme-dark .fcs-searchbar{background:#23272e}\
body.rex-theme-dark .fcs-search{background:#1e2127;border-color:#3a3e47;color:#e6e9ef}\
body.rex-theme-dark .fcs-name,body.rex-theme-dark .fcs-hint,body.rex-theme-dark .fcs-group-title{color:#a9b0bc}\
body.rex-theme-dark .fcs-row-btn .fcs-name{color:#dde2ea}\
body.rex-theme-dark .fcs-btn:hover,body.rex-theme-dark .fcs-btn:focus-visible,body.rex-theme-dark .fcs-row-btn:hover,body.rex-theme-dark .fcs-row-btn:focus-visible{background:rgba(90,170,230,.18)}\
body.rex-theme-dark .fcs-glyph--invisible{color:#7a8599}\
body.rex-theme-dark .fcs-action{background:#2b2e34;border-color:#3a3e47;color:#dde2ea}\
body.rex-theme-dark .fcs-action:hover{background:#33414f;border-color:#4b9ad9}\
@media (prefers-color-scheme: dark){\
body.rex-has-theme:not(.rex-theme-light) .fcs-panel{background:#23272e;color:#e6e9ef;border-color:#3a3e47}\
body.rex-has-theme:not(.rex-theme-light) .fcs-panel__head{background:linear-gradient(#2a2e36,#23272e);border-bottom-color:#3a3e47}\
body.rex-has-theme:not(.rex-theme-light) .fcs-panel__close{color:#a9b0bc}\
body.rex-has-theme:not(.rex-theme-light) .fcs-panel__close:hover{background:rgba(255,255,255,.08);color:#fff}\
body.rex-has-theme:not(.rex-theme-light) .fcs-panel__tabs{background:#1e2127;border-bottom-color:#3a3e47}\
body.rex-has-theme:not(.rex-theme-light) .fcs-panel__tab{color:#a9b0bc}\
body.rex-has-theme:not(.rex-theme-light) .fcs-panel__tab:hover{background:rgba(255,255,255,.05)}\
body.rex-has-theme:not(.rex-theme-light) .fcs-panel__tab.is-active{background:#23272e;border-color:#3a3e47;color:#fff}\
body.rex-has-theme:not(.rex-theme-light) .fcs-searchbar{background:#23272e}\
body.rex-has-theme:not(.rex-theme-light) .fcs-search{background:#1e2127;border-color:#3a3e47;color:#e6e9ef}\
body.rex-has-theme:not(.rex-theme-light) .fcs-name,body.rex-has-theme:not(.rex-theme-light) .fcs-hint,body.rex-has-theme:not(.rex-theme-light) .fcs-group-title{color:#a9b0bc}\
body.rex-has-theme:not(.rex-theme-light) .fcs-row-btn .fcs-name{color:#dde2ea}\
body.rex-has-theme:not(.rex-theme-light) .fcs-btn:hover,body.rex-has-theme:not(.rex-theme-light) .fcs-btn:focus-visible,body.rex-has-theme:not(.rex-theme-light) .fcs-row-btn:hover,body.rex-has-theme:not(.rex-theme-light) .fcs-row-btn:focus-visible{background:rgba(90,170,230,.18)}\
body.rex-has-theme:not(.rex-theme-light) .fcs-glyph--invisible{color:#7a8599}\
body.rex-has-theme:not(.rex-theme-light) .fcs-action{background:#2b2e34;border-color:#3a3e47;color:#dde2ea}\
body.rex-has-theme:not(.rex-theme-light) .fcs-action:hover{background:#33414f;border-color:#4b9ad9}\
body.rex-has-theme:not(.rex-theme-light) .fcs-group--pinned{background:rgba(246,166,35,.08);border-color:rgba(246,166,35,.28)}\
body.rex-has-theme:not(.rex-theme-light) .fcs-group--pinned .fcs-group-title{color:#f6c772}\
body.rex-has-theme:not(.rex-theme-light) .fcs-empty{color:#aaa;border-color:rgba(255,255,255,.15);background:rgba(255,255,255,.03)}\
}\
';

    var EDITOR_CSS = '\
.fcs-warn{background:rgba(246,166,35,.25);outline:1px dashed rgba(246,166,35,.8);border-radius:2px}\
.fcs-inv-mark{background:rgba(75,154,217,.18);border-radius:2px;color:#4b6fa5;font-weight:600;padding:0 1px;outline:1px dashed rgba(75,154,217,.4)}\
.fcs-inv-mark::before{content:attr(data-fcs-inv-label);font-size:.75em;opacity:.9}\
';

    var cssInjected = false;
    function ensureCss() {
        if (cssInjected) { return; }
        var style = document.createElement('style');
        style.setAttribute('data-fcs-style', '1');
        style.textContent = CSS;
        document.head.appendChild(style);
        cssInjected = true;
    }

    /* ---------------- Insert-Helfer ---------------- */

    function renderAndInsert(editor, value) {
        // Wie das offizielle charmap-Plugin: mceInsertContent dispatchen.
        // Das nutzt die aktuelle (erhaltene) Selektion des Editors und erzeugt
        // keine neuen Block-Elemente / leere <p>.
        editor.execCommand('mceInsertContent', false, value);
    }

    /* ---------------- Telefonnummern-Normalisierung ---------------- */

    // Eine pragmatische Country-Code-Liste. „nat" = nationaler Trunk-Prefix
    // (üblich „0"; USA/Kanada „1" innerhalb des NANP, in der Praxis aber leer).
    var PHONE_COUNTRIES = [
        { cc: '49',  name: 'Deutschland',       nat: '0' },
        { cc: '43',  name: 'Österreich',        nat: '0' },
        { cc: '41',  name: 'Schweiz',           nat: '0' },
        { cc: '33',  name: 'Frankreich',        nat: '0' },
        { cc: '39',  name: 'Italien',           nat: ''  },
        { cc: '34',  name: 'Spanien',           nat: ''  },
        { cc: '31',  name: 'Niederlande',       nat: '0' },
        { cc: '32',  name: 'Belgien',           nat: '0' },
        { cc: '352', name: 'Luxemburg',         nat: ''  },
        { cc: '45',  name: 'Dänemark',          nat: ''  },
        { cc: '46',  name: 'Schweden',          nat: '0' },
        { cc: '47',  name: 'Norwegen',          nat: ''  },
        { cc: '358', name: 'Finnland',          nat: '0' },
        { cc: '48',  name: 'Polen',             nat: ''  },
        { cc: '420', name: 'Tschechien',        nat: ''  },
        { cc: '421', name: 'Slowakei',          nat: '0' },
        { cc: '36',  name: 'Ungarn',            nat: '06' },
        { cc: '30',  name: 'Griechenland',      nat: ''  },
        { cc: '351', name: 'Portugal',          nat: ''  },
        { cc: '353', name: 'Irland',            nat: '0' },
        { cc: '44',  name: 'Großbritannien',    nat: '0' },
        { cc: '1',   name: 'USA/Kanada',        nat: '1' }
    ];

    function countryByCc(cc) {
        for (var i = 0; i < PHONE_COUNTRIES.length; i++) {
            if (PHONE_COUNTRIES[i].cc === cc) { return PHONE_COUNTRIES[i]; }
        }
        return null;
    }

    function localeDefaultCc(locale) {
        switch ((locale || '').toLowerCase()) {
            case 'de-ch':
            case 'ch':     return '41';
            case 'at':     return '43';
            case 'en':
            case 'en-us':
            case 'us':     return '1';
            case 'en-gb':
            case 'gb':     return '44';
            case 'fr':     return '33';
            case 'de':
            default:       return '49';
        }
    }

    // Normalisiert einen Rohstring zu { cc: '49', rest: '3012345678' } oder { cc: null, rest: '...' }.
    function parsePhone(raw) {
        var s = String(raw || '').trim();
        if (!s) { return null; }
        // Typische „(0)"-Zwischenschreibweise entfernen („+49 (0)30 …")
        s = s.replace(/\((0)\)/g, '');
        // Schreibtrenner entfernen: Leerzeichen, nbsp, /, -, en-dash, em-dash, ., Unterstrich
        s = s.replace(/[\s\u00A0\u202F./_\-\u2013\u2014]/g, '');
        // Reste-Klammern weg
        s = s.replace(/[()\[\]]/g, '');
        // 00-Prefix als internationale Vorwahl akzeptieren
        if (/^00\d/.test(s)) { s = '+' + s.substring(2); }
        // Doppelte „+" killen
        s = s.replace(/^\++/, '+');
        // Nur Ziffern (und ggf. führendes +) beibehalten
        if (s.charAt(0) === '+') {
            var rest = s.substring(1).replace(/\D/g, '');
            // Länger-zuerst-Match auf Country-Codes
            for (var len = 3; len >= 1; len--) {
                var cand = rest.substring(0, len);
                if (countryByCc(cand)) {
                    return { cc: cand, rest: rest.substring(len), hadPlus: true };
                }
            }
            return { cc: null, rest: rest, hadPlus: true };
        }
        return { cc: null, rest: s.replace(/\D/g, ''), hadPlus: false };
    }

    // Entfernt führenden nationalen Trunk-Prefix (meist „0") aus dem Subscriber-Part.
    function stripNationalPrefix(rest, country) {
        if (!country) { return rest; }
        if (country.nat && rest.indexOf(country.nat) === 0) {
            return rest.substring(country.nat.length);
        }
        // Fallback: führende 0 wegschneiden für die meisten europäischen Länder
        if ('' === country.nat && /^0\d/.test(rest)) {
            return rest.substring(1);
        }
        return rest;
    }

    // Gruppiert die Teilnehmernummer locker in 2er-Blöcke von hinten (zur besseren Lesbarkeit).
    function groupDigits(digits) {
        var out = '';
        for (var i = digits.length; i > 0; i -= 2) {
            var start = Math.max(0, i - 2);
            out = digits.substring(start, i) + (out ? ' ' + out : '');
        }
        return out;
    }

    function formatIntl(cc, rest) {
        var country = countryByCc(cc);
        var local = stripNationalPrefix(rest, country);
        if (!local) { return '+' + cc; }
        // Grobe Vorwahl-Abtrennung: für DE/AT/CH/NL typische 2–4-stellige Ortsvorwahl
        var area = '', subscriber = local;
        if (cc === '49' && local.length >= 8) { area = local.substring(0, local.length > 10 ? 4 : 3); subscriber = local.substring(area.length); }
        else if (cc === '41' && local.length >= 8) { area = local.substring(0, 2); subscriber = local.substring(2); }
        else if (cc === '43' && local.length >= 7) { area = local.substring(0, local.length > 9 ? 3 : 2); subscriber = local.substring(area.length); }
        else if (cc === '1' && local.length === 10) { area = local.substring(0, 3); subscriber = local.substring(3); }
        else if (cc === '44' && local.length >= 9) { area = local.substring(0, local.length > 9 ? 4 : 3); subscriber = local.substring(area.length); }
        if (area) {
            return '+' + cc + ' ' + area + ' ' + groupDigits(subscriber);
        }
        return '+' + cc + ' ' + groupDigits(local);
    }

    function formatNat(cc, rest) {
        var country = countryByCc(cc);
        var local = stripNationalPrefix(rest, country);
        if (!local) { return ''; }
        var prefix = (country && country.nat) || '0';
        // Formatierung: prefix + Ortsvorwahl + „ " + Rest
        var area = '', subscriber = local;
        if (cc === '49' && local.length >= 8) { area = local.substring(0, local.length > 10 ? 4 : 3); subscriber = local.substring(area.length); }
        else if (cc === '41' && local.length >= 8) { area = local.substring(0, 2); subscriber = local.substring(2); }
        else if (cc === '43' && local.length >= 7) { area = local.substring(0, local.length > 9 ? 3 : 2); subscriber = local.substring(area.length); }
        else if (cc === '1' && local.length === 10) { area = local.substring(0, 3); subscriber = local.substring(3); }
        else if (cc === '44' && local.length >= 9) { area = local.substring(0, local.length > 9 ? 4 : 3); subscriber = local.substring(area.length); }
        if (area) {
            return prefix + area + ' ' + groupDigits(subscriber);
        }
        return prefix + groupDigits(local);
    }

    // Erkennt „telefon-artige" Tokens im Text (muss mindestens 6 Ziffern enthalten).
    var PHONE_TOKEN_REGEX = /(\+?\s*\d[\d\s.()\/\-\u2013\u2014\u00A0\u202F]{5,}\d)/g;

    function transformPhonesInText(text, mode, defaultCc) {
        return text.replace(PHONE_TOKEN_REGEX, function (match) {
            // Mindestens 6 Ziffern?
            var digitCount = (match.match(/\d/g) || []).length;
            if (digitCount < 6) { return match; }
            var parsed = parsePhone(match);
            if (!parsed || !parsed.rest) { return match; }
            var cc = parsed.cc || defaultCc;
            if (!cc) { return match; }
            return mode === 'intl' ? formatIntl(cc, parsed.rest) : formatNat(cc, parsed.rest);
        });
    }

    // Prüft, ob für die Aktion ein Länder-Dialog nötig ist (keine eindeutige Country-Info im Text).
    function phoneNeedsPrompt(text, defaultCc) {
        // Wenn ein Token ohne „+"/„00"-Prefix erkannt wird und kein Default gesetzt ist → Prompt
        if (defaultCc) { return false; }
        var m = text.match(PHONE_TOKEN_REGEX);
        if (!m) { return false; }
        for (var i = 0; i < m.length; i++) {
            var p = parsePhone(m[i]);
            if (p && p.rest && !p.cc) { return true; }
        }
        return false;
    }

    function promptCountry(editor, cb) {
        var lang = getLang(editor);
        var options = PHONE_COUNTRIES.map(function (c) {
            return { text: '+' + c.cc + ' – ' + localName(lang, c.name), value: c.cc };
        });
        editor.windowManager.open({
            title: t(lang, 'Landesvorwahl wählen', 'Choose country code'),
            body: {
                type: 'panel',
                items: [
                    { type: 'alertbanner', level: 'info', icon: 'info', text: t(lang, 'Für diese Nummer(n) konnte keine Landesvorwahl erkannt werden. Bitte wählen:', 'No country code could be detected for these number(s). Please choose one:') },
                    { type: 'selectbox', name: 'cc', label: t(lang, 'Land', 'Country'), items: options }
                ]
            },
            buttons: [
                { type: 'cancel', text: t(lang, 'Abbrechen', 'Cancel') },
                { type: 'submit', text: t(lang, 'Übernehmen', 'Apply'), primary: true }
            ],
            initialData: { cc: '49' },
            onSubmit: function (api) {
                var data = api.getData();
                api.close();
                cb(data.cc);
            }
        });
    }

    function runPhoneAction(editor, mode, locale) {
        var selection = editor.selection;
        var content = selection.getContent({ format: 'text' }) || '';
        if (!content) {
            try { editor.notificationManager.open({ text: tr(editor, 'Kein Text markiert.', 'No text selected.'), type: 'info', timeout: 2500 }); } catch (_e) {}
            return;
        }
        // Default aus Editor-Param, sonst aus Locale ableiten
        var defaultCc = editor.getParam('for_chars_symbols_phone_default') || '';
        if (!defaultCc && locale) { defaultCc = localeDefaultCc(locale); }

        // Für international: Prompt nur, wenn gar nichts mit + erkannt wird UND defaultCc leer ist.
        var needsPrompt = phoneNeedsPrompt(content, defaultCc);
        if (needsPrompt) {
            promptCountry(editor, function (cc) {
                editor.insertContent(esc(transformPhonesInText(content, mode, cc)));
            });
            return;
        }
        editor.insertContent(esc(transformPhonesInText(content, mode, defaultCc)));
    }

    function performAction(editor, actionId) {
        var locale = (editor.getParam('for_chars_symbols_locale') || 'de').toLowerCase();
        var selection = editor.selection;
        var content = selection.getContent({ format: 'text' });

        switch (actionId) {
            case 'quotes_de':   editor.insertContent(esc(wrapQuotes(content || '', 'de'))); break;
            case 'quotes_dech': editor.insertContent(esc(wrapQuotes(content || '', 'de-ch'))); break;
            case 'quotes_en':   editor.insertContent(esc(wrapQuotes(content || '', 'en'))); break;
            case 'quotes_fr':   editor.insertContent(esc(wrapQuotes(content || '', 'fr'))); break;
            case 'normalize':   editor.insertContent(esc(normalizeTypography(content || '', locale))); break;
            case 'dash_numbers':editor.insertContent(esc(enDashNumberRanges(content || ''))); break;
            case 'nbsp_units':  editor.insertContent(esc(insertNbspBeforeUnits(content || ''))); break;
            case 'softhyphen':  editor.insertContent(esc(suggestSoftHyphens(content || ''))); break;
            case 'phone_intl':  runPhoneAction(editor, 'intl', locale); return;
            case 'phone_nat':   runPhoneAction(editor, 'nat', locale); return;
            case 'find_wrong':
                var body = editor.getBody();
                var n = highlightWrongTypography(body, getLang(editor));
                editor.windowManager.alert(n + tr(editor, ' typografische Hinweise markiert. Rückgängig über Strg+Z.', ' typographic issue(s) highlighted. Undo with Ctrl+Z.'));
                break;
            default: break;
        }
        if (actionId !== 'find_wrong' && !content) {
            // Leichter Hinweis statt blockierender Alert – das Panel bleibt offen.
            try { editor.notificationManager.open({ text: tr(editor, 'Kein Text markiert.', 'No text selected.'), type: 'info', timeout: 2500 }); } catch (_e) {}
        }
    }

    /* ---------------- Live-Suche ---------------- */

    function applyFilter(root, query) {
        var q = query.trim().toLowerCase();
        var groups = root.querySelectorAll('[data-fcs-group]');
        groups.forEach(function (g) {
            var cells = g.querySelectorAll('.fcs-cell');
            var anyVisible = false;
            cells.forEach(function (cell) {
                if (!q) { cell.classList.remove('fcs-hide'); anyVisible = true; return; }
                var btn = cell.querySelector('.fcs-btn');
                var label = ((btn.getAttribute('data-fcs-label') || '') + ' ' + (btn.getAttribute('data-fcs-terms') || '')).toLowerCase();
                var value = (btn.getAttribute('data-fcs-insert') || '').toLowerCase();
                var cp = '';
                try { cp = 'u+' + value.codePointAt(0).toString(16).toUpperCase(); } catch (_e) {}
                var hit = label.indexOf(q) >= 0 || value.indexOf(q) >= 0 || cp.toLowerCase().indexOf(q) >= 0;
                if (hit) { cell.classList.remove('fcs-hide'); anyVisible = true; }
                else { cell.classList.add('fcs-hide'); }
            });
            g.classList.toggle('fcs-hide', !anyVisible);
        });
    }

    /* ---------------- Dialog öffnen ---------------- */

    function refreshFavsIndicators(root) {
        root.querySelectorAll('[data-fcs-fav-toggle]').forEach(function (btn) {
            var item = {
                kind: btn.getAttribute('data-fcs-kind'),
                value: btn.getAttribute('data-fcs-value'),
                label: btn.getAttribute('data-fcs-label'),
                invisible: btn.getAttribute('data-fcs-invisible') === '1' || undefined,
                hint: btn.getAttribute('data-fcs-hint') || undefined
            };
            btn.classList.toggle('is-fav', isFav(item));
        });
    }

    /* ---------------- Floating Panel (draggable, non-modal) ---------------- */

    var TABS = [
        { id: 'favs',    title: 'Favoriten',   titleEn: 'Favorites',   render: favsPanelHtml },
        { id: 'chars',   title: 'Zeichen',     titleEn: 'Characters',  render: charsPanelHtml },
        { id: 'emoji',   title: 'Emoji',       titleEn: 'Emoji',       render: emojiPanelHtml },
        { id: 'helpers', title: 'Typografie',  titleEn: 'Typography',  render: helpersPanelHtml }
    ];

    // Ein Panel pro Editor (Instanzen nicht doppeln).
    var panelsByEditor = new WeakMap();

    function buildPanel(editor) {
        var emoji = editor.getParam('for_chars_symbols_disable_emoticons') !== true;
        var activeTabs = TABS.filter(function (t) { return emoji || t.id !== 'emoji'; });
        var lang = getLang(editor);
        var root = document.createElement('div');
        root.className = 'fcs-panel';
        root.setAttribute('role', 'dialog');
        root.setAttribute('data-fcs-lang', lang);
        root.setAttribute('aria-label', emoji ? t(lang, 'Zeichen, Symbole & Emoji', 'Characters, symbols & emoji') : t(lang, 'Zeichen & Symbole', 'Characters & symbols'));

        var tabsHtml = activeTabs.map(function (t, i) {
            return '<button type="button" class="fcs-panel__tab' + (i === 0 ? ' is-active' : '') + '" data-fcs-tab="' + t.id + '">' + esc(lang === 'de' ? t.title : t.titleEn) + '</button>';
        }).join('');

        var panesHtml = activeTabs.map(function (t, i) {
            return '<div class="fcs-panel__pane' + (i === 0 ? ' is-active' : '') + '" data-fcs-pane="' + t.id + '">' + t.render(lang) + '</div>';
        }).join('');

        root.innerHTML = ''
            + '<div class="fcs-panel__head" data-fcs-drag>'
            +   '<span class="fcs-panel__title">' + (emoji ? t(lang, 'Zeichen, Symbole &amp; Emoji', 'Characters, symbols &amp; emoji') : t(lang, 'Zeichen &amp; Symbole', 'Characters &amp; symbols')) + '</span>'
            +   '<button type="button" class="fcs-panel__close" data-fcs-close aria-label="' + esc(t(lang, 'Schließen', 'Close')) + '">×</button>'
            + '</div>'
            + '<div class="fcs-panel__tabs" role="tablist">' + tabsHtml + '</div>'
            + '<div class="fcs-panel__body">' + panesHtml + '</div>';

        document.body.appendChild(root);

        // Initiale Position: rechts oben in Editor-Nähe.
        var container = editor.getContainer();
        var rect = container ? container.getBoundingClientRect() : { top: 80, right: window.innerWidth - 20 };
        var panelW = 520;
        var left = Math.max(12, Math.min(window.innerWidth - panelW - 12, (rect.right || window.innerWidth) - panelW));
        var top = Math.max(12, (rect.top || 80));
        root.style.left = left + 'px';
        root.style.top = top + 'px';

        wireDrag(root);
        wireTabs(root);
        wireActions(editor, root);
        refreshFavsIndicators(root);

        return root;
    }

    function wireDrag(root) {
        var head = root.querySelector('[data-fcs-drag]');
        var dragging = false;
        var startX = 0, startY = 0, startLeft = 0, startTop = 0;

        head.addEventListener('mousedown', function (e) {
            if (e.target.closest('[data-fcs-close]')) { return; }
            dragging = true;
            startX = e.clientX;
            startY = e.clientY;
            var r = root.getBoundingClientRect();
            startLeft = r.left;
            startTop = r.top;
            e.preventDefault();
        });
        document.addEventListener('mousemove', function (e) {
            if (!dragging) { return; }
            var nx = startLeft + (e.clientX - startX);
            var ny = startTop + (e.clientY - startY);
            // In den Viewport klemmen.
            nx = Math.max(0, Math.min(window.innerWidth - 60, nx));
            ny = Math.max(0, Math.min(window.innerHeight - 40, ny));
            root.style.left = nx + 'px';
            root.style.top = ny + 'px';
        });
        document.addEventListener('mouseup', function () { dragging = false; });
    }

    function wireTabs(root) {
        root.querySelectorAll('[data-fcs-tab]').forEach(function (tab) {
            tab.addEventListener('click', function () {
                var id = tab.getAttribute('data-fcs-tab');
                root.querySelectorAll('[data-fcs-tab]').forEach(function (t) { t.classList.toggle('is-active', t === tab); });
                root.querySelectorAll('[data-fcs-pane]').forEach(function (p) {
                    p.classList.toggle('is-active', p.getAttribute('data-fcs-pane') === id);
                });
                if (id === 'chars') {
                    // Favs/Recent im Zeichen-Tab bei jedem Tab-Wechsel frisch rendern.
                    refreshFavsAndRecent(root);
                }
            });
        });
    }

    function wireActions(editor, root) {
        root.addEventListener('click', function (e) {
            if (e.target.closest('[data-fcs-close]')) {
                e.preventDefault();
                root.hidden = true;
                return;
            }
            var favBtn = e.target.closest('[data-fcs-fav-toggle]');
            if (favBtn) {
                e.preventDefault();
                e.stopPropagation();
                var item = {
                    kind: favBtn.getAttribute('data-fcs-kind'),
                    value: favBtn.getAttribute('data-fcs-value'),
                    label: favBtn.getAttribute('data-fcs-label'),
                    invisible: favBtn.getAttribute('data-fcs-invisible') === '1' || undefined,
                    hint: favBtn.getAttribute('data-fcs-hint') || undefined
                };
                toggleFav(item);
                refreshFavsAndRecent(root);
                return;
            }
            var insertBtn = e.target.closest('[data-fcs-insert]');
            if (insertBtn) {
                e.preventDefault();
                var val = insertBtn.getAttribute('data-fcs-insert');
                var kind = insertBtn.getAttribute('data-fcs-kind') || 'char';
                var label = insertBtn.getAttribute('data-fcs-label') || val;
                var invisible = insertBtn.getAttribute('data-fcs-invisible') === '1';
                var hint = insertBtn.getAttribute('data-fcs-hint') || undefined;
                // Kein editor.focus() hier – mousedown preventDefault hält den Editor-Focus,
                // mceInsertContent nutzt die bestehende Selektion.
                renderAndInsert(editor, val);
                addRecent({ kind: kind, value: val, label: label, invisible: invisible || undefined, hint: hint });
                refreshFavsAndRecent(root);
                return;
            }
            var action = e.target.closest('[data-fcs-action]');
            if (action) {
                e.preventDefault();
                performAction(editor, action.getAttribute('data-fcs-action'));
                return;
            }
        });

        // Mousedown im Panel darf dem Editor nicht den Fokus klauen –
        // sonst verliert die Selektion ihren Anchor und neue <p>-Blöcke werden erzeugt.
        root.addEventListener('mousedown', function (e) {
            if (!e.target.closest('input, textarea, [contenteditable="true"]')) {
                e.preventDefault();
            }
        });

        root.addEventListener('input', function (e) {
            var search = e.target.closest('[data-fcs-search]');
            if (!search) { return; }
            var pane = search.closest('[data-fcs-pane]') || root;
            applyFilter(pane, search.value || '');
        });

        // ESC schließt das Panel.
        root.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { root.hidden = true; }
        });
    }

    function openPicker(editor) {
        ensureCss();
        var root = panelsByEditor.get(editor);
        if (!root || !root.isConnected) {
            root = buildPanel(editor);
            panelsByEditor.set(editor, root);
            // Beim Entfernen des Editors das Panel ebenfalls entsorgen.
            editor.on('remove', function () {
                if (root && root.parentNode) { root.parentNode.removeChild(root); }
                panelsByEditor.delete(editor);
            });
        } else {
            root.hidden = false;
            // Favs/Recent im Zeichen-Tab bei jedem Öffnen auffrischen.
            refreshFavsAndRecent(root);
        }
    }

    /* ---------------- Invisibles im Editor sichtbar machen ---------------- */

    // Zeichen, die im WYSIWYG sichtbar gemacht werden sollen.
    var INV_MAP = {
        '\u00A0': 'nbsp',
        '\u202F': 'nnbsp',
        '\u2009': 'thin',
        '\u00AD': 'shy',
        '\u200B': 'zwsp',
        '\u200C': 'zwnj',
        '\u200D': 'zwj',
        '\u200E': 'lrm',
        '\u200F': 'rlm'
    };
    var INV_CHARS = Object.keys(INV_MAP).join('');
    var INV_REGEX = new RegExp('[' + INV_CHARS.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + ']', 'g');

    function markInvisibles(editor) {
        var body = editor.getBody();
        if (!body) { return; }
        var walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, {
            acceptNode: function (n) {
                if (n.parentNode && n.parentNode.nodeType === 1 && (n.parentNode.classList || { contains: function () { return false; } }).contains('fcs-inv-mark')) {
                    return NodeFilter.FILTER_REJECT;
                }
                return INV_REGEX.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            }
        });
        var nodes = [];
        var node;
        while ((node = walker.nextNode())) { nodes.push(node); }
        nodes.forEach(function (n) {
            var text = n.nodeValue;
            var frag = document.createDocumentFragment();
            var last = 0;
            INV_REGEX.lastIndex = 0;
            var m;
            while ((m = INV_REGEX.exec(text)) !== null) {
                if (m.index > last) { frag.appendChild(document.createTextNode(text.slice(last, m.index))); }
                var span = document.createElement('span');
                span.className = 'fcs-inv-mark';
                span.setAttribute('data-mce-bogus', '1');
                span.setAttribute('data-fcs-inv-label', INV_MAP[m[0]] || 'inv');
                span.setAttribute('contenteditable', 'false');
                span.textContent = m[0];
                frag.appendChild(span);
                last = m.index + m[0].length;
            }
            if (last < text.length) { frag.appendChild(document.createTextNode(text.slice(last))); }
            n.parentNode.replaceChild(frag, n);
        });
    }

    function unmarkInvisibles(editor) {
        var body = editor.getBody();
        if (!body) { return; }
        var marks = body.querySelectorAll('.fcs-inv-mark');
        marks.forEach(function (m) {
            var text = m.textContent || '';
            m.parentNode.replaceChild(document.createTextNode(text), m);
        });
        // Normalisiere zusammenhängende Textknoten.
        try { body.normalize(); } catch (_e) {}
    }

    function setInvisiblesState(editor, on) {
        editor.__fcsInvOn = !!on;
        if (on) {
            markInvisibles(editor);
        } else {
            unmarkInvisibles(editor);
        }
    }

    /* ---------------- Typografie-Autoreplace ---------------- */

    var SUPERSCRIPT_MAP = {
        '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
        '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
    };
    var AUTOREPLACE_TRIGGER_CHARS = ' .,;:!?)]"\'/';
    var AUTOREPLACE_BLOCKED_SELECTOR = 'code,pre,kbd,samp,tt';

    function decodeEscapes(value) {
        return String(value || '')
            .replace(/\\u([0-9a-fA-F]{4})/g, function (_m, hex) { return String.fromCharCode(parseInt(hex, 16)); })
            .replace(/\\n/g, '\n')
            .replace(/\\t/g, '\t');
    }

    function getDefaultAutoreplaceRules() {
        return [
            { kind: 'text', from: '-->', to: '→' },
            { kind: 'text', from: '->', to: '→' },
            { kind: 'text', from: '<--', to: '←' },
            { kind: 'text', from: '<-', to: '←' },
            { kind: 'text', from: '==>', to: '⇒' },
            { kind: 'text', from: '<=>', to: '⇔' },
            { kind: 'text', from: '...', to: '…' },
            { kind: 'text', from: '(c)', to: '©' },
            { kind: 'text', from: '(r)', to: '®' },
            { kind: 'text', from: '(tm)', to: '™' },
            { kind: 'text', from: '(p)', to: '℗' },
            { kind: 'text', from: '+/-', to: '±' },
            { kind: 'text', from: '!=', to: '≠' },
            { kind: 'text', from: '<=', to: '≤' },
            { kind: 'text', from: '>=', to: '≥' },
            { kind: 'text', from: '~=', to: '≈' },
            { kind: 'text', from: '1/2', to: '½' },
            { kind: 'text', from: '1/4', to: '¼' },
            { kind: 'text', from: '3/4', to: '¾' },
            { kind: 'text', from: '1/3', to: '⅓' },
            { kind: 'text', from: '2/3', to: '⅔' },
            {
                kind: 'regex',
                re: /(\d)\^([0-9])$/,
                to: function (_m, base, exp) {
                    return String(base) + (SUPERSCRIPT_MAP[String(exp)] || String(exp));
                }
            }
        ];
    }

    function normalizeAutoreplaceRule(rule) {
        if (!rule) { return null; }
        if (Array.isArray(rule) && rule.length >= 2) {
            var fromArr = String(rule[0] || '');
            if (!fromArr) { return null; }
            return { kind: 'text', from: fromArr, to: decodeEscapes(rule[1]) };
        }
        if (typeof rule !== 'object') { return null; }
        if (typeof rule.re === 'string' && rule.re) {
            try {
                return { kind: 'regex', re: new RegExp('(?:' + rule.re + ')$'), to: decodeEscapes(rule.to) };
            } catch (_e) {
                return null;
            }
        }
        if (typeof rule.from === 'string' && rule.from) {
            return { kind: 'text', from: rule.from, to: decodeEscapes(rule.to) };
        }
        return null;
    }

    function buildAutoreplaceRules(editor) {
        if (!editor.getParam('for_chars_symbols_autoreplace', false)) {
            return [];
        }

        var customRules = editor.getParam('for_chars_symbols_autoreplace_rules', []);
        if (!Array.isArray(customRules) && typeof customRules === 'string') {
            try {
                customRules = JSON.parse(customRules);
            } catch (_e) {
                customRules = [];
            }
        }
        if (!Array.isArray(customRules)) {
            customRules = [];
        }

        var normalizedCustomRules = customRules
            .map(normalizeAutoreplaceRule)
            .filter(function (r) { return !!r; });

        var useDefaults = editor.getParam('for_chars_symbols_autoreplace_defaults');
        if (typeof useDefaults !== 'boolean') {
            useDefaults = true;
        }

        if (!useDefaults) {
            return normalizedCustomRules;
        }

        var defaults = getDefaultAutoreplaceRules();
        var overriddenText = {};
        normalizedCustomRules.forEach(function (rule) {
            if (rule.kind === 'text') {
                overriddenText[rule.from] = true;
            }
        });
        var filteredDefaults = defaults.filter(function (rule) {
            return !(rule.kind === 'text' && overriddenText[rule.from]);
        });

        return normalizedCustomRules.concat(filteredDefaults);
    }

    function getAutoreplaceTriggerKey(e) {
        if (!e) { return null; }

        if (typeof e.key === 'string' && e.key.length > 0) {
            if (e.key === 'Enter') { return 'Enter'; }
            if (e.key === ' ' || e.key === 'Space' || e.key === 'Spacebar') { return ' '; }
            if (e.key.length === 1) { return e.key; }
        }

        var keyCode = typeof e.which === 'number' && e.which !== 0 ? e.which : e.keyCode;
        if (typeof keyCode !== 'number') { return null; }

        if (keyCode === 13) { return 'Enter'; }
        if (keyCode === 32) { return ' '; }
        if (keyCode === 190) { return '.'; }  // . >
        if (keyCode === 188) { return ','; }  // , <
        if (keyCode === 191) { return '/'; }  // / ?
        if (keyCode === 186) { return ';'; }  // ; :
        if (keyCode === 221) { return ']'; }  // ] }
        if (keyCode === 222) { return '\''; } // ' "
        if (keyCode === 49 && !!e.shiftKey) { return '!'; } // !
        if (keyCode === 48 && !!e.shiftKey) { return ')'; } // )

        return null;
    }

    function isAutoreplaceTriggerEvent(e) {
        if (!e || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) { return false; }

        var triggerKey = getAutoreplaceTriggerKey(e);
        if (triggerKey === 'Enter') { return true; }
        if (typeof triggerKey === 'string' && triggerKey.length === 1) {
            return AUTOREPLACE_TRIGGER_CHARS.indexOf(triggerKey) >= 0;
        }
        return false;
    }

    function isAutoreplaceBlocked(editor) {
        var node = editor.selection ? editor.selection.getNode() : null;
        return !!(node && editor.dom.getParent(node, AUTOREPLACE_BLOCKED_SELECTOR));
    }

    function applyAutoreplaceOnBeforeText(beforeText, rules) {
        for (var i = 0; i < rules.length; i++) {
            var rule = rules[i];
            if (rule.kind === 'text') {
                if (!beforeText.endsWith(rule.from)) { continue; }
                return beforeText.slice(0, beforeText.length - rule.from.length) + rule.to;
            }
            if (rule.kind === 'regex') {
                if (!rule.re || !rule.re.test(beforeText)) { continue; }
                return beforeText.replace(rule.re, rule.to);
            }
        }
        return beforeText;
    }

    function escapeHtmlAttr(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function runAutoreplace(editor, rules) {
        if (!rules || rules.length === 0 || isAutoreplaceBlocked(editor)) { return; }
        var rng = editor.selection.getRng();
        if (!rng || !rng.collapsed || rng.startContainer.nodeType !== 3) { return; }

        var textNode = rng.startContainer;
        var offset = rng.startOffset;
        if (offset <= 0 || !textNode || typeof textNode.data !== 'string') { return; }

        var before = textNode.data.slice(0, offset);
        var after = textNode.data.slice(offset);
        var replacedBefore = applyAutoreplaceOnBeforeText(before, rules);
        if (replacedBefore === before) { return; }

        editor.undoManager.transact(function () {
            textNode.data = replacedBefore + after;
            var nextOffset = replacedBefore.length;
            var next = editor.selection.getRng();
            next.setStart(textNode, nextOffset);
            next.setEnd(textNode, nextOffset);
            editor.selection.setRng(next);
        });
    }

    // eslint-disable-next-line no-undef
    tinymce.PluginManager.add('for_chars_symbols', function (editor) {
        var autoreplaceRules = buildAutoreplaceRules(editor);

        editor.on('init', function () {
            try { editor.dom.addStyle(EDITOR_CSS); } catch (_e) {}
        });

        // Vor dem Speichern: Marker entfernen (fallback falls data-mce-bogus versagt).
        editor.on('PreProcess', function (e) {
            if (!e || !e.node) { return; }
            var marks = e.node.querySelectorAll('.fcs-inv-mark');
            marks.forEach(function (m) {
                var text = m.textContent || '';
                m.parentNode.replaceChild(m.ownerDocument.createTextNode(text), m);
            });
        });

        // Bei Edits im Invisibles-Modus neue invisibles nachträglich markieren.
        editor.on('input SetContent', function () {
            if (editor.__fcsInvOn) {
                // defer, damit TinyMCE seine eigenen Mutationen abschließt
                setTimeout(function () { if (editor.__fcsInvOn) { markInvisibles(editor); } }, 30);
            }
        });

        if (autoreplaceRules.length > 0) {
            editor.on('keydown', function (e) {
                if (!isAutoreplaceTriggerEvent(e)) { return; }

                var triggerKey = getAutoreplaceTriggerKey(e);
                runAutoreplace(editor, autoreplaceRules);
            });
        }

        editor.ui.registry.addButton('for_chars_symbols', {
            icon: 'insert-character',
            tooltip: tr(editor, 'Zeichen, Symbole & Emoji einfügen', 'Insert characters, symbols & emoji'),
            onAction: function () { openPicker(editor); }
        });

        editor.ui.registry.addMenuItem('for_chars_symbols', {
            icon: 'insert-character',
            text: tr(editor, 'Zeichen, Symbole & Emoji', 'Characters, symbols & emoji'),
            onAction: function () { openPicker(editor); }
        });

        // Schnell-Einfüge-Menu-Items für Kontextmenü und Einfügen-Menü.
        editor.ui.registry.addMenuItem('fcs_insert_nbsp', {
            text: localName(getLang(editor), 'Geschütztes Leerzeichen (nbsp)'),
            onAction: function () { editor.insertContent('\u00A0'); }
        });
        editor.ui.registry.addMenuItem('fcs_insert_nnbsp', {
            text: localName(getLang(editor), 'Schmales geschütztes Leerzeichen (nnbsp)'),
            onAction: function () { editor.insertContent('\u202F'); }
        });
        editor.ui.registry.addMenuItem('fcs_insert_shy', {
            text: localName(getLang(editor), 'Weiches Trennzeichen (shy)'),
            onAction: function () { editor.insertContent('\u00AD'); }
        });
        editor.ui.registry.addMenuItem('fcs_insert_zwsp', {
            text: localName(getLang(editor), 'Nullbreites Leerzeichen (zwsp)'),
            onAction: function () { editor.insertContent('\u200B'); }
        });
        editor.ui.registry.addNestedMenuItem('fcs_insert_invisibles', {
            text: tr(editor, 'Unsichtbare Trenner einfügen', 'Insert invisible separators'),
            icon: 'character-count',
            getSubmenuItems: function () {
                return 'fcs_insert_nbsp fcs_insert_nnbsp fcs_insert_shy fcs_insert_zwsp';
            }
        });

        // Toggle-Button: unsichtbare Zeichen im Editor sichtbar machen.
        editor.ui.registry.addToggleButton('for_chars_symbols_invisibles', {
            icon: 'visualchars',
            tooltip: tr(editor, 'Unsichtbare Zeichen (nbsp, shy, zwsp …) sichtbar machen', 'Show invisible characters (nbsp, shy, zwsp …)'),
            onAction: function (api) {
                var next = !editor.__fcsInvOn;
                setInvisiblesState(editor, next);
                api.setActive(next);
            },
            onSetup: function (api) {
                api.setActive(!!editor.__fcsInvOn);
                return function () {};
            }
        });
        editor.ui.registry.addMenuItem('for_chars_symbols_invisibles', {
            icon: 'visualchars',
            text: tr(editor, 'Unsichtbare Zeichen anzeigen', 'Show invisible characters'),
            onAction: function () { setInvisiblesState(editor, !editor.__fcsInvOn); }
        });

        editor.addCommand('forCharsSymbolsOpen', function () { openPicker(editor); });
        editor.addCommand('forCharsSymbolsToggleInvisibles', function () { setInvisiblesState(editor, !editor.__fcsInvOn); });
        editor.addShortcut('meta+shift+i', tr(editor, 'Zeichen, Symbole & Emoji einfügen', 'Insert characters, symbols & emoji'), 'forCharsSymbolsOpen');
        return {
            getMetadata: () => ({
                name: 'FriendsOfREDAXO Characters & Symbols',
                url: 'https://github.com/FriendsOfREDAXO/tinymce'
            })
        };
    });
})();

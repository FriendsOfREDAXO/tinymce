"use strict";(()=>{var ke=Object.defineProperty;var ie=Object.getOwnPropertySymbols;var we=Object.prototype.hasOwnProperty,ve=Object.prototype.propertyIsEnumerable;var oe=(e,t,r)=>t in e?ke(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,Q=(e,t)=>{for(var r in t||(t={}))we.call(t,r)&&oe(e,r,t[r]);if(ie)for(var r of ie(t))ve.call(t,r)&&oe(e,r,t[r]);return e};var _e=e=>/^de/i.test(String(e.options.get("language")||document.documentElement.lang||"de")),a=(e,t,r)=>_e(e)?t:r;var te=[{id:"img-missing-alt",severity:"error",label:["Bild ohne alt-Attribut","Image without alt attribute"]},{id:"img-alt-in-text-link",severity:"warn",label:["Bild im Textlink mit doppeltem alt-Text","Image in text link with duplicate alt text"]},{id:"img-empty-alt-nondeco",severity:"warn",label:["Leerer alt-Text","Empty alt text"]},{id:"img-alt-too-long",severity:"warn",label:["alt-Text zu lang","Alt text too long"]},{id:"img-alt-filename",severity:"warn",label:["alt-Text ist ein Dateiname","Alt text is a file name"]},{id:"img-alt-meaningless",severity:"warn",label:["alt-Text ohne Aussage (\u201EBild\u201C, \u201EFoto\u201C \u2026)","Meaningless alt text (\u201Cimage\u201D, \u201Cphoto\u201D \u2026)"]},{id:"img-alt-equals-caption",severity:"info",label:["alt-Text gleich Bildunterschrift","Alt text same as caption"]},{id:"img-alt-redundant",severity:"info",label:["alt-Text beginnt mit \u201EBild von \u2026\u201C","Alt text starts with \u201CImage of \u2026\u201D"]},{id:"link-no-accname",severity:"error",label:["Link ohne Beschriftung","Link without label"]},{id:"link-no-target",severity:"error",label:["Link ohne Ziel","Link without target"]},{id:"link-anchor-missing",severity:"info",label:["Sprungziel fehlt im Text","Anchor target missing in text"]},{id:"link-generic-text",severity:"warn",label:["Nichtssagender Linktext (\u201Ehier\u201C, \u201Emehr\u201C \u2026)","Non-descriptive link text (\u201Chere\u201D, \u201Cmore\u201D \u2026)"]},{id:"link-raw-url",severity:"warn",label:["Webadresse als Linktext","Web address as link text"]},{id:"link-new-window",severity:"info",label:["Neues Fenster ohne Hinweis","New window without notice"]},{id:"link-duplicate-text",severity:"info",label:["Gleicher Linktext, anderes Ziel","Same link text, different target"]},{id:"link-file-no-format",severity:"info",label:["Download ohne Format-Hinweis","Download without format notice"]},{id:"heading-empty",severity:"warn",label:["Leere \xDCberschrift","Empty heading"]},{id:"heading-skip",severity:"warn",label:["\xDCberschriften-Ebene \xFCbersprungen","Heading level skipped"]},{id:"heading-h1",severity:"info",label:["h1 im Text","h1 in text"]},{id:"heading-allcaps",severity:"warn",label:["\xDCberschrift in Gro\xDFbuchstaben","Heading in capital letters"]},{id:"heading-too-long",severity:"info",label:["Sehr lange \xDCberschrift","Very long heading"]},{id:"text-bold-as-heading",severity:"warn",label:["Fetter Absatz statt \xDCberschrift","Bold paragraph instead of heading"]},{id:"text-bold-too-long",severity:"warn",label:["Langer Absatz komplett fett","Long paragraph entirely in bold"]},{id:"text-low-contrast",severity:"warn",label:["Zu wenig Farbkontrast","Insufficient colour contrast"]},{id:"text-allcaps",severity:"info",label:["Langer Text in Gro\xDFbuchstaben","Long text in capital letters"]},{id:"text-underline",severity:"info",label:["Unterstrichener Text ohne Link","Underlined text without link"]},{id:"text-justify",severity:"info",label:["Blocksatz","Justified text"]},{id:"text-small",severity:"info",label:["Sehr kleine Schrift","Very small font"]},{id:"text-too-many-spaces",severity:"info",label:["Mehrfache Leerzeichen","Multiple spaces"]},{id:"text-br-paragraph",severity:"info",label:["Absatz aus Zeilenumbr\xFCchen","Paragraph made of line breaks"]},{id:"blank-paragraphs",severity:"info",label:["Mehrere leere Abs\xE4tze","Several empty paragraphs"]},{id:"list-fake",severity:"info",label:["Getippte statt echter Liste","Typed instead of real list"]},{id:"list-single-item",severity:"info",label:["Liste mit nur einem Eintrag","List with only one item"]},{id:"table-no-th",severity:"warn",label:["Tabelle ohne Kopfzellen","Table without header cells"]},{id:"table-th-empty",severity:"info",label:["Leere Kopfzelle","Empty header cell"]},{id:"table-no-caption",severity:"info",label:["Tabelle ohne Beschriftung","Table without caption"]},{id:"table-th-no-scope",severity:"info",label:["Kopfzelle ohne scope","Header cell without scope"]},{id:"iframe-no-title",severity:"error",label:["Eingebetteter Inhalt ohne Titel","Embedded content without title"]},{id:"media-no-captions",severity:"info",label:["Video ohne Untertitel","Video without captions"]},{id:"media-autoplay",severity:"warn",label:["Video oder Audio startet von selbst","Video or audio starts automatically"]},{id:"media-no-controls",severity:"warn",label:["Video oder Audio ohne Bedienelemente","Video or audio without controls"]},{id:"abbr-no-title",severity:"info",label:["Abk\xFCrzung ohne Erkl\xE4rung","Abbreviation without explanation"]},{id:"duplicate-id",severity:"warn",label:["Doppelte Anker-ID","Duplicate anchor ID"]}];function ce(e){return te.map(t=>({id:t.id,severity:t.severity,label:a(e,t.label[0],t.label[1])}))}var F={error:0,warn:1,info:2},Ae=["hier","klick hier","klicken","klicke hier","klicken sie hier","bitte hier klicken","hier klicken","mehr","mehr erfahren","mehr lesen","mehr dazu","mehr informationen","weitere informationen","weiter","weiterlesen","weiter lesen","zum artikel","ansehen","anzeigen","\xF6ffnen","download","herunterladen","link","dieser link","mehr infos","infos","website","webseite","homepage","read more","click here","more","here","learn more","details","this link","l\xE4s mer","h\xE4r","klicka h\xE4r"],Ee='nav.for-toc, .for-footnote-back, .for-footnote-ref, figure.for-oembed, figure.for-video, [data-for-oembed-url], [data-for-video-src], .for-htmlembed, .mce-preview-object, .mce-offscreen-selection, [data-mce-bogus="all"]',Le=/^(bild|foto|grafik|abbildung|image|picture|photo|img|alt|alt-?text|unbenannt|ohne titel|untitled|platzhalter|placeholder|test|[-–—._*\s]+)\d*$/i,Se=/\.(pdf|docx?|xlsx?|pptx?|odt|ods|odp|zip|rar|7z|epub|csv)(?:$|[?#])/;function R(e,t){try{return e.options.isRegistered(t)?e.options.get(t):e.getParam(t)}catch(r){return}}function Te(e){let t={};te.forEach(i=>{t[i.id]=!0});let r=R(e,"a11y_rules");return r&&typeof r=="object"?Q(Q({},t),r):t}function Ce(e){let t=R(e,"a11y_generic_link_texts");return Array.isArray(t)&&t.length?t.map(r=>ee(String(r))).filter(Boolean):Ae}function b(e){return String(e||"").replace(/[\s ​﻿]+/g," ").trim()}function ee(e){return b(e).toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,"")}function E(e,t=80){let r=b(e);return r.length>t?r.slice(0,t-1)+"\u2026":r}function $e(e,t){let r=e.tagName.toLowerCase(),i=E(e.textContent||"",60);if(r==="img"){let s=e.getAttribute("alt");return`<img src="${E(e.getAttribute("src")||"",40)}"${s===null?"":` alt="${E(s,20)}"`}>`}return r==="a"?`<a href="${E(e.getAttribute("href")||"",40)}">${i||t}</a>`:r==="iframe"||r==="video"||r==="audio"?`<${r} src="${E(e.getAttribute("src")||"",40)}">`:`<${r}>${i||t}</${r}>`}function Z(e){let t=b(e.getAttribute("aria-labelledby"));if(t){let u=t.split(" ").map(h=>{var o;return b((o=e.ownerDocument.getElementById(h))==null?void 0:o.textContent)}).filter(Boolean).join(" ");if(u)return u}let r=b(e.getAttribute("aria-label"));if(r)return r;let i=[],s=u=>{if(u.nodeType===3){i.push(u.nodeValue||"");return}if(u.nodeType!==1)return;let h=u;if(h.getAttribute("aria-hidden")==="true")return;if(h.tagName.toLowerCase()==="img"){i.push(" "+(h.getAttribute("alt")||"")+" ");return}let o=b(h.getAttribute("aria-label"));if(o){i.push(" "+o+" ");return}h.childNodes.forEach(s)};return e.childNodes.forEach(s),b(i.join(""))||b(e.getAttribute("title"))}function ze(e){return!!e.closest(Ee)}function Me(e){let t=e.closest("a[href]");return!!t&&b(t.textContent)!==""}function q(e){return!!e&&e.tagName==="P"&&b(e.textContent)===""&&!e.querySelector('img, picture, video, audio, iframe, object, embed, svg, input, hr, table, a[id], a[name], [contenteditable="false"]')}function Be(e){if(!e.querySelector("strong, b"))return!1;let t=r=>{if(r.nodeType===3)return b(r.nodeValue)==="";if(r.nodeType!==1)return!0;let i=r.tagName.toLowerCase();return i==="strong"||i==="b"?!0:i==="img"||i==="iframe"||i==="video"?!1:Array.from(r.childNodes).every(t)};return Array.from(e.childNodes).every(t)}function N(e){if(!e||e.tagName!=="P")return null;let t=b(e.textContent).match(/^([-–*•·●○▪►▶]|(\d{1,2})[.)]|([a-z])\))\s+\S/i);return t?t[2]?{type:"ol",style:"number",marker:t[1],order:parseInt(t[2],10)}:t[3]?{type:"ol",style:"letter",marker:t[1],order:t[3].toLowerCase().charCodeAt(0)-96}:{type:"ul",style:"bullet",marker:t[1],order:0}:null}function ne(e){if(!N(e))return[];let r=(s,u)=>{let h=N(s),o=N(u);return!!h&&!!o&&h.style===o.style&&(h.style==="bullet"?h.marker===o.marker:o.order===h.order+1)},i=[e];for(;r(i[0].previousElementSibling,i[0]);)i.unshift(i[0].previousElementSibling);for(;r(i[i.length-1],i[i.length-1].nextElementSibling);)i.push(i[i.length-1].nextElementSibling);return i.length>=2?i:[]}function Ne(e){let t=e.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+%?))?\s*\)$/);return t?(t[4]===void 0?1:t[4].endsWith("%")?parseFloat(t[4])/100:parseFloat(t[4]))<1?null:[Number(t[1]),Number(t[2]),Number(t[3])]:null}function K(e,t){if(!t)return null;let r=e.createElement("span");if(r.style.color=t,!r.style.color)return null;r.setAttribute("data-mce-bogus","all"),e.documentElement.appendChild(r);let i=Ne(e.defaultView?e.defaultView.getComputedStyle(r).color:"");return r.remove(),i}function le(e){let[t,r,i]=e.map(s=>{let u=s/255;return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)});return .2126*t+.7152*r+.0722*i}function Ie(e,t){let r=le(e),i=le(t);return(Math.max(r,i)+.05)/(Math.min(r,i)+.05)}function se(e,t,r){for(let i=e;i&&i!==t;i=i.parentElement){let s=i.style;if(!s)continue;let u=s[r]||(r==="backgroundColor"?s.background:"");if(u&&!/^(inherit|initial|unset|transparent|currentcolor)$/i.test(u)&&!/url\(|gradient/i.test(u))return u}return""}function X(e,t){let r=Te(t),i=Ce(t),s=new Map(te.map(n=>[n.id,n.severity])),u=[],h=n=>a(t,n.replace(".",","),n),o=(n,l,f,g,p)=>{r[n]&&u.push({id:n,severity:p||s.get(n)||"info",title:f,message:g,element:l,preview:$e(l,a(t,"(leer)","(empty)"))})},m=n=>Array.from(e.querySelectorAll(n)).filter(l=>!ze(l));m("img").forEach(n=>{var d;if(n.hasAttribute("data-mce-object")||n.hasAttribute("data-mce-placeholder")||n.closest('[aria-hidden="true"]'))return;let l=n.getAttribute("alt"),f=b(l),g=b(n.getAttribute("role")).toLowerCase(),p=g==="presentation"||g==="none",k=Me(n),w=b(n.getAttribute("aria-label"))!==""||n.hasAttribute("aria-labelledby");if(l===null){if(p||w)return;k?o("img-missing-alt",n,a(t,"Bild in Textlink ohne alt-Attribut","Image in text link without alt attribute"),a(t,'Das Bild steht in einem Link mit sichtbarem Text. Setze es als dekorativ (alt=""), damit Screenreader den Linktext nicht doppelt ausgeben.','The image is inside a link with visible text. Mark it as decorative (alt="") so that screen readers do not announce the link text twice.'),"warn"):o("img-missing-alt",n,a(t,"Bild ohne alt-Attribut","Image without alt attribute"),a(t,"Beschreibe kurz, was auf dem Bild zu sehen ist. Rein schm\xFCckende Bilder bekommen ein leeres alt.","Briefly describe what the image shows. Purely decorative images get an empty alt."));return}if(f===""){let y=n.closest("a[href]");!k&&!p&&!w&&!(y&&!Z(y))&&o("img-empty-alt-nondeco",n,a(t,"Leerer alt-Text","Empty alt text"),a(t,"Ein leeres alt ist nur f\xFCr rein schm\xFCckende Bilder gedacht. Tr\xE4gt das Bild eine Information, erg\xE4nze eine Beschreibung. Ist es wirklich schm\xFCckend, kannst du es als dekorativ kennzeichnen.","An empty alt is only meant for purely decorative images. If the image conveys information, add a description. If it really is decorative, you can mark it as such."));return}if(k){o("img-alt-in-text-link",n,a(t,"Bild in Textlink mit alt-Text","Image in text link with alt text"),a(t,"Der Link hat bereits sichtbaren Text. Ein leeres alt ist hier meist besser, sonst wird beides vorgelesen.","The link already has visible text. An empty alt is usually better here, otherwise both are read out."));return}f.length>150&&o("img-alt-too-long",n,a(t,`alt-Text zu lang (${f.length} Zeichen)`,`Alt text too long (${f.length} characters)`),a(t,"Halte alt-Texte knapp (Faustregel: unter 150 Zeichen). Lange Beschreibungen geh\xF6ren in den Text oder die Bildunterschrift.","Keep alt texts short (rule of thumb: under 150 characters). Long descriptions belong in the text or the caption.")),/^(img[_-]?\d+|dscn?[_-]?\d+|p\d{6,}|pxl[_-]?\d+|screenshot[\s_-].*|bildschirmfoto[\s_-].*|[^\s]+\.(jpe?g|png|gif|webp|svg|avif|heic|tiff?))$/i.test(f)?o("img-alt-filename",n,a(t,"alt-Text ist ein Dateiname","Alt text is a file name"),a(t,`\u201E${E(f,50)}\u201C sagt nichts \xFCber das Bild aus. Beschreibe, was zu sehen ist.`,`\u201C${E(f,50)}\u201D says nothing about the image. Describe what it shows.`)):Le.test(f)?o("img-alt-meaningless",n,a(t,"alt-Text ohne Aussage","Meaningless alt text"),a(t,`\u201E${E(f,50)}\u201C beschreibt das Bild nicht. Beschreibe, was zu sehen ist.`,`\u201C${E(f,50)}\u201D does not describe the image. Describe what it shows.`)):/^(bild|foto|grafik|abbildung|image|picture|photo)\s+(von|vom|mit|eines?|einer|der|des|the|of)\b/i.test(f)&&o("img-alt-redundant",n,a(t,"\xDCberfl\xFCssiger Anfang im alt-Text","Redundant start of alt text"),a(t,"Screenreader k\xFCndigen Bilder bereits als \u201EGrafik\u201C an. \u201EBild von \u2026\u201C kann entfallen.","Screen readers already announce images as \u201Cgraphic\u201D. \u201CImage of \u2026\u201D can be omitted."));let c=(d=n.closest("figure"))==null?void 0:d.querySelector("figcaption");c&&b(c.textContent).toLowerCase()===f.toLowerCase()&&o("img-alt-equals-caption",n,a(t,"alt-Text gleich Bildunterschrift","Alt text same as caption"),a(t,"Beides wird vorgelesen. Beschreibe im alt-Text, was zu sehen ist, und lass die Einordnung in der Bildunterschrift.","Both are read out. Describe what the image shows in the alt text and leave the context to the caption."))});let A=m("a[href]"),T=new Map;A.forEach(n=>{let l=Z(n),f=b(n.textContent),g=b(n.getAttribute("data-mce-href")||n.getAttribute("href"));if(!l){o("link-no-accname",n,a(t,"Link ohne Beschriftung","Link without label"),a(t,"Der Link hat weder Text noch ein beschriebenes Bild. Screenreader k\xF6nnen das Ziel nicht benennen.","The link has neither text nor a described image. Screen readers cannot name the target."));return}if(g===""||g==="#"||/^javascript:/i.test(g))o("link-no-target",n,a(t,"Link ohne Ziel","Link without target"),a(t,"Der Link f\xFChrt nirgendwohin. Trage ein Ziel ein oder entferne den Link.","The link leads nowhere. Enter a target or remove the link."));else if(/^#./.test(g)){let w=g.slice(1);try{w=decodeURIComponent(w)}catch(d){}Array.from(e.querySelectorAll("[id], [name]")).some(d=>d.id===w||d.getAttribute("name")===w)||o("link-anchor-missing",n,a(t,`Sprungziel \u201E${E(g,30)}\u201C fehlt`,`Anchor target \u201C${E(g,30)}\u201D missing`),a(t,"Im Text gibt es dieses Sprungziel nicht. Es kann auf der Seite au\xDFerhalb des Textes liegen \u2013 bitte pr\xFCfen.","This anchor target does not exist in the text. It may be on the page outside the text \u2013 please check."))}if(i.indexOf(ee(l))!==-1&&o("link-generic-text",n,a(t,`Nichtssagender Linktext: \u201E${E(l,30)}\u201C`,`Non-descriptive link text: \u201C${E(l,30)}\u201D`),a(t,"Linktexte sollten das Ziel nennen. Screenreader listen Links ohne den umgebenden Text auf.","Link texts should name the target. Screen readers list links without the surrounding text.")),b(n.getAttribute("target")).toLowerCase()==="_blank"&&R(t,"a11y_new_window_warning")!==!1){let w=b(n.getAttribute("aria-describedby")).split(" ").map(d=>{var y;return d&&((y=e.ownerDocument.getElementById(d))==null?void 0:y.textContent)||""}).join(" ");/neue[mnrs]?\s*(browser-?)?(fenster|tab)|new\s*(window|tab)|öffnet in|opens in|nytt\s*(fönster|flik)/i.test([l,f,n.getAttribute("title"),w].join(" "))||o("link-new-window",n,a(t,"Link \xF6ffnet ein neues Fenster","Link opens a new window"),a(t,"K\xFCndige das an, etwa mit \u201E(\xF6ffnet in neuem Fenster)\u201C im Linktext oder title \u2013 oder lass den Link im selben Fenster \xF6ffnen.","Announce this, e.g. with \u201C(opens in a new window)\u201D in the link text or title \u2013 or let the link open in the same window."))}(/^(https?:\/\/|www\.)\S+$/i.test(f)||/^[\w-]+(\.[\w-]+)*\.[a-z]{2,}\/\S+$/i.test(f))&&o("link-raw-url",n,a(t,"Webadresse als Linktext","Web address as link text"),a(t,"Screenreader lesen Adressen Zeichen f\xFCr Zeichen vor. Beschreibe stattdessen kurz das Ziel.","Screen readers read addresses character by character. Briefly describe the target instead."));let p=g.toLowerCase().match(Se);if(p){let w=p[1].replace(/x$/,"");(l+" "+(n.getAttribute("title")||"")).toLowerCase().indexOf(w)===-1&&o("link-file-no-format",n,a(t,`Download ohne Format-Hinweis (${p[1].toUpperCase()})`,`Download without format notice (${p[1].toUpperCase()})`),a(t,`Erg\xE4nze das Format im Linktext, etwa \u201EJahresbericht (${p[1].toUpperCase()})\u201C.`,`Add the format to the link text, e.g. \u201CAnnual report (${p[1].toUpperCase()})\u201D.`))}let k=ee(l);if(k&&g&&i.indexOf(k)===-1){let w=T.get(k)||{hrefs:new Set,first:n};w.hrefs.add(g),T.set(k,w)}}),T.forEach((n,l)=>{n.hrefs.size>1&&o("link-duplicate-text",n.first,a(t,`Gleicher Linktext, ${n.hrefs.size} verschiedene Ziele`,`Same link text, ${n.hrefs.size} different targets`),a(t,`\u201E${E(l,40)}\u201C f\xFChrt an verschiedene Stellen. Mach die Linktexte unterscheidbar.`,`\u201C${E(l,40)}\u201D leads to different places. Make the link texts distinguishable.`))});let C=0;m("h1, h2, h3, h4, h5, h6").forEach(n=>{let l=Number(n.tagName[1]),f=b(n.textContent);if(!Z(n)){o("heading-empty",n,a(t,`Leere \xDCberschrift (h${l})`,`Empty heading (h${l})`),a(t,"Leere \xDCberschriften tauchen in der Gliederung ohne Namen auf. Entferne sie oder erg\xE4nze Text.","Empty headings appear in the outline without a name. Remove them or add text."));return}C>0&&l>C+1&&o("heading-skip",n,a(t,`Ebene \xFCbersprungen: h${C} \u2192 h${l}`,`Level skipped: h${C} \u2192 h${l}`),a(t,`Nach h${C} sollte h\xF6chstens h${C+1} folgen. W\xE4hle \xDCberschriften nach der Gliederung, nicht nach der Gr\xF6\xDFe.`,`After h${C}, at most h${C+1} should follow. Choose headings by structure, not by size.`)),l===1&&o("heading-h1",n,a(t,"h1 im Text","h1 in text"),a(t,"Die h1 ist meist der Seitentitel und kommt aus der Vorlage. Im Text beginnt die Gliederung in der Regel mit h2.","The h1 is usually the page title and comes from the template. In the text, the outline usually starts with h2."));let g=f.replace(/[^\p{L}]/gu,"");g.length>=6&&g===g.toUpperCase()&&g!==g.toLowerCase()&&o("heading-allcaps",n,a(t,`\xDCberschrift (h${l}) in Gro\xDFbuchstaben`,`Heading (h${l}) in capital letters`),a(t,"Gro\xDFbuchstaben sind schwerer lesbar und werden teils buchstabiert. Schreibe normal; f\xFCr die Optik ist das Design zust\xE4ndig.","Capital letters are harder to read and are sometimes spelled out. Write normally; the design takes care of the look.")),f.length>120&&o("heading-too-long",n,a(t,`Sehr lange \xDCberschrift (${f.length} Zeichen)`,`Very long heading (${f.length} characters)`),a(t,"\xDCberschriften dienen der Orientierung. K\xFCrze sie oder mache einen Absatz daraus.","Headings are for orientation. Shorten it or turn it into a paragraph.")),C=l});let x=m("p"),D=new Set;if(x.forEach(n=>{if(q(n)){if(q(n.previousElementSibling))return;let p=1;for(let k=n.nextElementSibling;q(k);k=k.nextElementSibling)p++;p>=2&&o("blank-paragraphs",n,a(t,`${p} leere Abs\xE4tze hintereinander`,`${p} empty paragraphs in a row`),a(t,"Leere Abs\xE4tze werden teils als \u201Eleer\u201C vorgelesen. Abst\xE4nde geh\xF6ren ins Design.","Empty paragraphs are sometimes read out as \u201Cblank\u201D. Spacing belongs in the design."));return}let l=b(n.textContent),f=l!==""&&Be(n),g=!n.closest("li, td, th, dt, dd, figcaption, blockquote, caption, details > summary");if(f&&g&&l.length<=120&&!/[.!?…:,;]$/.test(l)&&o("text-bold-as-heading",n,a(t,"Fetter Absatz statt \xDCberschrift","Bold paragraph instead of heading"),a(t,"Der Absatz wirkt wie eine \xDCberschrift, taucht aber in der Gliederung nicht auf. Wandle ihn in eine \xDCberschrift um, falls er eine ist.","The paragraph looks like a heading but does not appear in the outline. Convert it to a heading if it is one.")),f&&l.length>120&&o("text-bold-too-long",n,a(t,"Langer Absatz komplett fett","Long paragraph entirely in bold"),a(t,"Hebe nur einzelne W\xF6rter hervor, sonst wird der Text schwer lesbar.","Only emphasise individual words, otherwise the text becomes hard to read.")),!n.closest("ul, ol")&&!D.has(n)){let p=ne(n);p.length&&(p.forEach(k=>D.add(k)),o("list-fake",n,a(t,`Getippte Liste (${p.length} Abs\xE4tze)`,`Typed list (${p.length} paragraphs)`),a(t,"Als echte Liste wird die Anzahl der Eintr\xE4ge angesagt, und man kann von Punkt zu Punkt springen.","In a real list, the number of items is announced and users can jump from item to item.")))}Array.from(n.querySelectorAll("br")).some(p=>{let k=p.nextSibling;for(;k&&k.nodeType===3&&b(k.nodeValue)==="";)k=k.nextSibling;return!!k&&k.nodeName==="BR"&&!!k.nextSibling&&b(n.textContent)!==""})&&o("text-br-paragraph",n,a(t,"Absatz aus Zeilenumbr\xFCchen","Paragraph made of line breaks"),a(t,"Zwei Umbr\xFCche hintereinander sehen wie ein Absatz aus, sind aber keiner. Trenne mit Enter in echte Abs\xE4tze.","Two line breaks in a row look like a paragraph but are not one. Press Enter to split into real paragraphs."))}),m("p, li, td, th, dd, dt, blockquote, figcaption").forEach(n=>{if(n.querySelector("p, li, ul, ol, table, div"))return;let l=(n.textContent||"").replace(/ /g," ");/\S {2,}\S/.test(l)&&!n.closest("pre, code")&&o("text-too-many-spaces",n,a(t,"Mehrfache Leerzeichen","Multiple spaces"),a(t,"Mehrere Leerzeichen hintereinander sind meist ein Versehen. F\xFCr Abst\xE4nde und Spalten gibt es Tabellen und Formate.","Several spaces in a row are usually a mistake. Use tables and formats for spacing and columns."));let f=l.replace(/[^\p{L}]/gu,"");f.length>=25&&f===f.toUpperCase()&&f!==f.toLowerCase()&&o("text-allcaps",n,a(t,"Langer Text in Gro\xDFbuchstaben","Long text in capital letters"),a(t,"Durchgehende Gro\xDFbuchstaben sind schwer lesbar. Schreibe normal und nutze ein Format f\xFCr die Optik.","Text in all capitals is hard to read. Write normally and use a format for the look."))}),m('[style*="justify"], [align="justify"]').forEach(n=>{(n.style.textAlign==="justify"||n.getAttribute("align")==="justify")&&o("text-justify",n,a(t,"Blocksatz","Justified text"),a(t,"Blocksatz erzeugt ungleiche Wortabst\xE4nde und erschwert das Lesen, etwa bei Leseschw\xE4che. Linksb\xFCndig ist besser.","Justified text creates uneven word spacing and makes reading harder, e.g. for people with dyslexia. Left-aligned is better."))}),m('u, [style*="underline"]').forEach(n=>{var l;n.closest("a[href]")||n.querySelector("a[href]")||b(n.textContent)===""||n.tagName!=="U"&&!/underline/.test(n.style.textDecoration+n.style.textDecorationLine)||(l=n.parentElement)!=null&&l.closest("u")||o("text-underline",n,a(t,"Unterstrichener Text ohne Link","Underlined text without link"),a(t,"Unterstreichung wird als Link verstanden. Hebe besser mit fett oder kursiv hervor.","Underlining is taken for a link. Use bold or italics for emphasis instead."))}),m('[style*="font-size"]').forEach(n=>{let l=n.style.fontSize.match(/^([\d.]+)(px|pt)$/);l&&b(n.textContent)&&(l[2]==="pt"?Number(l[1])*4/3:Number(l[1]))<12&&o("text-small",n,a(t,`Sehr kleine Schrift (${n.style.fontSize})`,`Very small font (${n.style.fontSize})`),a(t,"Unter 12 px ist Text f\xFCr viele nicht lesbar.","Below 12 px, text is unreadable for many people."))}),r["text-low-contrast"]){let n=e.ownerDocument,l=K(n,String(R(t,"a11y_content_background")||"#ffffff"))||[255,255,255],f=K(n,String(R(t,"a11y_content_color")||"#222222"))||[34,34,34],g=new Set;m('[style*="color"], [style*="background"]').forEach(p=>{if(!Array.from(p.childNodes).some(G=>G.nodeType===3&&b(G.nodeValue)!=="")&&(!b(p.textContent)||p.querySelector('[style*="color"], [style*="background"]')))return;let k=se(p,e,"color"),w=se(p,e,"backgroundColor");if(!k&&!w)return;let c=k?K(n,k):f,d=w?K(n,w):l;if(!c||!d)return;let y=n.defaultView,v=y?y.getComputedStyle(p):null,M=v?parseFloat(v.fontSize):16,$=v?Number(v.fontWeight)>=700:!1,L=M>=24||$&&M>=18.66?3:4.5,B=Ie(c,d);if(B>=L)return;let P=c.join()+"/"+d.join()+"/"+b(p.textContent);g.has(P)||(g.add(P),o("text-low-contrast",p,a(t,`Zu wenig Kontrast (${h(B.toFixed(1))} : 1)`,`Insufficient contrast (${h(B.toFixed(1))} : 1)`),a(t,`N\xF6tig sind ${h(String(L))} : 1. `,`Required: ${h(String(L))} : 1. `)+(k&&w?a(t,"W\xE4hle eine dunklere Schrift oder einen helleren Hintergrund.","Choose a darker text colour or a lighter background."):k?a(t,"Gerechnet wurde mit dem \xFCblichen hellen Seitenhintergrund.","Calculated against the usual light page background."):a(t,"Gerechnet wurde mit der \xFCblichen dunklen Schrift.","Calculated with the usual dark text colour."))))})}m("ul, ol").forEach(n=>{var f;if((f=n.parentElement)!=null&&f.closest("ul, ol")||n.classList.contains("for-checklist")||n.closest(".for-footnotes"))return;let l=Array.from(n.children).filter(g=>g.tagName==="LI");l.length===1&&!l[0].querySelector("ul, ol")&&o("list-single-item",n,a(t,"Liste mit nur einem Eintrag","List with only one item"),a(t,"Eine Liste lohnt sich ab zwei Eintr\xE4gen. Erg\xE4nze weitere oder mache einen Absatz daraus.","A list is worthwhile from two items. Add more or turn it into a paragraph."))}),m("table").forEach(n=>{let l=b(n.getAttribute("role")).toLowerCase();if(l==="presentation"||l==="none")return;let f=d=>Array.from(n.querySelectorAll(d)).filter(y=>y.closest("table")===n),g=f("th"),p=f("tr");g.length||o("table-no-th",n,a(t,"Tabelle ohne Kopfzellen","Table without header cells"),a(t,"Ohne Kopfzellen wei\xDF man beim Vorlesen nicht, zu welcher Spalte ein Wert geh\xF6rt.","Without header cells, listeners cannot tell which column a value belongs to.")),g.forEach((d,y)=>{y>0&&!Z(d)&&o("table-th-empty",d,a(t,"Leere Kopfzelle","Empty header cell"),a(t,"Die Spalte oder Zeile hat keine Bezeichnung. Erg\xE4nze einen Text.","The column or row has no label. Add some text."))}),!f("caption").some(d=>b(d.textContent))&&!b(n.getAttribute("aria-label"))&&!n.hasAttribute("aria-labelledby")&&o("table-no-caption",n,a(t,"Tabelle ohne Beschriftung","Table without caption"),a(t,"Eine Beschriftung sagt, worum es geht, bevor die Werte vorgelesen werden.","A caption says what the table is about before the values are read out."));let k=p.length>0&&Array.from(p[0].children).length>1&&Array.from(p[0].children).every(d=>d.tagName==="TH"||!b(d.textContent)),w=p.slice(1).some(d=>{var y;return((y=d.children[0])==null?void 0:y.tagName)==="TH"}),c=g.filter(d=>!d.getAttribute("scope")&&b(d.textContent));k&&w&&c.length&&o("table-th-no-scope",n,a(t,`${c.length} Kopfzellen ohne scope`,`${c.length} header cells without scope`),a(t,"Bei Kopfzeile und Kopfspalte braucht jede Kopfzelle die Angabe, ob sie f\xFCr die Spalte oder die Zeile gilt.","With both a header row and a header column, every header cell needs to state whether it applies to the column or the row."))}),Array.from(e.querySelectorAll("iframe")).forEach(n=>{let l=n.closest(".mce-preview-object");if(n.closest('figure.for-oembed, figure.for-video, [data-for-oembed-url], [data-mce-bogus="all"]'))return;let f=b(n.getAttribute("role")).toLowerCase();if(f==="presentation"||f==="none"||n.getAttribute("aria-hidden")==="true")return;b(n.getAttribute("title"))||b(n.getAttribute("aria-label"))||b(l==null?void 0:l.getAttribute("data-mce-p-title"))||b(l==null?void 0:l.getAttribute("data-mce-p-aria-label"))||o("iframe-no-title",l||n,a(t,"Eingebetteter Inhalt ohne Titel","Embedded content without title"),a(t,"Screenreader nennen den Titel, bevor man hineinspringt. Beschreibe kurz, was eingebettet ist.","Screen readers announce the title before entering. Briefly describe what is embedded."))}),Array.from(e.querySelectorAll("figure[data-for-video-src]")).forEach(n=>{b(n.getAttribute("data-for-video-track-src"))||o("media-no-captions",n,a(t,"Video ohne Untertitel","Video without captions"),a(t,"Gesprochenes braucht Untertitel. Hinterlege eine Untertitel-Datei (VTT) im Video-Dialog. Ohne Sprache kannst du den Hinweis ignorieren.","Speech needs captions. Add a caption file (VTT) in the video dialog. If there is no speech, you can ignore this notice."))}),Array.from(e.querySelectorAll("video, audio")).forEach(n=>{if(n.closest("figure.for-video, figure.for-oembed, [data-for-video-src]"))return;let l=n.closest(".mce-preview-object"),f=p=>n.hasAttribute(p)||!!(l!=null&&l.hasAttribute("data-mce-p-"+p)),g=l||n;n.tagName==="VIDEO"&&!n.querySelector('track[kind="captions"], track[kind="subtitles"], track:not([kind])')&&!/<track|%3Ctrack/i.test((l==null?void 0:l.getAttribute("data-mce-html"))||"")&&!(f("muted")&&f("loop"))&&o("media-no-captions",g,a(t,"Video ohne Untertitel","Video without captions"),a(t,"Gesprochenes braucht Untertitel. Ohne Sprache kannst du den Hinweis ignorieren.","Speech needs captions. If there is no speech, you can ignore this notice.")),f("autoplay")&&!f("muted")&&o("media-autoplay",g,a(t,"Startet von selbst mit Ton","Starts automatically with sound"),a(t,"Ton, der von selbst startet, \xFCberdeckt den Screenreader. Entferne den automatischen Start.","Sound that starts automatically drowns out the screen reader. Remove autoplay.")),f("controls")||o("media-no-controls",g,a(t,"Keine Bedienelemente","No controls"),a(t,"Ohne Bedienelemente l\xE4sst sich die Wiedergabe nicht anhalten.","Without controls, playback cannot be stopped."))}),m("abbr").forEach(n=>{!b(n.getAttribute("title"))&&b(n.textContent)&&o("abbr-no-title",n,a(t,`Abk\xFCrzung ohne Erkl\xE4rung: \u201E${E(n.textContent||"",20)}\u201C`,`Abbreviation without explanation: \u201C${E(n.textContent||"",20)}\u201D`),a(t,"Trage die ausgeschriebene Form ein.","Enter the full form."))});let z=new Set;return Array.from(e.querySelectorAll("[id]")).forEach(n=>{!n.id||/^(mce_|mcesel)/.test(n.id)||n.closest('[data-mce-bogus="all"]')||(z.has(n.id)&&o("duplicate-id",n,a(t,`Doppelte ID \u201E${E(n.id,30)}\u201C`,`Duplicate ID \u201C${E(n.id,30)}\u201D`),a(t,"Sprungmarken landen nur beim ersten Vorkommen. Vergib eine andere ID.","Anchor links only reach the first occurrence. Assign a different ID.")),z.add(n.id))}),u.sort((n,l)=>{let f=F[n.severity]-F[l.severity];if(f!==0)return f;let g=n.element.compareDocumentPosition(l.element);return g&Node.DOCUMENT_POSITION_FOLLOWING?-1:g&Node.DOCUMENT_POSITION_PRECEDING?1:0}),u}function H(e,t,r){e.undoManager.transact(r),e.nodeChanged(),e.setDirty(!0),t()}function _(e,t){return{label:e,run:(r,i,s)=>H(i,s,()=>t(r,i))}}function V(e){for(;e.firstChild;)e.parentNode.insertBefore(e.firstChild,e);e.remove()}function O(e,t,r){return e.dom.rename(t,r)}function He(e){var s;let t=(((s=N(e))==null?void 0:s.marker)||"").length,r=!0,i=u=>{Array.from(u.childNodes).forEach(h=>{if(!r)return;if(h.nodeType!==3){i(h);return}let o=h.nodeValue||"";o=o.replace(/^[\s ]+/,"");let m=Math.min(t,o.length);o=o.slice(m),t-=m,t===0&&(o=o.replace(/^[\s ]+/,"")),h.nodeValue=o,t===0&&o!==""&&(r=!1)})};i(e)}function re(e,t,r,i,s,u=!1){e.windowManager.open({title:t,body:{type:"panel",items:[{type:u?"textarea":"input",name:"value",label:r}]},initialData:{value:i},buttons:[{type:"cancel",text:a(e,"Abbrechen","Cancel")},{type:"submit",text:a(e,"\xDCbernehmen","Apply"),primary:!0}],onSubmit:h=>{let o=String(h.getData().value||"").trim();h.close(),o&&s(o)}})}var I={label:["Alt-Text bearbeiten","Edit alt text"],run:(e,t,r)=>{t.windowManager.open({title:a(t,"Alt-Text","Alt text"),body:{type:"panel",items:[{type:"textarea",name:"alt",label:a(t,"Was ist auf dem Bild zu sehen?","What does the image show?")},{type:"checkbox",name:"deco",label:a(t,"Rein schm\xFCckendes Bild (wird nicht vorgelesen)","Purely decorative image (not read out)")}]},initialData:{alt:e.getAttribute("alt")||"",deco:!1},buttons:[{type:"cancel",text:a(t,"Abbrechen","Cancel")},{type:"submit",text:a(t,"\xDCbernehmen","Apply"),primary:!0}],onSubmit:i=>{let s=i.getData(),u=String(s.alt||"").replace(/\s+/g," ").trim();i.close(),!(!u&&!s.deco)&&H(t,r,()=>{e.setAttribute("alt",s.deco?"":u),s.deco?e.setAttribute("role","presentation"):/^(presentation|none)$/.test(e.getAttribute("role")||"")&&e.removeAttribute("role")})}})}},W={label:["Link bearbeiten","Edit link"],run:(e,t,r)=>{t.selection.select(e),t.focus(),t.once("CloseWindow",()=>setTimeout(r,0)),t.execCommand("mceLink")}},de=_(["Als dekorativ setzen","Mark as decorative"],e=>{e.setAttribute("alt","")}),De={"img-alt-in-text-link":de,"img-empty-alt-nondeco":I,"img-alt-too-long":I,"img-alt-filename":I,"img-alt-meaningless":I,"img-alt-equals-caption":I,"img-alt-redundant":_(["Anfang entfernen","Remove start"],e=>{let t=(e.getAttribute("alt")||"").replace(/^\s*(bild|foto|grafik|abbildung|image|picture|photo)\s+(von|vom|mit|eines?|einer|der|des|the|of)\s+/i,"");t&&e.setAttribute("alt",t.charAt(0).toUpperCase()+t.slice(1))}),"link-no-accname":W,"link-generic-text":W,"link-raw-url":W,"link-no-target":W,"link-anchor-missing":W,"link-new-window":_(["Im selben Fenster \xF6ffnen","Open in same window"],e=>{e.removeAttribute("target");let t=(e.getAttribute("rel")||"").split(/\s+/).filter(r=>r&&r!=="noopener"&&r!=="noreferrer").join(" ");t?e.setAttribute("rel",t):e.removeAttribute("rel")}),"link-file-no-format":_(["Format erg\xE4nzen","Add format"],(e,t)=>{let r=(e.getAttribute("data-mce-href")||e.getAttribute("href")||"").toLowerCase().match(/\.([a-z0-9]{2,4})(?:$|[?#])/);r&&e.appendChild(t.getDoc().createTextNode(` (${r[1].toUpperCase()})`))}),"heading-empty":_(["\xDCberschrift entfernen","Remove heading"],(e,t)=>{t.dom.remove(e)}),"heading-skip":{label:["Ebene anpassen","Adjust level"],run:(e,t,r)=>H(t,r,()=>{let i=Array.from(t.getBody().querySelectorAll("h1,h2,h3,h4,h5,h6")),s=i.slice(0,i.indexOf(e)).filter(u=>(u.textContent||"").trim()&&!u.closest("nav.for-toc")).pop();s&&O(t,e,"h"+Math.min(6,Number(s.tagName[1])+1))})},"heading-h1":_(["In h2 \xE4ndern","Change to h2"],(e,t)=>{O(t,e,"h2")}),"heading-too-long":_(["In Absatz umwandeln","Convert to paragraph"],(e,t)=>{O(t,e,"p")}),"text-bold-as-heading":_(["In \xDCberschrift umwandeln","Convert to heading"],(e,t)=>{let i=Array.from(t.getBody().querySelectorAll("h1,h2,h3,h4,h5,h6")).filter(s=>!!(s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)).pop();Array.from(e.querySelectorAll("strong, b")).forEach(V),O(t,e,"h"+(i?Math.min(6,Number(i.tagName[1])+1):2))}),"text-bold-too-long":_(["Fettung entfernen","Remove bold"],e=>{Array.from(e.querySelectorAll("strong, b")).forEach(V)}),"text-low-contrast":_(["Farben entfernen","Remove colours"],(e,t)=>{let r=t.getBody();for(let i=e;i&&i!==r;i=i.parentElement)(i.style.color||i.style.backgroundColor||i.style.background)&&t.dom.setStyles(i,{color:null,"background-color":null,background:null});e.tagName==="SPAN"&&!e.getAttribute("style")&&!e.className&&!e.id&&V(e)}),"text-justify":_(["Linksb\xFCndig setzen","Align left"],(e,t)=>{t.dom.setStyle(e,"text-align",null),e.removeAttribute("align")}),"text-underline":_(["Unterstreichung entfernen","Remove underline"],(e,t)=>{if(e.tagName==="U"){V(e);return}t.dom.setStyles(e,{"text-decoration":null,"text-decoration-line":null}),e.tagName==="SPAN"&&!e.getAttribute("style")&&!e.className&&!e.id&&V(e)}),"text-small":_(["Schriftgr\xF6\xDFe entfernen","Remove font size"],(e,t)=>{t.dom.setStyle(e,"font-size",null)}),"text-too-many-spaces":_(["Leerzeichen bereinigen","Clean up spaces"],e=>{let t=!1,r=i=>{if(i.nodeType===3){let s=(i.nodeValue||"").replace(/[  ]{2,}/g," ");t&&(s=s.replace(/^[  ]+/,"")),i.nodeValue=s,s&&(t=/[  ]$/.test(s))}else i.nodeName==="BR"?t=!1:i.childNodes.forEach(r)};r(e)}),"text-br-paragraph":_(["In Abs\xE4tze aufteilen","Split into paragraphs"],(e,t)=>{let r=Array.from(e.childNodes),i=[[]];for(let u=0;u<r.length;u++){let h=u,o=0;for(;h<r.length&&(r[h].nodeName==="BR"||r[h].nodeType===3&&!(r[h].nodeValue||"").trim()&&o>0);)r[h].nodeName==="BR"&&o++,h++;o>=2?(i.push([]),u=h-1):i[i.length-1].push(r[u])}let s=i.filter(u=>u.some(h=>(h.textContent||"").trim()||h.nodeType===1&&h.nodeName!=="BR"));s.length<2||(s.forEach((u,h)=>{let o=e.cloneNode(!1);h&&o.removeAttribute("id"),u.forEach(m=>o.appendChild(m)),e.parentNode.insertBefore(o,e)}),t.dom.remove(e))}),"blank-paragraphs":_(["Leere Abs\xE4tze entfernen","Remove empty paragraphs"],(e,t)=>{let r=e;for(;q(r);){let i=r.nextElementSibling;t.getBody().children.length>1&&t.dom.remove(r),r=i}}),"list-fake":_(["In Liste umwandeln","Convert to list"],(e,t)=>{let r=ne(e);if(!r.length)return;let i=N(r[0]),s=t.dom.create(i.type);i.style==="letter"&&(s.style.listStyleType="lower-alpha"),i.type==="ol"&&i.order>1&&s.setAttribute("start",String(i.order)),r[0].parentNode.insertBefore(s,r[0]),r.forEach(u=>{He(u);let h=t.dom.create("li");for(;u.firstChild;)h.appendChild(u.firstChild);s.appendChild(h),t.dom.remove(u)})}),"list-single-item":_(["In Absatz umwandeln","Convert to paragraph"],(e,t)=>{let r=e.querySelector("li");if(r){if(r.querySelector("p, div, table, blockquote, figure"))for(;r.firstChild;)e.parentNode.insertBefore(r.firstChild,e);else{let i=t.dom.create("p");for(;r.firstChild;)i.appendChild(r.firstChild);e.parentNode.insertBefore(i,e)}t.dom.remove(e)}}),"table-no-th":_(["Erste Zeile als Kopfzeile","Use first row as header"],(e,t)=>{let r=e.querySelector("tr");if(r&&(Array.from(r.children).forEach(i=>{O(t,i,"th").setAttribute("scope","col")}),!e.querySelector("thead"))){let i=r.parentElement,s=t.dom.create("thead");i.parentNode.insertBefore(s,i.tagName==="TABLE"?r:i),s.appendChild(r),i.tagName==="TBODY"&&!i.children.length&&i.remove()}}),"table-no-caption":{label:["Beschriftung erg\xE4nzen","Add caption"],run:(e,t,r)=>{var i,s;return re(t,a(t,"Tabelle","Table"),a(t,"Worum geht es in der Tabelle?","What is the table about?"),((s=(i=e.querySelector("caption"))==null?void 0:i.textContent)==null?void 0:s.trim())||"",u=>H(t,r,()=>{let h=e.querySelector("caption");h||(h=t.dom.create("caption"),e.insertBefore(h,e.firstChild)),h.textContent=u}))}},"table-th-no-scope":_(["scope setzen","Set scope"],e=>{Array.from(e.querySelectorAll("tr")).filter(r=>r.closest("table")===e).forEach((r,i)=>Array.from(r.children).forEach(s=>{s.tagName==="TH"&&!s.getAttribute("scope")&&(s.textContent||"").trim()&&s.setAttribute("scope",i===0?"col":"row")}))}),"iframe-no-title":{label:["Titel erg\xE4nzen","Add title"],run:(e,t,r)=>re(t,a(t,"Eingebetteter Inhalt","Embedded content"),a(t,"Titel","Title"),"",i=>H(t,r,()=>{var s;if(e.tagName==="IFRAME"){e.setAttribute("title",i);return}e.setAttribute("data-mce-p-title",i),(s=e.querySelector("iframe"))==null||s.setAttribute("title",i)}))},"abbr-no-title":{label:["Erkl\xE4rung erg\xE4nzen","Add explanation"],run:(e,t,r)=>re(t,a(t,"Abk\xFCrzung","Abbreviation"),a(t,`Wof\xFCr steht \u201E${(e.textContent||"").trim()}\u201C?`,`What does \u201C${(e.textContent||"").trim()}\u201D stand for?`),"",i=>H(t,r,()=>{e.setAttribute("title",i)}))},"duplicate-id":_(["ID entfernen","Remove ID"],e=>{e.removeAttribute("id")})};function Y(e,t){let r=e.id==="img-missing-alt"?e.severity==="warn"?de:I:De[e.id];return r?{label:a(t,r.label[0],r.label[1]),run:r.run}:null}var fe=(e,t)=>({error:a(e,"Fehler","Error"),warn:a(e,"Warnung","Warning"),info:a(e,"Hinweis","Notice")})[t],ue={error:"\u26D4",warn:"\u26A0\uFE0F",info:"\u2139\uFE0F"};function S(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Re=`
.for-a11y-panel {
    position: fixed;
    /* unter den Dialogen von TinyMCE (Alt-Text, Link \u2026) */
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

/* Dark mode f\xFCr List-View */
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
`,qe=`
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
`,he=new WeakSet,U=new Map;function Fe(e){var t;return String((e==null?void 0:e.id)||((t=e==null?void 0:e.targetElm)==null?void 0:t.id)||"default")}function Ve(e){if(!he.has(e))try{e.dom.addStyle(qe),he.add(e)}catch(t){}}function j(e,t){Ve(e),J(e);let r=new Map;t.forEach(i=>{if(!i.element||!i.element.isConnected)return;let s=r.get(i.element);(!s||F[i.severity]<F[s])&&r.set(i.element,i.severity)}),r.forEach((i,s)=>{s.setAttribute("data-mce-a11y-mark",i)})}function J(e){try{let t=e.getBody();if(!t)return;t.querySelectorAll("[data-mce-a11y-mark], [data-mce-a11y-active]").forEach(i=>{i.removeAttribute("data-mce-a11y-mark"),i.removeAttribute("data-mce-a11y-active")})}catch(t){}}function ae(e){let t=e.ownerDocument;t&&t.querySelectorAll("[data-mce-a11y-active]").forEach(r=>r.removeAttribute("data-mce-a11y-active")),e.setAttribute("data-mce-a11y-active","1"),setTimeout(()=>{e.getAttribute("data-mce-a11y-active")==="1"&&e.removeAttribute("data-mce-a11y-active")},2e3)}function ge(e,t){try{t.scrollIntoView({behavior:"smooth",block:"center"})}catch(r){}try{e.selection.select(t),e.nodeChanged(),e.focus()}catch(r){}ae(t)}var me=!1;function Oe(){if(me)return;let e=document.createElement("style");e.id="for-a11y-panel-style",e.textContent=Re,document.head.appendChild(e),me=!0}function We(e,t){let r=Fe(e),i=U.get(r);if(i){try{i.remove()}catch(c){}U.delete(r)}Oe();let s=new Map,u=()=>X(e.getBody(),e).filter(c=>{var d;return!((d=s.get(c.element))!=null&&d.has(c.id))}),h=c=>{let d=s.get(c.element)||new Set;d.add(c.id),s.set(c.element,d),C("A11ycheckIgnore",{issue:c})},o=(c,d)=>{let y=Y(c,e);!y||!c.element.isConnected||y.run(c.element,e,()=>{x.isConnected&&(m=u(),A=Math.max(0,Math.min(d,m.length-1)),j(e,m),g(),p())})},m=t.slice(),A=0,T="sequential",C=(c,d)=>{try{e.dispatch(c,d||{})}catch(y){}},x=document.createElement("div");x.className="for-a11y-panel",x.setAttribute("role","dialog"),x.setAttribute("aria-label",a(e,"Barrierefreiheits-Check","Accessibility check")),x.style.right="24px",x.style.bottom="24px";let D=()=>{if(!x.isConnected)return;let c=x.getBoundingClientRect();c.right>window.innerWidth&&(x.style.left=Math.max(4,window.innerWidth-x.offsetWidth-4)+"px"),c.bottom>window.innerHeight&&(x.style.top=Math.max(4,window.innerHeight-x.offsetHeight-4)+"px")},z=()=>{window.removeEventListener("resize",D);try{x.remove()}catch(c){}U.get(r)===x&&U.delete(r),J(e),C("A11ycheckStop")},n=()=>{if(m.length===0)return`<div class="for-a11y-dlg for-a11y-dlg--ok"><div class="for-a11y-dlg__icon">\u2713</div><h3>${a(e,"Keine Auff\xE4lligkeiten","No issues found")}</h3><p>${a(e,"Die aktiven Regeln finden nichts. Ob alt-Texte zutreffen und Texte verst\xE4ndlich sind, kann nur ein Mensch beurteilen.","The active rules found nothing. Whether alt texts are accurate and texts are understandable can only be judged by a human.")}</p></div>`;let c=`<div class="for-a11y-list">
            <table class="for-a11y-list__table">
                <thead>
                    <tr>
                        <th class="for-a11y-list__th for-a11y-list__th--severity">${a(e,"Schwere","Severity")}</th>
                        <th class="for-a11y-list__th for-a11y-list__th--title">${a(e,"Problem","Issue")}</th>
                        <th class="for-a11y-list__th for-a11y-list__th--actions">${a(e,"Aktionen","Actions")}</th>
                    </tr>
                </thead>
                <tbody>`;return m.forEach((d,y)=>{let v=Y(d,e);c+=`<tr class="for-a11y-list__row" data-finding-idx="${y}">
                <td class="for-a11y-list__cell for-a11y-list__cell--severity">
                    <span class="for-a11y-dlg__badge for-a11y-dlg__badge--${d.severity}" style="white-space: nowrap;">
                        ${ue[d.severity]} ${S(fe(e,d.severity))}
                    </span>
                </td>
                <td class="for-a11y-list__cell for-a11y-list__cell--title">
                    <button type="button" class="for-a11y-list__link" data-act="focus-finding" data-idx="${y}" title="${S(d.title)}">
                        <strong>${S(d.title)}</strong>
                    </button>
                    <br><small class="for-a11y-list__rule">${S(d.id)}</small>
                </td>
                <td class="for-a11y-list__cell for-a11y-list__cell--actions">
                    <div class="for-a11y-list__actions">
                        ${v?`<button type="button" class="for-a11y-btn for-a11y-btn--sm for-a11y-btn--list" data-act="quickfix" data-idx="${y}" title="${S(v.label)}" aria-label="${S(v.label)}">\u26A1</button>`:""}
                        <button type="button" class="for-a11y-btn for-a11y-btn--sm" data-act="ignore-list" data-idx="${y}" title="${S(a(e,"Ignorieren","Ignore"))}" aria-label="${S(a(e,"Ignorieren","Ignore"))}">\u2715</button>
                        <button type="button" class="for-a11y-btn for-a11y-btn--sm" data-act="edit-list" data-idx="${y}" title="${S(a(e,"Element bearbeiten","Edit element"))}" aria-label="${S(a(e,"Element bearbeiten","Edit element"))}">\u270E</button>
                    </div>
                </td>
            </tr>`}),c+=`</tbody>
            </table>
        </div>`,c},l=()=>["error","warn","info"].map(c=>{let d=m.filter(v=>v.severity===c).length,y={error:[a(e,"Fehler","error"),a(e,"Fehler","errors")],warn:[a(e,"Warnung","warning"),a(e,"Warnungen","warnings")],info:[a(e,"Hinweis","notice"),a(e,"Hinweise","notices")]};return d?`${d} ${y[c][d===1?0:1]}`:""}).filter(Boolean).join(", "),f=()=>{if(m.length===0)return`<div class="for-a11y-dlg for-a11y-dlg--ok"><div class="for-a11y-dlg__icon">\u2713</div><h3>${a(e,"Keine Auff\xE4lligkeiten","No issues found")}</h3><p>${a(e,"Die aktiven Regeln finden nichts. Ob alt-Texte zutreffen und Texte verst\xE4ndlich sind, kann nur ein Mensch beurteilen.","The active rules found nothing. Whether alt texts are accurate and texts are understandable can only be judged by a human.")}</p></div>`;let c=m[A],d=Y(c,e);return`<div class="for-a11y-dlg"><div class="for-a11y-dlg__progress">${a(e,`Befund ${A+1} von ${m.length}`,`Issue ${A+1} of ${m.length}`)} \xB7 ${S(l())}</div><div class="for-a11y-dlg__head"><span class="for-a11y-dlg__badge for-a11y-dlg__badge--${c.severity}">${ue[c.severity]} ${S(fe(e,c.severity))}</span><h3 class="for-a11y-dlg__title">${S(c.title)}</h3><span class="for-a11y-dlg__rule">${S(c.id)}</span></div><p class="for-a11y-dlg__msg">${S(c.message)}</p><div class="for-a11y-dlg__preview-label">${a(e,"Betroffenes Element","Affected element")}</div><pre class="for-a11y-dlg__preview for-a11y-dlg__preview--${c.severity}">${S(c.preview)}</pre>`+(d?`<button type="button" class="for-a11y-btn for-a11y-dlg__quickfix" data-act="quickfix">${S(d.label)}</button>`:"")+"</div>"},g=()=>{let c=m.length>0,d=x.contains(document.activeElement)?document.activeElement.getAttribute("data-act"):null,y=T==="list"?n():f();if(x.innerHTML=`<div class="for-a11y-panel__drag" data-role="drag"><span class="for-a11y-panel__drag-grip" aria-hidden="true">\u283F</span><span class="for-a11y-panel__drag-title">${a(e,"Barrierefreiheits-Check","Accessibility check")}</span><button type="button" class="for-a11y-panel__view-toggle" data-act="toggle-view" aria-label="${a(e,"Ansicht umschalten","Toggle view")}" title="${T==="sequential"?a(e,"Zur Liste wechseln","Switch to list"):a(e,"Zur Sequenzansicht wechseln","Switch to step-by-step view")}">${T==="sequential"?"\u2630":"\u2295"}</button><button type="button" class="for-a11y-panel__close" data-act="close" aria-label="${a(e,"Schlie\xDFen","Close")}" title="${a(e,"Schlie\xDFen","Close")}">\u2715</button></div><div class="for-a11y-panel__body" aria-live="polite">${y}</div><div class="for-a11y-panel__foot">`+(c&&T==="sequential"?`<button type="button" class="for-a11y-btn for-a11y-btn--nav" data-act="prev" ${A<=0?"disabled":""} title="${a(e,"Vorheriger Befund","Previous issue")}">\u25C0</button><button type="button" class="for-a11y-btn for-a11y-btn--nav" data-act="next" ${A>=m.length-1?"disabled":""} title="${a(e,"N\xE4chster Befund","Next issue")}">\u25B6</button><button type="button" class="for-a11y-btn" data-act="ignore">${a(e,"Ignorieren","Ignore")}</button><button type="button" class="for-a11y-btn for-a11y-btn--primary" data-act="edit">${a(e,"Element bearbeiten","Edit element")}</button>`:"")+`<span class="for-a11y-spacer"></span><button type="button" class="for-a11y-btn" data-act="recheck">${a(e,"Neu pr\xFCfen","Check again")}</button></div>`,d){let v=x.querySelector(`[data-act="${d}"]:not(:disabled)`)||x.querySelector('[data-act="close"]');v&&v.focus({preventScroll:!0})}},p=()=>{let c=m[A];if(c&&c.element&&c.element.isConnected){try{c.element.scrollIntoView({behavior:"smooth",block:"center"})}catch(d){}ae(c.element)}};x.addEventListener("click",c=>{let d=c.target.closest("[data-act]");if(!d)return;let y=d.getAttribute("data-act");if(T==="list"){let M=d.getAttribute("data-idx"),$=M?parseInt(M,10):-1;if($>=0&&$<m.length){let L=m[$];switch(y){case"focus-finding":if(L&&L.element&&L.element.isConnected){try{L.element.scrollIntoView({behavior:"smooth",block:"center"})}catch(B){}ae(L.element)}return;case"quickfix":o(L,$);return;case"ignore-list":h(L),m.splice($,1),j(e,m),g();return;case"edit-list":if(L&&L.element&&L.element.isConnected){ge(e,L.element),z();return}return;case"toggle-view":T=T==="sequential"?"list":"sequential",g();return}}}let v=m[A];switch(y){case"close":z();return;case"toggle-view":T=T==="sequential"?"list":"sequential";break;case"prev":A>0&&A--;break;case"next":A<m.length-1&&A++;break;case"ignore":v&&(h(v),m.splice(A,1),A>=m.length&&(A=Math.max(0,m.length-1)),j(e,m));break;case"edit":if(v&&v.element&&v.element.isConnected){ge(e,v.element),z();return}break;case"recheck":s.clear(),m=u(),A=0,j(e,m);break;case"quickfix":v&&o(v,A);return}g(),p()});let k=c=>{if(!c.target.closest('[data-role="drag"]')||c.target.closest('[data-act="close"]'))return;c.preventDefault();let y=x.getBoundingClientRect(),v=c.clientX-y.left,M=c.clientY-y.top;x.style.right="auto",x.style.bottom="auto",x.style.left=y.left+"px",x.style.top=y.top+"px";let $=B=>{let P=window.innerWidth-x.offsetWidth-4,G=window.innerHeight-x.offsetHeight-4,ye=Math.max(4,Math.min(P,B.clientX-v)),xe=Math.max(4,Math.min(G,B.clientY-M));x.style.left=ye+"px",x.style.top=xe+"px"},L=()=>{document.removeEventListener("mousemove",$),document.removeEventListener("mouseup",L)};document.addEventListener("mousemove",$),document.addEventListener("mouseup",L)};x.addEventListener("mousedown",k),x.addEventListener("keydown",c=>{c.key==="Escape"&&(c.preventDefault(),c.stopPropagation(),z(),e.focus())}),window.addEventListener("resize",D),e.once("remove",z),g(),document.body.appendChild(x),U.set(r,x),j(e,m),C("A11ycheckStart",{total:m.length});let w=x.querySelector('[data-act="next"]:not(:disabled), [data-act="quickfix"], [data-act="recheck"]');w&&w.focus({preventScroll:!0}),setTimeout(p,80)}function pe(e){let t=e.getBody();if(!t)return;let r=X(t,e);We(e,r)}var Ue=()=>{tinymce.PluginManager.add("for_a11y",e=>(e.options.register("a11y_content_background",{processor:"string",default:"#ffffff"}),e.options.register("a11y_content_color",{processor:"string",default:"#222222"}),e.on("PreInit",()=>{e.serializer.addTempAttr("data-mce-a11y-mark"),e.serializer.addTempAttr("data-mce-a11y-active")}),e.addCommand("forA11yCheck",()=>pe(e)),e.on("SetContent Undo Redo",()=>{J(e)}),e.on("remove",()=>{J(e)}),e.ui.registry.addIcon("for-a11y-icon",'<svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21Zm0 3.75a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM17.3 9.6a.75.75 0 0 0-.94-.5l-3.2.97c-.75.23-1.57.23-2.32 0l-3.2-.97a.75.75 0 0 0-.44 1.43l3.3 1v2.2l-1.75 4.5a.8.8 0 0 0 1.5.57L12 14.9l1.75 3.9a.8.8 0 0 0 1.5-.57l-1.75-4.5v-2.2l3.3-1c.4-.12.62-.54.5-.93Z"/></svg>'),e.ui.registry.addButton("for_a11y",{icon:"for-a11y-icon",tooltip:a(e,"Barrierefreiheit pr\xFCfen","Check accessibility"),onAction:()=>e.execCommand("forA11yCheck")}),e.ui.registry.addMenuItem("for_a11y",{icon:"for-a11y-icon",text:a(e,"Barrierefreiheit pr\xFCfen\u2026","Check accessibility\u2026"),onAction:()=>e.execCommand("forA11yCheck")}),{getMetadata:()=>({name:"FriendsOfREDAXO Accessibility Check",url:"https://github.com/FriendsOfREDAXO/tinymce"}),toggleaudit:()=>{pe(e)},getRules:()=>ce(e),getReport:()=>{let t=e.getBody();return t?X(t,e):[]}}))},be=Ue;be();})();

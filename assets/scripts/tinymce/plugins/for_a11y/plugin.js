"use strict";(()=>{var ye=Object.defineProperty;var re=Object.getOwnPropertySymbols;var xe=Object.prototype.hasOwnProperty,ke=Object.prototype.propertyIsEnumerable;var ie=(e,t,r)=>t in e?ye(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,J=(e,t)=>{for(var r in t||(t={}))xe.call(t,r)&&ie(e,r,t[r]);if(re)for(var r of re(t))ke.call(t,r)&&ie(e,r,t[r]);return e};var P=[{id:"img-missing-alt",severity:"error",label:"Bild ohne alt-Attribut"},{id:"img-alt-in-text-link",severity:"warn",label:"Bild im Textlink mit doppeltem alt-Text"},{id:"img-empty-alt-nondeco",severity:"warn",label:"Leerer alt-Text"},{id:"img-alt-too-long",severity:"warn",label:"alt-Text zu lang"},{id:"img-alt-filename",severity:"warn",label:"alt-Text ist ein Dateiname"},{id:"img-alt-meaningless",severity:"warn",label:"alt-Text ohne Aussage (\u201EBild\u201C, \u201EFoto\u201C \u2026)"},{id:"img-alt-equals-caption",severity:"info",label:"alt-Text gleich Bildunterschrift"},{id:"img-alt-redundant",severity:"info",label:"alt-Text beginnt mit \u201EBild von \u2026\u201C"},{id:"link-no-accname",severity:"error",label:"Link ohne Beschriftung"},{id:"link-no-target",severity:"error",label:"Link ohne Ziel"},{id:"link-anchor-missing",severity:"info",label:"Sprungziel fehlt im Text"},{id:"link-generic-text",severity:"warn",label:"Nichtssagender Linktext (\u201Ehier\u201C, \u201Emehr\u201C \u2026)"},{id:"link-raw-url",severity:"warn",label:"Webadresse als Linktext"},{id:"link-new-window",severity:"info",label:"Neues Fenster ohne Hinweis"},{id:"link-duplicate-text",severity:"info",label:"Gleicher Linktext, anderes Ziel"},{id:"link-file-no-format",severity:"info",label:"Download ohne Format-Hinweis"},{id:"heading-empty",severity:"warn",label:"Leere \xDCberschrift"},{id:"heading-skip",severity:"warn",label:"\xDCberschriften-Ebene \xFCbersprungen"},{id:"heading-h1",severity:"info",label:"h1 im Text"},{id:"heading-allcaps",severity:"warn",label:"\xDCberschrift in Gro\xDFbuchstaben"},{id:"heading-too-long",severity:"info",label:"Sehr lange \xDCberschrift"},{id:"text-bold-as-heading",severity:"warn",label:"Fetter Absatz statt \xDCberschrift"},{id:"text-bold-too-long",severity:"warn",label:"Langer Absatz komplett fett"},{id:"text-low-contrast",severity:"warn",label:"Zu wenig Farbkontrast"},{id:"text-allcaps",severity:"info",label:"Langer Text in Gro\xDFbuchstaben"},{id:"text-underline",severity:"info",label:"Unterstrichener Text ohne Link"},{id:"text-justify",severity:"info",label:"Blocksatz"},{id:"text-small",severity:"info",label:"Sehr kleine Schrift"},{id:"text-too-many-spaces",severity:"info",label:"Mehrfache Leerzeichen"},{id:"text-br-paragraph",severity:"info",label:"Absatz aus Zeilenumbr\xFCchen"},{id:"blank-paragraphs",severity:"info",label:"Mehrere leere Abs\xE4tze"},{id:"list-fake",severity:"info",label:"Getippte statt echter Liste"},{id:"list-single-item",severity:"info",label:"Liste mit nur einem Eintrag"},{id:"table-no-th",severity:"warn",label:"Tabelle ohne Kopfzellen"},{id:"table-th-empty",severity:"info",label:"Leere Kopfzelle"},{id:"table-no-caption",severity:"info",label:"Tabelle ohne Beschriftung"},{id:"table-th-no-scope",severity:"info",label:"Kopfzelle ohne scope"},{id:"iframe-no-title",severity:"error",label:"Eingebetteter Inhalt ohne Titel"},{id:"media-no-captions",severity:"info",label:"Video ohne Untertitel"},{id:"media-autoplay",severity:"warn",label:"Video oder Audio startet von selbst"},{id:"media-no-controls",severity:"warn",label:"Video oder Audio ohne Bedienelemente"},{id:"abbr-no-title",severity:"info",label:"Abk\xFCrzung ohne Erkl\xE4rung"},{id:"duplicate-id",severity:"warn",label:"Doppelte Anker-ID"}],R={error:0,warn:1,info:2},ve=["hier","klick hier","klicken","klicke hier","klicken sie hier","bitte hier klicken","hier klicken","mehr","mehr erfahren","mehr lesen","mehr dazu","mehr informationen","weitere informationen","weiter","weiterlesen","weiter lesen","zum artikel","ansehen","anzeigen","\xF6ffnen","download","herunterladen","link","dieser link","mehr infos","infos","website","webseite","homepage","read more","click here","more","here","learn more","details","this link","l\xE4s mer","h\xE4r","klicka h\xE4r"],_e='nav.for-toc, .for-footnote-back, .for-footnote-ref, figure.for-oembed, figure.for-video, [data-for-oembed-url], [data-for-video-src], .for-htmlembed, .mce-preview-object, .mce-offscreen-selection, [data-mce-bogus="all"]',we=/^(bild|foto|grafik|abbildung|image|picture|photo|img|alt|alt-?text|unbenannt|ohne titel|untitled|platzhalter|placeholder|test|[-–—._*\s]+)\d*$/i,Ee=/\.(pdf|docx?|xlsx?|pptx?|odt|ods|odp|zip|rar|7z|epub|csv)(?:$|[?#])/;function q(e,t){try{return e.options.isRegistered(t)?e.options.get(t):e.getParam(t)}catch(r){return}}function Ae(e){let t={};P.forEach(i=>{t[i.id]=!0});let r=q(e,"a11y_rules");return r&&typeof r=="object"?J(J({},t),r):t}function Le(e){let t=q(e,"a11y_generic_link_texts");return Array.isArray(t)&&t.length?t.map(r=>Q(String(r))).filter(Boolean):ve}function h(e){return String(e||"").replace(/[\s ​﻿]+/g," ").trim()}function Q(e){return h(e).toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,"")}function T(e,t=80){let r=h(e);return r.length>t?r.slice(0,t-1)+"\u2026":r}function Se(e){let t=e.tagName.toLowerCase(),r=T(e.textContent||"",60);if(t==="img"){let i=e.getAttribute("alt");return`<img src="${T(e.getAttribute("src")||"",40)}"${i===null?"":` alt="${T(i,20)}"`}>`}return t==="a"?`<a href="${T(e.getAttribute("href")||"",40)}">${r||"(leer)"}</a>`:t==="iframe"||t==="video"||t==="audio"?`<${t} src="${T(e.getAttribute("src")||"",40)}">`:`<${t}>${r||"(leer)"}</${t}>`}function W(e){let t=h(e.getAttribute("aria-labelledby"));if(t){let c=t.split(" ").map(o=>{var u;return h((u=e.ownerDocument.getElementById(o))==null?void 0:u.textContent)}).filter(Boolean).join(" ");if(c)return c}let r=h(e.getAttribute("aria-label"));if(r)return r;let i=[],s=c=>{if(c.nodeType===3){i.push(c.nodeValue||"");return}if(c.nodeType!==1)return;let o=c;if(o.getAttribute("aria-hidden")==="true")return;if(o.tagName.toLowerCase()==="img"){i.push(" "+(o.getAttribute("alt")||"")+" ");return}let u=h(o.getAttribute("aria-label"));if(u){i.push(" "+u+" ");return}o.childNodes.forEach(s)};return e.childNodes.forEach(s),h(i.join(""))||h(e.getAttribute("title"))}function Te(e){return!!e.closest(_e)}function ze(e){let t=e.closest("a[href]");return!!t&&h(t.textContent)!==""}function D(e){return!!e&&e.tagName==="P"&&h(e.textContent)===""&&!e.querySelector('img, picture, video, audio, iframe, object, embed, svg, input, hr, table, a[id], a[name], [contenteditable="false"]')}function Ce(e){if(!e.querySelector("strong, b"))return!1;let t=r=>{if(r.nodeType===3)return h(r.nodeValue)==="";if(r.nodeType!==1)return!0;let i=r.tagName.toLowerCase();return i==="strong"||i==="b"?!0:i==="img"||i==="iframe"||i==="video"?!1:Array.from(r.childNodes).every(t)};return Array.from(e.childNodes).every(t)}function B(e){if(!e||e.tagName!=="P")return null;let t=h(e.textContent).match(/^([-–*•·●○▪►▶]|(\d{1,2})[.)]|([a-z])\))\s+\S/i);return t?t[2]?{type:"ol",style:"number",marker:t[1],order:parseInt(t[2],10)}:t[3]?{type:"ol",style:"letter",marker:t[1],order:t[3].toLowerCase().charCodeAt(0)-96}:{type:"ul",style:"bullet",marker:t[1],order:0}:null}function ee(e){if(!B(e))return[];let r=(s,c)=>{let o=B(s),u=B(c);return!!o&&!!u&&o.style===u.style&&(o.style==="bullet"?o.marker===u.marker:u.order===o.order+1)},i=[e];for(;r(i[0].previousElementSibling,i[0]);)i.unshift(i[0].previousElementSibling);for(;r(i[i.length-1],i[i.length-1].nextElementSibling);)i.push(i[i.length-1].nextElementSibling);return i.length>=2?i:[]}function Me(e){let t=e.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+%?))?\s*\)$/);return t?(t[4]===void 0?1:t[4].endsWith("%")?parseFloat(t[4])/100:parseFloat(t[4]))<1?null:[Number(t[1]),Number(t[2]),Number(t[3])]:null}function Z(e,t){if(!t)return null;let r=e.createElement("span");if(r.style.color=t,!r.style.color)return null;r.setAttribute("data-mce-bogus","all"),e.documentElement.appendChild(r);let i=Me(e.defaultView?e.defaultView.getComputedStyle(r).color:"");return r.remove(),i}function oe(e){let[t,r,i]=e.map(s=>{let c=s/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)});return .2126*t+.7152*r+.0722*i}function Be(e,t){let r=oe(e),i=oe(t);return(Math.max(r,i)+.05)/(Math.min(r,i)+.05)}function ae(e,t,r){for(let i=e;i&&i!==t;i=i.parentElement){let s=i.style;if(!s)continue;let c=s[r]||(r==="backgroundColor"?s.background:"");if(c&&!/^(inherit|initial|unset|transparent|currentcolor)$/i.test(c)&&!/url\(|gradient/i.test(c))return c}return""}function K(e,t){let r=Ae(t),i=Le(t),s=new Map(P.map(n=>[n.id,n.severity])),c=[],o=(n,l,d,m,g)=>{r[n]&&c.push({id:n,severity:g||s.get(n)||"info",title:d,message:m,element:l,preview:Se(l)})},u=n=>Array.from(e.querySelectorAll(n)).filter(l=>!Te(l));u("img").forEach(n=>{var a;if(n.hasAttribute("data-mce-object")||n.hasAttribute("data-mce-placeholder")||n.closest('[aria-hidden="true"]'))return;let l=n.getAttribute("alt"),d=h(l),m=h(n.getAttribute("role")).toLowerCase(),g=m==="presentation"||m==="none",p=ze(n),k=h(n.getAttribute("aria-label"))!==""||n.hasAttribute("aria-labelledby");if(l===null){if(g||k)return;p?o("img-missing-alt",n,"Bild in Textlink ohne alt-Attribut",'Das Bild steht in einem Link mit sichtbarem Text. Setze es als dekorativ (alt=""), damit Screenreader den Linktext nicht doppelt ausgeben.',"warn"):o("img-missing-alt",n,"Bild ohne alt-Attribut","Beschreibe kurz, was auf dem Bild zu sehen ist. Rein schm\xFCckende Bilder bekommen ein leeres alt.");return}if(d===""){let f=n.closest("a[href]");!p&&!g&&!k&&!(f&&!W(f))&&o("img-empty-alt-nondeco",n,"Leerer alt-Text","Ein leeres alt ist nur f\xFCr rein schm\xFCckende Bilder gedacht. Tr\xE4gt das Bild eine Information, erg\xE4nze eine Beschreibung. Ist es wirklich schm\xFCckend, kannst du es als dekorativ kennzeichnen.");return}if(p){o("img-alt-in-text-link",n,"Bild in Textlink mit alt-Text","Der Link hat bereits sichtbaren Text. Ein leeres alt ist hier meist besser, sonst wird beides vorgelesen.");return}d.length>150&&o("img-alt-too-long",n,`alt-Text zu lang (${d.length} Zeichen)`,"Halte alt-Texte knapp (Faustregel: unter 150 Zeichen). Lange Beschreibungen geh\xF6ren in den Text oder die Bildunterschrift."),/^(img[_-]?\d+|dscn?[_-]?\d+|p\d{6,}|pxl[_-]?\d+|screenshot[\s_-].*|bildschirmfoto[\s_-].*|[^\s]+\.(jpe?g|png|gif|webp|svg|avif|heic|tiff?))$/i.test(d)?o("img-alt-filename",n,"alt-Text ist ein Dateiname",`\u201E${T(d,50)}\u201C sagt nichts \xFCber das Bild aus. Beschreibe, was zu sehen ist.`):we.test(d)?o("img-alt-meaningless",n,"alt-Text ohne Aussage",`\u201E${T(d,50)}\u201C beschreibt das Bild nicht. Beschreibe, was zu sehen ist.`):/^(bild|foto|grafik|abbildung|image|picture|photo)\s+(von|vom|mit|eines?|einer|der|des|the|of)\b/i.test(d)&&o("img-alt-redundant",n,"\xDCberfl\xFCssiger Anfang im alt-Text","Screenreader k\xFCndigen Bilder bereits als \u201EGrafik\u201C an. \u201EBild von \u2026\u201C kann entfallen.");let L=(a=n.closest("figure"))==null?void 0:a.querySelector("figcaption");L&&h(L.textContent).toLowerCase()===d.toLowerCase()&&o("img-alt-equals-caption",n,"alt-Text gleich Bildunterschrift","Beides wird vorgelesen. Beschreibe im alt-Text, was zu sehen ist, und lass die Einordnung in der Bildunterschrift.")});let y=u("a[href]"),w=new Map;y.forEach(n=>{let l=W(n),d=h(n.textContent),m=h(n.getAttribute("data-mce-href")||n.getAttribute("href"));if(!l){o("link-no-accname",n,"Link ohne Beschriftung","Der Link hat weder Text noch ein beschriebenes Bild. Screenreader k\xF6nnen das Ziel nicht benennen.");return}if(m===""||m==="#"||/^javascript:/i.test(m))o("link-no-target",n,"Link ohne Ziel","Der Link f\xFChrt nirgendwohin. Trage ein Ziel ein oder entferne den Link.");else if(/^#./.test(m)){let k=m.slice(1);try{k=decodeURIComponent(k)}catch(a){}Array.from(e.querySelectorAll("[id], [name]")).some(a=>a.id===k||a.getAttribute("name")===k)||o("link-anchor-missing",n,`Sprungziel \u201E${T(m,30)}\u201C fehlt`,"Im Text gibt es dieses Sprungziel nicht. Es kann auf der Seite au\xDFerhalb des Textes liegen \u2013 bitte pr\xFCfen.")}if(i.indexOf(Q(l))!==-1&&o("link-generic-text",n,`Nichtssagender Linktext: \u201E${T(l,30)}\u201C`,"Linktexte sollten das Ziel nennen. Screenreader listen Links ohne den umgebenden Text auf."),h(n.getAttribute("target")).toLowerCase()==="_blank"&&q(t,"a11y_new_window_warning")!==!1){let k=h(n.getAttribute("aria-describedby")).split(" ").map(a=>{var f;return a&&((f=e.ownerDocument.getElementById(a))==null?void 0:f.textContent)||""}).join(" ");/neue[mnrs]?\s*(browser-?)?(fenster|tab)|new\s*(window|tab)|öffnet in|opens in|nytt\s*(fönster|flik)/i.test([l,d,n.getAttribute("title"),k].join(" "))||o("link-new-window",n,"Link \xF6ffnet ein neues Fenster","K\xFCndige das an, etwa mit \u201E(\xF6ffnet in neuem Fenster)\u201C im Linktext oder title \u2013 oder lass den Link im selben Fenster \xF6ffnen.")}(/^(https?:\/\/|www\.)\S+$/i.test(d)||/^[\w-]+(\.[\w-]+)*\.[a-z]{2,}\/\S+$/i.test(d))&&o("link-raw-url",n,"Webadresse als Linktext","Screenreader lesen Adressen Zeichen f\xFCr Zeichen vor. Beschreibe stattdessen kurz das Ziel.");let g=m.toLowerCase().match(Ee);if(g){let k=g[1].replace(/x$/,"");(l+" "+(n.getAttribute("title")||"")).toLowerCase().indexOf(k)===-1&&o("link-file-no-format",n,`Download ohne Format-Hinweis (${g[1].toUpperCase()})`,`Erg\xE4nze das Format im Linktext, etwa \u201EJahresbericht (${g[1].toUpperCase()})\u201C.`)}let p=Q(l);if(p&&m&&i.indexOf(p)===-1){let k=w.get(p)||{hrefs:new Set,first:n};k.hrefs.add(m),w.set(p,k)}}),w.forEach((n,l)=>{n.hrefs.size>1&&o("link-duplicate-text",n.first,`Gleicher Linktext, ${n.hrefs.size} verschiedene Ziele`,`\u201E${T(l,40)}\u201C f\xFChrt an verschiedene Stellen. Mach die Linktexte unterscheidbar.`)});let A=0;u("h1, h2, h3, h4, h5, h6").forEach(n=>{let l=Number(n.tagName[1]),d=h(n.textContent);if(!W(n)){o("heading-empty",n,`Leere \xDCberschrift (h${l})`,"Leere \xDCberschriften tauchen in der Gliederung ohne Namen auf. Entferne sie oder erg\xE4nze Text.");return}A>0&&l>A+1&&o("heading-skip",n,`Ebene \xFCbersprungen: h${A} \u2192 h${l}`,`Nach h${A} sollte h\xF6chstens h${A+1} folgen. W\xE4hle \xDCberschriften nach der Gliederung, nicht nach der Gr\xF6\xDFe.`),l===1&&o("heading-h1",n,"h1 im Text","Die h1 ist meist der Seitentitel und kommt aus der Vorlage. Im Text beginnt die Gliederung in der Regel mit h2.");let m=d.replace(/[^\p{L}]/gu,"");m.length>=6&&m===m.toUpperCase()&&m!==m.toLowerCase()&&o("heading-allcaps",n,`\xDCberschrift (h${l}) in Gro\xDFbuchstaben`,"Gro\xDFbuchstaben sind schwerer lesbar und werden teils buchstabiert. Schreibe normal; f\xFCr die Optik ist das Design zust\xE4ndig."),d.length>120&&o("heading-too-long",n,`Sehr lange \xDCberschrift (${d.length} Zeichen)`,"\xDCberschriften dienen der Orientierung. K\xFCrze sie oder mache einen Absatz daraus."),A=l});let H=u("p"),b=new Set;if(H.forEach(n=>{if(D(n)){if(D(n.previousElementSibling))return;let g=1;for(let p=n.nextElementSibling;D(p);p=p.nextElementSibling)g++;g>=2&&o("blank-paragraphs",n,`${g} leere Abs\xE4tze hintereinander`,"Leere Abs\xE4tze werden teils als \u201Eleer\u201C vorgelesen. Abst\xE4nde geh\xF6ren ins Design.");return}let l=h(n.textContent),d=l!==""&&Ce(n),m=!n.closest("li, td, th, dt, dd, figcaption, blockquote, caption, details > summary");if(d&&m&&l.length<=120&&!/[.!?…:,;]$/.test(l)&&o("text-bold-as-heading",n,"Fetter Absatz statt \xDCberschrift","Der Absatz wirkt wie eine \xDCberschrift, taucht aber in der Gliederung nicht auf. Wandle ihn in eine \xDCberschrift um, falls er eine ist."),d&&l.length>120&&o("text-bold-too-long",n,"Langer Absatz komplett fett","Hebe nur einzelne W\xF6rter hervor, sonst wird der Text schwer lesbar."),!n.closest("ul, ol")&&!b.has(n)){let g=ee(n);g.length&&(g.forEach(p=>b.add(p)),o("list-fake",n,`Getippte Liste (${g.length} Abs\xE4tze)`,"Als echte Liste wird die Anzahl der Eintr\xE4ge angesagt, und man kann von Punkt zu Punkt springen."))}Array.from(n.querySelectorAll("br")).some(g=>{let p=g.nextSibling;for(;p&&p.nodeType===3&&h(p.nodeValue)==="";)p=p.nextSibling;return!!p&&p.nodeName==="BR"&&!!p.nextSibling&&h(n.textContent)!==""})&&o("text-br-paragraph",n,"Absatz aus Zeilenumbr\xFCchen","Zwei Umbr\xFCche hintereinander sehen wie ein Absatz aus, sind aber keiner. Trenne mit Enter in echte Abs\xE4tze.")}),u("p, li, td, th, dd, dt, blockquote, figcaption").forEach(n=>{if(n.querySelector("p, li, ul, ol, table, div"))return;let l=(n.textContent||"").replace(/ /g," ");/\S {2,}\S/.test(l)&&!n.closest("pre, code")&&o("text-too-many-spaces",n,"Mehrfache Leerzeichen","Mehrere Leerzeichen hintereinander sind meist ein Versehen. F\xFCr Abst\xE4nde und Spalten gibt es Tabellen und Formate.");let d=l.replace(/[^\p{L}]/gu,"");d.length>=25&&d===d.toUpperCase()&&d!==d.toLowerCase()&&o("text-allcaps",n,"Langer Text in Gro\xDFbuchstaben","Durchgehende Gro\xDFbuchstaben sind schwer lesbar. Schreibe normal und nutze ein Format f\xFCr die Optik.")}),u('[style*="justify"], [align="justify"]').forEach(n=>{(n.style.textAlign==="justify"||n.getAttribute("align")==="justify")&&o("text-justify",n,"Blocksatz","Blocksatz erzeugt ungleiche Wortabst\xE4nde und erschwert das Lesen, etwa bei Leseschw\xE4che. Linksb\xFCndig ist besser.")}),u('u, [style*="underline"]').forEach(n=>{var l;n.closest("a[href]")||n.querySelector("a[href]")||h(n.textContent)===""||n.tagName!=="U"&&!/underline/.test(n.style.textDecoration+n.style.textDecorationLine)||(l=n.parentElement)!=null&&l.closest("u")||o("text-underline",n,"Unterstrichener Text ohne Link","Unterstreichung wird als Link verstanden. Hebe besser mit fett oder kursiv hervor.")}),u('[style*="font-size"]').forEach(n=>{let l=n.style.fontSize.match(/^([\d.]+)(px|pt)$/);l&&h(n.textContent)&&(l[2]==="pt"?Number(l[1])*4/3:Number(l[1]))<12&&o("text-small",n,`Sehr kleine Schrift (${n.style.fontSize})`,"Unter 12 px ist Text f\xFCr viele nicht lesbar.")}),r["text-low-contrast"]){let n=e.ownerDocument,l=Z(n,String(q(t,"a11y_content_background")||"#ffffff"))||[255,255,255],d=Z(n,String(q(t,"a11y_content_color")||"#222222"))||[34,34,34],m=new Set;u('[style*="color"], [style*="background"]').forEach(g=>{if(!Array.from(g.childNodes).some(j=>j.nodeType===3&&h(j.nodeValue)!=="")&&(!h(g.textContent)||g.querySelector('[style*="color"], [style*="background"]')))return;let p=ae(g,e,"color"),k=ae(g,e,"backgroundColor");if(!p&&!k)return;let L=p?Z(n,p):d,a=k?Z(n,k):l;if(!L||!a)return;let f=n.defaultView,x=f?f.getComputedStyle(g):null,v=x?parseFloat(x.fontSize):16,C=x?Number(x.fontWeight)>=700:!1,z=v>=24||C&&v>=18.66?3:4.5,E=Be(L,a);if(E>=z)return;let M=L.join()+"/"+a.join()+"/"+h(g.textContent);m.has(M)||(m.add(M),o("text-low-contrast",g,`Zu wenig Kontrast (${E.toFixed(1).replace(".",",")} : 1)`,`N\xF6tig sind ${String(z).replace(".",",")} : 1. `+(p&&k?"W\xE4hle eine dunklere Schrift oder einen helleren Hintergrund.":p?"Gerechnet wurde mit dem \xFCblichen hellen Seitenhintergrund.":"Gerechnet wurde mit der \xFCblichen dunklen Schrift.")))})}u("ul, ol").forEach(n=>{var d;if((d=n.parentElement)!=null&&d.closest("ul, ol")||n.classList.contains("for-checklist")||n.closest(".for-footnotes"))return;let l=Array.from(n.children).filter(m=>m.tagName==="LI");l.length===1&&!l[0].querySelector("ul, ol")&&o("list-single-item",n,"Liste mit nur einem Eintrag","Eine Liste lohnt sich ab zwei Eintr\xE4gen. Erg\xE4nze weitere oder mache einen Absatz daraus.")}),u("table").forEach(n=>{let l=h(n.getAttribute("role")).toLowerCase();if(l==="presentation"||l==="none")return;let d=a=>Array.from(n.querySelectorAll(a)).filter(f=>f.closest("table")===n),m=d("th"),g=d("tr");m.length||o("table-no-th",n,"Tabelle ohne Kopfzellen","Ohne Kopfzellen wei\xDF man beim Vorlesen nicht, zu welcher Spalte ein Wert geh\xF6rt."),m.forEach((a,f)=>{f>0&&!W(a)&&o("table-th-empty",a,"Leere Kopfzelle","Die Spalte oder Zeile hat keine Bezeichnung. Erg\xE4nze einen Text.")}),!d("caption").some(a=>h(a.textContent))&&!h(n.getAttribute("aria-label"))&&!n.hasAttribute("aria-labelledby")&&o("table-no-caption",n,"Tabelle ohne Beschriftung","Eine Beschriftung sagt, worum es geht, bevor die Werte vorgelesen werden.");let p=g.length>0&&Array.from(g[0].children).length>1&&Array.from(g[0].children).every(a=>a.tagName==="TH"||!h(a.textContent)),k=g.slice(1).some(a=>{var f;return((f=a.children[0])==null?void 0:f.tagName)==="TH"}),L=m.filter(a=>!a.getAttribute("scope")&&h(a.textContent));p&&k&&L.length&&o("table-th-no-scope",n,`${L.length} Kopfzellen ohne scope`,"Bei Kopfzeile und Kopfspalte braucht jede Kopfzelle die Angabe, ob sie f\xFCr die Spalte oder die Zeile gilt.")}),Array.from(e.querySelectorAll("iframe")).forEach(n=>{let l=n.closest(".mce-preview-object");if(n.closest('figure.for-oembed, figure.for-video, [data-for-oembed-url], [data-mce-bogus="all"]'))return;let d=h(n.getAttribute("role")).toLowerCase();if(d==="presentation"||d==="none"||n.getAttribute("aria-hidden")==="true")return;h(n.getAttribute("title"))||h(n.getAttribute("aria-label"))||h(l==null?void 0:l.getAttribute("data-mce-p-title"))||h(l==null?void 0:l.getAttribute("data-mce-p-aria-label"))||o("iframe-no-title",l||n,"Eingebetteter Inhalt ohne Titel","Screenreader nennen den Titel, bevor man hineinspringt. Beschreibe kurz, was eingebettet ist.")}),Array.from(e.querySelectorAll("figure[data-for-video-src]")).forEach(n=>{h(n.getAttribute("data-for-video-track-src"))||o("media-no-captions",n,"Video ohne Untertitel","Gesprochenes braucht Untertitel. Hinterlege eine Untertitel-Datei (VTT) im Video-Dialog. Ohne Sprache kannst du den Hinweis ignorieren.")}),Array.from(e.querySelectorAll("video, audio")).forEach(n=>{if(n.closest("figure.for-video, figure.for-oembed, [data-for-video-src]"))return;let l=n.closest(".mce-preview-object"),d=g=>n.hasAttribute(g)||!!(l!=null&&l.hasAttribute("data-mce-p-"+g)),m=l||n;n.tagName==="VIDEO"&&!n.querySelector('track[kind="captions"], track[kind="subtitles"], track:not([kind])')&&!/<track|%3Ctrack/i.test((l==null?void 0:l.getAttribute("data-mce-html"))||"")&&!(d("muted")&&d("loop"))&&o("media-no-captions",m,"Video ohne Untertitel","Gesprochenes braucht Untertitel. Ohne Sprache kannst du den Hinweis ignorieren."),d("autoplay")&&!d("muted")&&o("media-autoplay",m,"Startet von selbst mit Ton","Ton, der von selbst startet, \xFCberdeckt den Screenreader. Entferne den automatischen Start."),d("controls")||o("media-no-controls",m,"Keine Bedienelemente","Ohne Bedienelemente l\xE4sst sich die Wiedergabe nicht anhalten.")}),u("abbr").forEach(n=>{!h(n.getAttribute("title"))&&h(n.textContent)&&o("abbr-no-title",n,`Abk\xFCrzung ohne Erkl\xE4rung: \u201E${T(n.textContent||"",20)}\u201C`,"Trage die ausgeschriebene Form ein.")});let I=new Set;return Array.from(e.querySelectorAll("[id]")).forEach(n=>{!n.id||/^(mce_|mcesel)/.test(n.id)||n.closest('[data-mce-bogus="all"]')||(I.has(n.id)&&o("duplicate-id",n,`Doppelte ID \u201E${T(n.id,30)}\u201C`,"Sprungmarken landen nur beim ersten Vorkommen. Vergib eine andere ID."),I.add(n.id))}),c.sort((n,l)=>{let d=R[n.severity]-R[l.severity];if(d!==0)return d;let m=n.element.compareDocumentPosition(l.element);return m&Node.DOCUMENT_POSITION_FOLLOWING?-1:m&Node.DOCUMENT_POSITION_PRECEDING?1:0}),c}function $(e,t,r){e.undoManager.transact(r),e.nodeChanged(),e.setDirty(!0),t()}function _(e,t){return{label:e,run:(r,i,s)=>$(i,s,()=>t(r,i))}}function F(e){for(;e.firstChild;)e.parentNode.insertBefore(e.firstChild,e);e.remove()}function O(e,t,r){return e.dom.rename(t,r)}function Ne(e){var s;let t=(((s=B(e))==null?void 0:s.marker)||"").length,r=!0,i=c=>{Array.from(c.childNodes).forEach(o=>{if(!r)return;if(o.nodeType!==3){i(o);return}let u=o.nodeValue||"";u=u.replace(/^[\s ]+/,"");let y=Math.min(t,u.length);u=u.slice(y),t-=y,t===0&&(u=u.replace(/^[\s ]+/,"")),o.nodeValue=u,t===0&&u!==""&&(r=!1)})};i(e)}function te(e,t,r,i,s,c=!1){e.windowManager.open({title:t,body:{type:"panel",items:[{type:c?"textarea":"input",name:"value",label:r}]},initialData:{value:i},buttons:[{type:"cancel",text:"Abbrechen"},{type:"submit",text:"\xDCbernehmen",primary:!0}],onSubmit:o=>{let u=String(o.getData().value||"").trim();o.close(),u&&s(u)}})}var N={label:"Alt-Text bearbeiten",run:(e,t,r)=>{t.windowManager.open({title:"Alt-Text",body:{type:"panel",items:[{type:"textarea",name:"alt",label:"Was ist auf dem Bild zu sehen?"},{type:"checkbox",name:"deco",label:"Rein schm\xFCckendes Bild (wird nicht vorgelesen)"}]},initialData:{alt:e.getAttribute("alt")||"",deco:!1},buttons:[{type:"cancel",text:"Abbrechen"},{type:"submit",text:"\xDCbernehmen",primary:!0}],onSubmit:i=>{let s=i.getData(),c=String(s.alt||"").replace(/\s+/g," ").trim();i.close(),!(!c&&!s.deco)&&$(t,r,()=>{e.setAttribute("alt",s.deco?"":c),s.deco?e.setAttribute("role","presentation"):/^(presentation|none)$/.test(e.getAttribute("role")||"")&&e.removeAttribute("role")})}})}},V={label:"Link bearbeiten",run:(e,t,r)=>{t.selection.select(e),t.focus(),t.once("CloseWindow",()=>setTimeout(r,0)),t.execCommand("mceLink")}},le=_("Als dekorativ setzen",e=>{e.setAttribute("alt","")}),$e={"img-alt-in-text-link":le,"img-empty-alt-nondeco":N,"img-alt-too-long":N,"img-alt-filename":N,"img-alt-meaningless":N,"img-alt-equals-caption":N,"img-alt-redundant":_("Anfang entfernen",e=>{let t=(e.getAttribute("alt")||"").replace(/^\s*(bild|foto|grafik|abbildung|image|picture|photo)\s+(von|vom|mit|eines?|einer|der|des|the|of)\s+/i,"");t&&e.setAttribute("alt",t.charAt(0).toUpperCase()+t.slice(1))}),"link-no-accname":V,"link-generic-text":V,"link-raw-url":V,"link-no-target":V,"link-anchor-missing":V,"link-new-window":_("Im selben Fenster \xF6ffnen",e=>{e.removeAttribute("target");let t=(e.getAttribute("rel")||"").split(/\s+/).filter(r=>r&&r!=="noopener"&&r!=="noreferrer").join(" ");t?e.setAttribute("rel",t):e.removeAttribute("rel")}),"link-file-no-format":_("Format erg\xE4nzen",(e,t)=>{let r=(e.getAttribute("data-mce-href")||e.getAttribute("href")||"").toLowerCase().match(/\.([a-z0-9]{2,4})(?:$|[?#])/);r&&e.appendChild(t.getDoc().createTextNode(` (${r[1].toUpperCase()})`))}),"heading-empty":_("\xDCberschrift entfernen",(e,t)=>{t.dom.remove(e)}),"heading-skip":{label:"Ebene anpassen",run:(e,t,r)=>$(t,r,()=>{let i=Array.from(t.getBody().querySelectorAll("h1,h2,h3,h4,h5,h6")),s=i.slice(0,i.indexOf(e)).filter(c=>(c.textContent||"").trim()&&!c.closest("nav.for-toc")).pop();s&&O(t,e,"h"+Math.min(6,Number(s.tagName[1])+1))})},"heading-h1":_("In h2 \xE4ndern",(e,t)=>{O(t,e,"h2")}),"heading-too-long":_("In Absatz umwandeln",(e,t)=>{O(t,e,"p")}),"text-bold-as-heading":_("In \xDCberschrift umwandeln",(e,t)=>{let i=Array.from(t.getBody().querySelectorAll("h1,h2,h3,h4,h5,h6")).filter(s=>!!(s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)).pop();Array.from(e.querySelectorAll("strong, b")).forEach(F),O(t,e,"h"+(i?Math.min(6,Number(i.tagName[1])+1):2))}),"text-bold-too-long":_("Fettung entfernen",e=>{Array.from(e.querySelectorAll("strong, b")).forEach(F)}),"text-low-contrast":_("Farben entfernen",(e,t)=>{let r=t.getBody();for(let i=e;i&&i!==r;i=i.parentElement)(i.style.color||i.style.backgroundColor||i.style.background)&&t.dom.setStyles(i,{color:null,"background-color":null,background:null});e.tagName==="SPAN"&&!e.getAttribute("style")&&!e.className&&!e.id&&F(e)}),"text-justify":_("Linksb\xFCndig setzen",(e,t)=>{t.dom.setStyle(e,"text-align",null),e.removeAttribute("align")}),"text-underline":_("Unterstreichung entfernen",(e,t)=>{if(e.tagName==="U"){F(e);return}t.dom.setStyles(e,{"text-decoration":null,"text-decoration-line":null}),e.tagName==="SPAN"&&!e.getAttribute("style")&&!e.className&&!e.id&&F(e)}),"text-small":_("Schriftgr\xF6\xDFe entfernen",(e,t)=>{t.dom.setStyle(e,"font-size",null)}),"text-too-many-spaces":_("Leerzeichen bereinigen",e=>{let t=!1,r=i=>{if(i.nodeType===3){let s=(i.nodeValue||"").replace(/[  ]{2,}/g," ");t&&(s=s.replace(/^[  ]+/,"")),i.nodeValue=s,s&&(t=/[  ]$/.test(s))}else i.nodeName==="BR"?t=!1:i.childNodes.forEach(r)};r(e)}),"text-br-paragraph":_("In Abs\xE4tze aufteilen",(e,t)=>{let r=Array.from(e.childNodes),i=[[]];for(let c=0;c<r.length;c++){let o=c,u=0;for(;o<r.length&&(r[o].nodeName==="BR"||r[o].nodeType===3&&!(r[o].nodeValue||"").trim()&&u>0);)r[o].nodeName==="BR"&&u++,o++;u>=2?(i.push([]),c=o-1):i[i.length-1].push(r[c])}let s=i.filter(c=>c.some(o=>(o.textContent||"").trim()||o.nodeType===1&&o.nodeName!=="BR"));s.length<2||(s.forEach((c,o)=>{let u=e.cloneNode(!1);o&&u.removeAttribute("id"),c.forEach(y=>u.appendChild(y)),e.parentNode.insertBefore(u,e)}),t.dom.remove(e))}),"blank-paragraphs":_("Leere Abs\xE4tze entfernen",(e,t)=>{let r=e;for(;D(r);){let i=r.nextElementSibling;t.getBody().children.length>1&&t.dom.remove(r),r=i}}),"list-fake":_("In Liste umwandeln",(e,t)=>{let r=ee(e);if(!r.length)return;let i=B(r[0]),s=t.dom.create(i.type);i.style==="letter"&&(s.style.listStyleType="lower-alpha"),i.type==="ol"&&i.order>1&&s.setAttribute("start",String(i.order)),r[0].parentNode.insertBefore(s,r[0]),r.forEach(c=>{Ne(c);let o=t.dom.create("li");for(;c.firstChild;)o.appendChild(c.firstChild);s.appendChild(o),t.dom.remove(c)})}),"list-single-item":_("In Absatz umwandeln",(e,t)=>{let r=e.querySelector("li");if(r){if(r.querySelector("p, div, table, blockquote, figure"))for(;r.firstChild;)e.parentNode.insertBefore(r.firstChild,e);else{let i=t.dom.create("p");for(;r.firstChild;)i.appendChild(r.firstChild);e.parentNode.insertBefore(i,e)}t.dom.remove(e)}}),"table-no-th":_("Erste Zeile als Kopfzeile",(e,t)=>{let r=e.querySelector("tr");if(r&&(Array.from(r.children).forEach(i=>{O(t,i,"th").setAttribute("scope","col")}),!e.querySelector("thead"))){let i=r.parentElement,s=t.dom.create("thead");i.parentNode.insertBefore(s,i.tagName==="TABLE"?r:i),s.appendChild(r),i.tagName==="TBODY"&&!i.children.length&&i.remove()}}),"table-no-caption":{label:"Beschriftung erg\xE4nzen",run:(e,t,r)=>{var i,s;return te(t,"Tabelle","Worum geht es in der Tabelle?",((s=(i=e.querySelector("caption"))==null?void 0:i.textContent)==null?void 0:s.trim())||"",c=>$(t,r,()=>{let o=e.querySelector("caption");o||(o=t.dom.create("caption"),e.insertBefore(o,e.firstChild)),o.textContent=c}))}},"table-th-no-scope":_("scope setzen",e=>{Array.from(e.querySelectorAll("tr")).filter(r=>r.closest("table")===e).forEach((r,i)=>Array.from(r.children).forEach(s=>{s.tagName==="TH"&&!s.getAttribute("scope")&&(s.textContent||"").trim()&&s.setAttribute("scope",i===0?"col":"row")}))}),"iframe-no-title":{label:"Titel erg\xE4nzen",run:(e,t,r)=>te(t,"Eingebetteter Inhalt","Titel","",i=>$(t,r,()=>{var s;if(e.tagName==="IFRAME"){e.setAttribute("title",i);return}e.setAttribute("data-mce-p-title",i),(s=e.querySelector("iframe"))==null||s.setAttribute("title",i)}))},"abbr-no-title":{label:"Erkl\xE4rung erg\xE4nzen",run:(e,t,r)=>te(t,"Abk\xFCrzung",`Wof\xFCr steht \u201E${(e.textContent||"").trim()}\u201C?`,"",i=>$(t,r,()=>{e.setAttribute("title",i)}))},"duplicate-id":_("ID entfernen",e=>{e.removeAttribute("id")})};function Y(e){return e.id==="img-missing-alt"?e.severity==="warn"?le:N:$e[e.id]||null}var se={error:"Fehler",warn:"Warnung",info:"Hinweis"},ce={error:"\u26D4",warn:"\u26A0\uFE0F",info:"\u2139\uFE0F"};function S(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var He=`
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
`,Ie=`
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
`,de=new WeakSet,U=new Map;function qe(e){var t;return String((e==null?void 0:e.id)||((t=e==null?void 0:e.targetElm)==null?void 0:t.id)||"default")}function De(e){if(!de.has(e))try{e.dom.addStyle(Ie),de.add(e)}catch(t){}}function G(e,t){De(e),X(e);let r=new Map;t.forEach(i=>{if(!i.element||!i.element.isConnected)return;let s=r.get(i.element);(!s||R[i.severity]<R[s])&&r.set(i.element,i.severity)}),r.forEach((i,s)=>{s.setAttribute("data-mce-a11y-mark",i)})}function X(e){try{let t=e.getBody();if(!t)return;t.querySelectorAll("[data-mce-a11y-mark], [data-mce-a11y-active]").forEach(i=>{i.removeAttribute("data-mce-a11y-mark"),i.removeAttribute("data-mce-a11y-active")})}catch(t){}}function ne(e){let t=e.ownerDocument;t&&t.querySelectorAll("[data-mce-a11y-active]").forEach(r=>r.removeAttribute("data-mce-a11y-active")),e.setAttribute("data-mce-a11y-active","1"),setTimeout(()=>{e.getAttribute("data-mce-a11y-active")==="1"&&e.removeAttribute("data-mce-a11y-active")},2e3)}function fe(e,t){try{t.scrollIntoView({behavior:"smooth",block:"center"})}catch(r){}try{e.selection.select(t),e.nodeChanged(),e.focus()}catch(r){}ne(t)}var ue=!1;function Re(){if(ue)return;let e=document.createElement("style");e.id="for-a11y-panel-style",e.textContent=He,document.head.appendChild(e),ue=!0}function Fe(e,t){let r=qe(e),i=U.get(r);if(i){try{i.remove()}catch(a){}U.delete(r)}Re();let s=new Map,c=()=>K(e.getBody(),e).filter(a=>{var f;return!((f=s.get(a.element))!=null&&f.has(a.id))}),o=a=>{let f=s.get(a.element)||new Set;f.add(a.id),s.set(a.element,f),H("A11ycheckIgnore",{issue:a})},u=(a,f)=>{let x=Y(a);!x||!a.element.isConnected||x.run(a.element,e,()=>{b.isConnected&&(y=c(),w=Math.max(0,Math.min(f,y.length-1)),G(e,y),g(),p())})},y=t.slice(),w=0,A="sequential",H=(a,f)=>{try{e.dispatch(a,f||{})}catch(x){}},b=document.createElement("div");b.className="for-a11y-panel",b.setAttribute("role","dialog"),b.setAttribute("aria-label","Barrierefreiheits-Check"),b.style.right="24px",b.style.bottom="24px";let I=()=>{if(!b.isConnected)return;let a=b.getBoundingClientRect();a.right>window.innerWidth&&(b.style.left=Math.max(4,window.innerWidth-b.offsetWidth-4)+"px"),a.bottom>window.innerHeight&&(b.style.top=Math.max(4,window.innerHeight-b.offsetHeight-4)+"px")},n=()=>{window.removeEventListener("resize",I);try{b.remove()}catch(a){}U.get(r)===b&&U.delete(r),X(e),H("A11ycheckStop")},l=()=>{if(y.length===0)return'<div class="for-a11y-dlg for-a11y-dlg--ok"><div class="for-a11y-dlg__icon">\u2713</div><h3>Keine Auff\xE4lligkeiten</h3><p>Die aktiven Regeln finden nichts. Ob alt-Texte zutreffen und Texte verst\xE4ndlich sind, kann nur ein Mensch beurteilen.</p></div>';let a=`<div class="for-a11y-list">
            <table class="for-a11y-list__table">
                <thead>
                    <tr>
                        <th class="for-a11y-list__th for-a11y-list__th--severity">Schwere</th>
                        <th class="for-a11y-list__th for-a11y-list__th--title">Problem</th>
                        <th class="for-a11y-list__th for-a11y-list__th--actions">Aktionen</th>
                    </tr>
                </thead>
                <tbody>`;return y.forEach((f,x)=>{let v=Y(f);a+=`<tr class="for-a11y-list__row" data-finding-idx="${x}">
                <td class="for-a11y-list__cell for-a11y-list__cell--severity">
                    <span class="for-a11y-dlg__badge for-a11y-dlg__badge--${f.severity}" style="white-space: nowrap;">
                        ${ce[f.severity]} ${S(se[f.severity])}
                    </span>
                </td>
                <td class="for-a11y-list__cell for-a11y-list__cell--title">
                    <button type="button" class="for-a11y-list__link" data-act="focus-finding" data-idx="${x}" title="${S(f.title)}">
                        <strong>${S(f.title)}</strong>
                    </button>
                    <br><small class="for-a11y-list__rule">${S(f.id)}</small>
                </td>
                <td class="for-a11y-list__cell for-a11y-list__cell--actions">
                    <div class="for-a11y-list__actions">
                        ${v?`<button type="button" class="for-a11y-btn for-a11y-btn--sm for-a11y-btn--list" data-act="quickfix" data-idx="${x}" title="${S(v.label)}" aria-label="${S(v.label)}">\u26A1</button>`:""}
                        <button type="button" class="for-a11y-btn for-a11y-btn--sm" data-act="ignore-list" data-idx="${x}" title="Ignorieren" aria-label="Ignorieren">\u2715</button>
                        <button type="button" class="for-a11y-btn for-a11y-btn--sm" data-act="edit-list" data-idx="${x}" title="Element bearbeiten" aria-label="Element bearbeiten">\u270E</button>
                    </div>
                </td>
            </tr>`}),a+=`</tbody>
            </table>
        </div>`,a},d=()=>["error","warn","info"].map(a=>{let f=y.filter(v=>v.severity===a).length;return f?`${f} ${{error:["Fehler","Fehler"],warn:["Warnung","Warnungen"],info:["Hinweis","Hinweise"]}[a][f===1?0:1]}`:""}).filter(Boolean).join(", "),m=()=>{if(y.length===0)return'<div class="for-a11y-dlg for-a11y-dlg--ok"><div class="for-a11y-dlg__icon">\u2713</div><h3>Keine Auff\xE4lligkeiten</h3><p>Die aktiven Regeln finden nichts. Ob alt-Texte zutreffen und Texte verst\xE4ndlich sind, kann nur ein Mensch beurteilen.</p></div>';let a=y[w],f=Y(a);return`<div class="for-a11y-dlg"><div class="for-a11y-dlg__progress">Befund ${w+1} von ${y.length} \xB7 ${S(d())}</div><div class="for-a11y-dlg__head"><span class="for-a11y-dlg__badge for-a11y-dlg__badge--${a.severity}">${ce[a.severity]} ${S(se[a.severity])}</span><h3 class="for-a11y-dlg__title">${S(a.title)}</h3><span class="for-a11y-dlg__rule">${S(a.id)}</span></div><p class="for-a11y-dlg__msg">${S(a.message)}</p><div class="for-a11y-dlg__preview-label">Betroffenes Element</div><pre class="for-a11y-dlg__preview for-a11y-dlg__preview--${a.severity}">${S(a.preview)}</pre>`+(f?`<button type="button" class="for-a11y-btn for-a11y-dlg__quickfix" data-act="quickfix">${S(f.label)}</button>`:"")+"</div>"},g=()=>{let a=y.length>0,f=b.contains(document.activeElement)?document.activeElement.getAttribute("data-act"):null,x=A==="list"?l():m();if(b.innerHTML=`<div class="for-a11y-panel__drag" data-role="drag"><span class="for-a11y-panel__drag-grip" aria-hidden="true">\u283F</span><span class="for-a11y-panel__drag-title">Barrierefreiheits-Check</span><button type="button" class="for-a11y-panel__view-toggle" data-act="toggle-view" aria-label="Ansicht umschalten" title="${A==="sequential"?"Zur Liste wechseln":"Zur Sequenzansicht wechseln"}">${A==="sequential"?"\u2630":"\u2295"}</button><button type="button" class="for-a11y-panel__close" data-act="close" aria-label="Schlie\xDFen" title="Schlie\xDFen">\u2715</button></div><div class="for-a11y-panel__body" aria-live="polite">${x}</div><div class="for-a11y-panel__foot">`+(a&&A==="sequential"?`<button type="button" class="for-a11y-btn for-a11y-btn--nav" data-act="prev" ${w<=0?"disabled":""} title="Vorheriger Befund">\u25C0</button><button type="button" class="for-a11y-btn for-a11y-btn--nav" data-act="next" ${w>=y.length-1?"disabled":""} title="N\xE4chster Befund">\u25B6</button><button type="button" class="for-a11y-btn" data-act="ignore">Ignorieren</button><button type="button" class="for-a11y-btn for-a11y-btn--primary" data-act="edit">Element bearbeiten</button>`:"")+'<span class="for-a11y-spacer"></span><button type="button" class="for-a11y-btn" data-act="recheck">Neu pr\xFCfen</button></div>',f){let v=b.querySelector(`[data-act="${f}"]:not(:disabled)`)||b.querySelector('[data-act="close"]');v&&v.focus({preventScroll:!0})}},p=()=>{let a=y[w];if(a&&a.element&&a.element.isConnected){try{a.element.scrollIntoView({behavior:"smooth",block:"center"})}catch(f){}ne(a.element)}};b.addEventListener("click",a=>{let f=a.target.closest("[data-act]");if(!f)return;let x=f.getAttribute("data-act");if(A==="list"){let C=f.getAttribute("data-idx"),z=C?parseInt(C,10):-1;if(z>=0&&z<y.length){let E=y[z];switch(x){case"focus-finding":if(E&&E.element&&E.element.isConnected){try{E.element.scrollIntoView({behavior:"smooth",block:"center"})}catch(M){}ne(E.element)}return;case"quickfix":u(E,z);return;case"ignore-list":o(E),y.splice(z,1),G(e,y),g();return;case"edit-list":if(E&&E.element&&E.element.isConnected){fe(e,E.element),n();return}return;case"toggle-view":A=A==="sequential"?"list":"sequential",g();return}}}let v=y[w];switch(x){case"close":n();return;case"toggle-view":A=A==="sequential"?"list":"sequential";break;case"prev":w>0&&w--;break;case"next":w<y.length-1&&w++;break;case"ignore":v&&(o(v),y.splice(w,1),w>=y.length&&(w=Math.max(0,y.length-1)),G(e,y));break;case"edit":if(v&&v.element&&v.element.isConnected){fe(e,v.element),n();return}break;case"recheck":s.clear(),y=c(),w=0,G(e,y);break;case"quickfix":v&&u(v,w);return}g(),p()});let k=a=>{if(!a.target.closest('[data-role="drag"]')||a.target.closest('[data-act="close"]'))return;a.preventDefault();let x=b.getBoundingClientRect(),v=a.clientX-x.left,C=a.clientY-x.top;b.style.right="auto",b.style.bottom="auto",b.style.left=x.left+"px",b.style.top=x.top+"px";let z=M=>{let j=window.innerWidth-b.offsetWidth-4,me=window.innerHeight-b.offsetHeight-4,be=Math.max(4,Math.min(j,M.clientX-v)),pe=Math.max(4,Math.min(me,M.clientY-C));b.style.left=be+"px",b.style.top=pe+"px"},E=()=>{document.removeEventListener("mousemove",z),document.removeEventListener("mouseup",E)};document.addEventListener("mousemove",z),document.addEventListener("mouseup",E)};b.addEventListener("mousedown",k),b.addEventListener("keydown",a=>{a.key==="Escape"&&(a.preventDefault(),a.stopPropagation(),n(),e.focus())}),window.addEventListener("resize",I),e.once("remove",n),g(),document.body.appendChild(b),U.set(r,b),G(e,y),H("A11ycheckStart",{total:y.length});let L=b.querySelector('[data-act="next"]:not(:disabled), [data-act="quickfix"], [data-act="recheck"]');L&&L.focus({preventScroll:!0}),setTimeout(p,80)}function ge(e){let t=e.getBody();if(!t)return;let r=K(t,e);Fe(e,r)}var Oe=()=>{tinymce.PluginManager.add("for_a11y",e=>(e.options.register("a11y_content_background",{processor:"string",default:"#ffffff"}),e.options.register("a11y_content_color",{processor:"string",default:"#222222"}),e.on("PreInit",()=>{e.serializer.addTempAttr("data-mce-a11y-mark"),e.serializer.addTempAttr("data-mce-a11y-active")}),e.addCommand("forA11yCheck",()=>ge(e)),e.on("SetContent Undo Redo",()=>{X(e)}),e.on("remove",()=>{X(e)}),e.ui.registry.addIcon("for-a11y-icon",'<svg width="24" height="24" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21Zm0 3.75a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM17.3 9.6a.75.75 0 0 0-.94-.5l-3.2.97c-.75.23-1.57.23-2.32 0l-3.2-.97a.75.75 0 0 0-.44 1.43l3.3 1v2.2l-1.75 4.5a.8.8 0 0 0 1.5.57L12 14.9l1.75 3.9a.8.8 0 0 0 1.5-.57l-1.75-4.5v-2.2l3.3-1c.4-.12.62-.54.5-.93Z"/></svg>'),e.ui.registry.addButton("for_a11y",{icon:"for-a11y-icon",tooltip:"Barrierefreiheit pr\xFCfen",onAction:()=>e.execCommand("forA11yCheck")}),e.ui.registry.addMenuItem("for_a11y",{icon:"for-a11y-icon",text:"Barrierefreiheit pr\xFCfen\u2026",onAction:()=>e.execCommand("forA11yCheck")}),{getMetadata:()=>({name:"FriendsOfREDAXO Accessibility Check",url:"https://github.com/FriendsOfREDAXO/tinymce"}),toggleaudit:()=>{ge(e)},getRules:()=>P.slice(),getReport:()=>{let t=e.getBody();return t?K(t,e):[]}}))},he=Oe;he();})();

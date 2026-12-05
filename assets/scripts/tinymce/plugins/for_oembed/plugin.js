"use strict";(()=>{var $=e=>/^de/i.test(String(e.options.get("language")||document.documentElement.lang||"de")),c=(e,o,i)=>$(e)?o:i,H=["for-oembed","for-oembed--youtube","for-oembed--vimeo"],B=e=>[{label:c(e,"16:9 (Querformat)","16:9 (landscape)"),value:""},{label:"4:3",value:"for-oembed--ratio-4-3"},{label:c(e,"1:1 (Quadrat)","1:1 (square)"),value:"for-oembed--ratio-1-1"},{label:c(e,"9:16 (Hochkant)","9:16 (portrait)"),value:"for-oembed--ratio-9-16"},{label:"21:9 (Cinemascope)",value:"for-oembed--ratio-21-9"}],P={"16:9":"","4:3":"for-oembed--ratio-4-3","1:1":"for-oembed--ratio-1-1","9:16":"for-oembed--ratio-9-16","21:9":"for-oembed--ratio-21-9"},O=e=>[{label:"Original",value:""},{label:c(e,"Klein","Small"),value:"for-oembed--w-sm"},{label:c(e,"Mittel","Medium"),value:"for-oembed--w-md"},{label:c(e,"Gro\xDF","Large"),value:"for-oembed--w-lg"},{label:c(e,"Volle Breite","Full width"),value:"for-oembed--w-full"}],D=e=>[{label:c(e,"Keine","None"),value:""},{label:c(e,"Links (Umlauf)","Left (wrap text)"),value:"for-oembed--align-left"},{label:c(e,"Zentriert","Centered"),value:"for-oembed--align-center"},{label:c(e,"Rechts (Umlauf)","Right (wrap text)"),value:"for-oembed--align-right"}];function C(e,o,i){try{let s=e.getParam(o);if(Array.isArray(s)&&s.length)return s.map(n=>{var a,u,t,r,d,l;return{label:String((r=(t=(u=(a=n.label)!=null?a:n.title)!=null?u:n.value)!=null?t:n.class)!=null?r:""),value:String((l=(d=n.value)!=null?d:n.class)!=null?l:"").trim()}}).filter(n=>n.label)}catch(s){}return i}function p(e){let o=(e||"").trim();if(!o)return null;let i=[{re:/(?:youtube\.com\/watch\?(?:[^#]*&)*v=([a-zA-Z0-9_-]{6,}))/},{re:/(?:youtu\.be\/([a-zA-Z0-9_-]{6,}))/},{re:/(?:youtube\.com\/shorts\/([a-zA-Z0-9_-]{6,}))/,shorts:!0},{re:/(?:youtube\.com\/embed\/([a-zA-Z0-9_-]{6,}))/},{re:/(?:youtube-nocookie\.com\/embed\/([a-zA-Z0-9_-]{6,}))/}];for(let n of i){let a=o.match(n.re);if(a)return{provider:"youtube",id:a[1],embedSrc:`https://www.youtube.com/embed/${a[1]}?mute=1&rel=0`,canonicalUrl:n.shorts?`https://www.youtube.com/shorts/${a[1]}`:`https://www.youtube.com/watch?v=${a[1]}`,allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",poster:`https://img.youtube.com/vi/${a[1]}/hqdefault.jpg`,suggestedRatio:n.shorts?"9:16":"16:9"}}let s=[/(?:vimeo\.com\/(?:video\/)?(\d{5,}))/,/(?:player\.vimeo\.com\/video\/(\d{5,}))/];for(let n of s){let a=o.match(n);if(a)return{provider:"vimeo",id:a[1],embedSrc:`https://player.vimeo.com/video/${a[1]}?muted=1`,canonicalUrl:`https://vimeo.com/${a[1]}`,allow:"autoplay; fullscreen; picture-in-picture; clipboard-write"}}return null}function x(e){return e?(e.getAttribute("class")||"").split(/\s+/).filter(Boolean).filter(i=>i!=="media"&&!H.includes(i)):[]}function _(e,o,i=[]){let s=`for-oembed--${o.provider}`,n=o.provider==="youtube"?"YouTube":"Vimeo",a=["media","for-oembed",s,...i].filter(Boolean).join(" "),u=o.poster?`<img class="for-oembed__poster" src="${f(o.poster)}" alt="" loading="lazy" referrerpolicy="no-referrer" draggable="false">`:"",t=o.poster?` data-for-oembed-poster="${f(o.poster)}"`:"";return`<figure class="${f(a)}" contenteditable="false" data-for-oembed-url="${f(o.canonicalUrl)}" data-for-oembed-provider="${f(o.provider)}" data-for-oembed-id="${f(o.id)}"${t}><div class="for-oembed__toolbar" data-for-oembed-toolbar><span class="for-oembed__badge for-oembed__badge--${f(o.provider)}">${n}</span><span class="for-oembed__url" title="${f(o.canonicalUrl)}">${f(o.canonicalUrl)}</span><button type="button" class="for-oembed__btn for-oembed__btn--stop" data-for-oembed-stop title="${f(c(e,"Stoppen","Stop"))}" aria-label="${f(c(e,"Stoppen","Stop"))}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="1.5" ry="1.5" fill="currentColor"/></svg></button><button type="button" class="for-oembed__btn for-oembed__btn--handle" data-for-oembed-select title="${f(c(e,"Video ausw\xE4hlen","Select video"))}" aria-label="${f(c(e,"Video ausw\xE4hlen","Select video"))}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 4h12v2H2zM2 10h12v2H2z" fill="currentColor"/></svg></button></div><div class="for-oembed__ratio">`+u+'<div class="for-oembed__play" aria-hidden="true"><svg viewBox="0 0 68 48" width="68" height="48" focusable="false"><path d="M66.5 7.7c-.8-2.9-3.1-5.2-6-6C55.3.2 34 .2 34 .2S12.7.2 7.5 1.7C4.6 2.5 2.3 4.8 1.5 7.7 0 13 0 24 0 24s0 11 1.5 16.3c.8 2.9 3.1 5.2 6 6C12.7 47.8 34 47.8 34 47.8s21.3 0 26.5-1.5c2.9-.8 5.2-3.1 6-6C68 35 68 24 68 24s0-11-1.5-16.3z" fill="#212121" fill-opacity=".85"/><path d="M45 24 27 14v20z" fill="#fff"/></svg></div></div></figure>'}function k(e,o=[]){let i=["media",...o].filter(Boolean).join(" ");return`<figure class="${f(i)}"><oembed url="${f(e)}"></oembed></figure>`}function f(e){return String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function S(e,o){Array.from(o.querySelectorAll("figure.media")).forEach(n=>{let a=n.querySelector("oembed[url]");if(!a)return;let u=a.getAttribute("url")||"",t=p(u);if(!t)return;let r=x(n),d=document.createElement("div");d.innerHTML=_(e,t,r);let l=d.firstElementChild;l&&n.parentNode&&n.parentNode.replaceChild(l,n)}),Array.from(o.querySelectorAll("oembed[url]")).forEach(n=>{var d;if((d=n.parentElement)!=null&&d.classList.contains("for-oembed"))return;let a=n.getAttribute("url")||"",u=p(a);if(!u)return;let t=document.createElement("div");t.innerHTML=_(e,u);let r=t.firstElementChild;r&&n.parentNode&&n.parentNode.replaceChild(r,n)})}function U(e){if(!e||e.indexOf("for-oembed")===-1)return e;let o=document.createElement("div");return o.innerHTML=e,o.querySelectorAll("figure.for-oembed").forEach(i=>{let s=i.getAttribute("data-for-oembed-url")||"";if(!s)return;let n=x(i),a=document.createElement("div");a.innerHTML=k(s,n);let u=a.firstElementChild;u&&i.parentNode&&i.parentNode.replaceChild(u,i)}),o.innerHTML}var I=`
figure.for-oembed {
    position: relative;
    display: block;
    width: 100%;
    max-width: 720px;
    margin: 1em 0 2em;
    padding: 0;
    border: 2px solid transparent;
    border-radius: 6px;
    background: #000;
    transition: border-color .15s ease;
    box-sizing: border-box;
}
figure.for-oembed:hover,
figure.for-oembed[data-mce-selected] {
    border-color: #2f80ed !important;
    outline: none !important;
}
figure.for-oembed .for-oembed__ratio {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    /* Fallback f\xFCr Browser ohne aspect-ratio */
    min-height: 240px;
    overflow: hidden;
    border-radius: 4px;
    background-color: #0d0d0d;
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
    cursor: pointer;
}
figure.for-oembed[data-for-oembed-active="1"] .for-oembed__ratio {
    cursor: default;
}
@supports (aspect-ratio: 16 / 9) {
    figure.for-oembed .for-oembed__ratio {
        min-height: 0;
    }
}
figure.for-oembed .for-oembed__ratio iframe {
    position: absolute;
    inset: 0;
    width: 100% !important;
    height: 100% !important;
    border: 0;
    display: block;
    z-index: 1;
}
figure.for-oembed .for-oembed__poster {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    display: block;
    border: 0;
    z-index: 0;
    pointer-events: none;
    user-select: none;
}
figure.for-oembed .for-oembed__play {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: .9;
    filter: drop-shadow(0 2px 8px rgba(0,0,0,.5));
    transition: opacity .15s ease, transform .15s ease;
    z-index: 2;
    pointer-events: none;
}
figure.for-oembed:hover .for-oembed__play {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.05);
}
figure.for-oembed[data-for-oembed-active="1"] .for-oembed__play {
    display: none;
}

/* --- Toolbar-Header \xFCber dem Video (immer anklickbar, bleibt sichtbar wenn iframe aktiv) --- */
figure.for-oembed .for-oembed__toolbar {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 6px;
    background: #2a2a2a;
    color: #eee;
    border-radius: 4px 4px 0 0;
    font: 11px/1.3 system-ui, -apple-system, sans-serif;
    user-select: none;
    position: relative;
    z-index: 5;
}
figure.for-oembed .for-oembed__badge {
    display: inline-block;
    padding: 2px 7px;
    border-radius: 3px;
    font-weight: 600;
    letter-spacing: 0.03em;
    color: #fff;
    flex: none;
}
figure.for-oembed .for-oembed__badge--youtube { background: rgba(255, 0, 0, 0.85); }
figure.for-oembed .for-oembed__badge--vimeo   { background: rgba(26, 183, 234, 0.9); }
figure.for-oembed .for-oembed__url {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: #ccc;
    cursor: pointer;
}
figure.for-oembed .for-oembed__url:hover {
    color: #fff;
    text-decoration: underline;
}
figure.for-oembed .for-oembed__btn {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 0;
    border-radius: 3px;
    background: rgba(255,255,255,0.12);
    color: #fff;
    cursor: pointer;
    transition: background .15s ease;
}
figure.for-oembed .for-oembed__btn:hover {
    background: rgba(255,255,255,0.25);
}
figure.for-oembed .for-oembed__btn--stop { display: none; }
figure.for-oembed[data-for-oembed-active="1"] .for-oembed__btn--stop { display: inline-flex; }

/* Radius-Anpassung, wenn Toolbar-Header da ist */
figure.for-oembed .for-oembed__toolbar + .for-oembed__ratio {
    border-radius: 0 0 4px 4px;
}

/* Alte ::before/::after Pseudos sind durch den echten Header ersetzt. */

/* --- Default-Presets (werden \xFCberschrieben, falls eigene Klassen per Profil gesetzt) --- */
figure.for-oembed.for-oembed--w-sm    { max-width: 320px; }
figure.for-oembed.for-oembed--w-md    { max-width: 480px; }
figure.for-oembed.for-oembed--w-lg    { max-width: 720px; }
figure.for-oembed.for-oembed--w-full  { max-width: 100%; }

figure.for-oembed.for-oembed--align-left {
    float: left;
    margin: 0 1.25em 1em 0;
    clear: left;
}
figure.for-oembed.for-oembed--align-right {
    float: right;
    margin: 0 0 1em 1.25em;
    clear: right;
}
figure.for-oembed.for-oembed--align-center {
    margin-left: auto;
    margin-right: auto;
    float: none;
}

/* --- Ratio-Varianten (Default = 16:9, siehe .for-oembed__ratio oben) --- */
figure.for-oembed.for-oembed--ratio-4-3    .for-oembed__ratio { aspect-ratio: 4 / 3;  min-height: 320px; }
figure.for-oembed.for-oembed--ratio-1-1    .for-oembed__ratio { aspect-ratio: 1 / 1;  min-height: 320px; }
figure.for-oembed.for-oembed--ratio-9-16   .for-oembed__ratio { aspect-ratio: 9 / 16; min-height: 480px; }
figure.for-oembed.for-oembed--ratio-21-9   .for-oembed__ratio { aspect-ratio: 21 / 9; min-height: 200px; }

/* Hochkant-Videos: engere Max-Breite, damit die Figure nicht riesig wird */
figure.for-oembed.for-oembed--ratio-9-16 {
    max-width: 360px;
}
figure.for-oembed.for-oembed--ratio-1-1 {
    max-width: 480px;
}

@supports (aspect-ratio: 1 / 1) {
    figure.for-oembed.for-oembed--ratio-4-3   .for-oembed__ratio,
    figure.for-oembed.for-oembed--ratio-1-1   .for-oembed__ratio,
    figure.for-oembed.for-oembed--ratio-9-16  .for-oembed__ratio,
    figure.for-oembed.for-oembed--ratio-21-9  .for-oembed__ratio {
        min-height: 0;
    }
}
`;function w(e,o,i){e.windowManager.open({title:c(e,"Video einbetten (YouTube / Vimeo)","Embed video (YouTube / Vimeo)"),body:{type:"panel",items:[{type:"input",name:"url",label:"URL",placeholder:c(e,"https://www.youtube.com/watch?v=\u2026  oder  https://vimeo.com/\u2026","https://www.youtube.com/watch?v=\u2026  or  https://vimeo.com/\u2026")},{type:"htmlpanel",html:'<p style="color:#888;font-size:12px;margin:4px 0 0;">'+c(e,"Unterst\xFCtzt: YouTube, YouTube Shorts, youtu.be, Vimeo. Das Video wird im CKE5-kompatiblen <code>&lt;oembed&gt;</code>-Format gespeichert.","Supported: YouTube, YouTube Shorts, youtu.be, Vimeo. The video is saved in the CKE5-compatible <code>&lt;oembed&gt;</code> format.")+"</p>"}]},initialData:{url:o},buttons:[{type:"cancel",text:c(e,"Abbrechen","Cancel")},{type:"submit",text:c(e,"\xDCbernehmen","Apply"),primary:!0}],onSubmit:s=>{let a=(s.getData().url||"").toString().trim();if(!p(a)){e.windowManager.alert(c(e,"Die URL wird nicht unterst\xFCtzt. Es werden YouTube- und Vimeo-URLs erkannt.","This URL is not supported. YouTube and Vimeo URLs are recognised."));return}i(a),s.close()}})}function b(e,o){let i=o||e.selection.getNode();return e.dom.getParent(i,"figure.for-oembed")}function N(e,o){let i=p(o);if(!i)return;let s=[];i.suggestedRatio&&P[i.suggestedRatio]&&s.push(P[i.suggestedRatio]),e.undoManager.transact(()=>{e.insertContent(_(e,i,s)+"<p>&nbsp;</p>")}),e.nodeChanged()}function A(e,o,i){let s=p(i);if(!s)return;let n=x(o),a=document.createElement("div");a.innerHTML=_(e,s,n);let u=a.firstElementChild;u&&(e.undoManager.transact(()=>{var t;(t=o.parentNode)==null||t.replaceChild(u,o)}),e.nodeChanged())}function F(e,o){let i=o.getAttribute("data-for-oembed-url")||"",s=p(i);if(!s)return;let n=o.querySelector(".for-oembed__ratio");if(!n)return;n.removeAttribute("style"),n.innerHTML="";let a=document.createElement("iframe");a.src=s.embedSrc+(s.embedSrc.indexOf("?")>=0?"&":"?")+"autoplay=1",a.setAttribute("allow",s.allow),a.setAttribute("allowfullscreen",""),a.setAttribute("frameborder","0"),a.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),n.appendChild(a),o.setAttribute("data-for-oembed-active","1"),e.nodeChanged()}function Y(e,o){var t;let i=o.getAttribute("data-for-oembed-url")||"",s=p(i);if(!s)return;let n=x(o),a=document.createElement("div");a.innerHTML=_(e,s,n);let u=a.firstElementChild;u&&((t=o.parentNode)==null||t.replaceChild(u,o),e.nodeChanged())}function T(e,o,i,s){e.undoManager.transact(()=>{i.forEach(n=>{n&&o.classList.remove(n)}),s&&o.classList.add(s)}),e.nodeChanged()}function M(e,o){if(!e)return"";for(let i of o)if(i.value&&e.classList.contains(i.value))return i.value;return""}function q(e){let o=(e||"").trim();return!o||/\s/.test(o)&&o.split(/\s+/).length>1||!/^https?:\/\//i.test(o)?null:p(o)?o:null}var K=()=>{tinymce.PluginManager.add("for_oembed",e=>{try{e.options.set("sandbox_iframes",!1),e.options.set("convert_unsafe_embeds",!1),e.options.set("xss_sanitization",!1)}catch(t){}e.on("PreInit",()=>{let t=e.schema;try{t.addCustomElements("oembed"),t.addValidElements("oembed[url]"),t.addValidChildren("+figure[oembed|div|iframe]"),t.addValidChildren("+div[iframe|div|svg|img|span|button]"),t.addValidChildren("+button[svg]"),t.addValidChildren("+svg[path|rect|g]")}catch(r){}}),e.on("init",()=>{try{e.dom.addStyle(I)}catch(t){}try{S(e,e.getBody())}catch(t){}}),e.on("SetContent",()=>{try{S(e,e.getBody())}catch(t){}}),e.on("GetContent",t=>{t&&typeof t.content=="string"&&(t.content=U(t.content))}),e.on("PreProcess",t=>{let r=t&&t.node;if(!r||typeof r.getAll!="function")return;r.getAll("figure").forEach(l=>{let m=l.attr("class")||"";if(m.indexOf("for-oembed")===-1)return;let v=l.attr("data-for-oembed-url")||"";if(!v){l.remove();return}let R=m.split(/\s+/).filter(g=>g&&g!=="media"&&H.indexOf(g)===-1),z=k(v,R),E=tinymce.html.DomParser?new tinymce.html.DomParser({validate:!1}).parse(z):null;if(E&&E.firstChild){let g=l.firstChild;for(;g;){let h=g.next;l.remove(g),g=h}let L=E.firstChild;(l.attributes?l.attributes.slice():[]).forEach(h=>l.attr(h.name,null)),(L.attributes||[]).forEach(h=>l.attr(h.name,h.value));let y=L.firstChild;for(;y;){let h=y.next;l.append(y),y=h}}})}),e.on("PastePreProcess",t=>{if(!t||typeof t.content!="string")return;let r=t.content.replace(/<[^>]*>/g,"").trim(),d=q(r);if(!d)return;let l=p(d);l&&(t.content=_(e,l))}),e.on("click",t=>{let r=t.target;if(!r||!r.closest)return;let d=b(e,r);if(d){if(r.closest("[data-for-oembed-stop]")){t.preventDefault(),t.stopPropagation(),Y(e,d);let l=b(e);l&&e.selection.select(l);return}if(r.closest("[data-for-oembed-select]")||r.closest(".for-oembed__url")){t.preventDefault(),t.stopPropagation(),e.selection.select(d),e.nodeChanged();return}if(r.closest(".for-oembed__toolbar")){t.preventDefault(),t.stopPropagation(),e.selection.select(d),e.nodeChanged();return}if(r.closest(".for-oembed__play")||r.closest(".for-oembed__ratio")){if(d.getAttribute("data-for-oembed-active")==="1")return;t.preventDefault(),t.stopPropagation(),F(e,d)}}}),e.on("dblclick",t=>{let r=t.target,d=b(e,r);if(!d||d.getAttribute("data-for-oembed-active")==="1")return;t.preventDefault(),t.stopPropagation();let l=d.getAttribute("data-for-oembed-url")||"";w(e,l,m=>A(e,d,m))}),e.addCommand("forOembedInsert",()=>{let t=b(e);if(t){let r=t.getAttribute("data-for-oembed-url")||"";w(e,r,d=>A(e,t,d))}else w(e,"",r=>N(e,r))}),e.addCommand("forOembedEdit",()=>{let t=b(e);if(!t)return;let r=t.getAttribute("data-for-oembed-url")||"";w(e,r,d=>A(e,t,d))}),e.ui.registry.addIcon("for-oembed",'<svg width="24" height="24" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5" ry="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor"/></svg>'),e.ui.registry.addToggleButton("for_oembed",{icon:"for-oembed",tooltip:c(e,"Video einbetten (YouTube / Vimeo)","Embed video (YouTube / Vimeo)"),onAction:()=>e.execCommand("forOembedInsert"),onSetup:t=>{let r=()=>t.setActive(!!b(e));return e.on("NodeChange",r),()=>e.off("NodeChange",r)}}),e.ui.registry.addMenuItem("for_oembed",{icon:"for-oembed",text:c(e,"Video einbetten (YouTube / Vimeo)","Embed video (YouTube / Vimeo)"),onAction:()=>e.execCommand("forOembedInsert")}),e.ui.registry.addContextToolbar("for_oembed_context",{predicate:t=>{let r=t;return!!(r&&r.nodeType===1&&r.classList&&r.classList.contains("for-oembed"))},items:"for_oembed_width for_oembed_align for_oembed_ratio | for_oembed_preview for_oembed_edit for_oembed_remove",position:"node",scope:"node"});let o=C(e,"oembedwidth_presets",O(e)),i=o.map(t=>t.value).filter(Boolean);e.ui.registry.addMenuButton("for_oembed_width",{icon:"resize",tooltip:c(e,"Breite","Width"),fetch:t=>{let r=b(e),d=M(r,o);t(o.map(l=>({type:"menuitem",text:l.label+(l.value===d?"  \u2713":""),onAction:()=>{let m=b(e);m&&T(e,m,i,l.value)}})))}});let s=C(e,"oembedalign_presets",D(e)),n=s.map(t=>t.value).filter(Boolean);e.ui.registry.addMenuButton("for_oembed_align",{icon:"align-left",tooltip:c(e,"Ausrichtung / Textumlauf","Alignment / text wrap"),fetch:t=>{let r=b(e),d=M(r,s);t(s.map(l=>({type:"menuitem",text:l.label+(l.value===d?"  \u2713":""),onAction:()=>{let m=b(e);m&&T(e,m,n,l.value)}})))}});let a=C(e,"oembedratio_presets",B(e)),u=a.map(t=>t.value).filter(Boolean);return e.ui.registry.addMenuButton("for_oembed_ratio",{icon:"crop",tooltip:c(e,"Seitenverh\xE4ltnis","Aspect ratio"),fetch:t=>{let r=b(e),d=M(r,a);t(a.map(l=>({type:"menuitem",text:l.label+(l.value===d?"  \u2713":""),onAction:()=>{let m=b(e);if(m&&(T(e,m,u,l.value),m.getAttribute("data-for-oembed-active")==="1")){let v=m.querySelector(".for-oembed__ratio iframe");v&&(v.src=v.src)}}})))}}),e.ui.registry.addButton("for_oembed_edit",{icon:"edit-block",tooltip:c(e,"URL bearbeiten","Edit URL"),onAction:()=>e.execCommand("forOembedEdit")}),e.ui.registry.addButton("for_oembed_preview",{icon:"preview",tooltip:c(e,"Video in neuem Tab \xF6ffnen","Open video in new tab"),onAction:()=>{let t=b(e),r=t==null?void 0:t.getAttribute("data-for-oembed-url");r&&window.open(r,"_blank","noopener,noreferrer")}}),e.ui.registry.addButton("for_oembed_remove",{icon:"remove",tooltip:c(e,"Video entfernen","Remove video"),onAction:()=>{let t=b(e);t&&(e.undoManager.transact(()=>{var r;(r=t.parentNode)==null||r.removeChild(t)}),e.nodeChanged())}}),{getMetadata:()=>({name:"FriendsOfREDAXO oEmbed",url:"https://github.com/FriendsOfREDAXO/tinymce"})}})},V=K;V();})();

"use strict";(()=>{var j=Object.defineProperty;var H=Object.getOwnPropertySymbols;var N=Object.prototype.hasOwnProperty,O=Object.prototype.propertyIsEnumerable;var D=(e,r,o)=>r in e?j(e,r,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[r]=o,P=(e,r)=>{for(var o in r||(r={}))N.call(r,o)&&D(e,o,r[o]);if(H)for(var o of H(r))O.call(r,o)&&D(e,o,r[o]);return e};var m=(e,r,o)=>{var c,d,t;let n=e.getElementRule(r);if(!n){e.addValidElements(r+"["+o.join("|")+"]");return}let i=new Set([...(c=n.attributesOrder)!=null?c:[],...o]);e.addValidElements(r+"["+Array.from(i).join("|")+"]");let l=e.getElementRule(r);["removeEmpty","removeEmptyAttrs","paddEmpty","paddInEmptyBlock","attributesDefault","attributesForced","attributesRequired","outputName"].forEach(a=>{n[a]!==void 0&&l[a]===void 0&&(l[a]=n[a])}),n.attributePatterns&&(l.attributePatterns=[...(d=l.attributePatterns)!=null?d:[],...n.attributePatterns]),Object.keys((t=n.attributes)!=null?t:{}).forEach(a=>{l.attributes[a]=n.attributes[a]})};var I=["for-video"],q=[{label:"16:9 (Querformat)",value:""},{label:"4:3",value:"for-video--ratio-4-3"},{label:"1:1 (Quadrat)",value:"for-video--ratio-1-1"},{label:"9:16 (Hochkant)",value:"for-video--ratio-9-16"},{label:"21:9 (Cinemascope)",value:"for-video--ratio-21-9"}],G=[{label:"Original",value:""},{label:"Klein",value:"for-video--w-sm"},{label:"Mittel",value:"for-video--w-md"},{label:"Gro\xDF",value:"for-video--w-lg"},{label:"Volle Breite",value:"for-video--w-full"}],W=[{label:"Keine",value:""},{label:"Links (Umlauf)",value:"for-video--align-left"},{label:"Zentriert",value:"for-video--align-center"},{label:"Rechts (Umlauf)",value:"for-video--align-right"}];function A(e,r,o){try{let n=e.getParam(r);if(Array.isArray(n)&&n.length)return n.map(i=>{var l,c,d,t,a,u;return{label:String((t=(d=(c=(l=i.label)!=null?l:i.title)!=null?c:i.value)!=null?d:i.class)!=null?t:""),value:String((u=(a=i.value)!=null?a:i.class)!=null?u:"").trim()}}).filter(i=>i.label)}catch(n){}return o}function v(e){return String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function z(e){let r=(e||"").split(/[?#]/)[0],o=r.split("/");return o[o.length-1]||r}function b(e){return e?/^(https?:)?\/\//i.test(e)||e.startsWith("/")?e:"/media/"+e.replace(/^media\//,""):""}function x(e){return e?(e.getAttribute("class")||"").split(/\s+/).filter(Boolean).filter(o=>o!=="media"&&!I.includes(o)):[]}function M(e,r){let o=window.rex5MediaplaceBridge;if(o&&o.isActive()){o.pick(e,r?{filter:r}:{});return}let n="for_video_picker_"+Date.now()+"_"+Math.floor(Math.random()*1e3),i=document.createElement("input");i.type="hidden",i.id=n,document.body.appendChild(i);let l=window,c=typeof l.openMediaPool=="function"?l.openMediaPool:null;if(!c){i.remove(),l.alert("Mediapool-Funktion nicht verf\xFCgbar (openMediaPool).");return}let d=null;try{d=c(n)}catch(a){}let t=()=>{let a=i.value;i.remove(),a&&e(a)};if(d&&typeof d.closed!="undefined"){let a=setInterval(()=>{d.closed&&(clearInterval(a),t())},300)}else{let a=()=>{window.removeEventListener("focus",a),setTimeout(t,50)};window.addEventListener("focus",a)}}function w(e,r=[]){let o=["media","for-video",...r].filter(Boolean).join(" "),n=b(e.poster),i=n?`<img class="for-video__poster" src="${v(n)}" alt="" loading="lazy" draggable="false">`:"",l=e.decorative?' aria-hidden="true" role="presentation"':"",c=[`data-for-video-src="${v(e.src)}"`,`data-for-video-poster="${v(e.poster)}"`,`data-for-video-track-src="${v(e.trackSrc)}"`,`data-for-video-track-lang="${v(e.trackLang)}"`,`data-for-video-track-label="${v(e.trackLabel)}"`,`data-for-video-controls="${e.controls?"1":"0"}"`,`data-for-video-autoplay="${e.autoplay?"1":"0"}"`,`data-for-video-loop="${e.loop?"1":"0"}"`,`data-for-video-muted="${e.muted?"1":"0"}"`,`data-for-video-playsinline="${e.playsinline?"1":"0"}"`,`data-for-video-decorative="${e.decorative?"1":"0"}"`].join(" "),d=z(e.src)||"Video";return`<figure class="${v(o)}" contenteditable="false" ${l} ${c}><div class="for-video__toolbar" data-for-video-toolbar><span class="for-video__badge">Video</span><span class="for-video__url" title="${v(e.src)}">${v(d)}</span><button type="button" class="for-video__btn for-video__btn--stop" data-for-video-stop title="Stoppen" aria-label="Stoppen"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="1.5" ry="1.5" fill="currentColor"/></svg></button><button type="button" class="for-video__btn for-video__btn--handle" data-for-video-select title="Video ausw\xE4hlen" aria-label="Video ausw\xE4hlen"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 4h12v2H2zM2 10h12v2H2z" fill="currentColor"/></svg></button></div><div class="for-video__ratio">`+i+'<div class="for-video__play" aria-hidden="true"><svg viewBox="0 0 68 48" width="68" height="48" focusable="false"><path d="M66.5 7.7c-.8-2.9-3.1-5.2-6-6C55.3.2 34 .2 34 .2S12.7.2 7.5 1.7C4.6 2.5 2.3 4.8 1.5 7.7 0 13 0 24 0 24s0 11 1.5 16.3c.8 2.9 3.1 5.2 6 6C12.7 47.8 34 47.8 34 47.8s21.3 0 26.5-1.5c2.9-.8 5.2-3.1 6-6C68 35 68 24 68 24s0-11-1.5-16.3z" fill="#212121" fill-opacity=".85"/><path d="M45 24 27 14v20z" fill="#fff"/></svg></div></div></figure>'}function U(e,r=[]){let o=["media","for-video",...r].filter(Boolean).join(" "),n=b(e.src),i=e.poster?b(e.poster):"",l=[];l.push(`src="${v(n)}"`),i&&l.push(`poster="${v(i)}"`),e.controls&&l.push("controls"),e.autoplay&&l.push("autoplay"),e.loop&&l.push("loop"),(e.muted||e.autoplay)&&l.push("muted"),e.playsinline&&l.push("playsinline"),l.push('preload="metadata"');let c=e.trackSrc?b(e.trackSrc):"",d=(e.trackLang||"").trim()||"de",t=(e.trackLabel||"").trim()||"Untertitel",a=c?`<track kind="captions" src="${v(c)}" srclang="${v(d)}" label="${v(t)}">`:"",u=z(e.src)||"Video",s=e.decorative?' aria-hidden="true" role="presentation"':"";return`<figure class="${v(o)}"${s}><video ${l.join(" ")}>`+a+`<a href="${v(n)}">${v(u)}</a></video></figure>`}function h(e){let r=e.querySelector("video");if(r){let o=r.querySelector('track[kind="captions"], track[kind="subtitles"], track');return{src:r.getAttribute("src")||"",poster:r.getAttribute("poster")||"",trackSrc:(o==null?void 0:o.getAttribute("src"))||"",trackLang:(o==null?void 0:o.getAttribute("srclang"))||"de",trackLabel:(o==null?void 0:o.getAttribute("label"))||"Untertitel",controls:r.hasAttribute("controls"),autoplay:r.hasAttribute("autoplay"),loop:r.hasAttribute("loop"),muted:r.hasAttribute("muted"),playsinline:r.hasAttribute("playsinline"),decorative:e.getAttribute("data-for-video-decorative")==="1"||e.getAttribute("aria-hidden")==="true"}}return e.hasAttribute("data-for-video-src")?{src:e.getAttribute("data-for-video-src")||"",poster:e.getAttribute("data-for-video-poster")||"",trackSrc:e.getAttribute("data-for-video-track-src")||"",trackLang:e.getAttribute("data-for-video-track-lang")||"de",trackLabel:e.getAttribute("data-for-video-track-label")||"Untertitel",controls:e.getAttribute("data-for-video-controls")==="1",autoplay:e.getAttribute("data-for-video-autoplay")==="1",loop:e.getAttribute("data-for-video-loop")==="1",muted:e.getAttribute("data-for-video-muted")==="1",playsinline:e.getAttribute("data-for-video-playsinline")==="1",decorative:e.getAttribute("data-for-video-decorative")==="1"||e.getAttribute("aria-hidden")==="true"}:null}function B(e){Array.from(e.querySelectorAll("figure.for-video, figure.media")).forEach(o=>{var t;if(!o.querySelector("video")||o.hasAttribute("data-for-video-src")&&o.querySelector(".for-video__ratio"))return;let i=h(o);if(!i||!i.src)return;let l=x(o),c=document.createElement("div");c.innerHTML=w(i,l);let d=c.firstElementChild;d&&((t=o.parentNode)==null||t.replaceChild(d,o))})}function K(e){if(!e)return e;let r=document.createElement("div");return r.innerHTML=e,Array.from(r.querySelectorAll("figure.for-video, figure[data-for-video-src]")).forEach(n=>{var t;let i=h(n);if(!i||!i.src)return;let l=x(n),c=document.createElement("div");c.innerHTML=U(i,l);let d=c.firstElementChild;d&&((t=n.parentNode)==null||t.replaceChild(d,n))}),r.innerHTML}function Q(e,r){let o=h(r);if(!o||!o.src)return;let n=r.querySelector(".for-video__ratio");if(!n)return;n.innerHTML="";let i=document.createElement("video");if(i.src=b(o.src),o.poster&&(i.poster=b(o.poster)),i.controls=o.controls||!0,o.loop&&(i.loop=!0),o.muted&&(i.muted=!0),o.playsinline&&i.setAttribute("playsinline",""),o.trackSrc){let l=document.createElement("track");l.kind="captions",l.src=b(o.trackSrc),l.srclang=(o.trackLang||"").trim()||"de",l.label=(o.trackLabel||"").trim()||"Untertitel",i.appendChild(l)}i.setAttribute("preload","metadata"),i.style.width="100%",i.style.height="100%",i.style.position="absolute",i.style.top="0",i.style.left="0",i.style.display="block",n.appendChild(i);try{i.play()}catch(l){}r.setAttribute("data-for-video-active","1"),e.nodeChanged()}function X(e,r){var c;let o=h(r);if(!o)return;let n=x(r),i=document.createElement("div");i.innerHTML=w(o,n);let l=i.firstElementChild;l&&((c=r.parentNode)==null||c.replaceChild(l,r),e.nodeChanged())}function C(e,r,o,n){e.undoManager.transact(()=>{o.forEach(i=>{i&&r.classList.remove(i)}),n&&r.classList.add(n)}),e.nodeChanged()}function T(e,r){if(!e)return"";for(let o of r)if(o.value&&e.classList.contains(o.value))return o.value;return""}function V(e,r,o){let n=r?P({},r):{src:"",poster:"",trackSrc:"",trackLang:"de",trackLabel:"Untertitel",controls:!0,autoplay:!1,loop:!1,muted:!1,playsinline:!0,decorative:!1},i={type:"panel",items:[{type:"input",name:"src",label:"Video-Datei (Mediapool)",placeholder:"z.B. movie.mp4"},{type:"button",name:"pickSrc",text:"Aus Mediapool w\xE4hlen\u2026",icon:"browse"},{type:"input",name:"poster",label:"Poster-Bild (optional)",placeholder:"z.B. poster.jpg"},{type:"button",name:"pickPoster",text:"Poster aus Mediapool w\xE4hlen\u2026",icon:"browse"},{type:"input",name:"trackSrc",label:"Untertitel-Datei (VTT, optional)",placeholder:"z.B. movie.de.vtt"},{type:"button",name:"pickTrack",text:"VTT aus Mediapool w\xE4hlen\u2026",icon:"browse"},{type:"input",name:"trackLang",label:"Untertitel-Sprache (srclang)",placeholder:"z.B. de"},{type:"input",name:"trackLabel",label:"Untertitel-Label",placeholder:"z.B. Deutsch"},{type:"checkbox",name:"controls",label:"Controls anzeigen"},{type:"checkbox",name:"autoplay",label:"Autoplay (setzt muted)"},{type:"checkbox",name:"loop",label:"Loop (Endlosschleife)"},{type:"checkbox",name:"muted",label:"Stumm (muted)"},{type:"checkbox",name:"playsinline",label:"Inline abspielen (iOS, playsinline)"},{type:"checkbox",name:"decorative",label:"Dekorativ / Inhalt ist an anderer Stelle beschrieben"}]},l=e.windowManager.open({title:r?"Video bearbeiten":"Video einf\xFCgen",size:"normal",body:i,buttons:[{type:"cancel",text:"Abbrechen"},{type:"submit",text:r?"\xDCbernehmen":"Einf\xFCgen",primary:!0}],initialData:n,onAction:(c,d)=>{d.name==="pickSrc"?M(t=>{c.setData({src:t})},"videos"):d.name==="pickPoster"?M(t=>{c.setData({poster:t})},"images"):d.name==="pickTrack"&&M(t=>{c.setData({trackSrc:t})})},onSubmit:c=>{let d=c.getData();if(!d.src){e.windowManager.alert("Bitte eine Video-Datei ausw\xE4hlen.");return}c.close(),o(d)}})}function Z(e,r){e.undoManager.transact(()=>{e.insertContent(w(r))}),e.nodeChanged()}function $(e,r,o){let n=x(r),i=document.createElement("div");i.innerHTML=w(o,n);let l=i.firstElementChild;l&&(e.undoManager.transact(()=>{var c;(c=r.parentNode)==null||c.replaceChild(l,r)}),e.nodeChanged())}var J=`
figure.for-video {
    position: relative;
    display: block;
    margin: 1em 0;
    max-width: 100%;
    padding: 0;
    background: #0d0d0d;
    border-radius: 4px;
    overflow: hidden;
    line-height: 0;
    color: #fff;
}
figure.for-video.mce-object-selected {
    box-shadow: 0 0 0 2px #2f80ed;
    outline: none !important;
}
figure.for-video .for-video__toolbar {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 6px;
    background: #2a2a2a;
    font: 12px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: #eee;
    user-select: none;
    cursor: pointer;
}
figure.for-video .for-video__badge {
    display: inline-block;
    padding: 1px 6px;
    border-radius: 3px;
    background: #2f80ed;
    color: #fff;
    font-weight: 600;
    font-size: 10px;
    letter-spacing: .5px;
    text-transform: uppercase;
}
figure.for-video .for-video__url {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    opacity: .8;
    cursor: pointer;
}
figure.for-video .for-video__btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 0;
    border-radius: 3px;
    background: transparent;
    color: #eee;
    cursor: pointer;
    transition: background-color .15s ease;
}
figure.for-video .for-video__btn:hover { background: rgba(255,255,255,.15); }
figure.for-video[data-for-video-active="1"] .for-video__btn--stop { color: #ff6b6b; }
figure.for-video:not([data-for-video-active="1"]) .for-video__btn--stop { display: none; }
figure.for-video .for-video__ratio {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    min-height: 240px;
    overflow: hidden;
    background: #0d0d0d;
    cursor: pointer;
}
@supports (aspect-ratio: 16 / 9) {
    figure.for-video .for-video__ratio { min-height: 0; }
}
figure.for-video[data-for-video-active="1"] .for-video__ratio { cursor: default; }
figure.for-video .for-video__poster {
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
figure.for-video .for-video__ratio video {
    position: absolute;
    inset: 0;
    width: 100% !important;
    height: 100% !important;
    border: 0;
    display: block;
    z-index: 1;
}
figure.for-video .for-video__play {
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
figure.for-video:hover .for-video__play {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.05);
}
figure.for-video[data-for-video-active="1"] .for-video__play { display: none; }

/* Ratio presets */
figure.for-video.for-video--ratio-4-3    .for-video__ratio { aspect-ratio: 4 / 3;  min-height: 320px; }
figure.for-video.for-video--ratio-1-1    .for-video__ratio { aspect-ratio: 1 / 1;  min-height: 320px; }
figure.for-video.for-video--ratio-9-16   .for-video__ratio { aspect-ratio: 9 / 16; min-height: 480px; }
figure.for-video.for-video--ratio-21-9   .for-video__ratio { aspect-ratio: 21 / 9; min-height: 200px; }
@supports (aspect-ratio: 1 / 1) {
    figure.for-video.for-video--ratio-4-3   .for-video__ratio,
    figure.for-video.for-video--ratio-1-1   .for-video__ratio,
    figure.for-video.for-video--ratio-9-16  .for-video__ratio,
    figure.for-video.for-video--ratio-21-9  .for-video__ratio { min-height: 0; }
}

/* Width presets (editor) */
figure.for-video.for-video--w-sm   { max-width: 240px; }
figure.for-video.for-video--w-md   { max-width: 480px; }
figure.for-video.for-video--w-lg   { max-width: 720px; }
figure.for-video.for-video--w-full { max-width: 100%; }

/* Align presets (editor) */
figure.for-video.for-video--align-left   { float: left;  margin-right: 1em; }
figure.for-video.for-video--align-right  { float: right; margin-left: 1em; }
figure.for-video.for-video--align-center { margin-left: auto; margin-right: auto; float: none; }
`,Y=()=>{tinymce.PluginManager.add("for_video",e=>{try{e.options.set("xss_sanitization",!1)}catch(t){}e.on("PreInit",()=>{let t=e.schema;m(t,"figure",["class","contenteditable","data-for-video-src","data-for-video-poster","data-for-video-track-src","data-for-video-track-lang","data-for-video-track-label","data-for-video-controls","data-for-video-autoplay","data-for-video-loop","data-for-video-muted","data-for-video-playsinline","data-for-video-decorative","data-for-video-active","aria-hidden","role"]),m(t,"video",["src","poster","controls","autoplay","loop","muted","playsinline","preload","width","height","crossorigin"]),m(t,"source",["src","type"]),m(t,"track",["kind","src","srclang","label","default"]),m(t,"div",["class","style","data-for-video-toolbar"]),m(t,"button",["type","class","title","aria-label","data-for-video-stop","data-for-video-select"]),m(t,"img",["referrerpolicy"]),m(t,"svg",["viewBox","width","height","xmlns","focusable","aria-hidden"]),m(t,"path",["d","fill","fill-opacity","stroke","stroke-width"]),m(t,"rect",["x","y","width","height","rx","ry","fill","stroke","stroke-width"]),t.addValidChildren("+figure[video|div|a]"),t.addValidChildren("+video[source|a|track]"),t.addValidChildren("+div[video|div|svg|img|span|button]"),t.addValidChildren("+button[svg]"),t.addValidChildren("+svg[path|rect|g]")}),e.on("init",()=>{e.dom.addStyle(J);let t=e.getBody();t&&B(t)}),e.on("SetContent",()=>{let t=e.getBody();t&&B(t)}),e.on("GetContent",t=>{t.content=K(t.content)}),e.on("PreProcess",t=>{let a=t&&t.node;if(!a||typeof a.getAll!="function")return;a.getAll("figure").forEach(s=>{let p=s.attr("class")||"",_=!!s.attr("data-for-video-src");if(p.indexOf("for-video")===-1&&!_)return;let y={src:s.attr("data-for-video-src")||"",poster:s.attr("data-for-video-poster")||"",trackSrc:s.attr("data-for-video-track-src")||"",trackLang:s.attr("data-for-video-track-lang")||"de",trackLabel:s.attr("data-for-video-track-label")||"Untertitel",controls:s.attr("data-for-video-controls")==="1",autoplay:s.attr("data-for-video-autoplay")==="1",loop:s.attr("data-for-video-loop")==="1",muted:s.attr("data-for-video-muted")==="1",playsinline:s.attr("data-for-video-playsinline")==="1",decorative:s.attr("data-for-video-decorative")==="1"||s.attr("aria-hidden")==="true"};if(!y.src){s.remove();return}let f=p.split(/\s+/).filter(g=>g&&g!=="media"&&I.indexOf(g)===-1),R=U(y,f),L=tinymce.html.DomParser?new tinymce.html.DomParser({validate:!1}).parse(R):null;if(!L||!L.firstChild)return;let k=s.firstChild;for(;k;){let g=k.next;s.remove(k),k=g}(s.attributes?s.attributes.slice():[]).forEach(g=>s.attr(g.name,null));let S=L.firstChild;(S.attributes||[]).forEach(g=>s.attr(g.name,g.value));let E=S.firstChild;for(;E;){let g=E.next;s.append(E),E=g}})}),e.on("click",t=>{let a=t.target;if(!a)return;let u=a.closest("[data-for-video-stop]");if(u){let f=u.closest("figure.for-video");f&&(t.preventDefault(),X(e,f));return}let s=a.closest("[data-for-video-select]");if(s){let f=s.closest("figure.for-video");f&&(t.preventDefault(),e.selection.select(f),e.nodeChanged());return}let p=a.closest(".for-video__url");if(p){let f=p.closest("figure.for-video");f&&(e.selection.select(f),e.nodeChanged());return}let _=a.closest(".for-video__toolbar");if(_){let f=_.closest("figure.for-video");f&&(e.selection.select(f),e.nodeChanged());return}let y=a.closest(".for-video__ratio, .for-video__play");if(y){let f=y.closest("figure.for-video");f&&f.getAttribute("data-for-video-active")!=="1"&&(t.preventDefault(),Q(e,f))}}),e.on("dblclick",t=>{let a=t.target.closest("figure.for-video");if(!a||a.getAttribute("data-for-video-active")==="1")return;let u=h(a);u&&(t.preventDefault(),V(e,u,s=>$(e,a,s)))}),e.addCommand("forVideoInsert",()=>{V(e,null,t=>Z(e,t))}),e.addCommand("forVideoEdit",()=>{let a=e.selection.getNode().closest("figure.for-video");if(!a)return;let u=h(a);u&&V(e,u,s=>$(e,a,s))}),e.ui.registry.addIcon("for-video-icon",'<svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4z"/></svg>'),e.ui.registry.addButton("for_video",{icon:"for-video-icon",tooltip:"Lokales Video einf\xFCgen",onAction:()=>e.execCommand("forVideoInsert")}),e.ui.registry.addMenuItem("for_video",{icon:"for-video-icon",text:"Lokales Video\u2026",onAction:()=>e.execCommand("forVideoInsert")});let r=A(e,"videowidth_presets",G),o=A(e,"videoalign_presets",W),n=A(e,"videoratio_presets",q),i=r.map(t=>t.value).filter(Boolean),l=o.map(t=>t.value).filter(Boolean),c=n.map(t=>t.value).filter(Boolean),d=()=>{let t=e.selection.getNode();return t==null?void 0:t.closest("figure.for-video")};return e.ui.registry.addMenuButton("for_video_width",{icon:"resize",tooltip:"Breite",fetch:t=>{let a=d(),u=T(a,r);t(r.map(s=>({type:"menuitem",text:(s.value===u?"\u2713 ":"   ")+s.label,onAction:()=>{let p=d();p&&C(e,p,i,s.value)}})))}}),e.ui.registry.addMenuButton("for_video_align",{icon:"align-left",tooltip:"Ausrichtung",fetch:t=>{let a=d(),u=T(a,o);t(o.map(s=>({type:"menuitem",text:(s.value===u?"\u2713 ":"   ")+s.label,onAction:()=>{let p=d();p&&C(e,p,l,s.value)}})))}}),e.ui.registry.addMenuButton("for_video_ratio",{icon:"crop",tooltip:"Seitenverh\xE4ltnis",fetch:t=>{let a=d(),u=T(a,n);t(n.map(s=>({type:"menuitem",text:(s.value===u?"\u2713 ":"   ")+s.label,onAction:()=>{let p=d();p&&C(e,p,c,s.value)}})))}}),e.ui.registry.addButton("for_video_edit",{icon:"edit-block",tooltip:"Video bearbeiten",onAction:()=>e.execCommand("forVideoEdit")}),e.ui.registry.addButton("for_video_remove",{icon:"remove",tooltip:"Video entfernen",onAction:()=>{let t=d();t&&(e.undoManager.transact(()=>{var a;return(a=t.parentNode)==null?void 0:a.removeChild(t)}),e.nodeChanged())}}),e.ui.registry.addContextToolbar("for_video",{predicate:t=>{let a=t;return!!(a&&a.closest&&a.closest("figure.for-video"))},items:"for_video_width for_video_align for_video_ratio | for_video_edit for_video_remove",position:"node"}),{getMetadata:()=>({name:"FriendsOfREDAXO Video",url:"https://github.com/FriendsOfREDAXO/tinymce"})}})},F=Y;F();})();

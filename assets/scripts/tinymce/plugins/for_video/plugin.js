"use strict";(()=>{var q=Object.defineProperty;var B=Object.getOwnPropertySymbols;var G=Object.prototype.hasOwnProperty,W=Object.prototype.propertyIsEnumerable;var $=(e,t,a)=>t in e?q(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a,I=(e,t)=>{for(var a in t||(t={}))G.call(t,a)&&$(e,a,t[a]);if(B)for(var a of B(t))W.call(t,a)&&$(e,a,t[a]);return e};var b=(e,t,a)=>{var d,u,o;let r=e.getElementRule(t);if(!r){e.addValidElements(t+"["+a.join("|")+"]");return}let i=new Set([...(d=r.attributesOrder)!=null?d:[],...a]);e.addValidElements(t+"["+Array.from(i).join("|")+"]");let s=e.getElementRule(t);["removeEmpty","removeEmptyAttrs","paddEmpty","paddInEmptyBlock","attributesDefault","attributesForced","attributesRequired","outputName"].forEach(n=>{r[n]!==void 0&&s[n]===void 0&&(s[n]=r[n])}),r.attributePatterns&&(s.attributePatterns=[...(u=s.attributePatterns)!=null?u:[],...r.attributePatterns]),Object.keys((o=r.attributes)!=null?o:{}).forEach(n=>{s.attributes[n]=r.attributes[n]})};var K=e=>/^de/i.test(String(e.options.get("language")||document.documentElement.lang||"de")),l=(e,t,a)=>K(e)?t:a,y=e=>l(e,"de","en"),_=e=>l(e,"Untertitel","Subtitles"),R=["for-video"],Q=e=>[{label:l(e,"16:9 (Querformat)","16:9 (landscape)"),value:""},{label:"4:3",value:"for-video--ratio-4-3"},{label:l(e,"1:1 (Quadrat)","1:1 (square)"),value:"for-video--ratio-1-1"},{label:l(e,"9:16 (Hochkant)","9:16 (portrait)"),value:"for-video--ratio-9-16"},{label:"21:9 (Cinemascope)",value:"for-video--ratio-21-9"}],X=e=>[{label:"Original",value:""},{label:l(e,"Klein","Small"),value:"for-video--w-sm"},{label:l(e,"Mittel","Medium"),value:"for-video--w-md"},{label:l(e,"Gro\xDF","Large"),value:"for-video--w-lg"},{label:l(e,"Volle Breite","Full width"),value:"for-video--w-full"}],Z=e=>[{label:l(e,"Keine","None"),value:""},{label:l(e,"Links (Umlauf)","Left (wrap text)"),value:"for-video--align-left"},{label:l(e,"Zentriert","Centered"),value:"for-video--align-center"},{label:l(e,"Rechts (Umlauf)","Right (wrap text)"),value:"for-video--align-right"}];function S(e,t,a){try{let r=e.getParam(t);if(Array.isArray(r)&&r.length)return r.map(i=>{var s,d,u,o,n,f;return{label:String((o=(u=(d=(s=i.label)!=null?s:i.title)!=null?d:i.value)!=null?u:i.class)!=null?o:""),value:String((f=(n=i.value)!=null?n:i.class)!=null?f:"").trim()}}).filter(i=>i.label)}catch(r){}return a}function v(e){return String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function j(e){let t=(e||"").split(/[?#]/)[0],a=t.split("/");return a[a.length-1]||t}function h(e){return e?/^(https?:)?\/\//i.test(e)||e.startsWith("/")?e:"/media/"+e.replace(/^media\//,""):""}function A(e){return e?(e.getAttribute("class")||"").split(/\s+/).filter(Boolean).filter(a=>a!=="media"&&!R.includes(a)):[]}function T(e,t,a){let r=window.rex5MediaplaceBridge;if(r&&r.isActive()){r.pick(t,a?{filter:a}:{});return}let i="for_video_picker_"+Date.now()+"_"+Math.floor(Math.random()*1e3),s=document.createElement("input");s.type="hidden",s.id=i,document.body.appendChild(s);let d=window,u=typeof d.openMediaPool=="function"?d.openMediaPool:null;if(!u){s.remove(),d.alert(l(e,"Mediapool-Funktion nicht verf\xFCgbar (openMediaPool).","Media pool function not available (openMediaPool)."));return}let o=null;try{o=u(i)}catch(f){}let n=()=>{let f=s.value;s.remove(),f&&t(f)};if(o&&typeof o.closed!="undefined"){let f=setInterval(()=>{o.closed&&(clearInterval(f),n())},300)}else{let f=()=>{window.removeEventListener("focus",f),setTimeout(n,50)};window.addEventListener("focus",f)}}function M(e,t,a=[]){let r=["media","for-video",...a].filter(Boolean).join(" "),i=h(t.poster),s=i?`<img class="for-video__poster" src="${v(i)}" alt="" loading="lazy" draggable="false">`:"",d=t.decorative?' aria-hidden="true" role="presentation"':"",u=[`data-for-video-src="${v(t.src)}"`,`data-for-video-poster="${v(t.poster)}"`,`data-for-video-track-src="${v(t.trackSrc)}"`,`data-for-video-track-lang="${v(t.trackLang)}"`,`data-for-video-track-label="${v(t.trackLabel)}"`,`data-for-video-controls="${t.controls?"1":"0"}"`,`data-for-video-autoplay="${t.autoplay?"1":"0"}"`,`data-for-video-loop="${t.loop?"1":"0"}"`,`data-for-video-muted="${t.muted?"1":"0"}"`,`data-for-video-playsinline="${t.playsinline?"1":"0"}"`,`data-for-video-decorative="${t.decorative?"1":"0"}"`].join(" "),o=j(t.src)||"Video";return`<figure class="${v(r)}" contenteditable="false" ${d} ${u}><div class="for-video__toolbar" data-for-video-toolbar><span class="for-video__badge">Video</span><span class="for-video__url" title="${v(t.src)}">${v(o)}</span><button type="button" class="for-video__btn for-video__btn--stop" data-for-video-stop title="${v(l(e,"Stoppen","Stop"))}" aria-label="${v(l(e,"Stoppen","Stop"))}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="1.5" ry="1.5" fill="currentColor"/></svg></button><button type="button" class="for-video__btn for-video__btn--handle" data-for-video-select title="${v(l(e,"Video ausw\xE4hlen","Select video"))}" aria-label="${v(l(e,"Video ausw\xE4hlen","Select video"))}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 4h12v2H2zM2 10h12v2H2z" fill="currentColor"/></svg></button></div><div class="for-video__ratio">`+s+'<div class="for-video__play" aria-hidden="true"><svg viewBox="0 0 68 48" width="68" height="48" focusable="false"><path d="M66.5 7.7c-.8-2.9-3.1-5.2-6-6C55.3.2 34 .2 34 .2S12.7.2 7.5 1.7C4.6 2.5 2.3 4.8 1.5 7.7 0 13 0 24 0 24s0 11 1.5 16.3c.8 2.9 3.1 5.2 6 6C12.7 47.8 34 47.8 34 47.8s21.3 0 26.5-1.5c2.9-.8 5.2-3.1 6-6C68 35 68 24 68 24s0-11-1.5-16.3z" fill="#212121" fill-opacity=".85"/><path d="M45 24 27 14v20z" fill="#fff"/></svg></div></div></figure>'}function N(e,t,a=[]){let r=["media","for-video",...a].filter(Boolean).join(" "),i=h(t.src),s=t.poster?h(t.poster):"",d=[];d.push(`src="${v(i)}"`),s&&d.push(`poster="${v(s)}"`),t.controls&&d.push("controls"),t.autoplay&&d.push("autoplay"),t.loop&&d.push("loop"),(t.muted||t.autoplay)&&d.push("muted"),t.playsinline&&d.push("playsinline"),d.push('preload="metadata"');let u=t.trackSrc?h(t.trackSrc):"",o=(t.trackLang||"").trim()||y(e),n=(t.trackLabel||"").trim()||_(e),f=u?`<track kind="captions" src="${v(u)}" srclang="${v(o)}" label="${v(n)}">`:"",c=j(t.src)||"Video",g=t.decorative?' aria-hidden="true" role="presentation"':"";return`<figure class="${v(r)}"${g}><video ${d.join(" ")}>`+f+`<a href="${v(i)}">${v(c)}</a></video></figure>`}function k(e,t){let a=t.querySelector("video");if(a){let r=a.querySelector('track[kind="captions"], track[kind="subtitles"], track');return{src:a.getAttribute("src")||"",poster:a.getAttribute("poster")||"",trackSrc:(r==null?void 0:r.getAttribute("src"))||"",trackLang:(r==null?void 0:r.getAttribute("srclang"))||y(e),trackLabel:(r==null?void 0:r.getAttribute("label"))||_(e),controls:a.hasAttribute("controls"),autoplay:a.hasAttribute("autoplay"),loop:a.hasAttribute("loop"),muted:a.hasAttribute("muted"),playsinline:a.hasAttribute("playsinline"),decorative:t.getAttribute("data-for-video-decorative")==="1"||t.getAttribute("aria-hidden")==="true"}}return t.hasAttribute("data-for-video-src")?{src:t.getAttribute("data-for-video-src")||"",poster:t.getAttribute("data-for-video-poster")||"",trackSrc:t.getAttribute("data-for-video-track-src")||"",trackLang:t.getAttribute("data-for-video-track-lang")||y(e),trackLabel:t.getAttribute("data-for-video-track-label")||_(e),controls:t.getAttribute("data-for-video-controls")==="1",autoplay:t.getAttribute("data-for-video-autoplay")==="1",loop:t.getAttribute("data-for-video-loop")==="1",muted:t.getAttribute("data-for-video-muted")==="1",playsinline:t.getAttribute("data-for-video-playsinline")==="1",decorative:t.getAttribute("data-for-video-decorative")==="1"||t.getAttribute("aria-hidden")==="true"}:null}function z(e,t){Array.from(t.querySelectorAll("figure.for-video, figure.media")).forEach(r=>{var n;if(!r.querySelector("video")||r.hasAttribute("data-for-video-src")&&r.querySelector(".for-video__ratio"))return;let s=k(e,r);if(!s||!s.src)return;let d=A(r),u=document.createElement("div");u.innerHTML=M(e,s,d);let o=u.firstElementChild;o&&((n=r.parentNode)==null||n.replaceChild(o,r))})}function J(e,t){if(!t)return t;let a=document.createElement("div");return a.innerHTML=t,Array.from(a.querySelectorAll("figure.for-video, figure[data-for-video-src]")).forEach(i=>{var n;let s=k(e,i);if(!s||!s.src)return;let d=A(i),u=document.createElement("div");u.innerHTML=N(e,s,d);let o=u.firstElementChild;o&&((n=i.parentNode)==null||n.replaceChild(o,i))}),a.innerHTML}function Y(e,t){let a=k(e,t);if(!a||!a.src)return;let r=t.querySelector(".for-video__ratio");if(!r)return;r.innerHTML="";let i=document.createElement("video");if(i.src=h(a.src),a.poster&&(i.poster=h(a.poster)),i.controls=a.controls||!0,a.loop&&(i.loop=!0),a.muted&&(i.muted=!0),a.playsinline&&i.setAttribute("playsinline",""),a.trackSrc){let s=document.createElement("track");s.kind="captions",s.src=h(a.trackSrc),s.srclang=(a.trackLang||"").trim()||y(e),s.label=(a.trackLabel||"").trim()||_(e),i.appendChild(s)}i.setAttribute("preload","metadata"),i.style.width="100%",i.style.height="100%",i.style.position="absolute",i.style.top="0",i.style.left="0",i.style.display="block",r.appendChild(i);try{i.play()}catch(s){}t.setAttribute("data-for-video-active","1"),e.nodeChanged()}function ee(e,t){var d;let a=k(e,t);if(!a)return;let r=A(t),i=document.createElement("div");i.innerHTML=M(e,a,r);let s=i.firstElementChild;s&&((d=t.parentNode)==null||d.replaceChild(s,t),e.nodeChanged())}function V(e,t,a,r){e.undoManager.transact(()=>{a.forEach(i=>{i&&t.classList.remove(i)}),r&&t.classList.add(r)}),e.nodeChanged()}function H(e,t){if(!e)return"";for(let a of t)if(a.value&&e.classList.contains(a.value))return a.value;return""}function P(e,t,a){let r=t?I({},t):{src:"",poster:"",trackSrc:"",trackLang:y(e),trackLabel:_(e),controls:!0,autoplay:!1,loop:!1,muted:!1,playsinline:!0,decorative:!1},i={type:"panel",items:[{type:"input",name:"src",label:l(e,"Video-Datei (Mediapool)","Video file (media pool)"),placeholder:l(e,"z.B. movie.mp4","e.g. movie.mp4")},{type:"button",name:"pickSrc",text:l(e,"Aus Mediapool w\xE4hlen\u2026","Choose from media pool\u2026"),icon:"browse"},{type:"input",name:"poster",label:l(e,"Poster-Bild (optional)","Poster image (optional)"),placeholder:l(e,"z.B. poster.jpg","e.g. poster.jpg")},{type:"button",name:"pickPoster",text:l(e,"Poster aus Mediapool w\xE4hlen\u2026","Choose poster from media pool\u2026"),icon:"browse"},{type:"input",name:"trackSrc",label:l(e,"Untertitel-Datei (VTT, optional)","Subtitle file (VTT, optional)"),placeholder:l(e,"z.B. movie.de.vtt","e.g. movie.en.vtt")},{type:"button",name:"pickTrack",text:l(e,"VTT aus Mediapool w\xE4hlen\u2026","Choose VTT from media pool\u2026"),icon:"browse"},{type:"input",name:"trackLang",label:l(e,"Untertitel-Sprache (srclang)","Subtitle language (srclang)"),placeholder:l(e,"z.B. de","e.g. en")},{type:"input",name:"trackLabel",label:l(e,"Untertitel-Label","Subtitle label"),placeholder:l(e,"z.B. Deutsch","e.g. English")},{type:"checkbox",name:"controls",label:l(e,"Controls anzeigen","Show controls")},{type:"checkbox",name:"autoplay",label:l(e,"Autoplay (setzt muted)","Autoplay (sets muted)")},{type:"checkbox",name:"loop",label:l(e,"Loop (Endlosschleife)","Loop")},{type:"checkbox",name:"muted",label:l(e,"Stumm (muted)","Muted")},{type:"checkbox",name:"playsinline",label:l(e,"Inline abspielen (iOS, playsinline)","Play inline (iOS, playsinline)")},{type:"checkbox",name:"decorative",label:l(e,"Dekorativ / Inhalt ist an anderer Stelle beschrieben","Decorative / content is described elsewhere")}]},s=e.windowManager.open({title:t?l(e,"Video bearbeiten","Edit video"):l(e,"Video einf\xFCgen","Insert video"),size:"normal",body:i,buttons:[{type:"cancel",text:l(e,"Abbrechen","Cancel")},{type:"submit",text:t?l(e,"\xDCbernehmen","Apply"):l(e,"Einf\xFCgen","Insert"),primary:!0}],initialData:r,onAction:(d,u)=>{u.name==="pickSrc"?T(e,o=>{d.setData({src:o})},"videos"):u.name==="pickPoster"?T(e,o=>{d.setData({poster:o})},"images"):u.name==="pickTrack"&&T(e,o=>{d.setData({trackSrc:o})})},onSubmit:d=>{let u=d.getData();if(!u.src){e.windowManager.alert(l(e,"Bitte eine Video-Datei ausw\xE4hlen.","Please select a video file."));return}d.close(),a(u)}})}function te(e,t){e.undoManager.transact(()=>{e.insertContent(M(e,t))}),e.nodeChanged()}function F(e,t,a){let r=A(t),i=document.createElement("div");i.innerHTML=M(e,a,r);let s=i.firstElementChild;s&&(e.undoManager.transact(()=>{var d;(d=t.parentNode)==null||d.replaceChild(s,t)}),e.nodeChanged())}var oe=`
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
`,ae=()=>{tinymce.PluginManager.add("for_video",e=>{try{e.options.set("xss_sanitization",!1)}catch(o){}e.on("PreInit",()=>{let o=e.schema;b(o,"figure",["class","contenteditable","data-for-video-src","data-for-video-poster","data-for-video-track-src","data-for-video-track-lang","data-for-video-track-label","data-for-video-controls","data-for-video-autoplay","data-for-video-loop","data-for-video-muted","data-for-video-playsinline","data-for-video-decorative","data-for-video-active","aria-hidden","role"]),b(o,"video",["src","poster","controls","autoplay","loop","muted","playsinline","preload","width","height","crossorigin"]),b(o,"source",["src","type"]),b(o,"track",["kind","src","srclang","label","default"]),b(o,"div",["class","style","data-for-video-toolbar"]),b(o,"button",["type","class","title","aria-label","data-for-video-stop","data-for-video-select"]),b(o,"img",["referrerpolicy"]),b(o,"svg",["viewBox","width","height","xmlns","focusable","aria-hidden"]),b(o,"path",["d","fill","fill-opacity","stroke","stroke-width"]),b(o,"rect",["x","y","width","height","rx","ry","fill","stroke","stroke-width"]),o.addValidChildren("+figure[video|div|a]"),o.addValidChildren("+video[source|a|track]"),o.addValidChildren("+div[video|div|svg|img|span|button]"),o.addValidChildren("+button[svg]"),o.addValidChildren("+svg[path|rect|g]")}),e.on("init",()=>{e.dom.addStyle(oe);let o=e.getBody();o&&z(e,o)}),e.on("SetContent",()=>{let o=e.getBody();o&&z(e,o)}),e.on("GetContent",o=>{o.content=J(e,o.content)}),e.on("PreProcess",o=>{let n=o&&o.node;if(!n||typeof n.getAll!="function")return;n.getAll("figure").forEach(c=>{let g=c.attr("class")||"",w=!!c.attr("data-for-video-src");if(g.indexOf("for-video")===-1&&!w)return;let E={src:c.attr("data-for-video-src")||"",poster:c.attr("data-for-video-poster")||"",trackSrc:c.attr("data-for-video-track-src")||"",trackLang:c.attr("data-for-video-track-lang")||y(e),trackLabel:c.attr("data-for-video-track-label")||_(e),controls:c.attr("data-for-video-controls")==="1",autoplay:c.attr("data-for-video-autoplay")==="1",loop:c.attr("data-for-video-loop")==="1",muted:c.attr("data-for-video-muted")==="1",playsinline:c.attr("data-for-video-playsinline")==="1",decorative:c.attr("data-for-video-decorative")==="1"||c.attr("aria-hidden")==="true"};if(!E.src){c.remove();return}let p=g.split(/\s+/).filter(m=>m&&m!=="media"&&R.indexOf(m)===-1),U=N(e,E,p),C=tinymce.html.DomParser?new tinymce.html.DomParser({validate:!1}).parse(U):null;if(!C||!C.firstChild)return;let x=c.firstChild;for(;x;){let m=x.next;c.remove(x),x=m}(c.attributes?c.attributes.slice():[]).forEach(m=>c.attr(m.name,null));let D=C.firstChild;(D.attributes||[]).forEach(m=>c.attr(m.name,m.value));let L=D.firstChild;for(;L;){let m=L.next;c.append(L),L=m}})}),e.on("click",o=>{let n=o.target;if(!n)return;let f=n.closest("[data-for-video-stop]");if(f){let p=f.closest("figure.for-video");p&&(o.preventDefault(),ee(e,p));return}let c=n.closest("[data-for-video-select]");if(c){let p=c.closest("figure.for-video");p&&(o.preventDefault(),e.selection.select(p),e.nodeChanged());return}let g=n.closest(".for-video__url");if(g){let p=g.closest("figure.for-video");p&&(e.selection.select(p),e.nodeChanged());return}let w=n.closest(".for-video__toolbar");if(w){let p=w.closest("figure.for-video");p&&(e.selection.select(p),e.nodeChanged());return}let E=n.closest(".for-video__ratio, .for-video__play");if(E){let p=E.closest("figure.for-video");p&&p.getAttribute("data-for-video-active")!=="1"&&(o.preventDefault(),Y(e,p))}}),e.on("dblclick",o=>{let n=o.target.closest("figure.for-video");if(!n||n.getAttribute("data-for-video-active")==="1")return;let f=k(e,n);f&&(o.preventDefault(),P(e,f,c=>F(e,n,c)))}),e.addCommand("forVideoInsert",()=>{P(e,null,o=>te(e,o))}),e.addCommand("forVideoEdit",()=>{let n=e.selection.getNode().closest("figure.for-video");if(!n)return;let f=k(e,n);f&&P(e,f,c=>F(e,n,c))}),e.ui.registry.addIcon("for-video-icon",'<svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4z"/></svg>'),e.ui.registry.addButton("for_video",{icon:"for-video-icon",tooltip:l(e,"Lokales Video einf\xFCgen","Insert local video"),onAction:()=>e.execCommand("forVideoInsert")}),e.ui.registry.addMenuItem("for_video",{icon:"for-video-icon",text:l(e,"Lokales Video\u2026","Local video\u2026"),onAction:()=>e.execCommand("forVideoInsert")});let t=S(e,"videowidth_presets",X(e)),a=S(e,"videoalign_presets",Z(e)),r=S(e,"videoratio_presets",Q(e)),i=t.map(o=>o.value).filter(Boolean),s=a.map(o=>o.value).filter(Boolean),d=r.map(o=>o.value).filter(Boolean),u=()=>{let o=e.selection.getNode();return o==null?void 0:o.closest("figure.for-video")};return e.ui.registry.addMenuButton("for_video_width",{icon:"resize",tooltip:l(e,"Breite","Width"),fetch:o=>{let n=u(),f=H(n,t);o(t.map(c=>({type:"menuitem",text:(c.value===f?"\u2713 ":"   ")+c.label,onAction:()=>{let g=u();g&&V(e,g,i,c.value)}})))}}),e.ui.registry.addMenuButton("for_video_align",{icon:"align-left",tooltip:l(e,"Ausrichtung","Alignment"),fetch:o=>{let n=u(),f=H(n,a);o(a.map(c=>({type:"menuitem",text:(c.value===f?"\u2713 ":"   ")+c.label,onAction:()=>{let g=u();g&&V(e,g,s,c.value)}})))}}),e.ui.registry.addMenuButton("for_video_ratio",{icon:"crop",tooltip:l(e,"Seitenverh\xE4ltnis","Aspect ratio"),fetch:o=>{let n=u(),f=H(n,r);o(r.map(c=>({type:"menuitem",text:(c.value===f?"\u2713 ":"   ")+c.label,onAction:()=>{let g=u();g&&V(e,g,d,c.value)}})))}}),e.ui.registry.addButton("for_video_edit",{icon:"edit-block",tooltip:l(e,"Video bearbeiten","Edit video"),onAction:()=>e.execCommand("forVideoEdit")}),e.ui.registry.addButton("for_video_remove",{icon:"remove",tooltip:l(e,"Video entfernen","Remove video"),onAction:()=>{let o=u();o&&(e.undoManager.transact(()=>{var n;return(n=o.parentNode)==null?void 0:n.removeChild(o)}),e.nodeChanged())}}),e.ui.registry.addContextToolbar("for_video",{predicate:o=>{let n=o;return!!(n&&n.closest&&n.closest("figure.for-video"))},items:"for_video_width for_video_align for_video_ratio | for_video_edit for_video_remove",position:"node"}),{getMetadata:()=>({name:"FriendsOfREDAXO Video",url:"https://github.com/FriendsOfREDAXO/tinymce"})}})},O=ae;O();})();

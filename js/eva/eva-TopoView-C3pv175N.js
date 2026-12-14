const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["eva-sheet-presentation-CUJuvY6y.js","eva-maps.js"])))=>i.map(i=>d[i]);
import{_ as Eh,r as se,j as ae,a as wh,t as Im,P as Um,I as Nm,b as Fm}from"./eva-maps.js";function Yl(n){return{"data-open":n?"":void 0,"data-closed":n?void 0:""}}var Bc=!1;function Om(n){n()}var Ks=new WeakMap,zi,Qo=!1;function km(n){n()}function Bm(n){const e=zi,t={starts:[]};zi=t;let i;try{i=n()}finally{zi=e}return Ks.set(i,t),e?e.starts.push(()=>(zc(i),()=>jl(i))):!Qo&&typeof document<"u"&&zc(i),i}function zm(n){const e=Qo;Qo=!0;try{return n()}finally{Qo=e}}function ql(n){zi&&zi.starts.push(n)}function Hm(n,e){const t=zi,i={starts:[]};zi=i;try{e()}finally{zi=t}const r=Ks.get(n);if(r){r.starts.push(...i.starts);for(const s of r.stops?i.starts:[]){const o=s();o&&r.stops.push(o)}}}function zc(n){const e=Ks.get(n);if(!e||e.stops)return;const t=e.stops=[];for(const i of e.starts){const r=i();r&&t.push(r)}}function jl(n){const e=Ks.get(n),t=e?.stops;t&&(e.stops=void 0,t.forEach(i=>i()))}function Vm(n){jl(n),Ks.delete(n)}var Gm=Symbol.for("ui-sdk.controller.attach"),Wm=Symbol.for("ui-sdk.controller.detach");function af(n,e){n?.[Gm]?.(e)}function cf(n,e){n?.[Wm]?.(e)}function Xm(n,e){let t=n.options().controller,i=!1;ql(()=>(i=!0,af(t,e),()=>{i=!1,cf(t,e)})),n.onOptions(({controller:r})=>{r!==t&&(cf(t,e),t=r,i&&af(r,e))})}var ga=new WeakMap;function Ym(n,e){let t=ga.get(n);t||ga.set(n,t=[]),t.push(e)}function Th(n,e,t){Ym(n.store,{from:"options",keys:e,derive:t})}function qm(n,e,t,i){const r=ga.get(n);if(!r)return t;let s=t??{},o=!t,a=!!t;for(let c=0;c<r.length;c++){const l=r[c];if(!t&&l.from==="state")continue;const u=a?{...i,...s}:i,h=l.from==="state"?n.view(u,()=>l.derive(u)):l.derive(s,i,e);if(!(!h&&l.from==="options")){o||(s={...s},o=!0);for(let d=0;d<l.keys.length;d++){const p=l.keys[d];h&&p in h?(s[p]=h[p],a=!0):l.from==="state"&&(s[p]=u[p],a=!0)}}}return a?s:void 0}var jm=n=>ga.has(n);function Ht(n,e,t,i){return n.addEventListener(e,t,i),()=>n.removeEventListener(e,t,i)}function $l(n){const e="nativeEvent"in n?n.nativeEvent:n;return e.isComposing===!0||e.keyCode===229}var Zt=typeof window<"u"&&typeof document<"u";function $m(){return Zt&&(/iP(hone|ad|od)/.test(navigator.platform)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}function Uw(n){return!!n&&Zt&&getComputedStyle(n).direction==="rtl"}function Hc(){return Zt&&typeof HTMLElement.prototype.showPopover=="function"}function Km(n){return n||(Zt&&!Hc()?document.body:null)}function Ot(n=document){let e=n.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function Kl(n){const e=[n];let t=n;for(;t;){const i=t.assignedSlot??t.parentNode??t.host;i&&i!==t.parentNode&&e.push(i),t=i}return e}function kn(n,e){return Kl(e).some(t=>n.contains(t))}var Zm,Jm;function dr(){return Jm??=Zt&&/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent)}function Qm(){return Zm==="apple"}var lf={alt:"Alt",option:"Alt",opt:"Alt",shift:"Shift",ctrl:"Control",control:"Control",cmd:"Meta",command:"Meta",meta:"Meta",backspace:"Backspace",delete:"Delete",del:"Delete",enter:"Enter",return:"Enter",escape:"Escape",esc:"Escape",tab:"Tab",space:"Space",up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",arrowup:"ArrowUp",arrowdown:"ArrowDown",arrowleft:"ArrowLeft",arrowright:"ArrowRight",home:"Home",end:"End",pageup:"PageUp",pagedown:"PageDown"};function Aa(n,e){return n.split("+").map(t=>{const i=t.toLowerCase();return i==="mod"?e?"Meta":"Control":lf[i]?lf[i]:t.length>1?t[0].toUpperCase()+t.slice(1):t.toUpperCase()}).join("+")}function Ah(n,e=dr()){return Zl(n).map(t=>Aa(t,e)).join(" ")}var eg={Meta:"⌘",Control:"⌃",Alt:"⌥",Shift:"⇧",Backspace:"⌫",Delete:"⌦",Enter:"↩",Escape:"⎋",Tab:"⇥",Space:"␣",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",PageUp:"⇞",PageDown:"⇟",Home:"↖",End:"↘"},uf=["Control","Alt","Shift","Meta"],ff=n=>{const e=uf.indexOf(n);return e===-1?uf.length:e},tg={Control:"Ctrl",Delete:"Del",Escape:"Esc",ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right"};function Ch(n,e=dr()){const t=Aa(Zl(n)[0]??"",e);if(!t)return"";const i=t.split("+");return`⁦${e?i.sort((s,o)=>ff(s)-ff(o)).map(s=>eg[s]??s).join(""):i.map(s=>tg[s]??s).join("+")}⁩`}function ng(n,e){const t=n.key.length===1?n.key.toLowerCase():n.key;return e==="Space"?t===" ":/^[A-Z0-9]$/.test(e)?t===e.toLowerCase()?!0:/^[a-z0-9]$/.test(t)?!1:n.code===(/\d/.test(e)?`Digit${e}`:`Key${e}`):t.toLowerCase()===e.toLowerCase()}var ig=[new Map,new Map],df=new Map;function Zl(n){return n.split(/\s+/).filter(Boolean)}function rg(n,e,t){const i=ig[+t];let r=i.get(e);r||i.set(e,r=Aa(e,t).split("+"));const s=r.at(-1),o=r.includes("Shift"),a=!o&&s.length===1&&!/\d/.test(s)&&s.toLowerCase()===s.toUpperCase();return ng(n,s)&&n.metaKey===r.includes("Meta")&&n.ctrlKey===r.includes("Control")&&n.altKey===r.includes("Alt")&&(a||n.shiftKey===o)}function sg(n,e,t=dr()){if(typeof n.key!="string")return;let i=df.get(e);return i||df.set(e,i=Zl(e)),i.find(r=>rg(n,r,t))}function og(n){return/(^|\+)(Meta|Control|Alt)(\+|$)/.test(Aa(n,!0))}function ag(n,e){const{x:t,y:i}=n,{borders:r}=e,s=t>=r.left&&t<e.width-r.right&&i>=r.top&&i<e.height-r.bottom,o=t>=e.clientLeft&&t<e.clientLeft+e.clientWidth&&i>=e.clientTop&&i<e.clientTop+e.clientHeight;return s&&!o}function cg(n,e){if(!(e instanceof Element))return!1;const t=e.ownerDocument;if(e===t.documentElement)return n.clientX>=e.clientWidth||n.clientY>=e.clientHeight;if(e.clientWidth===0&&e.clientHeight===0)return!1;const i=e.getBoundingClientRect(),r=getComputedStyle(e);return ag({x:n.clientX-i.left,y:n.clientY-i.top},{width:i.width,height:i.height,clientLeft:e.clientLeft,clientTop:e.clientTop,clientWidth:e.clientWidth,clientHeight:e.clientHeight,borders:{top:parseFloat(r.borderTopWidth)||0,right:parseFloat(r.borderRightWidth)||0,bottom:parseFloat(r.borderBottomWidth)||0,left:parseFloat(r.borderLeftWidth)||0}})}var Vt=globalThis[Symbol.for("ui-sdk.layers@2")]??={stack:[],listening:new Map};function Rh(){return Vt.persistent??=new Set}function Ph(n){for(const e of Rh())if(kn(e,n))return!0;return!1}function lg(){return[...Rh()].filter(n=>n.isConnected)}function ug(){return Vt.pushed??0}function hf(n){return ls().some(e=>(e.order??0)>n)}function ls(){return Vt.stack.filter(n=>n.active())}function Os(){return ls()}function fg(){return Vt.escapeAt??-1/0}function ea(n,e,t){return Lh(n,Kl(e),t)}function Lh(n,e,t){return e.some(i=>n.contains(i,t))?!0:ls().some(i=>i.parent===n&&(e.some(r=>i.covers?.(r))||Lh(i,e,t)))}function dg(n,e){let t=!1,i,r;function s(d,p,g){const _=[];let m=!1;if(Ph(p))return{dismissed:_,consume:m};for(const f of[...Vt.stack].reverse())if(f.active()){if(ea(f,p,d)||(f.modal!==!1&&(m=!0),_.push(f),f.shield))break}else if(f.exiting?.()){if(ea(f,p,d))break;if(f.modal===!1)continue;f.overBackdrop?.(g.x,g.y)&&(m=!0);break}return{dismissed:_,consume:m}}function o(d,p,g){const{dismissed:_,consume:m}=s(d,p,g);for(const f of _)f.onOutsidePress?.(d);return m}const a=Ht(e,"pointerdown",d=>{t=!1;const p=d.composedPath()[0];if(d.pointerType==="touch"){i={x:d.clientX,y:d.clientY,target:p};return}if(i=void 0,r=void 0,cg(d,p))return;const g={x:d.clientX,y:d.clientY},{dismissed:_,consume:m}=s(d,p,g);if(_[0]?.outsidePress==="click"){if(d.button!==0)return;r={layer:_[0],target:p,point:g},m&&(d.preventDefault(),t=!0);return}m&&(d.preventDefault(),t=!0);for(const f of _)f.onOutsidePress?.(d)},{capture:!0}),c=Ht(e,"pointerup",d=>{const p=r;r=void 0,!(!p||!p.layer.active())&&(ea(p.layer,d.composedPath()[0],d)||o(d,p.target,p.point))},{capture:!0}),l=Ht(e,"click",d=>{if(t&&d.detail){t=!1,d.preventDefault(),d.stopPropagation();return}if(t=!1,!i)return;const p=i;i=void 0,!(Math.hypot(d.clientX-p.x,d.clientY-p.y)>10)&&o(d,p.target,{x:p.x,y:p.y})&&(d.preventDefault(),d.stopPropagation())},{capture:!0}),u=Ht(n,"keydown",d=>Dh(n,d)),h=Ht(e,"blur",d=>{for(const p of ls().reverse())p.onBlur?.(d)});return()=>{if(a(),c(),u(),h(),!t)return l();const d=()=>(l(),p(),g()),p=Ht(e,"pointerdown",d,{capture:!0}),g=Ht(e,"click",d,{capture:!0})}}function vo(n,e){return ea(n,e)}function Ls(n){const e=Kl(n);return ls().reverse().find(t=>e.some(i=>t.contains(i)))}function hg(n){Vt.closed=n,setTimeout(()=>{Vt.closed===n&&(Vt.closed=void 0)})}function pf(){return Vt.closed}function pg(n){const e=n.defaultView;if(!e)return()=>{};let t=Vt.listening.get(n);t||Vt.listening.set(n,t={layers:0,stop:dg(n,e)});const i=t;return i.layers++,()=>{--i.layers>0||(Vt.listening.delete(n),i.stop())}}function Jl(n){return n.el?.ownerDocument??document}function Dh(n,e,t){if(e.key!=="Escape"||e.defaultPrevented||$l(e))return;const i=ls().filter(r=>Jl(r)===n).at(-1);!i?.onEscape||i.takesEscape?.()===!1||t&&i!==t||(Vt.escapeAt=performance.now(),i.onEscape(e))}function mg(n,e){Dh(Jl(n),e,n)}function gg(n){Vt.pushed=(Vt.pushed??0)+1,n.order=Vt.pushed,Vt.stack.push(n);const e=pg(Jl(n));let t=!1;return()=>{if(t)return;t=!0;const i=Vt.stack.indexOf(n);i!==-1&&Vt.stack.splice(i,1),e()}}function mf(n,e,t){const i=n.style.getPropertyValue(e),r=n.style.getPropertyPriority(e);n.style.setProperty(e,t);const s=n.style.getPropertyValue(e);return()=>{n.style.getPropertyValue(e)===s&&(i?n.style.setProperty(e,i,r):n.style.removeProperty(e))}}var gf=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,Ya=new WeakMap;function Ih(n){if(Ya.has(n))return Ya.get(n);let e;for(let i=n;i&&!e;i=i.defaultView?.frameElement?.ownerDocument)e=i.head?.querySelector('meta[property="csp-nonce"]');const t=e?e.nonce||e.getAttribute("nonce")||"":null;return Ya.set(n,t),t}function Ql(n,e,t){if(!n.head)return;const i=n.defaultView;Ih(n)===""&&i&&"adoptedStyleSheets"in n?_g(n,i,e,t):vg(n,e,t)}var qa=new WeakMap;function vg(n,e,t){const i=n.getElementById(e);if(i){if(qa.get(i)===t)return;i.textContent!==t&&(i.textContent=t),qa.set(i,t);return}const r=n.createElement("style");r.id=e;const s=Ih(n);s&&(r.nonce=s),r.textContent=t,qa.set(r,t);const o=n.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');o.length?o[o.length-1].after(r):n.head.prepend(r)}function _g(n,e,t,i){let r=gf().get(n);r||gf().set(n,r=new Map);let s=r.get(t);s||r.set(t,s={sheet:new e.CSSStyleSheet,css:""}),s.css!==i&&(s.sheet.replaceSync(i),s.css=i),n.adoptedStyleSheets.includes(s.sheet)||(n.adoptedStyleSheets=[...n.adoptedStyleSheets,s.sheet])}var xg='@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }';function Uh(n){Ql(n,"ui-sdk-hidden",xg)}var ys;function Mg(n){typeof window>"u"||(performance.getEntriesByType("paint").length?ys?ys.push(n):(ys=[n],(window.requestIdleCallback??setTimeout)(()=>{const e=ys;ys=void 0,e.forEach(t=>t())})):n())}function yg(n){let e;const t=requestAnimationFrame(()=>{e=setTimeout(n)});return()=>{cancelAnimationFrame(t),clearTimeout(e)}}var Nh=new WeakSet,Kn=globalThis[Symbol.for("ui-sdk.modal@2")]??={holders:new WeakMap,thaw:new WeakMap,inert:new WeakMap},Gr=Kn.watches??=new WeakMap;function Sg(n=document,e){const t={};let i=Kn.holders.get(n);i||Kn.holders.set(n,i=new Set),i.size||Kn.thaw.set(n,Eg(n)),i.add(t);const r=e&&$m()?Ig(e):void 0;return()=>{i.delete(t)&&(r?.(),!i.size&&(Kn.thaw.get(n)?.(),Kn.thaw.delete(n)))}}function bg({scrollbar:n,gutter:e,padding:t}){const i={overflow:"hidden","scroll-behavior":"auto"};return n>0&&(e?i["scrollbar-gutter"]="stable":i["padding-right"]=`${t+n}px`),i}function Eg(n){const{scroller:e,gutter:t,padding:i}=ta.get(n)??Fh(n),r=bg({scrollbar:t,gutter:typeof CSS<"u"&&CSS.supports("scrollbar-gutter","stable"),padding:i}),s=Object.entries(r).map(([o,a])=>mf(e,o,a));return t>0&&s.push(mf(n.documentElement,"--scrollbar-width",`${t}px`)),()=>s.forEach(o=>o())}var ta=new WeakMap;function wg(n){ta.has(n)||(ta.set(n,Fh(n)),setTimeout(()=>ta.delete(n)))}function Fh(n){const e=n.defaultView??window,t=Tg(n,e),i=e.getComputedStyle(t);return{scroller:t,gutter:Ag(t,n,e,i),padding:parseFloat(i.paddingRight)||0}}function Tg(n,e){const{body:t,documentElement:i}=n;return!t||e.getComputedStyle(i).overflowY==="visible"?i:/auto|scroll/.test(e.getComputedStyle(t).overflowY)?t:i}function Ag(n,e,t,i){if(n===e.documentElement)return t.innerWidth-n.clientWidth;const r=(parseFloat(i.borderLeftWidth)||0)+(parseFloat(i.borderRightWidth)||0);return n.offsetWidth-n.clientWidth-r}function Cg(n,e){const t=e.getComputedStyle(n),i=/auto|scroll/.test(t.overflowY)&&n.scrollHeight>n.clientHeight,r=/auto|scroll/.test(t.overflowX)&&n.scrollWidth>n.clientWidth;return i||r}function Rg(n,e){const{body:t,documentElement:i}=n.ownerDocument;for(let r=n;r&&r!==t&&r!==i;r=r.parentElement)if(Cg(r,e))return!0;return!1}function Pg(n){return n.fingers>1||n.zoomed?"browser":n.scroller||n.slider||n.selecting?"element":"page"}var Lg="@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }",Dg=8;function Ig(n){const e=n.ownerDocument,t=e.defaultView??window;Ql(e,"ui-sdk-scroll-guard",Lg);const i=!n.hasAttribute("data-scroll-guard");i&&n.setAttribute("data-scroll-guard","");let r="browser",s={x:0,y:0},o=!1,a=!0;const c=Ht(e,"touchstart",h=>{const d=h.target instanceof Element?h.target:null,p=h.touches[0];s={x:p?.clientX??0,y:p?.clientY??0},o=!1,a=!0,r=Pg({fingers:h.touches.length,zoomed:(t.visualViewport?.scale??1)!==1,scroller:!!d&&Rg(d,t),slider:!!d?.closest('input[type="range"]'),selecting:e.getSelection()?.type==="Range"})},{capture:!0,passive:!0}),l=Ht(e,"touchmove",h=>{const d=h.touches[0];(!d||Math.hypot(d.clientX-s.x,d.clientY-s.y)>Dg)&&(a=!1),r==="page"&&h.cancelable&&(h.preventDefault(),o=!0)},{passive:!1}),u=Ht(e,"touchend",h=>{const d=h.target;h.defaultPrevented||!o||!a||!h.cancelable||!(d instanceof t.Element)||(h.preventDefault(),d.closest("input, textarea, select, [contenteditable]")?.focus(),d instanceof t.HTMLElement?d.click():d.dispatchEvent(new t.MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0})))},{passive:!1});return()=>{c(),l(),u(),i&&n.removeAttribute("data-scroll-guard")}}var Ug='[aria-live]:not([aria-live="off"]):not([data-slot="carousel-content"]),[role="status"],[role="alert"],[role="log"],output';function vf(n){const e=n.parentNode;return e instanceof ShadowRoot?e.host:e}function _f(n){const e=n[0]?.ownerDocument??document,t=[...n,...Array.from(e.querySelectorAll(Ug)),...lg()],i=t.filter(o=>!t.some(a=>a!==o&&a.contains(o))),r=new Set;for(const o of i)for(let a=o;a;a=vf(a))r.add(a);const s=[];for(const o of i)for(let a=o;a&&a!==e.body;a=vf(a))for(const c of Array.from(a.parentNode?.children??[])){if(r.has(c)||!(c instanceof HTMLElement))continue;const l=Kn.inert.get(c)??(c.inert?1/0:0);l!==1/0&&(l===0&&(Gr.get(c)?.(),Gr.delete(c),c.inert=!0),Gr.has(c)||Ng(c),Kn.inert.set(c,l+1),s.push(c))}return()=>{for(const o of s){const a=Kn.inert.get(o);if(a!==void 0)if(a<=1){const c=Gr.get(o)?.();Gr.delete(o),c||(o.inert=!1),Kn.inert.delete(o)}else Kn.inert.set(o,a-1)}}}function Ng(n){const e=n.ownerDocument.defaultView?.MutationObserver;if(!e)return;let t=!1,i=!1;const r=o=>{t||=o.length>0,i||=o.some(a=>a.oldValue===null)},s=new e(r);s.observe(n,{attributeFilter:["inert"],attributeOldValue:!0}),Gr.set(n,()=>(r(s.takeRecords()),s.disconnect(),t&&!i&&n.hasAttribute("inert")))}function Fg(n){let e=n,t=_f(e),i=!1;const r=s=>{const o=t;e=s,t=_f(s),o()};return Object.assign(()=>{i||(i=!0,t())},{keep(s){return i?()=>{}:(r([...e,s]),()=>{i||r(e.filter(o=>o!==s))})}})}var Og=n=>n.isTrusted,eu="pointer",Vc=!1,xf=!1,Xs="mouse",Gc=!1,kg=()=>Gc=!1,va=null,Bg=()=>va=null;function Oh(n){n.key!=="Enter"&&n.key!==" "||(va=n.target,setTimeout(Bg))}function zg(n){Oh(n);const e=n.metaKey||n.ctrlKey||n.altKey||/^(Meta|Control|Alt|Shift)$/.test(n.key);(n.key==="Tab"||!e)&&(eu="keyboard")}function Mf(n){if(eu="pointer",!("pointerType"in n)){Gc||(Xs="touch");return}Gc=!0,setTimeout(kg);const e=n.pointerType;Xs=kh(n)?"virtual":e==="touch"||e==="pen"?e:"mouse"}function Ca(){Vc||typeof document>"u"||(Vc=!0,document.addEventListener("keydown",zg,!0),document.addEventListener("keyup",Oh,!0),document.addEventListener("pointerdown",Mf,!0),document.addEventListener("touchstart",Mf,{capture:!0,passive:!0}),window.addEventListener("blur",n=>{n.target}))}function tu(){Vc||xf||(xf=!0,queueMicrotask(Ca))}function kh(n){return n.type==="pointermove"?!1:n.width===0&&n.height===0&&n.pressure===0?!0:n.pointerType==="mouse"&&n.width===1&&n.height===1&&n.pressure===0&&n.detail===0}function Hg(n){return n.detail>0?Xs:!!va&&va.contains(n.target)?"keyboard":"virtual"}var yf=()=>eu==="keyboard"?"keyboard":Xs;function Bh(n){if(Ca(),!n)return yf();if(!Og(n))return"programmatic";if(n.type.startsWith("key"))return"keyboard";if(n.type.startsWith("touch"))return"touch";if(n.type==="click")return Hg(n);const e=n.pointerType;return e==="mouse"||e==="touch"||e==="pen"?kh(n)?"virtual":e:"button"in n?Xs:yf()}function Vg(n){Ca(),n.focus({preventScroll:!0})}function Sf(n){Ca(),n.focus({preventScroll:!0})}var Gg=4,Wr=(n,e)=>!!(n.compareDocumentPosition(e)&Gg),Wg=(n,e)=>Wr(n,e)?-1:1,Xg=16,bf=32;function Yg(n){const e=n.length;if(e<=1)return n;const t=n[0].el.parentNode;if(t){let r=!0,s=!0;for(let o=1;o<e;o++){const a=n[o].el;if(a.parentNode!==t){r=!1;break}s&&n[o-1].el.nextElementSibling!==a&&(s=!1)}if(r){if(s)return n;if("firstElementChild"in t){const o=new Map;for(let l=0;l<e;l++)o.set(n[l].el,n[l]);const a=[];let c=e*bf;for(let l=t.firstElementChild;l&&c--;l=l.nextElementSibling){const u=o.get(l);if(u&&a.push(u)===e)return a}}}}let i=e<Xg?null:t;for(;i;){let r=!0;for(let s=0;s<e;s++)if(!i.contains(n[s].el)){r=!1;break}if(r)break;i=i.parentNode}if(i){const r=new Map;for(let c=0;c<e;c++)r.set(n[c].el,n[c]);const s=[],o=n[0].el.ownerDocument.createTreeWalker(i,1);let a=e*bf;for(let c=i;c&&a--;c=o.nextNode()){const l=r.get(c);if(l&&s.push(l)===e)return s}}return n.sort((r,s)=>Wg(r.el,s.el))}var vi={tab:"close",blur:"always",outsidePress:"pointerdown",shield:!1,keepTrigger:!0,focusOnMount:!1,dismissOnFocusLoss:!0,closeWatcher:!1,blocking:!1,movesFocus:!0},Ef=n=>n.trapFocus?"trap":"flow",qg={menu:vi,select:vi,combobox:{...vi,tab:"native"},popover:{...vi,tab:Ef,blur:"iframe"},dialog:{...vi,tab:Ef,blur:"never",outsidePress:"click",shield:!0,keepTrigger:!1,focusOnMount:!0,dismissOnFocusLoss:!1,closeWatcher:!0,blocking:n=>n.inertAndLock},tooltip:{...vi,tab:"native",movesFocus:!1},hoverCard:{...vi,tab:"flow"},navigationMenu:{...vi,tab:"flow",blur:"never"}};function jg(n,e){const t={...qg[n]};for(const i of Object.keys(vi)){const r=e[i];r!==void 0&&Object.assign(t,{[i]:r})}return t}var zh=()=>globalThis[Symbol.for("ui-sdk.popup-elements@1")]??=new WeakMap;function nu(n){const e=zh();e.set(n,(e.get(n)??0)+1);let t=!1;return()=>{if(t)return;t=!0;const i=(e.get(n)??1)-1;i>0?e.set(n,i):e.delete(n)}}function $g(n){const e=zh();for(let t=n;t;t=t.parentNode??t.host??null)if(e.has(t))return!0;return!1}var Hh=["a[href]","area[href]","button","input:not([type='hidden'])","select","textarea","iframe","summary","audio[controls]","video[controls]","[contenteditable]:not([contenteditable='false'])","[tabindex]"].join(",");function Ys(n){return!(n instanceof HTMLElement)||n.tabIndex<0||n.matches(":disabled")||n.closest("[inert]")||(n.checked?[]:Vh(n)).some(t=>t.checked&&Ys(t))?!1:typeof n.checkVisibility=="function"?n.checkVisibility({visibilityProperty:!0}):n.getClientRects().length>0&&getComputedStyle(n).visibility!=="hidden"}function Vh(n){return!(n instanceof HTMLInputElement)||n.type!=="radio"||!n.name?[]:(n.form?Array.from(n.form.elements):Array.from(n.getRootNode().querySelectorAll(`input[name="${CSS.escape(n.name)}"]`))).filter(t=>t instanceof HTMLInputElement&&t.type==="radio"&&t.name===n.name&&t.form===n.form)}function Xr(n){return Array.from(n.querySelectorAll(Hh)).filter(Ys)}function Wc(n){const e=r=>[...r.filter(s=>s.index>0).sort((s,o)=>s.index-o.index),...r.filter(s=>s.index<=0)].flatMap(s=>s.stops),t=(r,s)=>{for(const o of r){const a=o.hasAttribute("tabindex")?o.tabIndex:0;if(o.hasAttribute("inert")||o.shadowRoot&&a<0)continue;const c=o.matches(Hh)&&!o.shadowRoot?.delegatesFocus&&Ys(o)?[o]:[],l=o instanceof HTMLSlotElement?o.assignedElements():[];if(o.shadowRoot||l.length){const u=[];t(o.shadowRoot?.children??l,u),s.push({index:a,stops:[...c,...e(u)]})}else s.push({index:a,stops:c}),t(o.children,s)}},i=[];return t(n.children,i),i.flatMap(r=>r.stops)}function Kg(n,e){const t=i=>{for(let r=i;r&&r!==e;r=r.parentElement)if(r.assignedSlot)return!0;return!1};return n.filter(i=>i.tabIndex>0&&!t(i)).sort((i,r)=>i.tabIndex-r.tabIndex)}function Zg(n,e){const t=n.ownerDocument??document;return Xr(t.body).find(i=>!i.contains(n)&&!e?.contains(i)&&Wr(n,i))}var Jg="position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";function Qg(n,e){const t=n.ownerDocument;let i,r=[];const s=()=>{r.forEach(d=>d.remove()),r=[],i=void 0},o=()=>{const d=t.createElement("span");return d.tabIndex=0,d.setAttribute("aria-hidden","true"),d.style.cssText=Jg,d},a=()=>{const d=t.activeElement;r.length||!e()||!(d instanceof HTMLIFrameElement)||!n.contains(d)||(i=d,r=[o(),o()],d.before(r[0]),d.after(r[1]))},c=()=>{a(),setTimeout(a)},l=Ht(t.defaultView??window,"blur",c),u=Ht(t,"focusout",c),h=Ht(t,"focusin",d=>{const p=r.indexOf(d.target),g=i;if(s(),p<0||!g)return;const _=Xr(n),m=p===0?-1:1;(_.at((_.indexOf(g)+m)%_.length)??n).focus({preventScroll:!0})});return()=>{l(),u(),h(),s()}}var na=new WeakMap;function ja(n,e){na.get(n)?.();const t=Nh.delete(n)?[]:n.getAnimations?.({subtree:!0}).filter(wf),i=t?.every(a=>Xc(a)!==n);if(n.setAttribute("data-starting-style",""),t&&i)for(const a of n.getAnimations?.({subtree:!0})??[])wf(a)&&!t.some(c=>e0(a,c))&&a.finish();let r,s;const o=requestAnimationFrame(()=>s=setTimeout(()=>{n.removeAttribute("data-starting-style"),e&&(r=Gh(n,e))}));return()=>{cancelAnimationFrame(o),clearTimeout(s),r?.(),n.removeAttribute("data-starting-style")}}var wf=n=>"transitionProperty"in n,Xc=n=>n.effect?.target,e0=(n,e)=>Xc(n)===Xc(e)&&n.transitionProperty===e.transitionProperty;function Tf(n){return n.split(",").map(e=>{const t=parseFloat(e)||0;return e.trim().endsWith("ms")?t/1e3:t})}function t0(n){return Math.max(Af(getComputedStyle(n)),Af(getComputedStyle(n,"::backdrop")))}function Af(n){const e=(t,i,r="1")=>{const s=Tf(t),o=Tf(i),a=r.split(",").map(c=>c.trim()==="infinite"?1:parseFloat(c)||1);return s.map((c,l)=>(c*(a[l%a.length]??1)+(o[l%o.length]??0))*1e3)};return Math.max(0,...e(n.transitionDuration,n.transitionDelay),...e(n.animationDuration,n.animationDelay,n.animationIterationCount))}function n0(n){let e=0;for(const t of n){const i=t.effect?.getComputedTiming(),r=Number(i?.endTime);!i||!Number.isFinite(r)||(e=Math.max(e,r-(Number(i.localTime)||0)))}return e}var i0=n=>!n.timeline||!("source"in n.timeline);function Gh(n,e){let t=!1;const i=n.getAnimations({subtree:!0}).filter(i0),r=()=>{t||(t=!0,clearTimeout(s),e())},s=i.length?setTimeout(r,Math.max(t0(n),n0(i))+50):void 0;return i.length?Promise.allSettled(i.map(o=>o.finished)).then(r):Om(r),()=>{t=!0,clearTimeout(s)}}function Cf(n,e){n.toggleAttribute("data-open",e),n.toggleAttribute("data-closed",!e)}function r0(n,e){let t=n.length,i=!1;const r=[],s=n.map(o=>s0(o,(a,c)=>{r.push(a),i||=c,!(--t>0)&&(r.forEach(l=>l(i)),e())}));return()=>s.forEach(o=>o())}function s0(n,e){na.get(n)?.(),n.removeAttribute("data-starting-style"),n.setAttribute("data-ending-style","");const t=n.hasAttribute("inert");t||n.setAttribute("inert","");const i=n.ownerDocument?.defaultView?.MutationObserver;let r=!1;const s=i&&new i(()=>r=!0);s?.observe(n,{attributeFilter:["inert"]});let o=0;const a=()=>{cancelAnimationFrame(o),na.delete(n),n.removeAttribute("data-ending-style"),r||=!!s?.takeRecords().length,s?.disconnect(),r||n.toggleAttribute("inert",t)},c=h=>{if(!h)return a();na.set(n,a),o=requestAnimationFrame(()=>{o=requestAnimationFrame(a)})};let l=!1;const u=Gh(n,()=>e(c,l));return l=!0,()=>{u(),a()}}function Yc(n){return{consumeOutsidePress:n===!0||n==="pointer",trapFocus:n===!0||n==="trap-focus",inertAndLock:n===!0}}var o0={mouse:"pointer",pen:"pointer",touch:"touch",keyboard:"keyboard",virtual:"keyboard",programmatic:"imperative",agent:"imperative"},a0=n=>n?o0[Bh(n)]:"imperative",c0=new Set;function l0(n){return n==="initial"||n==="hover"?"none":n==="touch"?"popup":"auto"}function u0(n){return n.focusable&&!n.consumed?!1:n.type==="pointerdown"?"later":!0}var f0=new Set(["text","search","url","tel","email","password"]);function d0(n){n.localName==="input"&&f0.has(n.type)&&n.value&&n.getAttribute("aria-expanded")!=="true"&&n.select()}function Rf(n,e){for(const t of n){const i=t();if(i&&e(i))return i}}function h0(n,e,t){Th(n,e,(i,r)=>"open"in i&&i.open!==r.open?t(!!i.open,r):void 0)}function Wh(n,e,t,i="",r){const s=n.trigger==null||n.trigger===i,o=n.open&&s;return{id:(n.trigger??r??i)===i?`${e}-trigger`:void 0,"aria-haspopup":t,"aria-expanded":String(o),"aria-controls":s&&n.mounted?`${e}-content`:void 0,...Yl(o)}}function Xh(n){const e=n.disabled&&n.focusableWhenDisabled;return{disabled:n.disabled&&!e?"":void 0,"aria-disabled":e?"true":void 0,"data-disabled":n.disabled?"":void 0}}function p0(n,e){return{id:`${e}-content`,tabindex:"-1",hidden:n.mounted?void 0:"",...Yl(n.open)}}var m0="a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";function g0(n,e){return typeof n=="function"?n()??void 0:typeof n=="string"?e.querySelector(n)??void 0:n}function ia(n){return n.isConnected&&!n.closest("[inert]")}function Pf(n){const e=n.getRangeAt(0).cloneRange(),t=!e.collapsed&&n.anchorNode===e.endContainer&&n.anchorOffset===e.endOffset;return{range:e,backward:t}}function $a(){const n=Ot();return!n||n===n.ownerDocument.body||!ia(n)||n.checkVisibility?.()===!1}function Ka(n,e){return n.x<e.left||n.x>e.right||n.y<e.top||n.y>e.bottom}function Lf(n){return n.getRootNode().activeElement}var Df=()=>globalThis[Symbol.for("ui-sdk.popover-reset@2")]??=new WeakMap;function Yh(n,e){let t=Df().get(n);t||Df().set(n,t={selectors:new Set,css:""});const i=t.selectors;if(!e.every(r=>i.has(r))){e.forEach(a=>i.add(a));const r=a=>a.map(c=>`${c}[popover]`).join(", "),s=[...i].filter(a=>a.endsWith('-backdrop"]')),o=s.length?` :where(${r(s)}) { inset: 0 }`:"";t.css=`@layer ui-sdk { :where(${r([...i])}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none }${o} }`}t.css&&Ql(n,"ui-sdk-popover-reset",t.css)}var If=new WeakSet;function Uf(n){!Zt||If.has(n)||(If.add(n),Mg(()=>{Yh(document,n),Uh(document)}))}function v0(n){const e=globalThis.CloseWatcher;if(!e||!/Android/.test(navigator.userAgent))return;let t;try{t=new e}catch{return}return t.addEventListener("close",i=>{performance.now()-fg()<100||n(i)}),()=>t?.destroy()}var Nf=new WeakMap,ra=new WeakSet,Za=new WeakMap;function Ff(n,e){for(let t=n;t;t=t.parent)if(t===e||ra.has(t)&&(t.order??0)>(e.order??0))return!0;return!1}function _0(n){const e=jg(n.preset,n),t=()=>typeof e.tab=="function"?e.tab(n.modal()):e.tab,{store:i}=n;let r,s,o,a=!1,c,l,u,h=i.get().open?"initial":"imperative",d=e.focusOnMount&&i.get().open,p=!1,g=!1,_=!1,m=!0,f=!1,v,y=!1,x,D=i.get().open,T=()=>{},A=[];const R=n.returnTrigger??n.trigger;let b,S,P,G;const H=(k,re)=>n.onOpenChangeComplete?.(k,re),X=k=>k||!!s?.el&&Zt;h0({store:i},["mounted"],k=>X(k)===k?{mounted:k}:void 0);function j(k){v=k;const re=k?.isContentEditable?k.ownerDocument.getSelection():null;x=re?.rangeCount&&k.contains(re.anchorNode)?Pf(re):void 0;const be=v&&Ls(v),ce=be?void 0:pf();T=be?.returnTarget??(()=>ce)}let V=i.get().open;i.subscribe(()=>{const{open:k}=i.get();if(k===V)return;if(V=k,k){if(G?.(!0),n.onOpenChange?.(!0),c?.(),c=void 0,s)for(const Oe of[s.el,s.backdrop])Oe&&Cf(Oe,!0);const $=n.trigger();f=h==="imperative"&&!!$&&c0.has($),d=!f,p=!0,m=!0;const _e=Zt?Ot():null;j(_e&&_e!==_e.ownerDocument.body?_e:void 0);const pe=R();D=h==="imperative"||_&&!!v&&!Ls(v)&&!pf()&&!(pe&&kn(pe,v));const Ee=!!s;i.set({mounted:!0}),r?(Ee&&ve(),Q()):Zt||(p=!1,H(!0));return}const re=e.movesFocus&&!f&&m;m=!0,d=!1,p=!1,h="imperative",_=!1;const be=G?.(!1);a=be?.reason==="outside-press";const ce=s?.el;o&&hg(W());const Te=T,I=x;if(x=void 0,!ce||!Zt){n.onOpenChange?.(!1,be),i.set({mounted:!1}),H(!1,be);return}const Ye=Ot(),Me=n.trigger(),ge=!Ye||Ye===ce.ownerDocument.body||kn(ce,Ye)||!!o&&vo(o,Ye)&&!(Me&&kn(Me,Ye));n.onOpenChange?.(!1,be),r?.config.onClose?.();const Ce=ug(),Ve=n.finalFocus?.()??"trigger",Ie=[ce,...s?.backdrop?[s.backdrop]:[]];Ie.forEach($=>Cf($,!1));let w=!1;const M=r0(Ie,()=>{w=!0,c=void 0,i.set({mounted:!1}),ve(),H(!1,be)});if(w||(c=M),l?.(),l=void 0,u?.(),u=void 0,!re||!ge)return;if(re===!0){le(ce,Te,!1,I,Ve);const $=Ot();setTimeout(()=>{$&&!$.isConnected&&$a()&&!hf(Ce)&&le(ce,Te,!1,void 0,Ve)});return}if(re==="unless-moved"){queueMicrotask(()=>{const $=Ot();!($&&$!==ce.ownerDocument.body&&!kn(ce,$))&&!hf(Ce)&&le(ce,Te,!1,I,Ve)});return}const z=()=>{J(),clearTimeout(ne),setTimeout(()=>{const $=Ot();(!$||$===ce.ownerDocument.body)&&le(ce,Te,!1,I,Ve)})},J=Ht(window,"pointerup",z,{capture:!0}),ne=setTimeout(z,1e3)});function K(k,re,be=T,ce=!1){const Te=()=>be(re,ce),I=()=>oe(k,ce);return D?[()=>v,Te,R,I,n.trigger]:[R,()=>v,Te,I,n.trigger]}let C=!1;function W(k=ia,re=!1){if(!C){C=!0;try{return Rf(K(s?.el,k,T,re),k)}finally{C=!1}}}function oe(k,re=!1){const be=A[0]?.node;if(be?.isConnected&&!k?.contains(be)){for(const w of[...A.slice(1).map(M=>M.node),be.ownerDocument.body]){const M=Xr(w).filter(J=>!k?.contains(J)),z=M.find(J=>Wr(be,J)&&!be.contains(J))??M.filter(J=>Wr(J,be)).pop();if(z)return z}return}const ce=A.findIndex((w,M)=>!w.node.isConnected&&A[M+1]?.node.isConnected);if(ce===-1)return;const Te=A[ce],I=Te.next?.deref(),Ye=Te.previous?.deref(),Me=A[ce+1].node,ge=w=>!!w?.isConnected&&w.parentNode===Me,Ce=ge(I)?I.previousElementSibling===(Te.previous?Ye:null):!Te.next&&(Te.previous?ge(Ye)&&!Ye.nextElementSibling:!Me.firstElementChild);if(re&&!Ce)return;const Ve=(w,M)=>w.contains(M)||Wr(w,M),Ie=ge(I)?w=>Ve(I,w):ge(Ye)?w=>Wr(Ye,w)&&!Ye.contains(w):w=>Ve(Me,w);for(const{node:w}of A.slice(ce+1)){const M=Xr(w).filter(ne=>!k?.contains(ne)),z=ge(Ye)?M.filter(ne=>!Ve(Ye,ne)||Ye.contains(ne)).pop():void 0,J=M.find(Ie)??z??M[0];if(J)return J}}function le(k,re,be=!1,ce,Te=n.finalFocus?.()??"trigger"){if(Te==="none")return;const I=Me=>{if(!ia(Me)||k.contains(Me))return!1;const ge=Me.ownerDocument.getSelection(),Ce=ce&&Me===v?ge?.rangeCount&&Me.contains(ge.anchorNode)?Pf(ge):ce:void 0;if(Vg(Me),Ot()!==Me)return!1;if(Ce&&Me.contains(Ce.range.startContainer)){const{startContainer:Ve,startOffset:Ie,endContainer:w,endOffset:M}=Ce.range;Ce.backward?ge?.setBaseAndExtent(w,M,Ve,Ie):ge?.setBaseAndExtent(Ve,Ie,w,M)}return!0},Ye=K(k,I,re,be);Te!=="trigger"&&Ye.unshift(()=>g0(Te,k.ownerDocument)),Rf(Ye,I)}function Pe(k,re){if(!d||!s||!i.get().open||!e.movesFocus)return;d=!1;const be=l0(h),ce=h==="initial"&&e.focusOnMount||be==="popup"&&re?.()?"auto":be;if(ce==="none")return;const Te=()=>{if(!s||!i.get().open)return;const I=ce==="popup"?s.el:k?.();if(!I||(Sf(I),!s||!i.get().open))return;const Ye=Ot();if(!Ye||!kn(I,Ye)&&!kn(s.el,Ye)){Sf(s.el);return}d0(I)};g?requestAnimationFrame(()=>{const I=Ot();(!s||!I||!kn(s.el,I))&&Te()}):Te()}function He(k,re,be){const ce=[],Te=n.trigger(),I=re.host?.()??k;if(h==="initial"&&!v){const U=Ot();j(U&&U!==U.ownerDocument.body&&!kn(k,U)?U:void 0)}const Ye=k.hasAttribute("hidden");k.removeAttribute("hidden"),I.removeAttribute("hidden");const Me=s?.backdrop;if(Me){const U=de(Me,re.inline);ce.push(()=>{U(),Le(Me)})}if(!re.inline){I.setAttribute("popover","manual");try{I.showPopover()}catch{}}if((be||Ye)&&Nh.add(k),re.position&&n.position){const U=n.position(()=>re.anchor?.()??n.trigger(),k,re.position,()=>n.close("anchor-hidden",{focus:!1}));b=U.place,S=U.follow,ce.push(U,()=>b=S=void 0),re.rendered&&ce.push(re.rendered(U.follow))}!re.inline&&!Hc()&&!I.style.zIndex&&(I.style.zIndex="2147483000"),ce.push(ja(k,p?()=>{p=!1,H(!0)}:void 0)),tu();let ge=f?Yc(!1):n.modal();const Ce=e.blur,Ve=n.persistent?.()??[],Ie=(U,te)=>U===k&&!!te&&"clientX"in te&&Ka({x:te.clientX,y:te.clientY},k.getBoundingClientRect()),w=R()??(!Te&&v?.isConnected?v:void 0);(w||!Te)&&(A=[]);for(let U=w??null;U&&U!==k.ownerDocument.body;U=U.parentElement){const{nextElementSibling:te,previousElementSibling:Ae}=U;A.push({node:U,next:te&&new WeakRef(te),previous:Ae&&new WeakRef(Ae)})}const M={parent:n.parent?.()??(Te&&Ls(Te)),active:()=>i.get().open,exiting:()=>!i.get().open&&i.get().mounted,modal:ge.consumeOutsidePress,blocking:typeof e.blocking=="function"?e.blocking(ge):e.blocking,outsidePress:e.outsidePress,shield:e.shield,component:n.owner?.component,id:n.owner?.id,el:k,covers:U=>I.contains(U),contains:(U,te)=>k.contains(U)&&!Ie(U,te)||Ve.some(Ae=>Ae.contains(U))||(n.contains?n.contains(U,te):!!n.trigger()?.contains(U)),overBackdrop:(U,te)=>a&&!!s?.backdrop&&!Ka({x:U,y:te},s.backdrop.getBoundingClientRect())&&Ka({x:U,y:te},k.getBoundingClientRect()),returnTarget:W,onOutsidePress:U=>{const te=U.composedPath()[0];n.close("outside-press",{event:U,focus:u0({type:U.type,focusable:!!te?.closest?.(m0),consumed:ge.consumeOutsidePress})})},takesEscape:n.takesEscape,onEscape:U=>{U.preventDefault(),n.onEscape?n.onEscape(U):n.close("escape-key",{event:U,focus:!0})},onBlur:Ce==="never"?void 0:Ce==="always"?U=>n.close("window-blur",{event:U,focus:!1}):(U=>setTimeout(()=>{const te=Lf(k)??k.ownerDocument.activeElement;te?.tagName==="IFRAME"&&!k.contains(te)&&n.close("focus-out",{event:U,focus:!1})}))};o=M,Nf.set(M,[k,...Me?[Me]:[]]),ce.push(gg(M)),Za.set(M,{inside:U=>U.contains(k)||!!Te&&U.contains(Te),again:()=>{const U=Ot();ve();for(const te of[I,Me])try{te?.hidePopover()}catch{}Q(),U&&U!==Ot()&&U.focus({preventScroll:!0})}}),ge.inertAndLock&&ra.add(M);for(const U of[n.onShow,re.onShow]){const te=U?.(M);te&&ce.push(te)}let z,J,ne;const $=()=>{const U=[k,...s?.backdrop?[s.backdrop]:[],...Ve];Te&&e.keepTrigger&&U.push(Te);for(const Ae of Os())Ae!==M&&Ff(Ae,M)&&U.push(...Nf.get(Ae)??[]);z=Sg(k.ownerDocument,k);const te=Fg(U);M.keep=te.keep,l=J=te},_e=()=>{ne?.(),J?.(),z?.(),l===J&&(l=void 0),J=z=M.keep=void 0};ge.inertAndLock&&(ne=yg(()=>{if(ne=void 0,!i.get().open)return;const U=Ot();$(),t()==="trap"&&U&&!ia(U)&&(d=!0,Pe(re.initialFocus,re.chosenFocus))})),P=()=>{const U=f?Yc(!1):n.modal();M.modal=U.consumeOutsidePress,M.blocking=typeof e.blocking=="function"?e.blocking(U):e.blocking,U.inertAndLock?ra.add(M):ra.delete(M),U.inertAndLock&&!ge.inertAndLock&&i.get().open?$():!U.inertAndLock&&ge.inertAndLock&&_e(),ge=U},ce.push(_e,()=>P=void 0);const pe=new Set(Os());for(let U=M.parent;U;U=U.parent)pe.add(U);pe.delete(M);for(const U of pe)if(U.keep&&Ff(M,U))for(const te of[k,...Me?[Me]:[]])ce.push(U.keep(te));if(t()==="flow"&&e.dismissOnFocusLoss){let U;ce.push(Ht(k.ownerDocument,"mousedown",te=>{U=te,y=!1,setTimeout(()=>{U===te&&(U=void 0)})},{capture:!0}),Ht(k.ownerDocument,"focusin",te=>{y=!1;const Ae=Lf(k)??te.target;!i.get().open||vo(M,Ae)||U&&M.contains(Ae,U)||n.close("focus-out",{event:te,focus:!1})}),Ht(k,"focusout",te=>{!y||te.relatedTarget||setTimeout(()=>{const Ae=Ot(k.ownerDocument);i.get().open&&!(Ae&&vo(M,Ae))&&n.close("focus-out",{event:te,focus:!1})})}))}if(ce.push(Qg(k,()=>t()==="trap")),e.closeWatcher){const U=v0(te=>n.close("back",{event:te,focus:!0}));U&&(u=U,ce.push(()=>{U(),u===U&&(u=void 0)}))}const Ee=U=>{const te=U.target,Ae=U.submitter;(Ae?.getAttribute("formmethod")??te.getAttribute("method"))?.toLowerCase()!=="dialog"||Ls(te)!==M||(U.preventDefault(),n.close("close-press",{event:U,focus:!0,returnValue:Ae?.value||void 0}))};k.addEventListener("submit",Ee),ce.push(()=>k.removeEventListener("submit",Ee)),i.get().open&&!d&&t()==="trap"&&$a()&&(d=!0);const Oe=Os().filter(U=>U!==M&&Za.get(U)?.inside(k));for(const U of Oe){const te=Za.get(U);Oe.some(ke=>ke!==U&&ke.el instanceof HTMLElement&&te.inside(ke.el))||te.again()}return queueMicrotask(()=>Pe(re.initialFocus,re.chosenFocus)),()=>{if(ce.forEach(U=>U()),o===M&&(o=void 0),!i.get().mounted&&!re.inline)try{I.hidePopover()}catch{}}}function Q(k=!1){if(!r||s)return;const{el:re,config:be}=r;s={el:re,cleanup:()=>{},backdrop:be.backdrop?.()},s.cleanup=He(re,be,k)}function de(k,re=!1){if(k.removeAttribute("hidden"),re)return ja(k);k.setAttribute("popover","manual");try{k.showPopover()}catch{}return!Hc()&&!k.style.zIndex&&(k.style.zIndex="2147483000"),ja(k)}function Le(k){if(!i.get().mounted)try{k.hidePopover()}catch{}}function ve(){if(!s)return;const{cleanup:k}=s;s=void 0,k()}function We(k){if(y=k.key==="Tab",k.key==="Escape"&&o)return mg(o,k);const re=s?.el;if(k.key!=="Tab"||!re)return;const be=t();if(be==="native")return;if(be==="close")return n.close("focus-out",{event:k,focus:!1});const ce=Xr(re),Te=Wc(re),I=Te[0],Ye=Te.at(-1),Me=Ot(),ge=!I||Me===I||Me===re,Ce=!Ye||Me===Ye,Ve=be==="trap"?Kg(ce,re):[];if(Ve.length){const w=[...Ve,...ce.filter(_e=>!Ve.includes(_e))],M=w.indexOf(Me),z=Me===re?w.at(k.shiftKey?-1:0):w.at((M+(k.shiftKey?-1:1))%w.length),J=Ve.includes(Me)||!!z&&Ve.includes(z),ne=Me?.shadowRoot,$=!k.shiftKey&&!!ne&&Xr(ne).length>0;if(Me!==re&&(M<0||!J||$))return;k.preventDefault(),z?.focus({preventScroll:!0});return}if(be==="trap"){if(k.shiftKey?ge:Ce){k.preventDefault(),((k.shiftKey?Ye:I)??re).focus({preventScroll:!0});return}const w=ce.indexOf(Me),M=w<0?void 0:ce[w+(k.shiftKey?-1:1)],z=M&&!M.checked?Vh(M):[];if(z.some(J=>J.checked)&&!z.includes(Me)){k.preventDefault(),M?.focus({preventScroll:!0});return}setTimeout(()=>{const J=Ot(re.ownerDocument);s?.el===re&&!(J&&(kn(re,J)||o&&vo(o,J)))&&((k.shiftKey?Ye:I)??re).focus({preventScroll:!0})});return}const Ie=n.trigger()??(v?.isConnected?v:void 0);if(Ie){if(k.shiftKey&&ge)k.preventDefault(),Ie.focus({preventScroll:!0});else if(!k.shiftKey&&Ce){const w=Zg(Ie,re);if(!w)return;k.preventDefault(),w.focus()}}}return{bind(k,re={}){let be=!1;const ce=nu(k),Te=()=>{r={el:k,config:re},i.get().mounted&&(s&&s.el!==k&&ve(),Q(!0))};return k.isConnected?Te():queueMicrotask(()=>{!be&&k.isConnected&&Te()}),()=>{be=!0;const I=n.finalFocus?.()??"trigger";if(ce(),r?.el===k&&(r=void 0,s?.el===k)){const Ye=Ot(),Me=i.get().open&&e.movesFocus&&!f&&(!Ye||Ye===k.ownerDocument.body||kn(k,Ye)),ge=T;if(ve(),Me){const Ce=x;x=void 0,queueMicrotask(()=>{!r&&!k.isConnected&&$a()&&le(k,ge,!0,Ce,I)})}}}},keydown:We,triggerKeydown(k){const re=s?.el;k.key!=="Tab"||k.shiftKey||!re||!i.get().open||t()==="flow"&&(k.preventDefault(),(Wc(re)[0]??re).focus({preventScroll:!0}))},opening(k,re){h=k,g=re?.type==="pointerdown",_=re?.type==="keydown"},opener:()=>h,observe(k){G=k},requestClose:(k,re)=>n.close(k,{event:re,focus:!0}),returnFocus(k){m=k},initialFocus:Pe,place:()=>b?.(),checkPlacement:()=>S?.(),updateModal:()=>P?.(),layer:()=>o,element:()=>s?.el,mountedAs:X,backdrop(k){if(!s||s.backdrop===k)return()=>{};const{el:re}=s,be=r?.config.host?.()??re,ce=!!r?.config.inline;s.backdrop=k;const Te=de(k,ce),I=Ot();if(!ce)try{be.hidePopover(),be.showPopover()}catch{}I&&I!==Ot()&&I.focus({preventScroll:!0});const Ye=o?.keep?.(k);return()=>{Ye?.(),Te(),s?.backdrop===k&&(s.backdrop=void 0),Le(k)}}}}function x0(n){if(n!==null)return n==="false"?!1:n==="pointer"||n==="trap-focus"?n:!0}var M0=["escape-key","outside-press","focus-out","window-blur","back","swipe"];function qh(n){return M0.includes(n)}var y0=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),Oi;function jh(n,e){if(Oi==="agent")return Oi;if(y0.has(n))return"programmatic";if(e){const t=e();return t==="programmatic"&&Oi?Oi:t}return Oi??"programmatic"}function iu(n,e){const t=Oi;Oi=n;try{return e()}finally{Oi=t}}function S0(n,e,t=!0){if(!t)return{...n,source:e};let i=!1;return{...n,source:e,cancel:()=>{i=!0},get canceled(){return i}}}function $h(n,e={}){const t=()=>n().dismissible!==!1,i=(r,s)=>n().onDismissAttempt?.({reason:r,event:s});return{allows(r,s){const o=e.refusal?.(r)??(qh(r)&&!t()?"attempt":void 0);return o?(o==="attempt"&&r!=="focus-out"&&r!=="window-blur"&&(i(r,s),e.refused?.(r)),!1):!0},sheet:{dismissible:t,onDismissAttempt:r=>i("swipe",r)}}}function jr(n,e){const t=[...n.parts()].filter(i=>i.slot===e&&!!i.el?.isConnected);return Yg(t).map(({el:i,key:r,props:s})=>({el:i,key:r,props:s}))}var sa=new Set,ks=!1;function Kh(n){sa.add(n),ks||(ks=!0,queueMicrotask(ru))}function ru(){ks=!1;try{for(const n of sa)sa.delete(n),n()}finally{sa.size&&!ks&&(ks=!0,queueMicrotask(ru))}}var _a=new WeakSet;function Hi(n,e){return Object.is(n,e)?!0:!Array.isArray(n)||!Array.isArray(e)||n.length!==e.length||_a.has(n)||_a.has(e)?!1:n.every((t,i)=>Object.is(t,e[i]))}var Of=n=>{if(typeof n!="object"||n===null)return!1;const e=Object.getPrototypeOf(n);return e===Object.prototype||e===null};function Zh(n,e){return qc(n,e,void 0)}function qc(n,e,t){if(Object.is(n,e))return!0;const i=Array.isArray(n)&&Array.isArray(e);if(!i&&!(Of(n)&&Of(e)))return!1;if(t){for(let s=0;s<t.length;s+=2)if(t[s]===n&&t[s+1]===e)return!0}const r=t??[];r.push(n,e);try{if(i){const c=n,l=e;if(c.length!==l.length||_a.has(c)||_a.has(l))return!1;for(let u=0;u<c.length;u++)if(!qc(c[u],l[u],r))return!1;return!0}const s=n,o=e,a=Object.keys(s);if(a.length!==Object.keys(o).length)return!1;for(const c of a)if(!(c in o)||!qc(s[c],o[c],r))return!1;return!0}finally{r.length-=2}}function b0(n,e){let t=n,i,r,s=!1,o;const a=new Set,c=new Map;let l;const u={state:n,renders:0,writes:0,touch:()=>p([],t,!1,!1),skipping:c},h={get(){return o??d()},set(g,_=!1){if(i&&!_&&!s){const y=d();if(y!==t){const x={...y};for(const D in g)delete x[D];h.set(x,!0)}}let m;for(const y in g)Hi(t[y],g[y])||(m??=[]).push(y);if(!m)return;const f=t;t={...t,...g},u.state=t;let v=e.length>0;if(v){for(let y=0;y<m.length;y++)if(!e.includes(m[y])){v=!1;break}}p(m,f,v,_)},subscribe(g){return a.add(g),()=>{a.delete(g)}},setFanout(g){l=g},follow(g){i=g},view(g,_){const m=o;o=g;try{return _()}finally{o=m}}};function d(){if(!i||s)return t;s=!0;let g;try{g=i(t)}finally{s=!1}if(!g)return t;if(r?.state===t&&r.over===g)return r.result;let _=t;for(const m in g)if(!Hi(t[m],g[m])){_={...t,...g};break}return r={state:t,over:g,result:_},_}function p(g,_,m,f){m||u.renders++,f||u.writes++;for(const v of a)v(m,f,g);for(const[v,y]of c){let x=!g.length;if(!x){for(let D=0;D<g.length;D++)if(!Object.hasOwn(v,g[D])){x=!0;break}}if(x)for(const D of y)D(m,f,g)}l?.(g,_,m,f)}return hr.set(h,u),h}var hr=new WeakMap;function E0(n,e,t){return w0(hr.get(n).skipping,e,t)}function w0(n,e,t){let i=n.get(e);return i||n.set(e,i=new Set),i.add(t),()=>{i.delete(t),!i.size&&n.get(e)===i&&n.delete(e)}}var _o=n=>hr.get(n).state,Jh=n=>hr.get(n).renders,T0=(n,e)=>{hr.set(n,hr.get(e))},A0=n=>hr.get(n).touch(),C0=Object.freeze({}),R0=Object.freeze({}),Bs=Symbol(),vr=n=>n.owner,ci=n=>vr(n).slots[n.slot],P0=class{slot;key;mapKey;id;store;props;el=void 0;owner;leases=0;constructor(n,e,t,i,r,s,o){this.slot=n,this.key=e,this.mapKey=t,this.id=i,this.store=r,this.props=s,this.owner=o}get api(){return this.owner.api}},L0=class{id;key;props;[Bs];constructor(n,e){this.id=n.id,this.key=n.key,this.props=e,this[Bs]=n}get api(){return ou(this[Bs])}},D0=class{el;id;key;props;store;#e;constructor(n,e){this.el=n.el,this.id=n.id,this.key=n.key,this.props=e,this.store=n.store,this.#e=n}get api(){return ou(this.#e)}};function Zs(n,e){const t=n;if(t.owner.sleeping)return new L0(t,e);const i=t.view;if(i&&i.props===e&&i.api===n.api)return i;const r={id:n.id,key:n.key,props:e,api:n.api};return e===n.props&&(t.view=r),r}var kf=(n,e=n.props)=>vr(n).sleeping?new D0(n,e):{el:n.el,id:n.id,key:n.key,props:e,store:n.store,api:n.api};function Qh(n){n.dropped&&!n.owner.parts.has(n.mapKey)&&(su(n),n.dropped=!1),n.leases++;let e=!0;return()=>{if(!e||(e=!1,--n.leases))return;const{owner:t}=n;t.released?t.released.push(n):(t.released=[n],queueMicrotask(()=>ep(t)))}}function I0(n){const{owner:e}=n;e.released?e.released.push(n):(e.released=[n],queueMicrotask(()=>ep(e)))}function ep(n){const e=n.released;if(e){n.released=void 0;for(let t=0;t<e.length;t++){const i=e[t];if(!i.leases&&n.parts.get(i.mapKey)===i){n.parts.delete(i.mapKey);const r=n.keyed.get(i.slot);r===i?n.keyed.delete(i.slot):r instanceof Map&&r.get(i.key)===i&&r.delete(i.key),i.dropped=!0}}}}function ts(n){const{parts:e}=n;if(n.unordered){n.unordered=!1;let t=0,i=!0;for(const r of e.values()){if(r.rank<t){i=!1;break}t=r.rank}if(!i){const r=[...e.values()].sort((s,o)=>s.rank-o.rank);e.clear();for(const s of r)e.set(s.mapKey,s)}}return e}function su(n){const{owner:e}=n,{parts:t,keyed:i}=e;n.rank=++e.rank,t.set(n.mapKey,n);const r=i.get(n.slot);if(!r)i.set(n.slot,n);else if(r instanceof Map)r.set(n.key,n);else if(r.key===n.key)i.set(n.slot,n);else{const s=new Map;s.set(r.key,r),s.set(n.key,n),i.set(n.slot,s)}}function jc(n,e=n.props,t=n.store.get()){const i=vr(n),r=i.slots[n.slot],s=r.role,o=r.attrs||typeof s=="function"||Bc?Zs(n,e):void 0,a=r.attrs?.(t,o),c=typeof s=="function"?s(t,o):s;if(a){const d=Hs.get(r);d===void 0?Hs.set(r,("hidden"in a?au:0)|("id"in a?zs:0)):!(d&zs)&&"id"in a&&Hs.set(r,d|zs)}const l=e.id;n.made=l===void 0||a?.id!==l?a?.id??null:void 0;const u=i.slotNames[n.slot]??(i.slotNames[n.slot]=n.slot==="root"?i.name:`${i.name}-${n.slot}`),h=s===void 0?{"data-slot":u,...a}:{"data-slot":u,role:c,...a};return s!==void 0&&(h.role=c),j0(n,h)}var U0=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function N0(n,e){let t;for(const i in n)n[i]!==void 0&&U0.has(i)&&e(i)&&((t??={...n})[i]=void 0);return t??n}function Bf(n,e=n.props,t=n.store.get()){const i=ci(n).state;return i?i(t,Zs(n,e)):C0}function $c(n,e=n.props,t=n.store.get()){const i=ci(n).present;return i?i(t,Zs(n,e)):!0}var F0=n=>ci(n).direct?.names,O0=(n,e=n.props)=>ci(n).selects?.selection(n,e)??"",k0={};function B0(n,e,t=n.props){const i=ci(n).selects,r=Qh(n),s=i?i.subscribe(n,e,t):E0(n.store,k0,e);return()=>{r(),s()}}function tp(n){const e=n,t=ci(n);if(e.handlersFor===t&&e.handlers)return e.handlers;const{on:i,press:r}=t;if(!i&&typeof r!="function")return e.handlersFor=t,e.handlers=R0;const s={};for(const o in i){const a=i[o];s[o]=c=>{c.defaultPrevented||ev(c)||a(c,kf(n))}}return typeof r=="function"&&!s.click&&(s.click=o=>{o.defaultPrevented||(e.owner.sleeping?.wake(),r(kf(n),o))}),e.handlersFor=t,e.handlers=s}function np(n,e){n.props!==e&&(n.props=e,ip(n))}function z0(n,e){const t=n[Bs];if(!t)return;let i;for(const r of ts(t.owner).values())if(r.slot===e){if(r.el?.isConnected)return r.key;i??=r.key}return i}var H0=n=>ts(vr(n)).values();function V0(n,e,t){for(const i of ts(vr(n)).values())if(i.slot===e&&i.key!==t&&i.el?.isConnected)return i.key}function G0(n,e){const t=n[Bs];if(!t)return;let i;for(const r of ts(t.owner).values())if(r.slot===e){if(r.el?.isConnected)return r.props;i??=r.props}return i??{}}function ip(n){n.propsListeners?.forEach(e=>e())}function ou(n){return vr(n).sleeping?.wake(),n.api}function W0(n,e){const t=n.propsListeners??=new Set;return t.add(e),()=>{t.delete(e)}}var au=1,zs=2,Hs=new WeakMap,zf=new WeakMap;function X0(n){let e=zf.get(n);return e||(e=new Set(n),zf.set(n,e)),e}function Y0(n){const e=ci(n);let t=Hs.get(e);if(t===void 0){const i=e.attrs?.(n.store.get(),Zs(n,n.props));t=i?("hidden"in i?au:0)|("id"in i?zs:0):0,Hs.set(e,t)}return t}function q0(n,e,t={by:"core"}){const i=n,{owner:r}=i,s=n.el?i:r.parts.get(i.mapKey);s?!n.el&&s===i&&i.rank!==r.rank&&(i.rank=++r.rank,r.unordered=!0):su(i);const o=ci(n),a={};n.el=e,i.binding=a;const c=[Qh(i)],l=Y0(n);if(l&au&&Uh(e.ownerDocument),(t.by==="core"||t.attaches!=="all")&&(o.on||typeof o.press=="function")){const d=t.by==="framework"&&t.attaches!=="all"?X0(t.attaches):void 0;let p=t.by==="core";if(d){for(const g in o.on)if(!d.has(g)){p=!0;break}!p&&typeof o.press=="function"&&!d.has("click")&&(p=!0)}if(p){const g=tp(n);for(const _ in g)(!d||!d.has(_))&&c.push(Ht(e,_,g[_]))}}o.live&&c.push(o.live.attach(n,e)),t.by==="framework"&&o.direct&&c.push(o.direct.attach(n,e));const u=o.asleep?.(e,n);u&&c.push(u);const{sleeping:h}=r;if(h&&o.bind){const d=()=>{const p=o.bind?.(e,n);p&&c.push(p)};h.binds.add(d),c.push(()=>h.binds.delete(d))}else if(o.bind){const d=o.bind(e,n);d&&c.push(d)}return l&zs&&typeof MutationObserver<"u"&&c.push(K0(i,e)),()=>{for(let d=0;d<c.length;d++)c[d]();i.binding===a&&(n.el=i.binding=void 0,i.own!==void 0&&xa(i))}}function rp(n,e){const t=n;if(t.ref)return t.ref;let i=null,r=()=>{};return t.ref=s=>{s!==i&&(r(),i=s,r=s?q0(n,s,e):()=>{})}}var Hf=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],sp=n=>ci(n).attrs?.(n.store.get(),Zs(n,{...n.props,id:void 0})).id;function j0(n,e){const{owner:t}=n;if(!t.named?.size||!Hf.some(s=>e[s]))return e;const i=$0(t,n.store);if(!i.size)return e;const r={...e};for(const s of Hf){const o=r[s];o&&(r[s]=o.split(" ").map(a=>i.get(a)??a).join(" "))}return r}function $0(n,e){const t=Jh(e);if(n.aliases?.version===t)return n.aliases.map;const i=new Map;for(const r of n.named){const s=sp(r);s!==void 0&&s!==r.own&&i.set(s,r.own)}return n.aliases={version:t,map:i},i}function K0(n,e){const t=op(e);(n.own!==void 0||t&&t!==n.made)&&xa(n);const i=or.get(e);i?i instanceof Set?i.add(n):i!==n&&or.set(e,new Set([i,n])):(or.set(e,n),J0().observe(e,Z0)),Vf++;let r=!0;return()=>{if(!r)return;r=!1;const s=or.get(e);s===n?or.delete(e):s instanceof Set&&(s.delete(n),s.size||or.delete(e)),!--Vf&&$r&&($r.disconnect(),$r=void 0)}}var Z0={attributeFilter:["id"]},or=new WeakMap,$r,Vf=0;function J0(){return $r||($r=new MutationObserver(n=>{for(const{target:e}of n){const t=or.get(e);if(t instanceof Set)for(const i of t)xa(i);else t&&xa(t)}})),$r}function xa(n){const{owner:e}=n;e.unread||(e.unread=new Set,Kh(()=>Q0(e,n.store))),e.unread.add(n)}function Q0(n,e){const t=n.unread;n.unread=void 0;let i=n.renamed===!0;n.renamed=void 0;for(const r of t)i=cp(r,r.el&&op(r.el))||i;i&&A0(e)}function op(n){const e=n.id;return e&&typeof e=="object"?n.getAttribute("id"):e}function ap(n,e){n.el||typeof e!="string"||!ci(n).attrs||cp(n,e)&&(vr(n).renamed=!0)}function cp(n,e){const t=sp(n),i=e&&e!==t?e:void 0;if(i===n.own)return!1;const{owner:r}=n;return n.own=i,r.named??=new Set,i===void 0?r.named.delete(n):r.named.add(n),r.aliases=void 0,t!==void 0}function ev(n){return(n.type==="keydown"||n.type==="keyup")&&(typeof n.key!="string"||$l(n))}var tv=new WeakMap;function nv(n){return tv.get(n)?.()}var iv=[["button","button"],["a[href]","link"],["input[type=checkbox][switch]","switch"],["input[type=checkbox]","checkbox"],["input[type=radio]","radio"],["input[type=range]","slider"],["dialog","dialog"],["h1, h2, h3, h4, h5, h6","heading"]],rv=new Set(["button","cell","checkbox","columnheader","gridcell","heading","link","menuitem","menuitemcheckbox","menuitemradio","option","radio","row","rowheader","switch","tab","treeitem"]);function sv(n){const e=n.getAttribute("role")?.trim().split(/\s+/)[0];return e||(iv.find(([t])=>n.matches(t))?.[1]??"")}function Gf(n){if(n.hasAttribute("hidden")||n.getAttribute("aria-hidden")==="true")return!0;const e=n.ownerDocument.defaultView?.getComputedStyle(n);return e?.display==="none"||e?.visibility==="hidden"}function ov(n,e){return n.getRootNode().getElementById?.(e)??null}function lp(n){return(n.getAttribute("aria-labelledby")??"").split(/\s+/).map(e=>e&&ov(n,e)).filter(e=>!!e).map(e=>e.getAttribute("aria-label")??Js(e,!0)).join(" ")}function up(n){if(n.localName==="img")return n.getAttribute("alt")??"";if(n.localName==="fieldset"){const e=[...n.children].find(t=>t.localName==="legend");return e?Js(e):""}return n.localName!=="svg"?"":[...n.children].find(e=>e.localName==="title")?.textContent??""}function av(n,e,t){if(n.matches("input, select, textarea"))return"";const i=!e&&lp(n)||n.getAttribute("aria-label")?.trim()||up(n);if(i)return` ${i} `;if(n.localName==="svg")return"";const r=Js(n,e,t),s=n.getAttribute("title");return r||(s?` ${s} `:"")}function Js(n,e=!1,t){let i="";for(const r of n.childNodes)if(r.nodeType===Node.TEXT_NODE)i+=r.nodeValue;else if(r.nodeType===Node.ELEMENT_NODE){if(t??=Gf(n),!t&&Gf(r))continue;const s=av(r,e,t);i+=cv(r,s)?` ${s} `:s}return i}function cv(n,e){const t=n.ownerDocument.defaultView?.getComputedStyle(n).display;return!!t&&t!=="inline"&&(!t.startsWith("inline")||!!e.trim())}var lv=n=>n.replace(/\s+/g," ").trim();function uv(n){const e=n.labels;return e&&typeof e.item=="function"?[...e]:[]}var Kc=n=>uv(n).map(e=>Js(e)).join(" "),fp=[lp,n=>n.getAttribute("aria-label")??"",Kc,up,n=>rv.has(sv(n))?Js(n):"",n=>n.getAttribute("title")??""];[...fp.filter(n=>n!==Kc)];function fv(n,e){for(const t of e){const i=lv(t(n));if(i)return i}return""}function dv(n){return fv(n,fp)}function dp(n){const{store:e,preset:t}=n;function i(r,s,o){if(s.disabled)return;const a=a0(o);if(!e.get().open)return n.control.show({event:o,by:a,reason:"trigger-press",trigger:r,payload:s.payload});const c=e.get().trigger;if(c!==null&&c!==r)return n.control.takeOver({trigger:r,payload:s.payload,reason:"trigger-press",event:o});if(n.popup.opener()==="hover")return n.control.show({event:o,by:a});n.control.hide({reason:"trigger-press",event:o})}return{press:i,keydown(r,s,o,a){return s.tagName==="BUTTON"||r.key!=="Enter"&&r.key!==" "?!1:(r.preventDefault(),i(o,a,r),!0)},contains:(r,s)=>!!s&&jr(n,n.triggerSlot).some(({el:o,props:a})=>o.contains(r)&&!a.disabled),initialFocus(r,s="auto",o){if(s!=="none"){if(s==="content")return r;if(s==="auto"){const a=Wc(r)[0],c=a&&nv(a);return o?.()??(c&&kn(r,c)?c:a)??r}return typeof s=="function"?s()??r:typeof s=="string"?r.querySelector(s)??r:Zt&&s instanceof HTMLElement?s:r}},contentAttrs:(r,s,o)=>({"aria-labelledby":o?r.titled?`${s}-title`:r.named?void 0:`${s}-trigger`:void 0,"aria-describedby":r.described?`${s}-description`:void 0,"aria-modal":(o==="dialog"||o==="alertdialog")&&r.modal===!0?"true":void 0,"data-presentation":t.presentation&&r.presentation}),triggerAttrs(r,s,o,a,c){const l=c==="menu"||c==="listbox"?c:c&&"dialog";return{...Wh(r,s,l??"",o,n.firstTrigger()),"aria-haspopup":l,type:"button",...Xh(a)}}}}var hv=n=>n&&dv(n)||void 0;function hp(n){return{contentAttrs:(e,t)=>({"aria-labelledby":e.titled!==!1?`${t}-title`:void 0,"aria-label":e.titled===!1?hv(n.triggerElement()):void 0,"aria-modal":e.modal===!0?"true":void 0})}}var Wf=new Map;function Xf(n,e){const t=`${n}-${e}`;let i=Wf.get(t);return i||(i=[`[data-slot="${t}"]`,`[data-slot="${n}-backdrop"]`],Wf.set(t,i)),i}var cu={prepare(n,e){const t=Xf(n,e);ql(()=>Uf(t))},prepareClient(n,e){Uf(Xf(n,e))},bind(n){Yh(n.ownerDocument,[`[data-slot="${n.getAttribute("data-slot")}"]`])}};function pp(n,e){return{opening(t,i,r){const s={trigger:n.get().trigger,payload:n.get().payload};return t!==void 0&&n.set({trigger:t}),e(i,r),()=>n.set(s)},handOver(t,i,r){n.set({trigger:t}),e(i,r)},reopening(t,i){return"payload"in t&&e(t.payload,i)}}}var mp,Yf=()=>mp??=Eh(()=>import("./eva-sheet-presentation-CUJuvY6y.js"),__vite__mapDeps([0,1])),gp=n=>Zt&&typeof matchMedia=="function"&&matchMedia(n).matches;function pv(){return gp("(max-width: 640px) and (pointer: coarse)")}function mv(n,e,t,i,r){const s=()=>{const c=t();return c==="sheet"||c==="auto"&&pv()?"sheet":i},o=()=>n.set({presentation:s()}),a=t();return a==="sheet"&&o(),Zt&&!mp&&(a==="sheet"||a==="auto"&&gp("(pointer: coarse)"))&&(window.requestIdleCallback??setTimeout)(()=>Yf().then(c=>c.prepareVariables())),{open:o,resolve:s,bind(c,l){const u=e();if(t()==="auto"&&u.opener()==="initial"&&n.get().open&&queueMicrotask(o),n.get().presentation!=="sheet")return u.bind(c,l);let h,d=!1;const p=()=>c.hidden||(c.hidden=!0),g=new MutationObserver(p),_=f=>{g.disconnect(),d||(h=f())};Yf().then(({presentSheet:f})=>_(()=>f(c,u,{...r?.sheet,...l})),()=>_(()=>u.bind(c,l))),p(),g.observe(c,{attributeFilter:["hidden"]});const m=nu(c);return()=>{d=!0,g.disconnect(),m(),h?.()}}}}function gv(n,e){const t=n.preset.behavior==="dialog";return t&&n.store.set({presentation:"dialog"}),mv(n.store,()=>n.popup,()=>n.rules?.presentation?n.rules.presentation():n.options().presentation,t?"dialog":"popover",e)}var vv={payload:pp,behavior:"dialog",role:"dialog",dismissal:$h,modal:!0,presentation:gv,press:dp,triggerName:hp,resetStyles:cu},_v={payload:pp,behavior:"dialog",role:"alertdialog",dismissal:$h,press:dp,triggerName:hp,resetStyles:cu},Ja=new WeakMap;function vp(n,e){const t=Ja.get(n);if(t)return void t.push(e);const i=[e];Ja.set(n,i),Kh(()=>{Ja.delete(n);const r={};for(const s of i)s(r);n.set(r)})}function _p(n,e,{now:t=!1}={}){const i=r=>t?n.set({[e]:r}):vp(n,s=>s[e]=r);return i(!0),()=>i(!1)}function xv(n,e){vp(n,t=>{t[e]===void 0&&n.get()[e]===null&&(t[e]=!1)})}function Mv(n,e,t,i,r){n.press?.keydown(e,t,i,r)||n.focus?.keydown(e)||n.popup.triggerKeydown(e)}function yv(n,e,t,i){const{preset:r,control:s,contentProps:o,triggerElement:a,element:c,popup:l,press:u,rules:h,presentation:d}=e,{placement:p}=r;r.resetStyles?.bind(n);const g=!!o(t).inline;return(d??l).bind(n,{inline:g,anchor:()=>s.anchor()??p?.anchor(n,o().anchor,a),position:p&&!g?()=>p.options(o(t),{side:r.side,align:"center"},c("arrow")):void 0,rendered:i,initialFocus:u&&(()=>u.initialFocus(l.element(),o().initialFocus,h?.preferredFocus)),chosenFocus:u&&(()=>(o().initialFocus??"auto")!=="auto"),backdrop:()=>c("backdrop"),...h?.bind?.()})}function xp(n,e,t){return n.get().trigger===null&&n.set({trigger:e}),()=>{n.get().trigger===e&&!n.get().open&&n.set({trigger:t?.(e)??null})}}function Sv(n){return n({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value"},state:(e,{key:t,props:i})=>({open:e.open&&(e.trigger===null||e.trigger===t),disabled:!!i.disabled}),attrs:(e,{id:t,key:i,props:r,api:s})=>{const{press:o,focus:a,role:c}=s.internal;return(o??a)?.triggerAttrs(e,t,i,r,c)??{}},on:{pointerenter:(e,{api:t,key:i,props:r})=>!r.disabled&&t.internal.hover?.enter(e,i,r.payload),pointerleave:(e,{api:t})=>t.internal.hover?.leave(e),focusin:(e,{api:t,key:i,props:r})=>!r.disabled&&t.internal.focus?.enter(i,r.payload,e),focusout:(e,{api:t})=>t.internal.focus?.leave(e),keydown:(e,{api:t,el:i,key:r,props:s})=>i&&Mv(t.internal,e,i,r,s)},press:({api:e,key:t,props:i},r)=>e.internal.press?.press(t,i,r),bind(e,{api:t,key:i,id:r,store:s}){const o=xp(s,i,t.internal.nextTrigger);return s.get().trigger===i&&!e.hasAttribute("id")&&(e.id=`${r}-trigger`),o}})}function bv(n){return n({present:e=>e.presentation==="sheet"})}function Ev(n){return n({attrs:(e,{id:t})=>({id:`${t}-title`}),bind:(e,{store:t})=>_p(t,"titled",{now:!0})})}function wv(n){return n({attrs:(e,{id:t})=>({id:`${t}-description`}),bind:(e,{store:t})=>_p(t,"described",{now:!0})})}function Tv(n,e){if(n==null)return"";if(typeof n=="string")return n;if(typeof n=="object"){const t=n.value??n.id;if(t!=null&&typeof t!="object")return String(t)}return String(n)}var Ma={},Ss=new Set,Av=new WeakMap;function Cv(n,e,t,i){ql(()=>{let r,s,o;if(Ma.add)r=Ma.add(n,e,t,i);else if(typeof document<"u"&&(Ss.add(s=new WeakRef(n)),o={parts:e,definition:t,options:i},Av.set(n,o),Ss.size%1e3===0))for(const a of Ss)a.deref()||Ss.delete(a);return()=>{(r??o?.unwatch)?.(),r=void 0,o&&(o.unwatch=void 0),s&&(Ss.delete(s),s=void 0)}})}function Rv(n){const e=n.slots(c=>c),t=Object.values(e).some(c=>Object.values(c.props??{}).some(l=>(typeof l=="object"?l.kind:l)==="key")),i=n.name,r=n.label??i,s={};for(const c in e)s[c]=c==="root"?i:`${i}-${c}`;const o=c=>{let l=c;const u=c.id,h=n.state(l),d=n.sync?.(l),p=d?{...h,...d}:h,g=b0(p,n.live??Pv);let _,m;const f=e;let v;function y(C){v?.has(C)||(v||(v=new Set,x.slots=Object.create(f)),v.add(C),Object.assign(x.slots,C.slots),X(),C.extend?.(P))}const x={name:i,label:r,slots:f,slotNames:s,parts:new Map,keyed:new Map,rank:0},{parts:D}=x;function T(C={}){return C.id??(C.value==null?"":String(C.value))}let A;function R(C,W={},oe=!1){const le=T(W),Pe=x.keyed.get(C);let He=Pe instanceof Map?Pe.get(le):Pe?.key===le?Pe:void 0;if(He){if(oe)return He}else{const Q=`${C}:${le}`;He=x.sleeping?new P0(C,le,Q,u,g,W,x):{slot:C,key:le,mapKey:Q,id:u,api:P,store:g,props:W,el:void 0,owner:x,leases:0},su(He),oe&&I0(He)}return He.props=W,ip(He),He}function b(C,W){if(W===void 0){for(const le of ts(x).values())if(le.slot===C&&le.el?.isConnected)return le.el;return}const oe=D.get(`${C}:${W}`)?.el;return oe?.isConnected?oe:void 0}const S={id:u,label:r,store:g,options:()=>l,onOptions:C=>{(m??=[]).push(C)},onDestroy:C=>{(_??=[]).push(C)},parts:()=>ts(x).values(),element:b,props:(C,W="")=>{const oe=A?.[C];return oe&&T(oe)===W?oe:D.get(`${C}:${W}`)?.props}};let P;function G(){if(P=n.api(S),t){const C=P.internal??={};C.keyOf??=W=>Tv(W)}x.api=P,Xm(S,P)}let H=!1;function X(){const{sleeping:C}=x;if(!(!C||H)){H=!0,Hm(K,G),x.sleeping=void 0;for(const W of[...C.binds])W()}}n.asleep?.(l)?x.sleeping={wake:X,binds:new Set}:G();let j=!1;const V=(C,W)=>qm(g,C,n.sync?.(C),W),K={types:void 0,name:i,id:u,get:g.get,subscribe:g.subscribe,get api(){return X(),P},part:R,use:y,preview(C){const W=V({...C,id:u},g.get()),oe=g.get();for(const le in W)if(!Hi(oe[le],W[le]))return{...oe,...W}},get derives(){return jm(g)},view(C,W,oe){const le=A;A=oe;try{return g.view(C,W)}finally{A=le}},setOptions(C){const W=_o(g);l=C.id===u?C:{...C,id:u},x.sleeping&&!n.asleep(l)&&X();const le=V(l,W);let Pe;{if(m)for(const Q of m)Pe=Q(l,le)??Pe;const He=_o(g)===W?le:V(l,_o(g));He&&iu(Pe,()=>g.set(He,!0))}},startState:C=>n.state({...C,id:u}),follow(C){let W,oe;const le=(Pe=_o(g),He)=>{if(He)return V({...He,id:u},Pe);if(j)return oe;const Q=C();return(W?.options!==Q||W.state!==Pe)&&(W={options:Q,state:Pe},oe=V({...Q,id:u},Pe)),oe};return g.follow(le),le},destroy(){j||(j=!0,Vm(K),_&&km(()=>{for(let C=0;C<_.length;C++)_[C]()}))}};return T0(K,g),Cv(K,D,n,S.options),K},a=c=>Bm(()=>o(c));return Object.defineProperty(a,"name",{value:i}),Object.assign(a,{options:n.options,slots:e})}var Pv=[],qf=new WeakMap;function Mp(n){let e=qf.get(n);if(!e){const{options:t,slots:i={}}=n;e={options:{debug:"boolean",...t},slots:Object.fromEntries(Object.entries(i).map(([r,s])=>[r,s.props??{}]))},qf.set(n,e)}return e}var xo=n=>Jh(n),Lv="Loading",Dv=1e3,yp=new WeakSet,Sp=n=>(yp.add(n),n),Iv=n=>!!n&&typeof n.then=="function"&&!yp.has(n),Uv=Symbol("canceled action");function Nv(n,e,t){const i=o=>{t.failed(o)},r=()=>iu(e,t.done);let s;try{s=n({source:e})}catch(o){return i(o)}if(s!==Uv){if(!Iv(s))return r();t.pending(!0),s.then(()=>{t.pending(!1),r()},o=>{t.pending(!1),i(o)})}}function Fv(n,e){const t=()=>{const o=n.options().pendingAnnouncement??Lv;Eh(async()=>{const{announce:a}=await import("./eva-announce-DJ4uzOKo.js");return{announce:a}},[]).then(({announce:a})=>r&&a(o),()=>{})};let i,r=!1;const s=n.store.subscribe(()=>{const o=e();o!==r&&(r=o,clearTimeout(i),o&&(i=setTimeout(t,Dv)))});n.onDestroy(()=>{r=!1,clearTimeout(i),s()})}var jf=new WeakMap;function Ov(n,e,t){const i=Math.max(0,e.layoutHeight-e.offsetTop-e.height);return Math.abs(e.height-e.layoutHeight)<=1&&jf.set(n,e.scale),e.scale>(jf.get(n)??1)+.01?0:Math.round(i)}function kv(n,e){const t=n.ownerDocument.defaultView,i=t?.visualViewport;if(!t||!i)return()=>{};let r=null;const s=c=>{const l=Ov(t,c),u=r!==null&&l!==r;r=l,u&&e?.before(),n.style.setProperty("--keyboard-inset",`${l}px`),n.style.setProperty("--visual-viewport-height",`${Math.round(c.height)}px`),l>0?n.setAttribute("data-keyboard",""):n.removeAttribute("data-keyboard"),u&&e?.after()},o=oa.get(t);s(o&&o.layoutHeight-o.offsetTop-o.height<=1?o:lu(t,i));const a=zv(t,i,s);return()=>{a(),n.style.removeProperty("--keyboard-inset"),n.style.removeProperty("--visual-viewport-height"),n.removeAttribute("data-keyboard")}}function lu(n,e){return{width:e.width,layoutHeight:n.innerHeight,height:e.height,offsetTop:e.offsetTop,scale:e.scale}}var Zc=new WeakMap;function Bv(n,e){const t=new Set,i=o=>{const a=lu(n,e);for(const c of t)c(a,o)};e.addEventListener("resize",i),e.addEventListener("scroll",i);const s={followers:t,stop:()=>{e.removeEventListener("resize",i),e.removeEventListener("scroll",i),Zc.delete(e)}};return Zc.set(e,s),s}function zv(n,e,t){const{followers:i,stop:r}=Zc.get(e)??Bv(n,e);return i.add(t),()=>{i.delete(t)&&!i.size&&r()}}var oa=new WeakMap;function Hv(n){const e=n?.visualViewport;!n||!e||oa.has(n)||(oa.set(n,lu(n,e)),setTimeout(()=>oa.delete(n)))}var Vv=n=>`${n[0].toUpperCase()}${n.slice(1)}`,Gv=(n,e)=>`on${Vv(n)}${e}`;function Wv(n,e){const{store:t,options:i}=n,r=new Map,s=new Map,o=new Map;return n.onOptions((a,c)=>{if(!c)return;let l;for(const[u,h]of r)u in c&&(Hi(c[u],h.value)&&(l=h.source),r.delete(u));return l}),(a,c,l)=>{if(o.has(a)&&Hi(o.get(a),c))return!1;const u=(s.get(a)??0)+1;s.set(a,u);const h=t.get()[a];if(Hi(h,c))return!1;const{reason:d,event:p}=l,g=S0(l,l.source??e(d,p));g.source;const _=i(),m=_[a]!==void 0,f=o.has(a),v=o.get(a);o.set(a,c);try{iu(g.source,()=>{const y=Gv(a,"Change"),x=_[y];if(typeof x=="function"){const T=Bc&&!!p?.defaultPrevented;x(c,g)}const D=s.get(a)!==u;!g.canceled&&!m&&!D&&t.set({[a]:c})})}finally{f?o.set(a,v):o.delete(a)}return g.canceled?(Ma.cancel?.(n.id,a,g.source),!1):(Ma.change?.(n.id,a,c,g,h),m&&r.set(a,{value:c,source:g.source}),!0)}}function $f(n,e,t,i){i.source??jh(i.reason),i.reason}var Ra=(n,e)=>jh(n,e&&(()=>Bh(e)));function Xv(){return tu(),Ra}function Yv(n,e=Xv()){return Wv(n,e)}function Kf(n,e){return Sp(Promise.resolve({reason:n,source:Ra(n,e)}))}function qv(n){const{popup:e,store:t,rules:i={}}=n,r="imperative",s="trigger-press";let o,a,c;e.observe(f=>{const v=f?void 0:a??{reason:r,source:"programmatic"};if(a=void 0,!!v)return o?.resolve(v),o=void 0,v}),n.onDestroy(()=>{o?.resolve({reason:"unmount",source:"programmatic"}),o=void 0});function l(f){if(!o){let v;o={promise:Sp(new Promise(x=>v=x)),resolve:v}}if(f&&!f.aborted){const v=()=>e.requestClose("imperative");f.addEventListener("abort",v,{once:!0}),o.promise.then(()=>f.removeEventListener("abort",v))}return o.promise}let u;const h=(f,v)=>{const y=u;u=f;try{return n.change(f,v)}finally{u=y}};function d(f={},v){return p(f,v).result}function p(f,v){const{event:y,signal:x}=f;if(x?.aborted)return{opened:!1,result:Kf(r)};const D=f.reason??(y?s:r),T=v??D,A={...f,reason:T,payloadReason:D};let R=!1;const b=(S=f.by??"imperative")=>{c=f.anchor;const P=n.payload?.opening(f.trigger,f.payload,{reason:D,event:y});return e.opening(S,y),R=h(!0,{reason:T,event:y}),R||P?.(),R};return t.get().open?(e.opener()==="hover"&&f.by!=="hover"&&e.opening(f.by??"imperative",y),f.trigger===void 0&&n.payload?.reopening(f,{reason:D})&&f.anchor&&(c=f.anchor),i.reopen?.(A,b),{opened:R,result:l(x)}):(i.open?i.open(A,b):b(),{opened:R,result:R?l(x):Kf(T,y)})}function g(f={}){if(!t.get().open)return!1;const{event:v,returnValue:y}=f,x=f.reason??r;if(n.dismissal&&!n.dismissal.allows(x,v))return!1;let D=!1;const T=()=>{a={reason:x,source:Ra(x,v),returnValue:y},e.returnFocus(f.focus??n.returnFocus??!0);const A=h(!1,{reason:x,event:v,...y!==void 0&&{returnValue:y}});return A||(e.returnFocus(!0),a=void 0),D=A,A};return i.close?i.close({...f,reason:x},T):T(),D}function _({trigger:f,payload:v,anchor:y,reason:x,event:D}){c=y,n.payload?.handOver(f,v,{reason:x,event:D})}const m=(f,v)=>p({reason:r,event:v},f).opened;return{api:{isOpen:()=>t.get().open,setOpen:(f,{reason:v,event:y}={})=>f!==(u??t.get().open)&&(f?m(v,y):g({reason:v,event:y})),open:(f={})=>d({...f,reason:f.reason??r}),close:({reason:f,event:v,returnValue:y}={})=>g({reason:f,event:v,returnValue:y}),toggle:({reason:f,event:v}={})=>t.get().open?g({reason:f,event:v}):m(f,v)},show:d,attempt:p,hide:g,takeOver:_,result:l,anchor:()=>c}}function jv(n,e){const t=n,{store:i,element:r,options:s}=t,{preset:o}=e,a=e.slot??"content",c=e.trigger??"trigger",l=Yv(t),u=C=>C!==void 0&&t.props(a,C)||jr(t,a)[0]?.props||t.props(a)||{},h=()=>{if(v?.trigger)return v.trigger();const C=i.get().trigger;return C!==null&&r(c,C)||r(c)};let d=null,p;const g=()=>{const C=i.get().trigger;if(v?.trigger||C===null||C===d)return h();const W=p??jr(t,c).length<=1;return r(c,C)??(W?r(c):void 0)};let _=i.get().open;i.subscribe(()=>{const{open:C,trigger:W}=i.get();C!==_&&(_=C,C&&(d=W!==null&&!r(c,W)?W:null,p=jr(t,c).length<=1))});function m(C){for(const W of t.parts())if(W.slot===c&&W.key!==C&&W.el?.isConnected)return W.key}const f={label:t.label,role:e.role??o.role,store:i,options:s,onOptions:t.onOptions,onDestroy:t.onDestroy,element:r,parts:t.parts,preset:o,get popup(){return H},get control(){return X},triggerElement:h,triggerSlot:c,nextTrigger:m,firstTrigger(){for(const C of t.parts())if(C.slot===c)return m()??C.key},triggerDisabled:C=>!!t.props(c,C)?.disabled,contentProps:u},v=f.rules=e.rules?.(f),y=o.dismissal?.(s,v),x=o.presentation?.(f,y),D=o.press?.(f),T=o.group?.(f),A=o.hover?.(f,T),R=o.focus?.(f),b=o.triggerName?.(f);o.resetStyles?.prepare(t.label,a),o.placement?.prepare();function S(C,W){if(o.modal!==void 0)return{modal:C.modal??(W.presentation==="sheet"?!0:o.modal)}}function P(){const C=S(s(),i.get());C&&i.set(C)}function G(C,W){v?.dismiss?v.dismiss(C,W):X.hide({reason:C,...W})}const H=_0({...e.behavior,preset:o.behavior,position:o.placement?.position,owner:{component:t.label,id:t.id},store:i,trigger:h,returnTrigger:g,contains:(C,W)=>v?.contains?v.contains(C,W):!!h()?.contains(C)||!!D?.contains(C,W),close:G,modal:()=>v?.modal?.()??Yc(i.get().modal),parent:()=>v?.parent?.(),persistent:()=>v?.persistent?.()??[],finalFocus:()=>u().finalFocus,takesEscape:v?.takesEscape,onEscape:C=>v?.onEscape?v.onEscape(C):G("escape-key",{event:C,focus:!0}),onShow:C=>v?.onShow?.(C),onOpenChange(C,W){if(v?.onOpenChange?.(C,W),T?.change(C),C){x?.open(),P();return}A?.clear(),R?.clear()},onOpenChangeComplete(C,W){v?.onOpenChangeComplete?.(C,W),s().onOpenChangeComplete?.(C)}}),X=qv({dismissal:y,popup:H,store:i,payload:o.payload?.(i,(C,W)=>l("payload",C,W)),change:(C,W)=>l("open",C,{...W,...v?.details?.()}),onDestroy:t.onDestroy,get returnFocus(){return v?.returnFocus},rules:{open(C,W){A?.clear(),T?.opening(C.event),v?.open?v.open(C,W):W()},reopen(C){if(A?.clear(),v?.reopen)return v.reopen(C);const{trigger:W,payload:oe,payloadReason:le,event:Pe}=C;W!==void 0&&W!==i.get().trigger&&X.takeOver({trigger:W,payload:oe,reason:le,event:Pe})},close:(C,W)=>v?.close?v.close(C,W):W()}});P(),Th(t,["modal"],(C,W,oe)=>S(oe,{...W,...C}));let j=i.get().modal;i.subscribe(()=>{const{modal:C}=i.get();C!==j&&(j=C,H.updateModal())});const V={dismissal:y,presentation:x,press:D,group:T,hover:A,focus:R,triggerName:b,rules:v};return{...{...X.api,getPayload:()=>i.get().payload,focus:()=>h()?.focus()},internal:Object.assign(f,V)}}function $v(n,e,t=()=>!1,i=()=>!1){if(!n)return 0;const r=typeof n=="function"?n():n;if(!r||!r.isConnected)return null;if(t(r))return 1/0;const s=e(r);return s?s.order??0:i(r)?null:0}function Kv(n,e){return n===null?!1:e===void 0||n>=e}function Zv(n){if(!n||!n.tagName)return!1;const e=n;if(e.isContentEditable||e.tagName==="TEXTAREA"||e.tagName==="SELECT")return!0;if(e.tagName!=="INPUT")return!1;const t=e.type;return!/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(t)}var bs=n=>(typeof n.keys=="function"?n.keys():n.keys)||void 0;function Jv(n){const e=Os().filter(t=>(t.el?.ownerDocument??document)===document).at(-1);return!!e?.onEscape&&e.takesEscape?.()!==!1&&(e.order??0)>n}function Qv(){const n=[],e=new Set;let t=0,i;function r(){return Os().filter(c=>c.blocking).at(-1)?.order}function s(c,l){const{scope:u,when:h,layer:d}=c.options;if(u!==void 0&&!e.has(u)||h&&!h())return null;const p=$v(d,Ls,Ph,$g);return Kv(p,l)?p:null}function o(c){if(c.defaultPrevented||$l(c))return;let l,u;const h=dr();for(const d of n){const p=bs(d),g=p&&sg(c,p,h);if(!g)continue;l??={typing:Zv(c.composedPath()[0]),blocking:r()};const _=d.options.allowInInput??"modifier";if(l.typing&&!(_==="modifier"?og(g):_))continue;const m=s(d,l.blocking);m!==null&&(!u||m>u.order||m===u.order&&d.id>u.entry.id)&&(u={entry:d,order:m})}!u||c.repeat&&!u.entry.options.repeat||c.key==="Escape"&&Jv(u.order)||(c.preventDefault(),u.entry.handler(c))}function a(){i||!Zt||(i=Ht(document,"keydown",o))}return{register(c,l,u={}){const h={keys:c,handler:l,options:u,id:t++};return n.push(h),a(),()=>{const d=n.indexOf(h);d!==-1&&n.splice(d,1),n.length||(i?.(),i=void 0)}},list(){const c=Zt?r():void 0,l=dr();return n.filter(u=>!!bs(u)&&s(u,c)!==null).map(u=>({keys:bs(u),hint:Ch(bs(u),l),ariaKeyshortcuts:Ah(bs(u),l),description:u.options.description,scope:u.options.scope}))},setScope(c,l){l?e.add(c):e.delete(c)},isScopeActive:c=>e.has(c),destroy(){n.length=0,e.clear(),i?.(),i=void 0}}}var e_=globalThis[Symbol.for("ui-sdk.shortcuts@1")]??=Qv();function Zf(n,e){return n?Ch(n,e):""}function bp(n){queueMicrotask(()=>n.get().apple!==dr()&&n.set({apple:dr()}))}function t_(n,e,t,i,r){let s,o;const a=()=>{const l=n()||void 0;l!==s&&(o?.(),s=l,l?(r&&bp(r),o=e_.register(l,e,t)):o=void 0)};a();const c=i(a);return()=>{c(),o?.()}}function Ep(n,e,t,{beside:i=!1}={}){const r="parts"in n?n:{parts:()=>H0(n)};return jr(r,e).find(o=>o.el.contains(t)||i&&!!t.parentElement?.contains(o.el))?.props?.shortcut}function n_(n,e){return n({props:{shortcut:"string"},state:(t,i)=>({text:Zf(i.props.shortcut??e(t),t.apple)}),attrs:()=>({"aria-hidden":"true",translate:"no"}),asleep(t,i){const{store:r,props:s}=i;if(bp(r),t.childNodes.length)return;const o=()=>{const c=r.get();t.textContent=Zf(s.shortcut??e(c,t,i),c.apple)};o();const a=r.subscribe(o);return()=>{a(),t.textContent=""}}})}var Qa=new WeakMap,Jc=new WeakSet;function i_(n,e){for(let t=e.target;t;t=t.parentElement)if(Jc.has(t))return t===n;return!1}var r_=["imperative","action","parent-close"];function s_(n,e){const t=qh(n);if(e.pending&&!r_.includes(n)||t&&(!e.dismissible||n==="outside-press"&&!e.outsidePress))return t&&!(n==="outside-press"&&e.beside)?"attempt":"silent"}function o_(n){return!n||!Zt?[]:typeof n=="function"?n():n.flatMap(e=>typeof e=="string"?Array.from(document.querySelectorAll(e)):[e])}function a_(n,e,t={}){const{store:i,element:r}=n,s=n.options;Fv(n,()=>i.get().pending!==null);const o=()=>i.get().modal;let a=0;const c=()=>!e&&(s().closeOnOutsidePress??o()!==!1);let l;const u=new Set;function h(){const f=u.size?Math.max(...[...u].map(v=>v.stack()+1)):0;f!==i.get().stack&&(i.set({stack:f}),l?.add(d))}const d={close:f=>g.hide({reason:f}),stack:()=>i.get().stack,add(f){u.add(f),h()},remove(f){u.delete(f),h()}},p=jv(n,{preset:t.preset??_v,role:e?"alertdialog":"dialog",rules:f=>({persistent:()=>o_(s().persistentElements),takesEscape:()=>o()!==!1||!!f.popup.element()?.contains(Ot()),onEscape(v){f.control.hide({reason:"escape-key",event:v})},onShow(v){Qa.set(v,d),l=void 0;for(let x=v.parent;x&&!l;x=x.parent)l=Qa.get(x);l?.add(d),i.set({nested:!!l});const y=t.onShow?.(v);return()=>{y?.(),Qa.delete(v)}},onOpenChange(v){if(t.onOpenChange?.(v),v){if(Zt){const y=f.triggerElement()?.ownerDocument??document;o()===!0&&wg(y),Hv(y.defaultView)}return}a++,i.set({pending:null});for(const y of[...u])y.close("parent-close");l?.remove(d),l=void 0},open(v,y){i.set({errors:{}}),y()},refusal:v=>s_(v,{dismissible:s().dismissible!==!1,outsidePress:c(),pending:i.get().pending!==null,beside:o()!==!0&&!e}),refused:v=>t.onRefuse?.(v),dismiss(v,y){t.intercept?.(v,y.event)||f.control.hide({reason:v,...y})},preferredFocus(){const y=f.popup.element()?.querySelector("[autofocus], [data-autofocus]");if(y&&Ys(y))return y;if(e)return jr(n,"close").find(({el:x})=>Ys(x))?.el},bind:t.bind})}),{control:g}=p.internal;function _(f,v,y){if(!i.get().open||i.get().pending!==null)return;const x=v.action;if(!x)return g.hide({reason:"close-press",event:y,returnValue:v.value});const{[f]:D,...T}=i.get().errors;i.set({errors:T});const A=Ra("action",y);let R=!1;const b=a;Nv(S=>x(y,S),A,{pending(S){b===a&&(R=!0,i.set({pending:S?f:null}),$f(n,"pending",S,{reason:"action",source:A}))},done(){b===a&&g.hide({reason:"action",event:R?void 0:y,returnValue:v.value})},failed:S=>{b===a&&(i.set({errors:{...i.get().errors,[f]:S}}),$f(n,"error",S,{reason:"action",source:A}))}})}function m(f,v){const y=n.props("trigger",f)??{};if(!y.disabled){if(i.get().open)return g.hide({reason:"shortcut",event:v});g.show({event:v,by:"keyboard",reason:"shortcut",trigger:f,payload:y.payload})}}return{...p,internal:Object.assign(p.internal,{options:s,show:g.show,hide:g.hide,takeOver:g.takeOver,alert:e,initialFocus:()=>{const{press:f,popup:v,contentProps:y,rules:x}=p.internal;return f.initialFocus(v.element(),y().initialFocus,x?.preferredFocus)},chosenFocus:()=>(p.internal.contentProps().initialFocus??"auto")!=="auto",closePress:_,shortcutPress:m,shortcutOf:f=>Ep(n,"trigger",f,{beside:!0}),backdropElement:()=>r("backdrop")})}}var c_=a_;function l_(n,{name:e,alert:t=!1}){const i=Sv(n);return{trigger:n({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value",shortcut:"string"},state:i.state,attrs:(r,s)=>({...Wh(r,s.id,"dialog",s.key,r.trigger===null?z0(s,"trigger")??s.api.internal.firstTrigger():void 0),"aria-haspopup":"dialog",type:"button",...Xh(s.props),...r.modal===!0&&{"aria-expanded":void 0},"aria-keyshortcuts":s.props.shortcut?Ah(s.props.shortcut,r.apple):void 0}),on:{keydown:i.on.keydown},press:i.press,asleep(r,s){const{key:o,id:a,store:c}=s;cu.prepareClient(e,"content"),tu();const l=xp(c,o,h=>V0(s,"trigger",h));c.get().trigger===o&&!r.hasAttribute("id")&&(r.id=`${a}-trigger`);const u=t_(()=>s.props.shortcut,h=>ou(s).internal.shortcutPress(o,h),{layer:r},h=>W0(s,h),c);return()=>{u(),l()}}}),backdrop:n({state:r=>({open:r.open,nested:r.nested,nestedOpen:r.stack>0}),present:(r,s)=>r.mounted||!!(G0(s,"content")??s.api.internal.contentProps()).keepMounted,role:"presentation",attrs:r=>({hidden:r.mounted?void 0:"",...Yl(r.open),"data-nested":r.nested?"":void 0,"data-nested-open":r.stack>0?"":void 0}),bind(r,{api:s}){return s.internal.preset.resetStyles?.bind(r),s.internal.popup.backdrop(r)}}),content:n({props:{container:"value",initialFocus:"string",finalFocus:"string",keepMounted:"boolean",inline:"boolean"},connect:nu,role:t?"alertdialog":"dialog",state:r=>({open:r.open,modal:r.modal,nested:r.nested,nestedOpen:r.stack>0,stack:r.stack,payload:r.payload,pending:r.pending!==null,presentation:r.presentation}),present:(r,{props:s})=>r.mounted||!!s.keepMounted,attrs:(r,{id:s,api:o})=>({...p0(r,s),...o.internal.triggerName?.contentAttrs(r,s),"aria-describedby":r.described?`${s}-description`:void 0,"data-nested":r.nested?"":void 0,"data-nested-open":r.stack>0?"":void 0,"data-presentation":o.internal.presentation&&r.presentation}),on:{keydown(r,{api:s,el:o}){i_(o,r)&&s.internal.popup.keydown(r)}},bind(r,{api:s,store:o,id:a,key:c}){const l=()=>r.style.setProperty("--dialog-stack",String(o.get().stack));l();const u=o.subscribe(l);Jc.add(r);const h=yv(r,s.internal,c);xv(o,"titled");const d=o.get().presentation==="sheet"?void 0:kv(r);return()=>{u(),d?.(),h(),Jc.delete(r),r.style.removeProperty("--dialog-stack")}}}),title:Ev(n),description:wv(n),close:n({props:{id:"id",value:"string",action:"action"},state:(r,{key:s})=>({pending:r.pending===s,error:r.errors[s]}),attrs:(r,{key:s})=>{const o=r.pending!==null&&r.pending!==s;return{type:"button","data-pending":r.pending===s?"":void 0,"aria-busy":r.pending===s?"true":void 0,"aria-disabled":r.pending!==null?"true":void 0,"data-disabled":o?"":void 0}},press:({api:r,key:s,props:o},a)=>r.internal.closePress(s,o,a)}),shortcut:n_(n,(r,s,o)=>s&&o&&Ep(o,"trigger",s,{beside:!0}))}}function u_(n,e,t,i){return Rv({name:n,options:{container:"value",open:"boolean",defaultOpen:"boolean",onOpenChangeComplete:"callback",dismissible:"boolean",onDismissAttempt:"callback",persistentElements:"list",pendingAnnouncement:"string",...t},state:r=>({open:r.defaultOpen??!1,mounted:r.open??r.defaultOpen??!1,titled:null,described:!1,trigger:null,payload:void 0,modal:!0,nested:!1,stack:0,pending:null,errors:{},apple:Qm(),presentation:"dialog"}),asleep:r=>r.open===void 0&&!r.defaultOpen&&!r.controller&&!r.presentation,sync:r=>({...r.open!==void 0&&{open:r.open},modal:r.modal??!0}),api:r=>c_(r,e,i?.rules(r.store,r.options)),slots:r=>({...l_(r,{name:n,alert:e}),...i?.slots(r)}),agent:{actions:["setOpen"]}})}var f_={rules(){let n;return{preset:vv,bind:()=>({onSheet:e=>n=e}),onRefuse:()=>n?.nudge()}},slots:n=>({viewport:bv(n)})},d_=u_("dialog",!1,{onOpenChange:"callback",onPayloadChange:"callback",modal:x0,closeOnOutsidePress:"boolean",presentation:"string",controller:"value"},f_),h_=d_,Qc=new WeakMap;function wp(n){let e=Qc.get(n);return e||Qc.set(n,e={value:void 0,listeners:new Set}),e}var p_=()=>()=>{};function m_(n,e){const t=se.useCallback(r=>{if(!n)return()=>{};const{listeners:s}=wp(n);return s.add(r),()=>{s.delete(r)}},[n]),i=()=>n?Qc.get(n)?.value:void 0;return se.useSyncExternalStore(n?t:p_,i,()=>{})??e}function g_(n,e){se.useLayoutEffect(()=>{if(!n)return;const t=wp(n);return t.value=e,t.listeners.forEach(i=>i()),()=>{t.value===e&&(t.value=void 0,t.listeners.forEach(i=>i()))}},[n,e])}function Tp(n){const e=n;return!!(e?.isDefaultPrevented?.()??e?.defaultPrevented)}function v_(...n){const e={};for(const t of n)for(const i in t){const r=t[i];if(r===void 0)continue;const s=e[i];s===void 0?e[i]=r:i==="className"&&s?e.className=`${s} ${r}`:i==="style"&&s?e.style=Ap(s,r):i==="ref"&&s?e.ref=uu(s,r):/^on[A-Z]/.test(i)&&typeof s=="function"&&typeof r=="function"?e[i]=(...o)=>{const a=r(...o);return Tp(o[0])||s(...o),a}:e[i]=r}return e}function Ap(n,e){if(typeof n!="function"&&typeof e!="function")return{...n,...e};const t=(i,r)=>typeof i=="function"?i(r):i;return i=>({...t(n,i),...t(e,i)})}var Jf=new WeakMap;function ec(n,e){if(typeof n=="function")return n(e);n&&(n.current=e)}function uu(n,e){if(!n||!e)return n??e;let t=Jf.get(n);t||Jf.set(n,t=new WeakMap);let i=t.get(e);return i||(i=r=>{const s=[ec(n,r),ec(e,r)];return()=>s.forEach((o,a)=>typeof o=="function"?o():ec(a?e:n,null))},t.set(e,i)),i}function Cp(n){let e=n,t=e;for(;t?.$$typeof===Symbol.for("react.lazy");)e=t._init(t._payload),t=e;return e}function fu(n,e,t,i={}){if(typeof e.className=="function"&&(e={...e,className:e.className(i)}),typeof e.style=="function"&&(e={...e,style:e.style(i)}),typeof e.children=="function"&&(e={...e,children:e.children(i)}),typeof t=="function")return t(e,i);const r=Cp(t);return r?se.cloneElement(r,v_(e,r.props)):se.createElement(n,e)}var Rp=(n,e="")=>Object.fromEntries(n.split(" ").map(t=>[t.toLowerCase(),e+t])),Qf={class:"className",for:"htmlFor",checked:"defaultChecked",...Rp("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},__=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),Mo=new Map;function x_(n){let e=Mo.get(n);if(e)return e;e={};for(const t of n.split(";")){const i=t.indexOf(":");if(i===-1)continue;const r=t.slice(0,i).trim();e[r.startsWith("--")?r:r.replace(/-(\w)/g,(s,o)=>o.toUpperCase())]=t.slice(i+1).trim()}return Mo.size>=500&&Mo.clear(),Mo.set(n,e),e}var Pp=Object.assign(Rp("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),Lp={by:"framework",attaches:Object.keys(Pp)},tc=new WeakMap;function Dp(n,e){const t=`ui-sdk-${se.useId()}`,i=(p={})=>zm(()=>n({...e,...p,controller:void 0,id:t})),[r,s]=se.useState(()=>{const p=i();return(!p.derives||!p.preview({...e,id:t}))&&tc.set(p,e),p});se.useLayoutEffect(()=>zc(r),[r]);const o=S_(e),a=tc.get(r)===e&&!o;let c,l;if(!a){const p={...e,id:t};c=p;const g=r.get(),_=du(o,()=>r.preview(p));_&&(l={options:p,outers:o,base:g,state:_,handed:!1,pending:new Set})}se.useLayoutEffect(()=>{tc.delete(r),!(a&&e.controller===void 0)&&M_(r,c??{...e,id:t},l,o)});const u=se.useRef({mounted:0,destroyed:!1});se.useEffect(()=>{const p=u.current;return p.mounted++,Ds.delete(r),ed?.unregister(p),p.destroyed&&(p.destroyed=!1,s(i(A_(n,r,e)))),()=>{p.mounted--,queueMicrotask(()=>{if(p.mounted||p.destroyed)return;jl(r);const g=()=>{p.destroyed=!0,r.destroy()};pu.has(r)?mu(r)?T_(r,g):g():ed?.register(p,r,p)})}},[r]),se.useEffect(()=>ru());const h=se.useMemo(()=>({primitive:n,instance:r,get state(){return hu(this)},get api(){return r.api}}),[r]);if(!l)return h;const d=b_(h,{});return qs.set(d,l),d}var qs=new WeakMap,aa;function M_(n,e,t,i){t&&(t.handed=!0);const r=aa;aa=t;try{du(i,()=>n.setOptions(e))}finally{aa=r}}var y_=new WeakMap;function S_(n){let e;for(const t in n){const i=y_.get(n[t]);i&&(e??=[]).push(i)}return e}function du(n,e){if(!n)return e();let t=e;for(const i of n){const r=t;t=()=>js(i,r)}return t()}function b_(n,e){const t=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(n),...Object.getOwnPropertyDescriptors(e),state:{get:()=>hu(t),enumerable:!0}}),i=qs.get(n);return i&&qs.set(t,i),t}function E_(n,e,t){const i=n.instance.part(e,t);return js(n,r=>$c(i,i.props,r))}function w_(n,e,t,i={}){const r=n.instance.part(e,t);return js(n,s=>P_(r,r.props,i,s))}function hu(n){const{instance:e}=n,t=e.get(),i=qs.get(n);return!i||i.handed?t:(i.base!==t&&(i.base=t,i.state=du(i.outers,()=>e.preview(i.options))),i.state??t)}function js(n,e,t){const i=hu(n);return i===n.instance.get()&&!t?e(i):n.instance.view(i,()=>e(i),t)}var pu=new WeakMap,mu=n=>!!pu.get(n)?.isConnected,ed=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(n=>n.destroy()),Ds=new Map,nc;function T_(n,e){Ds.set(n,e),nc??=setInterval(()=>{for(const[t,i]of Ds)mu(t)||(Ds.delete(t),i());Ds.size||(clearInterval(nc),nc=void 0)},1e3)}function A_(n,e,t){const i=Mp(n).options,r=e.get(),s={};for(const o in r){const a=`default${o[0].toUpperCase()}${o.slice(1)}`;a in i&&t[o]===void 0&&(s[a]=r[o])}return s}var td=new WeakMap,Ip=new WeakMap,Vs=new WeakMap;function C_(n){let e=td.get(n);if(e)return e;const t=rp(n,Lp);let i=!1;return e=r=>{if(i=!r,r){const s=Ip.get(n);return s!==void 0&&s!==n.props&&(Vs.has(n)||Vs.set(n,n.props),np(n,s)),t(r)}queueMicrotask(()=>{i&&t(null)})},td.set(n,e),e}var nd=new WeakMap;function R_(n){const e=tp(n),t=nd.get(n);if(t&&t.source===e)return t.handlers;let i=null;for(const r in e){const s=Pp[r];if(!s)continue;const o=e[r];(i??={})[s]=a=>{o(a.nativeEvent),a.nativeEvent.defaultPrevented&&!a.isDefaultPrevented()&&a.preventDefault()}}return nd.set(n,{source:e,handlers:i}),i}function Up(n,e,t,i,r=!1){const s={},o=R_(n);if(o)for(const l in o)s[l]=o[l];for(const l in t){if(r&&l==="render")continue;const u=t[l];if(u===void 0)continue;const h=s[l];h!==void 0&&typeof h=="function"&&typeof u=="function"?s[l]=(...d)=>{u(...d),Tp(d[0])||h(...d)}:s[l]=u}const a=N0(e,l=>t[Qf[l]??l]!=null);for(const l in a){const u=a[l];if(u===void 0)continue;const h=Qf[l]??l,d=__.has(l)?!0:l==="style"?x_(u):u,p=s[h];p===void 0?s[h]=d:h==="className"&&p?s.className=`${p} ${d}`:h==="style"&&p?s.style=Ap(p,d):s[h]=d}i!==void 0&&(s.id=i);const c=C_(n);return s.ref=s.ref?uu(s.ref,c):c,s}function P_(n,e,t,i){return ap(n,t.id),Up(n,jc(n,e,i),t,t.id)}function ca(n,e,t){let i=0;for(const s in n)if(i++,(n[s]!==e[s]||!(s in e))&&!t?.includes(s))return!1;let r=0;for(const s in e)r++;return i===r}var ic=new WeakMap;function L_(n,e){for(const t in n)if(!(typeof n[t]=="function"&&typeof e[t]=="function")&&!Hi(n[t],e[t]))return!0;for(const t in e)if(!(t in n)&&!Hi(void 0,e[t]))return!0;return!1}var id={},D_={};function I_(n,e,t,i,r,s,o){const{instance:a}=n,[,c]=se.useReducer(m=>m+1,0),l=a.part(e,t,!0),u=js(n,m=>{const f=$c(l,t,m);let v=o;if(f){if(s!==void 0){const y=Cp(s);se.isValidElement(y)&&y.props.id!==void 0&&(v=y.props.id)}ap(l,v)}return{handle:n,around:i,props:t,userId:v,state:m,snapshot:f&&r?Bf(l,t,m):id,read:void 0,attrs:f?jc(l,t,m):D_,present:f,version:xo(a)}},i),h=u.present&&r?new Proxy(u.snapshot,{get(m,f){return typeof f=="string"&&(u.read??=new Set).add(f),m[f]}}):id,d=se.useRef(u),p=qs.get(n);p&&!p.handed&&p.pending.add(d);const g=se.useCallback((m,f=!1)=>{const v=d.current;js(v.handle,x=>{if(v.read?.size){const T=Bf(l,v.props,x);for(const A of v.read)if(!Zh(T[A],v.snapshot[A]))return v.snapshot=T,!0}const D=$c(l,v.props,x);return D!==v.present?!0:xo(a)===v.version&&!f?!1:(v.version=xo(a),D&&!ca(jc(l,v.props,x),v.attrs,m?void 0:F0(l)))},v.around)&&c()},[a,l]);se.useLayoutEffect(()=>{const m=Vs.has(l)?Vs.get(l):l.props;Vs.delete(l);const f=m!==t&&L_(m,t);np(l,t),p?.pending.delete(d),l.el&&!mu(a)&&pu.set(a,l.el),d.current=u,(u.state!==a.get()||u.version!==xo(a)||u.around!==void 0||p!==void 0)&&g(!0),f&&ic.get(a)?.forEach(v=>v())});const _=O0(l,t);return se.useLayoutEffect(()=>{const m=()=>g(!0,!0);let f=ic.get(a);f||ic.set(a,f=new Set),f.add(m);const v=B0(l,()=>{aa?.pending.has(d)||g(!1)},d.current.props);return()=>{f.delete(m),v()}},[l,_,g]),{part:l,rendered:u,state:h}}var rc=n=>typeof n=="object"?n.kind:n,rd=(n,e)=>{if(typeof n!="object")return;const[t,i=e]=n.from.split(".");return{slot:t,prop:i}},yo=n=>n.replace(/(^|-)(\w)/g,(e,t,i)=>i.toUpperCase());function sc(n,e){const t={},i={};for(const r in n)(r in e?t:i)[r]=n[r];return[t,i]}var sd=new WeakMap;function Pa(n){let e=sd.get(n);return e||sd.set(n,e={context:se.createContext(null),provides:new Set,keyed:new Set}),e}function gu({handle:n,children:e}){const{context:t}=Pa(n.primitive),i=se.useMemo(()=>({handle:n,around:{}}),[n]);return ae.jsx(t.Provider,{value:i,children:e})}function vu(n){return se.useContext(Pa(n).context)?.handle}function U_(n){const e=vu(n);if(!e)throw new Error(`The ${n.name} parts must be used inside their root.`);return e}var So=new WeakMap,od=new WeakMap;function N_(n){let e=od.get(n);return e||(e={handle:n,around:{}},od.set(n,e)),e}var ad=Object.freeze({});function Kr(n,e,t,i={},r="div"){const s=typeof n=="function"?n:n.primitive,{context:o,provides:a,keyed:c}=Pa(s),l=se.useContext(o),u=typeof n=="function"?l?.handle:n;if(!u)throw new Error(`The ${s.name} ${e} part must be used inside its root.`);const h=i.render,d=l?.handle===u?l:N_(u),p=a.has(e)?{handle:u,around:{...d.around,[e]:c.has(e)?{...t,value:t.id}:t},shown:{...d.shown,[e]:t}}:d,g=typeof h=="function"||typeof i.className=="function"||typeof i.style=="function"||typeof i.children=="function",{part:_,rendered:m,state:f}=I_(u,e,t,p.shown,g,h,i.id);se.useLayoutEffect(()=>()=>{_.el&&rp(_,Lp)(null)},[_]),se.useInsertionEffect(()=>{_.props!==t&&Ip.set(_,t)}),se.useLayoutEffect(()=>{const D=So.get(_);D?.shows.has(m)&&(D.committed=m)});const v=So.get(_);if(v?.committed&&v.tag===r&&m.present&&typeof h!="function"&&typeof i.children!="function"&&ca(v.props,i)&&ca(v.slotProps,t)&&ca(v.attrs,m.attrs)&&[...v.read].every(D=>Zh(m.snapshot[D],v.snapshot[D]))){for(const D of v.read)f[D];return v.shows.add(m),p===l?v.element:ae.jsx(o.Provider,{value:p,children:v.element})}const y=m.present?Up(_,m.attrs,i,m.userId,!0):void 0,x=y?fu(r,y,h,f):null;return y?So.set(_,{shows:new WeakSet([m]),tag:r,props:i,slotProps:t,attrs:m.attrs,snapshot:m.snapshot,read:new Set(m.read),element:x}):So.delete(_),p===l?x:ae.jsx(o.Provider,{value:p,children:x})}function F_(n,e){const t=Mp(n),{context:i,provides:r,keyed:s}=Pa(n);for(const[h,d]of Object.entries(t.slots))for(const p in d){const g=rd(d[p],p);g&&r.add(g.slot),rc(d[p])==="key"&&s.add(h)}const o=yo(n.name??""),a={},c=t.slots.root??{},l=Object.keys(c).length>0;function u(h){const[d,p]=sc(h,t.options),g=Dp(n,d);if(e.root){const[_,m]=l?sc(p,c):[ad,p];return Kr(g,"root",_,m,e.root)}return ae.jsx(gu,{handle:g,children:h.children})}u.displayName=o,a.Root=u;for(const[h,d]of Object.entries(e)){if(h==="root")continue;const p=t.slots[h]??{},g=Object.keys(p),_=g.filter(D=>rc(p[D])==="id"),m=g.find(D=>rc(p[D])==="key"),f=[];for(const D of g){const T=p[D],A=rd(T,D);A&&f.push({prop:D,slot:A.slot,fromProp:A.prop,required:!!T.required})}const v=g.length>0,y=m!==void 0||f.length>0,x=v?D=>{const[T,A]=sc(D,p);D.id!==void 0&&(A.id=D.id);for(const R of _){const b=se.useId();T[R]??=b}if(y){const R=se.useContext(i);m&&(T.id??=R?.handle.api?.internal.keyOf(T[m]));for(const b of f){if(T[b.prop]!==void 0)continue;const S=R?.around[b.slot];if(!S&&b.required)throw new Error(`<${x.displayName}> must be used inside <${o}${yo(b.slot)}>.`);T[b.prop]=S?.[b.fromProp]}}return Kr(n,h,T,A,d)}:D=>Kr(n,h,ad,D,d);x.displayName=o+yo(h),a[yo(h)]=x}return a}var Np=se.createContext(void 0);function cd(n){const e=se.useContext(Np);return n??e}function O_(n,e){const t=se.useContext(e);return n??t}function ld(n,e){return ae.jsx(k_,{element:n,container:e})}function k_({element:n,container:e}){const t=Km(e),[i]=se.useState(B_);se.useInsertionEffect(()=>{t&&i.placed(t)},[i,t]);const r=n,s=se.cloneElement(r,{ref:uu(r.props.ref??null,i.track)}),o=e?ae.jsx(Np.Provider,{value:e,children:s}):s;return ae.jsxs(ae.Fragment,{children:[ae.jsx(z_,{tree:i,target:t}),t?wh.createPortal(o,t):o]})}function B_(){let n=[],e=!1,t,i=null;const r=()=>queueMicrotask(()=>{if(n=n.filter(a=>a.isConnected),e||t)return;const o=n.map(H_);o.length&&(t=()=>o.forEach(a=>a()))}),s=o=>{o instanceof HTMLElement&&!n.includes(o)&&(n=[...n.filter(a=>a.isConnected),o])};return{track:s,placing(o){i=o.lastChild},placed(o){if(o.lastChild===i)return;const a=i?i.parentNode===o?i.nextSibling:o.lastChild:o.firstChild;for(let c=a;c;c=c.nextSibling)s(c);e||r()},shown(){e=!0,t?.(),t=void 0},hidden(){e=!1,r()}}}function z_({tree:n,target:e}){return se.useInsertionEffect(()=>{e&&n.placing(e)},[n,e]),se.useLayoutEffect(()=>(n.shown(),n.hidden),[n]),null}function H_(n){const e=n.ownerDocument;n.contains(e.activeElement)&&e.activeElement.blur();for(const s of[n,...n.querySelectorAll("[popover]")])try{s.hidePopover()}catch{}const{style:t}=n;if(t.display==="none")return()=>{};const i=t.getPropertyValue("display"),r=t.getPropertyPriority("display");return t.setProperty("display","none","important"),()=>t.setProperty("display",i,r)}function V_(n,e){return(t,i)=>{const r=fu("div",t,e,i);return E_(n,"viewport")?ae.jsx("div",{...w_(n,"viewport",{}),children:r}):r}}function G_({primitive:n,controller:e,fallback:t,children:i}){const r=vu(n),s=m_(e,r);return s?e?ae.jsx(gu,{handle:s,children:i}):i:t()}var ud=se.createContext(null),W_=n=>n.text;function X_(n,e,t){const i=F_(n,{title:"h2",description:"p",close:"button",trigger:"button"}),r=se.createContext(void 0);function s({children:h,container:d,...p}){const g=Dp(n,p);return g_(p.controller,g),ae.jsx(gu,{handle:g,children:ae.jsx(r.Provider,{value:d,children:h})})}function o({controller:h,...d}){const{disabled:p,focusableWhenDisabled:g,payload:_,shortcut:m,render:f,...v}=d,y=()=>fu("button",{type:"button",disabled:p&&!g,"aria-disabled":p&&g||void 0,...v},f,{open:!1,disabled:!!p});return ae.jsx(ud.Provider,{value:{shortcut:m},children:ae.jsx(G_,{primitive:n,controller:h,fallback:y,children:ae.jsx(i.Trigger,{...d})})})}function a(h){const d=cd(se.useContext(r)),p=Kr(n,"backdrop",{},h);return p&&ld(p,d)}function c({initialFocus:h,finalFocus:d,keepMounted:p,inline:g,container:_,render:m,...f}){const v=U_(n),y=cd(O_(_,r)),x={...f,render:t?t(v,m):m},D=Kr(v,"content",{initialFocus:h,finalFocus:d,keepMounted:p,inline:g},x);return D&&(g?D:ld(D,y))}function l(h){const d=se.useContext(ud);if(vu(n))return ae.jsx(u,{inherited:d?.shortcut,...h});if(d)return null;throw new Error(`${e} parts must be used inside <${e}>.`)}function u({inherited:h,shortcut:d,children:p=W_,...g}){return Kr(n,"shortcut",{shortcut:d??h},{...g,children:p},"span")}return{Root:s,Trigger:o,Backdrop:a,Content:c,Title:i.Title,Description:i.Description,Close:i.Close,Shortcut:l}}var Qs=X_(h_,"Dialog",V_),Y_=Qs.Root,q_=Qs.Backdrop,j_=Qs.Content,$_=Qs.Title,fd=Qs.Close;const _u="170",K_=0,dd=1,Z_=2,Fp=1,J_=2,_i=3,Wi=0,yn=1,Zn=2,Vi=0,Zr=1,hd=2,pd=3,md=4,Q_=5,lr=100,ex=101,tx=102,nx=103,ix=104,rx=200,sx=201,ox=202,ax=203,el=204,tl=205,cx=206,lx=207,ux=208,fx=209,dx=210,hx=211,px=212,mx=213,gx=214,nl=0,il=1,rl=2,ns=3,sl=4,ol=5,al=6,cl=7,Op=0,vx=1,_x=2,Gi=0,xx=1,Mx=2,yx=3,Sx=4,bx=5,Ex=6,wx=7,kp=300,is=301,rs=302,ll=303,ul=304,La=306,fl=1e3,Jn=1001,dl=1002,In=1003,Tx=1004,bo=1005,Mn=1006,oc=1007,fr=1008,wi=1009,Bp=1010,zp=1011,$s=1012,xu=1013,pr=1014,Si=1015,mr=1016,Mu=1017,yu=1018,ss=1020,Hp=35902,Vp=1021,Gp=1022,Dn=1023,Wp=1024,Xp=1025,Jr=1026,os=1027,Yp=1028,Su=1029,qp=1030,bu=1031,Eu=1033,la=33776,ua=33777,fa=33778,da=33779,hl=35840,pl=35841,ml=35842,gl=35843,vl=36196,_l=37492,xl=37496,Ml=37808,yl=37809,Sl=37810,bl=37811,El=37812,wl=37813,Tl=37814,Al=37815,Cl=37816,Rl=37817,Pl=37818,Ll=37819,Dl=37820,Il=37821,ha=36492,Ul=36494,Nl=36495,jp=36283,Fl=36284,Ol=36285,kl=36286,Ax=3200,Cx=3201,Rx=0,Px=1,ki="",Bn="srgb",us="srgb-linear",Da="linear",yt="srgb",Tr=7680,gd=519,Lx=512,Dx=513,Ix=514,$p=515,Ux=516,Nx=517,Fx=518,Ox=519,vd=35044,_d="300 es",bi=2e3,ya=2001;class fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pa=Math.PI/180,Bl=180/Math.PI;function eo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function pn(n,e,t){return Math.max(e,Math.min(t,n))}function kx(n,e){return(n%e+e)%e}function ac(n,e,t){return(1-t)*n+t*e}function Es(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class dt{constructor(e=0,t=0){dt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Je{constructor(e,t,i,r,s,o,a,c,l){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=r[0],m=r[3],f=r[6],v=r[1],y=r[4],x=r[7],D=r[2],T=r[5],A=r[8];return s[0]=o*_+a*v+c*D,s[3]=o*m+a*y+c*T,s[6]=o*f+a*x+c*A,s[1]=l*_+u*v+h*D,s[4]=l*m+u*y+h*T,s[7]=l*f+u*x+h*A,s[2]=d*_+p*v+g*D,s[5]=d*m+p*y+g*T,s[8]=d*f+p*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,p=l*s-o*c,g=t*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*l-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(cc.makeScale(e,t)),this}rotate(e){return this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const cc=new Je;function Kp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bx(){const n=Sa("canvas");return n.style.display="block",n}const xd={};function Is(n){n in xd||(xd[n]=!0,console.warn(n))}function zx(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Hx(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vx(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const lt={enabled:!0,workingColorSpace:us,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(n.r=Ei(n.r),n.g=Ei(n.g),n.b=Ei(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(n.r=Qr(n.r),n.g=Qr(n.g),n.b=Qr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ki?Da:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Md=[.64,.33,.3,.6,.15,.06],yd=[.2126,.7152,.0722],Sd=[.3127,.329],bd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt.define({[us]:{primaries:Md,whitePoint:Sd,transfer:Da,toXYZ:bd,fromXYZ:Ed,luminanceCoefficients:yd,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:Md,whitePoint:Sd,transfer:yt,toXYZ:bd,fromXYZ:Ed,luminanceCoefficients:yd,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}});let Ar;class Gx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ar===void 0&&(Ar=Sa("canvas")),Ar.width=e.width,Ar.height=e.height;const i=Ar.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ar}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ei(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wx=0;class Zp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=eo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(lc(r[o].image)):s.push(lc(r[o]))}else s=lc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xx=0;class mn extends fs{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,i=Jn,r=Jn,s=Mn,o=fr,a=Dn,c=wi,l=mn.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=eo(),this.name="",this.source=new Zp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fl:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fl:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=kp;mn.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,t=0,i=0,r=1){Tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(p+1)/2,D=(f+1)/2,T=(u+d)/4,A=(h+_)/4,R=(g+m)/4;return y>x&&y>D?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=A/i):x>D?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=T/r,s=R/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=A/s,r=R/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yx extends fs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new mn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Zp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gr extends Yx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Jp extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qx extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class to{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3];const d=s[o+0],p=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==d||l!==p||u!==g){let m=1-a;const f=c*d+l*p+u*g+h*_,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const D=Math.sqrt(y),T=Math.atan2(D,f*v);m=Math.sin(m*T)/D,a=Math.sin(a*T)/D}const x=a*v;if(c=c*m+d*x,l=l*m+p*x,u=u*m+g*x,h=h*m+_*x,m===1-a){const D=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=D,l*=D,u*=D,h*=D}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-a*p,e[t+2]=l*g+u*p+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,i=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uc=new B,wd=new to;class no{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(s,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Eo.copy(i.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),wo.subVectors(this.max,ws),Cr.subVectors(e.a,ws),Rr.subVectors(e.b,ws),Pr.subVectors(e.c,ws),Li.subVectors(Rr,Cr),Di.subVectors(Pr,Rr),er.subVectors(Cr,Pr);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-er.z,er.y,Li.z,0,-Li.x,Di.z,0,-Di.x,er.z,0,-er.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-er.y,er.x,0];return!fc(t,Cr,Rr,Pr,wo)||(t=[1,0,0,0,1,0,0,0,1],!fc(t,Cr,Rr,Pr,wo))?!1:(To.crossVectors(Li,Di),t=[To.x,To.y,To.z],fc(t,Cr,Rr,Pr,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const di=[new B,new B,new B,new B,new B,new B,new B,new B],qn=new B,Eo=new no,Cr=new B,Rr=new B,Pr=new B,Li=new B,Di=new B,er=new B,ws=new B,wo=new B,To=new B,tr=new B;function fc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){tr.fromArray(n,s);const a=r.x*Math.abs(tr.x)+r.y*Math.abs(tr.y)+r.z*Math.abs(tr.z),c=e.dot(tr),l=t.dot(tr),u=i.dot(tr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const jx=new no,Ts=new B,dc=new B;class Ia{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):jx.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);const t=Ts.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ts,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(dc)),this.expandByPoint(Ts.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hi=new B,hc=new B,Ao=new B,Ii=new B,pc=new B,Co=new B,mc=new B;class Qp{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){hc.copy(e).add(t).multiplyScalar(.5),Ao.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(hc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ao),a=Ii.dot(this.direction),c=-Ii.dot(Ao),l=Ii.lengthSq(),u=Math.abs(1-o*o);let h,d,p,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(hc).addScaledVector(Ao,d),p}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const i=hi.dot(this.direction),r=hi.dot(hi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,i,r,s){pc.subVectors(t,e),Co.subVectors(i,e),mc.crossVectors(pc,Co);let o=this.direction.dot(mc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,e);const c=a*this.direction.dot(Co.crossVectors(Ii,Co));if(c<0)return null;const l=a*this.direction.dot(pc.cross(Ii));if(l<0||c+l>o)return null;const u=-a*Ii.dot(mc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt{constructor(e,t,i,r,s,o,a,c,l,u,h,d,p,g,_,m){Nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,d,p,g,_,m)}set(e,t,i,r,s,o,a,c,l,u,h,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Lr.setFromMatrixColumn(e,0).length(),s=1/Lr.setFromMatrixColumn(e,1).length(),o=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,p=c*h,g=l*u,_=l*h;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,p=c*h,g=l*u,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($x,e,Kx)}lookAt(e,t,i){const r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ui.crossVectors(i,Rn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ui.crossVectors(i,Rn)),Ui.normalize(),Ro.crossVectors(Rn,Ui),r[0]=Ui.x,r[4]=Ro.x,r[8]=Rn.x,r[1]=Ui.y,r[5]=Ro.y,r[9]=Rn.y,r[2]=Ui.z,r[6]=Ro.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],v=i[3],y=i[7],x=i[11],D=i[15],T=r[0],A=r[4],R=r[8],b=r[12],S=r[1],P=r[5],G=r[9],H=r[13],X=r[2],j=r[6],V=r[10],K=r[14],C=r[3],W=r[7],oe=r[11],le=r[15];return s[0]=o*T+a*S+c*X+l*C,s[4]=o*A+a*P+c*j+l*W,s[8]=o*R+a*G+c*V+l*oe,s[12]=o*b+a*H+c*K+l*le,s[1]=u*T+h*S+d*X+p*C,s[5]=u*A+h*P+d*j+p*W,s[9]=u*R+h*G+d*V+p*oe,s[13]=u*b+h*H+d*K+p*le,s[2]=g*T+_*S+m*X+f*C,s[6]=g*A+_*P+m*j+f*W,s[10]=g*R+_*G+m*V+f*oe,s[14]=g*b+_*H+m*K+f*le,s[3]=v*T+y*S+x*X+D*C,s[7]=v*A+y*P+x*j+D*W,s[11]=v*R+y*G+x*V+D*oe,s[15]=v*b+y*H+x*K+D*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+s*c*h-r*l*h-s*a*d+i*l*d+r*a*p-i*c*p)+_*(+t*c*p-t*l*d+s*o*d-r*o*p+r*l*u-s*c*u)+m*(+t*l*h-t*a*p-s*o*h+i*o*p+s*a*u-i*l*u)+f*(-r*a*u-t*c*h+t*a*d+r*o*h-i*o*d+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],v=h*m*l-_*d*l+_*c*p-a*m*p-h*c*f+a*d*f,y=g*d*l-u*m*l-g*c*p+o*m*p+u*c*f-o*d*f,x=u*_*l-g*h*l+g*a*p-o*_*p-u*a*f+o*h*f,D=g*h*c-u*_*c-g*a*d+o*_*d+u*a*m-o*h*m,T=t*v+i*y+r*x+s*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=v*A,e[1]=(_*d*s-h*m*s-_*r*p+i*m*p+h*r*f-i*d*f)*A,e[2]=(a*m*s-_*c*s+_*r*l-i*m*l-a*r*f+i*c*f)*A,e[3]=(h*c*s-a*d*s-h*r*l+i*d*l+a*r*p-i*c*p)*A,e[4]=y*A,e[5]=(u*m*s-g*d*s+g*r*p-t*m*p-u*r*f+t*d*f)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*f-t*c*f)*A,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*p+t*c*p)*A,e[8]=x*A,e[9]=(g*h*s-u*_*s-g*i*p+t*_*p+u*i*f-t*h*f)*A,e[10]=(o*_*s-g*a*s+g*i*l-t*_*l-o*i*f+t*a*f)*A,e[11]=(u*a*s-o*h*s-u*i*l+t*h*l+o*i*p-t*a*p)*A,e[12]=D*A,e[13]=(u*_*r-g*h*r+g*i*d-t*_*d-u*i*m+t*h*m)*A,e[14]=(g*a*r-o*_*r-g*i*c+t*_*c+o*i*m-t*a*m)*A,e[15]=(o*h*r-u*a*r+u*i*c-t*h*c-o*i*d+t*a*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,p=s*u,g=s*h,_=o*u,m=o*h,f=a*h,v=c*l,y=c*u,x=c*h,D=i.x,T=i.y,A=i.z;return r[0]=(1-(_+f))*D,r[1]=(p+x)*D,r[2]=(g-y)*D,r[3]=0,r[4]=(p-x)*T,r[5]=(1-(d+f))*T,r[6]=(m+v)*T,r[7]=0,r[8]=(g+y)*A,r[9]=(m-v)*A,r[10]=(1-(d+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Lr.set(r[0],r[1],r[2]).length();const o=Lr.set(r[4],r[5],r[6]).length(),a=Lr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],jn.copy(this);const l=1/s,u=1/o,h=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=bi){const c=this.elements,l=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r);let p,g;if(a===bi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ya)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=bi){const c=this.elements,l=1/(t-e),u=1/(i-r),h=1/(o-s),d=(t+e)*l,p=(i+r)*u;let g,_;if(a===bi)g=(o+s)*h,_=-2*h;else if(a===ya)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Lr=new B,jn=new Nt,$x=new B(0,0,0),Kx=new B(1,1,1),Ui=new B,Ro=new B,Rn=new B,Td=new Nt,Ad=new to;class Ti{constructor(e=0,t=0,i=0,r=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class em{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zx=0;const Cd=new B,Dr=new to,pi=new Nt,Po=new B,As=new B,Jx=new B,Qx=new to,Rd=new B(1,0,0),Pd=new B(0,1,0),Ld=new B(0,0,1),Dd={type:"added"},eM={type:"removed"},Ir={type:"childadded",child:null},gc={type:"childremoved",child:null};class Sn extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const e=new B,t=new Ti,i=new to,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Je}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new em,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Cd.copy(e).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Po.copy(e):Po.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(As,Po,this.up):pi.lookAt(Po,As,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),Dr.setFromRotationMatrix(pi),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eM),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Jx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Sn.DEFAULT_UP=new B(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new B,mi=new B,vc=new B,gi=new B,Ur=new B,Nr=new B,Id=new B,_c=new B,xc=new B,Mc=new B,yc=new Tt,Sc=new Tt,bc=new Tt;class Hn{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),$n.subVectors(e,t),r.cross($n);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){$n.subVectors(r,t),mi.subVectors(i,t),vc.subVectors(e,t);const o=$n.dot($n),a=$n.dot(mi),c=$n.dot(vc),l=mi.dot(mi),u=mi.dot(vc),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return yc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),yc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,i),bc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(yc,s.x),o.addScaledVector(Sc,s.y),o.addScaledVector(bc,s.z),o}static isFrontFacing(e,t,i,r){return $n.subVectors(i,t),mi.subVectors(e,t),$n.cross(mi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),$n.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Hn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ur.subVectors(r,i),Nr.subVectors(s,i),_c.subVectors(e,i);const c=Ur.dot(_c),l=Nr.dot(_c);if(c<=0&&l<=0)return t.copy(i);xc.subVectors(e,r);const u=Ur.dot(xc),h=Nr.dot(xc);if(u>=0&&h<=u)return t.copy(r);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ur,o);Mc.subVectors(e,s);const p=Ur.dot(Mc),g=Nr.dot(Mc);if(g>=0&&p<=g)return t.copy(s);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Nr,a);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Id.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(Id,a);const f=1/(m+_+d);return o=_*f,a=d*f,t.copy(i).addScaledVector(Ur,o).addScaledVector(Nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Ec(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=kx(e,1),t=pn(t,0,1),i=pn(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ec(o,s,e+1/3),this.g=Ec(o,s,e),this.b=Ec(o,s,e-1/3)}return lt.toWorkingColorSpace(this,r),this}setStyle(e,t=Bn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){const i=tm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return lt.fromWorkingColorSpace(rn.copy(this),e),Math.round(pn(rn.r*255,0,255))*65536+Math.round(pn(rn.g*255,0,255))*256+Math.round(pn(rn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(rn.copy(this),t);const i=rn.r,r=rn.g,s=rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Bn){lt.fromWorkingColorSpace(rn.copy(this),e);const t=rn.r,i=rn.g,r=rn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Lo);const i=ac(Ni.h,Lo.h,t),r=ac(Ni.s,Lo.s,t),s=ac(Ni.l,Lo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new qe;qe.NAMES=tm;let tM=0;class io extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=eo(),this.name="",this.blending=Zr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=tl,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zr&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==el&&(i.blendSrc=this.blendSrc),this.blendDst!==tl&&(i.blendDst=this.blendDst),this.blendEquation!==lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wu extends io{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Op,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mi=nM();function nM(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,r[c]=24,r[c|256]=24):(i[c]=31744,i[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function iM(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=pn(n,-65504,65504),Mi.floatView[0]=n;const e=Mi.uint32View[0],t=e>>23&511;return Mi.baseTable[t]+((e&8388607)>>Mi.shiftTable[t])}function rM(n){const e=n>>10;return Mi.uint32View[0]=Mi.mantissaTable[Mi.offsetTable[e]+(n&1023)]+Mi.exponentTable[e],Mi.floatView[0]}const Ud={toHalfFloat:iM,fromHalfFloat:rM},Ft=new B,Do=new dt;class Gn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vd,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Es(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Es(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Es(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Es(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array),r=xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array),r=xn(r,this.array),s=xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vd&&(e.usage=this.usage),e}}class nm extends Gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class im extends Gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends Gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let sM=0;const On=new Nt,wc=new Sn,Fr=new B,Pn=new no,Cs=new no,Yt=new B;class sn extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sM++}),this.uuid=eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kp(e)?im:nm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new no);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ia);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Pn.min,Cs.min),Pn.expandByPoint(Yt),Yt.addVectors(Pn.max,Cs.max),Pn.expandByPoint(Yt)):(Pn.expandByPoint(Cs.min),Pn.expandByPoint(Cs.max))}Pn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Yt.fromBufferAttribute(a,l),c&&(Fr.fromBufferAttribute(e,l),Yt.add(Fr)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new B,c[R]=new B;const l=new B,u=new B,h=new B,d=new dt,p=new dt,g=new dt,_=new B,m=new B;function f(R,b,S){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,S),u.sub(l),h.sub(l),p.sub(d),g.sub(d);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),a[R].add(_),a[b].add(_),a[S].add(_),c[R].add(m),c[b].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,b=v.length;R<b;++R){const S=v[R],P=S.start,G=S.count;for(let H=P,X=P+G;H<X;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const y=new B,x=new B,D=new B,T=new B;function A(R){D.fromBufferAttribute(r,R),T.copy(D);const b=a[R];y.copy(b),y.sub(D.multiplyScalar(D.dot(b))).normalize(),x.crossVectors(T,b);const P=x.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,b=v.length;R<b;++R){const S=v[R],P=S.start,G=S.count;for(let H=P,X=P+G;H<X;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new B,s=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new Gn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new sn,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],h=s[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nd=new Nt,nr=new Qp,Io=new Ia,Fd=new B,Uo=new B,No=new B,Fo=new B,Tc=new B,Oo=new B,Od=new B,ko=new B;class Vn extends Sn{constructor(e=new sn,t=new wu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Oo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(Tc.fromBufferAttribute(h,e),o?Oo.addScaledVector(Tc,u):Oo.addScaledVector(Tc.sub(t),u))}t.add(Oo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),nr.copy(e.ray).recast(e.near),!(Io.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Io,Fd)===null||nr.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(Nd.copy(s).invert(),nr.copy(e.ray).applyMatrix4(Nd),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,D=y;x<D;x+=3){const T=a.getX(x),A=a.getX(x+1),R=a.getX(x+2);r=Bo(this,f,e,i,l,u,h,T,A,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);r=Bo(this,o,e,i,l,u,h,v,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,D=y;x<D;x+=3){const T=x,A=x+1,R=x+2;r=Bo(this,f,e,i,l,u,h,T,A,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=m,y=m+1,x=m+2;r=Bo(this,o,e,i,l,u,h,v,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function oM(n,e,t,i,r,s,o,a){let c;if(e.side===yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Wi,a),c===null)return null;ko.copy(a),ko.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ko);return l<t.near||l>t.far?null:{distance:l,point:ko.clone(),object:n}}function Bo(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Uo),n.getVertexPosition(c,No),n.getVertexPosition(l,Fo);const u=oM(n,e,t,i,Uo,No,Fo,Od);if(u){const h=new B;Hn.getBarycoord(Od,Uo,No,Fo,h),r&&(u.uv=Hn.getInterpolatedAttribute(r,a,c,l,h,new dt)),s&&(u.uv1=Hn.getInterpolatedAttribute(s,a,c,l,h,new dt)),o&&(u.normal=Hn.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new B,materialIndex:0};Hn.getNormal(Uo,No,Fo,d.normal),u.face=d,u.barycoord=h}return u}class ro extends sn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(h,2));function g(_,m,f,v,y,x,D,T,A,R,b){const S=x/A,P=D/R,G=x/2,H=D/2,X=T/2,j=A+1,V=R+1;let K=0,C=0;const W=new B;for(let oe=0;oe<V;oe++){const le=oe*P-H;for(let Pe=0;Pe<j;Pe++){const He=Pe*S-G;W[_]=He*v,W[m]=le*y,W[f]=X,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[f]=T>0?1:-1,u.push(W.x,W.y,W.z),h.push(Pe/A),h.push(1-oe/R),K+=1}}for(let oe=0;oe<R;oe++)for(let le=0;le<A;le++){const Pe=d+le+j*oe,He=d+le+j*(oe+1),Q=d+(le+1)+j*(oe+1),de=d+(le+1)+j*oe;c.push(Pe,He,de),c.push(He,Q,de),C+=6}a.addGroup(p,C,b),p+=C,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function as(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function hn(n){const e={};for(let t=0;t<n.length;t++){const i=as(n[t]);for(const r in i)e[r]=i[r]}return e}function aM(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const cM={clone:as,merge:hn};var lM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ai extends io{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lM,this.fragmentShader=uM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=aM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class sm extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new B,kd=new dt,Bd=new dt;class zn extends sm{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,kd,Bd),t.subVectors(Bd,kd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Or=-90,kr=1;class fM extends Sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zn(Or,kr,e,t);r.layers=this.layers,this.add(r);const s=new zn(Or,kr,e,t);s.layers=this.layers,this.add(s);const o=new zn(Or,kr,e,t);o.layers=this.layers,this.add(o);const a=new zn(Or,kr,e,t);a.layers=this.layers,this.add(a);const c=new zn(Or,kr,e,t);c.layers=this.layers,this.add(c);const l=new zn(Or,kr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class om extends mn{constructor(e,t,i,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:is,super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dM extends gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new om(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ro(5,5,5),s=new ai({name:"CubemapFromEquirect",uniforms:as(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Vi});s.uniforms.tEquirect.value=t;const o=new Vn(r,s),a=t.minFilter;return t.minFilter===fr&&(t.minFilter=Mn),new fM(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Ac=new B,hM=new B,pM=new Je;class ar{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ac.subVectors(i,t).cross(hM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ac),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||pM.getNormalMatrix(e),r=this.coplanarPoint(Ac).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ir=new Ia,zo=new B;class am{constructor(e=new ar,t=new ar,i=new ar,r=new ar,s=new ar,o=new ar){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],d=r[7],p=r[8],g=r[9],_=r[10],m=r[11],f=r[12],v=r[13],y=r[14],x=r[15];if(i[0].setComponents(c-s,d-l,m-p,x-f).normalize(),i[1].setComponents(c+s,d+l,m+p,x+f).normalize(),i[2].setComponents(c+o,d+u,m+g,x+v).normalize(),i[3].setComponents(c-o,d-u,m-g,x-v).normalize(),i[4].setComponents(c-a,d-h,m-_,x-y).normalize(),t===bi)i[5].setComponents(c+a,d+h,m+_,x+y).normalize();else if(t===ya)i[5].setComponents(a,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){return ir.center.set(0,0,0),ir.radius=.7071067811865476,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(zo.x=r.normal.x>0?e.max.x:e.min.x,zo.y=r.normal.y>0?e.max.y:e.min.y,zo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function mM(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}class cs extends sn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const v=f*d-o;for(let y=0;y<l;y++){const x=y*h-s;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){const y=v+l*f,x=v+l*(f+1),D=v+1+l*(f+1),T=v+1+l*f;p.push(y,x,T),p.push(x,D,T)}this.setIndex(p),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cs(e.width,e.height,e.widthSegments,e.heightSegments)}}var gM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_M=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,MM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,SM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,EM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,wM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,TM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,AM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,CM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,RM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,PM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,LM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,DM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,IM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,FM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,OM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,BM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,zM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,HM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,VM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,GM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,WM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YM="gl_FragColor = linearToOutputTexel( gl_FragColor );",qM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$M=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,KM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ZM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,QM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ny=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ay=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,cy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,py=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,my=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_y=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,My=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Py=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Uy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ky=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,eS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,iS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_S=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,SS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ES=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,CS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,PS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,US=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,FS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,OS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,VS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,WS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,XS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,YS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:gM,alphahash_pars_fragment:vM,alphamap_fragment:_M,alphamap_pars_fragment:xM,alphatest_fragment:MM,alphatest_pars_fragment:yM,aomap_fragment:SM,aomap_pars_fragment:bM,batching_pars_vertex:EM,batching_vertex:wM,begin_vertex:TM,beginnormal_vertex:AM,bsdfs:CM,iridescence_fragment:RM,bumpmap_pars_fragment:PM,clipping_planes_fragment:LM,clipping_planes_pars_fragment:DM,clipping_planes_pars_vertex:IM,clipping_planes_vertex:UM,color_fragment:NM,color_pars_fragment:FM,color_pars_vertex:OM,color_vertex:kM,common:BM,cube_uv_reflection_fragment:zM,defaultnormal_vertex:HM,displacementmap_pars_vertex:VM,displacementmap_vertex:GM,emissivemap_fragment:WM,emissivemap_pars_fragment:XM,colorspace_fragment:YM,colorspace_pars_fragment:qM,envmap_fragment:jM,envmap_common_pars_fragment:$M,envmap_pars_fragment:KM,envmap_pars_vertex:ZM,envmap_physical_pars_fragment:cy,envmap_vertex:JM,fog_vertex:QM,fog_pars_vertex:ey,fog_fragment:ty,fog_pars_fragment:ny,gradientmap_pars_fragment:iy,lightmap_pars_fragment:ry,lights_lambert_fragment:sy,lights_lambert_pars_fragment:oy,lights_pars_begin:ay,lights_toon_fragment:ly,lights_toon_pars_fragment:uy,lights_phong_fragment:fy,lights_phong_pars_fragment:dy,lights_physical_fragment:hy,lights_physical_pars_fragment:py,lights_fragment_begin:my,lights_fragment_maps:gy,lights_fragment_end:vy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:xy,logdepthbuf_pars_vertex:My,logdepthbuf_vertex:yy,map_fragment:Sy,map_pars_fragment:by,map_particle_fragment:Ey,map_particle_pars_fragment:wy,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ay,morphinstance_vertex:Cy,morphcolor_vertex:Ry,morphnormal_vertex:Py,morphtarget_pars_vertex:Ly,morphtarget_vertex:Dy,normal_fragment_begin:Iy,normal_fragment_maps:Uy,normal_pars_fragment:Ny,normal_pars_vertex:Fy,normal_vertex:Oy,normalmap_pars_fragment:ky,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:zy,clearcoat_pars_fragment:Hy,iridescence_pars_fragment:Vy,opaque_fragment:Gy,packing:Wy,premultiplied_alpha_fragment:Xy,project_vertex:Yy,dithering_fragment:qy,dithering_pars_fragment:jy,roughnessmap_fragment:$y,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:Zy,shadowmap_pars_vertex:Jy,shadowmap_vertex:Qy,shadowmask_pars_fragment:eS,skinbase_vertex:tS,skinning_pars_vertex:nS,skinning_vertex:iS,skinnormal_vertex:rS,specularmap_fragment:sS,specularmap_pars_fragment:oS,tonemapping_fragment:aS,tonemapping_pars_fragment:cS,transmission_fragment:lS,transmission_pars_fragment:uS,uv_pars_fragment:fS,uv_pars_vertex:dS,uv_vertex:hS,worldpos_vertex:pS,background_vert:mS,background_frag:gS,backgroundCube_vert:vS,backgroundCube_frag:_S,cube_vert:xS,cube_frag:MS,depth_vert:yS,depth_frag:SS,distanceRGBA_vert:bS,distanceRGBA_frag:ES,equirect_vert:wS,equirect_frag:TS,linedashed_vert:AS,linedashed_frag:CS,meshbasic_vert:RS,meshbasic_frag:PS,meshlambert_vert:LS,meshlambert_frag:DS,meshmatcap_vert:IS,meshmatcap_frag:US,meshnormal_vert:NS,meshnormal_frag:FS,meshphong_vert:OS,meshphong_frag:kS,meshphysical_vert:BS,meshphysical_frag:zS,meshtoon_vert:HS,meshtoon_frag:VS,points_vert:GS,points_frag:WS,shadow_vert:XS,shadow_frag:YS,sprite_vert:qS,sprite_frag:jS},xe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},oi={basic:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new qe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:hn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:hn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new qe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:hn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:hn([xe.points,xe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:hn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:hn([xe.common,xe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:hn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:hn([xe.sprite,xe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:hn([xe.common,xe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:hn([xe.lights,xe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};oi.physical={uniforms:hn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Ho={r:0,b:0,g:0},rr=new Ti,$S=new Nt;function KS(n,e,t,i,r,s,o){const a=new qe(0);let c=s===!0?0:1,l,u,h=null,d=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function _(v){let y=!1;const x=g(v);x===null?f(a,c):x&&x.isColor&&(f(x,1),y=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===La)?(u===void 0&&(u=new Vn(new ro(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:as(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),rr.copy(y.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($S.makeRotationFromEuler(rr)),u.material.toneMapped=lt.getTransfer(x.colorSpace)!==yt,(h!==x||d!==x.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,p=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Vn(new cs(2,2),new ai({name:"BackgroundMaterial",uniforms:as(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,y){v.getRGB(Ho,rm(n)),i.buffers.color.setClear(Ho.r,Ho.g,Ho.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:_,addToRenderList:m}}function ZS(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(S,P,G,H,X){let j=!1;const V=h(H,G,P);s!==V&&(s=V,l(s.object)),j=p(S,H,G,X),j&&g(S,H,G,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,x(S,P,G,H),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,P,G){const H=G.wireframe===!0;let X=i[S.id];X===void 0&&(X={},i[S.id]=X);let j=X[P.id];j===void 0&&(j={},X[P.id]=j);let V=j[H];return V===void 0&&(V=d(c()),j[H]=V),V}function d(S){const P=[],G=[],H=[];for(let X=0;X<t;X++)P[X]=0,G[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:G,attributeDivisors:H,object:S,attributes:{},index:null}}function p(S,P,G,H){const X=s.attributes,j=P.attributes;let V=0;const K=G.getAttributes();for(const C in K)if(K[C].location>=0){const oe=X[C];let le=j[C];if(le===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),oe===void 0||oe.attribute!==le||le&&oe.data!==le.data)return!0;V++}return s.attributesNum!==V||s.index!==H}function g(S,P,G,H){const X={},j=P.attributes;let V=0;const K=G.getAttributes();for(const C in K)if(K[C].location>=0){let oe=j[C];oe===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor));const le={};le.attribute=oe,oe&&oe.data&&(le.data=oe.data),X[C]=le,V++}s.attributes=X,s.attributesNum=V,s.index=H}function _(){const S=s.newAttributes;for(let P=0,G=S.length;P<G;P++)S[P]=0}function m(S){f(S,0)}function f(S,P){const G=s.newAttributes,H=s.enabledAttributes,X=s.attributeDivisors;G[S]=1,H[S]===0&&(n.enableVertexAttribArray(S),H[S]=1),X[S]!==P&&(n.vertexAttribDivisor(S,P),X[S]=P)}function v(){const S=s.newAttributes,P=s.enabledAttributes;for(let G=0,H=P.length;G<H;G++)P[G]!==S[G]&&(n.disableVertexAttribArray(G),P[G]=0)}function y(S,P,G,H,X,j,V){V===!0?n.vertexAttribIPointer(S,P,G,X,j):n.vertexAttribPointer(S,P,G,H,X,j)}function x(S,P,G,H){_();const X=H.attributes,j=G.getAttributes(),V=P.defaultAttributeValues;for(const K in j){const C=j[K];if(C.location>=0){let W=X[K];if(W===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){const oe=W.normalized,le=W.itemSize,Pe=e.get(W);if(Pe===void 0)continue;const He=Pe.buffer,Q=Pe.type,de=Pe.bytesPerElement,Le=Q===n.INT||Q===n.UNSIGNED_INT||W.gpuType===xu;if(W.isInterleavedBufferAttribute){const ve=W.data,We=ve.stride,k=W.offset;if(ve.isInstancedInterleavedBuffer){for(let re=0;re<C.locationSize;re++)f(C.location+re,ve.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let re=0;re<C.locationSize;re++)m(C.location+re);n.bindBuffer(n.ARRAY_BUFFER,He);for(let re=0;re<C.locationSize;re++)y(C.location+re,le/C.locationSize,Q,oe,We*de,(k+le/C.locationSize*re)*de,Le)}else{if(W.isInstancedBufferAttribute){for(let ve=0;ve<C.locationSize;ve++)f(C.location+ve,W.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ve=0;ve<C.locationSize;ve++)m(C.location+ve);n.bindBuffer(n.ARRAY_BUFFER,He);for(let ve=0;ve<C.locationSize;ve++)y(C.location+ve,le/C.locationSize,Q,oe,le*de,le/C.locationSize*ve*de,Le)}}else if(V!==void 0){const oe=V[K];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(C.location,oe);break;case 3:n.vertexAttrib3fv(C.location,oe);break;case 4:n.vertexAttrib4fv(C.location,oe);break;default:n.vertexAttrib1fv(C.location,oe)}}}}v()}function D(){R();for(const S in i){const P=i[S];for(const G in P){const H=P[G];for(const X in H)u(H[X].object),delete H[X];delete P[G]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const G in P){const H=P[G];for(const X in H)u(H[X].object),delete H[X];delete P[G]}delete i[S.id]}function A(S){for(const P in i){const G=i[P];if(G[S.id]===void 0)continue;const H=G[S.id];for(const X in H)u(H[X].object),delete H[X];delete G[S.id]}}function R(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function JS(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function c(l,u,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function QS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Dn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==wi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Si&&!R)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:D,maxSamples:T}}function eb(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ar,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const v=s?0:i,y=v*4;let x=f.clippingState||null;c.value=x,x=u(g,d,y,p);for(let D=0;D!==y;++D)x[D]=t[D];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,x=p;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function tb(n){let e=new WeakMap;function t(o,a){return a===ll?o.mapping=is:a===ul&&(o.mapping=rs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ll||a===ul)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new dM(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class nb extends sm{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Yr=4,zd=[.125,.215,.35,.446,.526,.582],ur=20,Cc=new nb,Hd=new qe;let Rc=null,Pc=0,Lc=0,Dc=!1;const cr=(1+Math.sqrt(5))/2,Br=1/cr,Vd=[new B(-cr,Br,0),new B(cr,Br,0),new B(-Br,0,cr),new B(Br,0,cr),new B(0,cr,-Br),new B(0,cr,Br),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];class Gd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rc,Pc,Lc),this._renderer.xr.enabled=Dc,e.scissorTest=!1,Vo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:mr,format:Dn,colorSpace:us,depthBuffer:!1},r=Wd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wd(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ib(s)),this._blurMaterial=rb(s,e,t)}return r}_compileMaterial(e){const t=new Vn(this._lodPlanes[0],e);this._renderer.compile(t,Cc)}_sceneToCubeUV(e,t,i,r){const a=new zn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Hd),u.toneMapping=Gi,u.autoClear=!1;const p=new wu({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new Vn(new ro,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Hd),_=!0);for(let f=0;f<6;f++){const v=f%3;v===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):v===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const y=this._cubeSize;Vo(r,v*y,f>2?y:0,y,y),u.setRenderTarget(r),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===is||e.mapping===rs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Vn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Vo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Cc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Vd[(r-s-1)%Vd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Vn(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ur-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):ur;m>ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ur}`);const f=[];let v=0;for(let A=0;A<ur;++A){const R=A/_,b=Math.exp(-R*R/2);f.push(b),A===0?v+=b:A<m&&(v+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const x=this._sizeLods[r],D=3*x*(r>y-Yr?r-y+Yr:0),T=4*(this._cubeSize-x);Vo(t,D,T,3*x,2*x),c.setRenderTarget(t),c.render(h,Cc)}}function ib(n){const e=[],t=[],i=[];let r=n;const s=n-Yr+1+zd.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Yr?c=zd[o-n+Yr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*p),y=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,R=T>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(b,_*g*T),y.set(d,m*g*T);const S=[T,T,T,T,T,T];x.set(S,f*g*T)}const D=new sn;D.setAttribute("position",new Gn(v,_)),D.setAttribute("uv",new Gn(y,m)),D.setAttribute("faceIndex",new Gn(x,f)),e.push(D),r>Yr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Wd(n,e,t){const i=new gr(n,e,t);return i.texture.mapping=La,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function rb(n,e,t){const i=new Float32Array(ur),r=new B(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Xd(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Yd(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Tu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ll||c===ul,u=c===is||c===rs;if(l||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Gd(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Gd(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ob(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Is("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ab(n,e,t,i){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],n.ARRAY_BUFFER)}}function l(h){const d=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let y=0,x=v.length;y<x;y+=3){const D=v[y+0],T=v[y+1],A=v[y+2];d.push(D,T,T,A,A,D)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const D=y+0,T=y+1,A=y+2;d.push(D,T,T,A,A,D)}}else return;const m=new(Kp(d)?im:nm)(d,1);m.version=_;const f=s.get(h);f&&e.remove(f),s.set(h,m)}function u(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function cb(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*_[v];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function lb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ub(n,e,t){const i=new WeakMap,r=new Tt;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,D=1;x>e.maxTextureSize&&(D=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const T=new Float32Array(x*D*4*h),A=new Jp(T,x,D,h);A.type=Si,A.needsUpdate=!0;const R=y*4;for(let S=0;S<h;S++){const P=m[S],G=f[S],H=v[S],X=x*D*4*S;for(let j=0;j<P.count;j++){const V=j*R;p===!0&&(r.fromBufferAttribute(P,j),T[X+V+0]=r.x,T[X+V+1]=r.y,T[X+V+2]=r.z,T[X+V+3]=0),g===!0&&(r.fromBufferAttribute(G,j),T[X+V+4]=r.x,T[X+V+5]=r.y,T[X+V+6]=r.z,T[X+V+7]=0),_===!0&&(r.fromBufferAttribute(H,j),T[X+V+8]=r.x,T[X+V+9]=r.y,T[X+V+10]=r.z,T[X+V+11]=H.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new dt(x,D)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function fb(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}class lm extends mn{constructor(e,t,i,r,s,o,a,c,l,u=Jr){if(u!==Jr&&u!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Jr&&(i=pr),i===void 0&&u===os&&(i=ss),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:In,this.minFilter=c!==void 0?c:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const um=new mn,qd=new lm(1,1),fm=new Jp,dm=new qx,hm=new om,jd=[],$d=[],Kd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function ds(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=jd[r];if(s===void 0&&(s=new Float32Array(r),jd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ua(n,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function db(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function gb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Jd.set(i),n.uniformMatrix2fv(this.addr,!1,Jd),Wt(t,i)}}function vb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Zd.set(i),n.uniformMatrix3fv(this.addr,!1,Zd),Wt(t,i)}}function _b(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Kd.set(i),n.uniformMatrix4fv(this.addr,!1,Kd),Wt(t,i)}}function xb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function yb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function Sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function bb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Eb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function Tb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function Ab(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(qd.compareFunction=$p,s=qd):s=um,t.setTexture2D(e||s,r)}function Cb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||dm,r)}function Rb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||hm,r)}function Pb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||fm,r)}function Lb(n){switch(n){case 5126:return db;case 35664:return hb;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return vb;case 35676:return _b;case 5124:case 35670:return xb;case 35667:case 35671:return Mb;case 35668:case 35672:return yb;case 35669:case 35673:return Sb;case 5125:return bb;case 36294:return Eb;case 36295:return wb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Cb;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Pb}}function Db(n,e){n.uniform1fv(this.addr,e)}function Ib(n,e){const t=ds(e,this.size,2);n.uniform2fv(this.addr,t)}function Ub(n,e){const t=ds(e,this.size,3);n.uniform3fv(this.addr,t)}function Nb(n,e){const t=ds(e,this.size,4);n.uniform4fv(this.addr,t)}function Fb(n,e){const t=ds(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ob(n,e){const t=ds(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function kb(n,e){const t=ds(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Bb(n,e){n.uniform1iv(this.addr,e)}function zb(n,e){n.uniform2iv(this.addr,e)}function Hb(n,e){n.uniform3iv(this.addr,e)}function Vb(n,e){n.uniform4iv(this.addr,e)}function Gb(n,e){n.uniform1uiv(this.addr,e)}function Wb(n,e){n.uniform2uiv(this.addr,e)}function Xb(n,e){n.uniform3uiv(this.addr,e)}function Yb(n,e){n.uniform4uiv(this.addr,e)}function qb(n,e,t){const i=this.cache,r=e.length,s=Ua(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||um,s[o])}function jb(n,e,t){const i=this.cache,r=e.length,s=Ua(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||dm,s[o])}function $b(n,e,t){const i=this.cache,r=e.length,s=Ua(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||hm,s[o])}function Kb(n,e,t){const i=this.cache,r=e.length,s=Ua(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||fm,s[o])}function Zb(n){switch(n){case 5126:return Db;case 35664:return Ib;case 35665:return Ub;case 35666:return Nb;case 35674:return Fb;case 35675:return Ob;case 35676:return kb;case 5124:case 35670:return Bb;case 35667:case 35671:return zb;case 35668:case 35672:return Hb;case 35669:case 35673:return Vb;case 5125:return Gb;case 36294:return Wb;case 36295:return Xb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return qb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Kb}}class Jb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Lb(t.type)}}class Qb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zb(t.type)}}class eE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ic=/(\w+)(\])?(\[|\.)?/g;function Qd(n,e){n.seq.push(e),n.map[e.id]=e}function tE(n,e,t){const i=n.name,r=i.length;for(Ic.lastIndex=0;;){const s=Ic.exec(i),o=Ic.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Qd(t,l===void 0?new Jb(a,n,e):new Qb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new eE(a),Qd(t,h)),t=h}}}class ma{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);tE(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function eh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const nE=37297;let iE=0;function rE(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const th=new Je;function sE(n){lt._getMatrix(th,lt.workingColorSpace,n);const e=`mat3( ${th.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Da:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+rE(n.getShaderSource(e),o)}else return r}function oE(n,e){const t=sE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function aE(n,e){let t;switch(e){case xx:t="Linear";break;case Mx:t="Reinhard";break;case yx:t="Cineon";break;case Sx:t="ACESFilmic";break;case Ex:t="AgX";break;case wx:t="Neutral";break;case bx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Go=new B;function cE(){lt.getLuminanceCoefficients(Go);const n=Go.x.toFixed(4),e=Go.y.toFixed(4),t=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function uE(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fE(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Us(n){return n!==""}function ih(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dE=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(n){return n.replace(dE,pE)}const hE=new Map;function pE(n,e){let t=et[e];if(t===void 0){const i=hE.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return zl(t)}const mE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sh(n){return n.replace(mE,gE)}function gE(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function oh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===J_?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function _E(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case is:case rs:e="ENVMAP_TYPE_CUBE";break;case La:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xE(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===rs&&(e="ENVMAP_MODE_REFRACTION"),e}function ME(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Op:e="ENVMAP_BLENDING_MULTIPLY";break;case vx:e="ENVMAP_BLENDING_MIX";break;case _x:e="ENVMAP_BLENDING_ADD";break}return e}function yE(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function SE(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=vE(t),l=_E(t),u=xE(t),h=ME(t),d=yE(t),p=lE(t),g=uE(s),_=r.createProgram();let m,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Us).join(`
`),f.length>0&&(f+=`
`)):(m=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),f=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?et.tonemapping_pars_fragment:"",t.toneMapping!==Gi?aE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,oE("linearToOutputTexel",t.outputColorSpace),cE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),o=zl(o),o=ih(o,t),o=rh(o,t),a=zl(a),a=ih(a,t),a=rh(a,t),o=sh(o),a=sh(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===_d?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=v+m+o,x=v+f+a,D=eh(r,r.VERTEX_SHADER,y),T=eh(r,r.FRAGMENT_SHADER,x);r.attachShader(_,D),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(P){if(n.debug.checkShaderErrors){const G=r.getProgramInfoLog(_).trim(),H=r.getShaderInfoLog(D).trim(),X=r.getShaderInfoLog(T).trim();let j=!0,V=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,D,T);else{const K=nh(r,D,"vertex"),C=nh(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+K+`
`+C)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||X==="")&&(V=!1);V&&(P.diagnostics={runnable:j,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:X,prefix:f}})}r.deleteShader(D),r.deleteShader(T),R=new ma(r,_),b=fE(r,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,nE)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iE++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=T,this}let bE=0;class EE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new wE(e),t.set(e,i)),i}}class wE{constructor(e){this.id=bE++,this.code=e,this.usedTimes=0}}function TE(n,e,t,i,r,s,o){const a=new em,c=new EE,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,P,G,H){const X=G.fog,j=H.geometry,V=b.isMeshStandardMaterial?G.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),C=K&&K.mapping===La?K.image.height:null,W=g[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const oe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,le=oe!==void 0?oe.length:0;let Pe=0;j.morphAttributes.position!==void 0&&(Pe=1),j.morphAttributes.normal!==void 0&&(Pe=2),j.morphAttributes.color!==void 0&&(Pe=3);let He,Q,de,Le;if(W){const rt=oi[W];He=rt.vertexShader,Q=rt.fragmentShader}else He=b.vertexShader,Q=b.fragmentShader,c.update(b),de=c.getVertexShaderID(b),Le=c.getFragmentShaderID(b);const ve=n.getRenderTarget(),We=n.state.buffers.depth.getReversed(),k=H.isInstancedMesh===!0,re=H.isBatchedMesh===!0,be=!!b.map,ce=!!b.matcap,Te=!!K,I=!!b.aoMap,Ye=!!b.lightMap,Me=!!b.bumpMap,ge=!!b.normalMap,Ce=!!b.displacementMap,Ve=!!b.emissiveMap,Ie=!!b.metalnessMap,w=!!b.roughnessMap,M=b.anisotropy>0,z=b.clearcoat>0,J=b.dispersion>0,ne=b.iridescence>0,$=b.sheen>0,_e=b.transmission>0,pe=M&&!!b.anisotropyMap,Ee=z&&!!b.clearcoatMap,Oe=z&&!!b.clearcoatNormalMap,U=z&&!!b.clearcoatRoughnessMap,te=ne&&!!b.iridescenceMap,Ae=ne&&!!b.iridescenceThicknessMap,ke=$&&!!b.sheenColorMap,Re=$&&!!b.sheenRoughnessMap,tt=!!b.specularMap,Ke=!!b.specularColorMap,ht=!!b.specularIntensityMap,N=_e&&!!b.transmissionMap,ue=_e&&!!b.thicknessMap,Z=!!b.gradientMap,ie=!!b.alphaMap,we=b.alphaTest>0,ye=!!b.alphaHash,ze=!!b.extensions;let _t=Gi;b.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(_t=n.toneMapping);const ct={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:He,fragmentShader:Q,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:Le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:re,batchingColor:re&&H._colorsTexture!==null,instancing:k,instancingColor:k&&H.instanceColor!==null,instancingMorph:k&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:us,alphaToCoverage:!!b.alphaToCoverage,map:be,matcap:ce,envMap:Te,envMapMode:Te&&K.mapping,envMapCubeUVHeight:C,aoMap:I,lightMap:Ye,bumpMap:Me,normalMap:ge,displacementMap:d&&Ce,emissiveMap:Ve,normalMapObjectSpace:ge&&b.normalMapType===Px,normalMapTangentSpace:ge&&b.normalMapType===Rx,metalnessMap:Ie,roughnessMap:w,anisotropy:M,anisotropyMap:pe,clearcoat:z,clearcoatMap:Ee,clearcoatNormalMap:Oe,clearcoatRoughnessMap:U,dispersion:J,iridescence:ne,iridescenceMap:te,iridescenceThicknessMap:Ae,sheen:$,sheenColorMap:ke,sheenRoughnessMap:Re,specularMap:tt,specularColorMap:Ke,specularIntensityMap:ht,transmission:_e,transmissionMap:N,thicknessMap:ue,gradientMap:Z,opaque:b.transparent===!1&&b.blending===Zr&&b.alphaToCoverage===!1,alphaMap:ie,alphaTest:we,alphaHash:ye,combine:b.combine,mapUv:be&&_(b.map.channel),aoMapUv:I&&_(b.aoMap.channel),lightMapUv:Ye&&_(b.lightMap.channel),bumpMapUv:Me&&_(b.bumpMap.channel),normalMapUv:ge&&_(b.normalMap.channel),displacementMapUv:Ce&&_(b.displacementMap.channel),emissiveMapUv:Ve&&_(b.emissiveMap.channel),metalnessMapUv:Ie&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:pe&&_(b.anisotropyMap.channel),clearcoatMapUv:Ee&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Re&&_(b.sheenRoughnessMap.channel),specularMapUv:tt&&_(b.specularMap.channel),specularColorMapUv:Ke&&_(b.specularColorMap.channel),specularIntensityMapUv:ht&&_(b.specularIntensityMap.channel),transmissionMapUv:N&&_(b.transmissionMap.channel),thicknessMapUv:ue&&_(b.thicknessMap.channel),alphaMapUv:ie&&_(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ge||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!j.attributes.uv&&(be||ie),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:We,skinning:H.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Pe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,decodeVideoTexture:be&&b.map.isVideoTexture===!0&&lt.getTransfer(b.map.colorSpace)===yt,decodeVideoTextureEmissive:Ve&&b.emissiveMap.isVideoTexture===!0&&lt.getTransfer(b.emissiveMap.colorSpace)===yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Zn,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function f(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(v(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=g[b.type];let P;if(S){const G=oi[S];P=cM.clone(G.uniforms)}else P=b.uniforms;return P}function D(b,S){let P;for(let G=0,H=u.length;G<H;G++){const X=u[G];if(X.cacheKey===S){P=X,++P.usedTimes;break}}return P===void 0&&(P=new SE(n,S,b,s),u.push(P)),P}function T(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function A(b){c.remove(b)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:D,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:R}}function AE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function CE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ah(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ch(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,p,g,_,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function a(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||CE),i.length>1&&i.sort(d||ah),r.length>1&&r.sort(d||ah)}function u(){for(let h=e,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function RE(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new ch,n.set(i,[o])):r>=s.length?(o=new ch,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function PE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new qe};break;case"SpotLight":t={position:new B,direction:new B,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function LE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let DE=0;function IE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function UE(n){const e=new PE,t=LE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);const r=new B,s=new Nt,o=new Nt;function a(l){let u=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,v=0,y=0,x=0,D=0,T=0,A=0;l.sort(IE);for(let b=0,S=l.length;b<S;b++){const P=l[b],G=P.color,H=P.intensity,X=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=G.r*H,h+=G.g*H,d+=G.b*H;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],H);A++}else if(P.isDirectionalLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,C=t.get(P);C.shadowIntensity=K.intensity,C.shadowBias=K.bias,C.shadowNormalBias=K.normalBias,C.shadowRadius=K.radius,C.shadowMapSize=K.mapSize,i.directionalShadow[p]=C,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=P.shadow.matrix,v++}i.directional[p]=V,p++}else if(P.isSpotLight){const V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(G).multiplyScalar(H),V.distance=X,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[_]=V;const K=P.shadow;if(P.map&&(i.spotLightMap[D]=P.map,D++,K.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[_]=K.matrix,P.castShadow){const C=t.get(P);C.shadowIntensity=K.intensity,C.shadowBias=K.bias,C.shadowNormalBias=K.normalBias,C.shadowRadius=K.radius,C.shadowMapSize=K.mapSize,i.spotShadow[_]=C,i.spotShadowMap[_]=j,x++}_++}else if(P.isRectAreaLight){const V=e.get(P);V.color.copy(G).multiplyScalar(H),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=V,m++}else if(P.isPointLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const K=P.shadow,C=t.get(P);C.shadowIntensity=K.intensity,C.shadowBias=K.bias,C.shadowNormalBias=K.normalBias,C.shadowRadius=K.radius,C.shadowMapSize=K.mapSize,C.shadowCameraNear=K.camera.near,C.shadowCameraFar=K.camera.far,i.pointShadow[g]=C,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=V,g++}else if(P.isHemisphereLight){const V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(H),V.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[f]=V,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==D||R.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+D-T,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=D,R.numLightProbes=A,i.version=DE++)}function c(l,u){let h=0,d=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){const y=l[f];if(y.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(y.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function lh(n){const e=new UE(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function NE(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new lh(n),e.set(r,[a])):s>=o.length?(a=new lh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class FE extends io{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ax,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class OE extends io{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const kE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function zE(n,e,t){let i=new am;const r=new dt,s=new dt,o=new Tt,a=new FE({depthPacking:Cx}),c=new OE,l={},u=t.maxTextureSize,h={[Wi]:yn,[yn]:Wi,[Zn]:Zn},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:kE,fragmentShader:BE}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Vn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fp;let f=this.type;this.render=function(T,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Vi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const H=f!==_i&&this.type===_i,X=f===_i&&this.type!==_i;for(let j=0,V=T.length;j<V;j++){const K=T[j],C=K.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;r.copy(C.mapSize);const W=C.getFrameExtents();if(r.multiply(W),s.copy(C.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/W.x),r.x=s.x*W.x,C.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/W.y),r.y=s.y*W.y,C.mapSize.y=s.y)),C.map===null||H===!0||X===!0){const le=this.type!==_i?{minFilter:In,magFilter:In}:{};C.map!==null&&C.map.dispose(),C.map=new gr(r.x,r.y,le),C.map.texture.name=K.name+".shadowMap",C.camera.updateProjectionMatrix()}n.setRenderTarget(C.map),n.clear();const oe=C.getViewportCount();for(let le=0;le<oe;le++){const Pe=C.getViewport(le);o.set(s.x*Pe.x,s.y*Pe.y,s.x*Pe.z,s.y*Pe.w),G.viewport(o),C.updateMatrices(K,le),i=C.getFrustum(),x(A,R,C.camera,K,this.type)}C.isPointLightShadow!==!0&&this.type===_i&&v(C,R),C.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,P)};function v(T,A){const R=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new gr(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,R,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,R,p,_,null)}function y(T,A,R,b){let S=null;const P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const G=S.uuid,H=A.uuid;let X=l[G];X===void 0&&(X={},l[G]=X);let j=X[H];j===void 0&&(j=S.clone(),X[H]=j,A.addEventListener("dispose",D)),S=j}if(S.visible=A.visible,S.wireframe=A.wireframe,b===_i?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const G=n.properties.get(S);G.light=R}return S}function x(T,A,R,b,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===_i)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const H=e.update(T),X=T.material;if(Array.isArray(X)){const j=H.groups;for(let V=0,K=j.length;V<K;V++){const C=j[V],W=X[C.materialIndex];if(W&&W.visible){const oe=y(T,W,b,S);T.onBeforeShadow(n,T,A,R,H,oe,C),n.renderBufferDirect(R,null,H,oe,T,C),T.onAfterShadow(n,T,A,R,H,oe,C)}}}else if(X.visible){const j=y(T,X,b,S);T.onBeforeShadow(n,T,A,R,H,j,null),n.renderBufferDirect(R,null,H,j,T,null),T.onAfterShadow(n,T,A,R,H,j,null)}}const G=T.children;for(let H=0,X=G.length;H<X;H++)x(G[H],A,R,b,S)}function D(T){T.target.removeEventListener("dispose",D);for(const R in l){const b=l[R],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const HE={[nl]:il,[rl]:al,[sl]:cl,[ns]:ol,[il]:nl,[al]:rl,[cl]:sl,[ol]:ns};function VE(n,e){function t(){let N=!1;const ue=new Tt;let Z=null;const ie=new Tt(0,0,0,0);return{setMask:function(we){Z!==we&&!N&&(n.colorMask(we,we,we,we),Z=we)},setLocked:function(we){N=we},setClear:function(we,ye,ze,_t,ct){ct===!0&&(we*=_t,ye*=_t,ze*=_t),ue.set(we,ye,ze,_t),ie.equals(ue)===!1&&(n.clearColor(we,ye,ze,_t),ie.copy(ue))},reset:function(){N=!1,Z=null,ie.set(-1,0,0,0)}}}function i(){let N=!1,ue=!1,Z=null,ie=null,we=null;return{setReversed:function(ye){if(ue!==ye){const ze=e.get("EXT_clip_control");ue?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);const _t=we;we=null,this.setClear(_t)}ue=ye},getReversed:function(){return ue},setTest:function(ye){ye?ve(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(ye){Z!==ye&&!N&&(n.depthMask(ye),Z=ye)},setFunc:function(ye){if(ue&&(ye=HE[ye]),ie!==ye){switch(ye){case nl:n.depthFunc(n.NEVER);break;case il:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case sl:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case al:n.depthFunc(n.GREATER);break;case cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=ye}},setLocked:function(ye){N=ye},setClear:function(ye){we!==ye&&(ue&&(ye=1-ye),n.clearDepth(ye),we=ye)},reset:function(){N=!1,Z=null,ie=null,we=null,ue=!1}}}function r(){let N=!1,ue=null,Z=null,ie=null,we=null,ye=null,ze=null,_t=null,ct=null;return{setTest:function(rt){N||(rt?ve(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(rt){ue!==rt&&!N&&(n.stencilMask(rt),ue=rt)},setFunc:function(rt,on,an){(Z!==rt||ie!==on||we!==an)&&(n.stencilFunc(rt,on,an),Z=rt,ie=on,we=an)},setOp:function(rt,on,an){(ye!==rt||ze!==on||_t!==an)&&(n.stencilOp(rt,on,an),ye=rt,ze=on,_t=an)},setLocked:function(rt){N=rt},setClear:function(rt){ct!==rt&&(n.clearStencil(rt),ct=rt)},reset:function(){N=!1,ue=null,Z=null,ie=null,we=null,ye=null,ze=null,_t=null,ct=null}}}const s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,y=null,x=null,D=null,T=null,A=new qe(0,0,0),R=0,b=!1,S=null,P=null,G=null,H=null,X=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,K=0;const C=n.getParameter(n.VERSION);C.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(C)[1]),V=K>=1):C.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),V=K>=2);let W=null,oe={};const le=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),He=new Tt().fromArray(le),Q=new Tt().fromArray(Pe);function de(N,ue,Z,ie){const we=new Uint8Array(4),ye=n.createTexture();n.bindTexture(N,ye),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<Z;ze++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(ue+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return ye}const Le={};Le[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(ns),Me(!1),ge(dd),ve(n.CULL_FACE),I(Vi);function ve(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function We(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function k(N,ue){return h[N]!==ue?(n.bindFramebuffer(N,ue),h[N]=ue,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ue),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function re(N,ue){let Z=p,ie=!1;if(N){Z=d.get(ue),Z===void 0&&(Z=[],d.set(ue,Z));const we=N.textures;if(Z.length!==we.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,ze=we.length;ye<ze;ye++)Z[ye]=n.COLOR_ATTACHMENT0+ye;Z.length=we.length,ie=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ie=!0);ie&&n.drawBuffers(Z)}function be(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const ce={[lr]:n.FUNC_ADD,[ex]:n.FUNC_SUBTRACT,[tx]:n.FUNC_REVERSE_SUBTRACT};ce[nx]=n.MIN,ce[ix]=n.MAX;const Te={[rx]:n.ZERO,[sx]:n.ONE,[ox]:n.SRC_COLOR,[el]:n.SRC_ALPHA,[dx]:n.SRC_ALPHA_SATURATE,[ux]:n.DST_COLOR,[cx]:n.DST_ALPHA,[ax]:n.ONE_MINUS_SRC_COLOR,[tl]:n.ONE_MINUS_SRC_ALPHA,[fx]:n.ONE_MINUS_DST_COLOR,[lx]:n.ONE_MINUS_DST_ALPHA,[hx]:n.CONSTANT_COLOR,[px]:n.ONE_MINUS_CONSTANT_COLOR,[mx]:n.CONSTANT_ALPHA,[gx]:n.ONE_MINUS_CONSTANT_ALPHA};function I(N,ue,Z,ie,we,ye,ze,_t,ct,rt){if(N===Vi){_===!0&&(We(n.BLEND),_=!1);return}if(_===!1&&(ve(n.BLEND),_=!0),N!==Q_){if(N!==m||rt!==b){if((f!==lr||x!==lr)&&(n.blendEquation(n.FUNC_ADD),f=lr,x=lr),rt)switch(N){case Zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hd:n.blendFunc(n.ONE,n.ONE);break;case pd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case md:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case md:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,D=null,T=null,A.set(0,0,0),R=0,m=N,b=rt}return}we=we||ue,ye=ye||Z,ze=ze||ie,(ue!==f||we!==x)&&(n.blendEquationSeparate(ce[ue],ce[we]),f=ue,x=we),(Z!==v||ie!==y||ye!==D||ze!==T)&&(n.blendFuncSeparate(Te[Z],Te[ie],Te[ye],Te[ze]),v=Z,y=ie,D=ye,T=ze),(_t.equals(A)===!1||ct!==R)&&(n.blendColor(_t.r,_t.g,_t.b,ct),A.copy(_t),R=ct),m=N,b=!1}function Ye(N,ue){N.side===Zn?We(n.CULL_FACE):ve(n.CULL_FACE);let Z=N.side===yn;ue&&(Z=!Z),Me(Z),N.blending===Zr&&N.transparent===!1?I(Vi):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const ie=N.stencilWrite;a.setTest(ie),ie&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ve(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function ge(N){N!==K_?(ve(n.CULL_FACE),N!==P&&(N===dd?n.cullFace(n.BACK):N===Z_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),P=N}function Ce(N){N!==G&&(V&&n.lineWidth(N),G=N)}function Ve(N,ue,Z){N?(ve(n.POLYGON_OFFSET_FILL),(H!==ue||X!==Z)&&(n.polygonOffset(ue,Z),H=ue,X=Z)):We(n.POLYGON_OFFSET_FILL)}function Ie(N){N?ve(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function w(N){N===void 0&&(N=n.TEXTURE0+j-1),W!==N&&(n.activeTexture(N),W=N)}function M(N,ue,Z){Z===void 0&&(W===null?Z=n.TEXTURE0+j-1:Z=W);let ie=oe[Z];ie===void 0&&(ie={type:void 0,texture:void 0},oe[Z]=ie),(ie.type!==N||ie.texture!==ue)&&(W!==Z&&(n.activeTexture(Z),W=Z),n.bindTexture(N,ue||Le[N]),ie.type=N,ie.texture=ue)}function z(){const N=oe[W];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Oe(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function U(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(N){He.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),He.copy(N))}function Re(N){Q.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function tt(N,ue){let Z=l.get(ue);Z===void 0&&(Z=new WeakMap,l.set(ue,Z));let ie=Z.get(N);ie===void 0&&(ie=n.getUniformBlockIndex(ue,N.name),Z.set(N,ie))}function Ke(N,ue){const ie=l.get(ue).get(N);c.get(ue)!==ie&&(n.uniformBlockBinding(ue,ie,N.__bindingPointIndex),c.set(ue,ie))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},W=null,oe={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,y=null,x=null,D=null,T=null,A=new qe(0,0,0),R=0,b=!1,S=null,P=null,G=null,H=null,X=null,He.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:We,bindFramebuffer:k,drawBuffers:re,useProgram:be,setBlending:I,setMaterial:Ye,setFlipSided:Me,setCullFace:ge,setLineWidth:Ce,setPolygonOffset:Ve,setScissorTest:Ie,activeTexture:w,bindTexture:M,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:ne,texImage2D:te,texImage3D:Ae,updateUBOMapping:tt,uniformBlockBinding:Ke,texStorage2D:Oe,texStorage3D:U,texSubImage2D:$,texSubImage3D:_e,compressedTexSubImage2D:pe,compressedTexSubImage3D:Ee,scissor:ke,viewport:Re,reset:ht}}function uh(n,e,t,i){const r=GE(i);switch(t){case Vp:return n*e;case Wp:return n*e;case Xp:return n*e*2;case Yp:return n*e/r.components*r.byteLength;case Su:return n*e/r.components*r.byteLength;case qp:return n*e*2/r.components*r.byteLength;case bu:return n*e*2/r.components*r.byteLength;case Gp:return n*e*3/r.components*r.byteLength;case Dn:return n*e*4/r.components*r.byteLength;case Eu:return n*e*4/r.components*r.byteLength;case la:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fa:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(n,16)*Math.max(e,8)/4;case hl:case ml:return Math.max(n,8)*Math.max(e,8)/2;case vl:case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ha:case Ul:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jp:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ol:case kl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function GE(n){switch(n){case wi:case Bp:return{byteLength:1,components:1};case $s:case zp:case mr:return{byteLength:2,components:1};case Mu:case yu:return{byteLength:2,components:4};case pr:case xu:case Si:return{byteLength:4,components:1};case Hp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function WE(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return p?new OffscreenCanvas(w,M):Sa("canvas")}function _(w,M,z){let J=1;const ne=Ie(w);if((ne.width>z||ne.height>z)&&(J=z/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const $=Math.floor(J*ne.width),_e=Math.floor(J*ne.height);h===void 0&&(h=g($,_e));const pe=M?g($,_e):h;return pe.width=$,pe.height=_e,pe.getContext("2d").drawImage(w,0,0,$,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+$+"x"+_e+")."),pe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){n.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,M,z,J,ne=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=M;if(M===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),M===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8)),M===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),M===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),M===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),M===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),M===n.RGBA){const _e=ne?Da:lt.getTransfer(J);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=_e===yt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(w,M){let z;return w?M===null||M===pr||M===ss?z=n.DEPTH24_STENCIL8:M===Si?z=n.DEPTH32F_STENCIL8:M===$s&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===pr||M===ss?z=n.DEPTH_COMPONENT24:M===Si?z=n.DEPTH_COMPONENT32F:M===$s&&(z=n.DEPTH_COMPONENT16),z}function D(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==In&&w.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function T(w){const M=w.target;M.removeEventListener("dispose",T),R(M),M.isVideoTexture&&u.delete(M)}function A(w){const M=w.target;M.removeEventListener("dispose",A),S(M)}function R(w){const M=i.get(w);if(M.__webglInit===void 0)return;const z=w.source,J=d.get(z);if(J){const ne=J[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(w),Object.keys(J).length===0&&d.delete(z)}i.remove(w)}function b(w){const M=i.get(w);n.deleteTexture(M.__webglTexture);const z=w.source,J=d.get(z);delete J[M.__cacheKey],o.memory.textures--}function S(w){const M=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ne=0;ne<M.__webglFramebuffer[J].length;ne++)n.deleteFramebuffer(M.__webglFramebuffer[J][ne]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=w.textures;for(let J=0,ne=z.length;J<ne;J++){const $=i.get(z[J]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(z[J])}i.remove(w)}let P=0;function G(){P=0}function H(){const w=P;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),P+=1,w}function X(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function j(w,M){const z=i.get(w);if(w.isVideoTexture&&Ce(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){const J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(z,w,M);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function V(w,M){const z=i.get(w);if(w.version>0&&z.__version!==w.version){Q(z,w,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function K(w,M){const z=i.get(w);if(w.version>0&&z.__version!==w.version){Q(z,w,M);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function C(w,M){const z=i.get(w);if(w.version>0&&z.__version!==w.version){de(z,w,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}const W={[fl]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[dl]:n.MIRRORED_REPEAT},oe={[In]:n.NEAREST,[Tx]:n.NEAREST_MIPMAP_NEAREST,[bo]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[oc]:n.LINEAR_MIPMAP_NEAREST,[fr]:n.LINEAR_MIPMAP_LINEAR},le={[Lx]:n.NEVER,[Ox]:n.ALWAYS,[Dx]:n.LESS,[$p]:n.LEQUAL,[Ix]:n.EQUAL,[Fx]:n.GEQUAL,[Ux]:n.GREATER,[Nx]:n.NOTEQUAL};function Pe(w,M){if(M.type===Si&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Mn||M.magFilter===oc||M.magFilter===bo||M.magFilter===fr||M.minFilter===Mn||M.minFilter===oc||M.minFilter===bo||M.minFilter===fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,W[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,W[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,W[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,oe[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,oe[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,le[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===In||M.minFilter!==bo&&M.minFilter!==fr||M.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function He(w,M){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",T));const J=M.source;let ne=d.get(J);ne===void 0&&(ne={},d.set(J,ne));const $=X(M);if($!==w.__cacheKey){ne[$]===void 0&&(ne[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ne[$].usedTimes++;const _e=ne[w.__cacheKey];_e!==void 0&&(ne[w.__cacheKey].usedTimes--,_e.usedTimes===0&&b(M)),w.__cacheKey=$,w.__webglTexture=ne[$].texture}return z}function Q(w,M,z){let J=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=n.TEXTURE_3D);const ne=He(w,M),$=M.source;t.bindTexture(J,w.__webglTexture,n.TEXTURE0+z);const _e=i.get($);if($.version!==_e.__version||ne===!0){t.activeTexture(n.TEXTURE0+z);const pe=lt.getPrimaries(lt.workingColorSpace),Ee=M.colorSpace===ki?null:lt.getPrimaries(M.colorSpace),Oe=M.colorSpace===ki||pe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let U=_(M.image,!1,r.maxTextureSize);U=Ve(M,U);const te=s.convert(M.format,M.colorSpace),Ae=s.convert(M.type);let ke=y(M.internalFormat,te,Ae,M.colorSpace,M.isVideoTexture);Pe(J,M);let Re;const tt=M.mipmaps,Ke=M.isVideoTexture!==!0,ht=_e.__version===void 0||ne===!0,N=$.dataReady,ue=D(M,U);if(M.isDepthTexture)ke=x(M.format===os,M.type),ht&&(Ke?t.texStorage2D(n.TEXTURE_2D,1,ke,U.width,U.height):t.texImage2D(n.TEXTURE_2D,0,ke,U.width,U.height,0,te,Ae,null));else if(M.isDataTexture)if(tt.length>0){Ke&&ht&&t.texStorage2D(n.TEXTURE_2D,ue,ke,tt[0].width,tt[0].height);for(let Z=0,ie=tt.length;Z<ie;Z++)Re=tt[Z],Ke?N&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Re.width,Re.height,te,Ae,Re.data):t.texImage2D(n.TEXTURE_2D,Z,ke,Re.width,Re.height,0,te,Ae,Re.data);M.generateMipmaps=!1}else Ke?(ht&&t.texStorage2D(n.TEXTURE_2D,ue,ke,U.width,U.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,U.width,U.height,te,Ae,U.data)):t.texImage2D(n.TEXTURE_2D,0,ke,U.width,U.height,0,te,Ae,U.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ke&&ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,ke,tt[0].width,tt[0].height,U.depth);for(let Z=0,ie=tt.length;Z<ie;Z++)if(Re=tt[Z],M.format!==Dn)if(te!==null)if(Ke){if(N)if(M.layerUpdates.size>0){const we=uh(Re.width,Re.height,M.format,M.type);for(const ye of M.layerUpdates){const ze=Re.data.subarray(ye*we/Re.data.BYTES_PER_ELEMENT,(ye+1)*we/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,ye,Re.width,Re.height,1,te,ze)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Re.width,Re.height,U.depth,te,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,ke,Re.width,Re.height,U.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Re.width,Re.height,U.depth,te,Ae,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,ke,Re.width,Re.height,U.depth,0,te,Ae,Re.data)}else{Ke&&ht&&t.texStorage2D(n.TEXTURE_2D,ue,ke,tt[0].width,tt[0].height);for(let Z=0,ie=tt.length;Z<ie;Z++)Re=tt[Z],M.format!==Dn?te!==null?Ke?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Re.width,Re.height,te,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,ke,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?N&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Re.width,Re.height,te,Ae,Re.data):t.texImage2D(n.TEXTURE_2D,Z,ke,Re.width,Re.height,0,te,Ae,Re.data)}else if(M.isDataArrayTexture)if(Ke){if(ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,ke,U.width,U.height,U.depth),N)if(M.layerUpdates.size>0){const Z=uh(U.width,U.height,M.format,M.type);for(const ie of M.layerUpdates){const we=U.data.subarray(ie*Z/U.data.BYTES_PER_ELEMENT,(ie+1)*Z/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,U.width,U.height,1,te,Ae,we)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,te,Ae,U.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,U.width,U.height,U.depth,0,te,Ae,U.data);else if(M.isData3DTexture)Ke?(ht&&t.texStorage3D(n.TEXTURE_3D,ue,ke,U.width,U.height,U.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,te,Ae,U.data)):t.texImage3D(n.TEXTURE_3D,0,ke,U.width,U.height,U.depth,0,te,Ae,U.data);else if(M.isFramebufferTexture){if(ht)if(Ke)t.texStorage2D(n.TEXTURE_2D,ue,ke,U.width,U.height);else{let Z=U.width,ie=U.height;for(let we=0;we<ue;we++)t.texImage2D(n.TEXTURE_2D,we,ke,Z,ie,0,te,Ae,null),Z>>=1,ie>>=1}}else if(tt.length>0){if(Ke&&ht){const Z=Ie(tt[0]);t.texStorage2D(n.TEXTURE_2D,ue,ke,Z.width,Z.height)}for(let Z=0,ie=tt.length;Z<ie;Z++)Re=tt[Z],Ke?N&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,te,Ae,Re):t.texImage2D(n.TEXTURE_2D,Z,ke,te,Ae,Re);M.generateMipmaps=!1}else if(Ke){if(ht){const Z=Ie(U);t.texStorage2D(n.TEXTURE_2D,ue,ke,Z.width,Z.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te,Ae,U)}else t.texImage2D(n.TEXTURE_2D,0,ke,te,Ae,U);m(M)&&f(J),_e.__version=$.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function de(w,M,z){if(M.image.length!==6)return;const J=He(w,M),ne=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+z);const $=i.get(ne);if(ne.version!==$.__version||J===!0){t.activeTexture(n.TEXTURE0+z);const _e=lt.getPrimaries(lt.workingColorSpace),pe=M.colorSpace===ki?null:lt.getPrimaries(M.colorSpace),Ee=M.colorSpace===ki||_e===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Oe=M.isCompressedTexture||M.image[0].isCompressedTexture,U=M.image[0]&&M.image[0].isDataTexture,te=[];for(let ie=0;ie<6;ie++)!Oe&&!U?te[ie]=_(M.image[ie],!0,r.maxCubemapSize):te[ie]=U?M.image[ie].image:M.image[ie],te[ie]=Ve(M,te[ie]);const Ae=te[0],ke=s.convert(M.format,M.colorSpace),Re=s.convert(M.type),tt=y(M.internalFormat,ke,Re,M.colorSpace),Ke=M.isVideoTexture!==!0,ht=$.__version===void 0||J===!0,N=ne.dataReady;let ue=D(M,Ae);Pe(n.TEXTURE_CUBE_MAP,M);let Z;if(Oe){Ke&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,tt,Ae.width,Ae.height);for(let ie=0;ie<6;ie++){Z=te[ie].mipmaps;for(let we=0;we<Z.length;we++){const ye=Z[we];M.format!==Dn?ke!==null?Ke?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,0,0,ye.width,ye.height,ke,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,tt,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,0,0,ye.width,ye.height,ke,Re,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we,tt,ye.width,ye.height,0,ke,Re,ye.data)}}}else{if(Z=M.mipmaps,Ke&&ht){Z.length>0&&ue++;const ie=Ie(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,tt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(U){Ke?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,te[ie].width,te[ie].height,ke,Re,te[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,tt,te[ie].width,te[ie].height,0,ke,Re,te[ie].data);for(let we=0;we<Z.length;we++){const ze=Z[we].image[ie].image;Ke?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,0,0,ze.width,ze.height,ke,Re,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,tt,ze.width,ze.height,0,ke,Re,ze.data)}}else{Ke?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ke,Re,te[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,tt,ke,Re,te[ie]);for(let we=0;we<Z.length;we++){const ye=Z[we];Ke?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,0,0,ke,Re,ye.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,we+1,tt,ke,Re,ye.image[ie])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),$.__version=ne.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Le(w,M,z,J,ne,$){const _e=s.convert(z.format,z.colorSpace),pe=s.convert(z.type),Ee=y(z.internalFormat,_e,pe,z.colorSpace),Oe=i.get(M),U=i.get(z);if(U.__renderTarget=M,!Oe.__hasExternalTextures){const te=Math.max(1,M.width>>$),Ae=Math.max(1,M.height>>$);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,$,Ee,te,Ae,M.depth,0,_e,pe,null):t.texImage2D(ne,$,Ee,te,Ae,0,_e,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ne,U.__webglTexture,0,Me(M)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ne,U.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(w,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){const J=M.depthTexture,ne=J&&J.isDepthTexture?J.type:null,$=x(M.stencilBuffer,ne),_e=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=Me(M);ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,$,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,w)}else{const J=M.textures;for(let ne=0;ne<J.length;ne++){const $=J[ne],_e=s.convert($.format,$.colorSpace),pe=s.convert($.type),Ee=y($.internalFormat,_e,pe,$.colorSpace),Oe=Me(M);z&&ge(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Ee,M.width,M.height):ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,Ee,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);const ne=J.__webglTexture,$=Me(M);if(M.depthTexture.format===Jr)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(M.depthTexture.format===os)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function k(w){const M=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const J=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){const ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=J}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");We(M.__webglFramebuffer,w)}else if(z){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=n.createRenderbuffer(),ve(M.__webglDepthbuffer[J],w,!1);else{const ne=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ve(M.__webglDepthbuffer,w,!1);else{const J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(w,M,z){const J=i.get(w);M!==void 0&&Le(J.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&k(w)}function be(w){const M=w.texture,z=i.get(w),J=i.get(M);w.addEventListener("dispose",A);const ne=w.textures,$=w.isWebGLCubeRenderTarget===!0,_e=ne.length>1;if(_e||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=M.version,o.memory.textures++),$){z.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[pe]=[];for(let Ee=0;Ee<M.mipmaps.length;Ee++)z.__webglFramebuffer[pe][Ee]=n.createFramebuffer()}else z.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)z.__webglFramebuffer[pe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(_e)for(let pe=0,Ee=ne.length;pe<Ee;pe++){const Oe=i.get(ne[pe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&ge(w)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pe=0;pe<ne.length;pe++){const Ee=ne[pe];z.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[pe]);const Oe=s.convert(Ee.format,Ee.colorSpace),U=s.convert(Ee.type),te=y(Ee.internalFormat,Oe,U,Ee.colorSpace,w.isXRRenderTarget===!0),Ae=Me(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,te,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,z.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,M);for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)Le(z.__webglFramebuffer[pe][Ee],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ee);else Le(z.__webglFramebuffer[pe],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let pe=0,Ee=ne.length;pe<Ee;pe++){const Oe=ne[pe],U=i.get(Oe);t.bindTexture(n.TEXTURE_2D,U.__webglTexture),Pe(n.TEXTURE_2D,Oe),Le(z.__webglFramebuffer,w,Oe,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),m(Oe)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,J.__webglTexture),Pe(pe,M),M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)Le(z.__webglFramebuffer[Ee],w,M,n.COLOR_ATTACHMENT0,pe,Ee);else Le(z.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,pe,0);m(M)&&f(pe),t.unbindTexture()}w.depthBuffer&&k(w)}function ce(w){const M=w.textures;for(let z=0,J=M.length;z<J;z++){const ne=M[z];if(m(ne)){const $=v(w),_e=i.get(ne).__webglTexture;t.bindTexture($,_e),f($),t.unbindTexture()}}}const Te=[],I=[];function Ye(w){if(w.samples>0){if(ge(w)===!1){const M=w.textures,z=w.width,J=w.height;let ne=n.COLOR_BUFFER_BIT;const $=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(w),pe=M.length>1;if(pe)for(let Ee=0;Ee<M.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ee=0;Ee<M.length;Ee++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Ee]);const Oe=i.get(M[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Oe,0)}n.blitFramebuffer(0,0,z,J,0,0,z,J,ne,n.NEAREST),c===!0&&(Te.length=0,I.length=0,Te.push(n.COLOR_ATTACHMENT0+Ee),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Te.push($),I.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Ee=0;Ee<M.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Ee]);const Oe=i.get(M[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Me(w){return Math.min(r.maxSamples,w.samples)}function ge(w){const M=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ce(w){const M=o.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function Ve(w,M){const z=w.colorSpace,J=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==us&&z!==ki&&(lt.getTransfer(z)===yt?(J!==Dn||ne!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function Ie(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=C,this.rebindTextures=re,this.setupRenderTarget=be,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=ge}function XE(n,e){function t(i,r=ki){let s;const o=lt.getTransfer(r);if(i===wi)return n.UNSIGNED_BYTE;if(i===Mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bp)return n.BYTE;if(i===zp)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===xu)return n.INT;if(i===pr)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===mr)return n.HALF_FLOAT;if(i===Vp)return n.ALPHA;if(i===Gp)return n.RGB;if(i===Dn)return n.RGBA;if(i===Wp)return n.LUMINANCE;if(i===Xp)return n.LUMINANCE_ALPHA;if(i===Jr)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===Yp)return n.RED;if(i===Su)return n.RED_INTEGER;if(i===qp)return n.RG;if(i===bu)return n.RG_INTEGER;if(i===Eu)return n.RGBA_INTEGER;if(i===la||i===ua||i===fa||i===da)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===la)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===la)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hl||i===pl||i===ml||i===gl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===hl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ml)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vl||i===_l||i===xl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vl||i===_l)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ml||i===yl||i===Sl||i===bl||i===El||i===wl||i===Tl||i===Al||i===Cl||i===Rl||i===Pl||i===Ll||i===Dl||i===Il)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ml)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===El)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Al)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ll)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ha||i===Ul||i===Nl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ha)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ul)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jp||i===Fl||i===Ol||i===kl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ha)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ol)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class YE extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class yi extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qE={type:"move"};class Uc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qE)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new yi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const jE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$E=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class KE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new mn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ai({vertexShader:jE,fragmentShader:$E,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vn(new cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ZE extends fs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null;const _=new KE,m=t.getContextAttributes();let f=null,v=null;const y=[],x=[],D=new dt;let T=null;const A=new zn;A.viewport=new Tt;const R=new zn;R.viewport=new Tt;const b=[A,R],S=new YE;let P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=y[Q];return de===void 0&&(de=new Uc,y[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=y[Q];return de===void 0&&(de=new Uc,y[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=y[Q];return de===void 0&&(de=new Uc,y[Q]=de),de.getHandSpace()};function H(Q){const de=x.indexOf(Q.inputSource);if(de===-1)return;const Le=y[de];Le!==void 0&&(Le.update(Q.inputSource,Q.frame,l||o),Le.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",j);for(let Q=0;Q<y.length;Q++){const de=x[Q];de!==null&&(x[Q]=null,y[Q].disconnect(de))}P=null,G=null,_.reset(),e.setRenderTarget(f),p=null,d=null,h=null,r=null,v=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",X),r.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){const de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new gr(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let de=null,Le=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?os:Jr,Le=m.stencil?ss:pr);const We={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(We),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new gr(d.textureWidth,d.textureHeight,{format:Dn,type:wi,depthTexture:new lm(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(Q){for(let de=0;de<Q.removed.length;de++){const Le=Q.removed[de],ve=x.indexOf(Le);ve>=0&&(x[ve]=null,y[ve].disconnect(Le))}for(let de=0;de<Q.added.length;de++){const Le=Q.added[de];let ve=x.indexOf(Le);if(ve===-1){for(let k=0;k<y.length;k++)if(k>=x.length){x.push(Le),ve=k;break}else if(x[k]===null){x[k]=Le,ve=k;break}if(ve===-1)break}const We=y[ve];We&&We.connect(Le)}}const V=new B,K=new B;function C(Q,de,Le){V.setFromMatrixPosition(de.matrixWorld),K.setFromMatrixPosition(Le.matrixWorld);const ve=V.distanceTo(K),We=de.projectionMatrix.elements,k=Le.projectionMatrix.elements,re=We[14]/(We[10]-1),be=We[14]/(We[10]+1),ce=(We[9]+1)/We[5],Te=(We[9]-1)/We[5],I=(We[8]-1)/We[0],Ye=(k[8]+1)/k[0],Me=re*I,ge=re*Ye,Ce=ve/(-I+Ye),Ve=Ce*-I;if(de.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ve),Q.translateZ(Ce),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),We[10]===-1)Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Ie=re+Ce,w=be+Ce,M=Me-Ve,z=ge+(ve-Ve),J=ce*be/w*Ie,ne=Te*be/w*Ie;Q.projectionMatrix.makePerspective(M,z,J,ne,Ie,w),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function W(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let de=Q.near,Le=Q.far;_.texture!==null&&(_.depthNear>0&&(de=_.depthNear),_.depthFar>0&&(Le=_.depthFar)),S.near=R.near=A.near=de,S.far=R.far=A.far=Le,(P!==S.near||G!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,G=S.far),A.layers.mask=Q.layers.mask|2,R.layers.mask=Q.layers.mask|4,S.layers.mask=A.layers.mask|R.layers.mask;const ve=Q.parent,We=S.cameras;W(S,ve);for(let k=0;k<We.length;k++)W(We[k],ve);We.length===2?C(S,A,R):S.projectionMatrix.copy(A.projectionMatrix),oe(Q,S,ve)};function oe(Q,de,Le){Le===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(Le.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Bl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let le=null;function Pe(Q,de){if(u=de.getViewerPose(l||o),g=de,u!==null){const Le=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ve=!1;Le.length!==S.cameras.length&&(S.cameras.length=0,ve=!0);for(let k=0;k<Le.length;k++){const re=Le[k];let be=null;if(p!==null)be=p.getViewport(re);else{const Te=h.getViewSubImage(d,re);be=Te.viewport,k===0&&(e.setRenderTargetTextures(v,Te.colorTexture,d.ignoreDepthValues?void 0:Te.depthStencilTexture),e.setRenderTarget(v))}let ce=b[k];ce===void 0&&(ce=new zn,ce.layers.enable(k),ce.viewport=new Tt,b[k]=ce),ce.matrix.fromArray(re.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(re.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(be.x,be.y,be.width,be.height),k===0&&(S.matrix.copy(ce.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ve===!0&&S.cameras.push(ce)}const We=r.enabledFeatures;if(We&&We.includes("depth-sensing")){const k=h.getDepthInformation(Le[0]);k&&k.isValid&&k.texture&&_.init(e,k,r.renderState)}}for(let Le=0;Le<y.length;Le++){const ve=x[Le],We=y[Le];ve!==null&&We!==void 0&&We.update(ve,de,l||o)}le&&le(Q,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}const He=new cm;He.setAnimationLoop(Pe),this.setAnimationLoop=function(Q){le=Q},this.dispose=function(){}}}const sr=new Ti,JE=new Nt;function QE(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,rm(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,v,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,v,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===yn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===yn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=e.get(f),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,sr.copy(x),sr.x*=-1,sr.y*=-1,sr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(JE.makeRotationFromEuler(sr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===yn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ew(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const x=y.program;i.uniformBlockBinding(v,x)}function l(v,y){let x=r[v.id];x===void 0&&(g(v),x=u(v),r[v.id]=x,v.addEventListener("dispose",m));const D=y.program;i.updateUBOMapping(v,D);const T=e.render.frame;s[v.id]!==T&&(d(v),s[v.id]=T)}function u(v){const y=h();v.__bindingPointIndex=y;const x=n.createBuffer(),D=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,D,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=r[v.id],x=v.uniforms,D=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,A=x.length;T<A;T++){const R=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,S=R.length;b<S;b++){const P=R[b];if(p(P,T,b,D)===!0){const G=P.__offset,H=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let j=0;j<H.length;j++){const V=H[j],K=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,G+X,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,X),X+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,x,D){const T=v.value,A=y+"_"+x;if(D[A]===void 0)return typeof T=="number"||typeof T=="boolean"?D[A]=T:D[A]=T.clone(),!0;{const R=D[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return D[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(v){const y=v.uniforms;let x=0;const D=16;for(let A=0,R=y.length;A<R;A++){const b=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,P=b.length;S<P;S++){const G=b[S],H=Array.isArray(G.value)?G.value:[G.value];for(let X=0,j=H.length;X<j;X++){const V=H[X],K=_(V),C=x%D,W=C%K.boundary,oe=C+W;x+=W,oe!==0&&D-oe<K.storage&&(x+=D-oe),G.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=K.storage}}}const T=x%D;return T>0&&(x+=D-T),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}class tw{constructor(e={}){const{canvas:t=Bx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bn,this.toneMapping=Gi,this.toneMappingExposure=1;const x=this;let D=!1,T=0,A=0,R=null,b=-1,S=null;const P=new Tt,G=new Tt;let H=null;const X=new qe(0);let j=0,V=t.width,K=t.height,C=1,W=null,oe=null;const le=new Tt(0,0,V,K),Pe=new Tt(0,0,V,K);let He=!1;const Q=new am;let de=!1,Le=!1;const ve=new Nt,We=new Nt,k=new B,re=new Tt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function Te(){return R===null?C:1}let I=i;function Ye(E,F){return t.getContext(E,F)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_u}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ye,!1),I===null){const F="webgl2";if(I=Ye(F,E),I===null)throw Ye(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Me,ge,Ce,Ve,Ie,w,M,z,J,ne,$,_e,pe,Ee,Oe,U,te,Ae,ke,Re,tt,Ke,ht,N;function ue(){Me=new ob(I),Me.init(),Ke=new XE(I,Me),ge=new QS(I,Me,e,Ke),Ce=new VE(I,Me),ge.reverseDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),Ve=new lb(I),Ie=new AE,w=new WE(I,Me,Ce,Ie,ge,Ke,Ve),M=new tb(x),z=new sb(x),J=new mM(I),ht=new ZS(I,J),ne=new ab(I,J,Ve,ht),$=new fb(I,ne,J,Ve),ke=new ub(I,ge,w),U=new eb(Ie),_e=new TE(x,M,z,Me,ge,ht,U),pe=new QE(x,Ie),Ee=new RE,Oe=new NE(Me),Ae=new KS(x,M,z,Ce,$,p,c),te=new zE(x,$,ge),N=new ew(I,Ve,ge,Ce),Re=new JS(I,Me,Ve),tt=new cb(I,Me,Ve),Ve.programs=_e.programs,x.capabilities=ge,x.extensions=Me,x.properties=Ie,x.renderLists=Ee,x.shadowMap=te,x.state=Ce,x.info=Ve}ue();const Z=new ZE(x,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(E){E!==void 0&&(C=E,this.setSize(V,K,!1))},this.getSize=function(E){return E.set(V,K)},this.setSize=function(E,F,Y=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,K=F,t.width=Math.floor(E*C),t.height=Math.floor(F*C),Y===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(V*C,K*C).floor()},this.setDrawingBufferSize=function(E,F,Y){V=E,K=F,C=Y,t.width=Math.floor(E*Y),t.height=Math.floor(F*Y),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(le)},this.setViewport=function(E,F,Y,q){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,F,Y,q),Ce.viewport(P.copy(le).multiplyScalar(C).round())},this.getScissor=function(E){return E.copy(Pe)},this.setScissor=function(E,F,Y,q){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,F,Y,q),Ce.scissor(G.copy(Pe).multiplyScalar(C).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(E){Ce.setScissorTest(He=E)},this.setOpaqueSort=function(E){W=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(E=!0,F=!0,Y=!0){let q=0;if(E){let O=!1;if(R!==null){const ee=R.texture.format;O=ee===Eu||ee===bu||ee===Su}if(O){const ee=R.texture.type,Se=ee===wi||ee===pr||ee===$s||ee===ss||ee===Mu||ee===yu,Fe=Ae.getClearColor(),Ne=Ae.getClearAlpha(),$e=Fe.r,De=Fe.g,Ue=Fe.b;Se?(g[0]=$e,g[1]=De,g[2]=Ue,g[3]=Ne,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=$e,_[1]=De,_[2]=Ue,_[3]=Ne,I.clearBufferiv(I.COLOR,0,_))}else q|=I.COLOR_BUFFER_BIT}F&&(q|=I.DEPTH_BUFFER_BIT),Y&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ee.dispose(),Oe.dispose(),Ie.dispose(),M.dispose(),z.dispose(),$.dispose(),ht.dispose(),N.dispose(),_e.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ai),Z.removeEventListener("sessionend",bn),Qn.stop()};function ie(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const E=Ve.autoReset,F=te.enabled,Y=te.autoUpdate,q=te.needsUpdate,O=te.type;ue(),Ve.autoReset=E,te.enabled=F,te.autoUpdate=Y,te.needsUpdate=q,te.type=O}function ye(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ze(E){const F=E.target;F.removeEventListener("dispose",ze),_t(F)}function _t(E){ct(E),Ie.remove(E)}function ct(E){const F=Ie.get(E).programs;F!==void 0&&(F.forEach(function(Y){_e.releaseProgram(Y)}),E.isShaderMaterial&&_e.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Y,q,O,ee){F===null&&(F=be);const Se=O.isMesh&&O.matrixWorld.determinant()<0,Fe=Mr(E,F,Y,q,O);Ce.setMaterial(q,Se);let Ne=Y.index,$e=1;if(q.wireframe===!0){if(Ne=ne.getWireframeAttribute(Y),Ne===void 0)return;$e=2}const De=Y.drawRange,Ue=Y.attributes.position;let Ge=De.start*$e,xt=(De.start+De.count)*$e;ee!==null&&(Ge=Math.max(Ge,ee.start*$e),xt=Math.min(xt,(ee.start+ee.count)*$e)),Ne!==null?(Ge=Math.max(Ge,0),xt=Math.min(xt,Ne.count)):Ue!=null&&(Ge=Math.max(Ge,0),xt=Math.min(xt,Ue.count));const pt=xt-Ge;if(pt<0||pt===1/0)return;ht.setup(O,q,Fe,Y,Ne);let Jt,ut=Re;if(Ne!==null&&(Jt=J.get(Ne),ut=tt,ut.setIndex(Jt)),O.isMesh)q.wireframe===!0?(Ce.setLineWidth(q.wireframeLinewidth*Te()),ut.setMode(I.LINES)):ut.setMode(I.TRIANGLES);else if(O.isLine){let Be=q.linewidth;Be===void 0&&(Be=1),Ce.setLineWidth(Be*Te()),O.isLineSegments?ut.setMode(I.LINES):O.isLineLoop?ut.setMode(I.LINE_LOOP):ut.setMode(I.LINE_STRIP)}else O.isPoints?ut.setMode(I.POINTS):O.isSprite&&ut.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ut.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))ut.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Be=O._multiDrawStarts,nt=O._multiDrawCounts,st=O._multiDrawCount,gn=Ne?J.get(Ne).bytesPerElement:1,Ri=Ie.get(q).currentProgram.getUniforms();for(let Qt=0;Qt<st;Qt++)Ri.setValue(I,"_gl_DrawID",Qt),ut.render(Be[Qt]/gn,nt[Qt])}else if(O.isInstancedMesh)ut.renderInstances(Ge,pt,O.count);else if(Y.isInstancedBufferGeometry){const Be=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,nt=Math.min(Y.instanceCount,Be);ut.renderInstances(Ge,pt,nt)}else ut.render(Ge,pt)};function rt(E,F,Y){E.transparent===!0&&E.side===Zn&&E.forceSinglePass===!1?(E.side=yn,E.needsUpdate=!0,cn(E,F,Y),E.side=Wi,E.needsUpdate=!0,cn(E,F,Y),E.side=Zn):cn(E,F,Y)}this.compile=function(E,F,Y=null){Y===null&&(Y=E),f=Oe.get(Y),f.init(F),y.push(f),Y.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),E!==Y&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const q=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ee=O.material;if(ee)if(Array.isArray(ee))for(let Se=0;Se<ee.length;Se++){const Fe=ee[Se];rt(Fe,Y,O),q.add(Fe)}else rt(ee,Y,O),q.add(ee)}),y.pop(),f=null,q},this.compileAsync=function(E,F,Y=null){const q=this.compile(E,F,Y);return new Promise(O=>{function ee(){if(q.forEach(function(Se){Ie.get(Se).currentProgram.isReady()&&q.delete(Se)}),q.size===0){O(E);return}setTimeout(ee,10)}Me.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let on=null;function an(E){on&&on(E)}function Ai(){Qn.stop()}function bn(){Qn.start()}const Qn=new cm;Qn.setAnimationLoop(an),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(E){on=E,Z.setAnimationLoop(E),E===null?Qn.stop():Qn.start()},Z.addEventListener("sessionstart",Ai),Z.addEventListener("sessionend",bn),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,F,R),f=Oe.get(E,y.length),f.init(F),y.push(f),We.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Q.setFromProjectionMatrix(We),Le=this.localClippingEnabled,de=U.init(this.clippingPlanes,Le),m=Ee.get(E,v.length),m.init(),v.push(m),Z.enabled===!0&&Z.isPresenting===!0){const ee=x.xr.getDepthSensingMesh();ee!==null&&Xi(ee,F,-1/0,x.sortObjects)}Xi(E,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(W,oe),ce=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ce&&Ae.addToRenderList(m,E),this.info.render.frame++,de===!0&&U.beginShadows();const Y=f.state.shadowsArray;te.render(Y,E,F),de===!0&&U.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,O=m.transmissive;if(f.setupLights(),F.isArrayCamera){const ee=F.cameras;if(O.length>0)for(let Se=0,Fe=ee.length;Se<Fe;Se++){const Ne=ee[Se];Yi(q,O,E,Ne)}ce&&Ae.render(E);for(let Se=0,Fe=ee.length;Se<Fe;Se++){const Ne=ee[Se];_r(m,E,Ne,Ne.viewport)}}else O.length>0&&Yi(q,O,E,F),ce&&Ae.render(E),_r(m,E,F);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,F),ht.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(f=y[y.length-1],de===!0&&U.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Xi(E,F,Y,q){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Q.intersectsSprite(E)){q&&re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(We);const Se=$.update(E),Fe=E.material;Fe.visible&&m.push(E,Se,Fe,Y,re.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Q.intersectsObject(E))){const Se=$.update(E),Fe=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),re.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),re.copy(Se.boundingSphere.center)),re.applyMatrix4(E.matrixWorld).applyMatrix4(We)),Array.isArray(Fe)){const Ne=Se.groups;for(let $e=0,De=Ne.length;$e<De;$e++){const Ue=Ne[$e],Ge=Fe[Ue.materialIndex];Ge&&Ge.visible&&m.push(E,Se,Ge,Y,re.z,Ue)}}else Fe.visible&&m.push(E,Se,Fe,Y,re.z,null)}}const ee=E.children;for(let Se=0,Fe=ee.length;Se<Fe;Se++)Xi(ee[Se],F,Y,q)}function _r(E,F,Y,q){const O=E.opaque,ee=E.transmissive,Se=E.transparent;f.setupLightsView(Y),de===!0&&U.setGlobalState(x.clippingPlanes,Y),q&&Ce.viewport(P.copy(q)),O.length>0&&Ci(O,F,Y),ee.length>0&&Ci(ee,F,Y),Se.length>0&&Ci(Se,F,Y),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Yi(E,F,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new gr(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?mr:wi,minFilter:fr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const ee=f.state.transmissionRenderTarget[q.id],Se=q.viewport||P;ee.setSize(Se.z,Se.w);const Fe=x.getRenderTarget();x.setRenderTarget(ee),x.getClearColor(X),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),ce&&Ae.render(Y);const Ne=x.toneMapping;x.toneMapping=Gi;const $e=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),de===!0&&U.setGlobalState(x.clippingPlanes,q),Ci(E,Y,q),w.updateMultisampleRenderTarget(ee),w.updateRenderTargetMipmap(ee),Me.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Ue=0,Ge=F.length;Ue<Ge;Ue++){const xt=F[Ue],pt=xt.object,Jt=xt.geometry,ut=xt.material,Be=xt.group;if(ut.side===Zn&&pt.layers.test(q.layers)){const nt=ut.side;ut.side=yn,ut.needsUpdate=!0,xr(pt,Y,q,Jt,ut,Be),ut.side=nt,ut.needsUpdate=!0,De=!0}}De===!0&&(w.updateMultisampleRenderTarget(ee),w.updateRenderTargetMipmap(ee))}x.setRenderTarget(Fe),x.setClearColor(X,j),$e!==void 0&&(q.viewport=$e),x.toneMapping=Ne}function Ci(E,F,Y){const q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ee=E.length;O<ee;O++){const Se=E[O],Fe=Se.object,Ne=Se.geometry,$e=q===null?Se.material:q,De=Se.group;Fe.layers.test(Y.layers)&&xr(Fe,F,Y,Ne,$e,De)}}function xr(E,F,Y,q,O,ee){E.onBeforeRender(x,F,Y,q,O,ee),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,F,Y,q,E,ee),O.transparent===!0&&O.side===Zn&&O.forceSinglePass===!1?(O.side=yn,O.needsUpdate=!0,x.renderBufferDirect(Y,F,q,O,E,ee),O.side=Wi,O.needsUpdate=!0,x.renderBufferDirect(Y,F,q,O,E,ee),O.side=Zn):x.renderBufferDirect(Y,F,q,O,E,ee),E.onAfterRender(x,F,Y,q,O,ee)}function cn(E,F,Y){F.isScene!==!0&&(F=be);const q=Ie.get(E),O=f.state.lights,ee=f.state.shadowsArray,Se=O.state.version,Fe=_e.getParameters(E,O.state,ee,F,Y),Ne=_e.getProgramCacheKey(Fe);let $e=q.programs;q.environment=E.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(E.isMeshStandardMaterial?z:M).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,$e===void 0&&(E.addEventListener("dispose",ze),$e=new Map,q.programs=$e);let De=$e.get(Ne);if(De!==void 0){if(q.currentProgram===De&&q.lightsStateVersion===Se)return oo(E,Fe),De}else Fe.uniforms=_e.getUniforms(E),E.onBeforeCompile(Fe,x),De=_e.acquireProgram(Fe,Ne),$e.set(Ne,De),q.uniforms=Fe.uniforms;const Ue=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=U.uniform),oo(E,Fe),q.needsLights=hs(E),q.lightsStateVersion=Se,q.needsLights&&(Ue.ambientLightColor.value=O.state.ambient,Ue.lightProbe.value=O.state.probe,Ue.directionalLights.value=O.state.directional,Ue.directionalLightShadows.value=O.state.directionalShadow,Ue.spotLights.value=O.state.spot,Ue.spotLightShadows.value=O.state.spotShadow,Ue.rectAreaLights.value=O.state.rectArea,Ue.ltc_1.value=O.state.rectAreaLTC1,Ue.ltc_2.value=O.state.rectAreaLTC2,Ue.pointLights.value=O.state.point,Ue.pointLightShadows.value=O.state.pointShadow,Ue.hemisphereLights.value=O.state.hemi,Ue.directionalShadowMap.value=O.state.directionalShadowMap,Ue.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ue.spotShadowMap.value=O.state.spotShadowMap,Ue.spotLightMatrix.value=O.state.spotLightMatrix,Ue.spotLightMap.value=O.state.spotLightMap,Ue.pointShadowMap.value=O.state.pointShadowMap,Ue.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=De,q.uniformsList=null,De}function so(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=ma.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function oo(E,F){const Y=Ie.get(E);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Mr(E,F,Y,q,O){F.isScene!==!0&&(F=be),w.resetTextureUnits();const ee=F.fog,Se=q.isMeshStandardMaterial?F.environment:null,Fe=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:us,Ne=(q.isMeshStandardMaterial?z:M).get(q.envMap||Se),$e=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,De=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!Y.morphAttributes.position,Ge=!!Y.morphAttributes.normal,xt=!!Y.morphAttributes.color;let pt=Gi;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(pt=x.toneMapping);const Jt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ut=Jt!==void 0?Jt.length:0,Be=Ie.get(q),nt=f.state.lights;if(de===!0&&(Le===!0||E!==S)){const en=E===S&&q.id===b;U.setState(q,E,en)}let st=!1;q.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==nt.state.version||Be.outputColorSpace!==Fe||O.isBatchedMesh&&Be.batching===!1||!O.isBatchedMesh&&Be.batching===!0||O.isBatchedMesh&&Be.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Be.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Be.instancing===!1||!O.isInstancedMesh&&Be.instancing===!0||O.isSkinnedMesh&&Be.skinning===!1||!O.isSkinnedMesh&&Be.skinning===!0||O.isInstancedMesh&&Be.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Be.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Be.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Be.instancingMorph===!1&&O.morphTexture!==null||Be.envMap!==Ne||q.fog===!0&&Be.fog!==ee||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==U.numPlanes||Be.numIntersection!==U.numIntersection)||Be.vertexAlphas!==$e||Be.vertexTangents!==De||Be.morphTargets!==Ue||Be.morphNormals!==Ge||Be.morphColors!==xt||Be.toneMapping!==pt||Be.morphTargetsCount!==ut)&&(st=!0):(st=!0,Be.__version=q.version);let gn=Be.currentProgram;st===!0&&(gn=cn(q,F,O));let Ri=!1,Qt=!1,qi=!1;const St=gn.getUniforms(),En=Be.uniforms;if(Ce.useProgram(gn.program)&&(Ri=!0,Qt=!0,qi=!0),q.id!==b&&(b=q.id,Qt=!0),Ri||S!==E){Ce.buffers.depth.getReversed()?(ve.copy(E.projectionMatrix),Hx(ve),Vx(ve),St.setValue(I,"projectionMatrix",ve)):St.setValue(I,"projectionMatrix",E.projectionMatrix),St.setValue(I,"viewMatrix",E.matrixWorldInverse);const L=St.map.cameraPosition;L!==void 0&&L.setValue(I,k.setFromMatrixPosition(E.matrixWorld)),ge.logarithmicDepthBuffer&&St.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&St.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Qt=!0,qi=!0)}if(O.isSkinnedMesh){St.setOptional(I,O,"bindMatrix"),St.setOptional(I,O,"bindMatrixInverse");const en=O.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),St.setValue(I,"boneTexture",en.boneTexture,w))}O.isBatchedMesh&&(St.setOptional(I,O,"batchingTexture"),St.setValue(I,"batchingTexture",O._matricesTexture,w),St.setOptional(I,O,"batchingIdTexture"),St.setValue(I,"batchingIdTexture",O._indirectTexture,w),St.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&St.setValue(I,"batchingColorTexture",O._colorsTexture,w));const ji=Y.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&ke.update(O,Y,gn),(Qt||Be.receiveShadow!==O.receiveShadow)&&(Be.receiveShadow=O.receiveShadow,St.setValue(I,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(En.envMap.value=Ne,En.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(En.envMapIntensity.value=F.environmentIntensity),Qt&&(St.setValue(I,"toneMappingExposure",x.toneMappingExposure),Be.needsLights&&ao(En,qi),ee&&q.fog===!0&&pe.refreshFogUniforms(En,ee),pe.refreshMaterialUniforms(En,q,C,K,f.state.transmissionRenderTarget[E.id]),ma.upload(I,so(Be),En,w)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ma.upload(I,so(Be),En,w),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&St.setValue(I,"center",O.center),St.setValue(I,"modelViewMatrix",O.modelViewMatrix),St.setValue(I,"normalMatrix",O.normalMatrix),St.setValue(I,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const en=q.uniformsGroups;for(let L=0,me=en.length;L<me;L++){const he=en[L];N.update(he,gn),N.bind(he,gn)}}return gn}function ao(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function hs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,F,Y){Ie.get(E.texture).__webglTexture=F,Ie.get(E.depthTexture).__webglTexture=Y;const q=Ie.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const Y=Ie.get(E);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Y=0){R=E,T=F,A=Y;let q=!0,O=null,ee=!1,Se=!1;if(E){const Ne=Ie.get(E);if(Ne.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(Ne.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Ne.__hasExternalTextures)w.rebindTextures(E,Ie.get(E.texture).__webglTexture,Ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ue=E.depthTexture;if(Ne.__boundDepthTexture!==Ue){if(Ue!==null&&Ie.has(Ue)&&(E.width!==Ue.image.width||E.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const $e=E.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Se=!0);const De=Ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(De[F])?O=De[F][Y]:O=De[F],ee=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?O=Ie.get(E).__webglMultisampledFramebuffer:Array.isArray(De)?O=De[Y]:O=De,P.copy(E.viewport),G.copy(E.scissor),H=E.scissorTest}else P.copy(le).multiplyScalar(C).floor(),G.copy(Pe).multiplyScalar(C).floor(),H=He;if(Ce.bindFramebuffer(I.FRAMEBUFFER,O)&&q&&Ce.drawBuffers(E,O),Ce.viewport(P),Ce.scissor(G),Ce.setScissorTest(H),ee){const Ne=Ie.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ne.__webglTexture,Y)}else if(Se){const Ne=Ie.get(E.texture),$e=F||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.__webglTexture,Y||0,$e)}b=-1},this.readRenderTargetPixels=function(E,F,Y,q,O,ee,Se){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Fe=Fe[Se]),Fe){Ce.bindFramebuffer(I.FRAMEBUFFER,Fe);try{const Ne=E.texture,$e=Ne.format,De=Ne.type;if(!ge.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-q&&Y>=0&&Y<=E.height-O&&I.readPixels(F,Y,q,O,Ke.convert($e),Ke.convert(De),ee)}finally{const Ne=R!==null?Ie.get(R).__webglFramebuffer:null;Ce.bindFramebuffer(I.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,F,Y,q,O,ee,Se){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Fe=Fe[Se]),Fe){const Ne=E.texture,$e=Ne.format,De=Ne.type;if(!ge.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-q&&Y>=0&&Y<=E.height-O){Ce.bindFramebuffer(I.FRAMEBUFFER,Fe);const Ue=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ue),I.bufferData(I.PIXEL_PACK_BUFFER,ee.byteLength,I.STREAM_READ),I.readPixels(F,Y,q,O,Ke.convert($e),Ke.convert(De),0);const Ge=R!==null?Ie.get(R).__webglFramebuffer:null;Ce.bindFramebuffer(I.FRAMEBUFFER,Ge);const xt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await zx(I,xt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ue),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ee),I.deleteBuffer(Ue),I.deleteSync(xt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,Y=0){E.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-Y),O=Math.floor(E.image.width*q),ee=Math.floor(E.image.height*q),Se=F!==null?F.x:0,Fe=F!==null?F.y:0;w.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Se,Fe,O,ee),Ce.unbindTexture()},this.copyTextureToTexture=function(E,F,Y=null,q=null,O=0){E.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],F=arguments[2],O=arguments[3]||0,Y=null);let ee,Se,Fe,Ne,$e,De,Ue,Ge,xt;const pt=E.isCompressedTexture?E.mipmaps[O]:E.image;Y!==null?(ee=Y.max.x-Y.min.x,Se=Y.max.y-Y.min.y,Fe=Y.isBox3?Y.max.z-Y.min.z:1,Ne=Y.min.x,$e=Y.min.y,De=Y.isBox3?Y.min.z:0):(ee=pt.width,Se=pt.height,Fe=pt.depth||1,Ne=0,$e=0,De=0),q!==null?(Ue=q.x,Ge=q.y,xt=q.z):(Ue=0,Ge=0,xt=0);const Jt=Ke.convert(F.format),ut=Ke.convert(F.type);let Be;F.isData3DTexture?(w.setTexture3D(F,0),Be=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(w.setTexture2DArray(F,0),Be=I.TEXTURE_2D_ARRAY):(w.setTexture2D(F,0),Be=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const nt=I.getParameter(I.UNPACK_ROW_LENGTH),st=I.getParameter(I.UNPACK_IMAGE_HEIGHT),gn=I.getParameter(I.UNPACK_SKIP_PIXELS),Ri=I.getParameter(I.UNPACK_SKIP_ROWS),Qt=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,pt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ne),I.pixelStorei(I.UNPACK_SKIP_ROWS,$e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,De);const qi=E.isDataArrayTexture||E.isData3DTexture,St=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const En=Ie.get(E),ji=Ie.get(F),en=Ie.get(En.__renderTarget),L=Ie.get(ji.__renderTarget);Ce.bindFramebuffer(I.READ_FRAMEBUFFER,en.__webglFramebuffer),Ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let me=0;me<Fe;me++)qi&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.get(E).__webglTexture,O,De+me),E.isDepthTexture?(St&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.get(F).__webglTexture,O,xt+me),I.blitFramebuffer(Ne,$e,ee,Se,Ue,Ge,ee,Se,I.DEPTH_BUFFER_BIT,I.NEAREST)):St?I.copyTexSubImage3D(Be,O,Ue,Ge,xt+me,Ne,$e,ee,Se):I.copyTexSubImage2D(Be,O,Ue,Ge,xt+me,Ne,$e,ee,Se);Ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else St?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Be,O,Ue,Ge,xt,ee,Se,Fe,Jt,ut,pt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Be,O,Ue,Ge,xt,ee,Se,Fe,Jt,pt.data):I.texSubImage3D(Be,O,Ue,Ge,xt,ee,Se,Fe,Jt,ut,pt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,O,Ue,Ge,ee,Se,Jt,ut,pt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,O,Ue,Ge,pt.width,pt.height,Jt,pt.data):I.texSubImage2D(I.TEXTURE_2D,O,Ue,Ge,ee,Se,Jt,ut,pt);I.pixelStorei(I.UNPACK_ROW_LENGTH,nt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,st),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ri),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Qt),O===0&&F.generateMipmaps&&I.generateMipmap(Be),Ce.unbindTexture()},this.copyTextureToTexture3D=function(E,F,Y=null,q=null,O=0){return E.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,Y,q,O)},this.initRenderTarget=function(E){Ie.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),Ce.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,Ce.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}class nw extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class fh extends mn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=In,u=In,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qr extends io{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ba=new B,Ea=new B,dh=new Nt,Rs=new Qp,Wo=new Ia,Nc=new B,hh=new B;class pm extends Sn{constructor(e=new sn,t=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ba.fromBufferAttribute(t,r-1),Ea.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ba.distanceTo(Ea);e.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(r),Wo.radius+=s,e.ray.intersectsSphere(Wo)===!1)return;dh.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(dh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=u.getX(_),v=u.getX(_+1),y=Xo(this,e,Rs,c,f,v);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),f=Xo(this,e,Rs,c,_,m);f&&t.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=Xo(this,e,Rs,c,_,_+1);f&&t.push(f)}if(this.isLineLoop){const _=Xo(this,e,Rs,c,g-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Xo(n,e,t,i,r,s){const o=n.geometry.attributes.position;if(ba.fromBufferAttribute(o,r),Ea.fromBufferAttribute(o,s),t.distanceSqToSegment(ba,Ea,Nc,hh)>i)return;Nc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Nc);if(!(c<e.near||c>e.far))return{distance:c,point:hh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const ph=new B,mh=new B;class Ps extends pm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)ph.fromBufferAttribute(t,r),mh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ph.distanceTo(mh);e.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Au extends sn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(s.slice(),3)),this.setAttribute("uv",new kt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new B,x=new B,D=new B;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],x),p(t[T+2],D),c(y,x,D,v)}function c(v,y,x,D){const T=D+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const b=v.clone().lerp(x,R/T),S=y.clone().lerp(x,R/T),P=T-R;for(let G=0;G<=P;G++)G===0&&R===T?A[R][G]=b:A[R][G]=b.clone().lerp(S,G/P)}for(let R=0;R<T;R++)for(let b=0;b<2*(T-R)-1;b++){const S=Math.floor(b/2);b%2===0?(d(A[R][S+1]),d(A[R+1][S]),d(A[R][S])):(d(A[R][S+1]),d(A[R+1][S+1]),d(A[R+1][S]))}}function l(v){const y=new B;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(v),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function u(){const v=new B;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const x=m(v)/2/Math.PI+.5,D=f(v)/Math.PI+.5;o.push(x,1-D)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],D=o[v+4],T=Math.max(y,x,D),A=Math.min(y,x,D);T>.9&&A<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),D<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function p(v,y){const x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const v=new B,y=new B,x=new B,D=new B,T=new dt,A=new dt,R=new dt;for(let b=0,S=0;b<s.length;b+=9,S+=6){v.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),T.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),D.copy(v).add(y).add(x).divideScalar(3);const P=m(D);_(T,S+0,v,P),_(A,S+2,y,P),_(R,S+4,x,P)}}function _(v,y,x,D){D<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=D/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Au(e.vertices,e.indices,e.radius,e.details)}}const Yo=new B,qo=new B,Fc=new B,jo=new Hn;class $o extends sn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(pa*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:_,b:m,c:f}=jo;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),jo.getNormal(Fc),h[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){const y=(v+1)%3,x=h[v],D=h[y],T=jo[u[v]],A=jo[u[y]],R=`${x}_${D}`,b=`${D}_${x}`;b in d&&d[b]?(Fc.dot(d[b].normal)<=s&&(p.push(T.x,T.y,T.z),p.push(A.x,A.y,A.z)),d[b]=null):R in d||(d[R]={index0:l[v],index1:l[y],normal:Fc.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:m}=d[g];Yo.fromBufferAttribute(a,_),qo.fromBufferAttribute(a,m),p.push(Yo.x,Yo.y,Yo.z),p.push(qo.x,qo.y,qo.z)}this.setAttribute("position",new kt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Gs extends Au{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gs(e.radius,e.detail)}}class Cu extends sn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new B,h=new B,d=new B;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const _=g/r*s,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const _=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,v=(r+1)*p+g;o.push(_,m,v),o.push(m,f,v)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class gh extends qr{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_u}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_u);const vh=new Map,Hl=new Set,iw=new Set,rw=new Set;function sw(n,e){return vh.set(n,e),Hl.add(n),iw.forEach(t=>t()),()=>{vh.delete(n),Hl.delete(n)}}function ow(n){Hl.add(n),rw.forEach(e=>e())}const mm=se.createContext("original");mm.Provider;const aw=()=>se.useContext(mm);se.createContext(null);const cw="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z",lw=10,Ln=lw/2,ri=1.65,Bi=8,si=192,es=6,Vl=8,Ut=Math.PI/180,xi=2.6,Ns=16*Ut,Ko=88.5*Ut,gm=38,wa=Math.tan(gm*.5*Ut),Gl=40075016686e-3;function uw(n=1){const e=Math.max(.25,Math.min(4,Number.isFinite(n)&&n>0?n:1));return e>=1?[Ln,Ln/e]:[Ln*e,Ln]}function zr(n,e,t,i,r=Ln,s=Ln){const o=Math.max(.65,Math.min(3,e)),a=r/(wa*o),c=s/wa,l=Math.min(a,c),u=n>78*Ut,h=Math.max(0,Math.min(1,(n-Ns)/(54*Ut))),d=u?Math.max(4.6,l*.96):Math.max(5.6,Math.min(7.8+1.4*h,l*1.12));return t?Math.max(d,13.5+i*1.45):d}function _h(n,e,t,i=Ln,r=Ln){const s=Math.max(.65,Math.min(3,t)),o=Math.max(0,Math.min(1,(e-n)/Math.max(.5,e-xi))),a=n*wa,c=a*s,l=Math.max(0,Math.min(i*.72,(.35+.65*o)*i,Math.max(.3,i-c*.55))),u=Math.max(0,Math.min(r*.72,(.35+.65*o)*r,Math.max(.3,r-a*.55)));return[l,u]}const vm="https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png",Zo=new Map;function _m(n){const e=Zo.get(n);if(e)return e;const t=new Promise((i,r)=>{const s=new Image;s.crossOrigin="anonymous",s.decoding="async",s.onload=()=>{try{const o=s.naturalWidth||s.width,a=s.naturalHeight||s.height,c=document.createElement("canvas");c.width=o,c.height=a;const l=c.getContext("2d",{willReadFrequently:!0});if(!l)throw new Error("2D canvas context unavailable for DEM decode");l.drawImage(s,0,0);const u=l.getImageData(0,0,o,a);i({data:u.data,width:o,height:a})}catch(o){Zo.delete(n),r(o instanceof Error?o:new Error(String(o)))}},s.onerror=()=>{Zo.delete(n),r(new Error(`Failed to load elevation image: ${n}`))},s.src=n});return Zo.set(n,t),t}function xm(n,e,t,i,r){if(i==="terrarium")return n*256+e+t/256-32768;if(i==="mapbox")return-1e4+(n*65536+e*256+t)*.1;const s=(.299*n+.587*e+.114*t)/255;return r[0]+s*(r[1]-r[0])}function Mm(n,e,t){const i=2**t,r=Math.max(-85.0511,Math.min(85.0511,n)),s=(e+180)/360*i,o=r*Ut,a=(1-Math.log(Math.tan(o)+1/Math.cos(o))/Math.PI)/2*i;return[s,a]}function fw(n,e,t=1.15){const i=Math.max(.15,Math.cos(Math.max(-85,Math.min(85,n))*Ut)),r=Gl*i,s=Math.max(.85,Math.min(6,t)),o=Math.max(.25,e)*2e3/s,a=Math.round(Math.log2(Math.max(1,r/o)));return Math.max(2,Math.min(14,a))}function ym(n){const e=Math.max(.25,n.radiusKm??12);let t=n.zoom!==void 0?Math.max(2,Math.min(14,Math.round(n.zoom))):fw(n.lat,e,n.tiles??1.2);const i=Math.max(.15,Math.cos(Math.max(-85,Math.min(85,n.lat))*Ut));for(;t>2;){const l=2**t,u=Gl*i/l;if(e*2e3/u<=Vl-1)break;t--}const r=2**t,s=Gl*i/r,o=e*1e3/s,[a,c]=Mm(n.lat,n.lng,t);return{radiusKm:e,zoom:t,n:r,halfTiles:o,cx:a,cy:c}}async function Sm(n,e){const{zoom:t,n:i,halfTiles:r,cx:s,cy:o}=ym(n),a=n.tileUrl??vm,c=n.encoding??"terrarium",l=Math.floor(s-r),u=Math.floor(s+r),h=Math.max(0,Math.floor(o-r)),d=Math.min(i-1,Math.floor(o+r)),p=new Map,g=[];for(let G=h;G<=d;G++)for(let H=l;H<=u;H++){const X=(H%i+i)%i,j=a.replace("{z}",String(t)).replace("{x}",String(X)).replace("{y}",String(G)),V=`${H},${G}`;g.push(_m(j).then(K=>{p.set(V,K)}))}await Promise.all(g);const _=p.values().next().value,m=_?.width??256,f=_?.height??256,v=p.size,y=e??Math.min(256,Math.max(128,Math.round(Math.max(u-l+1,d-h+1)*96))),x=(G,H)=>{const X=Math.floor(G/m),j=Math.floor(H/f),V=Math.max(l,Math.min(u,X)),K=Math.max(h,Math.min(d,j)),C=p.get(`${V},${K}`);if(!C)return 0;const W=X<l?0:X>u?m-1:(G%m+m)%m,le=((j<h?0:j>d?f-1:(H%f+f)%f)*C.width+W)*4;return xm(C.data[le],C.data[le+1],C.data[le+2],c,[0,1e3])},D=(G,H)=>{const X=G*m-.5,j=H*f-.5,V=Math.floor(X),K=Math.floor(j),C=X-V,W=j-K,oe=x(V,K),le=x(V+1,K),Pe=x(V,K+1),He=x(V+1,K+1);return oe+(le-oe)*C+(Pe-oe)*W+(oe-le-Pe+He)*C*W},T=new Array(y);let A=1/0,R=-1/0;const b=s-r,S=o-r,P=r*2;for(let G=0;G<y;G++){const H=new Array(y),X=S+G/(y-1)*P;for(let j=0;j<y;j++){const V=b+j/(y-1)*P,K=D(V,X);H[j]=K,K<A&&(A=K),K>R&&(R=K)}T[G]=H}return{data:T,range:[Math.round(A),Math.round(R)],zoom:t,tileCount:v}}async function Wl(n,e=128){const t=await _m(n.src),i=n.encoding??"grayscale",r=n.range??[0,1e3],s=new Array(e);let o=1/0,a=-1/0;for(let c=0;c<e;c++){const l=new Array(e),u=c/(e-1)*(t.height-1),h=Math.floor(u),d=Math.min(t.height-1,h+1),p=u-h;for(let g=0;g<e;g++){const _=g/(e-1)*(t.width-1),m=Math.floor(_),f=Math.min(t.width-1,m+1),v=_-m,y=(b,S)=>{const P=(S*t.width+b)*4;return xm(t.data[P],t.data[P+1],t.data[P+2],i,r)},x=y(m,h),D=y(f,h),T=y(m,d),A=y(f,d),R=x+(D-x)*v+(T-x)*p+(x-D-T+A)*v*p;l[g]=R,R<o&&(o=R),R>a&&(a=R)}s[c]=l}return{data:s,range:i==="grayscale"?r:[Math.round(o),Math.round(a)]}}function dw(n,e,t){const i=n.length,r=i>0?n[0].length:0;if(i<2||r<2)return Array.from({length:e},()=>Array.from({length:t},()=>0));if(i===e&&r===t)return n;const s=new Array(e);for(let o=0;o<e;o++){const a=o/(e-1)*(i-1),c=Math.floor(a),l=Math.min(i-1,c+1),u=a-c,h=new Array(t);for(let d=0;d<t;d++){const p=d/(t-1)*(r-1),g=Math.floor(p),_=Math.min(r-1,g+1),m=p-g,f=n[c][g],v=n[c][_],y=n[l][g],x=n[l][_];h[d]=f+(v-f)*m+(y-f)*u+(f-v-y+x)*m*u}s[o]=h}return s}function bm(n,e){const t=n.length,i=t>0?Math.max(...n.map(T=>T.length),0):0;if(t===0||i===0)return{data:[[0,0],[0,0]],range:e?.range??[0,500],cols:1,rows:1,aspect:1};let r=0,s=0;for(let T=0;T<t;T++){for(let A=0;A<n[T].length;A++){const R=n[T][A];if(R&&R.length>=2&&R[0].length>=2){r=R.length,s=R[0].length;break}}if(r>0)break}const o=Math.max(t,i),a=Math.max(24,Math.min(128,Math.floor(384/o))),c=e?.tileResolution?Math.max(8,Math.min(128,Math.round(e.tileResolution))):Math.max(8,Math.min(a,r||a)),l=e?.tileResolution?Math.max(8,Math.min(128,Math.round(e.tileResolution))):Math.max(8,Math.min(a,s||a)),u=c-1,h=l-1,d=t*u+1,p=i*h+1,g=new Float64Array(d*p),_=new Uint8Array(d*p),m=[];for(let T=0;T<t;T++){const A=[];for(let R=0;R<i;R++){const b=n[T]?.[R],S=b&&b.length>=2?dw(b,c,l):null;if(A.push(S),!S)continue;const P=T*u,G=R*h;for(let H=0;H<c;H++){const X=(P+H)*p,j=S[H];for(let V=0;V<l;V++){const K=X+G+V,C=j[V];Number.isFinite(C)&&(g[K]+=C,_[K]+=1)}}}m.push(A)}const f=new Array(d);for(let T=0;T<d;T++){const A=new Array(p),R=T*p;for(let b=0;b<p;b++){const S=_[R+b];A[b]=S>0?g[R+b]/S:0}f[T]=A}const v=Math.max(0,Math.min(Math.floor(Math.min(u,h)/2),Math.round(e?.seamBlend??0)));if(v>0){for(let T=1;T<i;T++){const A=T*h;for(let R=0;R<d;R++){const b=m[Math.min(t-1,Math.floor(R/u))]?.[T-1],S=m[Math.min(t-1,Math.floor(R/u))]?.[T];if(!b||!S)continue;const P=R-Math.min(t-1,Math.floor(R/u))*u,G=b[P][l-1],X=(S[P][0]-G)*.5;for(let j=1;j<=v;j++){const V=.5*(1+Math.cos(Math.PI*j/(v+1)));f[R][A-j]+=X*V,f[R][A+j]-=X*V}}}for(let T=1;T<t;T++){const A=T*u;for(let R=0;R<p;R++){const b=Math.min(i-1,Math.floor(R/h)),S=m[T-1]?.[b],P=m[T]?.[b];if(!S||!P)continue;const G=R-b*h,H=S[c-1][G],j=(P[0][G]-H)*.5;for(let V=1;V<=v;V++){const K=.5*(1+Math.cos(Math.PI*V/(v+1)));f[A-V][R]+=j*K,f[A+V][R]-=j*K}}}}let y=1/0,x=-1/0;for(let T=0;T<d;T++){const A=f[T];for(let R=0;R<p;R++){const b=A[R];b<y&&(y=b),b>x&&(x=b)}}const D=e?.range??[Math.round(Number.isFinite(y)?y:0),Math.round(Number.isFinite(x)?x:500)];return{data:f,range:D,cols:i,rows:t,aspect:i/t}}function Ru(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&!("type"in n)&&typeof n.z=="number"&&typeof n.x=="number"&&typeof n.y=="number"}function Pu(n){if(!Array.isArray(n.tiles)||n.tiles.length===0)return[];if(Array.isArray(n.tiles[0])&&typeof n.tiles[0][0]!="number")return n.tiles;const e=n.tiles;if(n.cols===void 0&&e.every(s=>Ru(s))){const s=e;let o=1/0,a=-1/0,c=1/0,l=-1/0;for(const p of s)p.x<o&&(o=p.x),p.x>a&&(a=p.x),p.y<c&&(c=p.y),p.y>l&&(l=p.y);const u=Math.min(Vl,a-o+1),h=Math.min(Vl,l-c+1),d=Array.from({length:h},()=>Array.from({length:u},()=>null));for(const p of s){const g=p.y-c,_=p.x-o;g>=0&&g<h&&_>=0&&_<u&&(d[g][_]=p)}return d}const t=Math.max(1,Math.round(n.cols??Math.ceil(Math.sqrt(e.length)))),i=Math.ceil(e.length/t),r=[];for(let s=0;s<i;s++){const o=[];for(let a=0;a<t;a++)o.push(e[s*t+a]??null);r.push(o)}return r}function Em(n){return n?Ru(n)||Lu(n)||Du(n):!1}async function hw(n){const e=Pu(n),t=e.length,i=t>0?Math.max(...e.map(a=>a.length),0):0,r=Math.max(1,t,i),s=Math.max(24,Math.min(128,Math.round(n.tileResolution??Math.floor(320/r)))),o=await Promise.all(e.map(a=>Promise.all(a.map(async c=>{if(!c)return null;if(Ru(c)){const u=(c.tileUrl??vm).replace("{z}",String(c.z)).replace("{x}",String(c.x)).replace("{y}",String(c.y));return(await Wl({src:u,encoding:c.encoding??"terrarium"},s)).data}return Lu(c)?(await Sm(c,s)).data:Du(c)?(await Wl(c,s)).data:Ta(c)?Ws(c,s).data:Array.isArray(c)?c:Xl(c)?c.data:typeof c=="function"?Ws({type:"custom",sample:c},s).data:null}))));return bm(o,{range:n.range,tileResolution:n.tileResolution,seamBlend:n.seamBlend})}function Fs(n,e,t=1,i){const r=n.length,s=r>0?n[0].length:0;if(r<2||s<2)return{normAt:()=>0,valueAt:()=>0,range:e??[0,500],isFlat:!0,aspect:1};let o=1/0,a=-1/0;for(let _=0;_<r;_++)for(let m=0;m<s;m++){const f=n[_][m];Number.isFinite(f)&&(f<o&&(o=f),f>a&&(a=f))}Number.isFinite(o)||(o=0,a=0);const c=a-o,l=e??[Math.round(o),Math.round(a)],u=e?Math.min(e[0],o):o,h=e?Math.max(e[1],a):a,d=Math.max(t,h-u),p=c<Math.min(t,.001),g=(_,m)=>{const f=Math.max(0,Math.min(1,(_+1)*.5))*(s-1),v=Math.max(0,Math.min(1,(m+1)*.5))*(r-1),y=Math.floor(f),x=Math.floor(v),D=Math.min(s-1,y+1),T=Math.min(r-1,x+1),A=f-y,R=v-x,b=n[x][y],S=n[x][D],P=n[T][y],G=n[T][D];return b+(S-b)*A+(P-b)*R+(b-S-P+G)*A*R};return{valueAt:g,normAt:(_,m)=>Math.max(0,(g(_,m)-u)/d),range:l,isFlat:p,aspect:i??s/r}}function pw(n,e){let t=1/0,i=-1/0;for(let c=0;c<=16;c++){const l=c/16*2-1;for(let u=0;u<=16;u++){const h=u/16*2-1,d=n(h,l);Number.isFinite(d)&&(d<t&&(t=d),d>i&&(i=d))}}Number.isFinite(t)||(t=0,i=0);const r=i-t,s=r<1e-4,o=i<=1.25&&t>=-.25&&e!==void 0,a=e??(o?[0,1e3]:[Math.round(t),Math.round(i||500)]);return{isFlat:s,range:a,normAt:(c,l)=>{const u=n(c,l);return!Number.isFinite(u)||s?0:o?Math.max(0,u):(u-t)/Math.max(1e-4,r)},valueAt:(c,l)=>{const u=n(c,l);return Number.isFinite(u)?o?a[0]+u*(a[1]-a[0]):u:a[0]}}}function Lu(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="geo"}function wm(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="tiles"}function Ta(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="custom"}function Du(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="heightmap"}function Xl(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="grid"}function Jo(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return i=(i^i>>>13)>>>0,i=Math.imul(i,1274126177)>>>0,((i^i>>>16)>>>0)/4294967295}function Tm(n,e,t){const i=Math.floor(n),r=Math.floor(e),s=n-i,o=e-r,a=s*s*(3-2*s),c=o*o*(3-2*o),l=Jo(i,r,t),u=Jo(i+1,r,t),h=Jo(i,r+1,t),d=Jo(i+1,r+1,t);return l+(u-l)*a+(h-l)*c+(l-u-h+d)*a*c}function Oc(n,e,t,i){let r=0,s=.5,o=1,a=0;for(let c=0;c<i;c++)r+=s*Tm(n*o,e*o,t+c*31),a+=s,o*=2.04,s*=.5;return a>0?r/a:0}function mw(n,e,t,i){let r=0,s=.55,o=1.15,a=1,c=0;for(let l=0;l<i;l++){const u=Tm(n*o,e*o,t+l*53)*2-1;let h=1-Math.abs(u);h*=h*a,a=Math.max(.15,Math.min(1,h*1.85)),r+=h*s,c+=s,o*=2.12,s*=.48}return c>0?r/c:0}function Ws(n,e=128){if(n.data&&n.data.length>0){let g=1/0,_=-1/0;for(const f of n.data)for(const v of f)Number.isFinite(v)&&(v<g&&(g=v),v>_&&(_=v));const m=n.range??[Math.round(Number.isFinite(g)?g:0),Math.round(Number.isFinite(_)?_:1e3)];return{data:n.data,range:m}}const[t,i]=n.range??[0,1600],r=Math.max(1,i-t);if(n.sample){const g=[];let _=1/0,m=-1/0;for(let v=0;v<e;v++){const y=v/(e-1)*2-1,x=[];for(let D=0;D<e;D++){const T=D/(e-1)*2-1,A=n.sample(T,y),R=Number.isFinite(A)?A:t;R<_&&(_=R),R>m&&(m=R),x.push(R)}g.push(x)}const f=n.range??[Math.round(_),Math.round(m||i)];return{data:g,range:f}}const s=Math.round(n.seed??1),o=Math.max(0,Math.min(1,n.roughness??.48)),a=Math.max(1,Math.min(6,Math.round(n.octaves??5))),c=n.features??[],l=c.length>0,u=[];let h=1/0,d=-1/0;for(let g=0;g<e;g++){const _=g/(e-1)*2-1,m=[];for(let f=0;f<e;f++){const v=f/(e-1)*2-1,y=(Oc(v*1.9+3.1,_*1.9-1.7,s+17,3)-.5)*.42,x=(Oc(v*1.9-2.4,_*1.9+4.3,s+41,3)-.5)*.42,D=mw((v+y)*2.15,(_+x)*2.15,s,a),T=Oc((v+y*.5)*1.3,(_+x*.5)*1.3,s+97,3);let A=l?(.14+D*.46+T*.16)*(.35+o*.9):D*(.55+o*.45)+T*.25;for(let b=0;b<c.length;b++){const S=c[b],P=v-S.x,G=_-S.z,H=Math.max(.05,S.radius??.35),X=Math.abs(S.height)<=1.5?S.height:S.height/r,j=1+(T-.5)*.24*o;if(S.kind==="caldera"){const V=Math.hypot(P,G)/(H*j),K=Math.max(.12,Math.min(.75,S.rim??.32)),C=Math.exp(-Math.pow((V-1)/K,2)),W=Math.exp(-Math.pow(V/.62,2.4)),oe=Math.exp(-Math.pow(Math.max(0,V-1)/.95,1.5))*.42;A+=X*(C*.95+oe-W*.52)}else if(S.kind==="ridge"){const V=(S.angle??0)*Ut,K=Math.cos(V),C=Math.sin(V),W=P*K+G*C,oe=-P*C+G*K,le=Math.max(1.2,S.aspect??2.8),Pe=W/(H*le),He=oe/(H*.48*j),Q=Math.exp(-Math.pow(Math.abs(He),1.25))*Math.exp(-Pe*Pe*1.15);A+=X*Q*(.78+.36*D)}else if(S.kind==="peak"){const V=Math.hypot(P,G)/(H*j),K=Math.exp(-Math.pow(V,1.35));A+=X*K*(.82+.3*D)}else if(S.kind==="basin"){const V=Math.hypot(P,G)/(H*j);A-=Math.abs(X)*Math.exp(-Math.pow(V,2.1))}else{const V=Math.hypot(P,G)/(H*j),K=Math.max(0,Math.min(1,(V-.62)/.38)),C=1-K*K*(3-2*K);A+=X*C}}const R=A;R<h&&(h=R),R>d&&(d=R),m.push(R)}u.push(m)}const p=Math.max(1e-4,d-h);for(let g=0;g<e;g++){const _=u[g];for(let m=0;m<e;m++)_[m]=t+(_[m]-h)/p*r}return{data:u,range:[t,i]}}function xh(n,e){if(n==="flat")return{normAt:()=>0,valueAt:()=>0,range:e??[0,500],isFlat:!0,aspect:1};if(wm(n)){const t=Pu(n);if(!t.some(r=>r.some(s=>Em(s)))&&t.length>0){const r=Math.max(1,t.length,t[0]?.length??1),s=Math.max(24,Math.min(128,Math.round(n.tileResolution??Math.floor(320/r)))),o=t.map(c=>c.map(l=>l?Ta(l)?Ws(l,s).data:Array.isArray(l)?l:Xl(l)?l.data:typeof l=="function"?Ws({type:"custom",sample:l},s).data:null:null)),a=bm(o,{range:e??n.range,tileResolution:n.tileResolution,seamBlend:n.seamBlend});return Fs(a.data,e??a.range,1e-4,a.aspect)}return{normAt:()=>0,valueAt:()=>0,range:e??n.range??[0,1e3],isFlat:!0,aspect:1}}if(Ta(n)){const t=Ws(n,128);return Fs(t.data,e??t.range,15,1)}return typeof n=="function"?pw(n,e):Array.isArray(n)?Fs(n,e,1e-4):Xl(n)?Fs(n.data,e??n.range,1e-4):{normAt:()=>0,valueAt:()=>0,range:e??[0,1e3],isFlat:!0,aspect:1}}function Hr(n,e,t,i=1){if(i<=1e-4)return 0;let r=0;for(let s=0;s<t.length;s++){const o=t[s],a=o.amplitude*i;if(a<=1e-4)continue;const c=Math.max(.12,o.radiusWorld),l=Math.max(.45,Math.min(1.4,o.sharpness)),u=n-o.wx,h=e-o.wz,d=Math.hypot(u*2.25,h*1.15);let p=Math.exp(-Math.pow(d/(c*.22),l));if(p+=.12*Math.exp(-Math.hypot(u,h)/(c*.78)),o.harmonics>.5){const g=Math.hypot((u+c*.34)*2.25,(h-c*.24)*1.35),_=Math.hypot((u-c*.3)*2.25,(h-c*.14)*1.35),m=Math.hypot((u+c*.18)*2.15,(h+c*.26)*1.35),f=Math.hypot((u-c*.46)*2.1,(h+c*.12)*1.35);p+=.54*Math.exp(-Math.pow(g/(c*.15),l)),p+=.44*Math.exp(-Math.pow(_/(c*.14),l)),p+=.34*Math.exp(-Math.pow(m/(c*.14),l)),p+=.22*Math.exp(-Math.pow(f/(c*.13),l))}r+=a*p}return r}function gw(n){if(n<=0)return 0;if(n<.045)return .14*(n/.045);if(n<.135){const e=(n-.045)/.09;return .14+.8*(1-(1-e)*(1-e))}return n<.195?.94+.06*((n-.135)/.06):1}function Dt(n,e){const t=Number.parseInt(e.slice(1),16);return n.set((t>>16&255)/255,(t>>8&255)/255,(t&255)/255)}const vw={original:{bg:"#24272d",floorTint:"#283a4a",lineLow:"#268bd2",lineHigh:"#93a1a1",lineMajor:"#2aa198",gridMajor:"#586e75",gridTick:"#93a1a1",frame:"#859900",heatLow:"#24272d",heatMid:"#b58900",heatHigh:"#dc322f",stackGrid:"#839496",carto:{bedDark:"#24272d",bedMid:"#283a4a",bedBright:"#268bd2",lineMicro:"#586e75",linePrimary:"#268bd2",lineIndex:"#93a1a1",lineVein:"#2aa198",glow:"#1f4a6b",regTick:"#93a1a1",grainTint:[.15,.55,.82],params:[1,1,.05,0]},tones:{red:"#dc322f",blue:"#268bd2",yellow:"#b58900",amber:"#b58900",mint:"#2aa198",orange:"#cb4b16",violet:"#6c71c4",magenta:"#d33682"}},modern:{bg:"#121215",floorTint:"#141d36",lineLow:"#3a66cc",lineHigh:"#6da0ff",lineMajor:"#5e92ff",gridMajor:"#2e4680",gridTick:"#d5b465",frame:"#4b6cb8",heatLow:"#291810",heatMid:"#a85624",heatHigh:"#e3be68",stackGrid:"#c7b17b",carto:{bedDark:"#070a14",bedMid:"#0d1834",bedBright:"#182f6b",lineMicro:"#21418f",linePrimary:"#3162db",lineIndex:"#5e92ff",lineVein:"#294fb0",glow:"#183a94",regTick:"#d5b465",grainTint:[.35,.58,1],params:[.68,.38,.02,0]},tones:{red:"#e84125",blue:"#4f7bf5",yellow:"#e8c44a",amber:"#d5b465",mint:"#74c9a0",orange:"#e8873a",violet:"#8f86e8",magenta:"#e05fa8"}},mono:{bg:"#121212",floorTint:"#1e1e1e",lineLow:"#7c7c7c",lineHigh:"#f4f4f5",lineMajor:"#d4d4d4",gridMajor:"#636363",gridTick:"#e5e5e5",frame:"#737373",heatLow:"#1e1e1e",heatMid:"#666666",heatHigh:"#ececec",stackGrid:"#bcbcbc",carto:{bedDark:"#0b0b0c",bedMid:"#1e1e20",bedBright:"#4e4e52",lineMicro:"#59595e",linePrimary:"#b4b4b8",lineIndex:"#f4f4f6",lineVein:"#cfcfd4",glow:"#38383c",regTick:"#e5e5e5",grainTint:[1,1,1],params:[.72,.42,.024,0]},tones:{red:"#ffffff",blue:"#b8b8b8",yellow:"#dcdcdc",amber:"#cccccc",mint:"#a3a3a3",orange:"#bdbdbd",violet:"#8f8f8f",magenta:"#b0b0b0"}}},Vr={"3d":{pitch:38,dist:6.4,targetY:.25},top:{pitch:88.5,dist:6.2,targetY:0},low:{pitch:22,dist:5.6,targetY:.35},stack:{pitch:24,dist:11.4,targetY:1.75}},_w=`
  attribute float aNormH;
  varying vec3 vWorldPos;
  varying float vNormH;
  varying float vSpikeH;

  uniform float uReliefScale;
  uniform int uSpikeCount;
  uniform vec4 uSpikePos[${es}];    // x, z, amplitude, radiusWorld
  uniform vec4 uSpikeParams[${es}]; // sharpness, harmonics, pad, pad
  uniform float uSpikeBlend;

  void main() {
    vec3 pos = position;
    float baseY = aNormH * uReliefScale;

    float spikeY = 0.0;
    if (uSpikeBlend > 0.0005) {
      for (int i = 0; i < ${es}; i++) {
        if (i >= uSpikeCount) break;
        vec2 sc = uSpikePos[i].xy;
        float amp = uSpikePos[i].z * uSpikeBlend;
        float sig = max(0.12, uSpikePos[i].w);
        float sharp = clamp(uSpikeParams[i].x, 0.45, 1.4);
        float harm = uSpikeParams[i].y;

        vec2 d = pos.xz - sc;
        float rMain = length(vec2(d.x * 2.25, d.y * 1.15));
        float h = exp(-pow(rMain / (sig * 0.22), sharp));
        h += 0.12 * exp(-length(d) / (sig * 0.78));

        if (harm > 0.5) {
          float r1 = length(vec2((d.x + sig * 0.34) * 2.25, (d.y - sig * 0.24) * 1.35));
          float r2 = length(vec2((d.x - sig * 0.30) * 2.25, (d.y - sig * 0.14) * 1.35));
          float r3 = length(vec2((d.x + sig * 0.18) * 2.15, (d.y + sig * 0.26) * 1.35));
          float r4 = length(vec2((d.x - sig * 0.46) * 2.10, (d.y + sig * 0.12) * 1.35));
          h += 0.54 * exp(-pow(r1 / (sig * 0.15), sharp));
          h += 0.44 * exp(-pow(r2 / (sig * 0.14), sharp));
          h += 0.34 * exp(-pow(r3 / (sig * 0.14), sharp));
          h += 0.22 * exp(-pow(r4 / (sig * 0.13), sharp));
        }
        spikeY += amp * h;
      }
    }

    pos.y = baseY + spikeY;
    vNormH = aNormH;
    vSpikeH = spikeY;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,xw=`
  precision highp float;

  varying vec3 vWorldPos;
  varying float vNormH;
  varying float vSpikeH;

  uniform vec3 uBg;
  uniform vec3 uFloorTint;
  uniform vec3 uLineLow;
  uniform vec3 uGridMajor;
  uniform vec3 uGridTick;
  uniform vec3 uFrame;
  // Unified theme-driven cartographic contour palette (display-referred RGB)
  uniform vec3 uBedDark;
  uniform vec3 uBedMid;
  uniform vec3 uBedBright;
  uniform vec3 uLineMicro;
  uniform vec3 uLinePrimary;
  uniform vec3 uLineIndex;
  uniform vec3 uLineVein;
  uniform vec3 uGlow;
  uniform vec3 uRegTick;
  uniform vec3 uGrainTint;
  uniform vec4 uCartoParams; // x = veinWeight, y = glowWeight, z = grainAmp, w = pad
  uniform float uContourLevels;
  uniform float uWaterLevel; // normalized [0..1] cutoff, or -1.0 when disabled
  uniform float uIsFlat;
  uniform float uShowFrame;
  uniform float uAlpha;
  uniform vec2 uPlaneHalf;   // real undistorted world-space half-dimensions (halfW, halfD)

  // Unified GPU SDF zones (up to 8 arbitrary custom polygons, concave/convex, circles or radials)
  uniform int uZoneCount;
  uniform sampler2D uZoneSdfA;              // zones 0..3 signed distances in normalized [-1..1] plane units
  uniform sampler2D uZoneSdfB;              // zones 4..7 signed distances in normalized [-1..1] plane units
  uniform vec4 uZoneStyle[${Bi}];    // r, g, b, opacity
  uniform float uZoneContour[${Bi}]; // 1.0 = contour-aware, 0.0 = strict geometric

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbmGsi(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = p * 2.07 + vec2(13.7, -7.3);
      a *= 0.5;
    }
    return v;
  }

  float sampleZoneSd(int idx, vec2 uv) {
    vec4 s = idx < 4 ? texture2D(uZoneSdfA, uv) : texture2D(uZoneSdfB, uv);
    int ch = idx < 4 ? idx : idx - 4;
    if (ch == 0) return s.r;
    if (ch == 1) return s.g;
    if (ch == 2) return s.b;
    return s.a;
  }

  void main() {
    float rawH = vNormH + vSpikeH * 0.42;
    float effH = clamp(rawH, 0.0, 1.25);
    // Normalized [0..1] surface UV across the real undistorted terrain slab
    vec2 sectorUv = vWorldPos.xz / (uPlaneHalf * 2.0) + 0.5;

    vec3 dpdx = dFdx(vWorldPos);
    vec3 dpdy = dFdy(vWorldPos);
    vec3 n = normalize(cross(dpdx, dpdy));
    float slope = clamp(1.0 - abs(n.y), 0.0, 1.0);
    float light = clamp(dot(n, normalize(vec3(0.32, 0.9, 0.28))), 0.0, 1.0);

    // Optional water / basin black cutout with razor-sharp gradient-guarded coastline contour
    float waterMask = 0.0;
    float shoreLine = 0.0;
    if (uWaterLevel >= 0.0 && uIsFlat < 0.5) {
      float coastWobble = (fbmGsi(vWorldPos.xz * 2.2) - 0.5) * 0.012;
      float wDepth = uWaterLevel - (rawH + coastWobble);
      float rawWf = fwidth(wDepth);
      float wf = max(rawWf, 0.00015);
      waterMask = smoothstep(-wf * 0.6, wf * 0.8, wDepth);
      float shoreGuard = smoothstep(0.00025, 0.0018, rawWf);
      shoreLine = (1.0 - smoothstep(0.0, wf * 1.45, abs(wDepth))) * shoreGuard;
    }

    // 1. Base surface tint
    vec3 col = mix(uBg, uFloorTint, 0.36 + 0.34 * light + 0.22 * clamp(effH, 0.0, 1.0));

    // 2. Topographic contours (or flat datum architectural grid when uIsFlat >= 0.5)
    if (uIsFlat < 0.5) {
      // === UNIFIED MULTI-TIER GSI CARTOGRAPHIC CONTOUR ENGINE ===
      // Every layer (micro-contours, index contours, cartographic veins, density glow) scales with uContourLevels (STEP)
      float stepDensity = clamp((uContourLevels - 8.0) / 36.0, 0.0, 1.0);
      float trueElevGrad = fwidth(rawH);
      float slopeGuard = smoothstep(0.00015, 0.0014, trueElevGrad);
      float wobbleScale = clamp(0.42 / max(6.0, uContourLevels), 0.007, 0.022);
      float nWarp = fbmGsi(vWorldPos.xz * mix(2.0, 4.2, stepDensity));
      float nFine = vnoise(vWorldPos.xz * mix(7.0, 14.0, stepDensity));
      float gsiH = rawH + ((nWarp - 0.5) * wobbleScale + (nFine - 0.5) * wobbleScale * 0.25) * slopeGuard;

      // Tier 1: Sub-interval micro-contours (tracks uContourLevels 3x, density-weighted by stepDensity)
      float microBand = gsiH * (uContourLevels * 3.0);
      float rawMicroF = fwidth(microBand);
      float microGuard = smoothstep(0.0014, 0.009, rawMicroF) * slopeGuard;
      float microDist = abs(fract(microBand - 0.5) - 0.5) / max(rawMicroF, 0.0005);
      float microLine = (1.0 - min(microDist / 1.02, 1.0)) * microGuard;

      // Tier 2: Primary step-interval index contours
      float hBand = gsiH * uContourLevels;
      float rawCF = fwidth(hBand);
      float cGuard = smoothstep(0.0008, 0.006, rawCF) * slopeGuard;
      float cDistLine = abs(fract(hBand - 0.5) - 0.5) / max(rawCF, 0.0005);
      float cLine = (1.0 - min(cDistLine / 1.18, 1.0)) * cGuard;

      // Tier 3: Bold major index contours
      float mBand = gsiH * (uContourLevels * 0.25);
      float rawMCF = fwidth(mBand);
      float mGuard = smoothstep(0.0004, 0.003, rawMCF) * slopeGuard;
      float mCDist = abs(fract(mBand - 0.5) - 0.5) / max(rawMCF, 0.0005);
      float mCLine = (1.0 - min(mCDist / 1.38, 1.0)) * mGuard;

      // Branching cartographic road/valley filaments — frequency & intensity scale smoothly with STEP
      float veinScale = mix(0.85, 2.75, stepDensity);
      float vField1 = fbmGsi(vWorldPos.xz * veinScale + vec2(rawH * 1.1, -rawH * 0.9));
      float vField2 = fbmGsi(vWorldPos.xz * (veinScale * 2.05) + vec2(-rawH * 0.8 + 4.3, rawH * 1.2 - 2.1));
      float vf1 = max(fwidth(vField1), 0.002);
      float vf2 = max(fwidth(vField2), 0.002);
      float vein1 = 1.0 - smoothstep(0.0, vf1 * 1.55, abs(vField1 - 0.5));
      float vein2 = (1.0 - smoothstep(0.0, vf2 * 1.3, abs(vField2 - 0.5))) * stepDensity * 0.72;
      float artery = clamp(vein1 + vein2, 0.0, 1.0) * uCartoParams.x;

      // Density-driven topographic bed — tight & quiet at coarse step, lush & luminous at fine step
      float lineDensity = clamp(
        rawCF * 1.75 + slope * mix(0.16, 0.54, stepDensity) + artery * mix(0.06, 0.28, stepDensity),
        0.0,
        1.0
      );
      col = mix(uBedDark, uBedMid, mix(0.14, 0.32, stepDensity) + mix(0.48, 0.68, stepDensity) * lineDensity);
      col = mix(col, uBedBright, smoothstep(0.58, 1.0, lineDensity) * mix(0.14, 0.40, stepDensity));

      // Crisp 3-tier contours + step-responsive branching cartographic veins + active spike phosphor surge
      float spikeHot = smoothstep(0.12, 1.35, vSpikeH);
      vec3 primaryCol = mix(uLinePrimary, uLineIndex * 1.24, spikeHot);
      vec3 indexCol = mix(uLineIndex, uLineIndex * 1.28 + vec3(0.08), spikeHot);
      col = mix(col, uLineMicro, microLine * mix(0.24, 0.78, stepDensity));
      col = mix(col, primaryCol, cLine * mix(0.90, 1.0, spikeHot));
      col = mix(col, indexCol, mCLine * mix(0.94, 1.0, spikeHot));
      col = mix(col, uLineVein, artery * mix(0.20, 0.78, stepDensity));

      // Tight local optical glow scaled by stepDensity, crowding, active spike energy & theme glow weight
      float hotSpot = clamp((microLine * 0.38 + cLine * 0.55 + artery * 0.50) * lineDensity, 0.0, 1.0);
      col += uGlow * hotSpot * mix(0.16, 0.46, stepDensity) * uCartoParams.y;
      col += (uLinePrimary * 0.42 + uGlow * 0.65) * spikeHot * (0.18 + 0.58 * max(cLine, mCLine)) * uCartoParams.y;

      // Subtle film grain & sparse optical registration ticks
      float grain = (hash21(floor(gl_FragCoord.xy)) - 0.5) * uCartoParams.z;
      col += uGrainTint * grain;

      // Optical '+' registration ticks strictly on the flat y=0 datum plane below the contours (never lifted onto peaks/slopes)
      vec3 rayDir = vWorldPos - cameraPosition;
      if (cameraPosition.y > 0.01 && rayDir.y < -0.001) {
        float tPlane = -cameraPosition.y / rayDir.y;
        vec2 flatXZ = cameraPosition.xz + rayDir.xz * tPlane;
        float insideFlat = step(abs(flatXZ.x), uPlaneHalf.x) * step(abs(flatXZ.y), uPlaneHalf.y);
        vec2 flatUv = flatXZ / (uPlaneHalf * 2.0) + 0.5;
        vec2 regCoord = flatUv * 4.0;
        vec2 regF = max(fwidth(regCoord), vec2(0.0006));
        vec2 regD = abs(fract(regCoord - 0.5) - 0.5) / regF;
        vec2 regFrac = abs(fract(regCoord - 0.5) - 0.5);
        float regTick = max(
          (1.0 - min(regD.y / 0.95, 1.0)) * step(regFrac.x, 0.024),
          (1.0 - min(regD.x / 0.95, 1.0)) * step(regFrac.y, 0.024)
        );
        // Strictly reveal on the flat lowlands below the mountain; occluded cleanly by elevated terrain & contour lines
        float flatSurfaceMask = (1.0 - smoothstep(0.07, 0.22, rawH)) * (1.0 - smoothstep(0.12, 0.30, slope));
        float underLines = 1.0 - clamp(max(cLine, mCLine) * 1.15, 0.0, 1.0);
        col = mix(col, uRegTick, regTick * insideFlat * flatSurfaceMask * underLines * 0.48);
      }
    } else {
      // Flat datum plane: crisp architectural grid + spike contours if erupting
      vec2 mCoord = sectorUv * 8.0;
      vec2 mF = max(fwidth(mCoord), vec2(0.0005));
      vec2 mDist = abs(fract(mCoord - 0.5) - 0.5) / mF;
      float majorGrid = 1.0 - min(min(mDist.x, mDist.y), 1.0);
      vec2 mFrac = abs(fract(mCoord - 0.5) - 0.5);
      float crossH = (1.0 - min(mDist.y / 0.95, 1.0)) * step(mFrac.x, 0.036);
      float crossV = (1.0 - min(mDist.x / 0.95, 1.0)) * step(mFrac.y, 0.036);
      float majorTick = max(crossH, crossV);

      vec2 fineC = sectorUv * 32.0;
      vec2 fineF = max(fwidth(fineC), vec2(0.0005));
      vec2 fineD = abs(fract(fineC - 0.5) - 0.5) / fineF;
      float fineGrid = 1.0 - min(min(fineD.x, fineD.y), 1.0);

      col = mix(col, uGridMajor, fineGrid * 0.42);
      col = mix(col, uLineLow, majorGrid * 0.65);
      col = mix(col, uGridTick, majorTick * 0.64);

      if (vSpikeH > 0.01) {
        float hBand = rawH * uContourLevels;
        float rawCF = fwidth(hBand);
        float cLine = (1.0 - min(abs(fract(hBand - 0.5) - 0.5) / max(rawCF, 0.0005) / 1.15, 1.0))
          * smoothstep(0.0008, 0.006, rawCF);
        col = mix(col, uLinePrimary, cLine * 0.9);
      }
    }

    // Apply dead-black water cutout + glowing shoreline contour
    if (waterMask > 0.01) {
      col = mix(col, uBg, waterMask);
    }
    if (shoreLine > 0.01 && uWaterLevel >= 0.0) {
      vec3 shoreCol = mix(uLineIndex, vec3(1.0), 0.18);
      col = mix(col, shoreCol, shoreLine * 0.92);
    }

    // 3. Unified GPU-SDF luminous zone pass (custom polygons, contour-aware edges, glowing overlaps & bold borders)
    if (uZoneCount > 0) {
      vec2 zoneUv = clamp(sectorUv, 0.0, 1.0);
      float mapLuma = clamp(
        mix(dot(col, vec3(0.2126, 0.7152, 0.0722)), max(col.r, max(col.g, col.b)), 0.48),
        0.0,
        1.15
      );
      vec3 gelScreen = vec3(0.0);
      float gelCoverage = 0.0;
      float overlapCount = 0.0;
      vec3 zoneBorderAccum = vec3(0.0);
      float zoneBorderMask = 0.0;

      for (int i = 0; i < ${Bi}; i++) {
        if (i >= uZoneCount) break;
        vec3 zCol = uZoneStyle[i].rgb;
        float zOp = uZoneStyle[i].a;
        float cAware = uZoneContour[i] * (1.0 - uIsFlat);

        float sd = sampleZoneSd(i, zoneUv);
        float cSd = sd - (rawH - 0.46) * 0.042 * cAware;
        float sf = max(fwidth(cSd), 0.0014);

        float fillMask = 1.0 - smoothstep(-sf * 0.85, sf * 0.85, cSd);
        float borderLine = 1.0 - smoothstep(1.9, 3.1, abs(cSd) / sf);
        float innerRim = fillMask * smoothstep(-0.085, 0.0, cSd);

        if (fillMask > 0.01) {
          // Topographic contours shine brightly through the zone in a luminous tint of the zone hue
          vec3 litLines = mix(zCol, vec3(0.92, 0.97, 1.0), 0.44) * mapLuma;
          float baseWash = mix(0.14, 0.24, uIsFlat);
          vec3 gelWash = zCol * (baseWash + 0.26 * innerRim + 0.14 * light) * clamp(zOp * 1.4, 0.25, 0.85);
          vec3 zContrib = clamp(gelWash + litLines * (0.68 + 0.24 * innerRim), 0.0, 1.0) * fillMask;
          // Screen-style accumulation so overlapping zones glow brighter instead of turning muddy
          gelScreen = 1.0 - (1.0 - gelScreen) * (1.0 - zContrib);
          gelCoverage = max(gelCoverage, fillMask);
          overlapCount += fillMask;
        }

        float borderStr = borderLine * 0.96;
        if (borderStr > 0.01) {
          zoneBorderAccum = zoneBorderMask > 0.01
            ? mix(zoneBorderAccum, zCol * 1.22, borderStr)
            : zCol * 1.22;
          zoneBorderMask = max(zoneBorderMask, borderStr);
        }
      }

      if (gelCoverage > 0.01) {
        float overlapBoost = smoothstep(1.05, 1.85, overlapCount) * 0.20;
        col = mix(col, gelScreen + vec3(overlapBoost) * gelScreen, gelCoverage * 0.88);
      }

      if (zoneBorderMask > 0.01) {
        col = mix(col, min(zoneBorderAccum, vec3(1.18)), zoneBorderMask * 0.96);
      }
    }

    // 4. Optional architectural perimeter frame + edge scale notches
    if (uShowFrame > 0.5) {
      vec2 edgeD = min(sectorUv, 1.0 - sectorUv);
      float minEdge = min(edgeD.x, edgeD.y);
      float ef = max(fwidth(minEdge), 0.0005);
      float rim = 1.0 - smoothstep(0.0, ef * 1.65, minEdge);
      col = mix(col, uFrame, rim * 0.92);

      vec2 tickC = sectorUv * 40.0;
      vec2 tickF = max(fwidth(tickC), vec2(0.0005));
      vec2 tickD = abs(fract(tickC - 0.5) - 0.5) / tickF;
      float tickX = 1.0 - min(tickD.x, 1.0);
      float tickY = 1.0 - min(tickD.y, 1.0);
      float onTB = 1.0 - smoothstep(0.016, 0.02, edgeD.y);
      float onLR = 1.0 - smoothstep(0.016, 0.02, edgeD.x);
      float edgeNotch = max(tickX * onTB, tickY * onLR);
      col = mix(col, uGridTick, edgeNotch * 0.65);
    }

    gl_FragColor = vec4(col, uAlpha);
  }
`,Mw=`
  attribute float aNormH;
  varying vec2 vUv;
  varying float vNormH;
  varying vec3 vLocalPos;

  void main() {
    vUv = uv;
    vNormH = aNormH;
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,yw=`
  precision highp float;

  varying vec2 vUv;
  varying float vNormH;
  varying vec3 vLocalPos;

  uniform int uLayerKind; // 0 = heatmap, 1 = grid, 2 = contours
  uniform vec3 uColLow;
  uniform vec3 uColMid;
  uniform vec3 uColHigh;
  uniform float uDensity;
  uniform float uOpacity;

  void main() {
    vec2 edgeD = min(vUv, 1.0 - vUv);
    float minEdge = min(edgeD.x, edgeD.y);
    float ef = max(fwidth(minEdge), 0.0005);
    float border = 1.0 - smoothstep(0.0, ef * 1.8, minEdge);

    if (uLayerKind == 0) {
      float h = clamp(vNormH, 0.0, 1.0);
      vec3 c = mix(uColLow, uColMid, smoothstep(0.05, 0.52, h));
      c = mix(c, uColHigh, smoothstep(0.48, 0.96, h));

      float bands = h * uDensity;
      float bf = max(fwidth(bands), 0.001);
      float bDist = abs(fract(bands - 0.5) - 0.5) / bf;
      float bLine = 1.0 - min(bDist / 1.2, 1.0);
      c = mix(c, uColHigh * 1.15, bLine * 0.52);
      c = mix(c, uColHigh, border * 0.85);

      float alpha = clamp((0.36 + 0.56 * h + bLine * 0.25 + border * 0.5) * uOpacity, 0.0, 0.94);
      gl_FragColor = vec4(c, alpha);
      return;
    }

    if (uLayerKind == 1) {
      vec2 gCoord = vUv * uDensity;
      vec2 gF = max(fwidth(gCoord), vec2(0.0006));
      vec2 gDist = abs(fract(gCoord - 0.5) - 0.5) / gF;
      float line = 1.0 - min(min(gDist.x, gDist.y), 1.0);

      vec2 mFrac = abs(fract(gCoord - 0.5) - 0.5);
      float crossH = (1.0 - min(gDist.y / 1.05, 1.0)) * step(mFrac.x, 0.048);
      float crossV = (1.0 - min(gDist.x / 1.05, 1.0)) * step(mFrac.y, 0.048);
      float tick = max(crossH, crossV);

      float mask = clamp(line * 0.72 + tick * 0.85 + border * 0.95, 0.0, 1.0);
      float plate = 0.045;
      float alpha = clamp((plate + mask) * uOpacity, 0.0, 0.95);
      if (alpha < 0.01) discard;
      vec3 c = mix(uColMid, uColHigh, clamp(tick + border, 0.0, 1.0));
      gl_FragColor = vec4(c, alpha);
      return;
    }

    float h = clamp(vNormH, 0.0, 1.0);
    float bands = h * uDensity;
    float bf = max(fwidth(bands), 0.001);
    float bDist = abs(fract(bands - 0.5) - 0.5) / bf;
    float bLine = 1.0 - min(bDist / 1.25, 1.0);
    float mask = clamp(bLine * 0.88 + border * 0.78, 0.0, 1.0);
    float alpha = clamp((0.05 + mask) * uOpacity, 0.0, 0.92);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(mix(uColMid, uColHigh, h), alpha);
  }
`;function Mh(n,e){const t=n>=0?"N":"S",i=e>=0?"E":"W";return`${Math.abs(n).toFixed(2)}°${t} ${Math.abs(e).toFixed(2)}°${i}`}function Sw(n){if(n==="diamond"){const t=new Gs(.22,0);return t.scale(.82,1.4,.82),{edges:new $o(t),core:t}}if(n==="ring"){const t=new Cu(.22,.024,6,20);return{edges:new $o(t),core:t}}if(n==="pin"){const t=new Gs(.11,0);return{edges:new $o(t),core:t}}const e=new Gs(.28,0);return{edges:new $o(e),core:e}}function bw(n,e){const t=[],r=a=>{for(let c=0;c<24;c++){const l=c/24*Math.PI*2,u=(c+1)/24*Math.PI*2;t.push(Math.cos(l)*a,0,Math.sin(l)*a,Math.cos(u)*a,0,Math.sin(u)*a)}};r(n),e&&r(n*.5);const s=n*1.4;t.push(-s,0,0,s,0,0,0,0,-s,0,0,s);const o=new sn;return o.setAttribute("position",new kt(t,3)),o}function Ew(n,e,t,i){const r=[],s=Math.max(.5,i-t);r.push(n,t,e,n,i,e);const o=20;for(let c=0;c<=o;c++){const l=t+c/o*s,u=c%4===0,h=u?.24:.095,d=u?.07:0;r.push(n-d,l,e,n+h,l,e),u&&r.push(n,l+.018,e,n+h,l+.018,e)}r.push(n-.09,t-.04,e,n+.14,t-.04,e),r.push(n,t-.04,e,n+.14,t+.07,e),r.push(n+.14,t-.04,e,n+.14,t+.07,e);const a=new sn;return a.setAttribute("position",new kt(r,3)),a}function ww(n,e,t){const i=t.length;let r=1/0,s=!1;for(let a=0,c=i-1;a<i;c=a++){const l=t[a][0],u=t[a][1],h=t[c][0],d=t[c][1];u>e!=d>e&&n<(h-l)*(e-u)/(d-u)+l&&(s=!s);const p=h-l,g=d-u,_=n-l,m=e-u,f=p*p+g*g,v=f>1e-10?Math.max(0,Math.min(1,(_*p+m*g)/f)):0,y=_-p*v,x=m-g*v,D=y*y+x*x;D<r&&(r=D)}const o=Math.sqrt(r);return s?-o:o}function Tw(n,e,t,i,r,s,o){const a=n-t,c=e-i,l=Math.hypot(a,c),h=(Math.atan2(c,a)/(Math.PI*2)%1+1)%1,d=Math.floor(h*s),p=Math.sin(d*12.9898+o*78.233)*43758.5453,g=p-Math.floor(p),_=r*(.76+.3*g);return l-_}function Aw(n,e,t,i=si){const r=Ud.toHalfFloat(2);e.fill(r),t.fill(r);const s=Math.min(Bi,n.length);if(s!==0)for(let o=0;o<s;o++){const a=n[o],c=o<4?e:t,l=o<4?o:o-4,u=a.cornerRadius;for(let h=0;h<i;h++){const d=(h+.5)/i*2-1,p=h*i*4;for(let g=0;g<i;g++){const _=(g+.5)/i*2-1;let m;a.kind==="polygon"&&a.polyPts&&a.polyPts.length>=3?m=ww(_,d,a.polyPts)-u:a.kind==="radial"?m=Tw(_,d,a.px,a.pz,a.rad,a.sectors,a.seed):m=Math.hypot(_-a.px,d-a.pz)-a.rad,c[p+g*4+l]=Ud.toHalfFloat(m)}}}}function yh(){return ae.jsx("svg",{width:"13",height:"13",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:ae.jsx("path",{d:"M2 5.5V2H5.5M8.5 2H12V5.5M12 8.5V12H8.5M5.5 12H2V8.5",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"square"})})}function Sh(){return ae.jsx("svg",{width:"13",height:"13",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:ae.jsx("path",{d:"M5.5 2V5.5H2M12 5.5H8.5V2M8.5 12V8.5H12M2 8.5H5.5V12",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"square"})})}function Cw({surface:n,elevationRange:e,unit:t="M",resolution:i=196,contourLevels:r=22,wheelZoom:s=!1,tooltipLinger:o=0,markerTone:a,controlsPortal:c=null,step:l,relief:u=1,waterLevel:h,spikes:d=[],zones:p=[],showZones:g=!0,markers:_=[],showMarkers:m=!0,showLabels:f=!0,tooltip:v="hover",selectedMarkerId:y,defaultSelectedMarkerId:x,onSelectMarker:D,layers:T=[],layerGap:A=1.45,frame:R=!1,onSurfaceLoad:b,onSurfaceError:S,view:P,defaultView:G="3d",onViewChange:H,yaw:X=22,pitch:j,autoRotate:V=!1,interactive:K=!0,header:C=!1,controls:W=!0,fullscreen:oe=!0,fullscreenFooter:le,elevationRuler:Pe=!1,readouts:He,telemetry:Q=!1,footer:de,height:Le=520,ariaLabel:ve="3D topographic elevation map",className:We}){const k=aw(),re=vw[k],be=se.useMemo(()=>T.filter(L=>L.visible!==!1),[T]),ce=be.length>0,[Te,I]=se.useState(!1),[Ye,Me]=se.useState(G),ge=P??Ye,Ce=se.useCallback(L=>{P===void 0&&Me(L),H?.(L)},[P,H]),[Ve,Ie]=se.useState(x!==void 0?x:void 0),[w,M]=se.useState(null),z=se.useRef(void 0),J=se.useCallback(()=>{window.clearTimeout(z.current)},[]),ne=se.useCallback(L=>{window.clearTimeout(z.current),M(L)},[]),$=se.useCallback(L=>{window.clearTimeout(z.current);const me=()=>M(he=>he===L?null:he);o>0?z.current=window.setTimeout(me,o):me()},[o]);se.useEffect(()=>()=>window.clearTimeout(z.current),[]);const _e=se.useMemo(()=>m?y!==void 0?y:Ve===null?null:Ve&&_.some(L=>L.id===Ve)?Ve:_.find(L=>L.locked)?.id??null:null,[m,y,Ve,_]),pe=se.useMemo(()=>!m||v===!1?null:v==="hover"&&w&&_.some(L=>L.id===w)?w:_e,[m,v,w,_e,_]),Ee=se.useCallback(L=>{y===void 0&&Ie(L),D?.(L)},[y,D]),Oe=Lu(n)?n:null,U=Du(n)?n:null,te=wm(n)?n:null,Ae=se.useMemo(()=>te?Pu(te).some(L=>L.some(me=>Em(me))):!1,[te]),ke=se.useMemo(()=>{if(Oe)return`geo:${Oe.lat}:${Oe.lng}:${Oe.radiusKm??12}:${Oe.tiles??"auto"}:${Oe.zoom??"auto"}:${Oe.tileUrl??""}:${Oe.encoding??"terrarium"}`;if(U)return`hm:${U.src}:${U.encoding??"grayscale"}:${U.range?.join(",")??""}`;if(te&&Ae)try{return`tiles:${JSON.stringify(te)}`}catch{return`tiles:${te.cols??"auto"}:${te.tileResolution??"auto"}:${te.seamBlend??0}`}return null},[Oe,U,te,Ae]),[Re,tt]=se.useState(null),[Ke,ht]=se.useState("idle"),N=se.useRef({onSurfaceLoad:b,onSurfaceError:S});se.useEffect(()=>{N.current={onSurfaceLoad:b,onSurfaceError:S}}),se.useEffect(()=>{if(!ke)return;let L=!1;queueMicrotask(()=>{L||ht("loading")});const me=Oe?Sm(Oe).then(he=>({data:he.data,range:he.range,aspect:1})):U?Wl(U,128).then(he=>({data:he.data,range:he.range,aspect:1})):te&&Ae?hw(te).then(he=>({data:he.data,range:he.range,aspect:he.aspect})):null;if(me)return me.then(he=>{L||(tt({key:ke,data:he.data,range:he.range,aspect:he.aspect}),ht("idle"),N.current.onSurfaceLoad?.({min:he.range[0],max:he.range[1],width:he.data[0]?.length??0,height:he.data.length}))}).catch(he=>{L||(ht("error"),N.current.onSurfaceError?.(he instanceof Error?he:new Error(String(he))))}),()=>{L=!0}},[ke]);const ue=se.useMemo(()=>{if(n==="flat"){const L=_.reduce((he,Xe)=>Math.max(he,Xe.altitude??0),0),me=L>0?Math.max(100,Math.ceil(L*1.4/50)*50):500;return{normAt:()=>0,valueAt:()=>0,range:e??[0,me],isFlat:!0,aspect:1}}return ke&&Re&&Re.key===ke?Fs(Re.data,e??Re.range,Oe?25:1,Re.aspect):xh(n,e)},[n,e,ke,Re,Oe,_]),[Z,ie]=se.useMemo(()=>uw(ue.aspect),[ue.aspect]),we=Ta(n)?n:null,ye=we?Math.max(.5,we.radiusKm??12):null;se.useEffect(()=>{if(ke)return;const[L,me]=ue.range;N.current.onSurfaceLoad?.({min:L,max:me,width:128,height:128})},[ke,ue]);const ze=se.useMemo(()=>{if(!Oe)return null;const L=ym(Oe);return{radiusKm:L.radiusKm,toPlaneXZ:(me,he)=>{const[Xe,Mt]=Mm(me,he,L.zoom);return[(Xe-L.cx)/L.halfTiles,(Mt-L.cy)/L.halfTiles]},kmToPlaneRadius:me=>me/L.radiusKm}},[Oe]),_t=se.useMemo(()=>_.map(L=>{if(ze&&L.lat!==void 0&&L.lng!==void 0){const[me,he]=ze.toPlaneXZ(L.lat,L.lng);return{...L,px:me,pz:he}}return{...L,px:L.x??0,pz:L.z??0}}),[_,ze]),ct=se.useMemo(()=>d.slice(0,es).map(L=>{let me=L.x??0,he=L.z??0;return ze&&L.lat!==void 0&&L.lng!==void 0&&([me,he]=ze.toPlaneXZ(L.lat,L.lng)),{wx:me*Z,wz:he*ie,amplitude:L.amplitude??1.35,radiusWorld:(L.radius??.24)*Math.min(Z,ie),sharpness:L.sharpness??.78,harmonics:L.harmonics!==!1?1:0,gauge:L.gauge!==!1,label:L.label,tone:L.tone??"red"}}),[d,ze,Z,ie]),rt=se.useMemo(()=>g?p.slice(0,Bi).map((L,me)=>{const he=L.id??`zone-${me}`;if(Array.isArray(L.points)&&L.points.length>=3&&L.points){const At=L.points.map(gt=>Array.isArray(gt)?gt:ze&&gt.lat!==void 0&&gt.lng!==void 0?ze.toPlaneXZ(gt.lat,gt.lng):[gt.x??0,gt.z??0]);let qt=0,tn=0;for(const[gt,jt]of At)qt+=gt,tn+=jt;return qt/=At.length,tn/=At.length,{key:he,label:L.label,kind:"polygon",px:qt,pz:tn,rad:0,polyPts:At,cornerRadius:Math.max(0,L.cornerRadius??.02),sectors:L.sectors??12,contourAware:L.contourAware!==!1,opacity:L.opacity??.34,tone:L.tone,color:L.color,seed:me+1}}let Mt=L.x??0,mt=L.z??0,ot=L.radius??.34;return ze&&L.lat!==void 0&&L.lng!==void 0&&([Mt,mt]=ze.toPlaneXZ(L.lat,L.lng)),ze&&L.radiusKm!==void 0?ot=ze.kmToPlaneRadius(L.radiusKm):ye!==null&&L.radiusKm!==void 0&&(ot=L.radiusKm/ye),{key:he,label:L.label,kind:L.shape==="radial"?"radial":"circle",px:Mt,pz:mt,rad:ot,polyPts:null,cornerRadius:0,sectors:L.sectors??12,contourAware:L.contourAware!==!1,opacity:L.opacity??.34,tone:L.tone,color:L.color,seed:me+1}}):[],[p,g,ze,ye]),on=Math.max(48,Math.min(256,Math.round(i))),[an,Ai]=ue.range,bn=Math.max(1,Ai-an),Qn=se.useCallback(L=>L/bn*ri*u*1.15,[bn,u]),Xi=se.useMemo(()=>h===void 0||ue.isFlat?-1:Math.max(.002,Math.min(.95,(h-an)/bn)),[h,ue.isFlat,an,bn]),_r=se.useMemo(()=>l!==void 0&&l>0?Math.max(4,Math.min(64,bn/l)):Math.max(4,Math.min(64,r)),[l,bn,r]),{terrainPeakY:Yi,basePeakCeiling:Ci}=se.useMemo(()=>{let L=0;if(!ue.isFlat)for(let Mt=0;Mt<=28;Mt++){const mt=Mt/28*2-1;for(let ot=0;ot<=28;ot++){const At=ot/28*2-1,qt=ue.normAt(At,mt);qt>L&&(L=qt)}}const me=L*ri*u;let he=me;for(const Xe of ct){const mt=ue.normAt(Xe.wx/Ln,Xe.wz/Ln)*ri*u+Hr(Xe.wx,Xe.wz,[Xe],1)+(Xe.gauge?.14:0);mt>he&&(he=mt)}return{terrainPeakY:me,basePeakCeiling:he}},[ue,u,ct]),{resolvedLayerOffsets:xr,topLayerCeiling:cn}=se.useMemo(()=>{const L=Math.max(.9,.78+Yi*.42),me=Math.max(A,1.15+Yi*.36),he=[];let Xe=Ci,Mt=Ci;for(let mt=0;mt<be.length;mt++){const ot=be[mt],At=ot.scale??(ot.kind==="grid"?.9:1),qt=Math.abs(ot.tilt??0)*Ut,tn=Ln*At*Math.sin(qt),gt=(ot.relief??0)>0&&!ue.isFlat?Math.max(.35,Yi)*(ot.relief??0):0,ei=Xe+(mt===0?L:me)+tn,$i=ot.offsetY!==void 0?Math.max(ot.offsetY,ei):ei;he.push($i);const Pi=$i+Math.max(tn*.65,gt);Xe=Pi,Pi>Mt&&(Mt=Pi)}return{resolvedLayerOffsets:he,topLayerCeiling:Mt}},[be,Ci,Yi,A,ue.isFlat]),[so,oo]=se.useState(!1),Mr=se.useRef(null),ao=se.useRef(null),hs=se.useRef(null),E=se.useRef(new Map),F=se.useRef(new Map),Y=se.useRef(null),q=se.useRef(null),O=Math.max(Ns,Math.min(Ko,(j??Vr[ge].pitch)*Ut)),ee=se.useRef({yaw:X*Ut,pitch:O,dist:Vr[ge].dist,targetX:0,targetY:Vr[ge].targetY,targetZ:0,goalYaw:X*Ut,goalPitch:O,goalDist:Vr[ge].dist,goalTargetX:0,goalTargetY:Vr[ge].targetY,goalTargetZ:0,dragging:!1,dragMode:"orbit",moved:!1,downX:0,downY:0,lastX:0,lastY:0});se.useEffect(()=>{const L=Vr[ge],me=Mr.current,he=me?Math.max(.65,me.clientWidth/Math.max(1,me.clientHeight)):1.55,Xe=ce&&ge!=="top",Mt=j!==void 0?j:ce&&ge==="3d"?26:L.pitch,mt=Math.max(Ns,Math.min(Ko,Mt*Ut)),ot=zr(mt,he,Xe,cn,Z,ie);if(ee.current.goalPitch=mt,ee.current.goalTargetX=0,ee.current.goalTargetZ=0,ge==="top")ee.current.goalYaw=0,ee.current.goalTargetY=0,ee.current.goalDist=Math.max(xi,ot);else if(ce&&(ge==="stack"||ge==="3d")){ee.current.goalYaw=X*Ut,ee.current.goalTargetY=cn*(ge==="stack"?.48:.44);const At=ge==="stack"?Math.max(L.dist,9.2+cn*1.15):Math.max(9.8,8.2+cn*1.08);ee.current.goalDist=Math.max(xi,Math.min(ot,At))}else ce&&ge==="low"?(ee.current.goalYaw=X*Ut,ee.current.goalTargetY=cn*.36,ee.current.goalDist=Math.max(xi,Math.min(ot,8.6+cn*.96))):(ee.current.goalYaw=X*Ut,ee.current.goalTargetY=L.targetY,ee.current.goalDist=Math.max(xi,Math.min(ot,L.dist)))},[ge,ce,cn,X,j,Te,Z,ie]);const Se=C===!1&&(W||oe),Fe=se.useRef({activeSpikes:ct,wantActive:ct.length>0,phase:ct.length>0?"active":"idle",timer:ct.length>0?.5:0,blend:ct.length>0?1:0}),Ne=se.useMemo(()=>ct.map(L=>`${L.wx.toFixed(2)},${L.wz.toFixed(2)},${L.amplitude}`).join("|"),[ct]),$e=se.useRef(Ne);se.useEffect(()=>{const L=Fe.current,me=$e.current;$e.current=Ne,ct.length>0?(L.activeSpikes=ct,L.wantActive=!0,(me===""||me!==Ne)&&(L.phase="erupting",L.timer=0,L.blend=0)):(L.wantActive=!1,L.blend>.001?(L.phase="retracting",L.timer=0):L.phase="idle")},[ct,Ne]);const De=se.useRef({markerTone:a,skin:re,effectiveContourLevels:_r,normalizedWaterLevel:Xi,frame:R,autoRotate:V,markers:_t,showMarkers:m,showLabels:f,spikes:ct,zones:rt,layers:be,hasLayers:ce,topLayerCeiling:cn,activeView:ge,layerOffsets:xr,displayedMarkerId:pe,pinnedMarkerId:_e,elevMin:an,elevMax:Ai,elevSpan:bn,resolvedSurface:ue,halfW:Z,halfD:ie,relief:u,altToWorld:Qn,clampedRes:on,elevationRuler:Pe,hasTopRightChrome:Se});se.useEffect(()=>{De.current={markerTone:a,skin:re,effectiveContourLevels:_r,normalizedWaterLevel:Xi,frame:R,autoRotate:V,markers:_t,showMarkers:m,showLabels:f,spikes:ct,zones:rt,layers:be,hasLayers:ce,topLayerCeiling:cn,activeView:ge,layerOffsets:xr,displayedMarkerId:pe,pinnedMarkerId:_e,elevMin:an,elevMax:Ai,elevSpan:bn,resolvedSurface:ue,halfW:Z,halfD:ie,relief:u,altToWorld:Qn,clampedRes:on,elevationRuler:Pe,hasTopRightChrome:Se}});const Ue=se.useRef({w:1,h:1}),Ge=se.useRef({});se.useEffect(()=>{const L=ao.current,me=Mr.current;if(!L||!me)return;let he;try{he=new tw({canvas:L,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch{queueMicrotask(()=>oo(!0));return}const Xe=Math.min(window.devicePixelRatio||1,2);he.setPixelRatio(Xe);const Mt=Math.max(1,me.clientWidth),mt=Math.max(1,me.clientHeight);Ue.current={w:Mt,h:mt},he.setSize(Mt,mt,!1);const ot=new nw,At=new zn(gm,Mt/mt,.1,120),qt=new Uint16Array(si*si*4),tn=new Uint16Array(si*si*4),gt=new fh(qt,si,si,Dn,mr);gt.magFilter=Mn,gt.minFilter=Mn,gt.wrapS=Jn,gt.wrapT=Jn,gt.generateMipmaps=!1;const jt=new fh(tn,si,si,Dn,mr);jt.magFilter=Mn,jt.minFilter=Mn,jt.wrapS=Jn,jt.wrapT=Jn,jt.generateMipmaps=!1;const ei=Array.from({length:Bi},()=>new Tt(1,0,0,.34)),$i=Array.from({length:Bi},()=>1),Pi=Array.from({length:es},()=>new Tt),ps=Array.from({length:es},()=>new Tt(.78,1,0,0)),vn=De.current.skin.carto,ft={uBg:{value:Dt(new B,De.current.skin.bg)},uFloorTint:{value:Dt(new B,De.current.skin.floorTint)},uLineLow:{value:new qe(De.current.skin.lineLow)},uGridMajor:{value:new qe(De.current.skin.gridMajor)},uGridTick:{value:new qe(De.current.skin.gridTick)},uFrame:{value:new qe(De.current.skin.frame)},uBedDark:{value:Dt(new B,vn.bedDark)},uBedMid:{value:Dt(new B,vn.bedMid)},uBedBright:{value:Dt(new B,vn.bedBright)},uLineMicro:{value:Dt(new B,vn.lineMicro)},uLinePrimary:{value:Dt(new B,vn.linePrimary)},uLineIndex:{value:Dt(new B,vn.lineIndex)},uLineVein:{value:Dt(new B,vn.lineVein)},uGlow:{value:Dt(new B,vn.glow)},uRegTick:{value:Dt(new B,vn.regTick)},uGrainTint:{value:new B(...vn.grainTint)},uCartoParams:{value:new Tt(...vn.params)},uContourLevels:{value:De.current.effectiveContourLevels},uWaterLevel:{value:De.current.normalizedWaterLevel},uIsFlat:{value:De.current.resolvedSurface.isFlat?1:0},uShowFrame:{value:De.current.frame?1:0},uAlpha:{value:1},uPlaneHalf:{value:new dt(De.current.halfW,De.current.halfD)},uReliefScale:{value:ri*De.current.relief},uSpikeCount:{value:0},uSpikePos:{value:Pi},uSpikeParams:{value:ps},uSpikeBlend:{value:Fe.current.blend},uZoneCount:{value:0},uZoneSdfA:{value:gt},uZoneSdfB:{value:jt},uZoneStyle:{value:ei},uZoneContour:{value:$i}},ms=new ai({vertexShader:_w,fragmentShader:xw,uniforms:ft,side:Zn}),li=new yi;ot.add(li);let Ki=[],ui=null;const Iu=()=>{for(;li.children.length>0;)li.remove(li.children[0]);for(const je of Ki)je.dispose();Ki=[],ui=null},Uu=()=>{Iu();const{clampedRes:je,resolvedSurface:vt,halfW:Ct,halfD:fe,relief:$t,frame:It,skin:ln}=De.current,wn=Ct*2,_n=fe*2,Tn=vt.isFlat&&De.current.spikes.length===0,Xn=Tn?1:Math.max(24,Math.round(je*(Ct/Ln))),ti=Tn?1:Math.max(24,Math.round(je*(fe/Ln))),Qe=new cs(wn,_n,Xn,ti);Qe.rotateX(-Math.PI/2);const Ze=Qe.attributes.position,bt=new Float32Array(Ze.count);for(let Rt=0;Rt<Ze.count;Rt++){const un=Ze.getX(Rt),Bt=Ze.getZ(Rt);bt[Rt]=vt.normAt(un/Ct,Bt/fe)}if(Qe.setAttribute("aNormH",new Gn(bt,1)),li.add(new Vn(Qe,ms)),Ki.push(Qe),ft.uIsFlat.value=vt.isFlat?1:0,ft.uReliefScale.value=ri*$t,ft.uShowFrame.value=It?1:0,ft.uPlaneHalf.value.set(Ct,fe),It){const un=[[-Ct,-fe],[Ct,-fe],[Ct,fe],[-Ct,fe]],Bt=[];for(let An=0;An<4;An++){const[Un,dn]=un[An],[Xt,Nn]=un[(An+1)%4];Bt.push(Un,-.04,dn,Xt,-.04,Nn);const Fn=vt.normAt(Un/Ct,dn/fe)*ri*$t;Fn>.05&&Bt.push(Un,-.04,dn,Un,Fn,dn)}const fn=new sn;fn.setAttribute("position",new kt(Bt,3)),ui=new qr({color:new qe(ln.frame),transparent:!0,opacity:.52}),li.add(new Ps(fn,ui)),Ki.push(fn,ui)}},yr=new yi;ot.add(yr);let co=[];const Nu=()=>{for(;yr.children.length>0;)yr.remove(yr.children[0]);for(const je of co)je.dispose();co=[]},Fu=()=>{Nu();const{layers:je,layerOffsets:vt,resolvedSurface:Ct,halfW:fe,halfD:$t,skin:It}=De.current;if(je.length===0)return;let ln=0;je.forEach((Qe,Ze)=>{const bt=vt[Ze]??1.85+Ze*1.45;bt>ln&&(ln=bt);const Rt=Qe.kind==="heatmap"?0:Qe.kind==="grid"?1:2,un=Qe.surface?xh(Qe.surface):Ct,Bt=Qe.scale??(Qe.kind==="grid"?.9:1),fn=Qe.relief??0,An=Qe.kind==="grid"&&fn===0?2:84,Un=fe*2*Bt,dn=$t*2*Bt,Xt=new cs(Un,dn,An,An);Xt.rotateX(-Math.PI/2);const Nn=Xt.attributes.position,Fn=new Float32Array(Nn.count);for(let Et=0;Et<Nn.count;Et++){const _s=Nn.getX(Et),Lt=Nn.getZ(Et),xs=un.normAt(_s/(Un/2),Lt/(dn/2));Fn[Et]=xs,fn>0&&Nn.setY(Et,xs*fn)}Xt.setAttribute("aNormH",new Gn(Fn,1));let at=new qe(It.heatLow),Cn=new qe(It.heatMid),zt=new qe(It.heatHigh);if(Qe.color){const Et=new qe(Qe.color);at=Et.clone().multiplyScalar(.24),Cn=Et.clone(),zt=Et.clone().offsetHSL(0,0,.18)}else if(Qe.kind==="grid"){const Et=Qe.tone?It.tones[Qe.tone]:It.stackGrid;at=new qe(Et),Cn=new qe(Et),zt=new qe(Et).offsetHSL(0,0,.14)}else if(Qe.kind!=="heatmap"){const Et=Qe.tone?It.tones[Qe.tone]:It.lineMajor;at=new qe(Et).multiplyScalar(.45),Cn=new qe(Et),zt=new qe(Et).offsetHSL(0,0,.15)}else if(Qe.tone&&Qe.tone!=="amber"){const Et=new qe(It.tones[Qe.tone]);at=Et.clone().multiplyScalar(.18),Cn=Et.clone().multiplyScalar(.75),zt=Et.clone().offsetHSL(0,0,.22)}const ni=Qe.kind==="grid"?8:Qe.kind==="heatmap"?18:16,Qi=new ai({vertexShader:Mw,fragmentShader:yw,transparent:!0,depthWrite:!1,side:Zn,uniforms:{uLayerKind:{value:Rt},uColLow:{value:at},uColMid:{value:Cn},uColHigh:{value:zt},uDensity:{value:Qe.density??ni},uOpacity:{value:Qe.opacity??(Qe.kind==="heatmap"?.76:Qe.kind==="grid"?.68:.7)}}}),ii=new Vn(Xt,Qi);ii.position.y=bt,Qe.tilt&&(ii.rotation.x=Qe.tilt*Ut),ii.renderOrder=2+Ze,yr.add(ii),co.push(Xt,Qi)});const wn=[],_n=[[-fe,-$t],[fe,-$t],[fe,$t],[-fe,$t]];for(const[Qe,Ze]of _n)wn.push(Qe,0,Ze,Qe,ln,Ze);const Tn=new sn;Tn.setAttribute("position",new kt(wn,3));const Xn=new gh({color:new qe(It.frame),dashSize:.14,gapSize:.14,transparent:!0,opacity:.34}),ti=new Ps(Tn,Xn);ti.computeLineDistances(),yr.add(ti),co.push(Tn,Xn)},Zi=new yi;ot.add(Zi);const Sr=new yi;ot.add(Sr);let br=[];const lo=[],Na=new Map,Fa=new Map,Ou=()=>{for(;Zi.children.length>0;)Zi.remove(Zi.children[0]);for(;Sr.children.length>0;)Sr.remove(Sr.children[0]);for(const je of br)je.dispose();br=[],lo.length=0,Na.clear(),Fa.clear()},ku=()=>{Ou();const{markerTone:je,skin:vt,markers:Ct,showMarkers:fe,zones:$t,spikes:It,pinnedMarkerId:ln,altToWorld:wn,resolvedSurface:_n,halfW:Tn,halfD:Xn,relief:ti}=De.current;if(fe)for(const Ze of Ct){const bt=Ze.px*Tn,Rt=Ze.pz*Xn,un=_n.normAt(Ze.px,Ze.pz)*ri*ti,Bt=Math.max(.08,wn(Ze.altitude??0)),fn=un+Hr(bt,Rt,It,Fe.current.blend),An=fn+Bt,Un=vt.tones[je??Ze.tone??"amber"],dn=new qe(Un),Xt=Ze.id===ln;Na.set(Ze.id,{wx:bt,wz:Rt,terrainY:un,altOff:Bt});const{edges:Nn,core:Fn}=Sw(Ze.shape??(Xt?"octahedron":"pin")),at=new qr({color:dn,transparent:!0,opacity:.96}),Cn=new wu({color:dn,transparent:!0,opacity:Xt?.24:.16,depthWrite:!1}),zt=new yi;if(zt.position.set(bt,An,Rt),zt.add(new Vn(Fn,Cn)),zt.add(new Ps(Nn,at)),Zi.add(zt),lo.push({mesh:zt,terrainY:un,altOff:Bt,wx:bt,wz:Rt,angle:Math.atan2(bt,-Rt)}),br.push(Nn,Fn,at,Cn),An-fn>.1){const Et=new sn().setFromPoints([new B(bt,An-.1,Rt),new B(bt,fn+.03,Rt)]),_s=new gh({color:dn,dashSize:.12,gapSize:.09,transparent:!0,opacity:Xt?.9:.62}),Lt=new pm(Et,_s);Lt.computeLineDistances(),Zi.add(Lt),br.push(Et,_s)}const ni=bw(Xt?.34:.16,Xt),Qi=new qr({color:Xt?new qe(vt.tones.red):dn,transparent:!0,opacity:Xt?.92:.72}),ii=new Ps(ni,Qi);ii.position.set(bt,fn+.035,Rt),Zi.add(ii),br.push(ni,Qi)}const Qe=(Ze,bt)=>_n.normAt(Ze,bt)*ri*ti+Hr(Ze*Tn,bt*Xn,It,1);for(const Ze of $t)if(Ze.label){const bt=Qe(Ze.px,Ze.pz)+.18;Fa.set(Ze.key,new B(Ze.px*Tn,bt,Ze.pz*Xn))}for(const Ze of It){if(!Ze.gauge)continue;const bt=_n.normAt(Ze.wx/Tn,Ze.wz/Xn)*ri*ti,Rt=bt+Hr(Ze.wx,Ze.wz,[Ze],1),un=Ew(Ze.wx+.44,Ze.wz+.08,Math.max(.02,bt-.12),Rt+.02),Bt=new qr({color:new qe(vt.tones[Ze.tone??"red"]),transparent:!0,opacity:.95});Sr.add(new Ps(un,Bt)),br.push(un,Bt)}},Bu=()=>{const{zones:je}=De.current;Aw(je,qt,tn,si),gt.needsUpdate=!0,jt.needsUpdate=!0},zu=()=>{const{skin:je,effectiveContourLevels:vt,normalizedWaterLevel:Ct,frame:fe,zones:$t}=De.current;he.setClearColor(je.bg,1),Dt(ft.uBg.value,je.bg),Dt(ft.uFloorTint.value,je.floorTint),ft.uLineLow.value.set(je.lineLow),ft.uGridMajor.value.set(je.gridMajor),ft.uGridTick.value.set(je.gridTick),ft.uFrame.value.set(je.frame),Dt(ft.uBedDark.value,je.carto.bedDark),Dt(ft.uBedMid.value,je.carto.bedMid),Dt(ft.uBedBright.value,je.carto.bedBright),Dt(ft.uLineMicro.value,je.carto.lineMicro),Dt(ft.uLinePrimary.value,je.carto.linePrimary),Dt(ft.uLineIndex.value,je.carto.lineIndex),Dt(ft.uLineVein.value,je.carto.lineVein),Dt(ft.uGlow.value,je.carto.glow),Dt(ft.uRegTick.value,je.carto.regTick),ft.uGrainTint.value.set(...je.carto.grainTint),ft.uCartoParams.value.set(...je.carto.params),ft.uContourLevels.value=vt,ft.uWaterLevel.value=Ct,ft.uShowFrame.value=fe?1:0;const It=Math.min(Bi,$t.length);ft.uZoneCount.value=It;for(let ln=0;ln<It;ln++){const wn=$t[ln],_n=new qe(wn.color??je.tones[wn.tone??"red"]);ei[ln].set(_n.r,_n.g,_n.b,wn.opacity),$i[ln]=wn.contourAware?1:0}ui&&ui.color.set(je.frame)};Uu(),Fu(),Bu(),zu(),ku();let Wn=Mt,fi=mt,gs=!0,Ji=0,uo=null,Oa=0,fo=!0,Hu=!1,Vu="",Gu="",ho=!1,Wu="",ka=200,Ba=52;const Xu=new Map,Yu=new Map,qu=new ResizeObserver(je=>{const vt=je[0]?.borderBoxSize?.[0];vt?(ka=vt.inlineSize||200,Ba=vt.blockSize||52):Y.current&&(ka=Y.current.offsetWidth||200,Ba=Y.current.offsetHeight||52),fo=!0});Y.current&&qu.observe(Y.current);const ju=()=>{!gs||document.hidden||Ji||(uo=null,Ji=requestAnimationFrame(ef))},za=()=>{Ji&&(cancelAnimationFrame(Ji),Ji=0)},po=()=>{fo=!0,ju()};Ge.current={rebuildTerrain:Uu,rebuildLayers:Fu,syncZoneSdf:Bu,applyTheme:zu,rebuildOverlay:ku,markDirty:po};const $u=new ResizeObserver(()=>{const je=Math.max(1,me.clientWidth),vt=Math.max(1,me.clientHeight);je===Wn&&vt===fi||(Wn=je,fi=vt,Ue.current={w:Wn,h:fi},he.setSize(Wn,fi,!1),At.aspect=Wn/fi,At.updateProjectionMatrix(),po())});$u.observe(me);const Ku=new IntersectionObserver(je=>{const vt=je[0]?.isIntersecting??!0;vt!==gs&&(gs=vt,gs?po():za())},{threshold:.02});Ku.observe(me);const Zu=()=>{document.hidden?za():po()};document.addEventListener("visibilitychange",Zu);const Am=sw(L,()=>{he.render(ot,At)}),Cm=window.matchMedia("(prefers-reduced-motion: reduce)"),vs=new B,Ju=new B,Qu=je=>(vs.copy(je).project(At),{x:(vs.x*.5+.5)*Wn,y:(-vs.y*.5+.5)*fi,inFront:vs.z>=-1&&vs.z<=1}),ef=je=>{if(Ji=0,!gs||document.hidden)return;const vt=uo===null?0:Math.max(0,Math.min(.05,(je-uo)/1e3));uo=je;const Ct=Cm.matches;Ct||(Oa+=vt);const fe=ee.current,{autoRotate:$t,displayedMarkerId:It,showMarkers:ln,showLabels:wn,elevationRuler:_n,hasTopRightChrome:Tn,activeView:Xn,hasLayers:ti,topLayerCeiling:Qe,resolvedSurface:Ze,halfW:bt,halfD:Rt,relief:un}=De.current,Bt=!Ct&&!fe.dragging&&!!$t;if(Bt){const Lt=typeof $t=="number"?$t:4;fe.goalYaw+=Lt*Ut*vt}const fn=Wn/Math.max(1,fi),An=ti&&Xn!=="top";fe.goalPitch=Math.max(Ns,Math.min(Ko,fe.goalPitch));const Un=zr(fe.goalPitch,fn,An,Qe,bt,Rt);fe.goalDist=Math.max(xi,Math.min(Un,fe.goalDist));const[dn,Xt]=_h(fe.goalDist,Un,fn,bt,Rt);fe.goalTargetX=Math.max(-dn,Math.min(dn,fe.goalTargetX)),fe.goalTargetZ=Math.max(-Xt,Math.min(Xt,fe.goalTargetZ));const Nn=Math.abs(fe.goalYaw-fe.yaw)+Math.abs(fe.goalPitch-fe.pitch)+Math.abs(fe.goalDist-fe.dist)+Math.abs(fe.goalTargetX-fe.targetX)+Math.abs(fe.goalTargetY-fe.targetY)+Math.abs(fe.goalTargetZ-fe.targetZ),Fn=fe.dragging||Nn>2e-4;if(Fn){const Lt=1-Math.exp(-9*vt);fe.yaw+=(fe.goalYaw-fe.yaw)*Lt,fe.pitch+=(fe.goalPitch-fe.pitch)*Lt,fe.dist+=(fe.goalDist-fe.dist)*Lt,fe.targetX+=(fe.goalTargetX-fe.targetX)*Lt,fe.targetY+=(fe.goalTargetY-fe.targetY)*Lt,fe.targetZ+=(fe.goalTargetZ-fe.targetZ)*Lt}else fe.yaw=fe.goalYaw,fe.pitch=fe.goalPitch,fe.dist=fe.goalDist,fe.targetX=fe.goalTargetX,fe.targetY=fe.goalTargetY,fe.targetZ=fe.goalTargetZ;const at=Fe.current;let Cn=!1;if(at.phase==="erupting")Cn=!0,at.timer+=vt,at.blend=Ct?1:gw(at.timer),at.blend>=1&&(at.blend=1,at.phase="active");else if(at.phase==="active")at.timer+=vt,at.blend=1;else if(at.phase==="retracting"){Cn=!0,at.timer+=vt;const Lt=Math.min(1,at.timer/.12);at.blend=Ct?0:1-Lt*Lt,at.blend<=.001&&(at.blend=0,at.phase="idle",at.activeSpikes=[])}const zt=at.blend>.001?at.activeSpikes:[];let ni=!1;if(at.phase==="active"&&zt.length>0)if(Ct)ni=!0;else{const Lt=at.timer-.34;ni=Lt>=0&&Lt%.52<.24}const Qi=ni!==Hu;Hu=ni;const ii=!Ct&&lo.length>0;if(fo||Fn||Bt||Cn||Qi||ii){fo=!1;const Lt=Math.cos(fe.pitch),xs=fe.targetX+Math.sin(fe.yaw)*Lt*fe.dist,tf=fe.targetZ+Math.cos(fe.yaw)*Lt*fe.dist;let Ha=fe.targetY+Math.sin(fe.pitch)*fe.dist;if(!Ze.isFlat){const it=Math.max(-1,Math.min(1,xs/bt)),wt=Math.max(-1,Math.min(1,tf/Rt)),Pt=Ze.normAt(it,wt)*ri*un;Ha<Pt+.35&&(Ha=Pt+.35)}At.position.set(xs,Ha,tf),At.lookAt(fe.targetX,fe.targetY,fe.targetZ),ft.uSpikeCount.value=zt.length,ft.uSpikeBlend.value=at.blend;for(let it=0;it<zt.length;it++){const wt=zt[it];Pi[it].set(wt.wx,wt.wz,wt.amplitude,wt.radiusWorld),ps[it].set(wt.sharpness,wt.harmonics,0,0)}Sr.visible=ni;for(const it of lo){const wt=Hr(it.wx,it.wz,zt,at.blend);Ct?it.mesh.position.y=it.terrainY+wt+it.altOff:(it.mesh.rotation.y=Oa*.72+it.angle,it.mesh.position.y=it.terrainY+wt+it.altOff+Math.sin(Oa*2.1+it.angle)*.03)}if(he.render(ot,At),ow(L),hs.current){const it=(Math.round(fe.yaw/Ut)%360+360)%360,wt=Math.round(fe.pitch/Ut),Pt=`AZM ${String(it).padStart(3,"0")}° · ELV ${String(wt).padStart(2,"0")}°`;Pt!==Vu&&(Vu=Pt,hs.current.textContent=Pt)}F.current.forEach((it,wt)=>{const Pt=wn?Fa.get(wt):void 0;let Yn="0";if(Pt){const Kt=Qu(Pt);Kt.inFront&&Kt.x>16&&Kt.x<Wn-(_n?76:16)&&Kt.y>14&&Kt.y<fi-14&&(Yn=`translate3d(${Kt.x.toFixed(1)}px, ${Kt.y.toFixed(1)}px, 0) translate(-50%, -50%)`)}Yu.get(wt)!==Yn&&(Yu.set(wt,Yn),Yn==="0"?it.style.opacity="0":(it.style.opacity="1",it.style.transform=Yn))});let mo=null;ln&&E.current.forEach((it,wt)=>{const Pt=Na.get(wt);if(!Pt)return;const Yn=Hr(Pt.wx,Pt.wz,zt,at.blend);Ju.set(Pt.wx,Pt.terrainY+Yn+Pt.altOff,Pt.wz);const Kt=Qu(Ju),wr=Kt.inFront?`translate3d(${Kt.x.toFixed(1)}px, ${Kt.y.toFixed(1)}px, 0) translate(-50%, -50%)`:"0";Kt.inFront&&wt===It&&(mo={x:Kt.x,y:Kt.y}),Xu.get(wt)!==wr&&(Xu.set(wt,wr),wr==="0"?it.style.opacity="0":(it.style.opacity="1",it.style.transform=wr))});const Er=Y.current,go=q.current;if(Er&&go)if(mo){const it=mo.x,wt=mo.y,Pt=ka,Yn=Ba,Kt=_n?84:14,wr=it+48+Pt<=Wn-Kt,Rm=it-48-Pt>=14,Ms=!wr&&Rm?!0:it>Wn*.56,nf=Ms?-52:52,rf=!Ms&&Tn?50:14,Pm=wt<rf+72?36:-40,Lm=Math.max(14,Wn-Pt-Kt),Va=Math.max(14,Math.min(Lm,Ms?it+nf-Pt:it+nf)),sf=Math.max(rf,Math.min(fi-Yn-14,wt+Pm-Yn*.5)),Ga=Ms?Va+Pt:Va,of=sf+Yn*.5,Dm=Ms?Ga+16:Ga-16,Wa=`translate3d(${Va.toFixed(1)}px, ${sf.toFixed(1)}px, 0)`,Xa=`M ${it.toFixed(1)} ${wt.toFixed(1)} L ${Dm.toFixed(1)} ${of.toFixed(1)} L ${Ga.toFixed(1)} ${of.toFixed(1)}`;ho||(ho=!0,Er.style.opacity="1",Er.style.removeProperty("pointer-events"),go.style.opacity="1"),Wa!==Wu&&(Wu=Wa,Er.style.transform=Wa),Xa!==Gu&&(Gu=Xa,go.setAttribute("d",Xa))}else ho&&(ho=!1,Er.style.opacity="0",Er.style.pointerEvents="none",go.style.opacity="0")}(Fn||Bt||Cn||ii||!Ct&&at.phase==="active"&&zt.length>0)&&(Ji=requestAnimationFrame(ef))};return ju(),()=>{za(),Am(),document.removeEventListener("visibilitychange",Zu),qu.disconnect(),$u.disconnect(),Ku.disconnect(),Ge.current={},Ou(),Nu(),Iu(),gt.dispose(),jt.dispose(),ms.dispose(),he.dispose()}},[Te]);const xt=ct.length>0;se.useEffect(()=>{Ge.current.rebuildTerrain?.(),Ge.current.rebuildLayers?.(),Ge.current.applyTheme?.(),Ge.current.rebuildOverlay?.(),Ge.current.markDirty?.()},[on,ue,u,R,xt]),se.useEffect(()=>{Ge.current.rebuildLayers?.(),Ge.current.markDirty?.()},[be,xr,k]),se.useEffect(()=>{Ge.current.syncZoneSdf?.(),Ge.current.markDirty?.()},[rt]),se.useEffect(()=>{Ge.current.applyTheme?.(),Ge.current.rebuildOverlay?.(),Ge.current.markDirty?.()},[k,_r,Xi,_t,a,m,f,pe,_e,rt,ct]),se.useEffect(()=>{Ge.current.markDirty?.()},[ge,ce,cn,X,j,Z,ie,Ne]);const pt=se.useCallback(L=>{const{w:me,h:he}=Ue.current,Xe=me>1&&he>1?Math.max(.65,me/he):1.55,Mt=ee.current,{activeView:mt,hasLayers:ot,topLayerCeiling:At,halfW:qt,halfD:tn}=De.current,gt=zr(Mt.goalPitch,Xe,ot&&mt!=="top",At,qt,tn);Mt.goalDist=Math.max(xi,Math.min(gt,Mt.goalDist*L)),Ge.current.markDirty?.()},[]),Jt=L=>{if(!K||L.target.closest("button")||L.button!==0&&L.button!==2)return;const me=L.button===2||L.button===0&&L.shiftKey;ee.current.dragging=!0,ee.current.dragMode=me?"pan":"orbit",ee.current.moved=!1,ee.current.downX=L.clientX,ee.current.downY=L.clientY,ee.current.lastX=L.clientX,ee.current.lastY=L.clientY,L.currentTarget.setPointerCapture(L.pointerId)},ut=L=>{if(!K||!ee.current.dragging)return;const me=L.clientX-ee.current.lastX,he=L.clientY-ee.current.lastY;Math.hypot(L.clientX-ee.current.downX,L.clientY-ee.current.downY)>4&&(ee.current.moved=!0),ee.current.lastX=L.clientX,ee.current.lastY=L.clientY;const Xe=ee.current,Mt=Math.max(1,Ue.current.w),mt=Math.max(1,Ue.current.h),ot=Mt/mt,{activeView:At,hasLayers:qt,topLayerCeiling:tn,halfW:gt,halfD:jt}=De.current,ei=qt&&At!=="top",$i=zr(Xe.goalPitch,ot,ei,tn,gt,jt);if(Xe.dragMode==="pan"){const ps=Xe.goalDist*2*wa/mt,vn=-me*ps,ft=he*ps/Math.max(.45,Math.sin(Xe.pitch)),ms=Math.cos(Xe.yaw),li=Math.sin(Xe.yaw),[Ki,ui]=_h(Xe.goalDist,$i,ot,gt,jt);Xe.goalTargetX=Math.max(-Ki,Math.min(Ki,Xe.goalTargetX+vn*ms-ft*li)),Xe.goalTargetZ=Math.max(-ui,Math.min(ui,Xe.goalTargetZ-vn*li-ft*ms)),Ge.current.markDirty?.();return}Xe.goalYaw-=me*.0075,Xe.goalPitch=Math.max(Ns,Math.min(Ko,Xe.goalPitch+he*.0065));const Pi=zr(Xe.goalPitch,ot,ei,tn,gt,jt);Xe.goalDist=Math.max(xi,Math.min(Pi,Xe.goalDist)),Ge.current.markDirty?.()},Be=L=>{if(!ee.current.dragging)return;const me=!ee.current.moved;ee.current.dragging=!1,L.currentTarget.hasPointerCapture(L.pointerId)&&L.currentTarget.releasePointerCapture(L.pointerId),me&&L.button===0&&_e&&Ee(null)};se.useEffect(()=>{const L=Mr.current;if(!L||!K)return;const me=he=>{if(!(!s&&!he.ctrlKey&&!he.metaKey&&Math.abs(he.deltaY)<4)&&(s||he.ctrlKey||he.metaKey)){he.preventDefault();const Xe=(he.deltaMode===1?he.deltaY*16:he.deltaY)*(he.ctrlKey||he.metaKey?1:.3),Mt=Math.max(.65,Ue.current.w/Math.max(1,Ue.current.h)),mt=ee.current,{activeView:ot,hasLayers:At,topLayerCeiling:qt,halfW:tn,halfD:gt}=De.current,jt=zr(mt.goalPitch,Mt,At&&ot!=="top",qt,tn,gt),ei=Math.max(.45,mt.goalDist/6);mt.goalDist=Math.max(xi,Math.min(jt,mt.goalDist+Xe*.009*ei)),Ge.current.markDirty?.()}};return L.addEventListener("wheel",me,{passive:!1}),()=>L.removeEventListener("wheel",me)},[K,Te,s]);const nt=_t.find(L=>L.id===pe)??null,st=!!(nt&&nt.id===_e),gn=se.useMemo(()=>f?be.filter(L=>!!L.label):[],[f,be]),Ri=se.useMemo(()=>Array.from({length:5},(me,he)=>{const Xe=Math.round(Ai-he/4*bn);return`${Xe>0?"+":""}${Xe.toLocaleString("en-US")}${t}`}),[Ai,bn,t]),Qt=ce?[{id:"3d",label:"ABOVE"},{id:"low",label:"LOW"},{id:"stack",label:"STACK"}]:[{id:"3d",label:"ABOVE"},{id:"low",label:"LOW"}],qi={height:typeof Le=="number"?`${Le}px`:Le},St=se.useMemo(()=>{if(!nt)return null;const L=Math.round(ue.valueAt(nt.px,nt.pz)),me=Math.round(nt.altitude??0);if(Oe&&nt.lat!==void 0&&nt.lng!==void 0){const Xe=(L+me).toLocaleString("en-US");return`${Mh(nt.lat,nt.lng)} · ${Xe}${t}`}const he=`${nt.px>=0?"+":""}${nt.px.toFixed(2)}, ${nt.pz>=0?"+":""}${nt.pz.toFixed(2)}`;return ue.isFlat?`GRID ${he} · ALT ${me>=0?"+":""}${me}${t}`:`GRID ${he} · VAL ${L.toLocaleString("en-US")}${t}`},[nt,ue,Oe,t]),En=se.useCallback(()=>{I(L=>!L)},[]),ji=L=>c?wh.createPortal(L,c):L,en=ae.jsxs("div",{className:["eu-tm",Te?"eu-tm--fs":void 0,We].filter(Boolean).join(" "),"data-interactive":K?"":void 0,role:"region","aria-label":ve,children:[C!==!1&&ae.jsxs("div",{className:"eu-tm-head",children:[ae.jsxs("div",{className:"eu-tm-title-wrap",children:[C.jp?ae.jsx("span",{className:"eu-tm-jp",children:C.jp}):null,ae.jsxs("div",{className:"eu-tm-title-stack",children:[C.title?ae.jsx("span",{className:"eu-tm-title",children:C.title}):null,C.subtitle?ae.jsx("span",{className:"eu-tm-sub",children:C.subtitle}):null]})]}),ae.jsxs("div",{className:"eu-tm-head-right",children:[W&&ae.jsx("div",{className:"eu-tm-views",role:"group","aria-label":"Camera angle",children:Qt.map(L=>ae.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-pressed":ge===L.id,onClick:()=>Ce(L.id),children:L.label},L.id))}),W&&K&&ae.jsxs("div",{className:"eu-tm-views",role:"group","aria-label":"Zoom",children:[ae.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom out",title:s?"Zoom out (scroll)":"Zoom out (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>pt(1.22),children:"−"}),ae.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom in",title:s?"Zoom in (scroll)":"Zoom in (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>pt(.82),children:"+"})]}),C.badge?ae.jsx("span",{className:"eu-tm-badge","data-tone":C.badgeTone??"red","data-bloom":"box text",children:C.badge}):null,oe&&(Te?ae.jsx(fd,{className:"eu-tm-fs-btn","aria-label":"Exit fullscreen",title:"Exit fullscreen (Esc)",onClick:()=>void 0,children:ae.jsx(Sh,{})}):ae.jsx("button",{type:"button",className:"eu-tm-fs-btn","aria-label":"Open fullscreen",title:"Open fullscreen",onClick:En,children:ae.jsx(yh,{})}))]})]}),ae.jsxs("div",{ref:Mr,className:"eu-tm-stage",style:Te?void 0:qi,onPointerDown:Jt,onPointerMove:ut,onPointerUp:Be,onPointerCancel:Be,onContextMenu:L=>{K&&L.preventDefault()},children:[so?ae.jsx("div",{className:"eu-tm-fallback",children:"WEBGL UNAVAILABLE"}):ae.jsx("canvas",{ref:ao,className:"eu-tm-canvas","data-bloom":"","aria-hidden":"true"}),C===!1&&(W||oe)&&ji(ae.jsxs("div",{className:"eu-tm-floating-views",role:"group","aria-label":"Viewport controls",children:[W&&Qt.map(L=>ae.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-pressed":ge===L.id,onClick:()=>Ce(L.id),children:L.label},L.id)),W&&K&&ae.jsxs(ae.Fragment,{children:[ae.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom out",title:s?"Zoom out (scroll)":"Zoom out (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>pt(1.22),children:"−"}),ae.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom in",title:s?"Zoom in (scroll)":"Zoom in (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>pt(.82),children:"+"})]}),oe&&(Te?ae.jsx(fd,{className:"eu-tm-fs-btn","aria-label":"Exit fullscreen",title:"Exit fullscreen (Esc)",onClick:()=>void 0,children:ae.jsx(Sh,{})}):ae.jsx("button",{type:"button",className:"eu-tm-fs-btn","aria-label":"Open fullscreen",title:"Open fullscreen",onClick:En,children:ae.jsx(yh,{})}))]})),ae.jsxs("div",{className:"eu-tm-hud","data-has-top-right":Se?"":void 0,children:[ae.jsx("svg",{className:"eu-tm-leader-svg","aria-hidden":"true",children:ae.jsx("path",{ref:q,className:"eu-tm-leader-path","data-tone":nt?.tone??"red",style:{opacity:0}})}),f&&rt.map(L=>L.label?ae.jsx("span",{ref:me=>{me?F.current.set(L.key,me):F.current.delete(L.key)},className:"eu-tm-route-tag","data-tone":L.tone??"red",style:{opacity:0,...L.color?{color:L.color}:void 0},children:L.label},L.key):null),gn.length>0&&ae.jsx("div",{className:"eu-tm-layer-legend","aria-label":"Active layers",children:[...gn].reverse().map(L=>ae.jsxs("div",{className:"eu-tm-layer-item","data-tone":L.tone??(L.kind==="heatmap"?"amber":"mint"),children:[ae.jsx("span",{className:"eu-tm-layer-swatch",style:L.color?{background:L.color}:void 0,"aria-hidden":"true"}),ae.jsx("span",{children:L.label})]},L.id))}),m&&_t.map(L=>{const me=L.id===_e,he=L.id===pe;return ae.jsx("button",{ref:Xe=>{Xe?E.current.set(L.id,Xe):E.current.delete(L.id)},type:"button",className:"eu-tm-hotspot","data-locked":me?"":void 0,"data-hover":he&&!me?"":void 0,"data-tone":a??L.tone??"amber","aria-pressed":me,"aria-label":`${L.label}, coordinates ${L.px.toFixed(2)}, ${L.pz.toFixed(2)}`,onPointerEnter:()=>{v==="hover"&&ne(L.id)},onPointerLeave:()=>{v==="hover"&&$(L.id)},onFocus:()=>{v==="hover"&&ne(L.id)},onBlur:()=>{v==="hover"&&$(L.id)},onClick:Xe=>{Xe.stopPropagation(),v!==!1&&Ee(me?null:L.id)},children:he&&ae.jsx("span",{className:"eu-tm-brackets","aria-hidden":"true"})},L.id)}),ae.jsx("div",{ref:Y,className:"eu-tm-callout","data-tone":nt?.tone??"red","data-pinned":st?"":void 0,"data-link":st&&nt?.href?"":void 0,"data-hoverable":v==="hover"&&o>0&&nt?"":void 0,onPointerEnter:()=>{v==="hover"&&o>0&&w&&J()},onPointerLeave:()=>{v==="hover"&&o>0&&w&&$(w)},role:"status","aria-live":"polite",style:{opacity:0},children:nt?(()=>{const L=st?nt.href:void 0,me=ae.jsxs(ae.Fragment,{children:[ae.jsxs("div",{className:"eu-tm-callout-head",children:[ae.jsxs("span",{className:"eu-tm-callout-title",children:[nt.icon?ae.jsx("svg",{className:"eu-tm-callout-icon",viewBox:"0 0 256 256","aria-hidden":"true",children:ae.jsx("path",{d:nt.icon,fill:"currentColor"})}):null,ae.jsx("span",{className:"eu-tm-callout-name",children:nt.label})]}),st?ae.jsx("span",{className:"eu-tm-callout-tag",children:L?ae.jsx("svg",{className:"eu-tm-callout-arrow",viewBox:"0 0 256 256","aria-hidden":"true",children:ae.jsx("path",{d:cw,fill:"currentColor"})}):"PINNED"}):null]}),ae.jsx("div",{className:"eu-tm-callout-meta",children:St}),nt.detail?ae.jsx("div",{className:"eu-tm-callout-detail",children:nt.detail}):null]});return L?ae.jsx("a",{className:"eu-tm-callout-link",href:L,onPointerDown:he=>he.stopPropagation(),children:me}):me})():null}),Pe&&ae.jsx("div",{className:"eu-tm-ruler","aria-hidden":"true",children:Ri.map((L,me)=>ae.jsxs("div",{className:"eu-tm-ruler-tick",children:[ae.jsx("span",{className:"eu-tm-ruler-bar"}),ae.jsx("span",{className:"eu-tm-ruler-val",children:L})]},`${L}-${me}`))}),He&&He.length>0&&ae.jsx("div",{className:"eu-tm-readouts",children:He.map(L=>ae.jsxs("div",{className:"eu-tm-readout-row","data-tone":L.tone,children:[ae.jsx("span",{className:"eu-tm-readout-k",children:L.label}),ae.jsx("span",{className:"eu-tm-readout-v",children:L.value}),L.progress!==void 0&&ae.jsx("span",{className:"eu-tm-readout-bar","aria-hidden":"true",children:ae.jsx("i",{style:{width:`${Math.max(0,Math.min(100,L.progress*100))}%`}})})]},L.label))}),Q&&ae.jsxs("div",{className:"eu-tm-telemetry",children:[ae.jsx("span",{ref:hs,children:"AZM 022° · ELV 38°"}),Oe?ae.jsxs("span",{children:[" · ",Mh(Oe.lat,Oe.lng)]}):null,Ke==="loading"?ae.jsx("span",{children:" · LOADING…"}):null,Ke==="error"?ae.jsx("span",{children:" · ELEVATION UNAVAILABLE"}):null,Ke==="idle"&&ce?ae.jsxs("span",{children:[" · ",be.length+1," LAYERS"]}):null]}),!Q&&Ke!=="idle"&&ae.jsx("div",{className:"eu-tm-telemetry",children:Ke==="loading"?"LOADING ELEVATION…":"ELEVATION UNAVAILABLE"})]})]}),de?ae.jsx("div",{className:"eu-tm-foot",children:de}):null,Te&&le?ae.jsx("div",{className:"eu-tm-fs-footer",children:le}):null]});return oe?ae.jsxs(ae.Fragment,{children:[Te?ae.jsx("div",{className:"eu-tm-placeholder",style:{height:typeof Le=="number"?`${Le+(C!==!1?56:0)}px`:Le},"aria-hidden":"true"}):en,ae.jsxs(Y_,{open:Te,onOpenChange:I,children:[ae.jsx(q_,{className:"eu-dialog-backdrop"}),ae.jsxs(j_,{className:"eu-tm-fs-dialog","data-bloom-cover":"",children:[ae.jsx($_,{className:"sr-only",children:C!==!1&&typeof C.title=="string"?C.title:ve}),Te?en:null]})]})]}):en}const Rw=[{kind:"caldera",x:.02,z:.04,height:1120,radius:.44,rim:.3},{kind:"ridge",x:-.1,z:-.68,height:1240,radius:.42,angle:14,aspect:3},{kind:"peak",x:.62,z:-.22,height:1360,radius:.36},{kind:"basin",x:-.54,z:.44,height:680,radius:.36},{kind:"ridge",x:.48,z:.58,height:980,radius:.34,angle:-26,aspect:2.5}],bh={himalayas:{type:"geo",lat:27.9881,lng:86.925,radiusKm:14},tokyo3:{type:"custom",seed:3,radiusKm:10,range:[0,1850],roughness:.56,octaves:5,features:Rw},hakone:{type:"geo",lat:35.2324,lng:139.0246,radiusKm:9},fuji:{type:"geo",lat:35.3606,lng:138.7274,radiusKm:12}},kc={agora:{x:-.42,z:-.38,tone:"blue"},pantheon:{x:-.7,z:.18,tone:"orange"},kykeon:{x:.12,z:-.05,tone:"mint"},browser:{x:.55,z:-.5,tone:"violet"},solo5:{x:.48,z:.48,tone:"yellow"},soma:{x:-.12,z:.62,tone:"magenta"}},Pw=Um.map(n=>({id:n.id,label:n.name,detail:n.tagline.toUpperCase(),x:kc[n.id].x,z:kc[n.id].z,tone:kc[n.id].tone,icon:Nm[n.id],href:n.page})),Lw=window.matchMedia("(prefers-reduced-motion: reduce)").matches;function Dw({blue:n=!1}){const[e]=se.useState(()=>{Fm();const t=Object.keys(bh);return t[Math.floor(Math.random()*t.length)]});return ae.jsx(Cw,{surface:bh[e],contourLevels:5,markers:Pw,controls:!0,fullscreen:!1,autoRotate:Lw||n?!1:3,markerTone:n?"blue":void 0,onSurfaceLoad:Im,height:"auto",wheelZoom:!0,tooltipLinger:1e3,controlsPortal:document.getElementById("map-views"),ariaLabel:"Rococompute projects as markers on a topographic map"},e)}const Nw=Object.freeze(Object.defineProperty({__proto__:null,default:Dw},Symbol.toStringTag,{value:"Module"}));export{Nw as T,Mg as a,$m as b,Uw as i,Ht as o,mf as s,kv as t,Ql as w};

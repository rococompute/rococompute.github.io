const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["eva-sheet-presentation-CfxjudWR.js","eva-maps.js"])))=>i.map(i=>d[i]);
import{_ as Rh,r as ie,j as oe,a as Ph,t as km,P as Bm,I as zm,b as Hm}from"./eva-maps.js";function Zl(n){return{"data-open":n?"":void 0,"data-closed":n?void 0:""}}var Wc=!1;function Vm(n){n()}var to=new WeakMap,Xi,ta=!1;function Gm(n){n()}function Wm(n){const e=Xi,t={starts:[]};Xi=t;let i;try{i=n()}finally{Xi=e}return to.set(i,t),e?e.starts.push(()=>(Xc(i),()=>Ql(i))):!ta&&typeof document<"u"&&Xc(i),i}function Xm(n){const e=ta;ta=!0;try{return n()}finally{ta=e}}function Jl(n){Xi&&Xi.starts.push(n)}function Ym(n,e){const t=Xi,i={starts:[]};Xi=i;try{e()}finally{Xi=t}const r=to.get(n);if(r){r.starts.push(...i.starts);for(const s of r.stops?i.starts:[]){const o=s();o&&r.stops.push(o)}}}function Xc(n){const e=to.get(n);if(!e||e.stops)return;const t=e.stops=[];for(const i of e.starts){const r=i();r&&t.push(r)}}function Ql(n){const e=to.get(n),t=e?.stops;t&&(e.stops=void 0,t.forEach(i=>i()))}function qm(n){Ql(n),to.delete(n)}var jm=Symbol.for("ui-sdk.controller.attach"),$m=Symbol.for("ui-sdk.controller.detach");function df(n,e){n?.[jm]?.(e)}function hf(n,e){n?.[$m]?.(e)}function Km(n,e){let t=n.options().controller,i=!1;Jl(()=>(i=!0,df(t,e),()=>{i=!1,hf(t,e)})),n.onOptions(({controller:r})=>{r!==t&&(hf(t,e),t=r,i&&df(r,e))})}var _a=new WeakMap;function Zm(n,e){let t=_a.get(n);t||_a.set(n,t=[]),t.push(e)}function Lh(n,e,t){Zm(n.store,{from:"options",keys:e,derive:t})}function Jm(n,e,t,i){const r=_a.get(n);if(!r)return t;let s=t??{},o=!t,a=!!t;for(let c=0;c<r.length;c++){const l=r[c];if(!t&&l.from==="state")continue;const u=a?{...i,...s}:i,h=l.from==="state"?n.view(u,()=>l.derive(u)):l.derive(s,i,e);if(!(!h&&l.from==="options")){o||(s={...s},o=!0);for(let d=0;d<l.keys.length;d++){const p=l.keys[d];h&&p in h?(s[p]=h[p],a=!0):l.from==="state"&&(s[p]=u[p],a=!0)}}}return a?s:void 0}var Qm=n=>_a.has(n);function Xt(n,e,t,i){return n.addEventListener(e,t,i),()=>n.removeEventListener(e,t,i)}function eu(n){const e="nativeEvent"in n?n.nativeEvent:n;return e.isComposing===!0||e.keyCode===229}var rn=typeof window<"u"&&typeof document<"u";function eg(){return rn&&(/iP(hone|ad|od)/.test(navigator.platform)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}function Bw(n){return!!n&&rn&&getComputedStyle(n).direction==="rtl"}function Yc(){return rn&&typeof HTMLElement.prototype.showPopover=="function"}function tg(n){return n||(rn&&!Yc()?document.body:null)}function zt(n=document){let e=n.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function tu(n){const e=[n];let t=n;for(;t;){const i=t.assignedSlot??t.parentNode??t.host;i&&i!==t.parentNode&&e.push(i),t=i}return e}function zn(n,e){return tu(e).some(t=>n.contains(t))}var ng,ig;function pr(){return ig??=rn&&/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent)}function rg(){return ng==="apple"}var pf={alt:"Alt",option:"Alt",opt:"Alt",shift:"Shift",ctrl:"Control",control:"Control",cmd:"Meta",command:"Meta",meta:"Meta",backspace:"Backspace",delete:"Delete",del:"Delete",enter:"Enter",return:"Enter",escape:"Escape",esc:"Escape",tab:"Tab",space:"Space",up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",arrowup:"ArrowUp",arrowdown:"ArrowDown",arrowleft:"ArrowLeft",arrowright:"ArrowRight",home:"Home",end:"End",pageup:"PageUp",pagedown:"PageDown"};function Ra(n,e){return n.split("+").map(t=>{const i=t.toLowerCase();return i==="mod"?e?"Meta":"Control":pf[i]?pf[i]:t.length>1?t[0].toUpperCase()+t.slice(1):t.toUpperCase()}).join("+")}function Dh(n,e=pr()){return nu(n).map(t=>Ra(t,e)).join(" ")}var sg={Meta:"⌘",Control:"⌃",Alt:"⌥",Shift:"⇧",Backspace:"⌫",Delete:"⌦",Enter:"↩",Escape:"⎋",Tab:"⇥",Space:"␣",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",PageUp:"⇞",PageDown:"⇟",Home:"↖",End:"↘"},mf=["Control","Alt","Shift","Meta"],gf=n=>{const e=mf.indexOf(n);return e===-1?mf.length:e},og={Control:"Ctrl",Delete:"Del",Escape:"Esc",ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right"};function Ih(n,e=pr()){const t=Ra(nu(n)[0]??"",e);if(!t)return"";const i=t.split("+");return`⁦${e?i.sort((s,o)=>gf(s)-gf(o)).map(s=>sg[s]??s).join(""):i.map(s=>og[s]??s).join("+")}⁩`}function ag(n,e){const t=n.key.length===1?n.key.toLowerCase():n.key;return e==="Space"?t===" ":/^[A-Z0-9]$/.test(e)?t===e.toLowerCase()?!0:/^[a-z0-9]$/.test(t)?!1:n.code===(/\d/.test(e)?`Digit${e}`:`Key${e}`):t.toLowerCase()===e.toLowerCase()}var cg=[new Map,new Map],vf=new Map;function nu(n){return n.split(/\s+/).filter(Boolean)}function lg(n,e,t){const i=cg[+t];let r=i.get(e);r||i.set(e,r=Ra(e,t).split("+"));const s=r.at(-1),o=r.includes("Shift"),a=!o&&s.length===1&&!/\d/.test(s)&&s.toLowerCase()===s.toUpperCase();return ag(n,s)&&n.metaKey===r.includes("Meta")&&n.ctrlKey===r.includes("Control")&&n.altKey===r.includes("Alt")&&(a||n.shiftKey===o)}function ug(n,e,t=pr()){if(typeof n.key!="string")return;let i=vf.get(e);return i||vf.set(e,i=nu(e)),i.find(r=>lg(n,r,t))}function fg(n){return/(^|\+)(Meta|Control|Alt)(\+|$)/.test(Ra(n,!0))}function dg(n,e){const{x:t,y:i}=n,{borders:r}=e,s=t>=r.left&&t<e.width-r.right&&i>=r.top&&i<e.height-r.bottom,o=t>=e.clientLeft&&t<e.clientLeft+e.clientWidth&&i>=e.clientTop&&i<e.clientTop+e.clientHeight;return s&&!o}function hg(n,e){if(!(e instanceof Element))return!1;const t=e.ownerDocument;if(e===t.documentElement)return n.clientX>=e.clientWidth||n.clientY>=e.clientHeight;if(e.clientWidth===0&&e.clientHeight===0)return!1;const i=e.getBoundingClientRect(),r=getComputedStyle(e);return dg({x:n.clientX-i.left,y:n.clientY-i.top},{width:i.width,height:i.height,clientLeft:e.clientLeft,clientTop:e.clientTop,clientWidth:e.clientWidth,clientHeight:e.clientHeight,borders:{top:parseFloat(r.borderTopWidth)||0,right:parseFloat(r.borderRightWidth)||0,bottom:parseFloat(r.borderBottomWidth)||0,left:parseFloat(r.borderLeftWidth)||0}})}var Yt=globalThis[Symbol.for("ui-sdk.layers@2")]??={stack:[],listening:new Map};function Uh(){return Yt.persistent??=new Set}function Nh(n){for(const e of Uh())if(zn(e,n))return!0;return!1}function pg(){return[...Uh()].filter(n=>n.isConnected)}function mg(){return Yt.pushed??0}function _f(n){return ps().some(e=>(e.order??0)>n)}function ps(){return Yt.stack.filter(n=>n.active())}function Vs(){return ps()}function gg(){return Yt.escapeAt??-1/0}function na(n,e,t){return Fh(n,tu(e),t)}function Fh(n,e,t){return e.some(i=>n.contains(i,t))?!0:ps().some(i=>i.parent===n&&(e.some(r=>i.covers?.(r))||Fh(i,e,t)))}function vg(n,e){let t=!1,i,r;function s(d,p,g){const _=[];let m=!1;if(Nh(p))return{dismissed:_,consume:m};for(const f of[...Yt.stack].reverse())if(f.active()){if(na(f,p,d)||(f.modal!==!1&&(m=!0),_.push(f),f.shield))break}else if(f.exiting?.()){if(na(f,p,d))break;if(f.modal===!1)continue;f.overBackdrop?.(g.x,g.y)&&(m=!0);break}return{dismissed:_,consume:m}}function o(d,p,g){const{dismissed:_,consume:m}=s(d,p,g);for(const f of _)f.onOutsidePress?.(d);return m}const a=Xt(e,"pointerdown",d=>{t=!1;const p=d.composedPath()[0];if(d.pointerType==="touch"){i={x:d.clientX,y:d.clientY,target:p};return}if(i=void 0,r=void 0,hg(d,p))return;const g={x:d.clientX,y:d.clientY},{dismissed:_,consume:m}=s(d,p,g);if(_[0]?.outsidePress==="click"){if(d.button!==0)return;r={layer:_[0],target:p,point:g},m&&(d.preventDefault(),t=!0);return}m&&(d.preventDefault(),t=!0);for(const f of _)f.onOutsidePress?.(d)},{capture:!0}),c=Xt(e,"pointerup",d=>{const p=r;r=void 0,!(!p||!p.layer.active())&&(na(p.layer,d.composedPath()[0],d)||o(d,p.target,p.point))},{capture:!0}),l=Xt(e,"click",d=>{if(t&&d.detail){t=!1,d.preventDefault(),d.stopPropagation();return}if(t=!1,!i)return;const p=i;i=void 0,!(Math.hypot(d.clientX-p.x,d.clientY-p.y)>10)&&o(d,p.target,{x:p.x,y:p.y})&&(d.preventDefault(),d.stopPropagation())},{capture:!0}),u=Xt(n,"keydown",d=>Oh(n,d)),h=Xt(e,"blur",d=>{for(const p of ps().reverse())p.onBlur?.(d)});return()=>{if(a(),c(),u(),h(),!t)return l();const d=()=>(l(),p(),g()),p=Xt(e,"pointerdown",d,{capture:!0}),g=Xt(e,"click",d,{capture:!0})}}function xo(n,e){return na(n,e)}function Fs(n){const e=tu(n);return ps().reverse().find(t=>e.some(i=>t.contains(i)))}function _g(n){Yt.closed=n,setTimeout(()=>{Yt.closed===n&&(Yt.closed=void 0)})}function xf(){return Yt.closed}function xg(n){const e=n.defaultView;if(!e)return()=>{};let t=Yt.listening.get(n);t||Yt.listening.set(n,t={layers:0,stop:vg(n,e)});const i=t;return i.layers++,()=>{--i.layers>0||(Yt.listening.delete(n),i.stop())}}function iu(n){return n.el?.ownerDocument??document}function Oh(n,e,t){if(e.key!=="Escape"||e.defaultPrevented||eu(e))return;const i=ps().filter(r=>iu(r)===n).at(-1);!i?.onEscape||i.takesEscape?.()===!1||t&&i!==t||(Yt.escapeAt=performance.now(),i.onEscape(e))}function Mg(n,e){Oh(iu(n),e,n)}function yg(n){Yt.pushed=(Yt.pushed??0)+1,n.order=Yt.pushed,Yt.stack.push(n);const e=xg(iu(n));let t=!1;return()=>{if(t)return;t=!0;const i=Yt.stack.indexOf(n);i!==-1&&Yt.stack.splice(i,1),e()}}function Mf(n,e,t){const i=n.style.getPropertyValue(e),r=n.style.getPropertyPriority(e);n.style.setProperty(e,t);const s=n.style.getPropertyValue(e);return()=>{n.style.getPropertyValue(e)===s&&(i?n.style.setProperty(e,i,r):n.style.removeProperty(e))}}var yf=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,Za=new WeakMap;function kh(n){if(Za.has(n))return Za.get(n);let e;for(let i=n;i&&!e;i=i.defaultView?.frameElement?.ownerDocument)e=i.head?.querySelector('meta[property="csp-nonce"]');const t=e?e.nonce||e.getAttribute("nonce")||"":null;return Za.set(n,t),t}function ru(n,e,t){if(!n.head)return;const i=n.defaultView;kh(n)===""&&i&&"adoptedStyleSheets"in n?bg(n,i,e,t):Sg(n,e,t)}var Ja=new WeakMap;function Sg(n,e,t){const i=n.getElementById(e);if(i){if(Ja.get(i)===t)return;i.textContent!==t&&(i.textContent=t),Ja.set(i,t);return}const r=n.createElement("style");r.id=e;const s=kh(n);s&&(r.nonce=s),r.textContent=t,Ja.set(r,t);const o=n.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');o.length?o[o.length-1].after(r):n.head.prepend(r)}function bg(n,e,t,i){let r=yf().get(n);r||yf().set(n,r=new Map);let s=r.get(t);s||r.set(t,s={sheet:new e.CSSStyleSheet,css:""}),s.css!==i&&(s.sheet.replaceSync(i),s.css=i),n.adoptedStyleSheets.includes(s.sheet)||(n.adoptedStyleSheets=[...n.adoptedStyleSheets,s.sheet])}var Eg='@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }';function Bh(n){ru(n,"ui-sdk-hidden",Eg)}var Ts;function wg(n){typeof window>"u"||(performance.getEntriesByType("paint").length?Ts?Ts.push(n):(Ts=[n],(window.requestIdleCallback??setTimeout)(()=>{const e=Ts;Ts=void 0,e.forEach(t=>t())})):n())}function Tg(n){let e;const t=requestAnimationFrame(()=>{e=setTimeout(n)});return()=>{cancelAnimationFrame(t),clearTimeout(e)}}var zh=new WeakSet,ei=globalThis[Symbol.for("ui-sdk.modal@2")]??={holders:new WeakMap,thaw:new WeakMap,inert:new WeakMap},jr=ei.watches??=new WeakMap;function Ag(n=document,e){const t={};let i=ei.holders.get(n);i||ei.holders.set(n,i=new Set),i.size||ei.thaw.set(n,Rg(n)),i.add(t);const r=e&&eg()?kg(e):void 0;return()=>{i.delete(t)&&(r?.(),!i.size&&(ei.thaw.get(n)?.(),ei.thaw.delete(n)))}}function Cg({scrollbar:n,gutter:e,padding:t}){const i={overflow:"hidden","scroll-behavior":"auto"};return n>0&&(e?i["scrollbar-gutter"]="stable":i["padding-right"]=`${t+n}px`),i}function Rg(n){const{scroller:e,gutter:t,padding:i}=ia.get(n)??Hh(n),r=Cg({scrollbar:t,gutter:typeof CSS<"u"&&CSS.supports("scrollbar-gutter","stable"),padding:i}),s=Object.entries(r).map(([o,a])=>Mf(e,o,a));return t>0&&s.push(Mf(n.documentElement,"--scrollbar-width",`${t}px`)),()=>s.forEach(o=>o())}var ia=new WeakMap;function Pg(n){ia.has(n)||(ia.set(n,Hh(n)),setTimeout(()=>ia.delete(n)))}function Hh(n){const e=n.defaultView??window,t=Lg(n,e),i=e.getComputedStyle(t);return{scroller:t,gutter:Dg(t,n,e,i),padding:parseFloat(i.paddingRight)||0}}function Lg(n,e){const{body:t,documentElement:i}=n;return!t||e.getComputedStyle(i).overflowY==="visible"?i:/auto|scroll/.test(e.getComputedStyle(t).overflowY)?t:i}function Dg(n,e,t,i){if(n===e.documentElement)return t.innerWidth-n.clientWidth;const r=(parseFloat(i.borderLeftWidth)||0)+(parseFloat(i.borderRightWidth)||0);return n.offsetWidth-n.clientWidth-r}function Ig(n,e){const t=e.getComputedStyle(n),i=/auto|scroll/.test(t.overflowY)&&n.scrollHeight>n.clientHeight,r=/auto|scroll/.test(t.overflowX)&&n.scrollWidth>n.clientWidth;return i||r}function Ug(n,e){const{body:t,documentElement:i}=n.ownerDocument;for(let r=n;r&&r!==t&&r!==i;r=r.parentElement)if(Ig(r,e))return!0;return!1}function Ng(n){return n.fingers>1||n.zoomed?"browser":n.scroller||n.slider||n.selecting?"element":"page"}var Fg="@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }",Og=8;function kg(n){const e=n.ownerDocument,t=e.defaultView??window;ru(e,"ui-sdk-scroll-guard",Fg);const i=!n.hasAttribute("data-scroll-guard");i&&n.setAttribute("data-scroll-guard","");let r="browser",s={x:0,y:0},o=!1,a=!0;const c=Xt(e,"touchstart",h=>{const d=h.target instanceof Element?h.target:null,p=h.touches[0];s={x:p?.clientX??0,y:p?.clientY??0},o=!1,a=!0,r=Ng({fingers:h.touches.length,zoomed:(t.visualViewport?.scale??1)!==1,scroller:!!d&&Ug(d,t),slider:!!d?.closest('input[type="range"]'),selecting:e.getSelection()?.type==="Range"})},{capture:!0,passive:!0}),l=Xt(e,"touchmove",h=>{const d=h.touches[0];(!d||Math.hypot(d.clientX-s.x,d.clientY-s.y)>Og)&&(a=!1),r==="page"&&h.cancelable&&(h.preventDefault(),o=!0)},{passive:!1}),u=Xt(e,"touchend",h=>{const d=h.target;h.defaultPrevented||!o||!a||!h.cancelable||!(d instanceof t.Element)||(h.preventDefault(),d.closest("input, textarea, select, [contenteditable]")?.focus(),d instanceof t.HTMLElement?d.click():d.dispatchEvent(new t.MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0})))},{passive:!1});return()=>{c(),l(),u(),i&&n.removeAttribute("data-scroll-guard")}}var Bg='[aria-live]:not([aria-live="off"]):not([data-slot="carousel-content"]),[role="status"],[role="alert"],[role="log"],output';function Sf(n){const e=n.parentNode;return e instanceof ShadowRoot?e.host:e}function bf(n){const e=n[0]?.ownerDocument??document,t=[...n,...Array.from(e.querySelectorAll(Bg)),...pg()],i=t.filter(o=>!t.some(a=>a!==o&&a.contains(o))),r=new Set;for(const o of i)for(let a=o;a;a=Sf(a))r.add(a);const s=[];for(const o of i)for(let a=o;a&&a!==e.body;a=Sf(a))for(const c of Array.from(a.parentNode?.children??[])){if(r.has(c)||!(c instanceof HTMLElement))continue;const l=ei.inert.get(c)??(c.inert?1/0:0);l!==1/0&&(l===0&&(jr.get(c)?.(),jr.delete(c),c.inert=!0),jr.has(c)||zg(c),ei.inert.set(c,l+1),s.push(c))}return()=>{for(const o of s){const a=ei.inert.get(o);if(a!==void 0)if(a<=1){const c=jr.get(o)?.();jr.delete(o),c||(o.inert=!1),ei.inert.delete(o)}else ei.inert.set(o,a-1)}}}function zg(n){const e=n.ownerDocument.defaultView?.MutationObserver;if(!e)return;let t=!1,i=!1;const r=o=>{t||=o.length>0,i||=o.some(a=>a.oldValue===null)},s=new e(r);s.observe(n,{attributeFilter:["inert"],attributeOldValue:!0}),jr.set(n,()=>(r(s.takeRecords()),s.disconnect(),t&&!i&&n.hasAttribute("inert")))}function Hg(n){let e=n,t=bf(e),i=!1;const r=s=>{const o=t;e=s,t=bf(s),o()};return Object.assign(()=>{i||(i=!0,t())},{keep(s){return i?()=>{}:(r([...e,s]),()=>{i||r(e.filter(o=>o!==s))})}})}var Vg=n=>n.isTrusted,su="pointer",qc=!1,Ef=!1,Ks="mouse",jc=!1,Gg=()=>jc=!1,xa=null,Wg=()=>xa=null;function Vh(n){n.key!=="Enter"&&n.key!==" "||(xa=n.target,setTimeout(Wg))}function Xg(n){Vh(n);const e=n.metaKey||n.ctrlKey||n.altKey||/^(Meta|Control|Alt|Shift)$/.test(n.key);(n.key==="Tab"||!e)&&(su="keyboard")}function wf(n){if(su="pointer",!("pointerType"in n)){jc||(Ks="touch");return}jc=!0,setTimeout(Gg);const e=n.pointerType;Ks=Gh(n)?"virtual":e==="touch"||e==="pen"?e:"mouse"}function Pa(){qc||typeof document>"u"||(qc=!0,document.addEventListener("keydown",Xg,!0),document.addEventListener("keyup",Vh,!0),document.addEventListener("pointerdown",wf,!0),document.addEventListener("touchstart",wf,{capture:!0,passive:!0}),window.addEventListener("blur",n=>{n.target}))}function ou(){qc||Ef||(Ef=!0,queueMicrotask(Pa))}function Gh(n){return n.type==="pointermove"?!1:n.width===0&&n.height===0&&n.pressure===0?!0:n.pointerType==="mouse"&&n.width===1&&n.height===1&&n.pressure===0&&n.detail===0}function Yg(n){return n.detail>0?Ks:!!xa&&xa.contains(n.target)?"keyboard":"virtual"}var Tf=()=>su==="keyboard"?"keyboard":Ks;function Wh(n){if(Pa(),!n)return Tf();if(!Vg(n))return"programmatic";if(n.type.startsWith("key"))return"keyboard";if(n.type.startsWith("touch"))return"touch";if(n.type==="click")return Yg(n);const e=n.pointerType;return e==="mouse"||e==="touch"||e==="pen"?Gh(n)?"virtual":e:"button"in n?Ks:Tf()}function qg(n){Pa(),n.focus({preventScroll:!0})}function Af(n){Pa(),n.focus({preventScroll:!0})}var jg=4,$r=(n,e)=>!!(n.compareDocumentPosition(e)&jg),$g=(n,e)=>$r(n,e)?-1:1,Kg=16,Cf=32;function Zg(n){const e=n.length;if(e<=1)return n;const t=n[0].el.parentNode;if(t){let r=!0,s=!0;for(let o=1;o<e;o++){const a=n[o].el;if(a.parentNode!==t){r=!1;break}s&&n[o-1].el.nextElementSibling!==a&&(s=!1)}if(r){if(s)return n;if("firstElementChild"in t){const o=new Map;for(let l=0;l<e;l++)o.set(n[l].el,n[l]);const a=[];let c=e*Cf;for(let l=t.firstElementChild;l&&c--;l=l.nextElementSibling){const u=o.get(l);if(u&&a.push(u)===e)return a}}}}let i=e<Kg?null:t;for(;i;){let r=!0;for(let s=0;s<e;s++)if(!i.contains(n[s].el)){r=!1;break}if(r)break;i=i.parentNode}if(i){const r=new Map;for(let c=0;c<e;c++)r.set(n[c].el,n[c]);const s=[],o=n[0].el.ownerDocument.createTreeWalker(i,1);let a=e*Cf;for(let c=i;c&&a--;c=o.nextNode()){const l=r.get(c);if(l&&s.push(l)===e)return s}}return n.sort((r,s)=>$g(r.el,s.el))}var Si={tab:"close",blur:"always",outsidePress:"pointerdown",shield:!1,keepTrigger:!0,focusOnMount:!1,dismissOnFocusLoss:!0,closeWatcher:!1,blocking:!1,movesFocus:!0},Rf=n=>n.trapFocus?"trap":"flow",Jg={menu:Si,select:Si,combobox:{...Si,tab:"native"},popover:{...Si,tab:Rf,blur:"iframe"},dialog:{...Si,tab:Rf,blur:"never",outsidePress:"click",shield:!0,keepTrigger:!1,focusOnMount:!0,dismissOnFocusLoss:!1,closeWatcher:!0,blocking:n=>n.inertAndLock},tooltip:{...Si,tab:"native",movesFocus:!1},hoverCard:{...Si,tab:"flow"},navigationMenu:{...Si,tab:"flow",blur:"never"}};function Qg(n,e){const t={...Jg[n]};for(const i of Object.keys(Si)){const r=e[i];r!==void 0&&Object.assign(t,{[i]:r})}return t}var Xh=()=>globalThis[Symbol.for("ui-sdk.popup-elements@1")]??=new WeakMap;function au(n){const e=Xh();e.set(n,(e.get(n)??0)+1);let t=!1;return()=>{if(t)return;t=!0;const i=(e.get(n)??1)-1;i>0?e.set(n,i):e.delete(n)}}function e0(n){const e=Xh();for(let t=n;t;t=t.parentNode??t.host??null)if(e.has(t))return!0;return!1}var Yh=["a[href]","area[href]","button","input:not([type='hidden'])","select","textarea","iframe","summary","audio[controls]","video[controls]","[contenteditable]:not([contenteditable='false'])","[tabindex]"].join(",");function Zs(n){return!(n instanceof HTMLElement)||n.tabIndex<0||n.matches(":disabled")||n.closest("[inert]")||(n.checked?[]:qh(n)).some(t=>t.checked&&Zs(t))?!1:typeof n.checkVisibility=="function"?n.checkVisibility({visibilityProperty:!0}):n.getClientRects().length>0&&getComputedStyle(n).visibility!=="hidden"}function qh(n){return!(n instanceof HTMLInputElement)||n.type!=="radio"||!n.name?[]:(n.form?Array.from(n.form.elements):Array.from(n.getRootNode().querySelectorAll(`input[name="${CSS.escape(n.name)}"]`))).filter(t=>t instanceof HTMLInputElement&&t.type==="radio"&&t.name===n.name&&t.form===n.form)}function Kr(n){return Array.from(n.querySelectorAll(Yh)).filter(Zs)}function $c(n){const e=r=>[...r.filter(s=>s.index>0).sort((s,o)=>s.index-o.index),...r.filter(s=>s.index<=0)].flatMap(s=>s.stops),t=(r,s)=>{for(const o of r){const a=o.hasAttribute("tabindex")?o.tabIndex:0;if(o.hasAttribute("inert")||o.shadowRoot&&a<0)continue;const c=o.matches(Yh)&&!o.shadowRoot?.delegatesFocus&&Zs(o)?[o]:[],l=o instanceof HTMLSlotElement?o.assignedElements():[];if(o.shadowRoot||l.length){const u=[];t(o.shadowRoot?.children??l,u),s.push({index:a,stops:[...c,...e(u)]})}else s.push({index:a,stops:c}),t(o.children,s)}},i=[];return t(n.children,i),i.flatMap(r=>r.stops)}function t0(n,e){const t=i=>{for(let r=i;r&&r!==e;r=r.parentElement)if(r.assignedSlot)return!0;return!1};return n.filter(i=>i.tabIndex>0&&!t(i)).sort((i,r)=>i.tabIndex-r.tabIndex)}function n0(n,e){const t=n.ownerDocument??document;return Kr(t.body).find(i=>!i.contains(n)&&!e?.contains(i)&&$r(n,i))}var i0="position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";function r0(n,e){const t=n.ownerDocument;let i,r=[];const s=()=>{r.forEach(d=>d.remove()),r=[],i=void 0},o=()=>{const d=t.createElement("span");return d.tabIndex=0,d.setAttribute("aria-hidden","true"),d.style.cssText=i0,d},a=()=>{const d=t.activeElement;r.length||!e()||!(d instanceof HTMLIFrameElement)||!n.contains(d)||(i=d,r=[o(),o()],d.before(r[0]),d.after(r[1]))},c=()=>{a(),setTimeout(a)},l=Xt(t.defaultView??window,"blur",c),u=Xt(t,"focusout",c),h=Xt(t,"focusin",d=>{const p=r.indexOf(d.target),g=i;if(s(),p<0||!g)return;const _=Kr(n),m=p===0?-1:1;(_.at((_.indexOf(g)+m)%_.length)??n).focus({preventScroll:!0})});return()=>{l(),u(),h(),s()}}var ra=new WeakMap;function Qa(n,e){ra.get(n)?.();const t=zh.delete(n)?[]:n.getAnimations?.({subtree:!0}).filter(Pf),i=t?.every(a=>Kc(a)!==n);if(n.setAttribute("data-starting-style",""),t&&i)for(const a of n.getAnimations?.({subtree:!0})??[])Pf(a)&&!t.some(c=>s0(a,c))&&a.finish();let r,s;const o=requestAnimationFrame(()=>s=setTimeout(()=>{n.removeAttribute("data-starting-style"),e&&(r=jh(n,e))}));return()=>{cancelAnimationFrame(o),clearTimeout(s),r?.(),n.removeAttribute("data-starting-style")}}var Pf=n=>"transitionProperty"in n,Kc=n=>n.effect?.target,s0=(n,e)=>Kc(n)===Kc(e)&&n.transitionProperty===e.transitionProperty;function Lf(n){return n.split(",").map(e=>{const t=parseFloat(e)||0;return e.trim().endsWith("ms")?t/1e3:t})}function o0(n){return Math.max(Df(getComputedStyle(n)),Df(getComputedStyle(n,"::backdrop")))}function Df(n){const e=(t,i,r="1")=>{const s=Lf(t),o=Lf(i),a=r.split(",").map(c=>c.trim()==="infinite"?1:parseFloat(c)||1);return s.map((c,l)=>(c*(a[l%a.length]??1)+(o[l%o.length]??0))*1e3)};return Math.max(0,...e(n.transitionDuration,n.transitionDelay),...e(n.animationDuration,n.animationDelay,n.animationIterationCount))}function a0(n){let e=0;for(const t of n){const i=t.effect?.getComputedTiming(),r=Number(i?.endTime);!i||!Number.isFinite(r)||(e=Math.max(e,r-(Number(i.localTime)||0)))}return e}var c0=n=>!n.timeline||!("source"in n.timeline);function jh(n,e){let t=!1;const i=n.getAnimations({subtree:!0}).filter(c0),r=()=>{t||(t=!0,clearTimeout(s),e())},s=i.length?setTimeout(r,Math.max(o0(n),a0(i))+50):void 0;return i.length?Promise.allSettled(i.map(o=>o.finished)).then(r):Vm(r),()=>{t=!0,clearTimeout(s)}}function If(n,e){n.toggleAttribute("data-open",e),n.toggleAttribute("data-closed",!e)}function l0(n,e){let t=n.length,i=!1;const r=[],s=n.map(o=>u0(o,(a,c)=>{r.push(a),i||=c,!(--t>0)&&(r.forEach(l=>l(i)),e())}));return()=>s.forEach(o=>o())}function u0(n,e){ra.get(n)?.(),n.removeAttribute("data-starting-style"),n.setAttribute("data-ending-style","");const t=n.hasAttribute("inert");t||n.setAttribute("inert","");const i=n.ownerDocument?.defaultView?.MutationObserver;let r=!1;const s=i&&new i(()=>r=!0);s?.observe(n,{attributeFilter:["inert"]});let o=0;const a=()=>{cancelAnimationFrame(o),ra.delete(n),n.removeAttribute("data-ending-style"),r||=!!s?.takeRecords().length,s?.disconnect(),r||n.toggleAttribute("inert",t)},c=h=>{if(!h)return a();ra.set(n,a),o=requestAnimationFrame(()=>{o=requestAnimationFrame(a)})};let l=!1;const u=jh(n,()=>e(c,l));return l=!0,()=>{u(),a()}}function Zc(n){return{consumeOutsidePress:n===!0||n==="pointer",trapFocus:n===!0||n==="trap-focus",inertAndLock:n===!0}}var f0={mouse:"pointer",pen:"pointer",touch:"touch",keyboard:"keyboard",virtual:"keyboard",programmatic:"imperative",agent:"imperative"},d0=n=>n?f0[Wh(n)]:"imperative",h0=new Set;function p0(n){return n==="initial"||n==="hover"?"none":n==="touch"?"popup":"auto"}function m0(n){return n.focusable&&!n.consumed?!1:n.type==="pointerdown"?"later":!0}var g0=new Set(["text","search","url","tel","email","password"]);function v0(n){n.localName==="input"&&g0.has(n.type)&&n.value&&n.getAttribute("aria-expanded")!=="true"&&n.select()}function Uf(n,e){for(const t of n){const i=t();if(i&&e(i))return i}}function _0(n,e,t){Lh(n,e,(i,r)=>"open"in i&&i.open!==r.open?t(!!i.open,r):void 0)}function $h(n,e,t,i="",r){const s=n.trigger==null||n.trigger===i,o=n.open&&s;return{id:(n.trigger??r??i)===i?`${e}-trigger`:void 0,"aria-haspopup":t,"aria-expanded":String(o),"aria-controls":s&&n.mounted?`${e}-content`:void 0,...Zl(o)}}function Kh(n){const e=n.disabled&&n.focusableWhenDisabled;return{disabled:n.disabled&&!e?"":void 0,"aria-disabled":e?"true":void 0,"data-disabled":n.disabled?"":void 0}}function x0(n,e){return{id:`${e}-content`,tabindex:"-1",hidden:n.mounted?void 0:"",...Zl(n.open)}}var M0="a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";function y0(n,e){return typeof n=="function"?n()??void 0:typeof n=="string"?e.querySelector(n)??void 0:n}function sa(n){return n.isConnected&&!n.closest("[inert]")}function Nf(n){const e=n.getRangeAt(0).cloneRange(),t=!e.collapsed&&n.anchorNode===e.endContainer&&n.anchorOffset===e.endOffset;return{range:e,backward:t}}function ec(){const n=zt();return!n||n===n.ownerDocument.body||!sa(n)||n.checkVisibility?.()===!1}function tc(n,e){return n.x<e.left||n.x>e.right||n.y<e.top||n.y>e.bottom}function Ff(n){return n.getRootNode().activeElement}var Of=()=>globalThis[Symbol.for("ui-sdk.popover-reset@2")]??=new WeakMap;function Zh(n,e){let t=Of().get(n);t||Of().set(n,t={selectors:new Set,css:""});const i=t.selectors;if(!e.every(r=>i.has(r))){e.forEach(a=>i.add(a));const r=a=>a.map(c=>`${c}[popover]`).join(", "),s=[...i].filter(a=>a.endsWith('-backdrop"]')),o=s.length?` :where(${r(s)}) { inset: 0 }`:"";t.css=`@layer ui-sdk { :where(${r([...i])}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none }${o} }`}t.css&&ru(n,"ui-sdk-popover-reset",t.css)}var kf=new WeakSet;function Bf(n){!rn||kf.has(n)||(kf.add(n),wg(()=>{Zh(document,n),Bh(document)}))}function S0(n){const e=globalThis.CloseWatcher;if(!e||!/Android/.test(navigator.userAgent))return;let t;try{t=new e}catch{return}return t.addEventListener("close",i=>{performance.now()-gg()<100||n(i)}),()=>t?.destroy()}var zf=new WeakMap,oa=new WeakSet,nc=new WeakMap;function Hf(n,e){for(let t=n;t;t=t.parent)if(t===e||oa.has(t)&&(t.order??0)>(e.order??0))return!0;return!1}function b0(n){const e=Qg(n.preset,n),t=()=>typeof e.tab=="function"?e.tab(n.modal()):e.tab,{store:i}=n;let r,s,o,a=!1,c,l,u,h=i.get().open?"initial":"imperative",d=e.focusOnMount&&i.get().open,p=!1,g=!1,_=!1,m=!0,f=!1,v,y=!1,x,L=i.get().open,T=()=>{},A=[];const R=n.returnTrigger??n.trigger;let b,S,P,G;const H=(B,re)=>n.onOpenChangeComplete?.(B,re),X=B=>B||!!s?.el&&rn;_0({store:i},["mounted"],B=>X(B)===B?{mounted:B}:void 0);function j(B){v=B;const re=B?.isContentEditable?B.ownerDocument.getSelection():null;x=re?.rangeCount&&B.contains(re.anchorNode)?Nf(re):void 0;const we=v&&Fs(v),ae=we?void 0:xf();T=we?.returnTarget??(()=>ae)}let V=i.get().open;i.subscribe(()=>{const{open:B}=i.get();if(B===V)return;if(V=B,B){if(G?.(!0),n.onOpenChange?.(!0),c?.(),c=void 0,s)for(const Ze of[s.el,s.backdrop])Ze&&If(Ze,!0);const $=n.trigger();f=h==="imperative"&&!!$&&h0.has($),d=!f,p=!0,m=!0;const Ee=rn?zt():null;j(Ee&&Ee!==Ee.ownerDocument.body?Ee:void 0);const me=R();L=h==="imperative"||_&&!!v&&!Fs(v)&&!xf()&&!(me&&zn(me,v));const Re=!!s;i.set({mounted:!0}),r?(Re&&_e(),Q()):rn||(p=!1,H(!0));return}const re=e.movesFocus&&!f&&m;m=!0,d=!1,p=!1,h="imperative",_=!1;const we=G?.(!1);a=we?.reason==="outside-press";const ae=s?.el;o&&_g(W());const Ce=T,I=x;if(x=void 0,!ae||!rn){n.onOpenChange?.(!1,we),i.set({mounted:!1}),H(!1,we);return}const Ve=zt(),be=n.trigger(),ge=!Ve||Ve===ae.ownerDocument.body||zn(ae,Ve)||!!o&&xo(o,Ve)&&!(be&&zn(be,Ve));n.onOpenChange?.(!1,we),r?.config.onClose?.();const Pe=mg(),Be=n.finalFocus?.()??"trigger",Ie=[ae,...s?.backdrop?[s.backdrop]:[]];Ie.forEach($=>If($,!1));let w=!1;const M=l0(Ie,()=>{w=!0,c=void 0,i.set({mounted:!1}),_e(),H(!1,we)});if(w||(c=M),l?.(),l=void 0,u?.(),u=void 0,!re||!ge)return;if(re===!0){le(ae,Ce,!1,I,Be);const $=zt();setTimeout(()=>{$&&!$.isConnected&&ec()&&!_f(Pe)&&le(ae,Ce,!1,void 0,Be)});return}if(re==="unless-moved"){queueMicrotask(()=>{const $=zt();!($&&$!==ae.ownerDocument.body&&!zn(ae,$))&&!_f(Pe)&&le(ae,Ce,!1,I,Be)});return}const z=()=>{Z(),clearTimeout(ee),setTimeout(()=>{const $=zt();(!$||$===ae.ownerDocument.body)&&le(ae,Ce,!1,I,Be)})},Z=Xt(window,"pointerup",z,{capture:!0}),ee=setTimeout(z,1e3)});function K(B,re,we=T,ae=!1){const Ce=()=>we(re,ae),I=()=>se(B,ae);return L?[()=>v,Ce,R,I,n.trigger]:[R,()=>v,Ce,I,n.trigger]}let C=!1;function W(B=sa,re=!1){if(!C){C=!0;try{return Uf(K(s?.el,B,T,re),B)}finally{C=!1}}}function se(B,re=!1){const we=A[0]?.node;if(we?.isConnected&&!B?.contains(we)){for(const w of[...A.slice(1).map(M=>M.node),we.ownerDocument.body]){const M=Kr(w).filter(Z=>!B?.contains(Z)),z=M.find(Z=>$r(we,Z)&&!we.contains(Z))??M.filter(Z=>$r(Z,we)).pop();if(z)return z}return}const ae=A.findIndex((w,M)=>!w.node.isConnected&&A[M+1]?.node.isConnected);if(ae===-1)return;const Ce=A[ae],I=Ce.next?.deref(),Ve=Ce.previous?.deref(),be=A[ae+1].node,ge=w=>!!w?.isConnected&&w.parentNode===be,Pe=ge(I)?I.previousElementSibling===(Ce.previous?Ve:null):!Ce.next&&(Ce.previous?ge(Ve)&&!Ve.nextElementSibling:!be.firstElementChild);if(re&&!Pe)return;const Be=(w,M)=>w.contains(M)||$r(w,M),Ie=ge(I)?w=>Be(I,w):ge(Ve)?w=>$r(Ve,w)&&!Ve.contains(w):w=>Be(be,w);for(const{node:w}of A.slice(ae+1)){const M=Kr(w).filter(ee=>!B?.contains(ee)),z=ge(Ve)?M.filter(ee=>!Be(Ve,ee)||Ve.contains(ee)).pop():void 0,Z=M.find(Ie)??z??M[0];if(Z)return Z}}function le(B,re,we=!1,ae,Ce=n.finalFocus?.()??"trigger"){if(Ce==="none")return;const I=be=>{if(!sa(be)||B.contains(be))return!1;const ge=be.ownerDocument.getSelection(),Pe=ae&&be===v?ge?.rangeCount&&be.contains(ge.anchorNode)?Nf(ge):ae:void 0;if(qg(be),zt()!==be)return!1;if(Pe&&be.contains(Pe.range.startContainer)){const{startContainer:Be,startOffset:Ie,endContainer:w,endOffset:M}=Pe.range;Pe.backward?ge?.setBaseAndExtent(w,M,Be,Ie):ge?.setBaseAndExtent(Be,Ie,w,M)}return!0},Ve=K(B,I,re,we);Ce!=="trigger"&&Ve.unshift(()=>y0(Ce,B.ownerDocument)),Uf(Ve,I)}function Le(B,re){if(!d||!s||!i.get().open||!e.movesFocus)return;d=!1;const we=p0(h),ae=h==="initial"&&e.focusOnMount||we==="popup"&&re?.()?"auto":we;if(ae==="none")return;const Ce=()=>{if(!s||!i.get().open)return;const I=ae==="popup"?s.el:B?.();if(!I||(Af(I),!s||!i.get().open))return;const Ve=zt();if(!Ve||!zn(I,Ve)&&!zn(s.el,Ve)){Af(s.el);return}v0(I)};g?requestAnimationFrame(()=>{const I=zt();(!s||!I||!zn(s.el,I))&&Ce()}):Ce()}function ke(B,re,we){const ae=[],Ce=n.trigger(),I=re.host?.()??B;if(h==="initial"&&!v){const U=zt();j(U&&U!==U.ownerDocument.body&&!zn(B,U)?U:void 0)}const Ve=B.hasAttribute("hidden");B.removeAttribute("hidden"),I.removeAttribute("hidden");const be=s?.backdrop;if(be){const U=de(be,re.inline);ae.push(()=>{U(),De(be)})}if(!re.inline){I.setAttribute("popover","manual");try{I.showPopover()}catch{}}if((we||Ve)&&zh.add(B),re.position&&n.position){const U=n.position(()=>re.anchor?.()??n.trigger(),B,re.position,()=>n.close("anchor-hidden",{focus:!1}));b=U.place,S=U.follow,ae.push(U,()=>b=S=void 0),re.rendered&&ae.push(re.rendered(U.follow))}!re.inline&&!Yc()&&!I.style.zIndex&&(I.style.zIndex="2147483000"),ae.push(Qa(B,p?()=>{p=!1,H(!0)}:void 0)),ou();let ge=f?Zc(!1):n.modal();const Pe=e.blur,Be=n.persistent?.()??[],Ie=(U,te)=>U===B&&!!te&&"clientX"in te&&tc({x:te.clientX,y:te.clientY},B.getBoundingClientRect()),w=R()??(!Ce&&v?.isConnected?v:void 0);(w||!Ce)&&(A=[]);for(let U=w??null;U&&U!==B.ownerDocument.body;U=U.parentElement){const{nextElementSibling:te,previousElementSibling:he}=U;A.push({node:U,next:te&&new WeakRef(te),previous:he&&new WeakRef(he)})}const M={parent:n.parent?.()??(Ce&&Fs(Ce)),active:()=>i.get().open,exiting:()=>!i.get().open&&i.get().mounted,modal:ge.consumeOutsidePress,blocking:typeof e.blocking=="function"?e.blocking(ge):e.blocking,outsidePress:e.outsidePress,shield:e.shield,component:n.owner?.component,id:n.owner?.id,el:B,covers:U=>I.contains(U),contains:(U,te)=>B.contains(U)&&!Ie(U,te)||Be.some(he=>he.contains(U))||(n.contains?n.contains(U,te):!!n.trigger()?.contains(U)),overBackdrop:(U,te)=>a&&!!s?.backdrop&&!tc({x:U,y:te},s.backdrop.getBoundingClientRect())&&tc({x:U,y:te},B.getBoundingClientRect()),returnTarget:W,onOutsidePress:U=>{const te=U.composedPath()[0];n.close("outside-press",{event:U,focus:m0({type:U.type,focusable:!!te?.closest?.(M0),consumed:ge.consumeOutsidePress})})},takesEscape:n.takesEscape,onEscape:U=>{U.preventDefault(),n.onEscape?n.onEscape(U):n.close("escape-key",{event:U,focus:!0})},onBlur:Pe==="never"?void 0:Pe==="always"?U=>n.close("window-blur",{event:U,focus:!1}):(U=>setTimeout(()=>{const te=Ff(B)??B.ownerDocument.activeElement;te?.tagName==="IFRAME"&&!B.contains(te)&&n.close("focus-out",{event:U,focus:!1})}))};o=M,zf.set(M,[B,...be?[be]:[]]),ae.push(yg(M)),nc.set(M,{inside:U=>U.contains(B)||!!Ce&&U.contains(Ce),again:()=>{const U=zt();_e();for(const te of[I,be])try{te?.hidePopover()}catch{}Q(),U&&U!==zt()&&U.focus({preventScroll:!0})}}),ge.inertAndLock&&oa.add(M);for(const U of[n.onShow,re.onShow]){const te=U?.(M);te&&ae.push(te)}let z,Z,ee;const $=()=>{const U=[B,...s?.backdrop?[s.backdrop]:[],...Be];Ce&&e.keepTrigger&&U.push(Ce);for(const he of Vs())he!==M&&Hf(he,M)&&U.push(...zf.get(he)??[]);z=Ag(B.ownerDocument,B);const te=Hg(U);M.keep=te.keep,l=Z=te},Ee=()=>{ee?.(),Z?.(),z?.(),l===Z&&(l=void 0),Z=z=M.keep=void 0};ge.inertAndLock&&(ee=Tg(()=>{if(ee=void 0,!i.get().open)return;const U=zt();$(),t()==="trap"&&U&&!sa(U)&&(d=!0,Le(re.initialFocus,re.chosenFocus))})),P=()=>{const U=f?Zc(!1):n.modal();M.modal=U.consumeOutsidePress,M.blocking=typeof e.blocking=="function"?e.blocking(U):e.blocking,U.inertAndLock?oa.add(M):oa.delete(M),U.inertAndLock&&!ge.inertAndLock&&i.get().open?$():!U.inertAndLock&&ge.inertAndLock&&Ee(),ge=U},ae.push(Ee,()=>P=void 0);const me=new Set(Vs());for(let U=M.parent;U;U=U.parent)me.add(U);me.delete(M);for(const U of me)if(U.keep&&Hf(M,U))for(const te of[B,...be?[be]:[]])ae.push(U.keep(te));if(t()==="flow"&&e.dismissOnFocusLoss){let U;ae.push(Xt(B.ownerDocument,"mousedown",te=>{U=te,y=!1,setTimeout(()=>{U===te&&(U=void 0)})},{capture:!0}),Xt(B.ownerDocument,"focusin",te=>{y=!1;const he=Ff(B)??te.target;!i.get().open||xo(M,he)||U&&M.contains(he,U)||n.close("focus-out",{event:te,focus:!1})}),Xt(B,"focusout",te=>{!y||te.relatedTarget||setTimeout(()=>{const he=zt(B.ownerDocument);i.get().open&&!(he&&xo(M,he))&&n.close("focus-out",{event:te,focus:!1})})}))}if(ae.push(r0(B,()=>t()==="trap")),e.closeWatcher){const U=S0(te=>n.close("back",{event:te,focus:!0}));U&&(u=U,ae.push(()=>{U(),u===U&&(u=void 0)}))}const Re=U=>{const te=U.target,he=U.submitter;(he?.getAttribute("formmethod")??te.getAttribute("method"))?.toLowerCase()!=="dialog"||Fs(te)!==M||(U.preventDefault(),n.close("close-press",{event:U,focus:!0,returnValue:he?.value||void 0}))};B.addEventListener("submit",Re),ae.push(()=>B.removeEventListener("submit",Re)),i.get().open&&!d&&t()==="trap"&&ec()&&(d=!0);const Ze=Vs().filter(U=>U!==M&&nc.get(U)?.inside(B));for(const U of Ze){const te=nc.get(U);Ze.some(Oe=>Oe!==U&&Oe.el instanceof HTMLElement&&te.inside(Oe.el))||te.again()}return queueMicrotask(()=>Le(re.initialFocus,re.chosenFocus)),()=>{if(ae.forEach(U=>U()),o===M&&(o=void 0),!i.get().mounted&&!re.inline)try{I.hidePopover()}catch{}}}function Q(B=!1){if(!r||s)return;const{el:re,config:we}=r;s={el:re,cleanup:()=>{},backdrop:we.backdrop?.()},s.cleanup=ke(re,we,B)}function de(B,re=!1){if(B.removeAttribute("hidden"),re)return Qa(B);B.setAttribute("popover","manual");try{B.showPopover()}catch{}return!Yc()&&!B.style.zIndex&&(B.style.zIndex="2147483000"),Qa(B)}function De(B){if(!i.get().mounted)try{B.hidePopover()}catch{}}function _e(){if(!s)return;const{cleanup:B}=s;s=void 0,B()}function He(B){if(y=B.key==="Tab",B.key==="Escape"&&o)return Mg(o,B);const re=s?.el;if(B.key!=="Tab"||!re)return;const we=t();if(we==="native")return;if(we==="close")return n.close("focus-out",{event:B,focus:!1});const ae=Kr(re),Ce=$c(re),I=Ce[0],Ve=Ce.at(-1),be=zt(),ge=!I||be===I||be===re,Pe=!Ve||be===Ve,Be=we==="trap"?t0(ae,re):[];if(Be.length){const w=[...Be,...ae.filter(Ee=>!Be.includes(Ee))],M=w.indexOf(be),z=be===re?w.at(B.shiftKey?-1:0):w.at((M+(B.shiftKey?-1:1))%w.length),Z=Be.includes(be)||!!z&&Be.includes(z),ee=be?.shadowRoot,$=!B.shiftKey&&!!ee&&Kr(ee).length>0;if(be!==re&&(M<0||!Z||$))return;B.preventDefault(),z?.focus({preventScroll:!0});return}if(we==="trap"){if(B.shiftKey?ge:Pe){B.preventDefault(),((B.shiftKey?Ve:I)??re).focus({preventScroll:!0});return}const w=ae.indexOf(be),M=w<0?void 0:ae[w+(B.shiftKey?-1:1)],z=M&&!M.checked?qh(M):[];if(z.some(Z=>Z.checked)&&!z.includes(be)){B.preventDefault(),M?.focus({preventScroll:!0});return}setTimeout(()=>{const Z=zt(re.ownerDocument);s?.el===re&&!(Z&&(zn(re,Z)||o&&xo(o,Z)))&&((B.shiftKey?Ve:I)??re).focus({preventScroll:!0})});return}const Ie=n.trigger()??(v?.isConnected?v:void 0);if(Ie){if(B.shiftKey&&ge)B.preventDefault(),Ie.focus({preventScroll:!0});else if(!B.shiftKey&&Pe){const w=n0(Ie,re);if(!w)return;B.preventDefault(),w.focus()}}}return{bind(B,re={}){let we=!1;const ae=au(B),Ce=()=>{r={el:B,config:re},i.get().mounted&&(s&&s.el!==B&&_e(),Q(!0))};return B.isConnected?Ce():queueMicrotask(()=>{!we&&B.isConnected&&Ce()}),()=>{we=!0;const I=n.finalFocus?.()??"trigger";if(ae(),r?.el===B&&(r=void 0,s?.el===B)){const Ve=zt(),be=i.get().open&&e.movesFocus&&!f&&(!Ve||Ve===B.ownerDocument.body||zn(B,Ve)),ge=T;if(_e(),be){const Pe=x;x=void 0,queueMicrotask(()=>{!r&&!B.isConnected&&ec()&&le(B,ge,!0,Pe,I)})}}}},keydown:He,triggerKeydown(B){const re=s?.el;B.key!=="Tab"||B.shiftKey||!re||!i.get().open||t()==="flow"&&(B.preventDefault(),($c(re)[0]??re).focus({preventScroll:!0}))},opening(B,re){h=B,g=re?.type==="pointerdown",_=re?.type==="keydown"},opener:()=>h,observe(B){G=B},requestClose:(B,re)=>n.close(B,{event:re,focus:!0}),returnFocus(B){m=B},initialFocus:Le,place:()=>b?.(),checkPlacement:()=>S?.(),updateModal:()=>P?.(),layer:()=>o,element:()=>s?.el,mountedAs:X,backdrop(B){if(!s||s.backdrop===B)return()=>{};const{el:re}=s,we=r?.config.host?.()??re,ae=!!r?.config.inline;s.backdrop=B;const Ce=de(B,ae),I=zt();if(!ae)try{we.hidePopover(),we.showPopover()}catch{}I&&I!==zt()&&I.focus({preventScroll:!0});const Ve=o?.keep?.(B);return()=>{Ve?.(),Ce(),s?.backdrop===B&&(s.backdrop=void 0),De(B)}}}}function E0(n){if(n!==null)return n==="false"?!1:n==="pointer"||n==="trap-focus"?n:!0}var w0=["escape-key","outside-press","focus-out","window-blur","back","swipe"];function Jh(n){return w0.includes(n)}var T0=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),Vi;function Qh(n,e){if(Vi==="agent")return Vi;if(T0.has(n))return"programmatic";if(e){const t=e();return t==="programmatic"&&Vi?Vi:t}return Vi??"programmatic"}function cu(n,e){const t=Vi;Vi=n;try{return e()}finally{Vi=t}}function A0(n,e,t=!0){if(!t)return{...n,source:e};let i=!1;return{...n,source:e,cancel:()=>{i=!0},get canceled(){return i}}}function ep(n,e={}){const t=()=>n().dismissible!==!1,i=(r,s)=>n().onDismissAttempt?.({reason:r,event:s});return{allows(r,s){const o=e.refusal?.(r)??(Jh(r)&&!t()?"attempt":void 0);return o?(o==="attempt"&&r!=="focus-out"&&r!=="window-blur"&&(i(r,s),e.refused?.(r)),!1):!0},sheet:{dismissible:t,onDismissAttempt:r=>i("swipe",r)}}}function Qr(n,e){const t=[...n.parts()].filter(i=>i.slot===e&&!!i.el?.isConnected);return Zg(t).map(({el:i,key:r,props:s})=>({el:i,key:r,props:s}))}var aa=new Set,Gs=!1;function tp(n){aa.add(n),Gs||(Gs=!0,queueMicrotask(lu))}function lu(){Gs=!1;try{for(const n of aa)aa.delete(n),n()}finally{aa.size&&!Gs&&(Gs=!0,queueMicrotask(lu))}}var Ma=new WeakSet;function Yi(n,e){return Object.is(n,e)?!0:!Array.isArray(n)||!Array.isArray(e)||n.length!==e.length||Ma.has(n)||Ma.has(e)?!1:n.every((t,i)=>Object.is(t,e[i]))}var Vf=n=>{if(typeof n!="object"||n===null)return!1;const e=Object.getPrototypeOf(n);return e===Object.prototype||e===null};function np(n,e){return Jc(n,e,void 0)}function Jc(n,e,t){if(Object.is(n,e))return!0;const i=Array.isArray(n)&&Array.isArray(e);if(!i&&!(Vf(n)&&Vf(e)))return!1;if(t){for(let s=0;s<t.length;s+=2)if(t[s]===n&&t[s+1]===e)return!0}const r=t??[];r.push(n,e);try{if(i){const c=n,l=e;if(c.length!==l.length||Ma.has(c)||Ma.has(l))return!1;for(let u=0;u<c.length;u++)if(!Jc(c[u],l[u],r))return!1;return!0}const s=n,o=e,a=Object.keys(s);if(a.length!==Object.keys(o).length)return!1;for(const c of a)if(!(c in o)||!Jc(s[c],o[c],r))return!1;return!0}finally{r.length-=2}}function C0(n,e){let t=n,i,r,s=!1,o;const a=new Set,c=new Map;let l;const u={state:n,renders:0,writes:0,touch:()=>p([],t,!1,!1),skipping:c},h={get(){return o??d()},set(g,_=!1){if(i&&!_&&!s){const y=d();if(y!==t){const x={...y};for(const L in g)delete x[L];h.set(x,!0)}}let m;for(const y in g)Yi(t[y],g[y])||(m??=[]).push(y);if(!m)return;const f=t;t={...t,...g},u.state=t;let v=e.length>0;if(v){for(let y=0;y<m.length;y++)if(!e.includes(m[y])){v=!1;break}}p(m,f,v,_)},subscribe(g){return a.add(g),()=>{a.delete(g)}},setFanout(g){l=g},follow(g){i=g},view(g,_){const m=o;o=g;try{return _()}finally{o=m}}};function d(){if(!i||s)return t;s=!0;let g;try{g=i(t)}finally{s=!1}if(!g)return t;if(r?.state===t&&r.over===g)return r.result;let _=t;for(const m in g)if(!Yi(t[m],g[m])){_={...t,...g};break}return r={state:t,over:g,result:_},_}function p(g,_,m,f){m||u.renders++,f||u.writes++;for(const v of a)v(m,f,g);for(const[v,y]of c){let x=!g.length;if(!x){for(let L=0;L<g.length;L++)if(!Object.hasOwn(v,g[L])){x=!0;break}}if(x)for(const L of y)L(m,f,g)}l?.(g,_,m,f)}return mr.set(h,u),h}var mr=new WeakMap;function R0(n,e,t){return P0(mr.get(n).skipping,e,t)}function P0(n,e,t){let i=n.get(e);return i||n.set(e,i=new Set),i.add(t),()=>{i.delete(t),!i.size&&n.get(e)===i&&n.delete(e)}}var Mo=n=>mr.get(n).state,ip=n=>mr.get(n).renders,L0=(n,e)=>{mr.set(n,mr.get(e))},D0=n=>mr.get(n).touch(),I0=Object.freeze({}),U0=Object.freeze({}),Ws=Symbol(),xr=n=>n.owner,di=n=>xr(n).slots[n.slot],N0=class{slot;key;mapKey;id;store;props;el=void 0;owner;leases=0;constructor(n,e,t,i,r,s,o){this.slot=n,this.key=e,this.mapKey=t,this.id=i,this.store=r,this.props=s,this.owner=o}get api(){return this.owner.api}},F0=class{id;key;props;[Ws];constructor(n,e){this.id=n.id,this.key=n.key,this.props=e,this[Ws]=n}get api(){return fu(this[Ws])}},O0=class{el;id;key;props;store;#e;constructor(n,e){this.el=n.el,this.id=n.id,this.key=n.key,this.props=e,this.store=n.store,this.#e=n}get api(){return fu(this.#e)}};function no(n,e){const t=n;if(t.owner.sleeping)return new F0(t,e);const i=t.view;if(i&&i.props===e&&i.api===n.api)return i;const r={id:n.id,key:n.key,props:e,api:n.api};return e===n.props&&(t.view=r),r}var Gf=(n,e=n.props)=>xr(n).sleeping?new O0(n,e):{el:n.el,id:n.id,key:n.key,props:e,store:n.store,api:n.api};function rp(n){n.dropped&&!n.owner.parts.has(n.mapKey)&&(uu(n),n.dropped=!1),n.leases++;let e=!0;return()=>{if(!e||(e=!1,--n.leases))return;const{owner:t}=n;t.released?t.released.push(n):(t.released=[n],queueMicrotask(()=>sp(t)))}}function k0(n){const{owner:e}=n;e.released?e.released.push(n):(e.released=[n],queueMicrotask(()=>sp(e)))}function sp(n){const e=n.released;if(e){n.released=void 0;for(let t=0;t<e.length;t++){const i=e[t];if(!i.leases&&n.parts.get(i.mapKey)===i){n.parts.delete(i.mapKey);const r=n.keyed.get(i.slot);r===i?n.keyed.delete(i.slot):r instanceof Map&&r.get(i.key)===i&&r.delete(i.key),i.dropped=!0}}}}function os(n){const{parts:e}=n;if(n.unordered){n.unordered=!1;let t=0,i=!0;for(const r of e.values()){if(r.rank<t){i=!1;break}t=r.rank}if(!i){const r=[...e.values()].sort((s,o)=>s.rank-o.rank);e.clear();for(const s of r)e.set(s.mapKey,s)}}return e}function uu(n){const{owner:e}=n,{parts:t,keyed:i}=e;n.rank=++e.rank,t.set(n.mapKey,n);const r=i.get(n.slot);if(!r)i.set(n.slot,n);else if(r instanceof Map)r.set(n.key,n);else if(r.key===n.key)i.set(n.slot,n);else{const s=new Map;s.set(r.key,r),s.set(n.key,n),i.set(n.slot,s)}}function Qc(n,e=n.props,t=n.store.get()){const i=xr(n),r=i.slots[n.slot],s=r.role,o=r.attrs||typeof s=="function"||Wc?no(n,e):void 0,a=r.attrs?.(t,o),c=typeof s=="function"?s(t,o):s;if(a){const d=Ys.get(r);d===void 0?Ys.set(r,("hidden"in a?du:0)|("id"in a?Xs:0)):!(d&Xs)&&"id"in a&&Ys.set(r,d|Xs)}const l=e.id;n.made=l===void 0||a?.id!==l?a?.id??null:void 0;const u=i.slotNames[n.slot]??(i.slotNames[n.slot]=n.slot==="root"?i.name:`${i.name}-${n.slot}`),h=s===void 0?{"data-slot":u,...a}:{"data-slot":u,role:c,...a};return s!==void 0&&(h.role=c),Q0(n,h)}var B0=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function z0(n,e){let t;for(const i in n)n[i]!==void 0&&B0.has(i)&&e(i)&&((t??={...n})[i]=void 0);return t??n}function Wf(n,e=n.props,t=n.store.get()){const i=di(n).state;return i?i(t,no(n,e)):I0}function el(n,e=n.props,t=n.store.get()){const i=di(n).present;return i?i(t,no(n,e)):!0}var H0=n=>di(n).direct?.names,V0=(n,e=n.props)=>di(n).selects?.selection(n,e)??"",G0={};function W0(n,e,t=n.props){const i=di(n).selects,r=rp(n),s=i?i.subscribe(n,e,t):R0(n.store,G0,e);return()=>{r(),s()}}function op(n){const e=n,t=di(n);if(e.handlersFor===t&&e.handlers)return e.handlers;const{on:i,press:r}=t;if(!i&&typeof r!="function")return e.handlersFor=t,e.handlers=U0;const s={};for(const o in i){const a=i[o];s[o]=c=>{c.defaultPrevented||sv(c)||a(c,Gf(n))}}return typeof r=="function"&&!s.click&&(s.click=o=>{o.defaultPrevented||(e.owner.sleeping?.wake(),r(Gf(n),o))}),e.handlersFor=t,e.handlers=s}function ap(n,e){n.props!==e&&(n.props=e,cp(n))}function X0(n,e){const t=n[Ws];if(!t)return;let i;for(const r of os(t.owner).values())if(r.slot===e){if(r.el?.isConnected)return r.key;i??=r.key}return i}var Y0=n=>os(xr(n)).values();function q0(n,e,t){for(const i of os(xr(n)).values())if(i.slot===e&&i.key!==t&&i.el?.isConnected)return i.key}function j0(n,e){const t=n[Ws];if(!t)return;let i;for(const r of os(t.owner).values())if(r.slot===e){if(r.el?.isConnected)return r.props;i??=r.props}return i??{}}function cp(n){n.propsListeners?.forEach(e=>e())}function fu(n){return xr(n).sleeping?.wake(),n.api}function $0(n,e){const t=n.propsListeners??=new Set;return t.add(e),()=>{t.delete(e)}}var du=1,Xs=2,Ys=new WeakMap,Xf=new WeakMap;function K0(n){let e=Xf.get(n);return e||(e=new Set(n),Xf.set(n,e)),e}function Z0(n){const e=di(n);let t=Ys.get(e);if(t===void 0){const i=e.attrs?.(n.store.get(),no(n,n.props));t=i?("hidden"in i?du:0)|("id"in i?Xs:0):0,Ys.set(e,t)}return t}function J0(n,e,t={by:"core"}){const i=n,{owner:r}=i,s=n.el?i:r.parts.get(i.mapKey);s?!n.el&&s===i&&i.rank!==r.rank&&(i.rank=++r.rank,r.unordered=!0):uu(i);const o=di(n),a={};n.el=e,i.binding=a;const c=[rp(i)],l=Z0(n);if(l&du&&Bh(e.ownerDocument),(t.by==="core"||t.attaches!=="all")&&(o.on||typeof o.press=="function")){const d=t.by==="framework"&&t.attaches!=="all"?K0(t.attaches):void 0;let p=t.by==="core";if(d){for(const g in o.on)if(!d.has(g)){p=!0;break}!p&&typeof o.press=="function"&&!d.has("click")&&(p=!0)}if(p){const g=op(n);for(const _ in g)(!d||!d.has(_))&&c.push(Xt(e,_,g[_]))}}o.live&&c.push(o.live.attach(n,e)),t.by==="framework"&&o.direct&&c.push(o.direct.attach(n,e));const u=o.asleep?.(e,n);u&&c.push(u);const{sleeping:h}=r;if(h&&o.bind){const d=()=>{const p=o.bind?.(e,n);p&&c.push(p)};h.binds.add(d),c.push(()=>h.binds.delete(d))}else if(o.bind){const d=o.bind(e,n);d&&c.push(d)}return l&Xs&&typeof MutationObserver<"u"&&c.push(tv(i,e)),()=>{for(let d=0;d<c.length;d++)c[d]();i.binding===a&&(n.el=i.binding=void 0,i.own!==void 0&&ya(i))}}function lp(n,e){const t=n;if(t.ref)return t.ref;let i=null,r=()=>{};return t.ref=s=>{s!==i&&(r(),i=s,r=s?J0(n,s,e):()=>{})}}var Yf=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],up=n=>di(n).attrs?.(n.store.get(),no(n,{...n.props,id:void 0})).id;function Q0(n,e){const{owner:t}=n;if(!t.named?.size||!Yf.some(s=>e[s]))return e;const i=ev(t,n.store);if(!i.size)return e;const r={...e};for(const s of Yf){const o=r[s];o&&(r[s]=o.split(" ").map(a=>i.get(a)??a).join(" "))}return r}function ev(n,e){const t=ip(e);if(n.aliases?.version===t)return n.aliases.map;const i=new Map;for(const r of n.named){const s=up(r);s!==void 0&&s!==r.own&&i.set(s,r.own)}return n.aliases={version:t,map:i},i}function tv(n,e){const t=fp(e);(n.own!==void 0||t&&t!==n.made)&&ya(n);const i=cr.get(e);i?i instanceof Set?i.add(n):i!==n&&cr.set(e,new Set([i,n])):(cr.set(e,n),iv().observe(e,nv)),qf++;let r=!0;return()=>{if(!r)return;r=!1;const s=cr.get(e);s===n?cr.delete(e):s instanceof Set&&(s.delete(n),s.size||cr.delete(e)),!--qf&&es&&(es.disconnect(),es=void 0)}}var nv={attributeFilter:["id"]},cr=new WeakMap,es,qf=0;function iv(){return es||(es=new MutationObserver(n=>{for(const{target:e}of n){const t=cr.get(e);if(t instanceof Set)for(const i of t)ya(i);else t&&ya(t)}})),es}function ya(n){const{owner:e}=n;e.unread||(e.unread=new Set,tp(()=>rv(e,n.store))),e.unread.add(n)}function rv(n,e){const t=n.unread;n.unread=void 0;let i=n.renamed===!0;n.renamed=void 0;for(const r of t)i=hp(r,r.el&&fp(r.el))||i;i&&D0(e)}function fp(n){const e=n.id;return e&&typeof e=="object"?n.getAttribute("id"):e}function dp(n,e){n.el||typeof e!="string"||!di(n).attrs||hp(n,e)&&(xr(n).renamed=!0)}function hp(n,e){const t=up(n),i=e&&e!==t?e:void 0;if(i===n.own)return!1;const{owner:r}=n;return n.own=i,r.named??=new Set,i===void 0?r.named.delete(n):r.named.add(n),r.aliases=void 0,t!==void 0}function sv(n){return(n.type==="keydown"||n.type==="keyup")&&(typeof n.key!="string"||eu(n))}var ov=new WeakMap;function av(n){return ov.get(n)?.()}var cv=[["button","button"],["a[href]","link"],["input[type=checkbox][switch]","switch"],["input[type=checkbox]","checkbox"],["input[type=radio]","radio"],["input[type=range]","slider"],["dialog","dialog"],["h1, h2, h3, h4, h5, h6","heading"]],lv=new Set(["button","cell","checkbox","columnheader","gridcell","heading","link","menuitem","menuitemcheckbox","menuitemradio","option","radio","row","rowheader","switch","tab","treeitem"]);function uv(n){const e=n.getAttribute("role")?.trim().split(/\s+/)[0];return e||(cv.find(([t])=>n.matches(t))?.[1]??"")}function jf(n){if(n.hasAttribute("hidden")||n.getAttribute("aria-hidden")==="true")return!0;const e=n.ownerDocument.defaultView?.getComputedStyle(n);return e?.display==="none"||e?.visibility==="hidden"}function fv(n,e){return n.getRootNode().getElementById?.(e)??null}function pp(n){return(n.getAttribute("aria-labelledby")??"").split(/\s+/).map(e=>e&&fv(n,e)).filter(e=>!!e).map(e=>e.getAttribute("aria-label")??io(e,!0)).join(" ")}function mp(n){if(n.localName==="img")return n.getAttribute("alt")??"";if(n.localName==="fieldset"){const e=[...n.children].find(t=>t.localName==="legend");return e?io(e):""}return n.localName!=="svg"?"":[...n.children].find(e=>e.localName==="title")?.textContent??""}function dv(n,e,t){if(n.matches("input, select, textarea"))return"";const i=!e&&pp(n)||n.getAttribute("aria-label")?.trim()||mp(n);if(i)return` ${i} `;if(n.localName==="svg")return"";const r=io(n,e,t),s=n.getAttribute("title");return r||(s?` ${s} `:"")}function io(n,e=!1,t){let i="";for(const r of n.childNodes)if(r.nodeType===Node.TEXT_NODE)i+=r.nodeValue;else if(r.nodeType===Node.ELEMENT_NODE){if(t??=jf(n),!t&&jf(r))continue;const s=dv(r,e,t);i+=hv(r,s)?` ${s} `:s}return i}function hv(n,e){const t=n.ownerDocument.defaultView?.getComputedStyle(n).display;return!!t&&t!=="inline"&&(!t.startsWith("inline")||!!e.trim())}var pv=n=>n.replace(/\s+/g," ").trim();function mv(n){const e=n.labels;return e&&typeof e.item=="function"?[...e]:[]}var tl=n=>mv(n).map(e=>io(e)).join(" "),gp=[pp,n=>n.getAttribute("aria-label")??"",tl,mp,n=>lv.has(uv(n))?io(n):"",n=>n.getAttribute("title")??""];[...gp.filter(n=>n!==tl)];function gv(n,e){for(const t of e){const i=pv(t(n));if(i)return i}return""}function vv(n){return gv(n,gp)}function vp(n){const{store:e,preset:t}=n;function i(r,s,o){if(s.disabled)return;const a=d0(o);if(!e.get().open)return n.control.show({event:o,by:a,reason:"trigger-press",trigger:r,payload:s.payload});const c=e.get().trigger;if(c!==null&&c!==r)return n.control.takeOver({trigger:r,payload:s.payload,reason:"trigger-press",event:o});if(n.popup.opener()==="hover")return n.control.show({event:o,by:a});n.control.hide({reason:"trigger-press",event:o})}return{press:i,keydown(r,s,o,a){return s.tagName==="BUTTON"||r.key!=="Enter"&&r.key!==" "?!1:(r.preventDefault(),i(o,a,r),!0)},contains:(r,s)=>!!s&&Qr(n,n.triggerSlot).some(({el:o,props:a})=>o.contains(r)&&!a.disabled),initialFocus(r,s="auto",o){if(s!=="none"){if(s==="content")return r;if(s==="auto"){const a=$c(r)[0],c=a&&av(a);return o?.()??(c&&zn(r,c)?c:a)??r}return typeof s=="function"?s()??r:typeof s=="string"?r.querySelector(s)??r:rn&&s instanceof HTMLElement?s:r}},contentAttrs:(r,s,o)=>({"aria-labelledby":o?r.titled?`${s}-title`:r.named?void 0:`${s}-trigger`:void 0,"aria-describedby":r.described?`${s}-description`:void 0,"aria-modal":(o==="dialog"||o==="alertdialog")&&r.modal===!0?"true":void 0,"data-presentation":t.presentation&&r.presentation}),triggerAttrs(r,s,o,a,c){const l=c==="menu"||c==="listbox"?c:c&&"dialog";return{...$h(r,s,l??"",o,n.firstTrigger()),"aria-haspopup":l,type:"button",...Kh(a)}}}}var _v=n=>n&&vv(n)||void 0;function _p(n){return{contentAttrs:(e,t)=>({"aria-labelledby":e.titled!==!1?`${t}-title`:void 0,"aria-label":e.titled===!1?_v(n.triggerElement()):void 0,"aria-modal":e.modal===!0?"true":void 0})}}var $f=new Map;function Kf(n,e){const t=`${n}-${e}`;let i=$f.get(t);return i||(i=[`[data-slot="${t}"]`,`[data-slot="${n}-backdrop"]`],$f.set(t,i)),i}var hu={prepare(n,e){const t=Kf(n,e);Jl(()=>Bf(t))},prepareClient(n,e){Bf(Kf(n,e))},bind(n){Zh(n.ownerDocument,[`[data-slot="${n.getAttribute("data-slot")}"]`])}};function xp(n,e){return{opening(t,i,r){const s={trigger:n.get().trigger,payload:n.get().payload};return t!==void 0&&n.set({trigger:t}),e(i,r),()=>n.set(s)},handOver(t,i,r){n.set({trigger:t}),e(i,r)},reopening(t,i){return"payload"in t&&e(t.payload,i)}}}var Mp,Zf=()=>Mp??=Rh(()=>import("./eva-sheet-presentation-CfxjudWR.js"),__vite__mapDeps([0,1])),yp=n=>rn&&typeof matchMedia=="function"&&matchMedia(n).matches;function xv(){return yp("(max-width: 640px) and (pointer: coarse)")}function Mv(n,e,t,i,r){const s=()=>{const c=t();return c==="sheet"||c==="auto"&&xv()?"sheet":i},o=()=>n.set({presentation:s()}),a=t();return a==="sheet"&&o(),rn&&!Mp&&(a==="sheet"||a==="auto"&&yp("(pointer: coarse)"))&&(window.requestIdleCallback??setTimeout)(()=>Zf().then(c=>c.prepareVariables())),{open:o,resolve:s,bind(c,l){const u=e();if(t()==="auto"&&u.opener()==="initial"&&n.get().open&&queueMicrotask(o),n.get().presentation!=="sheet")return u.bind(c,l);let h,d=!1;const p=()=>c.hidden||(c.hidden=!0),g=new MutationObserver(p),_=f=>{g.disconnect(),d||(h=f())};Zf().then(({presentSheet:f})=>_(()=>f(c,u,{...r?.sheet,...l})),()=>_(()=>u.bind(c,l))),p(),g.observe(c,{attributeFilter:["hidden"]});const m=au(c);return()=>{d=!0,g.disconnect(),m(),h?.()}}}}function yv(n,e){const t=n.preset.behavior==="dialog";return t&&n.store.set({presentation:"dialog"}),Mv(n.store,()=>n.popup,()=>n.rules?.presentation?n.rules.presentation():n.options().presentation,t?"dialog":"popover",e)}var Sv={payload:xp,behavior:"dialog",role:"dialog",dismissal:ep,modal:!0,presentation:yv,press:vp,triggerName:_p,resetStyles:hu},bv={payload:xp,behavior:"dialog",role:"alertdialog",dismissal:ep,press:vp,triggerName:_p,resetStyles:hu},ic=new WeakMap;function Sp(n,e){const t=ic.get(n);if(t)return void t.push(e);const i=[e];ic.set(n,i),tp(()=>{ic.delete(n);const r={};for(const s of i)s(r);n.set(r)})}function bp(n,e,{now:t=!1}={}){const i=r=>t?n.set({[e]:r}):Sp(n,s=>s[e]=r);return i(!0),()=>i(!1)}function Ev(n,e){Sp(n,t=>{t[e]===void 0&&n.get()[e]===null&&(t[e]=!1)})}function wv(n,e,t,i,r){n.press?.keydown(e,t,i,r)||n.focus?.keydown(e)||n.popup.triggerKeydown(e)}function Tv(n,e,t,i){const{preset:r,control:s,contentProps:o,triggerElement:a,element:c,popup:l,press:u,rules:h,presentation:d}=e,{placement:p}=r;r.resetStyles?.bind(n);const g=!!o(t).inline;return(d??l).bind(n,{inline:g,anchor:()=>s.anchor()??p?.anchor(n,o().anchor,a),position:p&&!g?()=>p.options(o(t),{side:r.side,align:"center"},c("arrow")):void 0,rendered:i,initialFocus:u&&(()=>u.initialFocus(l.element(),o().initialFocus,h?.preferredFocus)),chosenFocus:u&&(()=>(o().initialFocus??"auto")!=="auto"),backdrop:()=>c("backdrop"),...h?.bind?.()})}function Ep(n,e,t){return n.get().trigger===null&&n.set({trigger:e}),()=>{n.get().trigger===e&&!n.get().open&&n.set({trigger:t?.(e)??null})}}function Av(n){return n({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value"},state:(e,{key:t,props:i})=>({open:e.open&&(e.trigger===null||e.trigger===t),disabled:!!i.disabled}),attrs:(e,{id:t,key:i,props:r,api:s})=>{const{press:o,focus:a,role:c}=s.internal;return(o??a)?.triggerAttrs(e,t,i,r,c)??{}},on:{pointerenter:(e,{api:t,key:i,props:r})=>!r.disabled&&t.internal.hover?.enter(e,i,r.payload),pointerleave:(e,{api:t})=>t.internal.hover?.leave(e),focusin:(e,{api:t,key:i,props:r})=>!r.disabled&&t.internal.focus?.enter(i,r.payload,e),focusout:(e,{api:t})=>t.internal.focus?.leave(e),keydown:(e,{api:t,el:i,key:r,props:s})=>i&&wv(t.internal,e,i,r,s)},press:({api:e,key:t,props:i},r)=>e.internal.press?.press(t,i,r),bind(e,{api:t,key:i,id:r,store:s}){const o=Ep(s,i,t.internal.nextTrigger);return s.get().trigger===i&&!e.hasAttribute("id")&&(e.id=`${r}-trigger`),o}})}function Cv(n){return n({present:e=>e.presentation==="sheet"})}function Rv(n){return n({attrs:(e,{id:t})=>({id:`${t}-title`}),bind:(e,{store:t})=>bp(t,"titled",{now:!0})})}function Pv(n){return n({attrs:(e,{id:t})=>({id:`${t}-description`}),bind:(e,{store:t})=>bp(t,"described",{now:!0})})}function Lv(n,e){if(n==null)return"";if(typeof n=="string")return n;if(typeof n=="object"){const t=n.value??n.id;if(t!=null&&typeof t!="object")return String(t)}return String(n)}var Sa={},As=new Set,Dv=new WeakMap;function Iv(n,e,t,i){Jl(()=>{let r,s,o;if(Sa.add)r=Sa.add(n,e,t,i);else if(typeof document<"u"&&(As.add(s=new WeakRef(n)),o={parts:e,definition:t,options:i},Dv.set(n,o),As.size%1e3===0))for(const a of As)a.deref()||As.delete(a);return()=>{(r??o?.unwatch)?.(),r=void 0,o&&(o.unwatch=void 0),s&&(As.delete(s),s=void 0)}})}function Uv(n){const e=n.slots(c=>c),t=Object.values(e).some(c=>Object.values(c.props??{}).some(l=>(typeof l=="object"?l.kind:l)==="key")),i=n.name,r=n.label??i,s={};for(const c in e)s[c]=c==="root"?i:`${i}-${c}`;const o=c=>{let l=c;const u=c.id,h=n.state(l),d=n.sync?.(l),p=d?{...h,...d}:h,g=C0(p,n.live??Nv);let _,m;const f=e;let v;function y(C){v?.has(C)||(v||(v=new Set,x.slots=Object.create(f)),v.add(C),Object.assign(x.slots,C.slots),X(),C.extend?.(P))}const x={name:i,label:r,slots:f,slotNames:s,parts:new Map,keyed:new Map,rank:0},{parts:L}=x;function T(C={}){return C.id??(C.value==null?"":String(C.value))}let A;function R(C,W={},se=!1){const le=T(W),Le=x.keyed.get(C);let ke=Le instanceof Map?Le.get(le):Le?.key===le?Le:void 0;if(ke){if(se)return ke}else{const Q=`${C}:${le}`;ke=x.sleeping?new N0(C,le,Q,u,g,W,x):{slot:C,key:le,mapKey:Q,id:u,api:P,store:g,props:W,el:void 0,owner:x,leases:0},uu(ke),se&&k0(ke)}return ke.props=W,cp(ke),ke}function b(C,W){if(W===void 0){for(const le of os(x).values())if(le.slot===C&&le.el?.isConnected)return le.el;return}const se=L.get(`${C}:${W}`)?.el;return se?.isConnected?se:void 0}const S={id:u,label:r,store:g,options:()=>l,onOptions:C=>{(m??=[]).push(C)},onDestroy:C=>{(_??=[]).push(C)},parts:()=>os(x).values(),element:b,props:(C,W="")=>{const se=A?.[C];return se&&T(se)===W?se:L.get(`${C}:${W}`)?.props}};let P;function G(){if(P=n.api(S),t){const C=P.internal??={};C.keyOf??=W=>Lv(W)}x.api=P,Km(S,P)}let H=!1;function X(){const{sleeping:C}=x;if(!(!C||H)){H=!0,Ym(K,G),x.sleeping=void 0;for(const W of[...C.binds])W()}}n.asleep?.(l)?x.sleeping={wake:X,binds:new Set}:G();let j=!1;const V=(C,W)=>Jm(g,C,n.sync?.(C),W),K={types:void 0,name:i,id:u,get:g.get,subscribe:g.subscribe,get api(){return X(),P},part:R,use:y,preview(C){const W=V({...C,id:u},g.get()),se=g.get();for(const le in W)if(!Yi(se[le],W[le]))return{...se,...W}},get derives(){return Qm(g)},view(C,W,se){const le=A;A=se;try{return g.view(C,W)}finally{A=le}},setOptions(C){const W=Mo(g);l=C.id===u?C:{...C,id:u},x.sleeping&&!n.asleep(l)&&X();const le=V(l,W);let Le;{if(m)for(const Q of m)Le=Q(l,le)??Le;const ke=Mo(g)===W?le:V(l,Mo(g));ke&&cu(Le,()=>g.set(ke,!0))}},startState:C=>n.state({...C,id:u}),follow(C){let W,se;const le=(Le=Mo(g),ke)=>{if(ke)return V({...ke,id:u},Le);if(j)return se;const Q=C();return(W?.options!==Q||W.state!==Le)&&(W={options:Q,state:Le},se=V({...Q,id:u},Le)),se};return g.follow(le),le},destroy(){j||(j=!0,qm(K),_&&Gm(()=>{for(let C=0;C<_.length;C++)_[C]()}))}};return L0(K,g),Iv(K,L,n,S.options),K},a=c=>Wm(()=>o(c));return Object.defineProperty(a,"name",{value:i}),Object.assign(a,{options:n.options,slots:e})}var Nv=[],Jf=new WeakMap;function wp(n){let e=Jf.get(n);if(!e){const{options:t,slots:i={}}=n;e={options:{debug:"boolean",...t},slots:Object.fromEntries(Object.entries(i).map(([r,s])=>[r,s.props??{}]))},Jf.set(n,e)}return e}var yo=n=>ip(n),Fv="Loading",Ov=1e3,Tp=new WeakSet,Ap=n=>(Tp.add(n),n),kv=n=>!!n&&typeof n.then=="function"&&!Tp.has(n),Bv=Symbol("canceled action");function zv(n,e,t){const i=o=>{t.failed(o)},r=()=>cu(e,t.done);let s;try{s=n({source:e})}catch(o){return i(o)}if(s!==Bv){if(!kv(s))return r();t.pending(!0),s.then(()=>{t.pending(!1),r()},o=>{t.pending(!1),i(o)})}}function Hv(n,e){const t=()=>{const o=n.options().pendingAnnouncement??Fv;Rh(async()=>{const{announce:a}=await import("./eva-announce-DJ4uzOKo.js");return{announce:a}},[]).then(({announce:a})=>r&&a(o),()=>{})};let i,r=!1;const s=n.store.subscribe(()=>{const o=e();o!==r&&(r=o,clearTimeout(i),o&&(i=setTimeout(t,Ov)))});n.onDestroy(()=>{r=!1,clearTimeout(i),s()})}var Qf=new WeakMap;function Vv(n,e,t){const i=Math.max(0,e.layoutHeight-e.offsetTop-e.height);return Math.abs(e.height-e.layoutHeight)<=1&&Qf.set(n,e.scale),e.scale>(Qf.get(n)??1)+.01?0:Math.round(i)}function Gv(n,e){const t=n.ownerDocument.defaultView,i=t?.visualViewport;if(!t||!i)return()=>{};let r=null;const s=c=>{const l=Vv(t,c),u=r!==null&&l!==r;r=l,u&&e?.before(),n.style.setProperty("--keyboard-inset",`${l}px`),n.style.setProperty("--visual-viewport-height",`${Math.round(c.height)}px`),l>0?n.setAttribute("data-keyboard",""):n.removeAttribute("data-keyboard"),u&&e?.after()},o=ca.get(t);s(o&&o.layoutHeight-o.offsetTop-o.height<=1?o:pu(t,i));const a=Xv(t,i,s);return()=>{a(),n.style.removeProperty("--keyboard-inset"),n.style.removeProperty("--visual-viewport-height"),n.removeAttribute("data-keyboard")}}function pu(n,e){return{width:e.width,layoutHeight:n.innerHeight,height:e.height,offsetTop:e.offsetTop,scale:e.scale}}var nl=new WeakMap;function Wv(n,e){const t=new Set,i=o=>{const a=pu(n,e);for(const c of t)c(a,o)};e.addEventListener("resize",i),e.addEventListener("scroll",i);const s={followers:t,stop:()=>{e.removeEventListener("resize",i),e.removeEventListener("scroll",i),nl.delete(e)}};return nl.set(e,s),s}function Xv(n,e,t){const{followers:i,stop:r}=nl.get(e)??Wv(n,e);return i.add(t),()=>{i.delete(t)&&!i.size&&r()}}var ca=new WeakMap;function Yv(n){const e=n?.visualViewport;!n||!e||ca.has(n)||(ca.set(n,pu(n,e)),setTimeout(()=>ca.delete(n)))}var qv=n=>`${n[0].toUpperCase()}${n.slice(1)}`,jv=(n,e)=>`on${qv(n)}${e}`;function $v(n,e){const{store:t,options:i}=n,r=new Map,s=new Map,o=new Map;return n.onOptions((a,c)=>{if(!c)return;let l;for(const[u,h]of r)u in c&&(Yi(c[u],h.value)&&(l=h.source),r.delete(u));return l}),(a,c,l)=>{if(o.has(a)&&Yi(o.get(a),c))return!1;const u=(s.get(a)??0)+1;s.set(a,u);const h=t.get()[a];if(Yi(h,c))return!1;const{reason:d,event:p}=l,g=A0(l,l.source??e(d,p));g.source;const _=i(),m=_[a]!==void 0,f=o.has(a),v=o.get(a);o.set(a,c);try{cu(g.source,()=>{const y=jv(a,"Change"),x=_[y];if(typeof x=="function"){const T=Wc&&!!p?.defaultPrevented;x(c,g)}const L=s.get(a)!==u;!g.canceled&&!m&&!L&&t.set({[a]:c})})}finally{f?o.set(a,v):o.delete(a)}return g.canceled?(Sa.cancel?.(n.id,a,g.source),!1):(Sa.change?.(n.id,a,c,g,h),m&&r.set(a,{value:c,source:g.source}),!0)}}function ed(n,e,t,i){i.source??Qh(i.reason),i.reason}var La=(n,e)=>Qh(n,e&&(()=>Wh(e)));function Kv(){return ou(),La}function Zv(n,e=Kv()){return $v(n,e)}function td(n,e){return Ap(Promise.resolve({reason:n,source:La(n,e)}))}function Jv(n){const{popup:e,store:t,rules:i={}}=n,r="imperative",s="trigger-press";let o,a,c;e.observe(f=>{const v=f?void 0:a??{reason:r,source:"programmatic"};if(a=void 0,!!v)return o?.resolve(v),o=void 0,v}),n.onDestroy(()=>{o?.resolve({reason:"unmount",source:"programmatic"}),o=void 0});function l(f){if(!o){let v;o={promise:Ap(new Promise(x=>v=x)),resolve:v}}if(f&&!f.aborted){const v=()=>e.requestClose("imperative");f.addEventListener("abort",v,{once:!0}),o.promise.then(()=>f.removeEventListener("abort",v))}return o.promise}let u;const h=(f,v)=>{const y=u;u=f;try{return n.change(f,v)}finally{u=y}};function d(f={},v){return p(f,v).result}function p(f,v){const{event:y,signal:x}=f;if(x?.aborted)return{opened:!1,result:td(r)};const L=f.reason??(y?s:r),T=v??L,A={...f,reason:T,payloadReason:L};let R=!1;const b=(S=f.by??"imperative")=>{c=f.anchor;const P=n.payload?.opening(f.trigger,f.payload,{reason:L,event:y});return e.opening(S,y),R=h(!0,{reason:T,event:y}),R||P?.(),R};return t.get().open?(e.opener()==="hover"&&f.by!=="hover"&&e.opening(f.by??"imperative",y),f.trigger===void 0&&n.payload?.reopening(f,{reason:L})&&f.anchor&&(c=f.anchor),i.reopen?.(A,b),{opened:R,result:l(x)}):(i.open?i.open(A,b):b(),{opened:R,result:R?l(x):td(T,y)})}function g(f={}){if(!t.get().open)return!1;const{event:v,returnValue:y}=f,x=f.reason??r;if(n.dismissal&&!n.dismissal.allows(x,v))return!1;let L=!1;const T=()=>{a={reason:x,source:La(x,v),returnValue:y},e.returnFocus(f.focus??n.returnFocus??!0);const A=h(!1,{reason:x,event:v,...y!==void 0&&{returnValue:y}});return A||(e.returnFocus(!0),a=void 0),L=A,A};return i.close?i.close({...f,reason:x},T):T(),L}function _({trigger:f,payload:v,anchor:y,reason:x,event:L}){c=y,n.payload?.handOver(f,v,{reason:x,event:L})}const m=(f,v)=>p({reason:r,event:v},f).opened;return{api:{isOpen:()=>t.get().open,setOpen:(f,{reason:v,event:y}={})=>f!==(u??t.get().open)&&(f?m(v,y):g({reason:v,event:y})),open:(f={})=>d({...f,reason:f.reason??r}),close:({reason:f,event:v,returnValue:y}={})=>g({reason:f,event:v,returnValue:y}),toggle:({reason:f,event:v}={})=>t.get().open?g({reason:f,event:v}):m(f,v)},show:d,attempt:p,hide:g,takeOver:_,result:l,anchor:()=>c}}function Qv(n,e){const t=n,{store:i,element:r,options:s}=t,{preset:o}=e,a=e.slot??"content",c=e.trigger??"trigger",l=Zv(t),u=C=>C!==void 0&&t.props(a,C)||Qr(t,a)[0]?.props||t.props(a)||{},h=()=>{if(v?.trigger)return v.trigger();const C=i.get().trigger;return C!==null&&r(c,C)||r(c)};let d=null,p;const g=()=>{const C=i.get().trigger;if(v?.trigger||C===null||C===d)return h();const W=p??Qr(t,c).length<=1;return r(c,C)??(W?r(c):void 0)};let _=i.get().open;i.subscribe(()=>{const{open:C,trigger:W}=i.get();C!==_&&(_=C,C&&(d=W!==null&&!r(c,W)?W:null,p=Qr(t,c).length<=1))});function m(C){for(const W of t.parts())if(W.slot===c&&W.key!==C&&W.el?.isConnected)return W.key}const f={label:t.label,role:e.role??o.role,store:i,options:s,onOptions:t.onOptions,onDestroy:t.onDestroy,element:r,parts:t.parts,preset:o,get popup(){return H},get control(){return X},triggerElement:h,triggerSlot:c,nextTrigger:m,firstTrigger(){for(const C of t.parts())if(C.slot===c)return m()??C.key},triggerDisabled:C=>!!t.props(c,C)?.disabled,contentProps:u},v=f.rules=e.rules?.(f),y=o.dismissal?.(s,v),x=o.presentation?.(f,y),L=o.press?.(f),T=o.group?.(f),A=o.hover?.(f,T),R=o.focus?.(f),b=o.triggerName?.(f);o.resetStyles?.prepare(t.label,a),o.placement?.prepare();function S(C,W){if(o.modal!==void 0)return{modal:C.modal??(W.presentation==="sheet"?!0:o.modal)}}function P(){const C=S(s(),i.get());C&&i.set(C)}function G(C,W){v?.dismiss?v.dismiss(C,W):X.hide({reason:C,...W})}const H=b0({...e.behavior,preset:o.behavior,position:o.placement?.position,owner:{component:t.label,id:t.id},store:i,trigger:h,returnTrigger:g,contains:(C,W)=>v?.contains?v.contains(C,W):!!h()?.contains(C)||!!L?.contains(C,W),close:G,modal:()=>v?.modal?.()??Zc(i.get().modal),parent:()=>v?.parent?.(),persistent:()=>v?.persistent?.()??[],finalFocus:()=>u().finalFocus,takesEscape:v?.takesEscape,onEscape:C=>v?.onEscape?v.onEscape(C):G("escape-key",{event:C,focus:!0}),onShow:C=>v?.onShow?.(C),onOpenChange(C,W){if(v?.onOpenChange?.(C,W),T?.change(C),C){x?.open(),P();return}A?.clear(),R?.clear()},onOpenChangeComplete(C,W){v?.onOpenChangeComplete?.(C,W),s().onOpenChangeComplete?.(C)}}),X=Jv({dismissal:y,popup:H,store:i,payload:o.payload?.(i,(C,W)=>l("payload",C,W)),change:(C,W)=>l("open",C,{...W,...v?.details?.()}),onDestroy:t.onDestroy,get returnFocus(){return v?.returnFocus},rules:{open(C,W){A?.clear(),T?.opening(C.event),v?.open?v.open(C,W):W()},reopen(C){if(A?.clear(),v?.reopen)return v.reopen(C);const{trigger:W,payload:se,payloadReason:le,event:Le}=C;W!==void 0&&W!==i.get().trigger&&X.takeOver({trigger:W,payload:se,reason:le,event:Le})},close:(C,W)=>v?.close?v.close(C,W):W()}});P(),Lh(t,["modal"],(C,W,se)=>S(se,{...W,...C}));let j=i.get().modal;i.subscribe(()=>{const{modal:C}=i.get();C!==j&&(j=C,H.updateModal())});const V={dismissal:y,presentation:x,press:L,group:T,hover:A,focus:R,triggerName:b,rules:v};return{...{...X.api,getPayload:()=>i.get().payload,focus:()=>h()?.focus()},internal:Object.assign(f,V)}}function e_(n,e,t=()=>!1,i=()=>!1){if(!n)return 0;const r=typeof n=="function"?n():n;if(!r||!r.isConnected)return null;if(t(r))return 1/0;const s=e(r);return s?s.order??0:i(r)?null:0}function t_(n,e){return n===null?!1:e===void 0||n>=e}function n_(n){if(!n||!n.tagName)return!1;const e=n;if(e.isContentEditable||e.tagName==="TEXTAREA"||e.tagName==="SELECT")return!0;if(e.tagName!=="INPUT")return!1;const t=e.type;return!/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(t)}var Cs=n=>(typeof n.keys=="function"?n.keys():n.keys)||void 0;function i_(n){const e=Vs().filter(t=>(t.el?.ownerDocument??document)===document).at(-1);return!!e?.onEscape&&e.takesEscape?.()!==!1&&(e.order??0)>n}function r_(){const n=[],e=new Set;let t=0,i;function r(){return Vs().filter(c=>c.blocking).at(-1)?.order}function s(c,l){const{scope:u,when:h,layer:d}=c.options;if(u!==void 0&&!e.has(u)||h&&!h())return null;const p=e_(d,Fs,Nh,e0);return t_(p,l)?p:null}function o(c){if(c.defaultPrevented||eu(c))return;let l,u;const h=pr();for(const d of n){const p=Cs(d),g=p&&ug(c,p,h);if(!g)continue;l??={typing:n_(c.composedPath()[0]),blocking:r()};const _=d.options.allowInInput??"modifier";if(l.typing&&!(_==="modifier"?fg(g):_))continue;const m=s(d,l.blocking);m!==null&&(!u||m>u.order||m===u.order&&d.id>u.entry.id)&&(u={entry:d,order:m})}!u||c.repeat&&!u.entry.options.repeat||c.key==="Escape"&&i_(u.order)||(c.preventDefault(),u.entry.handler(c))}function a(){i||!rn||(i=Xt(document,"keydown",o))}return{register(c,l,u={}){const h={keys:c,handler:l,options:u,id:t++};return n.push(h),a(),()=>{const d=n.indexOf(h);d!==-1&&n.splice(d,1),n.length||(i?.(),i=void 0)}},list(){const c=rn?r():void 0,l=pr();return n.filter(u=>!!Cs(u)&&s(u,c)!==null).map(u=>({keys:Cs(u),hint:Ih(Cs(u),l),ariaKeyshortcuts:Dh(Cs(u),l),description:u.options.description,scope:u.options.scope}))},setScope(c,l){l?e.add(c):e.delete(c)},isScopeActive:c=>e.has(c),destroy(){n.length=0,e.clear(),i?.(),i=void 0}}}var s_=globalThis[Symbol.for("ui-sdk.shortcuts@1")]??=r_();function nd(n,e){return n?Ih(n,e):""}function Cp(n){queueMicrotask(()=>n.get().apple!==pr()&&n.set({apple:pr()}))}function o_(n,e,t,i,r){let s,o;const a=()=>{const l=n()||void 0;l!==s&&(o?.(),s=l,l?(r&&Cp(r),o=s_.register(l,e,t)):o=void 0)};a();const c=i(a);return()=>{c(),o?.()}}function Rp(n,e,t,{beside:i=!1}={}){const r="parts"in n?n:{parts:()=>Y0(n)};return Qr(r,e).find(o=>o.el.contains(t)||i&&!!t.parentElement?.contains(o.el))?.props?.shortcut}function a_(n,e){return n({props:{shortcut:"string"},state:(t,i)=>({text:nd(i.props.shortcut??e(t),t.apple)}),attrs:()=>({"aria-hidden":"true",translate:"no"}),asleep(t,i){const{store:r,props:s}=i;if(Cp(r),t.childNodes.length)return;const o=()=>{const c=r.get();t.textContent=nd(s.shortcut??e(c,t,i),c.apple)};o();const a=r.subscribe(o);return()=>{a(),t.textContent=""}}})}var rc=new WeakMap,il=new WeakSet;function c_(n,e){for(let t=e.target;t;t=t.parentElement)if(il.has(t))return t===n;return!1}var l_=["imperative","action","parent-close"];function u_(n,e){const t=Jh(n);if(e.pending&&!l_.includes(n)||t&&(!e.dismissible||n==="outside-press"&&!e.outsidePress))return t&&!(n==="outside-press"&&e.beside)?"attempt":"silent"}function f_(n){return!n||!rn?[]:typeof n=="function"?n():n.flatMap(e=>typeof e=="string"?Array.from(document.querySelectorAll(e)):[e])}function d_(n,e,t={}){const{store:i,element:r}=n,s=n.options;Hv(n,()=>i.get().pending!==null);const o=()=>i.get().modal;let a=0;const c=()=>!e&&(s().closeOnOutsidePress??o()!==!1);let l;const u=new Set;function h(){const f=u.size?Math.max(...[...u].map(v=>v.stack()+1)):0;f!==i.get().stack&&(i.set({stack:f}),l?.add(d))}const d={close:f=>g.hide({reason:f}),stack:()=>i.get().stack,add(f){u.add(f),h()},remove(f){u.delete(f),h()}},p=Qv(n,{preset:t.preset??bv,role:e?"alertdialog":"dialog",rules:f=>({persistent:()=>f_(s().persistentElements),takesEscape:()=>o()!==!1||!!f.popup.element()?.contains(zt()),onEscape(v){f.control.hide({reason:"escape-key",event:v})},onShow(v){rc.set(v,d),l=void 0;for(let x=v.parent;x&&!l;x=x.parent)l=rc.get(x);l?.add(d),i.set({nested:!!l});const y=t.onShow?.(v);return()=>{y?.(),rc.delete(v)}},onOpenChange(v){if(t.onOpenChange?.(v),v){if(rn){const y=f.triggerElement()?.ownerDocument??document;o()===!0&&Pg(y),Yv(y.defaultView)}return}a++,i.set({pending:null});for(const y of[...u])y.close("parent-close");l?.remove(d),l=void 0},open(v,y){i.set({errors:{}}),y()},refusal:v=>u_(v,{dismissible:s().dismissible!==!1,outsidePress:c(),pending:i.get().pending!==null,beside:o()!==!0&&!e}),refused:v=>t.onRefuse?.(v),dismiss(v,y){t.intercept?.(v,y.event)||f.control.hide({reason:v,...y})},preferredFocus(){const y=f.popup.element()?.querySelector("[autofocus], [data-autofocus]");if(y&&Zs(y))return y;if(e)return Qr(n,"close").find(({el:x})=>Zs(x))?.el},bind:t.bind})}),{control:g}=p.internal;function _(f,v,y){if(!i.get().open||i.get().pending!==null)return;const x=v.action;if(!x)return g.hide({reason:"close-press",event:y,returnValue:v.value});const{[f]:L,...T}=i.get().errors;i.set({errors:T});const A=La("action",y);let R=!1;const b=a;zv(S=>x(y,S),A,{pending(S){b===a&&(R=!0,i.set({pending:S?f:null}),ed(n,"pending",S,{reason:"action",source:A}))},done(){b===a&&g.hide({reason:"action",event:R?void 0:y,returnValue:v.value})},failed:S=>{b===a&&(i.set({errors:{...i.get().errors,[f]:S}}),ed(n,"error",S,{reason:"action",source:A}))}})}function m(f,v){const y=n.props("trigger",f)??{};if(!y.disabled){if(i.get().open)return g.hide({reason:"shortcut",event:v});g.show({event:v,by:"keyboard",reason:"shortcut",trigger:f,payload:y.payload})}}return{...p,internal:Object.assign(p.internal,{options:s,show:g.show,hide:g.hide,takeOver:g.takeOver,alert:e,initialFocus:()=>{const{press:f,popup:v,contentProps:y,rules:x}=p.internal;return f.initialFocus(v.element(),y().initialFocus,x?.preferredFocus)},chosenFocus:()=>(p.internal.contentProps().initialFocus??"auto")!=="auto",closePress:_,shortcutPress:m,shortcutOf:f=>Rp(n,"trigger",f,{beside:!0}),backdropElement:()=>r("backdrop")})}}var h_=d_;function p_(n,{name:e,alert:t=!1}){const i=Av(n);return{trigger:n({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value",shortcut:"string"},state:i.state,attrs:(r,s)=>({...$h(r,s.id,"dialog",s.key,r.trigger===null?X0(s,"trigger")??s.api.internal.firstTrigger():void 0),"aria-haspopup":"dialog",type:"button",...Kh(s.props),...r.modal===!0&&{"aria-expanded":void 0},"aria-keyshortcuts":s.props.shortcut?Dh(s.props.shortcut,r.apple):void 0}),on:{keydown:i.on.keydown},press:i.press,asleep(r,s){const{key:o,id:a,store:c}=s;hu.prepareClient(e,"content"),ou();const l=Ep(c,o,h=>q0(s,"trigger",h));c.get().trigger===o&&!r.hasAttribute("id")&&(r.id=`${a}-trigger`);const u=o_(()=>s.props.shortcut,h=>fu(s).internal.shortcutPress(o,h),{layer:r},h=>$0(s,h),c);return()=>{u(),l()}}}),backdrop:n({state:r=>({open:r.open,nested:r.nested,nestedOpen:r.stack>0}),present:(r,s)=>r.mounted||!!(j0(s,"content")??s.api.internal.contentProps()).keepMounted,role:"presentation",attrs:r=>({hidden:r.mounted?void 0:"",...Zl(r.open),"data-nested":r.nested?"":void 0,"data-nested-open":r.stack>0?"":void 0}),bind(r,{api:s}){return s.internal.preset.resetStyles?.bind(r),s.internal.popup.backdrop(r)}}),content:n({props:{container:"value",initialFocus:"string",finalFocus:"string",keepMounted:"boolean",inline:"boolean"},connect:au,role:t?"alertdialog":"dialog",state:r=>({open:r.open,modal:r.modal,nested:r.nested,nestedOpen:r.stack>0,stack:r.stack,payload:r.payload,pending:r.pending!==null,presentation:r.presentation}),present:(r,{props:s})=>r.mounted||!!s.keepMounted,attrs:(r,{id:s,api:o})=>({...x0(r,s),...o.internal.triggerName?.contentAttrs(r,s),"aria-describedby":r.described?`${s}-description`:void 0,"data-nested":r.nested?"":void 0,"data-nested-open":r.stack>0?"":void 0,"data-presentation":o.internal.presentation&&r.presentation}),on:{keydown(r,{api:s,el:o}){c_(o,r)&&s.internal.popup.keydown(r)}},bind(r,{api:s,store:o,id:a,key:c}){const l=()=>r.style.setProperty("--dialog-stack",String(o.get().stack));l();const u=o.subscribe(l);il.add(r);const h=Tv(r,s.internal,c);Ev(o,"titled");const d=o.get().presentation==="sheet"?void 0:Gv(r);return()=>{u(),d?.(),h(),il.delete(r),r.style.removeProperty("--dialog-stack")}}}),title:Rv(n),description:Pv(n),close:n({props:{id:"id",value:"string",action:"action"},state:(r,{key:s})=>({pending:r.pending===s,error:r.errors[s]}),attrs:(r,{key:s})=>{const o=r.pending!==null&&r.pending!==s;return{type:"button","data-pending":r.pending===s?"":void 0,"aria-busy":r.pending===s?"true":void 0,"aria-disabled":r.pending!==null?"true":void 0,"data-disabled":o?"":void 0}},press:({api:r,key:s,props:o},a)=>r.internal.closePress(s,o,a)}),shortcut:a_(n,(r,s,o)=>s&&o&&Rp(o,"trigger",s,{beside:!0}))}}function m_(n,e,t,i){return Uv({name:n,options:{container:"value",open:"boolean",defaultOpen:"boolean",onOpenChangeComplete:"callback",dismissible:"boolean",onDismissAttempt:"callback",persistentElements:"list",pendingAnnouncement:"string",...t},state:r=>({open:r.defaultOpen??!1,mounted:r.open??r.defaultOpen??!1,titled:null,described:!1,trigger:null,payload:void 0,modal:!0,nested:!1,stack:0,pending:null,errors:{},apple:rg(),presentation:"dialog"}),asleep:r=>r.open===void 0&&!r.defaultOpen&&!r.controller&&!r.presentation,sync:r=>({...r.open!==void 0&&{open:r.open},modal:r.modal??!0}),api:r=>h_(r,e,i?.rules(r.store,r.options)),slots:r=>({...p_(r,{name:n,alert:e}),...i?.slots(r)}),agent:{actions:["setOpen"]}})}var g_={rules(){let n;return{preset:Sv,bind:()=>({onSheet:e=>n=e}),onRefuse:()=>n?.nudge()}},slots:n=>({viewport:Cv(n)})},v_=m_("dialog",!1,{onOpenChange:"callback",onPayloadChange:"callback",modal:E0,closeOnOutsidePress:"boolean",presentation:"string",controller:"value"},g_),__=v_,rl=new WeakMap;function Pp(n){let e=rl.get(n);return e||rl.set(n,e={value:void 0,listeners:new Set}),e}var x_=()=>()=>{};function M_(n,e){const t=ie.useCallback(r=>{if(!n)return()=>{};const{listeners:s}=Pp(n);return s.add(r),()=>{s.delete(r)}},[n]),i=()=>n?rl.get(n)?.value:void 0;return ie.useSyncExternalStore(n?t:x_,i,()=>{})??e}function y_(n,e){ie.useLayoutEffect(()=>{if(!n)return;const t=Pp(n);return t.value=e,t.listeners.forEach(i=>i()),()=>{t.value===e&&(t.value=void 0,t.listeners.forEach(i=>i()))}},[n,e])}function Lp(n){const e=n;return!!(e?.isDefaultPrevented?.()??e?.defaultPrevented)}function S_(...n){const e={};for(const t of n)for(const i in t){const r=t[i];if(r===void 0)continue;const s=e[i];s===void 0?e[i]=r:i==="className"&&s?e.className=`${s} ${r}`:i==="style"&&s?e.style=Dp(s,r):i==="ref"&&s?e.ref=mu(s,r):/^on[A-Z]/.test(i)&&typeof s=="function"&&typeof r=="function"?e[i]=(...o)=>{const a=r(...o);return Lp(o[0])||s(...o),a}:e[i]=r}return e}function Dp(n,e){if(typeof n!="function"&&typeof e!="function")return{...n,...e};const t=(i,r)=>typeof i=="function"?i(r):i;return i=>({...t(n,i),...t(e,i)})}var id=new WeakMap;function sc(n,e){if(typeof n=="function")return n(e);n&&(n.current=e)}function mu(n,e){if(!n||!e)return n??e;let t=id.get(n);t||id.set(n,t=new WeakMap);let i=t.get(e);return i||(i=r=>{const s=[sc(n,r),sc(e,r)];return()=>s.forEach((o,a)=>typeof o=="function"?o():sc(a?e:n,null))},t.set(e,i)),i}function Ip(n){let e=n,t=e;for(;t?.$$typeof===Symbol.for("react.lazy");)e=t._init(t._payload),t=e;return e}function gu(n,e,t,i={}){if(typeof e.className=="function"&&(e={...e,className:e.className(i)}),typeof e.style=="function"&&(e={...e,style:e.style(i)}),typeof e.children=="function"&&(e={...e,children:e.children(i)}),typeof t=="function")return t(e,i);const r=Ip(t);return r?ie.cloneElement(r,S_(e,r.props)):ie.createElement(n,e)}var Up=(n,e="")=>Object.fromEntries(n.split(" ").map(t=>[t.toLowerCase(),e+t])),rd={class:"className",for:"htmlFor",checked:"defaultChecked",...Up("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},b_=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),So=new Map;function E_(n){let e=So.get(n);if(e)return e;e={};for(const t of n.split(";")){const i=t.indexOf(":");if(i===-1)continue;const r=t.slice(0,i).trim();e[r.startsWith("--")?r:r.replace(/-(\w)/g,(s,o)=>o.toUpperCase())]=t.slice(i+1).trim()}return So.size>=500&&So.clear(),So.set(n,e),e}var Np=Object.assign(Up("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),Fp={by:"framework",attaches:Object.keys(Np)},oc=new WeakMap;function Op(n,e){const t=`ui-sdk-${ie.useId()}`,i=(p={})=>Xm(()=>n({...e,...p,controller:void 0,id:t})),[r,s]=ie.useState(()=>{const p=i();return(!p.derives||!p.preview({...e,id:t}))&&oc.set(p,e),p});ie.useLayoutEffect(()=>Xc(r),[r]);const o=A_(e),a=oc.get(r)===e&&!o;let c,l;if(!a){const p={...e,id:t};c=p;const g=r.get(),_=vu(o,()=>r.preview(p));_&&(l={options:p,outers:o,base:g,state:_,handed:!1,pending:new Set})}ie.useLayoutEffect(()=>{oc.delete(r),!(a&&e.controller===void 0)&&w_(r,c??{...e,id:t},l,o)});const u=ie.useRef({mounted:0,destroyed:!1});ie.useEffect(()=>{const p=u.current;return p.mounted++,Os.delete(r),sd?.unregister(p),p.destroyed&&(p.destroyed=!1,s(i(D_(n,r,e)))),()=>{p.mounted--,queueMicrotask(()=>{if(p.mounted||p.destroyed)return;Ql(r);const g=()=>{p.destroyed=!0,r.destroy()};xu.has(r)?Mu(r)?L_(r,g):g():sd?.register(p,r,p)})}},[r]),ie.useEffect(()=>lu());const h=ie.useMemo(()=>({primitive:n,instance:r,get state(){return _u(this)},get api(){return r.api}}),[r]);if(!l)return h;const d=C_(h,{});return Js.set(d,l),d}var Js=new WeakMap,la;function w_(n,e,t,i){t&&(t.handed=!0);const r=la;la=t;try{vu(i,()=>n.setOptions(e))}finally{la=r}}var T_=new WeakMap;function A_(n){let e;for(const t in n){const i=T_.get(n[t]);i&&(e??=[]).push(i)}return e}function vu(n,e){if(!n)return e();let t=e;for(const i of n){const r=t;t=()=>Qs(i,r)}return t()}function C_(n,e){const t=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(n),...Object.getOwnPropertyDescriptors(e),state:{get:()=>_u(t),enumerable:!0}}),i=Js.get(n);return i&&Js.set(t,i),t}function R_(n,e,t){const i=n.instance.part(e,t);return Qs(n,r=>el(i,i.props,r))}function P_(n,e,t,i={}){const r=n.instance.part(e,t);return Qs(n,s=>N_(r,r.props,i,s))}function _u(n){const{instance:e}=n,t=e.get(),i=Js.get(n);return!i||i.handed?t:(i.base!==t&&(i.base=t,i.state=vu(i.outers,()=>e.preview(i.options))),i.state??t)}function Qs(n,e,t){const i=_u(n);return i===n.instance.get()&&!t?e(i):n.instance.view(i,()=>e(i),t)}var xu=new WeakMap,Mu=n=>!!xu.get(n)?.isConnected,sd=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(n=>n.destroy()),Os=new Map,ac;function L_(n,e){Os.set(n,e),ac??=setInterval(()=>{for(const[t,i]of Os)Mu(t)||(Os.delete(t),i());Os.size||(clearInterval(ac),ac=void 0)},1e3)}function D_(n,e,t){const i=wp(n).options,r=e.get(),s={};for(const o in r){const a=`default${o[0].toUpperCase()}${o.slice(1)}`;a in i&&t[o]===void 0&&(s[a]=r[o])}return s}var od=new WeakMap,kp=new WeakMap,qs=new WeakMap;function I_(n){let e=od.get(n);if(e)return e;const t=lp(n,Fp);let i=!1;return e=r=>{if(i=!r,r){const s=kp.get(n);return s!==void 0&&s!==n.props&&(qs.has(n)||qs.set(n,n.props),ap(n,s)),t(r)}queueMicrotask(()=>{i&&t(null)})},od.set(n,e),e}var ad=new WeakMap;function U_(n){const e=op(n),t=ad.get(n);if(t&&t.source===e)return t.handlers;let i=null;for(const r in e){const s=Np[r];if(!s)continue;const o=e[r];(i??={})[s]=a=>{o(a.nativeEvent),a.nativeEvent.defaultPrevented&&!a.isDefaultPrevented()&&a.preventDefault()}}return ad.set(n,{source:e,handlers:i}),i}function Bp(n,e,t,i,r=!1){const s={},o=U_(n);if(o)for(const l in o)s[l]=o[l];for(const l in t){if(r&&l==="render")continue;const u=t[l];if(u===void 0)continue;const h=s[l];h!==void 0&&typeof h=="function"&&typeof u=="function"?s[l]=(...d)=>{u(...d),Lp(d[0])||h(...d)}:s[l]=u}const a=z0(e,l=>t[rd[l]??l]!=null);for(const l in a){const u=a[l];if(u===void 0)continue;const h=rd[l]??l,d=b_.has(l)?!0:l==="style"?E_(u):u,p=s[h];p===void 0?s[h]=d:h==="className"&&p?s.className=`${p} ${d}`:h==="style"&&p?s.style=Dp(p,d):s[h]=d}i!==void 0&&(s.id=i);const c=I_(n);return s.ref=s.ref?mu(s.ref,c):c,s}function N_(n,e,t,i){return dp(n,t.id),Bp(n,Qc(n,e,i),t,t.id)}function ua(n,e,t){let i=0;for(const s in n)if(i++,(n[s]!==e[s]||!(s in e))&&!t?.includes(s))return!1;let r=0;for(const s in e)r++;return i===r}var cc=new WeakMap;function F_(n,e){for(const t in n)if(!(typeof n[t]=="function"&&typeof e[t]=="function")&&!Yi(n[t],e[t]))return!0;for(const t in e)if(!(t in n)&&!Yi(void 0,e[t]))return!0;return!1}var cd={},O_={};function k_(n,e,t,i,r,s,o){const{instance:a}=n,[,c]=ie.useReducer(m=>m+1,0),l=a.part(e,t,!0),u=Qs(n,m=>{const f=el(l,t,m);let v=o;if(f){if(s!==void 0){const y=Ip(s);ie.isValidElement(y)&&y.props.id!==void 0&&(v=y.props.id)}dp(l,v)}return{handle:n,around:i,props:t,userId:v,state:m,snapshot:f&&r?Wf(l,t,m):cd,read:void 0,attrs:f?Qc(l,t,m):O_,present:f,version:yo(a)}},i),h=u.present&&r?new Proxy(u.snapshot,{get(m,f){return typeof f=="string"&&(u.read??=new Set).add(f),m[f]}}):cd,d=ie.useRef(u),p=Js.get(n);p&&!p.handed&&p.pending.add(d);const g=ie.useCallback((m,f=!1)=>{const v=d.current;Qs(v.handle,x=>{if(v.read?.size){const T=Wf(l,v.props,x);for(const A of v.read)if(!np(T[A],v.snapshot[A]))return v.snapshot=T,!0}const L=el(l,v.props,x);return L!==v.present?!0:yo(a)===v.version&&!f?!1:(v.version=yo(a),L&&!ua(Qc(l,v.props,x),v.attrs,m?void 0:H0(l)))},v.around)&&c()},[a,l]);ie.useLayoutEffect(()=>{const m=qs.has(l)?qs.get(l):l.props;qs.delete(l);const f=m!==t&&F_(m,t);ap(l,t),p?.pending.delete(d),l.el&&!Mu(a)&&xu.set(a,l.el),d.current=u,(u.state!==a.get()||u.version!==yo(a)||u.around!==void 0||p!==void 0)&&g(!0),f&&cc.get(a)?.forEach(v=>v())});const _=V0(l,t);return ie.useLayoutEffect(()=>{const m=()=>g(!0,!0);let f=cc.get(a);f||cc.set(a,f=new Set),f.add(m);const v=W0(l,()=>{la?.pending.has(d)||g(!1)},d.current.props);return()=>{f.delete(m),v()}},[l,_,g]),{part:l,rendered:u,state:h}}var lc=n=>typeof n=="object"?n.kind:n,ld=(n,e)=>{if(typeof n!="object")return;const[t,i=e]=n.from.split(".");return{slot:t,prop:i}},bo=n=>n.replace(/(^|-)(\w)/g,(e,t,i)=>i.toUpperCase());function uc(n,e){const t={},i={};for(const r in n)(r in e?t:i)[r]=n[r];return[t,i]}var ud=new WeakMap;function Da(n){let e=ud.get(n);return e||ud.set(n,e={context:ie.createContext(null),provides:new Set,keyed:new Set}),e}function yu({handle:n,children:e}){const{context:t}=Da(n.primitive),i=ie.useMemo(()=>({handle:n,around:{}}),[n]);return oe.jsx(t.Provider,{value:i,children:e})}function Su(n){return ie.useContext(Da(n).context)?.handle}function B_(n){const e=Su(n);if(!e)throw new Error(`The ${n.name} parts must be used inside their root.`);return e}var Eo=new WeakMap,fd=new WeakMap;function z_(n){let e=fd.get(n);return e||(e={handle:n,around:{}},fd.set(n,e)),e}var dd=Object.freeze({});function ts(n,e,t,i={},r="div"){const s=typeof n=="function"?n:n.primitive,{context:o,provides:a,keyed:c}=Da(s),l=ie.useContext(o),u=typeof n=="function"?l?.handle:n;if(!u)throw new Error(`The ${s.name} ${e} part must be used inside its root.`);const h=i.render,d=l?.handle===u?l:z_(u),p=a.has(e)?{handle:u,around:{...d.around,[e]:c.has(e)?{...t,value:t.id}:t},shown:{...d.shown,[e]:t}}:d,g=typeof h=="function"||typeof i.className=="function"||typeof i.style=="function"||typeof i.children=="function",{part:_,rendered:m,state:f}=k_(u,e,t,p.shown,g,h,i.id);ie.useLayoutEffect(()=>()=>{_.el&&lp(_,Fp)(null)},[_]),ie.useInsertionEffect(()=>{_.props!==t&&kp.set(_,t)}),ie.useLayoutEffect(()=>{const L=Eo.get(_);L?.shows.has(m)&&(L.committed=m)});const v=Eo.get(_);if(v?.committed&&v.tag===r&&m.present&&typeof h!="function"&&typeof i.children!="function"&&ua(v.props,i)&&ua(v.slotProps,t)&&ua(v.attrs,m.attrs)&&[...v.read].every(L=>np(m.snapshot[L],v.snapshot[L]))){for(const L of v.read)f[L];return v.shows.add(m),p===l?v.element:oe.jsx(o.Provider,{value:p,children:v.element})}const y=m.present?Bp(_,m.attrs,i,m.userId,!0):void 0,x=y?gu(r,y,h,f):null;return y?Eo.set(_,{shows:new WeakSet([m]),tag:r,props:i,slotProps:t,attrs:m.attrs,snapshot:m.snapshot,read:new Set(m.read),element:x}):Eo.delete(_),p===l?x:oe.jsx(o.Provider,{value:p,children:x})}function H_(n,e){const t=wp(n),{context:i,provides:r,keyed:s}=Da(n);for(const[h,d]of Object.entries(t.slots))for(const p in d){const g=ld(d[p],p);g&&r.add(g.slot),lc(d[p])==="key"&&s.add(h)}const o=bo(n.name??""),a={},c=t.slots.root??{},l=Object.keys(c).length>0;function u(h){const[d,p]=uc(h,t.options),g=Op(n,d);if(e.root){const[_,m]=l?uc(p,c):[dd,p];return ts(g,"root",_,m,e.root)}return oe.jsx(yu,{handle:g,children:h.children})}u.displayName=o,a.Root=u;for(const[h,d]of Object.entries(e)){if(h==="root")continue;const p=t.slots[h]??{},g=Object.keys(p),_=g.filter(L=>lc(p[L])==="id"),m=g.find(L=>lc(p[L])==="key"),f=[];for(const L of g){const T=p[L],A=ld(T,L);A&&f.push({prop:L,slot:A.slot,fromProp:A.prop,required:!!T.required})}const v=g.length>0,y=m!==void 0||f.length>0,x=v?L=>{const[T,A]=uc(L,p);L.id!==void 0&&(A.id=L.id);for(const R of _){const b=ie.useId();T[R]??=b}if(y){const R=ie.useContext(i);m&&(T.id??=R?.handle.api?.internal.keyOf(T[m]));for(const b of f){if(T[b.prop]!==void 0)continue;const S=R?.around[b.slot];if(!S&&b.required)throw new Error(`<${x.displayName}> must be used inside <${o}${bo(b.slot)}>.`);T[b.prop]=S?.[b.fromProp]}}return ts(n,h,T,A,d)}:L=>ts(n,h,dd,L,d);x.displayName=o+bo(h),a[bo(h)]=x}return a}var zp=ie.createContext(void 0);function hd(n){const e=ie.useContext(zp);return n??e}function V_(n,e){const t=ie.useContext(e);return n??t}function pd(n,e){return oe.jsx(G_,{element:n,container:e})}function G_({element:n,container:e}){const t=tg(e),[i]=ie.useState(W_);ie.useInsertionEffect(()=>{t&&i.placed(t)},[i,t]);const r=n,s=ie.cloneElement(r,{ref:mu(r.props.ref??null,i.track)}),o=e?oe.jsx(zp.Provider,{value:e,children:s}):s;return oe.jsxs(oe.Fragment,{children:[oe.jsx(X_,{tree:i,target:t}),t?Ph.createPortal(o,t):o]})}function W_(){let n=[],e=!1,t,i=null;const r=()=>queueMicrotask(()=>{if(n=n.filter(a=>a.isConnected),e||t)return;const o=n.map(Y_);o.length&&(t=()=>o.forEach(a=>a()))}),s=o=>{o instanceof HTMLElement&&!n.includes(o)&&(n=[...n.filter(a=>a.isConnected),o])};return{track:s,placing(o){i=o.lastChild},placed(o){if(o.lastChild===i)return;const a=i?i.parentNode===o?i.nextSibling:o.lastChild:o.firstChild;for(let c=a;c;c=c.nextSibling)s(c);e||r()},shown(){e=!0,t?.(),t=void 0},hidden(){e=!1,r()}}}function X_({tree:n,target:e}){return ie.useInsertionEffect(()=>{e&&n.placing(e)},[n,e]),ie.useLayoutEffect(()=>(n.shown(),n.hidden),[n]),null}function Y_(n){const e=n.ownerDocument;n.contains(e.activeElement)&&e.activeElement.blur();for(const s of[n,...n.querySelectorAll("[popover]")])try{s.hidePopover()}catch{}const{style:t}=n;if(t.display==="none")return()=>{};const i=t.getPropertyValue("display"),r=t.getPropertyPriority("display");return t.setProperty("display","none","important"),()=>t.setProperty("display",i,r)}function q_(n,e){return(t,i)=>{const r=gu("div",t,e,i);return R_(n,"viewport")?oe.jsx("div",{...P_(n,"viewport",{}),children:r}):r}}function j_({primitive:n,controller:e,fallback:t,children:i}){const r=Su(n),s=M_(e,r);return s?e?oe.jsx(yu,{handle:s,children:i}):i:t()}var md=ie.createContext(null),$_=n=>n.text;function K_(n,e,t){const i=H_(n,{title:"h2",description:"p",close:"button",trigger:"button"}),r=ie.createContext(void 0);function s({children:h,container:d,...p}){const g=Op(n,p);return y_(p.controller,g),oe.jsx(yu,{handle:g,children:oe.jsx(r.Provider,{value:d,children:h})})}function o({controller:h,...d}){const{disabled:p,focusableWhenDisabled:g,payload:_,shortcut:m,render:f,...v}=d,y=()=>gu("button",{type:"button",disabled:p&&!g,"aria-disabled":p&&g||void 0,...v},f,{open:!1,disabled:!!p});return oe.jsx(md.Provider,{value:{shortcut:m},children:oe.jsx(j_,{primitive:n,controller:h,fallback:y,children:oe.jsx(i.Trigger,{...d})})})}function a(h){const d=hd(ie.useContext(r)),p=ts(n,"backdrop",{},h);return p&&pd(p,d)}function c({initialFocus:h,finalFocus:d,keepMounted:p,inline:g,container:_,render:m,...f}){const v=B_(n),y=hd(V_(_,r)),x={...f,render:t?t(v,m):m},L=ts(v,"content",{initialFocus:h,finalFocus:d,keepMounted:p,inline:g},x);return L&&(g?L:pd(L,y))}function l(h){const d=ie.useContext(md);if(Su(n))return oe.jsx(u,{inherited:d?.shortcut,...h});if(d)return null;throw new Error(`${e} parts must be used inside <${e}>.`)}function u({inherited:h,shortcut:d,children:p=$_,...g}){return ts(n,"shortcut",{shortcut:d??h},{...g,children:p},"span")}return{Root:s,Trigger:o,Backdrop:a,Content:c,Title:i.Title,Description:i.Description,Close:i.Close,Shortcut:l}}var ro=K_(__,"Dialog",q_),Z_=ro.Root,J_=ro.Backdrop,Q_=ro.Content,ex=ro.Title,gd=ro.Close;const bu="170",tx=0,vd=1,nx=2,Hp=1,ix=2,bi=3,$i=0,yn=1,ti=2,qi=0,ns=1,_d=2,xd=3,Md=4,rx=5,fr=100,sx=101,ox=102,ax=103,cx=104,lx=200,ux=201,fx=202,dx=203,sl=204,ol=205,hx=206,px=207,mx=208,gx=209,vx=210,_x=211,xx=212,Mx=213,yx=214,al=0,cl=1,ll=2,as=3,ul=4,fl=5,dl=6,hl=7,Vp=0,Sx=1,bx=2,ji=0,Ex=1,wx=2,Tx=3,Ax=4,Cx=5,Rx=6,Px=7,Gp=300,cs=301,ls=302,pl=303,ml=304,Ia=306,gl=1e3,ni=1001,vl=1002,In=1003,Lx=1004,wo=1005,Mn=1006,fc=1007,hr=1008,Pi=1009,Wp=1010,Xp=1011,eo=1012,Eu=1013,gr=1014,Ai=1015,vr=1016,wu=1017,Tu=1018,us=1020,Yp=35902,qp=1021,jp=1022,Dn=1023,$p=1024,Kp=1025,is=1026,fs=1027,Zp=1028,Au=1029,Jp=1030,Cu=1031,Ru=1033,fa=33776,da=33777,ha=33778,pa=33779,_l=35840,xl=35841,Ml=35842,yl=35843,Sl=36196,bl=37492,El=37496,wl=37808,Tl=37809,Al=37810,Cl=37811,Rl=37812,Pl=37813,Ll=37814,Dl=37815,Il=37816,Ul=37817,Nl=37818,Fl=37819,Ol=37820,kl=37821,ma=36492,Bl=36494,zl=36495,Qp=36283,Hl=36284,Vl=36285,Gl=36286,Dx=3200,Ix=3201,Ux=0,Nx=1,Gi="",Hn="srgb",ms="srgb-linear",Ua="linear",yt="srgb",Lr=7680,yd=519,Fx=512,Ox=513,kx=514,em=515,Bx=516,zx=517,Hx=518,Vx=519,Sd=35044,bd="300 es",Ci=2e3,ba=2001;class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ga=Math.PI/180,Wl=180/Math.PI;function so(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function pn(n,e,t){return Math.max(e,Math.min(t,n))}function Gx(n,e){return(n%e+e)%e}function dc(n,e,t){return(1-t)*n+t*e}function Rs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class vt{constructor(e=0,t=0){vt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qe{constructor(e,t,i,r,s,o,a,c,l){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=r[0],m=r[3],f=r[6],v=r[1],y=r[4],x=r[7],L=r[2],T=r[5],A=r[8];return s[0]=o*_+a*v+c*L,s[3]=o*m+a*y+c*T,s[6]=o*f+a*x+c*A,s[1]=l*_+u*v+h*L,s[4]=l*m+u*y+h*T,s[7]=l*f+u*x+h*A,s[2]=d*_+p*v+g*L,s[5]=d*m+p*y+g*T,s[8]=d*f+p*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,p=l*s-o*c,g=t*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*l-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hc.makeScale(e,t)),this}rotate(e){return this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hc=new Qe;function tm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wx(){const n=Ea("canvas");return n.style.display="block",n}const Ed={};function ks(n){n in Ed||(Ed[n]=!0,console.warn(n))}function Xx(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Yx(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qx(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const dt={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(n.r=Ri(n.r),n.g=Ri(n.g),n.b=Ri(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(n.r=rs(n.r),n.g=rs(n.g),n.b=rs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gi?Ua:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const wd=[.64,.33,.3,.6,.15,.06],Td=[.2126,.7152,.0722],Ad=[.3127,.329],Cd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[ms]:{primaries:wd,whitePoint:Ad,transfer:Ua,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:Td,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:wd,whitePoint:Ad,transfer:yt,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:Td,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}});let Dr;class jx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Dr===void 0&&(Dr=Ea("canvas")),Dr.width=e.width,Dr.height=e.height;const i=Dr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Dr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ea("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ri(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $x=0;class nm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=so(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pc(r[o].image)):s.push(pc(r[o]))}else s=pc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kx=0;class mn extends gs{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,i=ni,r=ni,s=Mn,o=hr,a=Dn,c=Pi,l=mn.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=so(),this.name="",this.source=new nm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gl:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gl:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Gp;mn.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,t=0,i=0,r=1){Rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(p+1)/2,L=(f+1)/2,T=(u+d)/4,A=(h+_)/4,R=(g+m)/4;return y>x&&y>L?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=A/i):x>L?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=T/r,s=R/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=A/s,r=R/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zx extends gs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new mn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new nm(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _r extends Zx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class im extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jx extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oo{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3];const d=s[o+0],p=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==d||l!==p||u!==g){let m=1-a;const f=c*d+l*p+u*g+h*_,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const L=Math.sqrt(y),T=Math.atan2(L,f*v);m=Math.sin(m*T)/L,a=Math.sin(a*T)/L}const x=a*v;if(c=c*m+d*x,l=l*m+p*x,u=u*m+g*x,h=h*m+_*x,m===1-a){const L=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=L,l*=L,u*=L,h*=L}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-a*p,e[t+2]=l*g+u*p+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),d=c(i/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,i=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mc=new k,Pd=new oo;class ao{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(s,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Ao.subVectors(this.max,Ps),Ir.subVectors(e.a,Ps),Ur.subVectors(e.b,Ps),Nr.subVectors(e.c,Ps),Fi.subVectors(Ur,Ir),Oi.subVectors(Nr,Ur),nr.subVectors(Ir,Nr);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-nr.z,nr.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,nr.z,0,-nr.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-nr.y,nr.x,0];return!gc(t,Ir,Ur,Nr,Ao)||(t=[1,0,0,0,1,0,0,0,1],!gc(t,Ir,Ur,Nr,Ao))?!1:(Co.crossVectors(Fi,Oi),t=[Co.x,Co.y,Co.z],gc(t,Ir,Ur,Nr,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const vi=[new k,new k,new k,new k,new k,new k,new k,new k],Kn=new k,To=new ao,Ir=new k,Ur=new k,Nr=new k,Fi=new k,Oi=new k,nr=new k,Ps=new k,Ao=new k,Co=new k,ir=new k;function gc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ir.fromArray(n,s);const a=r.x*Math.abs(ir.x)+r.y*Math.abs(ir.y)+r.z*Math.abs(ir.z),c=e.dot(ir),l=t.dot(ir),u=i.dot(ir);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Qx=new ao,Ls=new k,vc=new k;class Na{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Qx.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);const t=Ls.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ls,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(vc)),this.expandByPoint(Ls.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new k,_c=new k,Ro=new k,ki=new k,xc=new k,Po=new k,Mc=new k;class rm{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_c.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(_c);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ro),a=ki.dot(this.direction),c=-ki.dot(Ro),l=ki.lengthSq(),u=Math.abs(1-o*o);let h,d,p,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(_c).addScaledVector(Ro,d),p}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const i=_i.dot(this.direction),r=_i.dot(_i)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,r,s){xc.subVectors(t,e),Po.subVectors(i,e),Mc.crossVectors(xc,Po);let o=this.direction.dot(Mc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);const c=a*this.direction.dot(Po.crossVectors(ki,Po));if(c<0)return null;const l=a*this.direction.dot(xc.cross(ki));if(l<0||c+l>o)return null;const u=-a*ki.dot(Mc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot{constructor(e,t,i,r,s,o,a,c,l,u,h,d,p,g,_,m){Ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,d,p,g,_,m)}set(e,t,i,r,s,o,a,c,l,u,h,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Fr.setFromMatrixColumn(e,0).length(),s=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,p=c*h,g=l*u,_=l*h;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,p=c*h,g=l*u,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eM,e,tM)}lookAt(e,t,i){const r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Bi.crossVectors(i,Rn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Bi.crossVectors(i,Rn)),Bi.normalize(),Lo.crossVectors(Rn,Bi),r[0]=Bi.x,r[4]=Lo.x,r[8]=Rn.x,r[1]=Bi.y,r[5]=Lo.y,r[9]=Rn.y,r[2]=Bi.z,r[6]=Lo.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],v=i[3],y=i[7],x=i[11],L=i[15],T=r[0],A=r[4],R=r[8],b=r[12],S=r[1],P=r[5],G=r[9],H=r[13],X=r[2],j=r[6],V=r[10],K=r[14],C=r[3],W=r[7],se=r[11],le=r[15];return s[0]=o*T+a*S+c*X+l*C,s[4]=o*A+a*P+c*j+l*W,s[8]=o*R+a*G+c*V+l*se,s[12]=o*b+a*H+c*K+l*le,s[1]=u*T+h*S+d*X+p*C,s[5]=u*A+h*P+d*j+p*W,s[9]=u*R+h*G+d*V+p*se,s[13]=u*b+h*H+d*K+p*le,s[2]=g*T+_*S+m*X+f*C,s[6]=g*A+_*P+m*j+f*W,s[10]=g*R+_*G+m*V+f*se,s[14]=g*b+_*H+m*K+f*le,s[3]=v*T+y*S+x*X+L*C,s[7]=v*A+y*P+x*j+L*W,s[11]=v*R+y*G+x*V+L*se,s[15]=v*b+y*H+x*K+L*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+s*c*h-r*l*h-s*a*d+i*l*d+r*a*p-i*c*p)+_*(+t*c*p-t*l*d+s*o*d-r*o*p+r*l*u-s*c*u)+m*(+t*l*h-t*a*p-s*o*h+i*o*p+s*a*u-i*l*u)+f*(-r*a*u-t*c*h+t*a*d+r*o*h-i*o*d+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],v=h*m*l-_*d*l+_*c*p-a*m*p-h*c*f+a*d*f,y=g*d*l-u*m*l-g*c*p+o*m*p+u*c*f-o*d*f,x=u*_*l-g*h*l+g*a*p-o*_*p-u*a*f+o*h*f,L=g*h*c-u*_*c-g*a*d+o*_*d+u*a*m-o*h*m,T=t*v+i*y+r*x+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=v*A,e[1]=(_*d*s-h*m*s-_*r*p+i*m*p+h*r*f-i*d*f)*A,e[2]=(a*m*s-_*c*s+_*r*l-i*m*l-a*r*f+i*c*f)*A,e[3]=(h*c*s-a*d*s-h*r*l+i*d*l+a*r*p-i*c*p)*A,e[4]=y*A,e[5]=(u*m*s-g*d*s+g*r*p-t*m*p-u*r*f+t*d*f)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*f-t*c*f)*A,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*p+t*c*p)*A,e[8]=x*A,e[9]=(g*h*s-u*_*s-g*i*p+t*_*p+u*i*f-t*h*f)*A,e[10]=(o*_*s-g*a*s+g*i*l-t*_*l-o*i*f+t*a*f)*A,e[11]=(u*a*s-o*h*s-u*i*l+t*h*l+o*i*p-t*a*p)*A,e[12]=L*A,e[13]=(u*_*r-g*h*r+g*i*d-t*_*d-u*i*m+t*h*m)*A,e[14]=(g*a*r-o*_*r-g*i*c+t*_*c+o*i*m-t*a*m)*A,e[15]=(o*h*r-u*a*r+u*i*c-t*h*c-o*i*d+t*a*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,p=s*u,g=s*h,_=o*u,m=o*h,f=a*h,v=c*l,y=c*u,x=c*h,L=i.x,T=i.y,A=i.z;return r[0]=(1-(_+f))*L,r[1]=(p+x)*L,r[2]=(g-y)*L,r[3]=0,r[4]=(p-x)*T,r[5]=(1-(d+f))*T,r[6]=(m+v)*T,r[7]=0,r[8]=(g+y)*A,r[9]=(m-v)*A,r[10]=(1-(d+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Fr.set(r[0],r[1],r[2]).length();const o=Fr.set(r[4],r[5],r[6]).length(),a=Fr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Zn.copy(this);const l=1/s,u=1/o,h=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Ci){const c=this.elements,l=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r);let p,g;if(a===Ci)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ba)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ci){const c=this.elements,l=1/(t-e),u=1/(i-r),h=1/(o-s),d=(t+e)*l,p=(i+r)*u;let g,_;if(a===Ci)g=(o+s)*h,_=-2*h;else if(a===ba)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Fr=new k,Zn=new Ot,eM=new k(0,0,0),tM=new k(1,1,1),Bi=new k,Lo=new k,Rn=new k,Ld=new Ot,Dd=new oo;class Li{constructor(e=0,t=0,i=0,r=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ld,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class sm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nM=0;const Id=new k,Or=new oo,xi=new Ot,Do=new k,Ds=new k,iM=new k,rM=new oo,Ud=new k(1,0,0),Nd=new k(0,1,0),Fd=new k(0,0,1),Od={type:"added"},sM={type:"removed"},kr={type:"childadded",child:null},yc={type:"childremoved",child:null};class Sn extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const e=new k,t=new Li,i=new oo,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Qe}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Ud,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(Fd,e)}translateOnAxis(e,t){return Id.copy(e).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ud,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(Fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Do.copy(e):Do.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ds,Do,this.up):xi.lookAt(Do,Ds,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),Or.setFromRotationMatrix(xi),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),kr.child=e,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sM),yc.child=e,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,iM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,rM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Sn.DEFAULT_UP=new k(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new k,Mi=new k,Sc=new k,yi=new k,Br=new k,zr=new k,kd=new k,bc=new k,Ec=new k,wc=new k,Tc=new Rt,Ac=new Rt,Cc=new Rt;class Gn{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Jn.subVectors(e,t),r.cross(Jn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Jn.subVectors(r,t),Mi.subVectors(i,t),Sc.subVectors(e,t);const o=Jn.dot(Jn),a=Jn.dot(Mi),c=Jn.dot(Sc),l=Mi.dot(Mi),u=Mi.dot(Sc),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Tc.setScalar(0),Ac.setScalar(0),Cc.setScalar(0),Tc.fromBufferAttribute(e,t),Ac.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Tc,s.x),o.addScaledVector(Ac,s.y),o.addScaledVector(Cc,s.z),o}static isFrontFacing(e,t,i,r){return Jn.subVectors(i,t),Mi.subVectors(e,t),Jn.cross(Mi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Jn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Gn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Br.subVectors(r,i),zr.subVectors(s,i),bc.subVectors(e,i);const c=Br.dot(bc),l=zr.dot(bc);if(c<=0&&l<=0)return t.copy(i);Ec.subVectors(e,r);const u=Br.dot(Ec),h=zr.dot(Ec);if(u>=0&&h<=u)return t.copy(r);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Br,o);wc.subVectors(e,s);const p=Br.dot(wc),g=zr.dot(wc);if(g>=0&&p<=g)return t.copy(s);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(zr,a);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return kd.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(kd,a);const f=1/(m+_+d);return o=_*f,a=d*f,t.copy(i).addScaledVector(Br,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Io={h:0,s:0,l:0};function Rc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=Gx(e,1),t=pn(t,0,1),i=pn(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Rc(o,s,e+1/3),this.g=Rc(o,s,e),this.b=Rc(o,s,e-1/3)}return dt.toWorkingColorSpace(this,r),this}setStyle(e,t=Hn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){const i=om[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return dt.fromWorkingColorSpace(ln.copy(this),e),Math.round(pn(ln.r*255,0,255))*65536+Math.round(pn(ln.g*255,0,255))*256+Math.round(pn(ln.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(ln.copy(this),t);const i=ln.r,r=ln.g,s=ln.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Hn){dt.fromWorkingColorSpace(ln.copy(this),e);const t=ln.r,i=ln.g,r=ln.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Io);const i=dc(zi.h,Io.h,t),r=dc(zi.s,Io.s,t),s=dc(zi.l,Io.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Xe;Xe.NAMES=om;let oM=0;class co extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=so(),this.name="",this.blending=ns,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=ol,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sl&&(i.blendSrc=this.blendSrc),this.blendDst!==ol&&(i.blendDst=this.blendDst),this.blendEquation!==fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pu extends co{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wi=aM();function aM(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,r[c]=24,r[c|256]=24):(i[c]=31744,i[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function cM(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=pn(n,-65504,65504),wi.floatView[0]=n;const e=wi.uint32View[0],t=e>>23&511;return wi.baseTable[t]+((e&8388607)>>wi.shiftTable[t])}function lM(n){const e=n>>10;return wi.uint32View[0]=wi.mantissaTable[wi.offsetTable[e]+(n&1023)]+wi.exponentTable[e],wi.floatView[0]}const Bd={toHalfFloat:cM,fromHalfFloat:lM},Bt=new k,Uo=new vt;class Xn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sd,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Rs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rs(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rs(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rs(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array),r=xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array),r=xn(r,this.array),s=xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sd&&(e.usage=this.usage),e}}class am extends Xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class cm extends Xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ht extends Xn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let uM=0;const Bn=new Ot,Pc=new Sn,Hr=new k,Pn=new ao,Is=new ao,Jt=new k;class un extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tm(e)?cm:am)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ao);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Na);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Pn.min,Is.min),Pn.expandByPoint(Jt),Jt.addVectors(Pn.max,Is.max),Pn.expandByPoint(Jt)):(Pn.expandByPoint(Is.min),Pn.expandByPoint(Is.max))}Pn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Jt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Jt.fromBufferAttribute(a,l),c&&(Hr.fromBufferAttribute(e,l),Jt.add(Hr)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new k,c[R]=new k;const l=new k,u=new k,h=new k,d=new vt,p=new vt,g=new vt,_=new k,m=new k;function f(R,b,S){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,S),u.sub(l),h.sub(l),p.sub(d),g.sub(d);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),a[R].add(_),a[b].add(_),a[S].add(_),c[R].add(m),c[b].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,b=v.length;R<b;++R){const S=v[R],P=S.start,G=S.count;for(let H=P,X=P+G;H<X;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const y=new k,x=new k,L=new k,T=new k;function A(R){L.fromBufferAttribute(r,R),T.copy(L);const b=a[R];y.copy(b),y.sub(L.multiplyScalar(L.dot(b))).normalize(),x.crossVectors(T,b);const P=x.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,b=v.length;R<b;++R){const S=v[R],P=S.start,G=S.count;for(let H=P,X=P+G;H<X;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new k,s=new k,o=new k,a=new k,c=new k,l=new k,u=new k,h=new k;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new Xn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new un,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],h=s[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zd=new Ot,rr=new rm,No=new Na,Hd=new k,Fo=new k,Oo=new k,ko=new k,Lc=new k,Bo=new k,Vd=new k,zo=new k;class Wn extends Sn{constructor(e=new un,t=new Pu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Bo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(Lc.fromBufferAttribute(h,e),o?Bo.addScaledVector(Lc,u):Bo.addScaledVector(Lc.sub(t),u))}t.add(Bo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),rr.copy(e.ray).recast(e.near),!(No.containsPoint(rr.origin)===!1&&(rr.intersectSphere(No,Hd)===null||rr.origin.distanceToSquared(Hd)>(e.far-e.near)**2))&&(zd.copy(s).invert(),rr.copy(e.ray).applyMatrix4(zd),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,L=y;x<L;x+=3){const T=a.getX(x),A=a.getX(x+1),R=a.getX(x+2);r=Ho(this,f,e,i,l,u,h,T,A,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);r=Ho(this,o,e,i,l,u,h,v,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,L=y;x<L;x+=3){const T=x,A=x+1,R=x+2;r=Ho(this,f,e,i,l,u,h,T,A,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=m,y=m+1,x=m+2;r=Ho(this,o,e,i,l,u,h,v,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function fM(n,e,t,i,r,s,o,a){let c;if(e.side===yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===$i,a),c===null)return null;zo.copy(a),zo.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(zo);return l<t.near||l>t.far?null:{distance:l,point:zo.clone(),object:n}}function Ho(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Fo),n.getVertexPosition(c,Oo),n.getVertexPosition(l,ko);const u=fM(n,e,t,i,Fo,Oo,ko,Vd);if(u){const h=new k;Gn.getBarycoord(Vd,Fo,Oo,ko,h),r&&(u.uv=Gn.getInterpolatedAttribute(r,a,c,l,h,new vt)),s&&(u.uv1=Gn.getInterpolatedAttribute(s,a,c,l,h,new vt)),o&&(u.normal=Gn.getInterpolatedAttribute(o,a,c,l,h,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new k,materialIndex:0};Gn.getNormal(Fo,Oo,ko,d.normal),u.face=d,u.barycoord=h}return u}class lo extends un{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(h,2));function g(_,m,f,v,y,x,L,T,A,R,b){const S=x/A,P=L/R,G=x/2,H=L/2,X=T/2,j=A+1,V=R+1;let K=0,C=0;const W=new k;for(let se=0;se<V;se++){const le=se*P-H;for(let Le=0;Le<j;Le++){const ke=Le*S-G;W[_]=ke*v,W[m]=le*y,W[f]=X,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[f]=T>0?1:-1,u.push(W.x,W.y,W.z),h.push(Le/A),h.push(1-se/R),K+=1}}for(let se=0;se<R;se++)for(let le=0;le<A;le++){const Le=d+le+j*se,ke=d+le+j*(se+1),Q=d+(le+1)+j*(se+1),de=d+(le+1)+j*se;c.push(Le,ke,de),c.push(ke,Q,de),C+=6}a.addGroup(p,C,b),p+=C,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ds(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function hn(n){const e={};for(let t=0;t<n.length;t++){const i=ds(n[t]);for(const r in i)e[r]=i[r]}return e}function dM(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const hM={clone:ds,merge:hn};var pM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends co{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pM,this.fragmentShader=mM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=dM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class um extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new k,Gd=new vt,Wd=new vt;class Vn extends um{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wl*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Wd),t.subVectors(Wd,Gd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ga*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vr=-90,Gr=1;class gM extends Sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vn(Vr,Gr,e,t);r.layers=this.layers,this.add(r);const s=new Vn(Vr,Gr,e,t);s.layers=this.layers,this.add(s);const o=new Vn(Vr,Gr,e,t);o.layers=this.layers,this.add(o);const a=new Vn(Vr,Gr,e,t);a.layers=this.layers,this.add(a);const c=new Vn(Vr,Gr,e,t);c.layers=this.layers,this.add(c);const l=new Vn(Vr,Gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class fm extends mn{constructor(e,t,i,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:cs,super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vM extends _r{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new fm(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new lo(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:qi});s.uniforms.tEquirect.value=t;const o=new Wn(r,s),a=t.minFilter;return t.minFilter===hr&&(t.minFilter=Mn),new gM(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Dc=new k,_M=new k,xM=new Qe;class lr{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Dc.subVectors(i,t).cross(_M.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Dc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||xM.getNormalMatrix(e),r=this.coplanarPoint(Dc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const sr=new Na,Vo=new k;class dm{constructor(e=new lr,t=new lr,i=new lr,r=new lr,s=new lr,o=new lr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],d=r[7],p=r[8],g=r[9],_=r[10],m=r[11],f=r[12],v=r[13],y=r[14],x=r[15];if(i[0].setComponents(c-s,d-l,m-p,x-f).normalize(),i[1].setComponents(c+s,d+l,m+p,x+f).normalize(),i[2].setComponents(c+o,d+u,m+g,x+v).normalize(),i[3].setComponents(c-o,d-u,m-g,x-v).normalize(),i[4].setComponents(c-a,d-h,m-_,x-y).normalize(),t===Ci)i[5].setComponents(c+a,d+h,m+_,x+y).normalize();else if(t===ba)i[5].setComponents(a,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Vo.x=r.normal.x>0?e.max.x:e.min.x,Vo.y=r.normal.y>0?e.max.y:e.min.y,Vo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function MM(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}class hs extends un{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const v=f*d-o;for(let y=0;y<l;y++){const x=y*h-s;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){const y=v+l*f,x=v+l*(f+1),L=v+1+l*(f+1),T=v+1+l*f;p.push(y,x,T),p.push(x,L,T)}this.setIndex(p),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.width,e.height,e.widthSegments,e.heightSegments)}}var yM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,SM=`#ifdef USE_ALPHAHASH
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
#endif`,bM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,EM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,TM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,AM=`#ifdef USE_AOMAP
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
#endif`,CM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,RM=`#ifdef USE_BATCHING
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
#endif`,PM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,DM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,IM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,UM=`#ifdef USE_IRIDESCENCE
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
#endif`,NM=`#ifdef USE_BUMPMAP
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
#endif`,FM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,HM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,VM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,GM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,WM=`#define PI 3.141592653589793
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
} // validated`,XM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,YM=`vec3 transformedNormal = objectNormal;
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
#endif`,qM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$M=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,KM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ZM="gl_FragColor = linearToOutputTexel( gl_FragColor );",JM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,QM=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ay=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cy=`#ifdef USE_GRADIENTMAP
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
}`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dy=`uniform bool receiveShadow;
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
#endif`,hy=`#ifdef USE_ENVMAP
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
#endif`,py=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_y=`PhysicalMaterial material;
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
#endif`,xy=`struct PhysicalMaterial {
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
}`,My=`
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
#endif`,yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,by=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ey=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ry=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Py=`#if defined( USE_POINTS_UV )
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
#endif`,Ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`#ifdef USE_MORPHTARGETS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,By=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sS=`float getShadowMask() {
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
}`,oS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aS=`#ifdef USE_SKINNING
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
#endif`,cS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lS=`#ifdef USE_SKINNING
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
#endif`,uS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pS=`#ifdef USE_TRANSMISSION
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
#endif`,mS=`#ifdef USE_TRANSMISSION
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
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const MS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yS=`uniform sampler2D t2D;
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
}`,SS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ES=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TS=`#include <common>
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
}`,AS=`#if DEPTH_PACKING == 3200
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
}`,CS=`#define DISTANCE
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
}`,RS=`#define DISTANCE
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DS=`uniform float scale;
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
}`,IS=`uniform vec3 diffuse;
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
}`,US=`#include <common>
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
}`,NS=`uniform vec3 diffuse;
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
}`,FS=`#define LAMBERT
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
}`,OS=`#define LAMBERT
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
}`,kS=`#define MATCAP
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
}`,BS=`#define MATCAP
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
}`,zS=`#define NORMAL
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
}`,HS=`#define NORMAL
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
}`,VS=`#define PHONG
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
}`,GS=`#define PHONG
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
}`,WS=`#define STANDARD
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
}`,XS=`#define STANDARD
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
}`,YS=`#define TOON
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
}`,qS=`#define TOON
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
}`,jS=`uniform float size;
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
}`,$S=`uniform vec3 diffuse;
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
}`,KS=`#include <common>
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
}`,ZS=`uniform vec3 color;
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
}`,JS=`uniform float rotation;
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
}`,QS=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:yM,alphahash_pars_fragment:SM,alphamap_fragment:bM,alphamap_pars_fragment:EM,alphatest_fragment:wM,alphatest_pars_fragment:TM,aomap_fragment:AM,aomap_pars_fragment:CM,batching_pars_vertex:RM,batching_vertex:PM,begin_vertex:LM,beginnormal_vertex:DM,bsdfs:IM,iridescence_fragment:UM,bumpmap_pars_fragment:NM,clipping_planes_fragment:FM,clipping_planes_pars_fragment:OM,clipping_planes_pars_vertex:kM,clipping_planes_vertex:BM,color_fragment:zM,color_pars_fragment:HM,color_pars_vertex:VM,color_vertex:GM,common:WM,cube_uv_reflection_fragment:XM,defaultnormal_vertex:YM,displacementmap_pars_vertex:qM,displacementmap_vertex:jM,emissivemap_fragment:$M,emissivemap_pars_fragment:KM,colorspace_fragment:ZM,colorspace_pars_fragment:JM,envmap_fragment:QM,envmap_common_pars_fragment:ey,envmap_pars_fragment:ty,envmap_pars_vertex:ny,envmap_physical_pars_fragment:hy,envmap_vertex:iy,fog_vertex:ry,fog_pars_vertex:sy,fog_fragment:oy,fog_pars_fragment:ay,gradientmap_pars_fragment:cy,lightmap_pars_fragment:ly,lights_lambert_fragment:uy,lights_lambert_pars_fragment:fy,lights_pars_begin:dy,lights_toon_fragment:py,lights_toon_pars_fragment:my,lights_phong_fragment:gy,lights_phong_pars_fragment:vy,lights_physical_fragment:_y,lights_physical_pars_fragment:xy,lights_fragment_begin:My,lights_fragment_maps:yy,lights_fragment_end:Sy,logdepthbuf_fragment:by,logdepthbuf_pars_fragment:Ey,logdepthbuf_pars_vertex:wy,logdepthbuf_vertex:Ty,map_fragment:Ay,map_pars_fragment:Cy,map_particle_fragment:Ry,map_particle_pars_fragment:Py,metalnessmap_fragment:Ly,metalnessmap_pars_fragment:Dy,morphinstance_vertex:Iy,morphcolor_vertex:Uy,morphnormal_vertex:Ny,morphtarget_pars_vertex:Fy,morphtarget_vertex:Oy,normal_fragment_begin:ky,normal_fragment_maps:By,normal_pars_fragment:zy,normal_pars_vertex:Hy,normal_vertex:Vy,normalmap_pars_fragment:Gy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:Xy,clearcoat_pars_fragment:Yy,iridescence_pars_fragment:qy,opaque_fragment:jy,packing:$y,premultiplied_alpha_fragment:Ky,project_vertex:Zy,dithering_fragment:Jy,dithering_pars_fragment:Qy,roughnessmap_fragment:eS,roughnessmap_pars_fragment:tS,shadowmap_pars_fragment:nS,shadowmap_pars_vertex:iS,shadowmap_vertex:rS,shadowmask_pars_fragment:sS,skinbase_vertex:oS,skinning_pars_vertex:aS,skinning_vertex:cS,skinnormal_vertex:lS,specularmap_fragment:uS,specularmap_pars_fragment:fS,tonemapping_fragment:dS,tonemapping_pars_fragment:hS,transmission_fragment:pS,transmission_pars_fragment:mS,uv_pars_fragment:gS,uv_pars_vertex:vS,uv_vertex:_S,worldpos_vertex:xS,background_vert:MS,background_frag:yS,backgroundCube_vert:SS,backgroundCube_frag:bS,cube_vert:ES,cube_frag:wS,depth_vert:TS,depth_frag:AS,distanceRGBA_vert:CS,distanceRGBA_frag:RS,equirect_vert:PS,equirect_frag:LS,linedashed_vert:DS,linedashed_frag:IS,meshbasic_vert:US,meshbasic_frag:NS,meshlambert_vert:FS,meshlambert_frag:OS,meshmatcap_vert:kS,meshmatcap_frag:BS,meshnormal_vert:zS,meshnormal_frag:HS,meshphong_vert:VS,meshphong_frag:GS,meshphysical_vert:WS,meshphysical_frag:XS,meshtoon_vert:YS,meshtoon_frag:qS,points_vert:jS,points_frag:$S,shadow_vert:KS,shadow_frag:ZS,sprite_vert:JS,sprite_frag:QS},Se={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ui={basic:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:hn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:hn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:hn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:hn([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:hn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:hn([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:hn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:hn([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:hn([Se.common,Se.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:hn([Se.lights,Se.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ui.physical={uniforms:hn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Go={r:0,b:0,g:0},or=new Li,eb=new Ot;function tb(n,e,t,i,r,s,o){const a=new Xe(0);let c=s===!0?0:1,l,u,h=null,d=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function _(v){let y=!1;const x=g(v);x===null?f(a,c):x&&x.isColor&&(f(x,1),y=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===Ia)?(u===void 0&&(u=new Wn(new lo(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ds(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),or.copy(y.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(eb.makeRotationFromEuler(or)),u.material.toneMapped=dt.getTransfer(x.colorSpace)!==yt,(h!==x||d!==x.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,p=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Wn(new hs(2,2),new fi({name:"BackgroundMaterial",uniforms:ds(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,y){v.getRGB(Go,lm(n)),i.buffers.color.setClear(Go.r,Go.g,Go.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:_,addToRenderList:m}}function nb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(S,P,G,H,X){let j=!1;const V=h(H,G,P);s!==V&&(s=V,l(s.object)),j=p(S,H,G,X),j&&g(S,H,G,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,x(S,P,G,H),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,P,G){const H=G.wireframe===!0;let X=i[S.id];X===void 0&&(X={},i[S.id]=X);let j=X[P.id];j===void 0&&(j={},X[P.id]=j);let V=j[H];return V===void 0&&(V=d(c()),j[H]=V),V}function d(S){const P=[],G=[],H=[];for(let X=0;X<t;X++)P[X]=0,G[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:G,attributeDivisors:H,object:S,attributes:{},index:null}}function p(S,P,G,H){const X=s.attributes,j=P.attributes;let V=0;const K=G.getAttributes();for(const C in K)if(K[C].location>=0){const se=X[C];let le=j[C];if(le===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),se===void 0||se.attribute!==le||le&&se.data!==le.data)return!0;V++}return s.attributesNum!==V||s.index!==H}function g(S,P,G,H){const X={},j=P.attributes;let V=0;const K=G.getAttributes();for(const C in K)if(K[C].location>=0){let se=j[C];se===void 0&&(C==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),C==="instanceColor"&&S.instanceColor&&(se=S.instanceColor));const le={};le.attribute=se,se&&se.data&&(le.data=se.data),X[C]=le,V++}s.attributes=X,s.attributesNum=V,s.index=H}function _(){const S=s.newAttributes;for(let P=0,G=S.length;P<G;P++)S[P]=0}function m(S){f(S,0)}function f(S,P){const G=s.newAttributes,H=s.enabledAttributes,X=s.attributeDivisors;G[S]=1,H[S]===0&&(n.enableVertexAttribArray(S),H[S]=1),X[S]!==P&&(n.vertexAttribDivisor(S,P),X[S]=P)}function v(){const S=s.newAttributes,P=s.enabledAttributes;for(let G=0,H=P.length;G<H;G++)P[G]!==S[G]&&(n.disableVertexAttribArray(G),P[G]=0)}function y(S,P,G,H,X,j,V){V===!0?n.vertexAttribIPointer(S,P,G,X,j):n.vertexAttribPointer(S,P,G,H,X,j)}function x(S,P,G,H){_();const X=H.attributes,j=G.getAttributes(),V=P.defaultAttributeValues;for(const K in j){const C=j[K];if(C.location>=0){let W=X[K];if(W===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){const se=W.normalized,le=W.itemSize,Le=e.get(W);if(Le===void 0)continue;const ke=Le.buffer,Q=Le.type,de=Le.bytesPerElement,De=Q===n.INT||Q===n.UNSIGNED_INT||W.gpuType===Eu;if(W.isInterleavedBufferAttribute){const _e=W.data,He=_e.stride,B=W.offset;if(_e.isInstancedInterleavedBuffer){for(let re=0;re<C.locationSize;re++)f(C.location+re,_e.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let re=0;re<C.locationSize;re++)m(C.location+re);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let re=0;re<C.locationSize;re++)y(C.location+re,le/C.locationSize,Q,se,He*de,(B+le/C.locationSize*re)*de,De)}else{if(W.isInstancedBufferAttribute){for(let _e=0;_e<C.locationSize;_e++)f(C.location+_e,W.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let _e=0;_e<C.locationSize;_e++)m(C.location+_e);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let _e=0;_e<C.locationSize;_e++)y(C.location+_e,le/C.locationSize,Q,se,le*de,le/C.locationSize*_e*de,De)}}else if(V!==void 0){const se=V[K];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(C.location,se);break;case 3:n.vertexAttrib3fv(C.location,se);break;case 4:n.vertexAttrib4fv(C.location,se);break;default:n.vertexAttrib1fv(C.location,se)}}}}v()}function L(){R();for(const S in i){const P=i[S];for(const G in P){const H=P[G];for(const X in H)u(H[X].object),delete H[X];delete P[G]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const G in P){const H=P[G];for(const X in H)u(H[X].object),delete H[X];delete P[G]}delete i[S.id]}function A(S){for(const P in i){const G=i[P];if(G[S.id]===void 0)continue;const H=G[S.id];for(const X in H)u(H[X].object),delete H[X];delete G[S.id]}}function R(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function ib(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function c(l,u,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function rb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Dn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Pi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ai&&!R)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:L,maxSamples:T}}function sb(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new lr,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const v=s?0:i,y=v*4;let x=f.clippingState||null;c.value=x,x=u(g,d,y,p);for(let L=0;L!==y;++L)x[L]=t[L];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,x=p;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function ob(n){let e=new WeakMap;function t(o,a){return a===pl?o.mapping=cs:a===ml&&(o.mapping=ls),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===pl||a===ml)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new vM(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class ab extends um{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Zr=4,Xd=[.125,.215,.35,.446,.526,.582],dr=20,Ic=new ab,Yd=new Xe;let Uc=null,Nc=0,Fc=0,Oc=!1;const ur=(1+Math.sqrt(5))/2,Wr=1/ur,qd=[new k(-ur,Wr,0),new k(ur,Wr,0),new k(-Wr,0,ur),new k(Wr,0,ur),new k(0,ur,-Wr),new k(0,ur,Wr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class jd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uc,Nc,Fc),this._renderer.xr.enabled=Oc,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:vr,format:Dn,colorSpace:ms,depthBuffer:!1},r=$d(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$d(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cb(s)),this._blurMaterial=lb(s,e,t)}return r}_compileMaterial(e){const t=new Wn(this._lodPlanes[0],e);this._renderer.compile(t,Ic)}_sceneToCubeUV(e,t,i,r){const a=new Vn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Yd),u.toneMapping=ji,u.autoClear=!1;const p=new Pu({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new Wn(new lo,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Yd),_=!0);for(let f=0;f<6;f++){const v=f%3;v===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):v===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const y=this._cubeSize;Wo(r,v*y,f>2?y:0,y,y),u.setRenderTarget(r),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===cs||e.mapping===ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Wn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Wo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ic)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qd[(r-s-1)%qd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Wn(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*dr-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):dr;m>dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${dr}`);const f=[];let v=0;for(let A=0;A<dr;++A){const R=A/_,b=Math.exp(-R*R/2);f.push(b),A===0?v+=b:A<m&&(v+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const x=this._sizeLods[r],L=3*x*(r>y-Zr?r-y+Zr:0),T=4*(this._cubeSize-x);Wo(t,L,T,3*x,2*x),c.setRenderTarget(t),c.render(h,Ic)}}function cb(n){const e=[],t=[],i=[];let r=n;const s=n-Zr+1+Xd.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Zr?c=Xd[o-n+Zr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*p),y=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,R=T>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(b,_*g*T),y.set(d,m*g*T);const S=[T,T,T,T,T,T];x.set(S,f*g*T)}const L=new un;L.setAttribute("position",new Xn(v,_)),L.setAttribute("uv",new Xn(y,m)),L.setAttribute("faceIndex",new Xn(x,f)),e.push(L),r>Zr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $d(n,e,t){const i=new _r(n,e,t);return i.texture.mapping=Ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function lb(n,e,t){const i=new Float32Array(dr),r=new k(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Kd(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Zd(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function ub(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===pl||c===ml,u=c===cs||c===ls;if(l||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new jd(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new jd(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function fb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function db(n,e,t,i){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],n.ARRAY_BUFFER)}}function l(h){const d=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let y=0,x=v.length;y<x;y+=3){const L=v[y+0],T=v[y+1],A=v[y+2];d.push(L,T,T,A,A,L)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const L=y+0,T=y+1,A=y+2;d.push(L,T,T,A,A,L)}}else return;const m=new(tm(d)?cm:am)(d,1);m.version=_;const f=s.get(h);f&&e.remove(f),s.set(h,m)}function u(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function hb(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*_[v];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function pb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function mb(n,e,t){const i=new WeakMap,r=new Rt;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,L=1;x>e.maxTextureSize&&(L=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const T=new Float32Array(x*L*4*h),A=new im(T,x,L,h);A.type=Ai,A.needsUpdate=!0;const R=y*4;for(let S=0;S<h;S++){const P=m[S],G=f[S],H=v[S],X=x*L*4*S;for(let j=0;j<P.count;j++){const V=j*R;p===!0&&(r.fromBufferAttribute(P,j),T[X+V+0]=r.x,T[X+V+1]=r.y,T[X+V+2]=r.z,T[X+V+3]=0),g===!0&&(r.fromBufferAttribute(G,j),T[X+V+4]=r.x,T[X+V+5]=r.y,T[X+V+6]=r.z,T[X+V+7]=0),_===!0&&(r.fromBufferAttribute(H,j),T[X+V+8]=r.x,T[X+V+9]=r.y,T[X+V+10]=r.z,T[X+V+11]=H.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new vt(x,L)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function gb(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}class pm extends mn{constructor(e,t,i,r,s,o,a,c,l,u=is){if(u!==is&&u!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===is&&(i=gr),i===void 0&&u===fs&&(i=us),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:In,this.minFilter=c!==void 0?c:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const mm=new mn,Jd=new pm(1,1),gm=new im,vm=new Jx,_m=new fm,Qd=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function vs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Qd[r];if(s===void 0&&(s=new Float32Array(r),Qd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fa(n,e){let t=eh[e];t===void 0&&(t=new Int32Array(e),eh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function vb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _b(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function xb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function Mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function yb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,i))return;ih.set(i),n.uniformMatrix2fv(this.addr,!1,ih),jt(t,i)}}function Sb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,i))return;nh.set(i),n.uniformMatrix3fv(this.addr,!1,nh),jt(t,i)}}function bb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(qt(t,i))return;th.set(i),n.uniformMatrix4fv(this.addr,!1,th),jt(t,i)}}function Eb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Tb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function Cb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Rb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function Lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Db(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Jd.compareFunction=em,s=Jd):s=mm,t.setTexture2D(e||s,r)}function Ib(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||vm,r)}function Ub(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||_m,r)}function Nb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||gm,r)}function Fb(n){switch(n){case 5126:return vb;case 35664:return _b;case 35665:return xb;case 35666:return Mb;case 35674:return yb;case 35675:return Sb;case 35676:return bb;case 5124:case 35670:return Eb;case 35667:case 35671:return wb;case 35668:case 35672:return Tb;case 35669:case 35673:return Ab;case 5125:return Cb;case 36294:return Rb;case 36295:return Pb;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Ib;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Nb}}function Ob(n,e){n.uniform1fv(this.addr,e)}function kb(n,e){const t=vs(e,this.size,2);n.uniform2fv(this.addr,t)}function Bb(n,e){const t=vs(e,this.size,3);n.uniform3fv(this.addr,t)}function zb(n,e){const t=vs(e,this.size,4);n.uniform4fv(this.addr,t)}function Hb(n,e){const t=vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vb(n,e){const t=vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gb(n,e){const t=vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Wb(n,e){n.uniform1iv(this.addr,e)}function Xb(n,e){n.uniform2iv(this.addr,e)}function Yb(n,e){n.uniform3iv(this.addr,e)}function qb(n,e){n.uniform4iv(this.addr,e)}function jb(n,e){n.uniform1uiv(this.addr,e)}function $b(n,e){n.uniform2uiv(this.addr,e)}function Kb(n,e){n.uniform3uiv(this.addr,e)}function Zb(n,e){n.uniform4uiv(this.addr,e)}function Jb(n,e,t){const i=this.cache,r=e.length,s=Fa(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||mm,s[o])}function Qb(n,e,t){const i=this.cache,r=e.length,s=Fa(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||vm,s[o])}function eE(n,e,t){const i=this.cache,r=e.length,s=Fa(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||_m,s[o])}function tE(n,e,t){const i=this.cache,r=e.length,s=Fa(t,r);qt(i,s)||(n.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||gm,s[o])}function nE(n){switch(n){case 5126:return Ob;case 35664:return kb;case 35665:return Bb;case 35666:return zb;case 35674:return Hb;case 35675:return Vb;case 35676:return Gb;case 5124:case 35670:return Wb;case 35667:case 35671:return Xb;case 35668:case 35672:return Yb;case 35669:case 35673:return qb;case 5125:return jb;case 36294:return $b;case 36295:return Kb;case 36296:return Zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Jb;case 35679:case 36299:case 36307:return Qb;case 35680:case 36300:case 36308:case 36293:return eE;case 36289:case 36303:case 36311:case 36292:return tE}}class iE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Fb(t.type)}}class rE{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nE(t.type)}}class sE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const kc=/(\w+)(\])?(\[|\.)?/g;function rh(n,e){n.seq.push(e),n.map[e.id]=e}function oE(n,e,t){const i=n.name,r=i.length;for(kc.lastIndex=0;;){const s=kc.exec(i),o=kc.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){rh(t,l===void 0?new iE(a,n,e):new rE(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new sE(a),rh(t,h)),t=h}}}class va{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);oE(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function sh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const aE=37297;let cE=0;function lE(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const oh=new Qe;function uE(n){dt._getMatrix(oh,dt.workingColorSpace,n);const e=`mat3( ${oh.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ua:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ah(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+lE(n.getShaderSource(e),o)}else return r}function fE(n,e){const t=uE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dE(n,e){let t;switch(e){case Ex:t="Linear";break;case wx:t="Reinhard";break;case Tx:t="Cineon";break;case Ax:t="ACESFilmic";break;case Rx:t="AgX";break;case Px:t="Neutral";break;case Cx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xo=new k;function hE(){dt.getLuminanceCoefficients(Xo);const n=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function mE(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gE(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Bs(n){return n!==""}function ch(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(n){return n.replace(vE,xE)}const _E=new Map;function xE(n,e){let t=tt[e];if(t===void 0){const i=_E.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Xl(t)}const ME=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(n){return n.replace(ME,yE)}function yE(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function SE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ix?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function bE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cs:case ls:e="ENVMAP_TYPE_CUBE";break;case Ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function EE(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ls&&(e="ENVMAP_MODE_REFRACTION"),e}function wE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vp:e="ENVMAP_BLENDING_MULTIPLY";break;case Sx:e="ENVMAP_BLENDING_MIX";break;case bx:e="ENVMAP_BLENDING_ADD";break}return e}function TE(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function AE(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=SE(t),l=bE(t),u=EE(t),h=wE(t),d=TE(t),p=pE(t),g=mE(s),_=r.createProgram();let m,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bs).join(`
`),f.length>0&&(f+=`
`)):(m=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),f=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?tt.tonemapping_pars_fragment:"",t.toneMapping!==ji?dE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,fE("linearToOutputTexel",t.outputColorSpace),hE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),o=Xl(o),o=ch(o,t),o=lh(o,t),a=Xl(a),a=ch(a,t),a=lh(a,t),o=uh(o),a=uh(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=v+m+o,x=v+f+a,L=sh(r,r.VERTEX_SHADER,y),T=sh(r,r.FRAGMENT_SHADER,x);r.attachShader(_,L),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(P){if(n.debug.checkShaderErrors){const G=r.getProgramInfoLog(_).trim(),H=r.getShaderInfoLog(L).trim(),X=r.getShaderInfoLog(T).trim();let j=!0,V=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,L,T);else{const K=ah(r,L,"vertex"),C=ah(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+K+`
`+C)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||X==="")&&(V=!1);V&&(P.diagnostics={runnable:j,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:X,prefix:f}})}r.deleteShader(L),r.deleteShader(T),R=new va(r,_),b=gE(r,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,aE)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cE++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=T,this}let CE=0;class RE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new PE(e),t.set(e,i)),i}}class PE{constructor(e){this.id=CE++,this.code=e,this.usedTimes=0}}function LE(n,e,t,i,r,s,o){const a=new sm,c=new RE,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,P,G,H){const X=G.fog,j=H.geometry,V=b.isMeshStandardMaterial?G.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),C=K&&K.mapping===Ia?K.image.height:null,W=g[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const se=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,le=se!==void 0?se.length:0;let Le=0;j.morphAttributes.position!==void 0&&(Le=1),j.morphAttributes.normal!==void 0&&(Le=2),j.morphAttributes.color!==void 0&&(Le=3);let ke,Q,de,De;if(W){const Je=ui[W];ke=Je.vertexShader,Q=Je.fragmentShader}else ke=b.vertexShader,Q=b.fragmentShader,c.update(b),de=c.getVertexShaderID(b),De=c.getFragmentShaderID(b);const _e=n.getRenderTarget(),He=n.state.buffers.depth.getReversed(),B=H.isInstancedMesh===!0,re=H.isBatchedMesh===!0,we=!!b.map,ae=!!b.matcap,Ce=!!K,I=!!b.aoMap,Ve=!!b.lightMap,be=!!b.bumpMap,ge=!!b.normalMap,Pe=!!b.displacementMap,Be=!!b.emissiveMap,Ie=!!b.metalnessMap,w=!!b.roughnessMap,M=b.anisotropy>0,z=b.clearcoat>0,Z=b.dispersion>0,ee=b.iridescence>0,$=b.sheen>0,Ee=b.transmission>0,me=M&&!!b.anisotropyMap,Re=z&&!!b.clearcoatMap,Ze=z&&!!b.clearcoatNormalMap,U=z&&!!b.clearcoatRoughnessMap,te=ee&&!!b.iridescenceMap,he=ee&&!!b.iridescenceThicknessMap,Oe=$&&!!b.sheenColorMap,ye=$&&!!b.sheenRoughnessMap,nt=!!b.specularMap,Ye=!!b.specularColorMap,ct=!!b.specularIntensityMap,N=Ee&&!!b.transmissionMap,Me=Ee&&!!b.thicknessMap,J=!!b.gradientMap,ne=!!b.alphaMap,pe=b.alphaTest>0,xe=!!b.alphaHash,Ge=!!b.extensions;let At=ji;b.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(At=n.toneMapping);const kt={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:ke,fragmentShader:Q,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:De,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:re,batchingColor:re&&H._colorsTexture!==null,instancing:B,instancingColor:B&&H.instanceColor!==null,instancingMorph:B&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:ms,alphaToCoverage:!!b.alphaToCoverage,map:we,matcap:ae,envMap:Ce,envMapMode:Ce&&K.mapping,envMapCubeUVHeight:C,aoMap:I,lightMap:Ve,bumpMap:be,normalMap:ge,displacementMap:d&&Pe,emissiveMap:Be,normalMapObjectSpace:ge&&b.normalMapType===Nx,normalMapTangentSpace:ge&&b.normalMapType===Ux,metalnessMap:Ie,roughnessMap:w,anisotropy:M,anisotropyMap:me,clearcoat:z,clearcoatMap:Re,clearcoatNormalMap:Ze,clearcoatRoughnessMap:U,dispersion:Z,iridescence:ee,iridescenceMap:te,iridescenceThicknessMap:he,sheen:$,sheenColorMap:Oe,sheenRoughnessMap:ye,specularMap:nt,specularColorMap:Ye,specularIntensityMap:ct,transmission:Ee,transmissionMap:N,thicknessMap:Me,gradientMap:J,opaque:b.transparent===!1&&b.blending===ns&&b.alphaToCoverage===!1,alphaMap:ne,alphaTest:pe,alphaHash:xe,combine:b.combine,mapUv:we&&_(b.map.channel),aoMapUv:I&&_(b.aoMap.channel),lightMapUv:Ve&&_(b.lightMap.channel),bumpMapUv:be&&_(b.bumpMap.channel),normalMapUv:ge&&_(b.normalMap.channel),displacementMapUv:Pe&&_(b.displacementMap.channel),emissiveMapUv:Be&&_(b.emissiveMap.channel),metalnessMapUv:Ie&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:me&&_(b.anisotropyMap.channel),clearcoatMapUv:Re&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ye&&_(b.sheenRoughnessMap.channel),specularMapUv:nt&&_(b.specularMap.channel),specularColorMapUv:Ye&&_(b.specularColorMap.channel),specularIntensityMapUv:ct&&_(b.specularIntensityMap.channel),transmissionMapUv:N&&_(b.transmissionMap.channel),thicknessMapUv:Me&&_(b.thicknessMap.channel),alphaMapUv:ne&&_(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ge||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!j.attributes.uv&&(we||ne),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:He,skinning:H.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,decodeVideoTexture:we&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===yt,decodeVideoTextureEmissive:Be&&b.emissiveMap.isVideoTexture===!0&&dt.getTransfer(b.emissiveMap.colorSpace)===yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ti,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ge&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&b.extensions.multiDraw===!0||re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function f(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(v(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=g[b.type];let P;if(S){const G=ui[S];P=hM.clone(G.uniforms)}else P=b.uniforms;return P}function L(b,S){let P;for(let G=0,H=u.length;G<H;G++){const X=u[G];if(X.cacheKey===S){P=X,++P.usedTimes;break}}return P===void 0&&(P=new AE(n,S,b,s),u.push(P)),P}function T(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function A(b){c.remove(b)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:L,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:R}}function DE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function IE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function dh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,p,g,_,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function a(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||IE),i.length>1&&i.sort(d||dh),r.length>1&&r.sort(d||dh)}function u(){for(let h=e,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function UE(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new hh,n.set(i,[o])):r>=s.length?(o=new hh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function NE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Xe};break;case"SpotLight":t={position:new k,direction:new k,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function FE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let OE=0;function kE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function BE(n){const e=new NE,t=FE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);const r=new k,s=new Ot,o=new Ot;function a(l){let u=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,v=0,y=0,x=0,L=0,T=0,A=0;l.sort(kE);for(let b=0,S=l.length;b<S;b++){const P=l[b],G=P.color,H=P.intensity,X=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=G.r*H,h+=G.g*H,d+=G.b*H;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],H);A++}else if(P.isDirectionalLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,C=t.get(P);C.shadowIntensity=K.intensity,C.shadowBias=K.bias,C.shadowNormalBias=K.normalBias,C.shadowRadius=K.radius,C.shadowMapSize=K.mapSize,i.directionalShadow[p]=C,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=P.shadow.matrix,v++}i.directional[p]=V,p++}else if(P.isSpotLight){const V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(G).multiplyScalar(H),V.distance=X,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[_]=V;const K=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,K.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[_]=K.matrix,P.castShadow){const C=t.get(P);C.shadowIntensity=K.intensity,C.shadowBias=K.bias,C.shadowNormalBias=K.normalBias,C.shadowRadius=K.radius,C.shadowMapSize=K.mapSize,i.spotShadow[_]=C,i.spotShadowMap[_]=j,x++}_++}else if(P.isRectAreaLight){const V=e.get(P);V.color.copy(G).multiplyScalar(H),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=V,m++}else if(P.isPointLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const K=P.shadow,C=t.get(P);C.shadowIntensity=K.intensity,C.shadowBias=K.bias,C.shadowNormalBias=K.normalBias,C.shadowRadius=K.radius,C.shadowMapSize=K.mapSize,C.shadowCameraNear=K.camera.near,C.shadowCameraFar=K.camera.far,i.pointShadow[g]=C,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=V,g++}else if(P.isHemisphereLight){const V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(H),V.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[f]=V,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==L||R.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=L,R.numLightProbes=A,i.version=OE++)}function c(l,u){let h=0,d=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){const y=l[f];if(y.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(y.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function ph(n){const e=new BE(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function zE(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new ph(n),e.set(r,[a])):s>=o.length?(a=new ph(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class HE extends co{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class VE extends co{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const GE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WE=`uniform sampler2D shadow_pass;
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
}`;function XE(n,e,t){let i=new dm;const r=new vt,s=new vt,o=new Rt,a=new HE({depthPacking:Ix}),c=new VE,l={},u=t.maxTextureSize,h={[$i]:yn,[yn]:$i,[ti]:ti},d=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:GE,fragmentShader:WE}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new un;g.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Wn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hp;let f=this.type;this.render=function(T,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),G=n.state;G.setBlending(qi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const H=f!==bi&&this.type===bi,X=f===bi&&this.type!==bi;for(let j=0,V=T.length;j<V;j++){const K=T[j],C=K.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;r.copy(C.mapSize);const W=C.getFrameExtents();if(r.multiply(W),s.copy(C.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/W.x),r.x=s.x*W.x,C.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/W.y),r.y=s.y*W.y,C.mapSize.y=s.y)),C.map===null||H===!0||X===!0){const le=this.type!==bi?{minFilter:In,magFilter:In}:{};C.map!==null&&C.map.dispose(),C.map=new _r(r.x,r.y,le),C.map.texture.name=K.name+".shadowMap",C.camera.updateProjectionMatrix()}n.setRenderTarget(C.map),n.clear();const se=C.getViewportCount();for(let le=0;le<se;le++){const Le=C.getViewport(le);o.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),G.viewport(o),C.updateMatrices(K,le),i=C.getFrustum(),x(A,R,C.camera,K,this.type)}C.isPointLightShadow!==!0&&this.type===bi&&v(C,R),C.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,P)};function v(T,A){const R=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _r(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,R,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,R,p,_,null)}function y(T,A,R,b){let S=null;const P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const G=S.uuid,H=A.uuid;let X=l[G];X===void 0&&(X={},l[G]=X);let j=X[H];j===void 0&&(j=S.clone(),X[H]=j,A.addEventListener("dispose",L)),S=j}if(S.visible=A.visible,S.wireframe=A.wireframe,b===bi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const G=n.properties.get(S);G.light=R}return S}function x(T,A,R,b,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===bi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const H=e.update(T),X=T.material;if(Array.isArray(X)){const j=H.groups;for(let V=0,K=j.length;V<K;V++){const C=j[V],W=X[C.materialIndex];if(W&&W.visible){const se=y(T,W,b,S);T.onBeforeShadow(n,T,A,R,H,se,C),n.renderBufferDirect(R,null,H,se,T,C),T.onAfterShadow(n,T,A,R,H,se,C)}}}else if(X.visible){const j=y(T,X,b,S);T.onBeforeShadow(n,T,A,R,H,j,null),n.renderBufferDirect(R,null,H,j,T,null),T.onAfterShadow(n,T,A,R,H,j,null)}}const G=T.children;for(let H=0,X=G.length;H<X;H++)x(G[H],A,R,b,S)}function L(T){T.target.removeEventListener("dispose",L);for(const R in l){const b=l[R],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const YE={[al]:cl,[ll]:dl,[ul]:hl,[as]:fl,[cl]:al,[dl]:ll,[hl]:ul,[fl]:as};function qE(n,e){function t(){let N=!1;const Me=new Rt;let J=null;const ne=new Rt(0,0,0,0);return{setMask:function(pe){J!==pe&&!N&&(n.colorMask(pe,pe,pe,pe),J=pe)},setLocked:function(pe){N=pe},setClear:function(pe,xe,Ge,At,kt){kt===!0&&(pe*=At,xe*=At,Ge*=At),Me.set(pe,xe,Ge,At),ne.equals(Me)===!1&&(n.clearColor(pe,xe,Ge,At),ne.copy(Me))},reset:function(){N=!1,J=null,ne.set(-1,0,0,0)}}}function i(){let N=!1,Me=!1,J=null,ne=null,pe=null;return{setReversed:function(xe){if(Me!==xe){const Ge=e.get("EXT_clip_control");Me?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const At=pe;pe=null,this.setClear(At)}Me=xe},getReversed:function(){return Me},setTest:function(xe){xe?_e(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(xe){J!==xe&&!N&&(n.depthMask(xe),J=xe)},setFunc:function(xe){if(Me&&(xe=YE[xe]),ne!==xe){switch(xe){case al:n.depthFunc(n.NEVER);break;case cl:n.depthFunc(n.ALWAYS);break;case ll:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case ul:n.depthFunc(n.EQUAL);break;case fl:n.depthFunc(n.GEQUAL);break;case dl:n.depthFunc(n.GREATER);break;case hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ne=xe}},setLocked:function(xe){N=xe},setClear:function(xe){pe!==xe&&(Me&&(xe=1-xe),n.clearDepth(xe),pe=xe)},reset:function(){N=!1,J=null,ne=null,pe=null,Me=!1}}}function r(){let N=!1,Me=null,J=null,ne=null,pe=null,xe=null,Ge=null,At=null,kt=null;return{setTest:function(Je){N||(Je?_e(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Je){Me!==Je&&!N&&(n.stencilMask(Je),Me=Je)},setFunc:function(Je,Qt,Et){(J!==Je||ne!==Qt||pe!==Et)&&(n.stencilFunc(Je,Qt,Et),J=Je,ne=Qt,pe=Et)},setOp:function(Je,Qt,Et){(xe!==Je||Ge!==Qt||At!==Et)&&(n.stencilOp(Je,Qt,Et),xe=Je,Ge=Qt,At=Et)},setLocked:function(Je){N=Je},setClear:function(Je){kt!==Je&&(n.clearStencil(Je),kt=Je)},reset:function(){N=!1,Me=null,J=null,ne=null,pe=null,xe=null,Ge=null,At=null,kt=null}}}const s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,y=null,x=null,L=null,T=null,A=new Xe(0,0,0),R=0,b=!1,S=null,P=null,G=null,H=null,X=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,K=0;const C=n.getParameter(n.VERSION);C.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(C)[1]),V=K>=1):C.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),V=K>=2);let W=null,se={};const le=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),ke=new Rt().fromArray(le),Q=new Rt().fromArray(Le);function de(N,Me,J,ne){const pe=new Uint8Array(4),xe=n.createTexture();n.bindTexture(N,xe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<J;Ge++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,ne,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(Me+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return xe}const De={};De[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc(as),be(!1),ge(vd),_e(n.CULL_FACE),I(qi);function _e(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function He(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function B(N,Me){return h[N]!==Me?(n.bindFramebuffer(N,Me),h[N]=Me,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Me),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function re(N,Me){let J=p,ne=!1;if(N){J=d.get(Me),J===void 0&&(J=[],d.set(Me,J));const pe=N.textures;if(J.length!==pe.length||J[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,Ge=pe.length;xe<Ge;xe++)J[xe]=n.COLOR_ATTACHMENT0+xe;J.length=pe.length,ne=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ne=!0);ne&&n.drawBuffers(J)}function we(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const ae={[fr]:n.FUNC_ADD,[sx]:n.FUNC_SUBTRACT,[ox]:n.FUNC_REVERSE_SUBTRACT};ae[ax]=n.MIN,ae[cx]=n.MAX;const Ce={[lx]:n.ZERO,[ux]:n.ONE,[fx]:n.SRC_COLOR,[sl]:n.SRC_ALPHA,[vx]:n.SRC_ALPHA_SATURATE,[mx]:n.DST_COLOR,[hx]:n.DST_ALPHA,[dx]:n.ONE_MINUS_SRC_COLOR,[ol]:n.ONE_MINUS_SRC_ALPHA,[gx]:n.ONE_MINUS_DST_COLOR,[px]:n.ONE_MINUS_DST_ALPHA,[_x]:n.CONSTANT_COLOR,[xx]:n.ONE_MINUS_CONSTANT_COLOR,[Mx]:n.CONSTANT_ALPHA,[yx]:n.ONE_MINUS_CONSTANT_ALPHA};function I(N,Me,J,ne,pe,xe,Ge,At,kt,Je){if(N===qi){_===!0&&(He(n.BLEND),_=!1);return}if(_===!1&&(_e(n.BLEND),_=!0),N!==rx){if(N!==m||Je!==b){if((f!==fr||x!==fr)&&(n.blendEquation(n.FUNC_ADD),f=fr,x=fr),Je)switch(N){case ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _d:n.blendFunc(n.ONE,n.ONE);break;case xd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Md:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _d:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case xd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Md:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,L=null,T=null,A.set(0,0,0),R=0,m=N,b=Je}return}pe=pe||Me,xe=xe||J,Ge=Ge||ne,(Me!==f||pe!==x)&&(n.blendEquationSeparate(ae[Me],ae[pe]),f=Me,x=pe),(J!==v||ne!==y||xe!==L||Ge!==T)&&(n.blendFuncSeparate(Ce[J],Ce[ne],Ce[xe],Ce[Ge]),v=J,y=ne,L=xe,T=Ge),(At.equals(A)===!1||kt!==R)&&(n.blendColor(At.r,At.g,At.b,kt),A.copy(At),R=kt),m=N,b=!1}function Ve(N,Me){N.side===ti?He(n.CULL_FACE):_e(n.CULL_FACE);let J=N.side===yn;Me&&(J=!J),be(J),N.blending===ns&&N.transparent===!1?I(qi):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const ne=N.stencilWrite;a.setTest(ne),ne&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Be(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function ge(N){N!==tx?(_e(n.CULL_FACE),N!==P&&(N===vd?n.cullFace(n.BACK):N===nx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),P=N}function Pe(N){N!==G&&(V&&n.lineWidth(N),G=N)}function Be(N,Me,J){N?(_e(n.POLYGON_OFFSET_FILL),(H!==Me||X!==J)&&(n.polygonOffset(Me,J),H=Me,X=J)):He(n.POLYGON_OFFSET_FILL)}function Ie(N){N?_e(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function w(N){N===void 0&&(N=n.TEXTURE0+j-1),W!==N&&(n.activeTexture(N),W=N)}function M(N,Me,J){J===void 0&&(W===null?J=n.TEXTURE0+j-1:J=W);let ne=se[J];ne===void 0&&(ne={type:void 0,texture:void 0},se[J]=ne),(ne.type!==N||ne.texture!==Me)&&(W!==J&&(n.activeTexture(J),W=J),n.bindTexture(N,Me||De[N]),ne.type=N,ne.texture=Me)}function z(){const N=se[W];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ze(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function U(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Oe(N){ke.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ke.copy(N))}function ye(N){Q.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function nt(N,Me){let J=l.get(Me);J===void 0&&(J=new WeakMap,l.set(Me,J));let ne=J.get(N);ne===void 0&&(ne=n.getUniformBlockIndex(Me,N.name),J.set(N,ne))}function Ye(N,Me){const ne=l.get(Me).get(N);c.get(Me)!==ne&&(n.uniformBlockBinding(Me,ne,N.__bindingPointIndex),c.set(Me,ne))}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},W=null,se={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,y=null,x=null,L=null,T=null,A=new Xe(0,0,0),R=0,b=!1,S=null,P=null,G=null,H=null,X=null,ke.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:_e,disable:He,bindFramebuffer:B,drawBuffers:re,useProgram:we,setBlending:I,setMaterial:Ve,setFlipSided:be,setCullFace:ge,setLineWidth:Pe,setPolygonOffset:Be,setScissorTest:Ie,activeTexture:w,bindTexture:M,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:ee,texImage2D:te,texImage3D:he,updateUBOMapping:nt,uniformBlockBinding:Ye,texStorage2D:Ze,texStorage3D:U,texSubImage2D:$,texSubImage3D:Ee,compressedTexSubImage2D:me,compressedTexSubImage3D:Re,scissor:Oe,viewport:ye,reset:ct}}function mh(n,e,t,i){const r=jE(i);switch(t){case qp:return n*e;case $p:return n*e;case Kp:return n*e*2;case Zp:return n*e/r.components*r.byteLength;case Au:return n*e/r.components*r.byteLength;case Jp:return n*e*2/r.components*r.byteLength;case Cu:return n*e*2/r.components*r.byteLength;case jp:return n*e*3/r.components*r.byteLength;case Dn:return n*e*4/r.components*r.byteLength;case Ru:return n*e*4/r.components*r.byteLength;case fa:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ha:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xl:case yl:return Math.max(n,16)*Math.max(e,8)/4;case _l:case Ml:return Math.max(n,8)*Math.max(e,8)/2;case Sl:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ma:case Bl:case zl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qp:case Hl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vl:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jE(n){switch(n){case Pi:case Wp:return{byteLength:1,components:1};case eo:case Xp:case vr:return{byteLength:2,components:1};case wu:case Tu:return{byteLength:2,components:4};case gr:case Eu:case Ai:return{byteLength:4,components:1};case Yp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function $E(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return p?new OffscreenCanvas(w,M):Ea("canvas")}function _(w,M,z){let Z=1;const ee=Ie(w);if((ee.width>z||ee.height>z)&&(Z=z/Math.max(ee.width,ee.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const $=Math.floor(Z*ee.width),Ee=Math.floor(Z*ee.height);h===void 0&&(h=g($,Ee));const me=M?g($,Ee):h;return me.width=$,me.height=Ee,me.getContext("2d").drawImage(w,0,0,$,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+Ee+")."),me}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){n.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,M,z,Z,ee=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=M;if(M===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),M===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8)),M===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),M===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),M===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),M===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),M===n.RGBA){const Ee=ee?Ua:dt.getTransfer(Z);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=Ee===yt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(w,M){let z;return w?M===null||M===gr||M===us?z=n.DEPTH24_STENCIL8:M===Ai?z=n.DEPTH32F_STENCIL8:M===eo&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===gr||M===us?z=n.DEPTH_COMPONENT24:M===Ai?z=n.DEPTH_COMPONENT32F:M===eo&&(z=n.DEPTH_COMPONENT16),z}function L(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==In&&w.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function T(w){const M=w.target;M.removeEventListener("dispose",T),R(M),M.isVideoTexture&&u.delete(M)}function A(w){const M=w.target;M.removeEventListener("dispose",A),S(M)}function R(w){const M=i.get(w);if(M.__webglInit===void 0)return;const z=w.source,Z=d.get(z);if(Z){const ee=Z[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(w),Object.keys(Z).length===0&&d.delete(z)}i.remove(w)}function b(w){const M=i.get(w);n.deleteTexture(M.__webglTexture);const z=w.source,Z=d.get(z);delete Z[M.__cacheKey],o.memory.textures--}function S(w){const M=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let ee=0;ee<M.__webglFramebuffer[Z].length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[Z][ee]);else n.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[Z]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=w.textures;for(let Z=0,ee=z.length;Z<ee;Z++){const $=i.get(z[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(z[Z])}i.remove(w)}let P=0;function G(){P=0}function H(){const w=P;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),P+=1,w}function X(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function j(w,M){const z=i.get(w);if(w.isVideoTexture&&Pe(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){const Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(z,w,M);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function V(w,M){const z=i.get(w);if(w.version>0&&z.__version!==w.version){Q(z,w,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function K(w,M){const z=i.get(w);if(w.version>0&&z.__version!==w.version){Q(z,w,M);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function C(w,M){const z=i.get(w);if(w.version>0&&z.__version!==w.version){de(z,w,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}const W={[gl]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[vl]:n.MIRRORED_REPEAT},se={[In]:n.NEAREST,[Lx]:n.NEAREST_MIPMAP_NEAREST,[wo]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[fc]:n.LINEAR_MIPMAP_NEAREST,[hr]:n.LINEAR_MIPMAP_LINEAR},le={[Fx]:n.NEVER,[Vx]:n.ALWAYS,[Ox]:n.LESS,[em]:n.LEQUAL,[kx]:n.EQUAL,[Hx]:n.GEQUAL,[Bx]:n.GREATER,[zx]:n.NOTEQUAL};function Le(w,M){if(M.type===Ai&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Mn||M.magFilter===fc||M.magFilter===wo||M.magFilter===hr||M.minFilter===Mn||M.minFilter===fc||M.minFilter===wo||M.minFilter===hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,W[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,W[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,W[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,se[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,se[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,le[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===In||M.minFilter!==wo&&M.minFilter!==hr||M.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ke(w,M){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",T));const Z=M.source;let ee=d.get(Z);ee===void 0&&(ee={},d.set(Z,ee));const $=X(M);if($!==w.__cacheKey){ee[$]===void 0&&(ee[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ee[$].usedTimes++;const Ee=ee[w.__cacheKey];Ee!==void 0&&(ee[w.__cacheKey].usedTimes--,Ee.usedTimes===0&&b(M)),w.__cacheKey=$,w.__webglTexture=ee[$].texture}return z}function Q(w,M,z){let Z=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=n.TEXTURE_3D);const ee=ke(w,M),$=M.source;t.bindTexture(Z,w.__webglTexture,n.TEXTURE0+z);const Ee=i.get($);if($.version!==Ee.__version||ee===!0){t.activeTexture(n.TEXTURE0+z);const me=dt.getPrimaries(dt.workingColorSpace),Re=M.colorSpace===Gi?null:dt.getPrimaries(M.colorSpace),Ze=M.colorSpace===Gi||me===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let U=_(M.image,!1,r.maxTextureSize);U=Be(M,U);const te=s.convert(M.format,M.colorSpace),he=s.convert(M.type);let Oe=y(M.internalFormat,te,he,M.colorSpace,M.isVideoTexture);Le(Z,M);let ye;const nt=M.mipmaps,Ye=M.isVideoTexture!==!0,ct=Ee.__version===void 0||ee===!0,N=$.dataReady,Me=L(M,U);if(M.isDepthTexture)Oe=x(M.format===fs,M.type),ct&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,Oe,U.width,U.height):t.texImage2D(n.TEXTURE_2D,0,Oe,U.width,U.height,0,te,he,null));else if(M.isDataTexture)if(nt.length>0){Ye&&ct&&t.texStorage2D(n.TEXTURE_2D,Me,Oe,nt[0].width,nt[0].height);for(let J=0,ne=nt.length;J<ne;J++)ye=nt[J],Ye?N&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ye.width,ye.height,te,he,ye.data):t.texImage2D(n.TEXTURE_2D,J,Oe,ye.width,ye.height,0,te,he,ye.data);M.generateMipmaps=!1}else Ye?(ct&&t.texStorage2D(n.TEXTURE_2D,Me,Oe,U.width,U.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,U.width,U.height,te,he,U.data)):t.texImage2D(n.TEXTURE_2D,0,Oe,U.width,U.height,0,te,he,U.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ye&&ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Oe,nt[0].width,nt[0].height,U.depth);for(let J=0,ne=nt.length;J<ne;J++)if(ye=nt[J],M.format!==Dn)if(te!==null)if(Ye){if(N)if(M.layerUpdates.size>0){const pe=mh(ye.width,ye.height,M.format,M.type);for(const xe of M.layerUpdates){const Ge=ye.data.subarray(xe*pe/ye.data.BYTES_PER_ELEMENT,(xe+1)*pe/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,xe,ye.width,ye.height,1,te,Ge)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ye.width,ye.height,U.depth,te,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Oe,ye.width,ye.height,U.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ye.width,ye.height,U.depth,te,he,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,Oe,ye.width,ye.height,U.depth,0,te,he,ye.data)}else{Ye&&ct&&t.texStorage2D(n.TEXTURE_2D,Me,Oe,nt[0].width,nt[0].height);for(let J=0,ne=nt.length;J<ne;J++)ye=nt[J],M.format!==Dn?te!==null?Ye?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,ye.width,ye.height,te,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,J,Oe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?N&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ye.width,ye.height,te,he,ye.data):t.texImage2D(n.TEXTURE_2D,J,Oe,ye.width,ye.height,0,te,he,ye.data)}else if(M.isDataArrayTexture)if(Ye){if(ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,Oe,U.width,U.height,U.depth),N)if(M.layerUpdates.size>0){const J=mh(U.width,U.height,M.format,M.type);for(const ne of M.layerUpdates){const pe=U.data.subarray(ne*J/U.data.BYTES_PER_ELEMENT,(ne+1)*J/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,U.width,U.height,1,te,he,pe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,te,he,U.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,U.width,U.height,U.depth,0,te,he,U.data);else if(M.isData3DTexture)Ye?(ct&&t.texStorage3D(n.TEXTURE_3D,Me,Oe,U.width,U.height,U.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,te,he,U.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,U.width,U.height,U.depth,0,te,he,U.data);else if(M.isFramebufferTexture){if(ct)if(Ye)t.texStorage2D(n.TEXTURE_2D,Me,Oe,U.width,U.height);else{let J=U.width,ne=U.height;for(let pe=0;pe<Me;pe++)t.texImage2D(n.TEXTURE_2D,pe,Oe,J,ne,0,te,he,null),J>>=1,ne>>=1}}else if(nt.length>0){if(Ye&&ct){const J=Ie(nt[0]);t.texStorage2D(n.TEXTURE_2D,Me,Oe,J.width,J.height)}for(let J=0,ne=nt.length;J<ne;J++)ye=nt[J],Ye?N&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,te,he,ye):t.texImage2D(n.TEXTURE_2D,J,Oe,te,he,ye);M.generateMipmaps=!1}else if(Ye){if(ct){const J=Ie(U);t.texStorage2D(n.TEXTURE_2D,Me,Oe,J.width,J.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te,he,U)}else t.texImage2D(n.TEXTURE_2D,0,Oe,te,he,U);m(M)&&f(Z),Ee.__version=$.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function de(w,M,z){if(M.image.length!==6)return;const Z=ke(w,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+z);const $=i.get(ee);if(ee.version!==$.__version||Z===!0){t.activeTexture(n.TEXTURE0+z);const Ee=dt.getPrimaries(dt.workingColorSpace),me=M.colorSpace===Gi?null:dt.getPrimaries(M.colorSpace),Re=M.colorSpace===Gi||Ee===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Ze=M.isCompressedTexture||M.image[0].isCompressedTexture,U=M.image[0]&&M.image[0].isDataTexture,te=[];for(let ne=0;ne<6;ne++)!Ze&&!U?te[ne]=_(M.image[ne],!0,r.maxCubemapSize):te[ne]=U?M.image[ne].image:M.image[ne],te[ne]=Be(M,te[ne]);const he=te[0],Oe=s.convert(M.format,M.colorSpace),ye=s.convert(M.type),nt=y(M.internalFormat,Oe,ye,M.colorSpace),Ye=M.isVideoTexture!==!0,ct=$.__version===void 0||Z===!0,N=ee.dataReady;let Me=L(M,he);Le(n.TEXTURE_CUBE_MAP,M);let J;if(Ze){Ye&&ct&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,nt,he.width,he.height);for(let ne=0;ne<6;ne++){J=te[ne].mipmaps;for(let pe=0;pe<J.length;pe++){const xe=J[pe];M.format!==Dn?Oe!==null?Ye?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,pe,0,0,xe.width,xe.height,Oe,xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,pe,nt,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,pe,0,0,xe.width,xe.height,Oe,ye,xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,pe,nt,xe.width,xe.height,0,Oe,ye,xe.data)}}}else{if(J=M.mipmaps,Ye&&ct){J.length>0&&Me++;const ne=Ie(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,nt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(U){Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,te[ne].width,te[ne].height,Oe,ye,te[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,nt,te[ne].width,te[ne].height,0,Oe,ye,te[ne].data);for(let pe=0;pe<J.length;pe++){const Ge=J[pe].image[ne].image;Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,pe+1,0,0,Ge.width,Ge.height,Oe,ye,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,pe+1,nt,Ge.width,Ge.height,0,Oe,ye,Ge.data)}}else{Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Oe,ye,te[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,nt,Oe,ye,te[ne]);for(let pe=0;pe<J.length;pe++){const xe=J[pe];Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,pe+1,0,0,Oe,ye,xe.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,pe+1,nt,Oe,ye,xe.image[ne])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),$.__version=ee.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function De(w,M,z,Z,ee,$){const Ee=s.convert(z.format,z.colorSpace),me=s.convert(z.type),Re=y(z.internalFormat,Ee,me,z.colorSpace),Ze=i.get(M),U=i.get(z);if(U.__renderTarget=M,!Ze.__hasExternalTextures){const te=Math.max(1,M.width>>$),he=Math.max(1,M.height>>$);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,Re,te,he,M.depth,0,Ee,me,null):t.texImage2D(ee,$,Re,te,he,0,Ee,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ee,U.__webglTexture,0,be(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ee,U.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(w,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){const Z=M.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,$=x(M.stencilBuffer,ee),Ee=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=be(M);ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,$,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,w)}else{const Z=M.textures;for(let ee=0;ee<Z.length;ee++){const $=Z[ee],Ee=s.convert($.format,$.colorSpace),me=s.convert($.type),Re=y($.internalFormat,Ee,me,$.colorSpace),Ze=be(M);z&&ge(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,Re,M.width,M.height):ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze,Re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Re,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);const ee=Z.__webglTexture,$=be(M);if(M.depthTexture.format===is)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(M.depthTexture.format===fs)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function B(w){const M=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const Z=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){const ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Z}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");He(M.__webglFramebuffer,w)}else if(z){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=n.createRenderbuffer(),_e(M.__webglDepthbuffer[Z],w,!1);else{const ee=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),_e(M.__webglDepthbuffer,w,!1);else{const Z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(w,M,z){const Z=i.get(w);M!==void 0&&De(Z.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&B(w)}function we(w){const M=w.texture,z=i.get(w),Z=i.get(M);w.addEventListener("dispose",A);const ee=w.textures,$=w.isWebGLCubeRenderTarget===!0,Ee=ee.length>1;if(Ee||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=M.version,o.memory.textures++),$){z.__webglFramebuffer=[];for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[me]=[];for(let Re=0;Re<M.mipmaps.length;Re++)z.__webglFramebuffer[me][Re]=n.createFramebuffer()}else z.__webglFramebuffer[me]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let me=0;me<M.mipmaps.length;me++)z.__webglFramebuffer[me]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let me=0,Re=ee.length;me<Re;me++){const Ze=i.get(ee[me]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&ge(w)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let me=0;me<ee.length;me++){const Re=ee[me];z.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[me]);const Ze=s.convert(Re.format,Re.colorSpace),U=s.convert(Re.type),te=y(Re.internalFormat,Ze,U,Re.colorSpace,w.isXRRenderTarget===!0),he=be(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,te,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,z.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Le(n.TEXTURE_CUBE_MAP,M);for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)De(z.__webglFramebuffer[me][Re],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Re);else De(z.__webglFramebuffer[me],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(M)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let me=0,Re=ee.length;me<Re;me++){const Ze=ee[me],U=i.get(Ze);t.bindTexture(n.TEXTURE_2D,U.__webglTexture),Le(n.TEXTURE_2D,Ze),De(z.__webglFramebuffer,w,Ze,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),m(Ze)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(me=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,Z.__webglTexture),Le(me,M),M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)De(z.__webglFramebuffer[Re],w,M,n.COLOR_ATTACHMENT0,me,Re);else De(z.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,me,0);m(M)&&f(me),t.unbindTexture()}w.depthBuffer&&B(w)}function ae(w){const M=w.textures;for(let z=0,Z=M.length;z<Z;z++){const ee=M[z];if(m(ee)){const $=v(w),Ee=i.get(ee).__webglTexture;t.bindTexture($,Ee),f($),t.unbindTexture()}}}const Ce=[],I=[];function Ve(w){if(w.samples>0){if(ge(w)===!1){const M=w.textures,z=w.width,Z=w.height;let ee=n.COLOR_BUFFER_BIT;const $=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(w),me=M.length>1;if(me)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Re]);const Ze=i.get(M[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ze,0)}n.blitFramebuffer(0,0,z,Z,0,0,z,Z,ee,n.NEAREST),c===!0&&(Ce.length=0,I.length=0,Ce.push(n.COLOR_ATTACHMENT0+Re),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ce.push($),I.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Re]);const Ze=i.get(M[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,Ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function be(w){return Math.min(r.maxSamples,w.samples)}function ge(w){const M=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Pe(w){const M=o.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function Be(w,M){const z=w.colorSpace,Z=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==ms&&z!==Gi&&(dt.getTransfer(z)===yt?(Z!==Dn||ee!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function Ie(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=C,this.rebindTextures=re,this.setupRenderTarget=we,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=De,this.useMultisampledRTT=ge}function KE(n,e){function t(i,r=Gi){let s;const o=dt.getTransfer(r);if(i===Pi)return n.UNSIGNED_BYTE;if(i===wu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wp)return n.BYTE;if(i===Xp)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===Eu)return n.INT;if(i===gr)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===vr)return n.HALF_FLOAT;if(i===qp)return n.ALPHA;if(i===jp)return n.RGB;if(i===Dn)return n.RGBA;if(i===$p)return n.LUMINANCE;if(i===Kp)return n.LUMINANCE_ALPHA;if(i===is)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===Zp)return n.RED;if(i===Au)return n.RED_INTEGER;if(i===Jp)return n.RG;if(i===Cu)return n.RG_INTEGER;if(i===Ru)return n.RGBA_INTEGER;if(i===fa||i===da||i===ha||i===pa)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===xl||i===Ml||i===yl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ml)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sl||i===bl||i===El)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Sl||i===bl)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===El)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wl||i===Tl||i===Al||i===Cl||i===Rl||i===Pl||i===Ll||i===Dl||i===Il||i===Ul||i===Nl||i===Fl||i===Ol||i===kl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Il)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ul)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ma||i===Bl||i===zl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ma)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qp||i===Hl||i===Vl||i===Gl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ma)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class ZE extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ti extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const JE={type:"move"};class Bc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(JE)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const QE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ew=`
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

}`;class tw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new mn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new fi({vertexShader:QE,fragmentShader:ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wn(new hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nw extends gs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null;const _=new tw,m=t.getContextAttributes();let f=null,v=null;const y=[],x=[],L=new vt;let T=null;const A=new Vn;A.viewport=new Rt;const R=new Vn;R.viewport=new Rt;const b=[A,R],S=new ZE;let P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=y[Q];return de===void 0&&(de=new Bc,y[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=y[Q];return de===void 0&&(de=new Bc,y[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=y[Q];return de===void 0&&(de=new Bc,y[Q]=de),de.getHandSpace()};function H(Q){const de=x.indexOf(Q.inputSource);if(de===-1)return;const De=y[de];De!==void 0&&(De.update(Q.inputSource,Q.frame,l||o),De.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",j);for(let Q=0;Q<y.length;Q++){const de=x[Q];de!==null&&(x[Q]=null,y[Q].disconnect(de))}P=null,G=null,_.reset(),e.setRenderTarget(f),p=null,d=null,h=null,r=null,v=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",X),r.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){const de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new _r(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let de=null,De=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?fs:is,De=m.stencil?us:gr);const He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(He),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new _r(d.textureWidth,d.textureHeight,{format:Dn,type:Pi,depthTexture:new pm(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ke.setContext(r),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(Q){for(let de=0;de<Q.removed.length;de++){const De=Q.removed[de],_e=x.indexOf(De);_e>=0&&(x[_e]=null,y[_e].disconnect(De))}for(let de=0;de<Q.added.length;de++){const De=Q.added[de];let _e=x.indexOf(De);if(_e===-1){for(let B=0;B<y.length;B++)if(B>=x.length){x.push(De),_e=B;break}else if(x[B]===null){x[B]=De,_e=B;break}if(_e===-1)break}const He=y[_e];He&&He.connect(De)}}const V=new k,K=new k;function C(Q,de,De){V.setFromMatrixPosition(de.matrixWorld),K.setFromMatrixPosition(De.matrixWorld);const _e=V.distanceTo(K),He=de.projectionMatrix.elements,B=De.projectionMatrix.elements,re=He[14]/(He[10]-1),we=He[14]/(He[10]+1),ae=(He[9]+1)/He[5],Ce=(He[9]-1)/He[5],I=(He[8]-1)/He[0],Ve=(B[8]+1)/B[0],be=re*I,ge=re*Ve,Pe=_e/(-I+Ve),Be=Pe*-I;if(de.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Be),Q.translateZ(Pe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),He[10]===-1)Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Ie=re+Pe,w=we+Pe,M=be-Be,z=ge+(_e-Be),Z=ae*we/w*Ie,ee=Ce*we/w*Ie;Q.projectionMatrix.makePerspective(M,z,Z,ee,Ie,w),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function W(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let de=Q.near,De=Q.far;_.texture!==null&&(_.depthNear>0&&(de=_.depthNear),_.depthFar>0&&(De=_.depthFar)),S.near=R.near=A.near=de,S.far=R.far=A.far=De,(P!==S.near||G!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,G=S.far),A.layers.mask=Q.layers.mask|2,R.layers.mask=Q.layers.mask|4,S.layers.mask=A.layers.mask|R.layers.mask;const _e=Q.parent,He=S.cameras;W(S,_e);for(let B=0;B<He.length;B++)W(He[B],_e);He.length===2?C(S,A,R):S.projectionMatrix.copy(A.projectionMatrix),se(Q,S,_e)};function se(Q,de,De){De===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(De.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Wl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let le=null;function Le(Q,de){if(u=de.getViewerPose(l||o),g=de,u!==null){const De=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let _e=!1;De.length!==S.cameras.length&&(S.cameras.length=0,_e=!0);for(let B=0;B<De.length;B++){const re=De[B];let we=null;if(p!==null)we=p.getViewport(re);else{const Ce=h.getViewSubImage(d,re);we=Ce.viewport,B===0&&(e.setRenderTargetTextures(v,Ce.colorTexture,d.ignoreDepthValues?void 0:Ce.depthStencilTexture),e.setRenderTarget(v))}let ae=b[B];ae===void 0&&(ae=new Vn,ae.layers.enable(B),ae.viewport=new Rt,b[B]=ae),ae.matrix.fromArray(re.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(re.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(we.x,we.y,we.width,we.height),B===0&&(S.matrix.copy(ae.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),_e===!0&&S.cameras.push(ae)}const He=r.enabledFeatures;if(He&&He.includes("depth-sensing")){const B=h.getDepthInformation(De[0]);B&&B.isValid&&B.texture&&_.init(e,B,r.renderState)}}for(let De=0;De<y.length;De++){const _e=x[De],He=y[De];_e!==null&&He!==void 0&&He.update(_e,de,l||o)}le&&le(Q,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}const ke=new hm;ke.setAnimationLoop(Le),this.setAnimationLoop=function(Q){le=Q},this.dispose=function(){}}}const ar=new Li,iw=new Ot;function rw(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,lm(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,v,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,v,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===yn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===yn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=e.get(f),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,ar.copy(x),ar.x*=-1,ar.y*=-1,ar.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),m.envMapRotation.value.setFromMatrix4(iw.makeRotationFromEuler(ar)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===yn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function sw(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const x=y.program;i.uniformBlockBinding(v,x)}function l(v,y){let x=r[v.id];x===void 0&&(g(v),x=u(v),r[v.id]=x,v.addEventListener("dispose",m));const L=y.program;i.updateUBOMapping(v,L);const T=e.render.frame;s[v.id]!==T&&(d(v),s[v.id]=T)}function u(v){const y=h();v.__bindingPointIndex=y;const x=n.createBuffer(),L=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,L,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=r[v.id],x=v.uniforms,L=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,A=x.length;T<A;T++){const R=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,S=R.length;b<S;b++){const P=R[b];if(p(P,T,b,L)===!0){const G=P.__offset,H=Array.isArray(P.value)?P.value:[P.value];let X=0;for(let j=0;j<H.length;j++){const V=H[j],K=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,G+X,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,X),X+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,x,L){const T=v.value,A=y+"_"+x;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{const R=L[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return L[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(v){const y=v.uniforms;let x=0;const L=16;for(let A=0,R=y.length;A<R;A++){const b=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,P=b.length;S<P;S++){const G=b[S],H=Array.isArray(G.value)?G.value:[G.value];for(let X=0,j=H.length;X<j;X++){const V=H[X],K=_(V),C=x%L,W=C%K.boundary,se=C+W;x+=W,se!==0&&L-se<K.storage&&(x+=L-se),G.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=K.storage}}}const T=x%L;return T>0&&(x+=L-T),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}class ow{constructor(e={}){const{canvas:t=Wx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Hn,this.toneMapping=ji,this.toneMappingExposure=1;const x=this;let L=!1,T=0,A=0,R=null,b=-1,S=null;const P=new Rt,G=new Rt;let H=null;const X=new Xe(0);let j=0,V=t.width,K=t.height,C=1,W=null,se=null;const le=new Rt(0,0,V,K),Le=new Rt(0,0,V,K);let ke=!1;const Q=new dm;let de=!1,De=!1;const _e=new Ot,He=new Ot,B=new k,re=new Rt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function Ce(){return R===null?C:1}let I=i;function Ve(E,F){return t.getContext(E,F)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bu}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),I===null){const F="webgl2";if(I=Ve(F,E),I===null)throw Ve(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let be,ge,Pe,Be,Ie,w,M,z,Z,ee,$,Ee,me,Re,Ze,U,te,he,Oe,ye,nt,Ye,ct,N;function Me(){be=new fb(I),be.init(),Ye=new KE(I,be),ge=new rb(I,be,e,Ye),Pe=new qE(I,be),ge.reverseDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),Be=new pb(I),Ie=new DE,w=new $E(I,be,Pe,Ie,ge,Ye,Be),M=new ob(x),z=new ub(x),Z=new MM(I),ct=new nb(I,Z),ee=new db(I,Z,Be,ct),$=new gb(I,ee,Z,Be),Oe=new mb(I,ge,w),U=new sb(Ie),Ee=new LE(x,M,z,be,ge,ct,U),me=new rw(x,Ie),Re=new UE,Ze=new zE(be),he=new tb(x,M,z,Pe,$,p,c),te=new XE(x,$,ge),N=new sw(I,Be,ge,Pe),ye=new ib(I,be,Be),nt=new hb(I,be,Be),Be.programs=Ee.programs,x.capabilities=ge,x.extensions=be,x.properties=Ie,x.renderLists=Re,x.shadowMap=te,x.state=Pe,x.info=Be}Me();const J=new nw(x,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(E){E!==void 0&&(C=E,this.setSize(V,K,!1))},this.getSize=function(E){return E.set(V,K)},this.setSize=function(E,F,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,K=F,t.width=Math.floor(E*C),t.height=Math.floor(F*C),Y===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(V*C,K*C).floor()},this.setDrawingBufferSize=function(E,F,Y){V=E,K=F,C=Y,t.width=Math.floor(E*Y),t.height=Math.floor(F*Y),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(le)},this.setViewport=function(E,F,Y,q){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,F,Y,q),Pe.viewport(P.copy(le).multiplyScalar(C).round())},this.getScissor=function(E){return E.copy(Le)},this.setScissor=function(E,F,Y,q){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,F,Y,q),Pe.scissor(G.copy(Le).multiplyScalar(C).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(E){Pe.setScissorTest(ke=E)},this.setOpaqueSort=function(E){W=E},this.setTransparentSort=function(E){se=E},this.getClearColor=function(E){return E.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor.apply(he,arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha.apply(he,arguments)},this.clear=function(E=!0,F=!0,Y=!0){let q=0;if(E){let O=!1;if(R!==null){const ue=R.texture.format;O=ue===Ru||ue===Cu||ue===Au}if(O){const ue=R.texture.type,Te=ue===Pi||ue===gr||ue===eo||ue===us||ue===wu||ue===Tu,Ne=he.getClearColor(),ce=he.getClearAlpha(),je=Ne.r,$e=Ne.g,Ue=Ne.b;Te?(g[0]=je,g[1]=$e,g[2]=Ue,g[3]=ce,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=je,_[1]=$e,_[2]=Ue,_[3]=ce,I.clearBufferiv(I.COLOR,0,_))}else q|=I.COLOR_BUFFER_BIT}F&&(q|=I.DEPTH_BUFFER_BIT),Y&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Re.dispose(),Ze.dispose(),Ie.dispose(),M.dispose(),z.dispose(),$.dispose(),ct.dispose(),N.dispose(),Ee.dispose(),J.dispose(),J.removeEventListener("sessionstart",Di),J.removeEventListener("sessionend",Mr),bn.stop()};function ne(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=Be.autoReset,F=te.enabled,Y=te.autoUpdate,q=te.needsUpdate,O=te.type;Me(),Be.autoReset=E,te.enabled=F,te.autoUpdate=Y,te.needsUpdate=q,te.type=O}function xe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ge(E){const F=E.target;F.removeEventListener("dispose",Ge),At(F)}function At(E){kt(E),Ie.remove(E)}function kt(E){const F=Ie.get(E).programs;F!==void 0&&(F.forEach(function(Y){Ee.releaseProgram(Y)}),E.isShaderMaterial&&Ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Y,q,O,ue){F===null&&(F=we);const Te=O.isMesh&&O.matrixWorld.determinant()<0,Ne=Un(E,F,Y,q,O);Pe.setMaterial(q,Te);let ce=Y.index,je=1;if(q.wireframe===!0){if(ce=ee.getWireframeAttribute(Y),ce===void 0)return;je=2}const $e=Y.drawRange,Ue=Y.attributes.position;let rt=$e.start*je,ze=($e.start+$e.count)*je;ue!==null&&(rt=Math.max(rt,ue.start*je),ze=Math.min(ze,(ue.start+ue.count)*je)),ce!==null?(rt=Math.max(rt,0),ze=Math.min(ze,ce.count)):Ue!=null&&(rt=Math.max(rt,0),ze=Math.min(ze,Ue.count));const lt=ze-rt;if(lt<0||lt===1/0)return;ct.setup(O,q,Ne,Y,ce);let at,ht=ye;if(ce!==null&&(at=Z.get(ce),ht=nt,ht.setIndex(at)),O.isMesh)q.wireframe===!0?(Pe.setLineWidth(q.wireframeLinewidth*Ce()),ht.setMode(I.LINES)):ht.setMode(I.TRIANGLES);else if(O.isLine){let Fe=q.linewidth;Fe===void 0&&(Fe=1),Pe.setLineWidth(Fe*Ce()),O.isLineSegments?ht.setMode(I.LINES):O.isLineLoop?ht.setMode(I.LINE_LOOP):ht.setMode(I.LINE_STRIP)}else O.isPoints?ht.setMode(I.POINTS):O.isSprite&&ht.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ht.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))ht.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Fe=O._multiDrawStarts,Yn=O._multiDrawCounts,pt=O._multiDrawCount,gn=ce?Z.get(ce).bytesPerElement:1,ut=Ie.get(q).currentProgram.getUniforms();for(let $t=0;$t<pt;$t++)ut.setValue(I,"_gl_DrawID",$t),ht.render(Fe[$t]/gn,Yn[$t])}else if(O.isInstancedMesh)ht.renderInstances(rt,lt,O.count);else if(Y.isInstancedBufferGeometry){const Fe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Yn=Math.min(Y.instanceCount,Fe);ht.renderInstances(rt,lt,Yn)}else ht.render(rt,lt)};function Je(E,F,Y){E.transparent===!0&&E.side===ti&&E.forceSinglePass===!1?(E.side=yn,E.needsUpdate=!0,pi(E,F,Y),E.side=$i,E.needsUpdate=!0,pi(E,F,Y),E.side=ti):pi(E,F,Y)}this.compile=function(E,F,Y=null){Y===null&&(Y=E),f=Ze.get(Y),f.init(F),y.push(f),Y.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),E!==Y&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const q=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ue=O.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){const Ne=ue[Te];Je(Ne,Y,O),q.add(Ne)}else Je(ue,Y,O),q.add(ue)}),y.pop(),f=null,q},this.compileAsync=function(E,F,Y=null){const q=this.compile(E,F,Y);return new Promise(O=>{function ue(){if(q.forEach(function(Te){Ie.get(Te).currentProgram.isReady()&&q.delete(Te)}),q.size===0){O(E);return}setTimeout(ue,10)}be.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Qt=null;function Et(E){Qt&&Qt(E)}function Di(){bn.stop()}function Mr(){bn.start()}const bn=new hm;bn.setAnimationLoop(Et),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(E){Qt=E,J.setAnimationLoop(E),E===null?bn.stop():bn.start()},J.addEventListener("sessionstart",Di),J.addEventListener("sessionend",Mr),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(F),F=J.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,F,R),f=Ze.get(E,y.length),f.init(F),y.push(f),He.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Q.setFromProjectionMatrix(He),De=this.localClippingEnabled,de=U.init(this.clippingPlanes,De),m=Re.get(E,v.length),m.init(),v.push(m),J.enabled===!0&&J.isPresenting===!0){const ue=x.xr.getDepthSensingMesh();ue!==null&&hi(ue,F,-1/0,x.sortObjects)}hi(E,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(W,se),ae=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ae&&he.addToRenderList(m,E),this.info.render.frame++,de===!0&&U.beginShadows();const Y=f.state.shadowsArray;te.render(Y,E,F),de===!0&&U.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,O=m.transmissive;if(f.setupLights(),F.isArrayCamera){const ue=F.cameras;if(O.length>0)for(let Te=0,Ne=ue.length;Te<Ne;Te++){const ce=ue[Te];_s(q,O,E,ce)}ae&&he.render(E);for(let Te=0,Ne=ue.length;Te<Ne;Te++){const ce=ue[Te];En(m,E,ce,ce.viewport)}}else O.length>0&&_s(q,O,E,F),ae&&he.render(E),En(m,E,F);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,F),ct.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(f=y[y.length-1],de===!0&&U.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function hi(E,F,Y,q){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Q.intersectsSprite(E)){q&&re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(He);const Te=$.update(E),Ne=E.material;Ne.visible&&m.push(E,Te,Ne,Y,re.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Q.intersectsObject(E))){const Te=$.update(E),Ne=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),re.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),re.copy(Te.boundingSphere.center)),re.applyMatrix4(E.matrixWorld).applyMatrix4(He)),Array.isArray(Ne)){const ce=Te.groups;for(let je=0,$e=ce.length;je<$e;je++){const Ue=ce[je],rt=Ne[Ue.materialIndex];rt&&rt.visible&&m.push(E,Te,rt,Y,re.z,Ue)}}else Ne.visible&&m.push(E,Te,Ne,Y,re.z,null)}}const ue=E.children;for(let Te=0,Ne=ue.length;Te<Ne;Te++)hi(ue[Te],F,Y,q)}function En(E,F,Y,q){const O=E.opaque,ue=E.transmissive,Te=E.transparent;f.setupLightsView(Y),de===!0&&U.setGlobalState(x.clippingPlanes,Y),q&&Pe.viewport(P.copy(q)),O.length>0&&Ii(O,F,Y),ue.length>0&&Ii(ue,F,Y),Te.length>0&&Ii(Te,F,Y),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function _s(E,F,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new _r(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?vr:Pi,minFilter:hr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const ue=f.state.transmissionRenderTarget[q.id],Te=q.viewport||P;ue.setSize(Te.z,Te.w);const Ne=x.getRenderTarget();x.setRenderTarget(ue),x.getClearColor(X),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),ae&&he.render(Y);const ce=x.toneMapping;x.toneMapping=ji;const je=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),de===!0&&U.setGlobalState(x.clippingPlanes,q),Ii(E,Y,q),w.updateMultisampleRenderTarget(ue),w.updateRenderTargetMipmap(ue),be.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ue=0,rt=F.length;Ue<rt;Ue++){const ze=F[Ue],lt=ze.object,at=ze.geometry,ht=ze.material,Fe=ze.group;if(ht.side===ti&&lt.layers.test(q.layers)){const Yn=ht.side;ht.side=yn,ht.needsUpdate=!0,yr(lt,Y,q,at,ht,Fe),ht.side=Yn,ht.needsUpdate=!0,$e=!0}}$e===!0&&(w.updateMultisampleRenderTarget(ue),w.updateRenderTargetMipmap(ue))}x.setRenderTarget(Ne),x.setClearColor(X,j),je!==void 0&&(q.viewport=je),x.toneMapping=ce}function Ii(E,F,Y){const q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ue=E.length;O<ue;O++){const Te=E[O],Ne=Te.object,ce=Te.geometry,je=q===null?Te.material:q,$e=Te.group;Ne.layers.test(Y.layers)&&yr(Ne,F,Y,ce,je,$e)}}function yr(E,F,Y,q,O,ue){E.onBeforeRender(x,F,Y,q,O,ue),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,F,Y,q,E,ue),O.transparent===!0&&O.side===ti&&O.forceSinglePass===!1?(O.side=yn,O.needsUpdate=!0,x.renderBufferDirect(Y,F,q,O,E,ue),O.side=$i,O.needsUpdate=!0,x.renderBufferDirect(Y,F,q,O,E,ue),O.side=ti):x.renderBufferDirect(Y,F,q,O,E,ue),E.onAfterRender(x,F,Y,q,O,ue)}function pi(E,F,Y){F.isScene!==!0&&(F=we);const q=Ie.get(E),O=f.state.lights,ue=f.state.shadowsArray,Te=O.state.version,Ne=Ee.getParameters(E,O.state,ue,F,Y),ce=Ee.getProgramCacheKey(Ne);let je=q.programs;q.environment=E.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(E.isMeshStandardMaterial?z:M).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,je===void 0&&(E.addEventListener("dispose",Ge),je=new Map,q.programs=je);let $e=je.get(ce);if($e!==void 0){if(q.currentProgram===$e&&q.lightsStateVersion===Te)return br(E,Ne),$e}else Ne.uniforms=Ee.getUniforms(E),E.onBeforeCompile(Ne,x),$e=Ee.acquireProgram(Ne,ce),je.set(ce,$e),q.uniforms=Ne.uniforms;const Ue=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=U.uniform),br(E,Ne),q.needsLights=ka(E),q.lightsStateVersion=Te,q.needsLights&&(Ue.ambientLightColor.value=O.state.ambient,Ue.lightProbe.value=O.state.probe,Ue.directionalLights.value=O.state.directional,Ue.directionalLightShadows.value=O.state.directionalShadow,Ue.spotLights.value=O.state.spot,Ue.spotLightShadows.value=O.state.spotShadow,Ue.rectAreaLights.value=O.state.rectArea,Ue.ltc_1.value=O.state.rectAreaLTC1,Ue.ltc_2.value=O.state.rectAreaLTC2,Ue.pointLights.value=O.state.point,Ue.pointLightShadows.value=O.state.pointShadow,Ue.hemisphereLights.value=O.state.hemi,Ue.directionalShadowMap.value=O.state.directionalShadowMap,Ue.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ue.spotShadowMap.value=O.state.spotShadowMap,Ue.spotLightMatrix.value=O.state.spotLightMatrix,Ue.spotLightMap.value=O.state.spotLightMap,Ue.pointShadowMap.value=O.state.pointShadowMap,Ue.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=$e,q.uniformsList=null,$e}function Sr(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=va.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function br(E,F){const Y=Ie.get(E);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Un(E,F,Y,q,O){F.isScene!==!0&&(F=we),w.resetTextureUnits();const ue=F.fog,Te=q.isMeshStandardMaterial?F.environment:null,Ne=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ms,ce=(q.isMeshStandardMaterial?z:M).get(q.envMap||Te),je=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!Y.morphAttributes.position,rt=!!Y.morphAttributes.normal,ze=!!Y.morphAttributes.color;let lt=ji;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(lt=x.toneMapping);const at=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ht=at!==void 0?at.length:0,Fe=Ie.get(q),Yn=f.state.lights;if(de===!0&&(De===!0||E!==S)){const vn=E===S&&q.id===b;U.setState(q,E,vn)}let pt=!1;q.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Yn.state.version||Fe.outputColorSpace!==Ne||O.isBatchedMesh&&Fe.batching===!1||!O.isBatchedMesh&&Fe.batching===!0||O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Fe.instancing===!1||!O.isInstancedMesh&&Fe.instancing===!0||O.isSkinnedMesh&&Fe.skinning===!1||!O.isSkinnedMesh&&Fe.skinning===!0||O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null||Fe.envMap!==ce||q.fog===!0&&Fe.fog!==ue||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==U.numPlanes||Fe.numIntersection!==U.numIntersection)||Fe.vertexAlphas!==je||Fe.vertexTangents!==$e||Fe.morphTargets!==Ue||Fe.morphNormals!==rt||Fe.morphColors!==ze||Fe.toneMapping!==lt||Fe.morphTargetsCount!==ht)&&(pt=!0):(pt=!0,Fe.__version=q.version);let gn=Fe.currentProgram;pt===!0&&(gn=pi(q,F,O));let ut=!1,$t=!1,Ui=!1;const St=gn.getUniforms(),wn=Fe.uniforms;if(Pe.useProgram(gn.program)&&(ut=!0,$t=!0,Ui=!0),q.id!==b&&(b=q.id,$t=!0),ut||S!==E){Pe.buffers.depth.getReversed()?(_e.copy(E.projectionMatrix),Yx(_e),qx(_e),St.setValue(I,"projectionMatrix",_e)):St.setValue(I,"projectionMatrix",E.projectionMatrix),St.setValue(I,"viewMatrix",E.matrixWorldInverse);const qn=St.map.cameraPosition;qn!==void 0&&qn.setValue(I,B.setFromMatrixPosition(E.matrixWorld)),ge.logarithmicDepthBuffer&&St.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&St.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,$t=!0,Ui=!0)}if(O.isSkinnedMesh){St.setOptional(I,O,"bindMatrix"),St.setOptional(I,O,"bindMatrixInverse");const vn=O.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),St.setValue(I,"boneTexture",vn.boneTexture,w))}O.isBatchedMesh&&(St.setOptional(I,O,"batchingTexture"),St.setValue(I,"batchingTexture",O._matricesTexture,w),St.setOptional(I,O,"batchingIdTexture"),St.setValue(I,"batchingIdTexture",O._indirectTexture,w),St.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&St.setValue(I,"batchingColorTexture",O._colorsTexture,w));const Ki=Y.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&Oe.update(O,Y,gn),($t||Fe.receiveShadow!==O.receiveShadow)&&(Fe.receiveShadow=O.receiveShadow,St.setValue(I,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(wn.envMap.value=ce,wn.flipEnvMap.value=ce.isCubeTexture&&ce.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(wn.envMapIntensity.value=F.environmentIntensity),$t&&(St.setValue(I,"toneMappingExposure",x.toneMappingExposure),Fe.needsLights&&Oa(wn,Ui),ue&&q.fog===!0&&me.refreshFogUniforms(wn,ue),me.refreshMaterialUniforms(wn,q,C,K,f.state.transmissionRenderTarget[E.id]),va.upload(I,Sr(Fe),wn,w)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(va.upload(I,Sr(Fe),wn,w),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&St.setValue(I,"center",O.center),St.setValue(I,"modelViewMatrix",O.modelViewMatrix),St.setValue(I,"normalMatrix",O.normalMatrix),St.setValue(I,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const vn=q.uniformsGroups;for(let qn=0,ii=vn.length;qn<ii;qn++){const Er=vn[qn];N.update(Er,gn),N.bind(Er,gn)}}return gn}function Oa(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ka(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,F,Y){Ie.get(E.texture).__webglTexture=F,Ie.get(E.depthTexture).__webglTexture=Y;const q=Ie.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const Y=Ie.get(E);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Y=0){R=E,T=F,A=Y;let q=!0,O=null,ue=!1,Te=!1;if(E){const ce=Ie.get(E);if(ce.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(ce.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(ce.__hasExternalTextures)w.rebindTextures(E,Ie.get(E.texture).__webglTexture,Ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ue=E.depthTexture;if(ce.__boundDepthTexture!==Ue){if(Ue!==null&&Ie.has(Ue)&&(E.width!==Ue.image.width||E.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const je=E.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Te=!0);const $e=Ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[F])?O=$e[F][Y]:O=$e[F],ue=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?O=Ie.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?O=$e[Y]:O=$e,P.copy(E.viewport),G.copy(E.scissor),H=E.scissorTest}else P.copy(le).multiplyScalar(C).floor(),G.copy(Le).multiplyScalar(C).floor(),H=ke;if(Pe.bindFramebuffer(I.FRAMEBUFFER,O)&&q&&Pe.drawBuffers(E,O),Pe.viewport(P),Pe.scissor(G),Pe.setScissorTest(H),ue){const ce=Ie.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,ce.__webglTexture,Y)}else if(Te){const ce=Ie.get(E.texture),je=F||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ce.__webglTexture,Y||0,je)}b=-1},this.readRenderTargetPixels=function(E,F,Y,q,O,ue,Te){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Ne=Ne[Te]),Ne){Pe.bindFramebuffer(I.FRAMEBUFFER,Ne);try{const ce=E.texture,je=ce.format,$e=ce.type;if(!ge.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-q&&Y>=0&&Y<=E.height-O&&I.readPixels(F,Y,q,O,Ye.convert(je),Ye.convert($e),ue)}finally{const ce=R!==null?Ie.get(R).__webglFramebuffer:null;Pe.bindFramebuffer(I.FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(E,F,Y,q,O,ue,Te){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Ne=Ne[Te]),Ne){const ce=E.texture,je=ce.format,$e=ce.type;if(!ge.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-q&&Y>=0&&Y<=E.height-O){Pe.bindFramebuffer(I.FRAMEBUFFER,Ne);const Ue=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ue),I.bufferData(I.PIXEL_PACK_BUFFER,ue.byteLength,I.STREAM_READ),I.readPixels(F,Y,q,O,Ye.convert(je),Ye.convert($e),0);const rt=R!==null?Ie.get(R).__webglFramebuffer:null;Pe.bindFramebuffer(I.FRAMEBUFFER,rt);const ze=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Xx(I,ze,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ue),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ue),I.deleteBuffer(Ue),I.deleteSync(ze),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,Y=0){E.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-Y),O=Math.floor(E.image.width*q),ue=Math.floor(E.image.height*q),Te=F!==null?F.x:0,Ne=F!==null?F.y:0;w.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Te,Ne,O,ue),Pe.unbindTexture()},this.copyTextureToTexture=function(E,F,Y=null,q=null,O=0){E.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],F=arguments[2],O=arguments[3]||0,Y=null);let ue,Te,Ne,ce,je,$e,Ue,rt,ze;const lt=E.isCompressedTexture?E.mipmaps[O]:E.image;Y!==null?(ue=Y.max.x-Y.min.x,Te=Y.max.y-Y.min.y,Ne=Y.isBox3?Y.max.z-Y.min.z:1,ce=Y.min.x,je=Y.min.y,$e=Y.isBox3?Y.min.z:0):(ue=lt.width,Te=lt.height,Ne=lt.depth||1,ce=0,je=0,$e=0),q!==null?(Ue=q.x,rt=q.y,ze=q.z):(Ue=0,rt=0,ze=0);const at=Ye.convert(F.format),ht=Ye.convert(F.type);let Fe;F.isData3DTexture?(w.setTexture3D(F,0),Fe=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(w.setTexture2DArray(F,0),Fe=I.TEXTURE_2D_ARRAY):(w.setTexture2D(F,0),Fe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const Yn=I.getParameter(I.UNPACK_ROW_LENGTH),pt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),gn=I.getParameter(I.UNPACK_SKIP_PIXELS),ut=I.getParameter(I.UNPACK_SKIP_ROWS),$t=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,lt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,lt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ce),I.pixelStorei(I.UNPACK_SKIP_ROWS,je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$e);const Ui=E.isDataArrayTexture||E.isData3DTexture,St=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const wn=Ie.get(E),Ki=Ie.get(F),vn=Ie.get(wn.__renderTarget),qn=Ie.get(Ki.__renderTarget);Pe.bindFramebuffer(I.READ_FRAMEBUFFER,vn.__webglFramebuffer),Pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let ii=0;ii<Ne;ii++)Ui&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.get(E).__webglTexture,O,$e+ii),E.isDepthTexture?(St&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.get(F).__webglTexture,O,ze+ii),I.blitFramebuffer(ce,je,ue,Te,Ue,rt,ue,Te,I.DEPTH_BUFFER_BIT,I.NEAREST)):St?I.copyTexSubImage3D(Fe,O,Ue,rt,ze+ii,ce,je,ue,Te):I.copyTexSubImage2D(Fe,O,Ue,rt,ze+ii,ce,je,ue,Te);Pe.bindFramebuffer(I.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else St?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Fe,O,Ue,rt,ze,ue,Te,Ne,at,ht,lt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Fe,O,Ue,rt,ze,ue,Te,Ne,at,lt.data):I.texSubImage3D(Fe,O,Ue,rt,ze,ue,Te,Ne,at,ht,lt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,O,Ue,rt,ue,Te,at,ht,lt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,O,Ue,rt,lt.width,lt.height,at,lt.data):I.texSubImage2D(I.TEXTURE_2D,O,Ue,rt,ue,Te,at,ht,lt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Yn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$t),O===0&&F.generateMipmaps&&I.generateMipmap(Fe),Pe.unbindTexture()},this.copyTextureToTexture3D=function(E,F,Y=null,q=null,O=0){return E.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,Y,q,O)},this.initRenderTarget=function(E){Ie.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),Pe.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,Pe.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}class aw extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gh extends mn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=In,u=In,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jr extends co{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const wa=new k,Ta=new k,vh=new Ot,Us=new rm,Yo=new Na,zc=new k,_h=new k;class xm extends Sn{constructor(e=new un,t=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)wa.fromBufferAttribute(t,r-1),Ta.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=wa.distanceTo(Ta);e.setAttribute("lineDistance",new Ht(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(r),Yo.radius+=s,e.ray.intersectsSphere(Yo)===!1)return;vh.copy(r).invert(),Us.copy(e.ray).applyMatrix4(vh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=u.getX(_),v=u.getX(_+1),y=qo(this,e,Us,c,f,v);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),f=qo(this,e,Us,c,_,m);f&&t.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=qo(this,e,Us,c,_,_+1);f&&t.push(f)}if(this.isLineLoop){const _=qo(this,e,Us,c,g-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function qo(n,e,t,i,r,s){const o=n.geometry.attributes.position;if(wa.fromBufferAttribute(o,r),Ta.fromBufferAttribute(o,s),t.distanceSqToSegment(wa,Ta,zc,_h)>i)return;zc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(zc);if(!(c<e.near||c>e.far))return{distance:c,point:_h.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const xh=new k,Mh=new k;class Ns extends xm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)xh.fromBufferAttribute(t,r),Mh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+xh.distanceTo(Mh);e.setAttribute("lineDistance",new Ht(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Du extends un{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new Ht(s,3)),this.setAttribute("normal",new Ht(s.slice(),3)),this.setAttribute("uv",new Ht(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new k,x=new k,L=new k;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],x),p(t[T+2],L),c(y,x,L,v)}function c(v,y,x,L){const T=L+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const b=v.clone().lerp(x,R/T),S=y.clone().lerp(x,R/T),P=T-R;for(let G=0;G<=P;G++)G===0&&R===T?A[R][G]=b:A[R][G]=b.clone().lerp(S,G/P)}for(let R=0;R<T;R++)for(let b=0;b<2*(T-R)-1;b++){const S=Math.floor(b/2);b%2===0?(d(A[R][S+1]),d(A[R+1][S]),d(A[R][S])):(d(A[R][S+1]),d(A[R+1][S+1]),d(A[R+1][S]))}}function l(v){const y=new k;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(v),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function u(){const v=new k;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const x=m(v)/2/Math.PI+.5,L=f(v)/Math.PI+.5;o.push(x,1-L)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],L=o[v+4],T=Math.max(y,x,L),A=Math.min(y,x,L);T>.9&&A<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),L<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function p(v,y){const x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const v=new k,y=new k,x=new k,L=new k,T=new vt,A=new vt,R=new vt;for(let b=0,S=0;b<s.length;b+=9,S+=6){v.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),T.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),L.copy(v).add(y).add(x).divideScalar(3);const P=m(L);_(T,S+0,v,P),_(A,S+2,y,P),_(R,S+4,x,P)}}function _(v,y,x,L){L<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=L/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Du(e.vertices,e.indices,e.radius,e.details)}}const jo=new k,$o=new k,Hc=new k,Ko=new Gn;class Zo extends un{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(ga*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:_,b:m,c:f}=Ko;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),Ko.getNormal(Hc),h[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){const y=(v+1)%3,x=h[v],L=h[y],T=Ko[u[v]],A=Ko[u[y]],R=`${x}_${L}`,b=`${L}_${x}`;b in d&&d[b]?(Hc.dot(d[b].normal)<=s&&(p.push(T.x,T.y,T.z),p.push(A.x,A.y,A.z)),d[b]=null):R in d||(d[R]={index0:l[v],index1:l[y],normal:Hc.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:m}=d[g];jo.fromBufferAttribute(a,_),$o.fromBufferAttribute(a,m),p.push(jo.x,jo.y,jo.z),p.push($o.x,$o.y,$o.z)}this.setAttribute("position",new Ht(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class js extends Du{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new js(e.radius,e.detail)}}class Iu extends un{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new k,h=new k,d=new k;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const _=g/r*s,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const _=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,v=(r+1)*p+g;o.push(_,m,v),o.push(m,f,v)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Iu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class yh extends Jr{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bu);const Sh=new Map,Yl=new Set,cw=new Set,lw=new Set;function uw(n,e){return Sh.set(n,e),Yl.add(n),cw.forEach(t=>t()),()=>{Sh.delete(n),Yl.delete(n)}}function fw(n){Yl.add(n),lw.forEach(e=>e())}const Mm=ie.createContext("original");Mm.Provider;const dw=()=>ie.useContext(Mm);ie.createContext(null);const hw="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z",pw=10,Ln=pw/2,Qn=1.65,Wi=8,li=192,ss=6,ql=8,Ft=Math.PI/180,Ei=2.6,zs=16*Ft,Jo=88.5*Ft,ym=38,Aa=Math.tan(ym*.5*Ft),jl=40075016686e-3;function mw(n=1){const e=Math.max(.25,Math.min(4,Number.isFinite(n)&&n>0?n:1));return e>=1?[Ln,Ln/e]:[Ln*e,Ln]}function Xr(n,e,t,i,r=Ln,s=Ln){const o=Math.max(.65,Math.min(3,e)),a=r/(Aa*o),c=s/Aa,l=Math.min(a,c),u=n>78*Ft,h=Math.max(0,Math.min(1,(n-zs)/(54*Ft))),d=u?Math.max(4.6,l*.96):Math.max(5.6,Math.min(7.8+1.4*h,l*1.12));return t?Math.max(d,13.5+i*1.45):d}function bh(n,e,t,i=Ln,r=Ln){const s=Math.max(.65,Math.min(3,t)),o=Math.max(0,Math.min(1,(e-n)/Math.max(.5,e-Ei))),a=n*Aa,c=a*s,l=Math.max(0,Math.min(i*.72,(.35+.65*o)*i,Math.max(.3,i-c*.55))),u=Math.max(0,Math.min(r*.72,(.35+.65*o)*r,Math.max(.3,r-a*.55)));return[l,u]}const Sm="https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png",Qo=new Map;function bm(n){const e=Qo.get(n);if(e)return e;const t=new Promise((i,r)=>{const s=new Image;s.crossOrigin="anonymous",s.decoding="async",s.onload=()=>{try{const o=s.naturalWidth||s.width,a=s.naturalHeight||s.height,c=document.createElement("canvas");c.width=o,c.height=a;const l=c.getContext("2d",{willReadFrequently:!0});if(!l)throw new Error("2D canvas context unavailable for DEM decode");l.drawImage(s,0,0);const u=l.getImageData(0,0,o,a);i({data:u.data,width:o,height:a})}catch(o){Qo.delete(n),r(o instanceof Error?o:new Error(String(o)))}},s.onerror=()=>{Qo.delete(n),r(new Error(`Failed to load elevation image: ${n}`))},s.src=n});return Qo.set(n,t),t}function Em(n,e,t,i,r){if(i==="terrarium")return n*256+e+t/256-32768;if(i==="mapbox")return-1e4+(n*65536+e*256+t)*.1;const s=(.299*n+.587*e+.114*t)/255;return r[0]+s*(r[1]-r[0])}function wm(n,e,t){const i=2**t,r=Math.max(-85.0511,Math.min(85.0511,n)),s=(e+180)/360*i,o=r*Ft,a=(1-Math.log(Math.tan(o)+1/Math.cos(o))/Math.PI)/2*i;return[s,a]}function gw(n,e,t=1.15){const i=Math.max(.15,Math.cos(Math.max(-85,Math.min(85,n))*Ft)),r=jl*i,s=Math.max(.85,Math.min(6,t)),o=Math.max(.25,e)*2e3/s,a=Math.round(Math.log2(Math.max(1,r/o)));return Math.max(2,Math.min(14,a))}function Tm(n){const e=Math.max(.25,n.radiusKm??12);let t=n.zoom!==void 0?Math.max(2,Math.min(14,Math.round(n.zoom))):gw(n.lat,e,n.tiles??1.2);const i=Math.max(.15,Math.cos(Math.max(-85,Math.min(85,n.lat))*Ft));for(;t>2;){const l=2**t,u=jl*i/l;if(e*2e3/u<=ql-1)break;t--}const r=2**t,s=jl*i/r,o=e*1e3/s,[a,c]=wm(n.lat,n.lng,t);return{radiusKm:e,zoom:t,n:r,halfTiles:o,cx:a,cy:c}}async function Am(n,e){const{zoom:t,n:i,halfTiles:r,cx:s,cy:o}=Tm(n),a=n.tileUrl??Sm,c=n.encoding??"terrarium",l=Math.floor(s-r),u=Math.floor(s+r),h=Math.max(0,Math.floor(o-r)),d=Math.min(i-1,Math.floor(o+r)),p=new Map,g=[];for(let G=h;G<=d;G++)for(let H=l;H<=u;H++){const X=(H%i+i)%i,j=a.replace("{z}",String(t)).replace("{x}",String(X)).replace("{y}",String(G)),V=`${H},${G}`;g.push(bm(j).then(K=>{p.set(V,K)}))}await Promise.all(g);const _=p.values().next().value,m=_?.width??256,f=_?.height??256,v=p.size,y=e??Math.min(256,Math.max(128,Math.round(Math.max(u-l+1,d-h+1)*96))),x=(G,H)=>{const X=Math.floor(G/m),j=Math.floor(H/f),V=Math.max(l,Math.min(u,X)),K=Math.max(h,Math.min(d,j)),C=p.get(`${V},${K}`);if(!C)return 0;const W=X<l?0:X>u?m-1:(G%m+m)%m,le=((j<h?0:j>d?f-1:(H%f+f)%f)*C.width+W)*4;return Em(C.data[le],C.data[le+1],C.data[le+2],c,[0,1e3])},L=(G,H)=>{const X=G*m-.5,j=H*f-.5,V=Math.floor(X),K=Math.floor(j),C=X-V,W=j-K,se=x(V,K),le=x(V+1,K),Le=x(V,K+1),ke=x(V+1,K+1);return se+(le-se)*C+(Le-se)*W+(se-le-Le+ke)*C*W},T=new Array(y);let A=1/0,R=-1/0;const b=s-r,S=o-r,P=r*2;for(let G=0;G<y;G++){const H=new Array(y),X=S+G/(y-1)*P;for(let j=0;j<y;j++){const V=b+j/(y-1)*P,K=L(V,X);H[j]=K,K<A&&(A=K),K>R&&(R=K)}T[G]=H}return{data:T,range:[Math.round(A),Math.round(R)],zoom:t,tileCount:v}}async function $l(n,e=128){const t=await bm(n.src),i=n.encoding??"grayscale",r=n.range??[0,1e3],s=new Array(e);let o=1/0,a=-1/0;for(let c=0;c<e;c++){const l=new Array(e),u=c/(e-1)*(t.height-1),h=Math.floor(u),d=Math.min(t.height-1,h+1),p=u-h;for(let g=0;g<e;g++){const _=g/(e-1)*(t.width-1),m=Math.floor(_),f=Math.min(t.width-1,m+1),v=_-m,y=(b,S)=>{const P=(S*t.width+b)*4;return Em(t.data[P],t.data[P+1],t.data[P+2],i,r)},x=y(m,h),L=y(f,h),T=y(m,d),A=y(f,d),R=x+(L-x)*v+(T-x)*p+(x-L-T+A)*v*p;l[g]=R,R<o&&(o=R),R>a&&(a=R)}s[c]=l}return{data:s,range:i==="grayscale"?r:[Math.round(o),Math.round(a)]}}function vw(n,e,t){const i=n.length,r=i>0?n[0].length:0;if(i<2||r<2)return Array.from({length:e},()=>Array.from({length:t},()=>0));if(i===e&&r===t)return n;const s=new Array(e);for(let o=0;o<e;o++){const a=o/(e-1)*(i-1),c=Math.floor(a),l=Math.min(i-1,c+1),u=a-c,h=new Array(t);for(let d=0;d<t;d++){const p=d/(t-1)*(r-1),g=Math.floor(p),_=Math.min(r-1,g+1),m=p-g,f=n[c][g],v=n[c][_],y=n[l][g],x=n[l][_];h[d]=f+(v-f)*m+(y-f)*u+(f-v-y+x)*m*u}s[o]=h}return s}function Cm(n,e){const t=n.length,i=t>0?Math.max(...n.map(T=>T.length),0):0;if(t===0||i===0)return{data:[[0,0],[0,0]],range:e?.range??[0,500],cols:1,rows:1,aspect:1};let r=0,s=0;for(let T=0;T<t;T++){for(let A=0;A<n[T].length;A++){const R=n[T][A];if(R&&R.length>=2&&R[0].length>=2){r=R.length,s=R[0].length;break}}if(r>0)break}const o=Math.max(t,i),a=Math.max(24,Math.min(128,Math.floor(384/o))),c=e?.tileResolution?Math.max(8,Math.min(128,Math.round(e.tileResolution))):Math.max(8,Math.min(a,r||a)),l=e?.tileResolution?Math.max(8,Math.min(128,Math.round(e.tileResolution))):Math.max(8,Math.min(a,s||a)),u=c-1,h=l-1,d=t*u+1,p=i*h+1,g=new Float64Array(d*p),_=new Uint8Array(d*p),m=[];for(let T=0;T<t;T++){const A=[];for(let R=0;R<i;R++){const b=n[T]?.[R],S=b&&b.length>=2?vw(b,c,l):null;if(A.push(S),!S)continue;const P=T*u,G=R*h;for(let H=0;H<c;H++){const X=(P+H)*p,j=S[H];for(let V=0;V<l;V++){const K=X+G+V,C=j[V];Number.isFinite(C)&&(g[K]+=C,_[K]+=1)}}}m.push(A)}const f=new Array(d);for(let T=0;T<d;T++){const A=new Array(p),R=T*p;for(let b=0;b<p;b++){const S=_[R+b];A[b]=S>0?g[R+b]/S:0}f[T]=A}const v=Math.max(0,Math.min(Math.floor(Math.min(u,h)/2),Math.round(e?.seamBlend??0)));if(v>0){for(let T=1;T<i;T++){const A=T*h;for(let R=0;R<d;R++){const b=m[Math.min(t-1,Math.floor(R/u))]?.[T-1],S=m[Math.min(t-1,Math.floor(R/u))]?.[T];if(!b||!S)continue;const P=R-Math.min(t-1,Math.floor(R/u))*u,G=b[P][l-1],X=(S[P][0]-G)*.5;for(let j=1;j<=v;j++){const V=.5*(1+Math.cos(Math.PI*j/(v+1)));f[R][A-j]+=X*V,f[R][A+j]-=X*V}}}for(let T=1;T<t;T++){const A=T*u;for(let R=0;R<p;R++){const b=Math.min(i-1,Math.floor(R/h)),S=m[T-1]?.[b],P=m[T]?.[b];if(!S||!P)continue;const G=R-b*h,H=S[c-1][G],j=(P[0][G]-H)*.5;for(let V=1;V<=v;V++){const K=.5*(1+Math.cos(Math.PI*V/(v+1)));f[A-V][R]+=j*K,f[A+V][R]-=j*K}}}}let y=1/0,x=-1/0;for(let T=0;T<d;T++){const A=f[T];for(let R=0;R<p;R++){const b=A[R];b<y&&(y=b),b>x&&(x=b)}}const L=e?.range??[Math.round(Number.isFinite(y)?y:0),Math.round(Number.isFinite(x)?x:500)];return{data:f,range:L,cols:i,rows:t,aspect:i/t}}function Uu(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&!("type"in n)&&typeof n.z=="number"&&typeof n.x=="number"&&typeof n.y=="number"}function Nu(n){if(!Array.isArray(n.tiles)||n.tiles.length===0)return[];if(Array.isArray(n.tiles[0])&&typeof n.tiles[0][0]!="number")return n.tiles;const e=n.tiles;if(n.cols===void 0&&e.every(s=>Uu(s))){const s=e;let o=1/0,a=-1/0,c=1/0,l=-1/0;for(const p of s)p.x<o&&(o=p.x),p.x>a&&(a=p.x),p.y<c&&(c=p.y),p.y>l&&(l=p.y);const u=Math.min(ql,a-o+1),h=Math.min(ql,l-c+1),d=Array.from({length:h},()=>Array.from({length:u},()=>null));for(const p of s){const g=p.y-c,_=p.x-o;g>=0&&g<h&&_>=0&&_<u&&(d[g][_]=p)}return d}const t=Math.max(1,Math.round(n.cols??Math.ceil(Math.sqrt(e.length)))),i=Math.ceil(e.length/t),r=[];for(let s=0;s<i;s++){const o=[];for(let a=0;a<t;a++)o.push(e[s*t+a]??null);r.push(o)}return r}function Rm(n){return n?Uu(n)||Fu(n)||Ou(n):!1}async function _w(n){const e=Nu(n),t=e.length,i=t>0?Math.max(...e.map(a=>a.length),0):0,r=Math.max(1,t,i),s=Math.max(24,Math.min(128,Math.round(n.tileResolution??Math.floor(320/r)))),o=await Promise.all(e.map(a=>Promise.all(a.map(async c=>{if(!c)return null;if(Uu(c)){const u=(c.tileUrl??Sm).replace("{z}",String(c.z)).replace("{x}",String(c.x)).replace("{y}",String(c.y));return(await $l({src:u,encoding:c.encoding??"terrarium"},s)).data}return Fu(c)?(await Am(c,s)).data:Ou(c)?(await $l(c,s)).data:Ca(c)?$s(c,s).data:Array.isArray(c)?c:Kl(c)?c.data:typeof c=="function"?$s({type:"custom",sample:c},s).data:null}))));return Cm(o,{range:n.range,tileResolution:n.tileResolution,seamBlend:n.seamBlend})}function Hs(n,e,t=1,i){const r=n.length,s=r>0?n[0].length:0;if(r<2||s<2)return{normAt:()=>0,valueAt:()=>0,range:e??[0,500],isFlat:!0,aspect:1};let o=1/0,a=-1/0;for(let _=0;_<r;_++)for(let m=0;m<s;m++){const f=n[_][m];Number.isFinite(f)&&(f<o&&(o=f),f>a&&(a=f))}Number.isFinite(o)||(o=0,a=0);const c=a-o,l=e??[Math.round(o),Math.round(a)],u=e?Math.min(e[0],o):o,h=e?Math.max(e[1],a):a,d=Math.max(t,h-u),p=c<Math.min(t,.001),g=(_,m)=>{const f=Math.max(0,Math.min(1,(_+1)*.5))*(s-1),v=Math.max(0,Math.min(1,(m+1)*.5))*(r-1),y=Math.floor(f),x=Math.floor(v),L=Math.min(s-1,y+1),T=Math.min(r-1,x+1),A=f-y,R=v-x,b=n[x][y],S=n[x][L],P=n[T][y],G=n[T][L];return b+(S-b)*A+(P-b)*R+(b-S-P+G)*A*R};return{valueAt:g,normAt:(_,m)=>Math.max(0,(g(_,m)-u)/d),range:l,isFlat:p,aspect:i??s/r}}function xw(n,e){let t=1/0,i=-1/0;for(let c=0;c<=16;c++){const l=c/16*2-1;for(let u=0;u<=16;u++){const h=u/16*2-1,d=n(h,l);Number.isFinite(d)&&(d<t&&(t=d),d>i&&(i=d))}}Number.isFinite(t)||(t=0,i=0);const r=i-t,s=r<1e-4,o=i<=1.25&&t>=-.25&&e!==void 0,a=e??(o?[0,1e3]:[Math.round(t),Math.round(i||500)]);return{isFlat:s,range:a,normAt:(c,l)=>{const u=n(c,l);return!Number.isFinite(u)||s?0:o?Math.max(0,u):(u-t)/Math.max(1e-4,r)},valueAt:(c,l)=>{const u=n(c,l);return Number.isFinite(u)?o?a[0]+u*(a[1]-a[0]):u:a[0]}}}function Fu(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="geo"}function Pm(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="tiles"}function Ca(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="custom"}function Ou(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="heightmap"}function Kl(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="grid"}function ea(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return i=(i^i>>>13)>>>0,i=Math.imul(i,1274126177)>>>0,((i^i>>>16)>>>0)/4294967295}function Lm(n,e,t){const i=Math.floor(n),r=Math.floor(e),s=n-i,o=e-r,a=s*s*(3-2*s),c=o*o*(3-2*o),l=ea(i,r,t),u=ea(i+1,r,t),h=ea(i,r+1,t),d=ea(i+1,r+1,t);return l+(u-l)*a+(h-l)*c+(l-u-h+d)*a*c}function Vc(n,e,t,i){let r=0,s=.5,o=1,a=0;for(let c=0;c<i;c++)r+=s*Lm(n*o,e*o,t+c*31),a+=s,o*=2.04,s*=.5;return a>0?r/a:0}function Mw(n,e,t,i){let r=0,s=.55,o=1.15,a=1,c=0;for(let l=0;l<i;l++){const u=Lm(n*o,e*o,t+l*53)*2-1;let h=1-Math.abs(u);h*=h*a,a=Math.max(.15,Math.min(1,h*1.85)),r+=h*s,c+=s,o*=2.12,s*=.48}return c>0?r/c:0}function $s(n,e=128){if(n.data&&n.data.length>0){let g=1/0,_=-1/0;for(const f of n.data)for(const v of f)Number.isFinite(v)&&(v<g&&(g=v),v>_&&(_=v));const m=n.range??[Math.round(Number.isFinite(g)?g:0),Math.round(Number.isFinite(_)?_:1e3)];return{data:n.data,range:m}}const[t,i]=n.range??[0,1600],r=Math.max(1,i-t);if(n.sample){const g=[];let _=1/0,m=-1/0;for(let v=0;v<e;v++){const y=v/(e-1)*2-1,x=[];for(let L=0;L<e;L++){const T=L/(e-1)*2-1,A=n.sample(T,y),R=Number.isFinite(A)?A:t;R<_&&(_=R),R>m&&(m=R),x.push(R)}g.push(x)}const f=n.range??[Math.round(_),Math.round(m||i)];return{data:g,range:f}}const s=Math.round(n.seed??1),o=Math.max(0,Math.min(1,n.roughness??.48)),a=Math.max(1,Math.min(6,Math.round(n.octaves??5))),c=n.features??[],l=c.length>0,u=[];let h=1/0,d=-1/0;for(let g=0;g<e;g++){const _=g/(e-1)*2-1,m=[];for(let f=0;f<e;f++){const v=f/(e-1)*2-1,y=(Vc(v*1.9+3.1,_*1.9-1.7,s+17,3)-.5)*.42,x=(Vc(v*1.9-2.4,_*1.9+4.3,s+41,3)-.5)*.42,L=Mw((v+y)*2.15,(_+x)*2.15,s,a),T=Vc((v+y*.5)*1.3,(_+x*.5)*1.3,s+97,3);let A=l?(.14+L*.46+T*.16)*(.35+o*.9):L*(.55+o*.45)+T*.25;for(let b=0;b<c.length;b++){const S=c[b],P=v-S.x,G=_-S.z,H=Math.max(.05,S.radius??.35),X=Math.abs(S.height)<=1.5?S.height:S.height/r,j=1+(T-.5)*.24*o;if(S.kind==="caldera"){const V=Math.hypot(P,G)/(H*j),K=Math.max(.12,Math.min(.75,S.rim??.32)),C=Math.exp(-Math.pow((V-1)/K,2)),W=Math.exp(-Math.pow(V/.62,2.4)),se=Math.exp(-Math.pow(Math.max(0,V-1)/.95,1.5))*.42;A+=X*(C*.95+se-W*.52)}else if(S.kind==="ridge"){const V=(S.angle??0)*Ft,K=Math.cos(V),C=Math.sin(V),W=P*K+G*C,se=-P*C+G*K,le=Math.max(1.2,S.aspect??2.8),Le=W/(H*le),ke=se/(H*.48*j),Q=Math.exp(-Math.pow(Math.abs(ke),1.25))*Math.exp(-Le*Le*1.15);A+=X*Q*(.78+.36*L)}else if(S.kind==="peak"){const V=Math.hypot(P,G)/(H*j),K=Math.exp(-Math.pow(V,1.35));A+=X*K*(.82+.3*L)}else if(S.kind==="basin"){const V=Math.hypot(P,G)/(H*j);A-=Math.abs(X)*Math.exp(-Math.pow(V,2.1))}else{const V=Math.hypot(P,G)/(H*j),K=Math.max(0,Math.min(1,(V-.62)/.38)),C=1-K*K*(3-2*K);A+=X*C}}const R=A;R<h&&(h=R),R>d&&(d=R),m.push(R)}u.push(m)}const p=Math.max(1e-4,d-h);for(let g=0;g<e;g++){const _=u[g];for(let m=0;m<e;m++)_[m]=t+(_[m]-h)/p*r}return{data:u,range:[t,i]}}function Eh(n,e){if(n==="flat")return{normAt:()=>0,valueAt:()=>0,range:e??[0,500],isFlat:!0,aspect:1};if(Pm(n)){const t=Nu(n);if(!t.some(r=>r.some(s=>Rm(s)))&&t.length>0){const r=Math.max(1,t.length,t[0]?.length??1),s=Math.max(24,Math.min(128,Math.round(n.tileResolution??Math.floor(320/r)))),o=t.map(c=>c.map(l=>l?Ca(l)?$s(l,s).data:Array.isArray(l)?l:Kl(l)?l.data:typeof l=="function"?$s({type:"custom",sample:l},s).data:null:null)),a=Cm(o,{range:e??n.range,tileResolution:n.tileResolution,seamBlend:n.seamBlend});return Hs(a.data,e??a.range,1e-4,a.aspect)}return{normAt:()=>0,valueAt:()=>0,range:e??n.range??[0,1e3],isFlat:!0,aspect:1}}if(Ca(n)){const t=$s(n,128);return Hs(t.data,e??t.range,15,1)}return typeof n=="function"?xw(n,e):Array.isArray(n)?Hs(n,e,1e-4):Kl(n)?Hs(n.data,e??n.range,1e-4):{normAt:()=>0,valueAt:()=>0,range:e??[0,1e3],isFlat:!0,aspect:1}}function Yr(n,e,t,i=1){if(i<=1e-4)return 0;let r=0;for(let s=0;s<t.length;s++){const o=t[s],a=o.amplitude*i;if(a<=1e-4)continue;const c=Math.max(.12,o.radiusWorld),l=Math.max(.45,Math.min(1.4,o.sharpness)),u=n-o.wx,h=e-o.wz,d=Math.hypot(u*2.25,h*1.15);let p=Math.exp(-Math.pow(d/(c*.22),l));if(p+=.12*Math.exp(-Math.hypot(u,h)/(c*.78)),o.harmonics>.5){const g=Math.hypot((u+c*.34)*2.25,(h-c*.24)*1.35),_=Math.hypot((u-c*.3)*2.25,(h-c*.14)*1.35),m=Math.hypot((u+c*.18)*2.15,(h+c*.26)*1.35),f=Math.hypot((u-c*.46)*2.1,(h+c*.12)*1.35);p+=.54*Math.exp(-Math.pow(g/(c*.15),l)),p+=.44*Math.exp(-Math.pow(_/(c*.14),l)),p+=.34*Math.exp(-Math.pow(m/(c*.14),l)),p+=.22*Math.exp(-Math.pow(f/(c*.13),l))}r+=a*p}return r}function yw(n){if(n<=0)return 0;if(n<.045)return .14*(n/.045);if(n<.135){const e=(n-.045)/.09;return .14+.8*(1-(1-e)*(1-e))}return n<.195?.94+.06*((n-.135)/.06):1}function Ut(n,e){const t=Number.parseInt(e.slice(1),16);return n.set((t>>16&255)/255,(t>>8&255)/255,(t&255)/255)}const Sw={original:{bg:"#24272d",floorTint:"#283a4a",lineLow:"#268bd2",lineHigh:"#93a1a1",lineMajor:"#2aa198",gridMajor:"#586e75",gridTick:"#93a1a1",frame:"#859900",heatLow:"#24272d",heatMid:"#b58900",heatHigh:"#dc322f",stackGrid:"#839496",carto:{bedDark:"#24272d",bedMid:"#283a4a",bedBright:"#268bd2",lineMicro:"#586e75",linePrimary:"#268bd2",lineIndex:"#93a1a1",lineVein:"#2aa198",glow:"#1f4a6b",regTick:"#93a1a1",grainTint:[.15,.55,.82],params:[1,1,.05,0]},tones:{red:"#dc322f",blue:"#268bd2",yellow:"#b58900",amber:"#b58900",mint:"#2aa198",orange:"#cb4b16",violet:"#6c71c4",magenta:"#d33682"}},modern:{bg:"#121215",floorTint:"#141d36",lineLow:"#3a66cc",lineHigh:"#6da0ff",lineMajor:"#5e92ff",gridMajor:"#2e4680",gridTick:"#d5b465",frame:"#4b6cb8",heatLow:"#291810",heatMid:"#a85624",heatHigh:"#e3be68",stackGrid:"#c7b17b",carto:{bedDark:"#070a14",bedMid:"#0d1834",bedBright:"#182f6b",lineMicro:"#21418f",linePrimary:"#3162db",lineIndex:"#5e92ff",lineVein:"#294fb0",glow:"#183a94",regTick:"#d5b465",grainTint:[.35,.58,1],params:[.68,.38,.02,0]},tones:{red:"#e84125",blue:"#4f7bf5",yellow:"#e8c44a",amber:"#d5b465",mint:"#74c9a0",orange:"#e8873a",violet:"#8f86e8",magenta:"#e05fa8"}},mono:{bg:"#121212",floorTint:"#1e1e1e",lineLow:"#7c7c7c",lineHigh:"#f4f4f5",lineMajor:"#d4d4d4",gridMajor:"#636363",gridTick:"#e5e5e5",frame:"#737373",heatLow:"#1e1e1e",heatMid:"#666666",heatHigh:"#ececec",stackGrid:"#bcbcbc",carto:{bedDark:"#0b0b0c",bedMid:"#1e1e20",bedBright:"#4e4e52",lineMicro:"#59595e",linePrimary:"#b4b4b8",lineIndex:"#f4f4f6",lineVein:"#cfcfd4",glow:"#38383c",regTick:"#e5e5e5",grainTint:[1,1,1],params:[.72,.42,.024,0]},tones:{red:"#ffffff",blue:"#b8b8b8",yellow:"#dcdcdc",amber:"#cccccc",mint:"#a3a3a3",orange:"#bdbdbd",violet:"#8f8f8f",magenta:"#b0b0b0"}}},qr={"3d":{pitch:38,dist:6.4,targetY:.25},top:{pitch:88.5,dist:6.2,targetY:0},low:{pitch:22,dist:5.6,targetY:.35},stack:{pitch:24,dist:11.4,targetY:1.75}},bw=`
  attribute float aNormH;
  varying vec3 vWorldPos;
  varying float vNormH;
  varying float vSpikeH;

  uniform float uReliefScale;
  uniform int uSpikeCount;
  uniform vec4 uSpikePos[${ss}];    // x, z, amplitude, radiusWorld
  uniform vec4 uSpikeParams[${ss}]; // sharpness, harmonics, pad, pad
  uniform float uSpikeBlend;

  void main() {
    vec3 pos = position;
    float baseY = aNormH * uReliefScale;

    float spikeY = 0.0;
    if (uSpikeBlend > 0.0005) {
      for (int i = 0; i < ${ss}; i++) {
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
`,Ew=`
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
  uniform vec4 uZoneStyle[${Wi}];    // r, g, b, opacity
  uniform float uZoneContour[${Wi}]; // 1.0 = contour-aware, 0.0 = strict geometric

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

      for (int i = 0; i < ${Wi}; i++) {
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
`,ww=`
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
`,Tw=`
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
`;function wh(n,e){const t=n>=0?"N":"S",i=e>=0?"E":"W";return`${Math.abs(n).toFixed(2)}°${t} ${Math.abs(e).toFixed(2)}°${i}`}function Aw(n){if(n==="diamond"){const t=new js(.22,0);return t.scale(.82,1.4,.82),{edges:new Zo(t),core:t}}if(n==="ring"){const t=new Iu(.22,.024,6,20);return{edges:new Zo(t),core:t}}if(n==="pin"){const t=new js(.11,0);return{edges:new Zo(t),core:t}}const e=new js(.28,0);return{edges:new Zo(e),core:e}}function Cw(n,e){const t=[],r=a=>{for(let c=0;c<24;c++){const l=c/24*Math.PI*2,u=(c+1)/24*Math.PI*2;t.push(Math.cos(l)*a,0,Math.sin(l)*a,Math.cos(u)*a,0,Math.sin(u)*a)}};r(n),e&&r(n*.5);const s=n*1.4;t.push(-s,0,0,s,0,0,0,0,-s,0,0,s);const o=new un;return o.setAttribute("position",new Ht(t,3)),o}function Rw(n,e,t,i){const r=[],s=Math.max(.5,i-t);r.push(n,t,e,n,i,e);const o=20;for(let c=0;c<=o;c++){const l=t+c/o*s,u=c%4===0,h=u?.24:.095,d=u?.07:0;r.push(n-d,l,e,n+h,l,e),u&&r.push(n,l+.018,e,n+h,l+.018,e)}r.push(n-.09,t-.04,e,n+.14,t-.04,e),r.push(n,t-.04,e,n+.14,t+.07,e),r.push(n+.14,t-.04,e,n+.14,t+.07,e);const a=new un;return a.setAttribute("position",new Ht(r,3)),a}function Pw(n,e,t){const i=t.length;let r=1/0,s=!1;for(let a=0,c=i-1;a<i;c=a++){const l=t[a][0],u=t[a][1],h=t[c][0],d=t[c][1];u>e!=d>e&&n<(h-l)*(e-u)/(d-u)+l&&(s=!s);const p=h-l,g=d-u,_=n-l,m=e-u,f=p*p+g*g,v=f>1e-10?Math.max(0,Math.min(1,(_*p+m*g)/f)):0,y=_-p*v,x=m-g*v,L=y*y+x*x;L<r&&(r=L)}const o=Math.sqrt(r);return s?-o:o}function Lw(n,e,t,i,r,s,o){const a=n-t,c=e-i,l=Math.hypot(a,c),h=(Math.atan2(c,a)/(Math.PI*2)%1+1)%1,d=Math.floor(h*s),p=Math.sin(d*12.9898+o*78.233)*43758.5453,g=p-Math.floor(p),_=r*(.76+.3*g);return l-_}function Dw(n,e,t,i=li){const r=Bd.toHalfFloat(2);e.fill(r),t.fill(r);const s=Math.min(Wi,n.length);if(s!==0)for(let o=0;o<s;o++){const a=n[o],c=o<4?e:t,l=o<4?o:o-4,u=a.cornerRadius;for(let h=0;h<i;h++){const d=(h+.5)/i*2-1,p=h*i*4;for(let g=0;g<i;g++){const _=(g+.5)/i*2-1;let m;a.kind==="polygon"&&a.polyPts&&a.polyPts.length>=3?m=Pw(_,d,a.polyPts)-u:a.kind==="radial"?m=Lw(_,d,a.px,a.pz,a.rad,a.sectors,a.seed):m=Math.hypot(_-a.px,d-a.pz)-a.rad,c[p+g*4+l]=Bd.toHalfFloat(m)}}}}function Th(){return oe.jsx("svg",{width:"13",height:"13",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:oe.jsx("path",{d:"M2 5.5V2H5.5M8.5 2H12V5.5M12 8.5V12H8.5M5.5 12H2V8.5",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"square"})})}function Ah(){return oe.jsx("svg",{width:"13",height:"13",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:oe.jsx("path",{d:"M5.5 2V5.5H2M12 5.5H8.5V2M8.5 12V8.5H12M2 8.5H5.5V12",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"square"})})}function Iw({surface:n,elevationRange:e,unit:t="M",resolution:i=196,contourLevels:r=22,wheelZoom:s=!1,tooltipLinger:o=0,markerTone:a,controlsPortal:c=null,step:l,relief:u=1,waterLevel:h,spikes:d=[],zones:p=[],showZones:g=!0,markers:_=[],showMarkers:m=!0,showLabels:f=!0,tooltip:v="hover",selectedMarkerId:y,defaultSelectedMarkerId:x,onSelectMarker:L,layers:T=[],layerGap:A=1.45,frame:R=!1,onSurfaceLoad:b,onSurfaceError:S,view:P,defaultView:G="3d",onViewChange:H,yaw:X=22,pitch:j,autoRotate:V=!1,interactive:K=!0,header:C=!1,controls:W=!0,fullscreen:se=!0,fullscreenFooter:le,elevationRuler:Le=!1,readouts:ke,telemetry:Q=!1,footer:de,height:De=520,ariaLabel:_e="3D topographic elevation map",className:He}){const B=dw(),re=Sw[B],we=ie.useMemo(()=>T.filter(D=>D.visible!==!1),[T]),ae=we.length>0,[Ce,I]=ie.useState(!1),[Ve,be]=ie.useState(G),ge=P??Ve,Pe=ie.useCallback(D=>{P===void 0&&be(D),H?.(D)},[P,H]),[Be,Ie]=ie.useState(x!==void 0?x:void 0),[w,M]=ie.useState(null),z=ie.useRef(void 0),Z=ie.useCallback(()=>{window.clearTimeout(z.current)},[]),ee=ie.useCallback(D=>{window.clearTimeout(z.current),M(D)},[]),$=ie.useCallback(D=>{window.clearTimeout(z.current);const Ae=()=>M(ve=>ve===D?null:ve);o>0?z.current=window.setTimeout(Ae,o):Ae()},[o]);ie.useEffect(()=>()=>window.clearTimeout(z.current),[]);const Ee=ie.useMemo(()=>m?y!==void 0?y:Be===null?null:Be&&_.some(D=>D.id===Be)?Be:_.find(D=>D.locked)?.id??null:null,[m,y,Be,_]),me=ie.useMemo(()=>!m||v===!1?null:v==="hover"&&w&&_.some(D=>D.id===w)?w:Ee,[m,v,w,Ee,_]),[Re,Ze]=ie.useState(!1);ie.useEffect(()=>{me||Ze(!1)},[me]);const U=Re&&me?me:Ee,te=ie.useCallback(D=>{y===void 0&&Ie(D),L?.(D)},[y,L]),he=Fu(n)?n:null,Oe=Ou(n)?n:null,ye=Pm(n)?n:null,nt=ie.useMemo(()=>ye?Nu(ye).some(D=>D.some(Ae=>Rm(Ae))):!1,[ye]),Ye=ie.useMemo(()=>{if(he)return`geo:${he.lat}:${he.lng}:${he.radiusKm??12}:${he.tiles??"auto"}:${he.zoom??"auto"}:${he.tileUrl??""}:${he.encoding??"terrarium"}`;if(Oe)return`hm:${Oe.src}:${Oe.encoding??"grayscale"}:${Oe.range?.join(",")??""}`;if(ye&&nt)try{return`tiles:${JSON.stringify(ye)}`}catch{return`tiles:${ye.cols??"auto"}:${ye.tileResolution??"auto"}:${ye.seamBlend??0}`}return null},[he,Oe,ye,nt]),[ct,N]=ie.useState(null),[Me,J]=ie.useState("idle"),ne=ie.useRef({onSurfaceLoad:b,onSurfaceError:S});ie.useEffect(()=>{ne.current={onSurfaceLoad:b,onSurfaceError:S}}),ie.useEffect(()=>{if(!Ye)return;let D=!1;queueMicrotask(()=>{D||J("loading")});const Ae=he?Am(he).then(ve=>({data:ve.data,range:ve.range,aspect:1})):Oe?$l(Oe,128).then(ve=>({data:ve.data,range:ve.range,aspect:1})):ye&&nt?_w(ye).then(ve=>({data:ve.data,range:ve.range,aspect:ve.aspect})):null;if(Ae)return Ae.then(ve=>{D||(N({key:Ye,data:ve.data,range:ve.range,aspect:ve.aspect}),J("idle"),ne.current.onSurfaceLoad?.({min:ve.range[0],max:ve.range[1],width:ve.data[0]?.length??0,height:ve.data.length}))}).catch(ve=>{D||(J("error"),ne.current.onSurfaceError?.(ve instanceof Error?ve:new Error(String(ve))))}),()=>{D=!0}},[Ye]);const pe=ie.useMemo(()=>{if(n==="flat"){const D=_.reduce((ve,qe)=>Math.max(ve,qe.altitude??0),0),Ae=D>0?Math.max(100,Math.ceil(D*1.4/50)*50):500;return{normAt:()=>0,valueAt:()=>0,range:e??[0,Ae],isFlat:!0,aspect:1}}return Ye&&ct&&ct.key===Ye?Hs(ct.data,e??ct.range,he?25:1,ct.aspect):Eh(n,e)},[n,e,Ye,ct,he,_]),[xe,Ge]=ie.useMemo(()=>mw(pe.aspect),[pe.aspect]),At=Ca(n)?n:null,kt=At?Math.max(.5,At.radiusKm??12):null;ie.useEffect(()=>{if(Ye)return;const[D,Ae]=pe.range;ne.current.onSurfaceLoad?.({min:D,max:Ae,width:128,height:128})},[Ye,pe]);const Je=ie.useMemo(()=>{if(!he)return null;const D=Tm(he);return{radiusKm:D.radiusKm,toPlaneXZ:(Ae,ve)=>{const[qe,ft]=wm(Ae,ve,D.zoom);return[(qe-D.cx)/D.halfTiles,(ft-D.cy)/D.halfTiles]},kmToPlaneRadius:Ae=>Ae/D.radiusKm}},[he]),Qt=ie.useMemo(()=>_.map(D=>{if(Je&&D.lat!==void 0&&D.lng!==void 0){const[Ae,ve]=Je.toPlaneXZ(D.lat,D.lng);return{...D,px:Ae,pz:ve}}return{...D,px:D.x??0,pz:D.z??0}}),[_,Je]),Et=ie.useMemo(()=>d.slice(0,ss).map(D=>{let Ae=D.x??0,ve=D.z??0;return Je&&D.lat!==void 0&&D.lng!==void 0&&([Ae,ve]=Je.toPlaneXZ(D.lat,D.lng)),{wx:Ae*xe,wz:ve*Ge,amplitude:D.amplitude??1.35,radiusWorld:(D.radius??.24)*Math.min(xe,Ge),sharpness:D.sharpness??.78,harmonics:D.harmonics!==!1?1:0,gauge:D.gauge!==!1,label:D.label,tone:D.tone??"red"}}),[d,Je,xe,Ge]),Di=ie.useMemo(()=>g?p.slice(0,Wi).map((D,Ae)=>{const ve=D.id??`zone-${Ae}`;if(Array.isArray(D.points)&&D.points.length>=3&&D.points){const Ct=D.points.map(xt=>Array.isArray(xt)?xt:Je&&xt.lat!==void 0&&xt.lng!==void 0?Je.toPlaneXZ(xt.lat,xt.lng):[xt.x??0,xt.z??0]);let en=0,sn=0;for(const[xt,tn]of Ct)en+=xt,sn+=tn;return en/=Ct.length,sn/=Ct.length,{key:ve,label:D.label,kind:"polygon",px:en,pz:sn,rad:0,polyPts:Ct,cornerRadius:Math.max(0,D.cornerRadius??.02),sectors:D.sectors??12,contourAware:D.contourAware!==!1,opacity:D.opacity??.34,tone:D.tone,color:D.color,seed:Ae+1}}let ft=D.x??0,_t=D.z??0,st=D.radius??.34;return Je&&D.lat!==void 0&&D.lng!==void 0&&([ft,_t]=Je.toPlaneXZ(D.lat,D.lng)),Je&&D.radiusKm!==void 0?st=Je.kmToPlaneRadius(D.radiusKm):kt!==null&&D.radiusKm!==void 0&&(st=D.radiusKm/kt),{key:ve,label:D.label,kind:D.shape==="radial"?"radial":"circle",px:ft,pz:_t,rad:st,polyPts:null,cornerRadius:0,sectors:D.sectors??12,contourAware:D.contourAware!==!1,opacity:D.opacity??.34,tone:D.tone,color:D.color,seed:Ae+1}}):[],[p,g,Je,kt]),Mr=Math.max(48,Math.min(256,Math.round(i))),[bn,hi]=pe.range,En=Math.max(1,hi-bn),_s=ie.useCallback(D=>D/En*Qn*u*1.15,[En,u]),Ii=ie.useMemo(()=>h===void 0||pe.isFlat?-1:Math.max(.002,Math.min(.95,(h-bn)/En)),[h,pe.isFlat,bn,En]),yr=ie.useMemo(()=>l!==void 0&&l>0?Math.max(4,Math.min(64,En/l)):Math.max(4,Math.min(64,r)),[l,En,r]),{terrainPeakY:pi,basePeakCeiling:Sr}=ie.useMemo(()=>{let D=0;if(!pe.isFlat)for(let ft=0;ft<=28;ft++){const _t=ft/28*2-1;for(let st=0;st<=28;st++){const Ct=st/28*2-1,en=pe.normAt(Ct,_t);en>D&&(D=en)}}const Ae=D*Qn*u;let ve=Ae;for(const qe of Et){const _t=pe.normAt(qe.wx/Ln,qe.wz/Ln)*Qn*u+Yr(qe.wx,qe.wz,[qe],1)+(qe.gauge?.14:0);_t>ve&&(ve=_t)}return{terrainPeakY:Ae,basePeakCeiling:ve}},[pe,u,Et]),{resolvedLayerOffsets:br,topLayerCeiling:Un}=ie.useMemo(()=>{const D=Math.max(.9,.78+pi*.42),Ae=Math.max(A,1.15+pi*.36),ve=[];let qe=Sr,ft=Sr;for(let _t=0;_t<we.length;_t++){const st=we[_t],Ct=st.scale??(st.kind==="grid"?.9:1),en=Math.abs(st.tilt??0)*Ft,sn=Ln*Ct*Math.sin(en),xt=(st.relief??0)>0&&!pe.isFlat?Math.max(.35,pi)*(st.relief??0):0,ri=qe+(_t===0?D:Ae)+sn,Zi=st.offsetY!==void 0?Math.max(st.offsetY,ri):ri;ve.push(Zi);const Ni=Zi+Math.max(sn*.65,xt);qe=Ni,Ni>ft&&(ft=Ni)}return{resolvedLayerOffsets:ve,topLayerCeiling:ft}},[we,Sr,pi,A,pe.isFlat]),[Oa,ka]=ie.useState(!1),E=ie.useRef(null),F=ie.useRef(null),Y=ie.useRef(null),q=ie.useRef(new Map),O=ie.useRef(new Map),ue=ie.useRef(null),Te=ie.useRef(null),Ne=Math.max(zs,Math.min(Jo,(j??qr[ge].pitch)*Ft)),ce=ie.useRef({yaw:X*Ft,pitch:Ne,dist:qr[ge].dist,targetX:0,targetY:qr[ge].targetY,targetZ:0,goalYaw:X*Ft,goalPitch:Ne,goalDist:qr[ge].dist,goalTargetX:0,goalTargetY:qr[ge].targetY,goalTargetZ:0,dragging:!1,dragMode:"orbit",moved:!1,downX:0,downY:0,lastX:0,lastY:0});ie.useEffect(()=>{const D=qr[ge],Ae=E.current,ve=Ae?Math.max(.65,Ae.clientWidth/Math.max(1,Ae.clientHeight)):1.55,qe=ae&&ge!=="top",ft=j!==void 0?j:ae&&ge==="3d"?26:D.pitch,_t=Math.max(zs,Math.min(Jo,ft*Ft)),st=Xr(_t,ve,qe,Un,xe,Ge);if(ce.current.goalPitch=_t,ce.current.goalTargetX=0,ce.current.goalTargetZ=0,ge==="top")ce.current.goalYaw=0,ce.current.goalTargetY=0,ce.current.goalDist=Math.max(Ei,st);else if(ae&&(ge==="stack"||ge==="3d")){ce.current.goalYaw=X*Ft,ce.current.goalTargetY=Un*(ge==="stack"?.48:.44);const Ct=ge==="stack"?Math.max(D.dist,9.2+Un*1.15):Math.max(9.8,8.2+Un*1.08);ce.current.goalDist=Math.max(Ei,Math.min(st,Ct))}else ae&&ge==="low"?(ce.current.goalYaw=X*Ft,ce.current.goalTargetY=Un*.36,ce.current.goalDist=Math.max(Ei,Math.min(st,8.6+Un*.96))):(ce.current.goalYaw=X*Ft,ce.current.goalTargetY=D.targetY,ce.current.goalDist=Math.max(Ei,Math.min(st,D.dist)))},[ge,ae,Un,X,j,Ce,xe,Ge]);const je=C===!1&&(W||se),$e=ie.useRef({activeSpikes:Et,wantActive:Et.length>0,phase:Et.length>0?"active":"idle",timer:Et.length>0?.5:0,blend:Et.length>0?1:0}),Ue=ie.useMemo(()=>Et.map(D=>`${D.wx.toFixed(2)},${D.wz.toFixed(2)},${D.amplitude}`).join("|"),[Et]),rt=ie.useRef(Ue);ie.useEffect(()=>{const D=$e.current,Ae=rt.current;rt.current=Ue,Et.length>0?(D.activeSpikes=Et,D.wantActive=!0,(Ae===""||Ae!==Ue)&&(D.phase="erupting",D.timer=0,D.blend=0)):(D.wantActive=!1,D.blend>.001?(D.phase="retracting",D.timer=0):D.phase="idle")},[Et,Ue]);const ze=ie.useRef({markerTone:a,skin:re,effectiveContourLevels:yr,normalizedWaterLevel:Ii,frame:R,autoRotate:V,markers:Qt,showMarkers:m,showLabels:f,spikes:Et,zones:Di,layers:we,hasLayers:ae,topLayerCeiling:Un,activeView:ge,layerOffsets:br,displayedMarkerId:me,pinnedMarkerId:U,elevMin:bn,elevMax:hi,elevSpan:En,resolvedSurface:pe,halfW:xe,halfD:Ge,relief:u,altToWorld:_s,clampedRes:Mr,elevationRuler:Le,hasTopRightChrome:je});ie.useEffect(()=>{ze.current={markerTone:a,skin:re,effectiveContourLevels:yr,normalizedWaterLevel:Ii,frame:R,autoRotate:V,markers:Qt,showMarkers:m,showLabels:f,spikes:Et,zones:Di,layers:we,hasLayers:ae,topLayerCeiling:Un,activeView:ge,layerOffsets:br,displayedMarkerId:me,pinnedMarkerId:U,elevMin:bn,elevMax:hi,elevSpan:En,resolvedSurface:pe,halfW:xe,halfD:Ge,relief:u,altToWorld:_s,clampedRes:Mr,elevationRuler:Le,hasTopRightChrome:je}});const lt=ie.useRef({w:1,h:1}),at=ie.useRef({});ie.useEffect(()=>{const D=F.current,Ae=E.current;if(!D||!Ae)return;let ve;try{ve=new ow({canvas:D,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch{queueMicrotask(()=>ka(!0));return}const qe=Math.min(window.devicePixelRatio||1,2);ve.setPixelRatio(qe);const ft=Math.max(1,Ae.clientWidth),_t=Math.max(1,Ae.clientHeight);lt.current={w:ft,h:_t},ve.setSize(ft,_t,!1);const st=new aw,Ct=new Vn(ym,ft/_t,.1,120),en=new Uint16Array(li*li*4),sn=new Uint16Array(li*li*4),xt=new gh(en,li,li,Dn,vr);xt.magFilter=Mn,xt.minFilter=Mn,xt.wrapS=ni,xt.wrapT=ni,xt.generateMipmaps=!1;const tn=new gh(sn,li,li,Dn,vr);tn.magFilter=Mn,tn.minFilter=Mn,tn.wrapS=ni,tn.wrapT=ni,tn.generateMipmaps=!1;const ri=Array.from({length:Wi},()=>new Rt(1,0,0,.34)),Zi=Array.from({length:Wi},()=>1),Ni=Array.from({length:ss},()=>new Rt),xs=Array.from({length:ss},()=>new Rt(.78,1,0,0)),_n=ze.current.skin.carto,gt={uBg:{value:Ut(new k,ze.current.skin.bg)},uFloorTint:{value:Ut(new k,ze.current.skin.floorTint)},uLineLow:{value:new Xe(ze.current.skin.lineLow)},uGridMajor:{value:new Xe(ze.current.skin.gridMajor)},uGridTick:{value:new Xe(ze.current.skin.gridTick)},uFrame:{value:new Xe(ze.current.skin.frame)},uBedDark:{value:Ut(new k,_n.bedDark)},uBedMid:{value:Ut(new k,_n.bedMid)},uBedBright:{value:Ut(new k,_n.bedBright)},uLineMicro:{value:Ut(new k,_n.lineMicro)},uLinePrimary:{value:Ut(new k,_n.linePrimary)},uLineIndex:{value:Ut(new k,_n.lineIndex)},uLineVein:{value:Ut(new k,_n.lineVein)},uGlow:{value:Ut(new k,_n.glow)},uRegTick:{value:Ut(new k,_n.regTick)},uGrainTint:{value:new k(..._n.grainTint)},uCartoParams:{value:new Rt(..._n.params)},uContourLevels:{value:ze.current.effectiveContourLevels},uWaterLevel:{value:ze.current.normalizedWaterLevel},uIsFlat:{value:ze.current.resolvedSurface.isFlat?1:0},uShowFrame:{value:ze.current.frame?1:0},uAlpha:{value:1},uPlaneHalf:{value:new vt(ze.current.halfW,ze.current.halfD)},uReliefScale:{value:Qn*ze.current.relief},uSpikeCount:{value:0},uSpikePos:{value:Ni},uSpikeParams:{value:xs},uSpikeBlend:{value:$e.current.blend},uZoneCount:{value:0},uZoneSdfA:{value:xt},uZoneSdfB:{value:tn},uZoneStyle:{value:ri},uZoneContour:{value:Zi}},Ms=new fi({vertexShader:bw,fragmentShader:Ew,uniforms:gt,side:ti}),mi=new Ti;st.add(mi);let Ji=[],gi=null;const ku=()=>{for(;mi.children.length>0;)mi.remove(mi.children[0]);for(const We of Ji)We.dispose();Ji=[],gi=null},Bu=()=>{ku();const{clampedRes:We,resolvedSurface:mt,halfW:bt,halfD:fe,relief:Vt,frame:Lt,skin:Kt}=ze.current,nn=bt*2,on=fe*2,Tn=mt.isFlat&&ze.current.spikes.length===0,jn=Tn?1:Math.max(24,Math.round(We*(bt/Ln))),oi=Tn?1:Math.max(24,Math.round(We*(fe/Ln))),et=new hs(nn,on,jn,oi);et.rotateX(-Math.PI/2);const Ke=et.attributes.position,Mt=new Float32Array(Ke.count);for(let Pt=0;Pt<Ke.count;Pt++){const an=Ke.getX(Pt),Gt=Ke.getZ(Pt);Mt[Pt]=mt.normAt(an/bt,Gt/fe)}if(et.setAttribute("aNormH",new Xn(Mt,1)),mi.add(new Wn(et,Ms)),Ji.push(et),gt.uIsFlat.value=mt.isFlat?1:0,gt.uReliefScale.value=Qn*Vt,gt.uShowFrame.value=Lt?1:0,gt.uPlaneHalf.value.set(bt,fe),Lt){const an=[[-bt,-fe],[bt,-fe],[bt,fe],[-bt,fe]],Gt=[];for(let An=0;An<4;An++){const[Fn,dn]=an[An],[Zt,On]=an[(An+1)%4];Gt.push(Fn,-.04,dn,Zt,-.04,On);const kn=mt.normAt(Fn/bt,dn/fe)*Qn*Vt;kn>.05&&Gt.push(Fn,-.04,dn,Fn,kn,dn)}const fn=new un;fn.setAttribute("position",new Ht(Gt,3)),gi=new Jr({color:new Xe(Kt.frame),transparent:!0,opacity:.52}),mi.add(new Ns(fn,gi)),Ji.push(fn,gi)}},wr=new Ti;st.add(wr);let uo=[];const zu=()=>{for(;wr.children.length>0;)wr.remove(wr.children[0]);for(const We of uo)We.dispose();uo=[]},Hu=()=>{zu();const{layers:We,layerOffsets:mt,resolvedSurface:bt,halfW:fe,halfD:Vt,skin:Lt}=ze.current;if(We.length===0)return;let Kt=0;We.forEach((et,Ke)=>{const Mt=mt[Ke]??1.85+Ke*1.45;Mt>Kt&&(Kt=Mt);const Pt=et.kind==="heatmap"?0:et.kind==="grid"?1:2,an=et.surface?Eh(et.surface):bt,Gt=et.scale??(et.kind==="grid"?.9:1),fn=et.relief??0,An=et.kind==="grid"&&fn===0?2:84,Fn=fe*2*Gt,dn=Vt*2*Gt,Zt=new hs(Fn,dn,An,An);Zt.rotateX(-Math.PI/2);const On=Zt.attributes.position,kn=new Float32Array(On.count);for(let wt=0;wt<On.count;wt++){const bs=On.getX(wt),It=On.getZ(wt),Es=an.normAt(bs/(Fn/2),It/(dn/2));kn[wt]=Es,fn>0&&On.setY(wt,Es*fn)}Zt.setAttribute("aNormH",new Xn(kn,1));let ot=new Xe(Lt.heatLow),Cn=new Xe(Lt.heatMid),Wt=new Xe(Lt.heatHigh);if(et.color){const wt=new Xe(et.color);ot=wt.clone().multiplyScalar(.24),Cn=wt.clone(),Wt=wt.clone().offsetHSL(0,0,.18)}else if(et.kind==="grid"){const wt=et.tone?Lt.tones[et.tone]:Lt.stackGrid;ot=new Xe(wt),Cn=new Xe(wt),Wt=new Xe(wt).offsetHSL(0,0,.14)}else if(et.kind!=="heatmap"){const wt=et.tone?Lt.tones[et.tone]:Lt.lineMajor;ot=new Xe(wt).multiplyScalar(.45),Cn=new Xe(wt),Wt=new Xe(wt).offsetHSL(0,0,.15)}else if(et.tone&&et.tone!=="amber"){const wt=new Xe(Lt.tones[et.tone]);ot=wt.clone().multiplyScalar(.18),Cn=wt.clone().multiplyScalar(.75),Wt=wt.clone().offsetHSL(0,0,.22)}const ai=et.kind==="grid"?8:et.kind==="heatmap"?18:16,tr=new fi({vertexShader:ww,fragmentShader:Tw,transparent:!0,depthWrite:!1,side:ti,uniforms:{uLayerKind:{value:Pt},uColLow:{value:ot},uColMid:{value:Cn},uColHigh:{value:Wt},uDensity:{value:et.density??ai},uOpacity:{value:et.opacity??(et.kind==="heatmap"?.76:et.kind==="grid"?.68:.7)}}}),ci=new Wn(Zt,tr);ci.position.y=Mt,et.tilt&&(ci.rotation.x=et.tilt*Ft),ci.renderOrder=2+Ke,wr.add(ci),uo.push(Zt,tr)});const nn=[],on=[[-fe,-Vt],[fe,-Vt],[fe,Vt],[-fe,Vt]];for(const[et,Ke]of on)nn.push(et,0,Ke,et,Kt,Ke);const Tn=new un;Tn.setAttribute("position",new Ht(nn,3));const jn=new yh({color:new Xe(Lt.frame),dashSize:.14,gapSize:.14,transparent:!0,opacity:.34}),oi=new Ns(Tn,jn);oi.computeLineDistances(),wr.add(oi),uo.push(Tn,jn)},Qi=new Ti;st.add(Qi);const Tr=new Ti;st.add(Tr);let Ar=[];const fo=[],Ba=new Map,za=new Map,Vu=()=>{for(;Qi.children.length>0;)Qi.remove(Qi.children[0]);for(;Tr.children.length>0;)Tr.remove(Tr.children[0]);for(const We of Ar)We.dispose();Ar=[],fo.length=0,Ba.clear(),za.clear()},Gu=()=>{Vu();const{markerTone:We,skin:mt,markers:bt,showMarkers:fe,zones:Vt,spikes:Lt,pinnedMarkerId:Kt,altToWorld:nn,resolvedSurface:on,halfW:Tn,halfD:jn,relief:oi}=ze.current;if(fe)for(const Ke of bt){const Mt=Ke.px*Tn,Pt=Ke.pz*jn,an=on.normAt(Ke.px,Ke.pz)*Qn*oi,Gt=Math.max(.08,nn(Ke.altitude??0)),fn=an+Yr(Mt,Pt,Lt,$e.current.blend),An=fn+Gt,Fn=mt.tones[We??Ke.tone??"amber"],dn=new Xe(Fn),Zt=Ke.id===Kt;Ba.set(Ke.id,{wx:Mt,wz:Pt,terrainY:an,altOff:Gt});const{edges:On,core:kn}=Aw(Ke.shape??(Zt?"octahedron":"pin")),ot=new Jr({color:dn,transparent:!0,opacity:.96}),Cn=new Pu({color:dn,transparent:!0,opacity:Zt?.24:.16,depthWrite:!1}),Wt=new Ti;if(Wt.position.set(Mt,An,Pt),Wt.add(new Wn(kn,Cn)),Wt.add(new Ns(On,ot)),Qi.add(Wt),fo.push({mesh:Wt,terrainY:an,altOff:Gt,wx:Mt,wz:Pt,angle:Math.atan2(Mt,-Pt)}),Ar.push(On,kn,ot,Cn),An-fn>.1){const wt=new un().setFromPoints([new k(Mt,An-.1,Pt),new k(Mt,fn+.03,Pt)]),bs=new yh({color:dn,dashSize:.12,gapSize:.09,transparent:!0,opacity:Zt?.9:.62}),It=new xm(wt,bs);It.computeLineDistances(),Qi.add(It),Ar.push(wt,bs)}const ai=Cw(Zt?.34:.16,Zt),tr=new Jr({color:Zt?new Xe(mt.tones.red):dn,transparent:!0,opacity:Zt?.92:.72}),ci=new Ns(ai,tr);ci.position.set(Mt,fn+.035,Pt),Qi.add(ci),Ar.push(ai,tr)}const et=(Ke,Mt)=>on.normAt(Ke,Mt)*Qn*oi+Yr(Ke*Tn,Mt*jn,Lt,1);for(const Ke of Vt)if(Ke.label){const Mt=et(Ke.px,Ke.pz)+.18;za.set(Ke.key,new k(Ke.px*Tn,Mt,Ke.pz*jn))}for(const Ke of Lt){if(!Ke.gauge)continue;const Mt=on.normAt(Ke.wx/Tn,Ke.wz/jn)*Qn*oi,Pt=Mt+Yr(Ke.wx,Ke.wz,[Ke],1),an=Rw(Ke.wx+.44,Ke.wz+.08,Math.max(.02,Mt-.12),Pt+.02),Gt=new Jr({color:new Xe(mt.tones[Ke.tone??"red"]),transparent:!0,opacity:.95});Tr.add(new Ns(an,Gt)),Ar.push(an,Gt)}},Wu=()=>{const{zones:We}=ze.current;Dw(We,en,sn,li),xt.needsUpdate=!0,tn.needsUpdate=!0},Xu=()=>{const{skin:We,effectiveContourLevels:mt,normalizedWaterLevel:bt,frame:fe,zones:Vt}=ze.current;ve.setClearColor(We.bg,1),Ut(gt.uBg.value,We.bg),Ut(gt.uFloorTint.value,We.floorTint),gt.uLineLow.value.set(We.lineLow),gt.uGridMajor.value.set(We.gridMajor),gt.uGridTick.value.set(We.gridTick),gt.uFrame.value.set(We.frame),Ut(gt.uBedDark.value,We.carto.bedDark),Ut(gt.uBedMid.value,We.carto.bedMid),Ut(gt.uBedBright.value,We.carto.bedBright),Ut(gt.uLineMicro.value,We.carto.lineMicro),Ut(gt.uLinePrimary.value,We.carto.linePrimary),Ut(gt.uLineIndex.value,We.carto.lineIndex),Ut(gt.uLineVein.value,We.carto.lineVein),Ut(gt.uGlow.value,We.carto.glow),Ut(gt.uRegTick.value,We.carto.regTick),gt.uGrainTint.value.set(...We.carto.grainTint),gt.uCartoParams.value.set(...We.carto.params),gt.uContourLevels.value=mt,gt.uWaterLevel.value=bt,gt.uShowFrame.value=fe?1:0;const Lt=Math.min(Wi,Vt.length);gt.uZoneCount.value=Lt;for(let Kt=0;Kt<Lt;Kt++){const nn=Vt[Kt],on=new Xe(nn.color??We.tones[nn.tone??"red"]);ri[Kt].set(on.r,on.g,on.b,nn.opacity),Zi[Kt]=nn.contourAware?1:0}gi&&gi.color.set(We.frame)};Bu(),Hu(),Wu(),Xu(),Gu();let Nn=ft,si=_t,ys=!0,er=0,ho=null,Ha=0,po=!0,Yu=!1,qu="",ju="",mo=!1,$u="",Va=200,Ga=52;const Ku=new Map,Zu=new Map,Ju=new ResizeObserver(We=>{const mt=We[0]?.borderBoxSize?.[0];mt?(Va=mt.inlineSize||200,Ga=mt.blockSize||52):ue.current&&(Va=ue.current.offsetWidth||200,Ga=ue.current.offsetHeight||52),po=!0});ue.current&&Ju.observe(ue.current);const Qu=()=>{!ys||document.hidden||er||(ho=null,er=requestAnimationFrame(sf))},Wa=()=>{er&&(cancelAnimationFrame(er),er=0)},go=()=>{po=!0,Qu()};at.current={rebuildTerrain:Bu,rebuildLayers:Hu,syncZoneSdf:Wu,applyTheme:Xu,rebuildOverlay:Gu,markDirty:go};const ef=new ResizeObserver(()=>{const We=Math.max(1,Ae.clientWidth),mt=Math.max(1,Ae.clientHeight);We===Nn&&mt===si||(Nn=We,si=mt,lt.current={w:Nn,h:si},ve.setSize(Nn,si,!1),Ct.aspect=Nn/si,Ct.updateProjectionMatrix(),go())});ef.observe(Ae);const tf=new IntersectionObserver(We=>{const mt=We[0]?.isIntersecting??!0;mt!==ys&&(ys=mt,ys?go():Wa())},{threshold:.02});tf.observe(Ae);const nf=()=>{document.hidden?Wa():go()};document.addEventListener("visibilitychange",nf);const Dm=uw(D,()=>{ve.render(st,Ct)}),Im=window.matchMedia("(prefers-reduced-motion: reduce)"),Ss=new k,Xa=new k,rf=We=>(Ss.copy(We).project(Ct),{x:(Ss.x*.5+.5)*Nn,y:(-Ss.y*.5+.5)*si,inFront:Ss.z>=-1&&Ss.z<=1}),Cr=new k,Um=(We,mt,bt,fe,Vt)=>{if(mt.isFlat)return!1;const Lt=Ct.position,Kt=48;for(let nn=1;nn<Kt-1;nn++){if(Cr.lerpVectors(Lt,We,nn/Kt),Math.abs(Cr.x)>bt||Math.abs(Cr.z)>fe)continue;const on=mt.normAt(Cr.x/bt,Cr.z/fe)*Qn*Vt;if(Cr.y<on-.01)return!0}return!1},sf=We=>{if(er=0,!ys||document.hidden)return;const mt=ho===null?0:Math.max(0,Math.min(.05,(We-ho)/1e3));ho=We;const bt=Im.matches;bt||(Ha+=mt);const fe=ce.current,{autoRotate:Vt,displayedMarkerId:Lt,showMarkers:Kt,showLabels:nn,elevationRuler:on,hasTopRightChrome:Tn,activeView:jn,hasLayers:oi,topLayerCeiling:et,resolvedSurface:Ke,halfW:Mt,halfD:Pt,relief:an}=ze.current,Gt=!bt&&!fe.dragging&&!!Vt;if(Gt){const It=typeof Vt=="number"?Vt:4;fe.goalYaw+=It*Ft*mt}const fn=Nn/Math.max(1,si),An=oi&&jn!=="top";fe.goalPitch=Math.max(zs,Math.min(Jo,fe.goalPitch));const Fn=Xr(fe.goalPitch,fn,An,et,Mt,Pt);fe.goalDist=Math.max(Ei,Math.min(Fn,fe.goalDist));const[dn,Zt]=bh(fe.goalDist,Fn,fn,Mt,Pt);fe.goalTargetX=Math.max(-dn,Math.min(dn,fe.goalTargetX)),fe.goalTargetZ=Math.max(-Zt,Math.min(Zt,fe.goalTargetZ));const On=Math.abs(fe.goalYaw-fe.yaw)+Math.abs(fe.goalPitch-fe.pitch)+Math.abs(fe.goalDist-fe.dist)+Math.abs(fe.goalTargetX-fe.targetX)+Math.abs(fe.goalTargetY-fe.targetY)+Math.abs(fe.goalTargetZ-fe.targetZ),kn=fe.dragging||On>2e-4;if(kn){const It=1-Math.exp(-9*mt);fe.yaw+=(fe.goalYaw-fe.yaw)*It,fe.pitch+=(fe.goalPitch-fe.pitch)*It,fe.dist+=(fe.goalDist-fe.dist)*It,fe.targetX+=(fe.goalTargetX-fe.targetX)*It,fe.targetY+=(fe.goalTargetY-fe.targetY)*It,fe.targetZ+=(fe.goalTargetZ-fe.targetZ)*It}else fe.yaw=fe.goalYaw,fe.pitch=fe.goalPitch,fe.dist=fe.goalDist,fe.targetX=fe.goalTargetX,fe.targetY=fe.goalTargetY,fe.targetZ=fe.goalTargetZ;const ot=$e.current;let Cn=!1;if(ot.phase==="erupting")Cn=!0,ot.timer+=mt,ot.blend=bt?1:yw(ot.timer),ot.blend>=1&&(ot.blend=1,ot.phase="active");else if(ot.phase==="active")ot.timer+=mt,ot.blend=1;else if(ot.phase==="retracting"){Cn=!0,ot.timer+=mt;const It=Math.min(1,ot.timer/.12);ot.blend=bt?0:1-It*It,ot.blend<=.001&&(ot.blend=0,ot.phase="idle",ot.activeSpikes=[])}const Wt=ot.blend>.001?ot.activeSpikes:[];let ai=!1;if(ot.phase==="active"&&Wt.length>0)if(bt)ai=!0;else{const It=ot.timer-.34;ai=It>=0&&It%.52<.24}const tr=ai!==Yu;Yu=ai;const ci=!bt&&fo.length>0;if(po||kn||Gt||Cn||tr||ci){po=!1;const It=Math.cos(fe.pitch),Es=fe.targetX+Math.sin(fe.yaw)*It*fe.dist,of=fe.targetZ+Math.cos(fe.yaw)*It*fe.dist;let Ya=fe.targetY+Math.sin(fe.pitch)*fe.dist;if(!Ke.isFlat){const it=Math.max(-1,Math.min(1,Es/Mt)),Tt=Math.max(-1,Math.min(1,of/Pt)),Dt=Ke.normAt(it,Tt)*Qn*an;Ya<Dt+.35&&(Ya=Dt+.35)}Ct.position.set(Es,Ya,of),Ct.lookAt(fe.targetX,fe.targetY,fe.targetZ),gt.uSpikeCount.value=Wt.length,gt.uSpikeBlend.value=ot.blend;for(let it=0;it<Wt.length;it++){const Tt=Wt[it];Ni[it].set(Tt.wx,Tt.wz,Tt.amplitude,Tt.radiusWorld),xs[it].set(Tt.sharpness,Tt.harmonics,0,0)}Tr.visible=ai;for(const it of fo){const Tt=Yr(it.wx,it.wz,Wt,ot.blend);bt?it.mesh.position.y=it.terrainY+Tt+it.altOff:(it.mesh.rotation.y=Ha*.72+it.angle,it.mesh.position.y=it.terrainY+Tt+it.altOff+Math.sin(Ha*2.1+it.angle)*.03)}if(ve.render(st,Ct),fw(D),Y.current){const it=(Math.round(fe.yaw/Ft)%360+360)%360,Tt=Math.round(fe.pitch/Ft),Dt=`AZM ${String(it).padStart(3,"0")}° · ELV ${String(Tt).padStart(2,"0")}°`;Dt!==qu&&(qu=Dt,Y.current.textContent=Dt)}O.current.forEach((it,Tt)=>{const Dt=nn?za.get(Tt):void 0;let $n="0";if(Dt){const Nt=rf(Dt);Nt.inFront&&Nt.x>16&&Nt.x<Nn-(on?76:16)&&Nt.y>14&&Nt.y<si-14&&($n=`translate3d(${Nt.x.toFixed(1)}px, ${Nt.y.toFixed(1)}px, 0) translate(-50%, -50%)`)}Zu.get(Tt)!==$n&&(Zu.set(Tt,$n),$n==="0"?it.style.opacity="0":(it.style.opacity="1",it.style.transform=$n))});let vo=null;Kt&&q.current.forEach((it,Tt)=>{const Dt=Ba.get(Tt);if(!Dt)return;const $n=Yr(Dt.wx,Dt.wz,Wt,ot.blend);Xa.set(Dt.wx,Dt.terrainY+$n+Dt.altOff,Dt.wz);const Nt=rf(Xa),Pr=Nt.inFront&&Nt.x>=-17&&Nt.x<=Nn+17&&Nt.y>=-17&&Nt.y<=si+17&&!Um(Xa,Ke,Mt,Pt,an)?`translate3d(${Nt.x.toFixed(1)}px, ${Nt.y.toFixed(1)}px, 0) translate(-50%, -50%)`:"0";Nt.inFront&&Tt===Lt&&(vo={x:Nt.x,y:Nt.y}),Ku.get(Tt)!==Pr&&(Ku.set(Tt,Pr),Pr==="0"?(it.style.opacity="0",it.style.pointerEvents="none"):(it.style.opacity="1",it.style.removeProperty("pointer-events"),it.style.transform=Pr))});const Rr=ue.current,_o=Te.current;if(Rr&&_o)if(vo){const it=vo.x,Tt=vo.y,Dt=Va,$n=Ga,Nt=on?84:14,af=it+48+Dt<=Nn-Nt,Pr=it-48-Dt>=14,ws=!af&&Pr?!0:it>Nn*.56,cf=ws?-52:52,lf=!ws&&Tn?50:14,Nm=Tt<lf+72?36:-40,Fm=Math.max(14,Nn-Dt-Nt),qa=Math.max(14,Math.min(Fm,ws?it+cf-Dt:it+cf)),uf=Math.max(lf,Math.min(si-$n-14,Tt+Nm-$n*.5)),ja=ws?qa+Dt:qa,ff=uf+$n*.5,Om=ws?ja+16:ja-16,$a=`translate3d(${qa.toFixed(1)}px, ${uf.toFixed(1)}px, 0)`,Ka=`M ${it.toFixed(1)} ${Tt.toFixed(1)} L ${Om.toFixed(1)} ${ff.toFixed(1)} L ${ja.toFixed(1)} ${ff.toFixed(1)}`;mo||(mo=!0,Rr.style.opacity="1",Rr.style.removeProperty("pointer-events"),_o.style.opacity="1"),$a!==$u&&($u=$a,Rr.style.transform=$a),Ka!==ju&&(ju=Ka,_o.setAttribute("d",Ka))}else mo&&(mo=!1,Rr.style.opacity="0",Rr.style.pointerEvents="none",_o.style.opacity="0")}(kn||Gt||Cn||ci||!bt&&ot.phase==="active"&&Wt.length>0)&&(er=requestAnimationFrame(sf))};return Qu(),()=>{Wa(),Dm(),document.removeEventListener("visibilitychange",nf),Ju.disconnect(),ef.disconnect(),tf.disconnect(),at.current={},Vu(),zu(),ku(),xt.dispose(),tn.dispose(),Ms.dispose(),ve.dispose()}},[Ce]);const ht=Et.length>0;ie.useEffect(()=>{at.current.rebuildTerrain?.(),at.current.rebuildLayers?.(),at.current.applyTheme?.(),at.current.rebuildOverlay?.(),at.current.markDirty?.()},[Mr,pe,u,R,ht]),ie.useEffect(()=>{at.current.rebuildLayers?.(),at.current.markDirty?.()},[we,br,B]),ie.useEffect(()=>{at.current.syncZoneSdf?.(),at.current.markDirty?.()},[Di]),ie.useEffect(()=>{at.current.applyTheme?.(),at.current.rebuildOverlay?.(),at.current.markDirty?.()},[B,yr,Ii,Qt,a,m,f,me,U,Di,Et]),ie.useEffect(()=>{at.current.markDirty?.()},[ge,ae,Un,X,j,xe,Ge,Ue]);const Fe=ie.useCallback(D=>{const{w:Ae,h:ve}=lt.current,qe=Ae>1&&ve>1?Math.max(.65,Ae/ve):1.55,ft=ce.current,{activeView:_t,hasLayers:st,topLayerCeiling:Ct,halfW:en,halfD:sn}=ze.current,xt=Xr(ft.goalPitch,qe,st&&_t!=="top",Ct,en,sn);ft.goalDist=Math.max(Ei,Math.min(xt,ft.goalDist*D)),at.current.markDirty?.()},[]),Yn=D=>{if(!K||D.target.closest("button")||D.button!==0&&D.button!==2)return;const Ae=D.button===2||D.button===0&&D.shiftKey;ce.current.dragging=!0,ce.current.dragMode=Ae?"pan":"orbit",ce.current.moved=!1,ce.current.downX=D.clientX,ce.current.downY=D.clientY,ce.current.lastX=D.clientX,ce.current.lastY=D.clientY,D.currentTarget.setPointerCapture(D.pointerId)},pt=D=>{if(!K||!ce.current.dragging)return;const Ae=D.clientX-ce.current.lastX,ve=D.clientY-ce.current.lastY;Math.hypot(D.clientX-ce.current.downX,D.clientY-ce.current.downY)>4&&(ce.current.moved=!0),ce.current.lastX=D.clientX,ce.current.lastY=D.clientY;const qe=ce.current,ft=Math.max(1,lt.current.w),_t=Math.max(1,lt.current.h),st=ft/_t,{activeView:Ct,hasLayers:en,topLayerCeiling:sn,halfW:xt,halfD:tn}=ze.current,ri=en&&Ct!=="top",Zi=Xr(qe.goalPitch,st,ri,sn,xt,tn);if(qe.dragMode==="pan"){const xs=qe.goalDist*2*Aa/_t,_n=-Ae*xs,gt=ve*xs/Math.max(.45,Math.sin(qe.pitch)),Ms=Math.cos(qe.yaw),mi=Math.sin(qe.yaw),[Ji,gi]=bh(qe.goalDist,Zi,st,xt,tn);qe.goalTargetX=Math.max(-Ji,Math.min(Ji,qe.goalTargetX+_n*Ms-gt*mi)),qe.goalTargetZ=Math.max(-gi,Math.min(gi,qe.goalTargetZ-_n*mi-gt*Ms)),at.current.markDirty?.();return}qe.goalYaw-=Ae*.0075,qe.goalPitch=Math.max(zs,Math.min(Jo,qe.goalPitch+ve*.0065));const Ni=Xr(qe.goalPitch,st,ri,sn,xt,tn);qe.goalDist=Math.max(Ei,Math.min(Ni,qe.goalDist)),at.current.markDirty?.()},gn=D=>{if(!ce.current.dragging)return;const Ae=!ce.current.moved;ce.current.dragging=!1,D.currentTarget.hasPointerCapture(D.pointerId)&&D.currentTarget.releasePointerCapture(D.pointerId),Ae&&D.button===0&&Ee&&te(null)};ie.useEffect(()=>{const D=E.current;if(!D||!K)return;const Ae=ve=>{if(!(!s&&!ve.ctrlKey&&!ve.metaKey&&Math.abs(ve.deltaY)<4)&&(s||ve.ctrlKey||ve.metaKey)){ve.preventDefault();const qe=(ve.deltaMode===1?ve.deltaY*16:ve.deltaY)*(ve.ctrlKey||ve.metaKey?1:.3),ft=Math.max(.65,lt.current.w/Math.max(1,lt.current.h)),_t=ce.current,{activeView:st,hasLayers:Ct,topLayerCeiling:en,halfW:sn,halfD:xt}=ze.current,tn=Xr(_t.goalPitch,ft,Ct&&st!=="top",en,sn,xt),ri=Math.max(.45,_t.goalDist/6);_t.goalDist=Math.max(Ei,Math.min(tn,_t.goalDist+qe*.009*ri)),at.current.markDirty?.()}};return D.addEventListener("wheel",Ae,{passive:!1}),()=>D.removeEventListener("wheel",Ae)},[K,Ce,s]);const ut=Qt.find(D=>D.id===me)??null,$t=!!(ut&&ut.id===U),Ui=ie.useMemo(()=>f?we.filter(D=>!!D.label):[],[f,we]),St=ie.useMemo(()=>Array.from({length:5},(Ae,ve)=>{const qe=Math.round(hi-ve/4*En);return`${qe>0?"+":""}${qe.toLocaleString("en-US")}${t}`}),[hi,En,t]),wn=ae?[{id:"3d",label:"HIGH"},{id:"low",label:"LOW"},{id:"stack",label:"STACK"}]:[{id:"3d",label:"HIGH"},{id:"low",label:"LOW"}],Ki={height:typeof De=="number"?`${De}px`:De},vn=ie.useMemo(()=>{if(!ut)return null;const D=Math.round(pe.valueAt(ut.px,ut.pz)),Ae=Math.round(ut.altitude??0);if(he&&ut.lat!==void 0&&ut.lng!==void 0){const qe=(D+Ae).toLocaleString("en-US");return`${wh(ut.lat,ut.lng)} · ${qe}${t}`}const ve=`${ut.px>=0?"+":""}${ut.px.toFixed(2)}, ${ut.pz>=0?"+":""}${ut.pz.toFixed(2)}`;return pe.isFlat?`GRID ${ve} · ALT ${Ae>=0?"+":""}${Ae}${t}`:`GRID ${ve} · VAL ${D.toLocaleString("en-US")}${t}`},[ut,pe,he,t]),qn=ie.useCallback(()=>{I(D=>!D)},[]),ii=D=>c?Ph.createPortal(D,c):D,Er=oe.jsxs("div",{className:["eu-tm",Ce?"eu-tm--fs":void 0,He].filter(Boolean).join(" "),"data-interactive":K?"":void 0,role:"region","aria-label":_e,children:[C!==!1&&oe.jsxs("div",{className:"eu-tm-head",children:[oe.jsxs("div",{className:"eu-tm-title-wrap",children:[C.jp?oe.jsx("span",{className:"eu-tm-jp",children:C.jp}):null,oe.jsxs("div",{className:"eu-tm-title-stack",children:[C.title?oe.jsx("span",{className:"eu-tm-title",children:C.title}):null,C.subtitle?oe.jsx("span",{className:"eu-tm-sub",children:C.subtitle}):null]})]}),oe.jsxs("div",{className:"eu-tm-head-right",children:[W&&oe.jsx("div",{className:"eu-tm-views",role:"group","aria-label":"Camera angle",children:wn.map(D=>oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-pressed":ge===D.id,onClick:()=>Pe(D.id),children:D.label},D.id))}),W&&K&&oe.jsxs("div",{className:"eu-tm-views",role:"group","aria-label":"Zoom",children:[oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom out",title:s?"Zoom out (scroll)":"Zoom out (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>Fe(1.22),children:"−"}),oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom in",title:s?"Zoom in (scroll)":"Zoom in (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>Fe(.82),children:"+"})]}),C.badge?oe.jsx("span",{className:"eu-tm-badge","data-tone":C.badgeTone??"red","data-bloom":"box text",children:C.badge}):null,se&&(Ce?oe.jsx(gd,{className:"eu-tm-fs-btn","aria-label":"Exit fullscreen",title:"Exit fullscreen (Esc)",onClick:()=>void 0,children:oe.jsx(Ah,{})}):oe.jsx("button",{type:"button",className:"eu-tm-fs-btn","aria-label":"Open fullscreen",title:"Open fullscreen",onClick:qn,children:oe.jsx(Th,{})}))]})]}),oe.jsxs("div",{ref:E,className:"eu-tm-stage",style:Ce?void 0:Ki,onPointerDown:Yn,onPointerMove:pt,onPointerUp:gn,onPointerCancel:gn,onContextMenu:D=>{K&&D.preventDefault()},children:[Oa?oe.jsx("div",{className:"eu-tm-fallback",children:"WEBGL UNAVAILABLE"}):oe.jsx("canvas",{ref:F,className:"eu-tm-canvas","data-bloom":"","aria-hidden":"true"}),C===!1&&(W||se)&&ii(oe.jsxs("div",{className:"eu-tm-floating-views",role:"group","aria-label":"Viewport controls",children:[W&&wn.map(D=>oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-pressed":ge===D.id,onClick:()=>Pe(D.id),children:D.label},D.id)),W&&K&&oe.jsxs(oe.Fragment,{children:[oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom out",title:s?"Zoom out (scroll)":"Zoom out (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>Fe(1.22),children:"−"}),oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom in",title:s?"Zoom in (scroll)":"Zoom in (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>Fe(.82),children:"+"})]}),se&&(Ce?oe.jsx(gd,{className:"eu-tm-fs-btn","aria-label":"Exit fullscreen",title:"Exit fullscreen (Esc)",onClick:()=>void 0,children:oe.jsx(Ah,{})}):oe.jsx("button",{type:"button",className:"eu-tm-fs-btn","aria-label":"Open fullscreen",title:"Open fullscreen",onClick:qn,children:oe.jsx(Th,{})}))]})),oe.jsxs("div",{className:"eu-tm-hud","data-has-top-right":je?"":void 0,children:[oe.jsx("svg",{className:"eu-tm-leader-svg","aria-hidden":"true",children:oe.jsx("path",{ref:Te,className:"eu-tm-leader-path","data-tone":ut?.tone??"red",style:{opacity:0}})}),f&&Di.map(D=>D.label?oe.jsx("span",{ref:Ae=>{Ae?O.current.set(D.key,Ae):O.current.delete(D.key)},className:"eu-tm-route-tag","data-tone":D.tone??"red",style:{opacity:0,...D.color?{color:D.color}:void 0},children:D.label},D.key):null),Ui.length>0&&oe.jsx("div",{className:"eu-tm-layer-legend","aria-label":"Active layers",children:[...Ui].reverse().map(D=>oe.jsxs("div",{className:"eu-tm-layer-item","data-tone":D.tone??(D.kind==="heatmap"?"amber":"mint"),children:[oe.jsx("span",{className:"eu-tm-layer-swatch",style:D.color?{background:D.color}:void 0,"aria-hidden":"true"}),oe.jsx("span",{children:D.label})]},D.id))}),m&&Qt.map(D=>{const Ae=D.id===Ee,ve=D.id===U,qe=D.id===me;return oe.jsx("button",{ref:ft=>{ft?q.current.set(D.id,ft):q.current.delete(D.id)},type:"button",className:"eu-tm-hotspot","data-locked":ve?"":void 0,"data-hover":qe&&!ve?"":void 0,"data-tone":a??D.tone??"amber","aria-pressed":Ae,"aria-label":`${D.label}, coordinates ${D.px.toFixed(2)}, ${D.pz.toFixed(2)}`,onPointerEnter:()=>{v==="hover"&&ee(D.id)},onPointerLeave:()=>{v==="hover"&&$(D.id)},onFocus:()=>{v==="hover"&&ee(D.id)},onBlur:()=>{v==="hover"&&$(D.id)},onClick:ft=>{ft.stopPropagation(),v!==!1&&te(Ae?null:D.id)},children:qe&&oe.jsx("span",{className:"eu-tm-brackets","aria-hidden":"true"})},D.id)}),oe.jsx("div",{ref:ue,className:"eu-tm-callout","data-tone":ut?.tone??"red","data-pinned":$t?"":void 0,"data-link":$t&&ut?.href?"":void 0,"data-hoverable":v==="hover"&&o>0&&ut?"":void 0,onPointerEnter:()=>{Ze(!0),v==="hover"&&o>0&&w&&Z()},onPointerLeave:()=>{Ze(!1),v==="hover"&&o>0&&w&&$(w)},role:"status","aria-live":"polite",style:{opacity:0},children:ut?(()=>{const D=$t?ut.href:void 0,Ae=oe.jsxs(oe.Fragment,{children:[oe.jsxs("div",{className:"eu-tm-callout-head",children:[oe.jsxs("span",{className:"eu-tm-callout-title",children:[ut.icon?oe.jsx("svg",{className:"eu-tm-callout-icon",viewBox:"0 0 256 256","aria-hidden":"true",children:oe.jsx("path",{d:ut.icon,fill:"currentColor"})}):null,oe.jsx("span",{className:"eu-tm-callout-name",children:ut.label})]}),$t?oe.jsx("span",{className:"eu-tm-callout-tag",children:D?oe.jsx("svg",{className:"eu-tm-callout-arrow",viewBox:"0 0 256 256","aria-hidden":"true",children:oe.jsx("path",{d:hw,fill:"currentColor"})}):"PINNED"}):null]}),oe.jsx("div",{className:"eu-tm-callout-meta",children:vn}),ut.detail?oe.jsx("div",{className:"eu-tm-callout-detail",children:ut.detail}):null]});return D?oe.jsx("a",{className:"eu-tm-callout-link",href:D,onPointerDown:ve=>ve.stopPropagation(),children:Ae}):Ae})():null}),Le&&oe.jsx("div",{className:"eu-tm-ruler","aria-hidden":"true",children:St.map((D,Ae)=>oe.jsxs("div",{className:"eu-tm-ruler-tick",children:[oe.jsx("span",{className:"eu-tm-ruler-bar"}),oe.jsx("span",{className:"eu-tm-ruler-val",children:D})]},`${D}-${Ae}`))}),ke&&ke.length>0&&oe.jsx("div",{className:"eu-tm-readouts",children:ke.map(D=>oe.jsxs("div",{className:"eu-tm-readout-row","data-tone":D.tone,children:[oe.jsx("span",{className:"eu-tm-readout-k",children:D.label}),oe.jsx("span",{className:"eu-tm-readout-v",children:D.value}),D.progress!==void 0&&oe.jsx("span",{className:"eu-tm-readout-bar","aria-hidden":"true",children:oe.jsx("i",{style:{width:`${Math.max(0,Math.min(100,D.progress*100))}%`}})})]},D.label))}),Q&&oe.jsxs("div",{className:"eu-tm-telemetry",children:[oe.jsx("span",{ref:Y,children:"AZM 022° · ELV 38°"}),he?oe.jsxs("span",{children:[" · ",wh(he.lat,he.lng)]}):null,Me==="loading"?oe.jsx("span",{children:" · LOADING…"}):null,Me==="error"?oe.jsx("span",{children:" · ELEVATION UNAVAILABLE"}):null,Me==="idle"&&ae?oe.jsxs("span",{children:[" · ",we.length+1," LAYERS"]}):null]}),!Q&&Me!=="idle"&&oe.jsx("div",{className:"eu-tm-telemetry",children:Me==="loading"?"LOADING ELEVATION…":"ELEVATION UNAVAILABLE"})]})]}),de?oe.jsx("div",{className:"eu-tm-foot",children:de}):null,Ce&&le?oe.jsx("div",{className:"eu-tm-fs-footer",children:le}):null]});return se?oe.jsxs(oe.Fragment,{children:[Ce?oe.jsx("div",{className:"eu-tm-placeholder",style:{height:typeof De=="number"?`${De+(C!==!1?56:0)}px`:De},"aria-hidden":"true"}):Er,oe.jsxs(Z_,{open:Ce,onOpenChange:I,children:[oe.jsx(J_,{className:"eu-dialog-backdrop"}),oe.jsxs(Q_,{className:"eu-tm-fs-dialog","data-bloom-cover":"",children:[oe.jsx(ex,{className:"sr-only",children:C!==!1&&typeof C.title=="string"?C.title:_e}),Ce?Er:null]})]})]}):Er}const Uw=[{kind:"caldera",x:.02,z:.04,height:1120,radius:.44,rim:.3},{kind:"ridge",x:-.1,z:-.68,height:1240,radius:.42,angle:14,aspect:3},{kind:"peak",x:.62,z:-.22,height:1360,radius:.36},{kind:"basin",x:-.54,z:.44,height:680,radius:.36},{kind:"ridge",x:.48,z:.58,height:980,radius:.34,angle:-26,aspect:2.5}],Ch={himalayas:{type:"geo",lat:27.9881,lng:86.925,radiusKm:14},tokyo3:{type:"custom",seed:3,radiusKm:10,range:[0,1850],roughness:.56,octaves:5,features:Uw},hakone:{type:"geo",lat:35.2324,lng:139.0246,radiusKm:9},fuji:{type:"geo",lat:35.3606,lng:138.7274,radiusKm:12}},Gc={agora:{x:-.42,z:-.38,tone:"blue"},pantheon:{x:-.7,z:.18,tone:"orange"},kykeon:{x:.12,z:-.05,tone:"mint"},browser:{x:.55,z:-.5,tone:"violet"},solo5:{x:.48,z:.48,tone:"yellow"},soma:{x:-.12,z:.62,tone:"magenta"}},Nw=Bm.map(n=>({id:n.id,label:n.name,detail:n.tagline.toUpperCase(),x:Gc[n.id].x,z:Gc[n.id].z,tone:Gc[n.id].tone,icon:zm[n.id],href:n.page})),Fw=window.matchMedia("(prefers-reduced-motion: reduce)").matches;function Ow({blue:n=!1}){const[e]=ie.useState(()=>{Hm();const t=Object.keys(Ch);return t[Math.floor(Math.random()*t.length)]});return oe.jsx(Iw,{surface:Ch[e],contourLevels:5,markers:Nw,controls:!0,fullscreen:!1,autoRotate:Fw||n?!1:3,markerTone:n?"blue":void 0,onSurfaceLoad:km,height:"auto",wheelZoom:!0,tooltipLinger:1e3,controlsPortal:document.getElementById("map-views"),ariaLabel:"Rococompute projects as markers on a topographic map"},e)}const zw=Object.freeze(Object.defineProperty({__proto__:null,default:Ow},Symbol.toStringTag,{value:"Module"}));export{zw as T,wg as a,eg as b,Bw as i,Xt as o,Mf as s,Gv as t,ru as w};

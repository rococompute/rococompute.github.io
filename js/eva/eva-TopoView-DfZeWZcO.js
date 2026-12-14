const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["eva-sheet-presentation-DcYmpRW9.js","eva-maps.js"])))=>i.map(i=>d[i]);
import{r as Am,_ as _h,a as ae,j as oe,P as Cm,I as Rm}from"./eva-maps.js";var xh=Am();function zl(n){return{"data-open":n?"":void 0,"data-closed":n?void 0:""}}var Ic=!1;function Pm(n){n()}var Gs=new WeakMap,Ni,qo=!1;function Lm(n){n()}function Dm(n){const e=Ni,t={starts:[]};Ni=t;let i;try{i=n()}finally{Ni=e}return Gs.set(i,t),e?e.starts.push(()=>(Uc(i),()=>Vl(i))):!qo&&typeof document<"u"&&Uc(i),i}function Im(n){const e=qo;qo=!0;try{return n()}finally{qo=e}}function Hl(n){Ni&&Ni.starts.push(n)}function Um(n,e){const t=Ni,i={starts:[]};Ni=i;try{e()}finally{Ni=t}const r=Gs.get(n);if(r){r.starts.push(...i.starts);for(const s of r.stops?i.starts:[]){const o=s();o&&r.stops.push(o)}}}function Uc(n){const e=Gs.get(n);if(!e||e.stops)return;const t=e.stops=[];for(const i of e.starts){const r=i();r&&t.push(r)}}function Vl(n){const e=Gs.get(n),t=e?.stops;t&&(e.stops=void 0,t.forEach(i=>i()))}function Nm(n){Vl(n),Gs.delete(n)}var Fm=Symbol.for("ui-sdk.controller.attach"),Om=Symbol.for("ui-sdk.controller.detach");function ef(n,e){n?.[Fm]?.(e)}function tf(n,e){n?.[Om]?.(e)}function km(n,e){let t=n.options().controller,i=!1;Hl(()=>(i=!0,ef(t,e),()=>{i=!1,tf(t,e)})),n.onOptions(({controller:r})=>{r!==t&&(tf(t,e),t=r,i&&ef(r,e))})}var ua=new WeakMap;function Bm(n,e){let t=ua.get(n);t||ua.set(n,t=[]),t.push(e)}function Mh(n,e,t){Bm(n.store,{from:"options",keys:e,derive:t})}function zm(n,e,t,i){const r=ua.get(n);if(!r)return t;let s=t??{},o=!t,a=!!t;for(let c=0;c<r.length;c++){const l=r[c];if(!t&&l.from==="state")continue;const f=a?{...i,...s}:i,h=l.from==="state"?n.view(f,()=>l.derive(f)):l.derive(s,i,e);if(!(!h&&l.from==="options")){o||(s={...s},o=!0);for(let d=0;d<l.keys.length;d++){const p=l.keys[d];h&&p in h?(s[p]=h[p],a=!0):l.from==="state"&&(s[p]=f[p],a=!0)}}}return a?s:void 0}var Hm=n=>ua.has(n);function zt(n,e,t,i){return n.addEventListener(e,t,i),()=>n.removeEventListener(e,t,i)}function Gl(n){const e="nativeEvent"in n?n.nativeEvent:n;return e.isComposing===!0||e.keyCode===229}var Kt=typeof window<"u"&&typeof document<"u";function Vm(){return Kt&&(/iP(hone|ad|od)/.test(navigator.platform)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}function Aw(n){return!!n&&Kt&&getComputedStyle(n).direction==="rtl"}function Nc(){return Kt&&typeof HTMLElement.prototype.showPopover=="function"}function Gm(n){return n||(Kt&&!Nc()?document.body:null)}function It(n=document){let e=n.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function Wl(n){const e=[n];let t=n;for(;t;){const i=t.assignedSlot??t.parentNode??t.host;i&&i!==t.parentNode&&e.push(i),t=i}return e}function Dn(n,e){return Wl(e).some(t=>n.contains(t))}var Wm,Xm;function sr(){return Xm??=Kt&&/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent)}function Ym(){return Wm==="apple"}var nf={alt:"Alt",option:"Alt",opt:"Alt",shift:"Shift",ctrl:"Control",control:"Control",cmd:"Meta",command:"Meta",meta:"Meta",backspace:"Backspace",delete:"Delete",del:"Delete",enter:"Enter",return:"Enter",escape:"Escape",esc:"Escape",tab:"Tab",space:"Space",up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",arrowup:"ArrowUp",arrowdown:"ArrowDown",arrowleft:"ArrowLeft",arrowright:"ArrowRight",home:"Home",end:"End",pageup:"PageUp",pagedown:"PageDown"};function ya(n,e){return n.split("+").map(t=>{const i=t.toLowerCase();return i==="mod"?e?"Meta":"Control":nf[i]?nf[i]:t.length>1?t[0].toUpperCase()+t.slice(1):t.toUpperCase()}).join("+")}function yh(n,e=sr()){return Xl(n).map(t=>ya(t,e)).join(" ")}var qm={Meta:"⌘",Control:"⌃",Alt:"⌥",Shift:"⇧",Backspace:"⌫",Delete:"⌦",Enter:"↩",Escape:"⎋",Tab:"⇥",Space:"␣",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",PageUp:"⇞",PageDown:"⇟",Home:"↖",End:"↘"},rf=["Control","Alt","Shift","Meta"],sf=n=>{const e=rf.indexOf(n);return e===-1?rf.length:e},jm={Control:"Ctrl",Delete:"Del",Escape:"Esc",ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right"};function Sh(n,e=sr()){const t=ya(Xl(n)[0]??"",e);if(!t)return"";const i=t.split("+");return`⁦${e?i.sort((s,o)=>sf(s)-sf(o)).map(s=>qm[s]??s).join(""):i.map(s=>jm[s]??s).join("+")}⁩`}function $m(n,e){const t=n.key.length===1?n.key.toLowerCase():n.key;return e==="Space"?t===" ":/^[A-Z0-9]$/.test(e)?t===e.toLowerCase()?!0:/^[a-z0-9]$/.test(t)?!1:n.code===(/\d/.test(e)?`Digit${e}`:`Key${e}`):t.toLowerCase()===e.toLowerCase()}var Km=[new Map,new Map],of=new Map;function Xl(n){return n.split(/\s+/).filter(Boolean)}function Zm(n,e,t){const i=Km[+t];let r=i.get(e);r||i.set(e,r=ya(e,t).split("+"));const s=r.at(-1),o=r.includes("Shift"),a=!o&&s.length===1&&!/\d/.test(s)&&s.toLowerCase()===s.toUpperCase();return $m(n,s)&&n.metaKey===r.includes("Meta")&&n.ctrlKey===r.includes("Control")&&n.altKey===r.includes("Alt")&&(a||n.shiftKey===o)}function Jm(n,e,t=sr()){if(typeof n.key!="string")return;let i=of.get(e);return i||of.set(e,i=Xl(e)),i.find(r=>Zm(n,r,t))}function Qm(n){return/(^|\+)(Meta|Control|Alt)(\+|$)/.test(ya(n,!0))}function eg(n,e){const{x:t,y:i}=n,{borders:r}=e,s=t>=r.left&&t<e.width-r.right&&i>=r.top&&i<e.height-r.bottom,o=t>=e.clientLeft&&t<e.clientLeft+e.clientWidth&&i>=e.clientTop&&i<e.clientTop+e.clientHeight;return s&&!o}function tg(n,e){if(!(e instanceof Element))return!1;const t=e.ownerDocument;if(e===t.documentElement)return n.clientX>=e.clientWidth||n.clientY>=e.clientHeight;if(e.clientWidth===0&&e.clientHeight===0)return!1;const i=e.getBoundingClientRect(),r=getComputedStyle(e);return eg({x:n.clientX-i.left,y:n.clientY-i.top},{width:i.width,height:i.height,clientLeft:e.clientLeft,clientTop:e.clientTop,clientWidth:e.clientWidth,clientHeight:e.clientHeight,borders:{top:parseFloat(r.borderTopWidth)||0,right:parseFloat(r.borderRightWidth)||0,bottom:parseFloat(r.borderBottomWidth)||0,left:parseFloat(r.borderLeftWidth)||0}})}var Ht=globalThis[Symbol.for("ui-sdk.layers@2")]??={stack:[],listening:new Map};function bh(){return Ht.persistent??=new Set}function Eh(n){for(const e of bh())if(Dn(e,n))return!0;return!1}function ng(){return[...bh()].filter(n=>n.isConnected)}function ig(){return Ht.pushed??0}function af(n){return ns().some(e=>(e.order??0)>n)}function ns(){return Ht.stack.filter(n=>n.active())}function Ps(){return ns()}function rg(){return Ht.escapeAt??-1/0}function jo(n,e,t){return wh(n,Wl(e),t)}function wh(n,e,t){return e.some(i=>n.contains(i,t))?!0:ns().some(i=>i.parent===n&&(e.some(r=>i.covers?.(r))||wh(i,e,t)))}function sg(n,e){let t=!1,i,r;function s(d,p,g){const _=[];let m=!1;if(Eh(p))return{dismissed:_,consume:m};for(const u of[...Ht.stack].reverse())if(u.active()){if(jo(u,p,d)||(u.modal!==!1&&(m=!0),_.push(u),u.shield))break}else if(u.exiting?.()){if(jo(u,p,d))break;if(u.modal===!1)continue;u.overBackdrop?.(g.x,g.y)&&(m=!0);break}return{dismissed:_,consume:m}}function o(d,p,g){const{dismissed:_,consume:m}=s(d,p,g);for(const u of _)u.onOutsidePress?.(d);return m}const a=zt(e,"pointerdown",d=>{t=!1;const p=d.composedPath()[0];if(d.pointerType==="touch"){i={x:d.clientX,y:d.clientY,target:p};return}if(i=void 0,r=void 0,tg(d,p))return;const g={x:d.clientX,y:d.clientY},{dismissed:_,consume:m}=s(d,p,g);if(_[0]?.outsidePress==="click"){if(d.button!==0)return;r={layer:_[0],target:p,point:g},m&&(d.preventDefault(),t=!0);return}m&&(d.preventDefault(),t=!0);for(const u of _)u.onOutsidePress?.(d)},{capture:!0}),c=zt(e,"pointerup",d=>{const p=r;r=void 0,!(!p||!p.layer.active())&&(jo(p.layer,d.composedPath()[0],d)||o(d,p.target,p.point))},{capture:!0}),l=zt(e,"click",d=>{if(t&&d.detail){t=!1,d.preventDefault(),d.stopPropagation();return}if(t=!1,!i)return;const p=i;i=void 0,!(Math.hypot(d.clientX-p.x,d.clientY-p.y)>10)&&o(d,p.target,{x:p.x,y:p.y})&&(d.preventDefault(),d.stopPropagation())},{capture:!0}),f=zt(n,"keydown",d=>Th(n,d)),h=zt(e,"blur",d=>{for(const p of ns().reverse())p.onBlur?.(d)});return()=>{if(a(),c(),f(),h(),!t)return l();const d=()=>(l(),p(),g()),p=zt(e,"pointerdown",d,{capture:!0}),g=zt(e,"click",d,{capture:!0})}}function uo(n,e){return jo(n,e)}function Es(n){const e=Wl(n);return ns().reverse().find(t=>e.some(i=>t.contains(i)))}function og(n){Ht.closed=n,setTimeout(()=>{Ht.closed===n&&(Ht.closed=void 0)})}function cf(){return Ht.closed}function ag(n){const e=n.defaultView;if(!e)return()=>{};let t=Ht.listening.get(n);t||Ht.listening.set(n,t={layers:0,stop:sg(n,e)});const i=t;return i.layers++,()=>{--i.layers>0||(Ht.listening.delete(n),i.stop())}}function Yl(n){return n.el?.ownerDocument??document}function Th(n,e,t){if(e.key!=="Escape"||e.defaultPrevented||Gl(e))return;const i=ns().filter(r=>Yl(r)===n).at(-1);!i?.onEscape||i.takesEscape?.()===!1||t&&i!==t||(Ht.escapeAt=performance.now(),i.onEscape(e))}function cg(n,e){Th(Yl(n),e,n)}function lg(n){Ht.pushed=(Ht.pushed??0)+1,n.order=Ht.pushed,Ht.stack.push(n);const e=ag(Yl(n));let t=!1;return()=>{if(t)return;t=!0;const i=Ht.stack.indexOf(n);i!==-1&&Ht.stack.splice(i,1),e()}}function lf(n,e,t){const i=n.style.getPropertyValue(e),r=n.style.getPropertyPriority(e);n.style.setProperty(e,t);const s=n.style.getPropertyValue(e);return()=>{n.style.getPropertyValue(e)===s&&(i?n.style.setProperty(e,i,r):n.style.removeProperty(e))}}var uf=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,za=new WeakMap;function Ah(n){if(za.has(n))return za.get(n);let e;for(let i=n;i&&!e;i=i.defaultView?.frameElement?.ownerDocument)e=i.head?.querySelector('meta[property="csp-nonce"]');const t=e?e.nonce||e.getAttribute("nonce")||"":null;return za.set(n,t),t}function ql(n,e,t){if(!n.head)return;const i=n.defaultView;Ah(n)===""&&i&&"adoptedStyleSheets"in n?fg(n,i,e,t):ug(n,e,t)}var Ha=new WeakMap;function ug(n,e,t){const i=n.getElementById(e);if(i){if(Ha.get(i)===t)return;i.textContent!==t&&(i.textContent=t),Ha.set(i,t);return}const r=n.createElement("style");r.id=e;const s=Ah(n);s&&(r.nonce=s),r.textContent=t,Ha.set(r,t);const o=n.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');o.length?o[o.length-1].after(r):n.head.prepend(r)}function fg(n,e,t,i){let r=uf().get(n);r||uf().set(n,r=new Map);let s=r.get(t);s||r.set(t,s={sheet:new e.CSSStyleSheet,css:""}),s.css!==i&&(s.sheet.replaceSync(i),s.css=i),n.adoptedStyleSheets.includes(s.sheet)||(n.adoptedStyleSheets=[...n.adoptedStyleSheets,s.sheet])}var dg='@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }';function Ch(n){ql(n,"ui-sdk-hidden",dg)}var ps;function hg(n){typeof window>"u"||(performance.getEntriesByType("paint").length?ps?ps.push(n):(ps=[n],(window.requestIdleCallback??setTimeout)(()=>{const e=ps;ps=void 0,e.forEach(t=>t())})):n())}function pg(n){let e;const t=requestAnimationFrame(()=>{e=setTimeout(n)});return()=>{cancelAnimationFrame(t),clearTimeout(e)}}var Rh=new WeakSet,Xn=globalThis[Symbol.for("ui-sdk.modal@2")]??={holders:new WeakMap,thaw:new WeakMap,inert:new WeakMap},Fr=Xn.watches??=new WeakMap;function mg(n=document,e){const t={};let i=Xn.holders.get(n);i||Xn.holders.set(n,i=new Set),i.size||Xn.thaw.set(n,vg(n)),i.add(t);const r=e&&Vm()?Tg(e):void 0;return()=>{i.delete(t)&&(r?.(),!i.size&&(Xn.thaw.get(n)?.(),Xn.thaw.delete(n)))}}function gg({scrollbar:n,gutter:e,padding:t}){const i={overflow:"hidden","scroll-behavior":"auto"};return n>0&&(e?i["scrollbar-gutter"]="stable":i["padding-right"]=`${t+n}px`),i}function vg(n){const{scroller:e,gutter:t,padding:i}=$o.get(n)??Ph(n),r=gg({scrollbar:t,gutter:typeof CSS<"u"&&CSS.supports("scrollbar-gutter","stable"),padding:i}),s=Object.entries(r).map(([o,a])=>lf(e,o,a));return t>0&&s.push(lf(n.documentElement,"--scrollbar-width",`${t}px`)),()=>s.forEach(o=>o())}var $o=new WeakMap;function _g(n){$o.has(n)||($o.set(n,Ph(n)),setTimeout(()=>$o.delete(n)))}function Ph(n){const e=n.defaultView??window,t=xg(n,e),i=e.getComputedStyle(t);return{scroller:t,gutter:Mg(t,n,e,i),padding:parseFloat(i.paddingRight)||0}}function xg(n,e){const{body:t,documentElement:i}=n;return!t||e.getComputedStyle(i).overflowY==="visible"?i:/auto|scroll/.test(e.getComputedStyle(t).overflowY)?t:i}function Mg(n,e,t,i){if(n===e.documentElement)return t.innerWidth-n.clientWidth;const r=(parseFloat(i.borderLeftWidth)||0)+(parseFloat(i.borderRightWidth)||0);return n.offsetWidth-n.clientWidth-r}function yg(n,e){const t=e.getComputedStyle(n),i=/auto|scroll/.test(t.overflowY)&&n.scrollHeight>n.clientHeight,r=/auto|scroll/.test(t.overflowX)&&n.scrollWidth>n.clientWidth;return i||r}function Sg(n,e){const{body:t,documentElement:i}=n.ownerDocument;for(let r=n;r&&r!==t&&r!==i;r=r.parentElement)if(yg(r,e))return!0;return!1}function bg(n){return n.fingers>1||n.zoomed?"browser":n.scroller||n.slider||n.selecting?"element":"page"}var Eg="@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }",wg=8;function Tg(n){const e=n.ownerDocument,t=e.defaultView??window;ql(e,"ui-sdk-scroll-guard",Eg);const i=!n.hasAttribute("data-scroll-guard");i&&n.setAttribute("data-scroll-guard","");let r="browser",s={x:0,y:0},o=!1,a=!0;const c=zt(e,"touchstart",h=>{const d=h.target instanceof Element?h.target:null,p=h.touches[0];s={x:p?.clientX??0,y:p?.clientY??0},o=!1,a=!0,r=bg({fingers:h.touches.length,zoomed:(t.visualViewport?.scale??1)!==1,scroller:!!d&&Sg(d,t),slider:!!d?.closest('input[type="range"]'),selecting:e.getSelection()?.type==="Range"})},{capture:!0,passive:!0}),l=zt(e,"touchmove",h=>{const d=h.touches[0];(!d||Math.hypot(d.clientX-s.x,d.clientY-s.y)>wg)&&(a=!1),r==="page"&&h.cancelable&&(h.preventDefault(),o=!0)},{passive:!1}),f=zt(e,"touchend",h=>{const d=h.target;h.defaultPrevented||!o||!a||!h.cancelable||!(d instanceof t.Element)||(h.preventDefault(),d.closest("input, textarea, select, [contenteditable]")?.focus(),d instanceof t.HTMLElement?d.click():d.dispatchEvent(new t.MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0})))},{passive:!1});return()=>{c(),l(),f(),i&&n.removeAttribute("data-scroll-guard")}}var Ag='[aria-live]:not([aria-live="off"]):not([data-slot="carousel-content"]),[role="status"],[role="alert"],[role="log"],output';function ff(n){const e=n.parentNode;return e instanceof ShadowRoot?e.host:e}function df(n){const e=n[0]?.ownerDocument??document,t=[...n,...Array.from(e.querySelectorAll(Ag)),...ng()],i=t.filter(o=>!t.some(a=>a!==o&&a.contains(o))),r=new Set;for(const o of i)for(let a=o;a;a=ff(a))r.add(a);const s=[];for(const o of i)for(let a=o;a&&a!==e.body;a=ff(a))for(const c of Array.from(a.parentNode?.children??[])){if(r.has(c)||!(c instanceof HTMLElement))continue;const l=Xn.inert.get(c)??(c.inert?1/0:0);l!==1/0&&(l===0&&(Fr.get(c)?.(),Fr.delete(c),c.inert=!0),Fr.has(c)||Cg(c),Xn.inert.set(c,l+1),s.push(c))}return()=>{for(const o of s){const a=Xn.inert.get(o);if(a!==void 0)if(a<=1){const c=Fr.get(o)?.();Fr.delete(o),c||(o.inert=!1),Xn.inert.delete(o)}else Xn.inert.set(o,a-1)}}}function Cg(n){const e=n.ownerDocument.defaultView?.MutationObserver;if(!e)return;let t=!1,i=!1;const r=o=>{t||=o.length>0,i||=o.some(a=>a.oldValue===null)},s=new e(r);s.observe(n,{attributeFilter:["inert"],attributeOldValue:!0}),Fr.set(n,()=>(r(s.takeRecords()),s.disconnect(),t&&!i&&n.hasAttribute("inert")))}function Rg(n){let e=n,t=df(e),i=!1;const r=s=>{const o=t;e=s,t=df(s),o()};return Object.assign(()=>{i||(i=!0,t())},{keep(s){return i?()=>{}:(r([...e,s]),()=>{i||r(e.filter(o=>o!==s))})}})}var Pg=n=>n.isTrusted,jl="pointer",Fc=!1,hf=!1,ks="mouse",Oc=!1,Lg=()=>Oc=!1,fa=null,Dg=()=>fa=null;function Lh(n){n.key!=="Enter"&&n.key!==" "||(fa=n.target,setTimeout(Dg))}function Ig(n){Lh(n);const e=n.metaKey||n.ctrlKey||n.altKey||/^(Meta|Control|Alt|Shift)$/.test(n.key);(n.key==="Tab"||!e)&&(jl="keyboard")}function pf(n){if(jl="pointer",!("pointerType"in n)){Oc||(ks="touch");return}Oc=!0,setTimeout(Lg);const e=n.pointerType;ks=Dh(n)?"virtual":e==="touch"||e==="pen"?e:"mouse"}function Sa(){Fc||typeof document>"u"||(Fc=!0,document.addEventListener("keydown",Ig,!0),document.addEventListener("keyup",Lh,!0),document.addEventListener("pointerdown",pf,!0),document.addEventListener("touchstart",pf,{capture:!0,passive:!0}),window.addEventListener("blur",n=>{n.target}))}function $l(){Fc||hf||(hf=!0,queueMicrotask(Sa))}function Dh(n){return n.type==="pointermove"?!1:n.width===0&&n.height===0&&n.pressure===0?!0:n.pointerType==="mouse"&&n.width===1&&n.height===1&&n.pressure===0&&n.detail===0}function Ug(n){return n.detail>0?ks:!!fa&&fa.contains(n.target)?"keyboard":"virtual"}var mf=()=>jl==="keyboard"?"keyboard":ks;function Ih(n){if(Sa(),!n)return mf();if(!Pg(n))return"programmatic";if(n.type.startsWith("key"))return"keyboard";if(n.type.startsWith("touch"))return"touch";if(n.type==="click")return Ug(n);const e=n.pointerType;return e==="mouse"||e==="touch"||e==="pen"?Dh(n)?"virtual":e:"button"in n?ks:mf()}function Ng(n){Sa(),n.focus({preventScroll:!0})}function gf(n){Sa(),n.focus({preventScroll:!0})}var Fg=4,Or=(n,e)=>!!(n.compareDocumentPosition(e)&Fg),Og=(n,e)=>Or(n,e)?-1:1,kg=16,vf=32;function Bg(n){const e=n.length;if(e<=1)return n;const t=n[0].el.parentNode;if(t){let r=!0,s=!0;for(let o=1;o<e;o++){const a=n[o].el;if(a.parentNode!==t){r=!1;break}s&&n[o-1].el.nextElementSibling!==a&&(s=!1)}if(r){if(s)return n;if("firstElementChild"in t){const o=new Map;for(let l=0;l<e;l++)o.set(n[l].el,n[l]);const a=[];let c=e*vf;for(let l=t.firstElementChild;l&&c--;l=l.nextElementSibling){const f=o.get(l);if(f&&a.push(f)===e)return a}}}}let i=e<kg?null:t;for(;i;){let r=!0;for(let s=0;s<e;s++)if(!i.contains(n[s].el)){r=!1;break}if(r)break;i=i.parentNode}if(i){const r=new Map;for(let c=0;c<e;c++)r.set(n[c].el,n[c]);const s=[],o=n[0].el.ownerDocument.createTreeWalker(i,1);let a=e*vf;for(let c=i;c&&a--;c=o.nextNode()){const l=r.get(c);if(l&&s.push(l)===e)return s}}return n.sort((r,s)=>Og(r.el,s.el))}var hi={tab:"close",blur:"always",outsidePress:"pointerdown",shield:!1,keepTrigger:!0,focusOnMount:!1,dismissOnFocusLoss:!0,closeWatcher:!1,blocking:!1,movesFocus:!0},_f=n=>n.trapFocus?"trap":"flow",zg={menu:hi,select:hi,combobox:{...hi,tab:"native"},popover:{...hi,tab:_f,blur:"iframe"},dialog:{...hi,tab:_f,blur:"never",outsidePress:"click",shield:!0,keepTrigger:!1,focusOnMount:!0,dismissOnFocusLoss:!1,closeWatcher:!0,blocking:n=>n.inertAndLock},tooltip:{...hi,tab:"native",movesFocus:!1},hoverCard:{...hi,tab:"flow"},navigationMenu:{...hi,tab:"flow",blur:"never"}};function Hg(n,e){const t={...zg[n]};for(const i of Object.keys(hi)){const r=e[i];r!==void 0&&Object.assign(t,{[i]:r})}return t}var Uh=()=>globalThis[Symbol.for("ui-sdk.popup-elements@1")]??=new WeakMap;function Kl(n){const e=Uh();e.set(n,(e.get(n)??0)+1);let t=!1;return()=>{if(t)return;t=!0;const i=(e.get(n)??1)-1;i>0?e.set(n,i):e.delete(n)}}function Vg(n){const e=Uh();for(let t=n;t;t=t.parentNode??t.host??null)if(e.has(t))return!0;return!1}var Nh=["a[href]","area[href]","button","input:not([type='hidden'])","select","textarea","iframe","summary","audio[controls]","video[controls]","[contenteditable]:not([contenteditable='false'])","[tabindex]"].join(",");function Bs(n){return!(n instanceof HTMLElement)||n.tabIndex<0||n.matches(":disabled")||n.closest("[inert]")||(n.checked?[]:Fh(n)).some(t=>t.checked&&Bs(t))?!1:typeof n.checkVisibility=="function"?n.checkVisibility({visibilityProperty:!0}):n.getClientRects().length>0&&getComputedStyle(n).visibility!=="hidden"}function Fh(n){return!(n instanceof HTMLInputElement)||n.type!=="radio"||!n.name?[]:(n.form?Array.from(n.form.elements):Array.from(n.getRootNode().querySelectorAll(`input[name="${CSS.escape(n.name)}"]`))).filter(t=>t instanceof HTMLInputElement&&t.type==="radio"&&t.name===n.name&&t.form===n.form)}function kr(n){return Array.from(n.querySelectorAll(Nh)).filter(Bs)}function kc(n){const e=r=>[...r.filter(s=>s.index>0).sort((s,o)=>s.index-o.index),...r.filter(s=>s.index<=0)].flatMap(s=>s.stops),t=(r,s)=>{for(const o of r){const a=o.hasAttribute("tabindex")?o.tabIndex:0;if(o.hasAttribute("inert")||o.shadowRoot&&a<0)continue;const c=o.matches(Nh)&&!o.shadowRoot?.delegatesFocus&&Bs(o)?[o]:[],l=o instanceof HTMLSlotElement?o.assignedElements():[];if(o.shadowRoot||l.length){const f=[];t(o.shadowRoot?.children??l,f),s.push({index:a,stops:[...c,...e(f)]})}else s.push({index:a,stops:c}),t(o.children,s)}},i=[];return t(n.children,i),i.flatMap(r=>r.stops)}function Gg(n,e){const t=i=>{for(let r=i;r&&r!==e;r=r.parentElement)if(r.assignedSlot)return!0;return!1};return n.filter(i=>i.tabIndex>0&&!t(i)).sort((i,r)=>i.tabIndex-r.tabIndex)}function Wg(n,e){const t=n.ownerDocument??document;return kr(t.body).find(i=>!i.contains(n)&&!e?.contains(i)&&Or(n,i))}var Xg="position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";function Yg(n,e){const t=n.ownerDocument;let i,r=[];const s=()=>{r.forEach(d=>d.remove()),r=[],i=void 0},o=()=>{const d=t.createElement("span");return d.tabIndex=0,d.setAttribute("aria-hidden","true"),d.style.cssText=Xg,d},a=()=>{const d=t.activeElement;r.length||!e()||!(d instanceof HTMLIFrameElement)||!n.contains(d)||(i=d,r=[o(),o()],d.before(r[0]),d.after(r[1]))},c=()=>{a(),setTimeout(a)},l=zt(t.defaultView??window,"blur",c),f=zt(t,"focusout",c),h=zt(t,"focusin",d=>{const p=r.indexOf(d.target),g=i;if(s(),p<0||!g)return;const _=kr(n),m=p===0?-1:1;(_.at((_.indexOf(g)+m)%_.length)??n).focus({preventScroll:!0})});return()=>{l(),f(),h(),s()}}var Ko=new WeakMap;function Va(n,e){Ko.get(n)?.();const t=Rh.delete(n)?[]:n.getAnimations?.({subtree:!0}).filter(xf),i=t?.every(a=>Bc(a)!==n);if(n.setAttribute("data-starting-style",""),t&&i)for(const a of n.getAnimations?.({subtree:!0})??[])xf(a)&&!t.some(c=>qg(a,c))&&a.finish();let r,s;const o=requestAnimationFrame(()=>s=setTimeout(()=>{n.removeAttribute("data-starting-style"),e&&(r=Oh(n,e))}));return()=>{cancelAnimationFrame(o),clearTimeout(s),r?.(),n.removeAttribute("data-starting-style")}}var xf=n=>"transitionProperty"in n,Bc=n=>n.effect?.target,qg=(n,e)=>Bc(n)===Bc(e)&&n.transitionProperty===e.transitionProperty;function Mf(n){return n.split(",").map(e=>{const t=parseFloat(e)||0;return e.trim().endsWith("ms")?t/1e3:t})}function jg(n){return Math.max(yf(getComputedStyle(n)),yf(getComputedStyle(n,"::backdrop")))}function yf(n){const e=(t,i,r="1")=>{const s=Mf(t),o=Mf(i),a=r.split(",").map(c=>c.trim()==="infinite"?1:parseFloat(c)||1);return s.map((c,l)=>(c*(a[l%a.length]??1)+(o[l%o.length]??0))*1e3)};return Math.max(0,...e(n.transitionDuration,n.transitionDelay),...e(n.animationDuration,n.animationDelay,n.animationIterationCount))}function $g(n){let e=0;for(const t of n){const i=t.effect?.getComputedTiming(),r=Number(i?.endTime);!i||!Number.isFinite(r)||(e=Math.max(e,r-(Number(i.localTime)||0)))}return e}var Kg=n=>!n.timeline||!("source"in n.timeline);function Oh(n,e){let t=!1;const i=n.getAnimations({subtree:!0}).filter(Kg),r=()=>{t||(t=!0,clearTimeout(s),e())},s=i.length?setTimeout(r,Math.max(jg(n),$g(i))+50):void 0;return i.length?Promise.allSettled(i.map(o=>o.finished)).then(r):Pm(r),()=>{t=!0,clearTimeout(s)}}function Sf(n,e){n.toggleAttribute("data-open",e),n.toggleAttribute("data-closed",!e)}function Zg(n,e){let t=n.length,i=!1;const r=[],s=n.map(o=>Jg(o,(a,c)=>{r.push(a),i||=c,!(--t>0)&&(r.forEach(l=>l(i)),e())}));return()=>s.forEach(o=>o())}function Jg(n,e){Ko.get(n)?.(),n.removeAttribute("data-starting-style"),n.setAttribute("data-ending-style","");const t=n.hasAttribute("inert");t||n.setAttribute("inert","");const i=n.ownerDocument?.defaultView?.MutationObserver;let r=!1;const s=i&&new i(()=>r=!0);s?.observe(n,{attributeFilter:["inert"]});let o=0;const a=()=>{cancelAnimationFrame(o),Ko.delete(n),n.removeAttribute("data-ending-style"),r||=!!s?.takeRecords().length,s?.disconnect(),r||n.toggleAttribute("inert",t)},c=h=>{if(!h)return a();Ko.set(n,a),o=requestAnimationFrame(()=>{o=requestAnimationFrame(a)})};let l=!1;const f=Oh(n,()=>e(c,l));return l=!0,()=>{f(),a()}}function zc(n){return{consumeOutsidePress:n===!0||n==="pointer",trapFocus:n===!0||n==="trap-focus",inertAndLock:n===!0}}var Qg={mouse:"pointer",pen:"pointer",touch:"touch",keyboard:"keyboard",virtual:"keyboard",programmatic:"imperative",agent:"imperative"},e0=n=>n?Qg[Ih(n)]:"imperative",t0=new Set;function n0(n){return n==="initial"||n==="hover"?"none":n==="touch"?"popup":"auto"}function i0(n){return n.focusable&&!n.consumed?!1:n.type==="pointerdown"?"later":!0}var r0=new Set(["text","search","url","tel","email","password"]);function s0(n){n.localName==="input"&&r0.has(n.type)&&n.value&&n.getAttribute("aria-expanded")!=="true"&&n.select()}function bf(n,e){for(const t of n){const i=t();if(i&&e(i))return i}}function o0(n,e,t){Mh(n,e,(i,r)=>"open"in i&&i.open!==r.open?t(!!i.open,r):void 0)}function kh(n,e,t,i="",r){const s=n.trigger==null||n.trigger===i,o=n.open&&s;return{id:(n.trigger??r??i)===i?`${e}-trigger`:void 0,"aria-haspopup":t,"aria-expanded":String(o),"aria-controls":s&&n.mounted?`${e}-content`:void 0,...zl(o)}}function Bh(n){const e=n.disabled&&n.focusableWhenDisabled;return{disabled:n.disabled&&!e?"":void 0,"aria-disabled":e?"true":void 0,"data-disabled":n.disabled?"":void 0}}function a0(n,e){return{id:`${e}-content`,tabindex:"-1",hidden:n.mounted?void 0:"",...zl(n.open)}}var c0="a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";function l0(n,e){return typeof n=="function"?n()??void 0:typeof n=="string"?e.querySelector(n)??void 0:n}function Zo(n){return n.isConnected&&!n.closest("[inert]")}function Ef(n){const e=n.getRangeAt(0).cloneRange(),t=!e.collapsed&&n.anchorNode===e.endContainer&&n.anchorOffset===e.endOffset;return{range:e,backward:t}}function Ga(){const n=It();return!n||n===n.ownerDocument.body||!Zo(n)||n.checkVisibility?.()===!1}function Wa(n,e){return n.x<e.left||n.x>e.right||n.y<e.top||n.y>e.bottom}function wf(n){return n.getRootNode().activeElement}var Tf=()=>globalThis[Symbol.for("ui-sdk.popover-reset@2")]??=new WeakMap;function zh(n,e){let t=Tf().get(n);t||Tf().set(n,t={selectors:new Set,css:""});const i=t.selectors;if(!e.every(r=>i.has(r))){e.forEach(a=>i.add(a));const r=a=>a.map(c=>`${c}[popover]`).join(", "),s=[...i].filter(a=>a.endsWith('-backdrop"]')),o=s.length?` :where(${r(s)}) { inset: 0 }`:"";t.css=`@layer ui-sdk { :where(${r([...i])}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none }${o} }`}t.css&&ql(n,"ui-sdk-popover-reset",t.css)}var Af=new WeakSet;function Cf(n){!Kt||Af.has(n)||(Af.add(n),hg(()=>{zh(document,n),Ch(document)}))}function u0(n){const e=globalThis.CloseWatcher;if(!e||!/Android/.test(navigator.userAgent))return;let t;try{t=new e}catch{return}return t.addEventListener("close",i=>{performance.now()-rg()<100||n(i)}),()=>t?.destroy()}var Rf=new WeakMap,Jo=new WeakSet,Xa=new WeakMap;function Pf(n,e){for(let t=n;t;t=t.parent)if(t===e||Jo.has(t)&&(t.order??0)>(e.order??0))return!0;return!1}function f0(n){const e=Hg(n.preset,n),t=()=>typeof e.tab=="function"?e.tab(n.modal()):e.tab,{store:i}=n;let r,s,o,a=!1,c,l,f,h=i.get().open?"initial":"imperative",d=e.focusOnMount&&i.get().open,p=!1,g=!1,_=!1,m=!0,u=!1,v,y=!1,x,D=i.get().open,T=()=>{},A=[];const C=n.returnTrigger??n.trigger;let b,S,L,G;const z=(O,te)=>n.onOpenChangeComplete?.(O,te),Y=O=>O||!!s?.el&&Kt;o0({store:i},["mounted"],O=>Y(O)===O?{mounted:O}:void 0);function K(O){v=O;const te=O?.isContentEditable?O.ownerDocument.getSelection():null;x=te?.rangeCount&&O.contains(te.anchorNode)?Ef(te):void 0;const Se=v&&Es(v),he=Se?void 0:cf();T=Se?.returnTarget??(()=>he)}let k=i.get().open;i.subscribe(()=>{const{open:O}=i.get();if(O===k)return;if(k=O,O){if(G?.(!0),n.onOpenChange?.(!0),c?.(),c=void 0,s)for(const et of[s.el,s.backdrop])et&&Sf(et,!0);const j=n.trigger();u=h==="imperative"&&!!j&&t0.has(j),d=!u,p=!0,m=!0;const Te=Kt?It():null;K(Te&&Te!==Te.ownerDocument.body?Te:void 0);const pe=C();D=h==="imperative"||_&&!!v&&!Es(v)&&!cf()&&!(pe&&Dn(pe,v));const _e=!!s;i.set({mounted:!0}),r?(_e&&me(),Q()):Kt||(p=!1,z(!0));return}const te=e.movesFocus&&!u&&m;m=!0,d=!1,p=!1,h="imperative",_=!1;const Se=G?.(!1);a=Se?.reason==="outside-press";const he=s?.el;o&&og(W());const Oe=T,I=x;if(x=void 0,!he||!Kt){n.onOpenChange?.(!1,Se),i.set({mounted:!1}),z(!1,Se);return}const Ce=It(),Me=n.trigger(),Le=!Ce||Ce===he.ownerDocument.body||Dn(he,Ce)||!!o&&uo(o,Ce)&&!(Me&&Dn(Me,Ce));n.onOpenChange?.(!1,Se),r?.config.onClose?.();const Re=ig(),We=n.finalFocus?.()??"trigger",Pe=[he,...s?.backdrop?[s.backdrop]:[]];Pe.forEach(j=>Sf(j,!1));let w=!1;const M=Zg(Pe,()=>{w=!0,c=void 0,i.set({mounted:!1}),me(),z(!1,Se)});if(w||(c=M),l?.(),l=void 0,f?.(),f=void 0,!te||!Le)return;if(te===!0){ce(he,Oe,!1,I,We);const j=It();setTimeout(()=>{j&&!j.isConnected&&Ga()&&!af(Re)&&ce(he,Oe,!1,void 0,We)});return}if(te==="unless-moved"){queueMicrotask(()=>{const j=It();!(j&&j!==he.ownerDocument.body&&!Dn(he,j))&&!af(Re)&&ce(he,Oe,!1,I,We)});return}const V=()=>{X(),clearTimeout(ee),setTimeout(()=>{const j=It();(!j||j===he.ownerDocument.body)&&ce(he,Oe,!1,I,We)})},X=zt(window,"pointerup",V,{capture:!0}),ee=setTimeout(V,1e3)});function J(O,te,Se=T,he=!1){const Oe=()=>Se(te,he),I=()=>se(O,he);return D?[()=>v,Oe,C,I,n.trigger]:[C,()=>v,Oe,I,n.trigger]}let R=!1;function W(O=Zo,te=!1){if(!R){R=!0;try{return bf(J(s?.el,O,T,te),O)}finally{R=!1}}}function se(O,te=!1){const Se=A[0]?.node;if(Se?.isConnected&&!O?.contains(Se)){for(const w of[...A.slice(1).map(M=>M.node),Se.ownerDocument.body]){const M=kr(w).filter(X=>!O?.contains(X)),V=M.find(X=>Or(Se,X)&&!Se.contains(X))??M.filter(X=>Or(X,Se)).pop();if(V)return V}return}const he=A.findIndex((w,M)=>!w.node.isConnected&&A[M+1]?.node.isConnected);if(he===-1)return;const Oe=A[he],I=Oe.next?.deref(),Ce=Oe.previous?.deref(),Me=A[he+1].node,Le=w=>!!w?.isConnected&&w.parentNode===Me,Re=Le(I)?I.previousElementSibling===(Oe.previous?Ce:null):!Oe.next&&(Oe.previous?Le(Ce)&&!Ce.nextElementSibling:!Me.firstElementChild);if(te&&!Re)return;const We=(w,M)=>w.contains(M)||Or(w,M),Pe=Le(I)?w=>We(I,w):Le(Ce)?w=>Or(Ce,w)&&!Ce.contains(w):w=>We(Me,w);for(const{node:w}of A.slice(he+1)){const M=kr(w).filter(ee=>!O?.contains(ee)),V=Le(Ce)?M.filter(ee=>!We(Ce,ee)||Ce.contains(ee)).pop():void 0,X=M.find(Pe)??V??M[0];if(X)return X}}function ce(O,te,Se=!1,he,Oe=n.finalFocus?.()??"trigger"){if(Oe==="none")return;const I=Me=>{if(!Zo(Me)||O.contains(Me))return!1;const Le=Me.ownerDocument.getSelection(),Re=he&&Me===v?Le?.rangeCount&&Me.contains(Le.anchorNode)?Ef(Le):he:void 0;if(Ng(Me),It()!==Me)return!1;if(Re&&Me.contains(Re.range.startContainer)){const{startContainer:We,startOffset:Pe,endContainer:w,endOffset:M}=Re.range;Re.backward?Le?.setBaseAndExtent(w,M,We,Pe):Le?.setBaseAndExtent(We,Pe,w,M)}return!0},Ce=J(O,I,te,Se);Oe!=="trigger"&&Ce.unshift(()=>l0(Oe,O.ownerDocument)),bf(Ce,I)}function Ue(O,te){if(!d||!s||!i.get().open||!e.movesFocus)return;d=!1;const Se=n0(h),he=h==="initial"&&e.focusOnMount||Se==="popup"&&te?.()?"auto":Se;if(he==="none")return;const Oe=()=>{if(!s||!i.get().open)return;const I=he==="popup"?s.el:O?.();if(!I||(gf(I),!s||!i.get().open))return;const Ce=It();if(!Ce||!Dn(I,Ce)&&!Dn(s.el,Ce)){gf(s.el);return}s0(I)};g?requestAnimationFrame(()=>{const I=It();(!s||!I||!Dn(s.el,I))&&Oe()}):Oe()}function Ge(O,te,Se){const he=[],Oe=n.trigger(),I=te.host?.()??O;if(h==="initial"&&!v){const F=It();K(F&&F!==F.ownerDocument.body&&!Dn(O,F)?F:void 0)}const Ce=O.hasAttribute("hidden");O.removeAttribute("hidden"),I.removeAttribute("hidden");const Me=s?.backdrop;if(Me){const F=de(Me,te.inline);he.push(()=>{F(),Fe(Me)})}if(!te.inline){I.setAttribute("popover","manual");try{I.showPopover()}catch{}}if((Se||Ce)&&Rh.add(O),te.position&&n.position){const F=n.position(()=>te.anchor?.()??n.trigger(),O,te.position,()=>n.close("anchor-hidden",{focus:!1}));b=F.place,S=F.follow,he.push(F,()=>b=S=void 0),te.rendered&&he.push(te.rendered(F.follow))}!te.inline&&!Nc()&&!I.style.zIndex&&(I.style.zIndex="2147483000"),he.push(Va(O,p?()=>{p=!1,z(!0)}:void 0)),$l();let Le=u?zc(!1):n.modal();const Re=e.blur,We=n.persistent?.()??[],Pe=(F,ne)=>F===O&&!!ne&&"clientX"in ne&&Wa({x:ne.clientX,y:ne.clientY},O.getBoundingClientRect()),w=C()??(!Oe&&v?.isConnected?v:void 0);(w||!Oe)&&(A=[]);for(let F=w??null;F&&F!==O.ownerDocument.body;F=F.parentElement){const{nextElementSibling:ne,previousElementSibling:Ee}=F;A.push({node:F,next:ne&&new WeakRef(ne),previous:Ee&&new WeakRef(Ee)})}const M={parent:n.parent?.()??(Oe&&Es(Oe)),active:()=>i.get().open,exiting:()=>!i.get().open&&i.get().mounted,modal:Le.consumeOutsidePress,blocking:typeof e.blocking=="function"?e.blocking(Le):e.blocking,outsidePress:e.outsidePress,shield:e.shield,component:n.owner?.component,id:n.owner?.id,el:O,covers:F=>I.contains(F),contains:(F,ne)=>O.contains(F)&&!Pe(F,ne)||We.some(Ee=>Ee.contains(F))||(n.contains?n.contains(F,ne):!!n.trigger()?.contains(F)),overBackdrop:(F,ne)=>a&&!!s?.backdrop&&!Wa({x:F,y:ne},s.backdrop.getBoundingClientRect())&&Wa({x:F,y:ne},O.getBoundingClientRect()),returnTarget:W,onOutsidePress:F=>{const ne=F.composedPath()[0];n.close("outside-press",{event:F,focus:i0({type:F.type,focusable:!!ne?.closest?.(c0),consumed:Le.consumeOutsidePress})})},takesEscape:n.takesEscape,onEscape:F=>{F.preventDefault(),n.onEscape?n.onEscape(F):n.close("escape-key",{event:F,focus:!0})},onBlur:Re==="never"?void 0:Re==="always"?F=>n.close("window-blur",{event:F,focus:!1}):(F=>setTimeout(()=>{const ne=wf(O)??O.ownerDocument.activeElement;ne?.tagName==="IFRAME"&&!O.contains(ne)&&n.close("focus-out",{event:F,focus:!1})}))};o=M,Rf.set(M,[O,...Me?[Me]:[]]),he.push(lg(M)),Xa.set(M,{inside:F=>F.contains(O)||!!Oe&&F.contains(Oe),again:()=>{const F=It();me();for(const ne of[I,Me])try{ne?.hidePopover()}catch{}Q(),F&&F!==It()&&F.focus({preventScroll:!0})}}),Le.inertAndLock&&Jo.add(M);for(const F of[n.onShow,te.onShow]){const ne=F?.(M);ne&&he.push(ne)}let V,X,ee;const j=()=>{const F=[O,...s?.backdrop?[s.backdrop]:[],...We];Oe&&e.keepTrigger&&F.push(Oe);for(const Ee of Ps())Ee!==M&&Pf(Ee,M)&&F.push(...Rf.get(Ee)??[]);V=mg(O.ownerDocument,O);const ne=Rg(F);M.keep=ne.keep,l=X=ne},Te=()=>{ee?.(),X?.(),V?.(),l===X&&(l=void 0),X=V=M.keep=void 0};Le.inertAndLock&&(ee=pg(()=>{if(ee=void 0,!i.get().open)return;const F=It();j(),t()==="trap"&&F&&!Zo(F)&&(d=!0,Ue(te.initialFocus,te.chosenFocus))})),L=()=>{const F=u?zc(!1):n.modal();M.modal=F.consumeOutsidePress,M.blocking=typeof e.blocking=="function"?e.blocking(F):e.blocking,F.inertAndLock?Jo.add(M):Jo.delete(M),F.inertAndLock&&!Le.inertAndLock&&i.get().open?j():!F.inertAndLock&&Le.inertAndLock&&Te(),Le=F},he.push(Te,()=>L=void 0);const pe=new Set(Ps());for(let F=M.parent;F;F=F.parent)pe.add(F);pe.delete(M);for(const F of pe)if(F.keep&&Pf(M,F))for(const ne of[O,...Me?[Me]:[]])he.push(F.keep(ne));if(t()==="flow"&&e.dismissOnFocusLoss){let F;he.push(zt(O.ownerDocument,"mousedown",ne=>{F=ne,y=!1,setTimeout(()=>{F===ne&&(F=void 0)})},{capture:!0}),zt(O.ownerDocument,"focusin",ne=>{y=!1;const Ee=wf(O)??ne.target;!i.get().open||uo(M,Ee)||F&&M.contains(Ee,F)||n.close("focus-out",{event:ne,focus:!1})}),zt(O,"focusout",ne=>{!y||ne.relatedTarget||setTimeout(()=>{const Ee=It(O.ownerDocument);i.get().open&&!(Ee&&uo(M,Ee))&&n.close("focus-out",{event:ne,focus:!1})})}))}if(he.push(Yg(O,()=>t()==="trap")),e.closeWatcher){const F=u0(ne=>n.close("back",{event:ne,focus:!0}));F&&(f=F,he.push(()=>{F(),f===F&&(f=void 0)}))}const _e=F=>{const ne=F.target,Ee=F.submitter;(Ee?.getAttribute("formmethod")??ne.getAttribute("method"))?.toLowerCase()!=="dialog"||Es(ne)!==M||(F.preventDefault(),n.close("close-press",{event:F,focus:!0,returnValue:Ee?.value||void 0}))};O.addEventListener("submit",_e),he.push(()=>O.removeEventListener("submit",_e)),i.get().open&&!d&&t()==="trap"&&Ga()&&(d=!0);const et=Ps().filter(F=>F!==M&&Xa.get(F)?.inside(O));for(const F of et){const ne=Xa.get(F);et.some(Ae=>Ae!==F&&Ae.el instanceof HTMLElement&&ne.inside(Ae.el))||ne.again()}return queueMicrotask(()=>Ue(te.initialFocus,te.chosenFocus)),()=>{if(he.forEach(F=>F()),o===M&&(o=void 0),!i.get().mounted&&!te.inline)try{I.hidePopover()}catch{}}}function Q(O=!1){if(!r||s)return;const{el:te,config:Se}=r;s={el:te,cleanup:()=>{},backdrop:Se.backdrop?.()},s.cleanup=Ge(te,Se,O)}function de(O,te=!1){if(O.removeAttribute("hidden"),te)return Va(O);O.setAttribute("popover","manual");try{O.showPopover()}catch{}return!Nc()&&!O.style.zIndex&&(O.style.zIndex="2147483000"),Va(O)}function Fe(O){if(!i.get().mounted)try{O.hidePopover()}catch{}}function me(){if(!s)return;const{cleanup:O}=s;s=void 0,O()}function Ve(O){if(y=O.key==="Tab",O.key==="Escape"&&o)return cg(o,O);const te=s?.el;if(O.key!=="Tab"||!te)return;const Se=t();if(Se==="native")return;if(Se==="close")return n.close("focus-out",{event:O,focus:!1});const he=kr(te),Oe=kc(te),I=Oe[0],Ce=Oe.at(-1),Me=It(),Le=!I||Me===I||Me===te,Re=!Ce||Me===Ce,We=Se==="trap"?Gg(he,te):[];if(We.length){const w=[...We,...he.filter(Te=>!We.includes(Te))],M=w.indexOf(Me),V=Me===te?w.at(O.shiftKey?-1:0):w.at((M+(O.shiftKey?-1:1))%w.length),X=We.includes(Me)||!!V&&We.includes(V),ee=Me?.shadowRoot,j=!O.shiftKey&&!!ee&&kr(ee).length>0;if(Me!==te&&(M<0||!X||j))return;O.preventDefault(),V?.focus({preventScroll:!0});return}if(Se==="trap"){if(O.shiftKey?Le:Re){O.preventDefault(),((O.shiftKey?Ce:I)??te).focus({preventScroll:!0});return}const w=he.indexOf(Me),M=w<0?void 0:he[w+(O.shiftKey?-1:1)],V=M&&!M.checked?Fh(M):[];if(V.some(X=>X.checked)&&!V.includes(Me)){O.preventDefault(),M?.focus({preventScroll:!0});return}setTimeout(()=>{const X=It(te.ownerDocument);s?.el===te&&!(X&&(Dn(te,X)||o&&uo(o,X)))&&((O.shiftKey?Ce:I)??te).focus({preventScroll:!0})});return}const Pe=n.trigger()??(v?.isConnected?v:void 0);if(Pe){if(O.shiftKey&&Le)O.preventDefault(),Pe.focus({preventScroll:!0});else if(!O.shiftKey&&Re){const w=Wg(Pe,te);if(!w)return;O.preventDefault(),w.focus()}}}return{bind(O,te={}){let Se=!1;const he=Kl(O),Oe=()=>{r={el:O,config:te},i.get().mounted&&(s&&s.el!==O&&me(),Q(!0))};return O.isConnected?Oe():queueMicrotask(()=>{!Se&&O.isConnected&&Oe()}),()=>{Se=!0;const I=n.finalFocus?.()??"trigger";if(he(),r?.el===O&&(r=void 0,s?.el===O)){const Ce=It(),Me=i.get().open&&e.movesFocus&&!u&&(!Ce||Ce===O.ownerDocument.body||Dn(O,Ce)),Le=T;if(me(),Me){const Re=x;x=void 0,queueMicrotask(()=>{!r&&!O.isConnected&&Ga()&&ce(O,Le,!0,Re,I)})}}}},keydown:Ve,triggerKeydown(O){const te=s?.el;O.key!=="Tab"||O.shiftKey||!te||!i.get().open||t()==="flow"&&(O.preventDefault(),(kc(te)[0]??te).focus({preventScroll:!0}))},opening(O,te){h=O,g=te?.type==="pointerdown",_=te?.type==="keydown"},opener:()=>h,observe(O){G=O},requestClose:(O,te)=>n.close(O,{event:te,focus:!0}),returnFocus(O){m=O},initialFocus:Ue,place:()=>b?.(),checkPlacement:()=>S?.(),updateModal:()=>L?.(),layer:()=>o,element:()=>s?.el,mountedAs:Y,backdrop(O){if(!s||s.backdrop===O)return()=>{};const{el:te}=s,Se=r?.config.host?.()??te,he=!!r?.config.inline;s.backdrop=O;const Oe=de(O,he),I=It();if(!he)try{Se.hidePopover(),Se.showPopover()}catch{}I&&I!==It()&&I.focus({preventScroll:!0});const Ce=o?.keep?.(O);return()=>{Ce?.(),Oe(),s?.backdrop===O&&(s.backdrop=void 0),Fe(O)}}}}function d0(n){if(n!==null)return n==="false"?!1:n==="pointer"||n==="trap-focus"?n:!0}var h0=["escape-key","outside-press","focus-out","window-blur","back","swipe"];function Hh(n){return h0.includes(n)}var p0=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),Di;function Vh(n,e){if(Di==="agent")return Di;if(p0.has(n))return"programmatic";if(e){const t=e();return t==="programmatic"&&Di?Di:t}return Di??"programmatic"}function Zl(n,e){const t=Di;Di=n;try{return e()}finally{Di=t}}function m0(n,e,t=!0){if(!t)return{...n,source:e};let i=!1;return{...n,source:e,cancel:()=>{i=!0},get canceled(){return i}}}function Gh(n,e={}){const t=()=>n().dismissible!==!1,i=(r,s)=>n().onDismissAttempt?.({reason:r,event:s});return{allows(r,s){const o=e.refusal?.(r)??(Hh(r)&&!t()?"attempt":void 0);return o?(o==="attempt"&&r!=="focus-out"&&r!=="window-blur"&&(i(r,s),e.refused?.(r)),!1):!0},sheet:{dismissible:t,onDismissAttempt:r=>i("swipe",r)}}}function Hr(n,e){const t=[...n.parts()].filter(i=>i.slot===e&&!!i.el?.isConnected);return Bg(t).map(({el:i,key:r,props:s})=>({el:i,key:r,props:s}))}var Qo=new Set,Ls=!1;function Wh(n){Qo.add(n),Ls||(Ls=!0,queueMicrotask(Jl))}function Jl(){Ls=!1;try{for(const n of Qo)Qo.delete(n),n()}finally{Qo.size&&!Ls&&(Ls=!0,queueMicrotask(Jl))}}var da=new WeakSet;function Fi(n,e){return Object.is(n,e)?!0:!Array.isArray(n)||!Array.isArray(e)||n.length!==e.length||da.has(n)||da.has(e)?!1:n.every((t,i)=>Object.is(t,e[i]))}var Lf=n=>{if(typeof n!="object"||n===null)return!1;const e=Object.getPrototypeOf(n);return e===Object.prototype||e===null};function Xh(n,e){return Hc(n,e,void 0)}function Hc(n,e,t){if(Object.is(n,e))return!0;const i=Array.isArray(n)&&Array.isArray(e);if(!i&&!(Lf(n)&&Lf(e)))return!1;if(t){for(let s=0;s<t.length;s+=2)if(t[s]===n&&t[s+1]===e)return!0}const r=t??[];r.push(n,e);try{if(i){const c=n,l=e;if(c.length!==l.length||da.has(c)||da.has(l))return!1;for(let f=0;f<c.length;f++)if(!Hc(c[f],l[f],r))return!1;return!0}const s=n,o=e,a=Object.keys(s);if(a.length!==Object.keys(o).length)return!1;for(const c of a)if(!(c in o)||!Hc(s[c],o[c],r))return!1;return!0}finally{r.length-=2}}function g0(n,e){let t=n,i,r,s=!1,o;const a=new Set,c=new Map;let l;const f={state:n,renders:0,writes:0,touch:()=>p([],t,!1,!1),skipping:c},h={get(){return o??d()},set(g,_=!1){if(i&&!_&&!s){const y=d();if(y!==t){const x={...y};for(const D in g)delete x[D];h.set(x,!0)}}let m;for(const y in g)Fi(t[y],g[y])||(m??=[]).push(y);if(!m)return;const u=t;t={...t,...g},f.state=t;let v=e.length>0;if(v){for(let y=0;y<m.length;y++)if(!e.includes(m[y])){v=!1;break}}p(m,u,v,_)},subscribe(g){return a.add(g),()=>{a.delete(g)}},setFanout(g){l=g},follow(g){i=g},view(g,_){const m=o;o=g;try{return _()}finally{o=m}}};function d(){if(!i||s)return t;s=!0;let g;try{g=i(t)}finally{s=!1}if(!g)return t;if(r?.state===t&&r.over===g)return r.result;let _=t;for(const m in g)if(!Fi(t[m],g[m])){_={...t,...g};break}return r={state:t,over:g,result:_},_}function p(g,_,m,u){m||f.renders++,u||f.writes++;for(const v of a)v(m,u,g);for(const[v,y]of c){let x=!g.length;if(!x){for(let D=0;D<g.length;D++)if(!Object.hasOwn(v,g[D])){x=!0;break}}if(x)for(const D of y)D(m,u,g)}l?.(g,_,m,u)}return or.set(h,f),h}var or=new WeakMap;function v0(n,e,t){return _0(or.get(n).skipping,e,t)}function _0(n,e,t){let i=n.get(e);return i||n.set(e,i=new Set),i.add(t),()=>{i.delete(t),!i.size&&n.get(e)===i&&n.delete(e)}}var fo=n=>or.get(n).state,Yh=n=>or.get(n).renders,x0=(n,e)=>{or.set(n,or.get(e))},M0=n=>or.get(n).touch(),y0=Object.freeze({}),S0=Object.freeze({}),Ds=Symbol(),ur=n=>n.owner,ri=n=>ur(n).slots[n.slot],b0=class{slot;key;mapKey;id;store;props;el=void 0;owner;leases=0;constructor(n,e,t,i,r,s,o){this.slot=n,this.key=e,this.mapKey=t,this.id=i,this.store=r,this.props=s,this.owner=o}get api(){return this.owner.api}},E0=class{id;key;props;[Ds];constructor(n,e){this.id=n.id,this.key=n.key,this.props=e,this[Ds]=n}get api(){return eu(this[Ds])}},w0=class{el;id;key;props;store;#e;constructor(n,e){this.el=n.el,this.id=n.id,this.key=n.key,this.props=e,this.store=n.store,this.#e=n}get api(){return eu(this.#e)}};function Ws(n,e){const t=n;if(t.owner.sleeping)return new E0(t,e);const i=t.view;if(i&&i.props===e&&i.api===n.api)return i;const r={id:n.id,key:n.key,props:e,api:n.api};return e===n.props&&(t.view=r),r}var Df=(n,e=n.props)=>ur(n).sleeping?new w0(n,e):{el:n.el,id:n.id,key:n.key,props:e,store:n.store,api:n.api};function qh(n){n.dropped&&!n.owner.parts.has(n.mapKey)&&(Ql(n),n.dropped=!1),n.leases++;let e=!0;return()=>{if(!e||(e=!1,--n.leases))return;const{owner:t}=n;t.released?t.released.push(n):(t.released=[n],queueMicrotask(()=>jh(t)))}}function T0(n){const{owner:e}=n;e.released?e.released.push(n):(e.released=[n],queueMicrotask(()=>jh(e)))}function jh(n){const e=n.released;if(e){n.released=void 0;for(let t=0;t<e.length;t++){const i=e[t];if(!i.leases&&n.parts.get(i.mapKey)===i){n.parts.delete(i.mapKey);const r=n.keyed.get(i.slot);r===i?n.keyed.delete(i.slot):r instanceof Map&&r.get(i.key)===i&&r.delete(i.key),i.dropped=!0}}}}function jr(n){const{parts:e}=n;if(n.unordered){n.unordered=!1;let t=0,i=!0;for(const r of e.values()){if(r.rank<t){i=!1;break}t=r.rank}if(!i){const r=[...e.values()].sort((s,o)=>s.rank-o.rank);e.clear();for(const s of r)e.set(s.mapKey,s)}}return e}function Ql(n){const{owner:e}=n,{parts:t,keyed:i}=e;n.rank=++e.rank,t.set(n.mapKey,n);const r=i.get(n.slot);if(!r)i.set(n.slot,n);else if(r instanceof Map)r.set(n.key,n);else if(r.key===n.key)i.set(n.slot,n);else{const s=new Map;s.set(r.key,r),s.set(n.key,n),i.set(n.slot,s)}}function Vc(n,e=n.props,t=n.store.get()){const i=ur(n),r=i.slots[n.slot],s=r.role,o=r.attrs||typeof s=="function"||Ic?Ws(n,e):void 0,a=r.attrs?.(t,o),c=typeof s=="function"?s(t,o):s;if(a){const d=Us.get(r);d===void 0?Us.set(r,("hidden"in a?tu:0)|("id"in a?Is:0)):!(d&Is)&&"id"in a&&Us.set(r,d|Is)}const l=e.id;n.made=l===void 0||a?.id!==l?a?.id??null:void 0;const f=i.slotNames[n.slot]??(i.slotNames[n.slot]=n.slot==="root"?i.name:`${i.name}-${n.slot}`),h=s===void 0?{"data-slot":f,...a}:{"data-slot":f,role:c,...a};return s!==void 0&&(h.role=c),H0(n,h)}var A0=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function C0(n,e){let t;for(const i in n)n[i]!==void 0&&A0.has(i)&&e(i)&&((t??={...n})[i]=void 0);return t??n}function If(n,e=n.props,t=n.store.get()){const i=ri(n).state;return i?i(t,Ws(n,e)):y0}function Gc(n,e=n.props,t=n.store.get()){const i=ri(n).present;return i?i(t,Ws(n,e)):!0}var R0=n=>ri(n).direct?.names,P0=(n,e=n.props)=>ri(n).selects?.selection(n,e)??"",L0={};function D0(n,e,t=n.props){const i=ri(n).selects,r=qh(n),s=i?i.subscribe(n,e,t):v0(n.store,L0,e);return()=>{r(),s()}}function $h(n){const e=n,t=ri(n);if(e.handlersFor===t&&e.handlers)return e.handlers;const{on:i,press:r}=t;if(!i&&typeof r!="function")return e.handlersFor=t,e.handlers=S0;const s={};for(const o in i){const a=i[o];s[o]=c=>{c.defaultPrevented||q0(c)||a(c,Df(n))}}return typeof r=="function"&&!s.click&&(s.click=o=>{o.defaultPrevented||(e.owner.sleeping?.wake(),r(Df(n),o))}),e.handlersFor=t,e.handlers=s}function Kh(n,e){n.props!==e&&(n.props=e,Zh(n))}function I0(n,e){const t=n[Ds];if(!t)return;let i;for(const r of jr(t.owner).values())if(r.slot===e){if(r.el?.isConnected)return r.key;i??=r.key}return i}var U0=n=>jr(ur(n)).values();function N0(n,e,t){for(const i of jr(ur(n)).values())if(i.slot===e&&i.key!==t&&i.el?.isConnected)return i.key}function F0(n,e){const t=n[Ds];if(!t)return;let i;for(const r of jr(t.owner).values())if(r.slot===e){if(r.el?.isConnected)return r.props;i??=r.props}return i??{}}function Zh(n){n.propsListeners?.forEach(e=>e())}function eu(n){return ur(n).sleeping?.wake(),n.api}function O0(n,e){const t=n.propsListeners??=new Set;return t.add(e),()=>{t.delete(e)}}var tu=1,Is=2,Us=new WeakMap,Uf=new WeakMap;function k0(n){let e=Uf.get(n);return e||(e=new Set(n),Uf.set(n,e)),e}function B0(n){const e=ri(n);let t=Us.get(e);if(t===void 0){const i=e.attrs?.(n.store.get(),Ws(n,n.props));t=i?("hidden"in i?tu:0)|("id"in i?Is:0):0,Us.set(e,t)}return t}function z0(n,e,t={by:"core"}){const i=n,{owner:r}=i,s=n.el?i:r.parts.get(i.mapKey);s?!n.el&&s===i&&i.rank!==r.rank&&(i.rank=++r.rank,r.unordered=!0):Ql(i);const o=ri(n),a={};n.el=e,i.binding=a;const c=[qh(i)],l=B0(n);if(l&tu&&Ch(e.ownerDocument),(t.by==="core"||t.attaches!=="all")&&(o.on||typeof o.press=="function")){const d=t.by==="framework"&&t.attaches!=="all"?k0(t.attaches):void 0;let p=t.by==="core";if(d){for(const g in o.on)if(!d.has(g)){p=!0;break}!p&&typeof o.press=="function"&&!d.has("click")&&(p=!0)}if(p){const g=$h(n);for(const _ in g)(!d||!d.has(_))&&c.push(zt(e,_,g[_]))}}o.live&&c.push(o.live.attach(n,e)),t.by==="framework"&&o.direct&&c.push(o.direct.attach(n,e));const f=o.asleep?.(e,n);f&&c.push(f);const{sleeping:h}=r;if(h&&o.bind){const d=()=>{const p=o.bind?.(e,n);p&&c.push(p)};h.binds.add(d),c.push(()=>h.binds.delete(d))}else if(o.bind){const d=o.bind(e,n);d&&c.push(d)}return l&Is&&typeof MutationObserver<"u"&&c.push(G0(i,e)),()=>{for(let d=0;d<c.length;d++)c[d]();i.binding===a&&(n.el=i.binding=void 0,i.own!==void 0&&ha(i))}}function Jh(n,e){const t=n;if(t.ref)return t.ref;let i=null,r=()=>{};return t.ref=s=>{s!==i&&(r(),i=s,r=s?z0(n,s,e):()=>{})}}var Nf=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],Qh=n=>ri(n).attrs?.(n.store.get(),Ws(n,{...n.props,id:void 0})).id;function H0(n,e){const{owner:t}=n;if(!t.named?.size||!Nf.some(s=>e[s]))return e;const i=V0(t,n.store);if(!i.size)return e;const r={...e};for(const s of Nf){const o=r[s];o&&(r[s]=o.split(" ").map(a=>i.get(a)??a).join(" "))}return r}function V0(n,e){const t=Yh(e);if(n.aliases?.version===t)return n.aliases.map;const i=new Map;for(const r of n.named){const s=Qh(r);s!==void 0&&s!==r.own&&i.set(s,r.own)}return n.aliases={version:t,map:i},i}function G0(n,e){const t=ep(e);(n.own!==void 0||t&&t!==n.made)&&ha(n);const i=Qi.get(e);i?i instanceof Set?i.add(n):i!==n&&Qi.set(e,new Set([i,n])):(Qi.set(e,n),X0().observe(e,W0)),Ff++;let r=!0;return()=>{if(!r)return;r=!1;const s=Qi.get(e);s===n?Qi.delete(e):s instanceof Set&&(s.delete(n),s.size||Qi.delete(e)),!--Ff&&Vr&&(Vr.disconnect(),Vr=void 0)}}var W0={attributeFilter:["id"]},Qi=new WeakMap,Vr,Ff=0;function X0(){return Vr||(Vr=new MutationObserver(n=>{for(const{target:e}of n){const t=Qi.get(e);if(t instanceof Set)for(const i of t)ha(i);else t&&ha(t)}})),Vr}function ha(n){const{owner:e}=n;e.unread||(e.unread=new Set,Wh(()=>Y0(e,n.store))),e.unread.add(n)}function Y0(n,e){const t=n.unread;n.unread=void 0;let i=n.renamed===!0;n.renamed=void 0;for(const r of t)i=np(r,r.el&&ep(r.el))||i;i&&M0(e)}function ep(n){const e=n.id;return e&&typeof e=="object"?n.getAttribute("id"):e}function tp(n,e){n.el||typeof e!="string"||!ri(n).attrs||np(n,e)&&(ur(n).renamed=!0)}function np(n,e){const t=Qh(n),i=e&&e!==t?e:void 0;if(i===n.own)return!1;const{owner:r}=n;return n.own=i,r.named??=new Set,i===void 0?r.named.delete(n):r.named.add(n),r.aliases=void 0,t!==void 0}function q0(n){return(n.type==="keydown"||n.type==="keyup")&&(typeof n.key!="string"||Gl(n))}var j0=new WeakMap;function $0(n){return j0.get(n)?.()}var K0=[["button","button"],["a[href]","link"],["input[type=checkbox][switch]","switch"],["input[type=checkbox]","checkbox"],["input[type=radio]","radio"],["input[type=range]","slider"],["dialog","dialog"],["h1, h2, h3, h4, h5, h6","heading"]],Z0=new Set(["button","cell","checkbox","columnheader","gridcell","heading","link","menuitem","menuitemcheckbox","menuitemradio","option","radio","row","rowheader","switch","tab","treeitem"]);function J0(n){const e=n.getAttribute("role")?.trim().split(/\s+/)[0];return e||(K0.find(([t])=>n.matches(t))?.[1]??"")}function Of(n){if(n.hasAttribute("hidden")||n.getAttribute("aria-hidden")==="true")return!0;const e=n.ownerDocument.defaultView?.getComputedStyle(n);return e?.display==="none"||e?.visibility==="hidden"}function Q0(n,e){return n.getRootNode().getElementById?.(e)??null}function ip(n){return(n.getAttribute("aria-labelledby")??"").split(/\s+/).map(e=>e&&Q0(n,e)).filter(e=>!!e).map(e=>e.getAttribute("aria-label")??Xs(e,!0)).join(" ")}function rp(n){if(n.localName==="img")return n.getAttribute("alt")??"";if(n.localName==="fieldset"){const e=[...n.children].find(t=>t.localName==="legend");return e?Xs(e):""}return n.localName!=="svg"?"":[...n.children].find(e=>e.localName==="title")?.textContent??""}function ev(n,e,t){if(n.matches("input, select, textarea"))return"";const i=!e&&ip(n)||n.getAttribute("aria-label")?.trim()||rp(n);if(i)return` ${i} `;if(n.localName==="svg")return"";const r=Xs(n,e,t),s=n.getAttribute("title");return r||(s?` ${s} `:"")}function Xs(n,e=!1,t){let i="";for(const r of n.childNodes)if(r.nodeType===Node.TEXT_NODE)i+=r.nodeValue;else if(r.nodeType===Node.ELEMENT_NODE){if(t??=Of(n),!t&&Of(r))continue;const s=ev(r,e,t);i+=tv(r,s)?` ${s} `:s}return i}function tv(n,e){const t=n.ownerDocument.defaultView?.getComputedStyle(n).display;return!!t&&t!=="inline"&&(!t.startsWith("inline")||!!e.trim())}var nv=n=>n.replace(/\s+/g," ").trim();function iv(n){const e=n.labels;return e&&typeof e.item=="function"?[...e]:[]}var Wc=n=>iv(n).map(e=>Xs(e)).join(" "),sp=[ip,n=>n.getAttribute("aria-label")??"",Wc,rp,n=>Z0.has(J0(n))?Xs(n):"",n=>n.getAttribute("title")??""];[...sp.filter(n=>n!==Wc)];function rv(n,e){for(const t of e){const i=nv(t(n));if(i)return i}return""}function sv(n){return rv(n,sp)}function op(n){const{store:e,preset:t}=n;function i(r,s,o){if(s.disabled)return;const a=e0(o);if(!e.get().open)return n.control.show({event:o,by:a,reason:"trigger-press",trigger:r,payload:s.payload});const c=e.get().trigger;if(c!==null&&c!==r)return n.control.takeOver({trigger:r,payload:s.payload,reason:"trigger-press",event:o});if(n.popup.opener()==="hover")return n.control.show({event:o,by:a});n.control.hide({reason:"trigger-press",event:o})}return{press:i,keydown(r,s,o,a){return s.tagName==="BUTTON"||r.key!=="Enter"&&r.key!==" "?!1:(r.preventDefault(),i(o,a,r),!0)},contains:(r,s)=>!!s&&Hr(n,n.triggerSlot).some(({el:o,props:a})=>o.contains(r)&&!a.disabled),initialFocus(r,s="auto",o){if(s!=="none"){if(s==="content")return r;if(s==="auto"){const a=kc(r)[0],c=a&&$0(a);return o?.()??(c&&Dn(r,c)?c:a)??r}return typeof s=="function"?s()??r:typeof s=="string"?r.querySelector(s)??r:Kt&&s instanceof HTMLElement?s:r}},contentAttrs:(r,s,o)=>({"aria-labelledby":o?r.titled?`${s}-title`:r.named?void 0:`${s}-trigger`:void 0,"aria-describedby":r.described?`${s}-description`:void 0,"aria-modal":(o==="dialog"||o==="alertdialog")&&r.modal===!0?"true":void 0,"data-presentation":t.presentation&&r.presentation}),triggerAttrs(r,s,o,a,c){const l=c==="menu"||c==="listbox"?c:c&&"dialog";return{...kh(r,s,l??"",o,n.firstTrigger()),"aria-haspopup":l,type:"button",...Bh(a)}}}}var ov=n=>n&&sv(n)||void 0;function ap(n){return{contentAttrs:(e,t)=>({"aria-labelledby":e.titled!==!1?`${t}-title`:void 0,"aria-label":e.titled===!1?ov(n.triggerElement()):void 0,"aria-modal":e.modal===!0?"true":void 0})}}var kf=new Map;function Bf(n,e){const t=`${n}-${e}`;let i=kf.get(t);return i||(i=[`[data-slot="${t}"]`,`[data-slot="${n}-backdrop"]`],kf.set(t,i)),i}var nu={prepare(n,e){const t=Bf(n,e);Hl(()=>Cf(t))},prepareClient(n,e){Cf(Bf(n,e))},bind(n){zh(n.ownerDocument,[`[data-slot="${n.getAttribute("data-slot")}"]`])}};function cp(n,e){return{opening(t,i,r){const s={trigger:n.get().trigger,payload:n.get().payload};return t!==void 0&&n.set({trigger:t}),e(i,r),()=>n.set(s)},handOver(t,i,r){n.set({trigger:t}),e(i,r)},reopening(t,i){return"payload"in t&&e(t.payload,i)}}}var lp,zf=()=>lp??=_h(()=>import("./eva-sheet-presentation-DcYmpRW9.js"),__vite__mapDeps([0,1])),up=n=>Kt&&typeof matchMedia=="function"&&matchMedia(n).matches;function av(){return up("(max-width: 640px) and (pointer: coarse)")}function cv(n,e,t,i,r){const s=()=>{const c=t();return c==="sheet"||c==="auto"&&av()?"sheet":i},o=()=>n.set({presentation:s()}),a=t();return a==="sheet"&&o(),Kt&&!lp&&(a==="sheet"||a==="auto"&&up("(pointer: coarse)"))&&(window.requestIdleCallback??setTimeout)(()=>zf().then(c=>c.prepareVariables())),{open:o,resolve:s,bind(c,l){const f=e();if(t()==="auto"&&f.opener()==="initial"&&n.get().open&&queueMicrotask(o),n.get().presentation!=="sheet")return f.bind(c,l);let h,d=!1;const p=()=>c.hidden||(c.hidden=!0),g=new MutationObserver(p),_=u=>{g.disconnect(),d||(h=u())};zf().then(({presentSheet:u})=>_(()=>u(c,f,{...r?.sheet,...l})),()=>_(()=>f.bind(c,l))),p(),g.observe(c,{attributeFilter:["hidden"]});const m=Kl(c);return()=>{d=!0,g.disconnect(),m(),h?.()}}}}function lv(n,e){const t=n.preset.behavior==="dialog";return t&&n.store.set({presentation:"dialog"}),cv(n.store,()=>n.popup,()=>n.rules?.presentation?n.rules.presentation():n.options().presentation,t?"dialog":"popover",e)}var uv={payload:cp,behavior:"dialog",role:"dialog",dismissal:Gh,modal:!0,presentation:lv,press:op,triggerName:ap,resetStyles:nu},fv={payload:cp,behavior:"dialog",role:"alertdialog",dismissal:Gh,press:op,triggerName:ap,resetStyles:nu},Ya=new WeakMap;function fp(n,e){const t=Ya.get(n);if(t)return void t.push(e);const i=[e];Ya.set(n,i),Wh(()=>{Ya.delete(n);const r={};for(const s of i)s(r);n.set(r)})}function dp(n,e,{now:t=!1}={}){const i=r=>t?n.set({[e]:r}):fp(n,s=>s[e]=r);return i(!0),()=>i(!1)}function dv(n,e){fp(n,t=>{t[e]===void 0&&n.get()[e]===null&&(t[e]=!1)})}function hv(n,e,t,i,r){n.press?.keydown(e,t,i,r)||n.focus?.keydown(e)||n.popup.triggerKeydown(e)}function pv(n,e,t,i){const{preset:r,control:s,contentProps:o,triggerElement:a,element:c,popup:l,press:f,rules:h,presentation:d}=e,{placement:p}=r;r.resetStyles?.bind(n);const g=!!o(t).inline;return(d??l).bind(n,{inline:g,anchor:()=>s.anchor()??p?.anchor(n,o().anchor,a),position:p&&!g?()=>p.options(o(t),{side:r.side,align:"center"},c("arrow")):void 0,rendered:i,initialFocus:f&&(()=>f.initialFocus(l.element(),o().initialFocus,h?.preferredFocus)),chosenFocus:f&&(()=>(o().initialFocus??"auto")!=="auto"),backdrop:()=>c("backdrop"),...h?.bind?.()})}function hp(n,e,t){return n.get().trigger===null&&n.set({trigger:e}),()=>{n.get().trigger===e&&!n.get().open&&n.set({trigger:t?.(e)??null})}}function mv(n){return n({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value"},state:(e,{key:t,props:i})=>({open:e.open&&(e.trigger===null||e.trigger===t),disabled:!!i.disabled}),attrs:(e,{id:t,key:i,props:r,api:s})=>{const{press:o,focus:a,role:c}=s.internal;return(o??a)?.triggerAttrs(e,t,i,r,c)??{}},on:{pointerenter:(e,{api:t,key:i,props:r})=>!r.disabled&&t.internal.hover?.enter(e,i,r.payload),pointerleave:(e,{api:t})=>t.internal.hover?.leave(e),focusin:(e,{api:t,key:i,props:r})=>!r.disabled&&t.internal.focus?.enter(i,r.payload,e),focusout:(e,{api:t})=>t.internal.focus?.leave(e),keydown:(e,{api:t,el:i,key:r,props:s})=>i&&hv(t.internal,e,i,r,s)},press:({api:e,key:t,props:i},r)=>e.internal.press?.press(t,i,r),bind(e,{api:t,key:i,id:r,store:s}){const o=hp(s,i,t.internal.nextTrigger);return s.get().trigger===i&&!e.hasAttribute("id")&&(e.id=`${r}-trigger`),o}})}function gv(n){return n({present:e=>e.presentation==="sheet"})}function vv(n){return n({attrs:(e,{id:t})=>({id:`${t}-title`}),bind:(e,{store:t})=>dp(t,"titled",{now:!0})})}function _v(n){return n({attrs:(e,{id:t})=>({id:`${t}-description`}),bind:(e,{store:t})=>dp(t,"described",{now:!0})})}function xv(n,e){if(n==null)return"";if(typeof n=="string")return n;if(typeof n=="object"){const t=n.value??n.id;if(t!=null&&typeof t!="object")return String(t)}return String(n)}var pa={},ms=new Set,Mv=new WeakMap;function yv(n,e,t,i){Hl(()=>{let r,s,o;if(pa.add)r=pa.add(n,e,t,i);else if(typeof document<"u"&&(ms.add(s=new WeakRef(n)),o={parts:e,definition:t,options:i},Mv.set(n,o),ms.size%1e3===0))for(const a of ms)a.deref()||ms.delete(a);return()=>{(r??o?.unwatch)?.(),r=void 0,o&&(o.unwatch=void 0),s&&(ms.delete(s),s=void 0)}})}function Sv(n){const e=n.slots(c=>c),t=Object.values(e).some(c=>Object.values(c.props??{}).some(l=>(typeof l=="object"?l.kind:l)==="key")),i=n.name,r=n.label??i,s={};for(const c in e)s[c]=c==="root"?i:`${i}-${c}`;const o=c=>{let l=c;const f=c.id,h=n.state(l),d=n.sync?.(l),p=d?{...h,...d}:h,g=g0(p,n.live??bv);let _,m;const u=e;let v;function y(R){v?.has(R)||(v||(v=new Set,x.slots=Object.create(u)),v.add(R),Object.assign(x.slots,R.slots),Y(),R.extend?.(L))}const x={name:i,label:r,slots:u,slotNames:s,parts:new Map,keyed:new Map,rank:0},{parts:D}=x;function T(R={}){return R.id??(R.value==null?"":String(R.value))}let A;function C(R,W={},se=!1){const ce=T(W),Ue=x.keyed.get(R);let Ge=Ue instanceof Map?Ue.get(ce):Ue?.key===ce?Ue:void 0;if(Ge){if(se)return Ge}else{const Q=`${R}:${ce}`;Ge=x.sleeping?new b0(R,ce,Q,f,g,W,x):{slot:R,key:ce,mapKey:Q,id:f,api:L,store:g,props:W,el:void 0,owner:x,leases:0},Ql(Ge),se&&T0(Ge)}return Ge.props=W,Zh(Ge),Ge}function b(R,W){if(W===void 0){for(const ce of jr(x).values())if(ce.slot===R&&ce.el?.isConnected)return ce.el;return}const se=D.get(`${R}:${W}`)?.el;return se?.isConnected?se:void 0}const S={id:f,label:r,store:g,options:()=>l,onOptions:R=>{(m??=[]).push(R)},onDestroy:R=>{(_??=[]).push(R)},parts:()=>jr(x).values(),element:b,props:(R,W="")=>{const se=A?.[R];return se&&T(se)===W?se:D.get(`${R}:${W}`)?.props}};let L;function G(){if(L=n.api(S),t){const R=L.internal??={};R.keyOf??=W=>xv(W)}x.api=L,km(S,L)}let z=!1;function Y(){const{sleeping:R}=x;if(!(!R||z)){z=!0,Um(J,G),x.sleeping=void 0;for(const W of[...R.binds])W()}}n.asleep?.(l)?x.sleeping={wake:Y,binds:new Set}:G();let K=!1;const k=(R,W)=>zm(g,R,n.sync?.(R),W),J={types:void 0,name:i,id:f,get:g.get,subscribe:g.subscribe,get api(){return Y(),L},part:C,use:y,preview(R){const W=k({...R,id:f},g.get()),se=g.get();for(const ce in W)if(!Fi(se[ce],W[ce]))return{...se,...W}},get derives(){return Hm(g)},view(R,W,se){const ce=A;A=se;try{return g.view(R,W)}finally{A=ce}},setOptions(R){const W=fo(g);l=R.id===f?R:{...R,id:f},x.sleeping&&!n.asleep(l)&&Y();const ce=k(l,W);let Ue;{if(m)for(const Q of m)Ue=Q(l,ce)??Ue;const Ge=fo(g)===W?ce:k(l,fo(g));Ge&&Zl(Ue,()=>g.set(Ge,!0))}},startState:R=>n.state({...R,id:f}),follow(R){let W,se;const ce=(Ue=fo(g),Ge)=>{if(Ge)return k({...Ge,id:f},Ue);if(K)return se;const Q=R();return(W?.options!==Q||W.state!==Ue)&&(W={options:Q,state:Ue},se=k({...Q,id:f},Ue)),se};return g.follow(ce),ce},destroy(){K||(K=!0,Nm(J),_&&Lm(()=>{for(let R=0;R<_.length;R++)_[R]()}))}};return x0(J,g),yv(J,D,n,S.options),J},a=c=>Dm(()=>o(c));return Object.defineProperty(a,"name",{value:i}),Object.assign(a,{options:n.options,slots:e})}var bv=[],Hf=new WeakMap;function pp(n){let e=Hf.get(n);if(!e){const{options:t,slots:i={}}=n;e={options:{debug:"boolean",...t},slots:Object.fromEntries(Object.entries(i).map(([r,s])=>[r,s.props??{}]))},Hf.set(n,e)}return e}var ho=n=>Yh(n),Ev="Loading",wv=1e3,mp=new WeakSet,gp=n=>(mp.add(n),n),Tv=n=>!!n&&typeof n.then=="function"&&!mp.has(n),Av=Symbol("canceled action");function Cv(n,e,t){const i=o=>{t.failed(o)},r=()=>Zl(e,t.done);let s;try{s=n({source:e})}catch(o){return i(o)}if(s!==Av){if(!Tv(s))return r();t.pending(!0),s.then(()=>{t.pending(!1),r()},o=>{t.pending(!1),i(o)})}}function Rv(n,e){const t=()=>{const o=n.options().pendingAnnouncement??Ev;_h(async()=>{const{announce:a}=await import("./eva-announce-DJ4uzOKo.js");return{announce:a}},[]).then(({announce:a})=>r&&a(o),()=>{})};let i,r=!1;const s=n.store.subscribe(()=>{const o=e();o!==r&&(r=o,clearTimeout(i),o&&(i=setTimeout(t,wv)))});n.onDestroy(()=>{r=!1,clearTimeout(i),s()})}var Vf=new WeakMap;function Pv(n,e,t){const i=Math.max(0,e.layoutHeight-e.offsetTop-e.height);return Math.abs(e.height-e.layoutHeight)<=1&&Vf.set(n,e.scale),e.scale>(Vf.get(n)??1)+.01?0:Math.round(i)}function Lv(n,e){const t=n.ownerDocument.defaultView,i=t?.visualViewport;if(!t||!i)return()=>{};let r=null;const s=c=>{const l=Pv(t,c),f=r!==null&&l!==r;r=l,f&&e?.before(),n.style.setProperty("--keyboard-inset",`${l}px`),n.style.setProperty("--visual-viewport-height",`${Math.round(c.height)}px`),l>0?n.setAttribute("data-keyboard",""):n.removeAttribute("data-keyboard"),f&&e?.after()},o=ea.get(t);s(o&&o.layoutHeight-o.offsetTop-o.height<=1?o:iu(t,i));const a=Iv(t,i,s);return()=>{a(),n.style.removeProperty("--keyboard-inset"),n.style.removeProperty("--visual-viewport-height"),n.removeAttribute("data-keyboard")}}function iu(n,e){return{width:e.width,layoutHeight:n.innerHeight,height:e.height,offsetTop:e.offsetTop,scale:e.scale}}var Xc=new WeakMap;function Dv(n,e){const t=new Set,i=o=>{const a=iu(n,e);for(const c of t)c(a,o)};e.addEventListener("resize",i),e.addEventListener("scroll",i);const s={followers:t,stop:()=>{e.removeEventListener("resize",i),e.removeEventListener("scroll",i),Xc.delete(e)}};return Xc.set(e,s),s}function Iv(n,e,t){const{followers:i,stop:r}=Xc.get(e)??Dv(n,e);return i.add(t),()=>{i.delete(t)&&!i.size&&r()}}var ea=new WeakMap;function Uv(n){const e=n?.visualViewport;!n||!e||ea.has(n)||(ea.set(n,iu(n,e)),setTimeout(()=>ea.delete(n)))}var Nv=n=>`${n[0].toUpperCase()}${n.slice(1)}`,Fv=(n,e)=>`on${Nv(n)}${e}`;function Ov(n,e){const{store:t,options:i}=n,r=new Map,s=new Map,o=new Map;return n.onOptions((a,c)=>{if(!c)return;let l;for(const[f,h]of r)f in c&&(Fi(c[f],h.value)&&(l=h.source),r.delete(f));return l}),(a,c,l)=>{if(o.has(a)&&Fi(o.get(a),c))return!1;const f=(s.get(a)??0)+1;s.set(a,f);const h=t.get()[a];if(Fi(h,c))return!1;const{reason:d,event:p}=l,g=m0(l,l.source??e(d,p));g.source;const _=i(),m=_[a]!==void 0,u=o.has(a),v=o.get(a);o.set(a,c);try{Zl(g.source,()=>{const y=Fv(a,"Change"),x=_[y];if(typeof x=="function"){const T=Ic&&!!p?.defaultPrevented;x(c,g)}const D=s.get(a)!==f;!g.canceled&&!m&&!D&&t.set({[a]:c})})}finally{u?o.set(a,v):o.delete(a)}return g.canceled?(pa.cancel?.(n.id,a,g.source),!1):(pa.change?.(n.id,a,c,g,h),m&&r.set(a,{value:c,source:g.source}),!0)}}function Gf(n,e,t,i){i.source??Vh(i.reason),i.reason}var ba=(n,e)=>Vh(n,e&&(()=>Ih(e)));function kv(){return $l(),ba}function Bv(n,e=kv()){return Ov(n,e)}function Wf(n,e){return gp(Promise.resolve({reason:n,source:ba(n,e)}))}function zv(n){const{popup:e,store:t,rules:i={}}=n,r="imperative",s="trigger-press";let o,a,c;e.observe(u=>{const v=u?void 0:a??{reason:r,source:"programmatic"};if(a=void 0,!!v)return o?.resolve(v),o=void 0,v}),n.onDestroy(()=>{o?.resolve({reason:"unmount",source:"programmatic"}),o=void 0});function l(u){if(!o){let v;o={promise:gp(new Promise(x=>v=x)),resolve:v}}if(u&&!u.aborted){const v=()=>e.requestClose("imperative");u.addEventListener("abort",v,{once:!0}),o.promise.then(()=>u.removeEventListener("abort",v))}return o.promise}let f;const h=(u,v)=>{const y=f;f=u;try{return n.change(u,v)}finally{f=y}};function d(u={},v){return p(u,v).result}function p(u,v){const{event:y,signal:x}=u;if(x?.aborted)return{opened:!1,result:Wf(r)};const D=u.reason??(y?s:r),T=v??D,A={...u,reason:T,payloadReason:D};let C=!1;const b=(S=u.by??"imperative")=>{c=u.anchor;const L=n.payload?.opening(u.trigger,u.payload,{reason:D,event:y});return e.opening(S,y),C=h(!0,{reason:T,event:y}),C||L?.(),C};return t.get().open?(e.opener()==="hover"&&u.by!=="hover"&&e.opening(u.by??"imperative",y),u.trigger===void 0&&n.payload?.reopening(u,{reason:D})&&u.anchor&&(c=u.anchor),i.reopen?.(A,b),{opened:C,result:l(x)}):(i.open?i.open(A,b):b(),{opened:C,result:C?l(x):Wf(T,y)})}function g(u={}){if(!t.get().open)return!1;const{event:v,returnValue:y}=u,x=u.reason??r;if(n.dismissal&&!n.dismissal.allows(x,v))return!1;let D=!1;const T=()=>{a={reason:x,source:ba(x,v),returnValue:y},e.returnFocus(u.focus??n.returnFocus??!0);const A=h(!1,{reason:x,event:v,...y!==void 0&&{returnValue:y}});return A||(e.returnFocus(!0),a=void 0),D=A,A};return i.close?i.close({...u,reason:x},T):T(),D}function _({trigger:u,payload:v,anchor:y,reason:x,event:D}){c=y,n.payload?.handOver(u,v,{reason:x,event:D})}const m=(u,v)=>p({reason:r,event:v},u).opened;return{api:{isOpen:()=>t.get().open,setOpen:(u,{reason:v,event:y}={})=>u!==(f??t.get().open)&&(u?m(v,y):g({reason:v,event:y})),open:(u={})=>d({...u,reason:u.reason??r}),close:({reason:u,event:v,returnValue:y}={})=>g({reason:u,event:v,returnValue:y}),toggle:({reason:u,event:v}={})=>t.get().open?g({reason:u,event:v}):m(u,v)},show:d,attempt:p,hide:g,takeOver:_,result:l,anchor:()=>c}}function Hv(n,e){const t=n,{store:i,element:r,options:s}=t,{preset:o}=e,a=e.slot??"content",c=e.trigger??"trigger",l=Bv(t),f=R=>R!==void 0&&t.props(a,R)||Hr(t,a)[0]?.props||t.props(a)||{},h=()=>{if(v?.trigger)return v.trigger();const R=i.get().trigger;return R!==null&&r(c,R)||r(c)};let d=null,p;const g=()=>{const R=i.get().trigger;if(v?.trigger||R===null||R===d)return h();const W=p??Hr(t,c).length<=1;return r(c,R)??(W?r(c):void 0)};let _=i.get().open;i.subscribe(()=>{const{open:R,trigger:W}=i.get();R!==_&&(_=R,R&&(d=W!==null&&!r(c,W)?W:null,p=Hr(t,c).length<=1))});function m(R){for(const W of t.parts())if(W.slot===c&&W.key!==R&&W.el?.isConnected)return W.key}const u={label:t.label,role:e.role??o.role,store:i,options:s,onOptions:t.onOptions,onDestroy:t.onDestroy,element:r,parts:t.parts,preset:o,get popup(){return z},get control(){return Y},triggerElement:h,triggerSlot:c,nextTrigger:m,firstTrigger(){for(const R of t.parts())if(R.slot===c)return m()??R.key},triggerDisabled:R=>!!t.props(c,R)?.disabled,contentProps:f},v=u.rules=e.rules?.(u),y=o.dismissal?.(s,v),x=o.presentation?.(u,y),D=o.press?.(u),T=o.group?.(u),A=o.hover?.(u,T),C=o.focus?.(u),b=o.triggerName?.(u);o.resetStyles?.prepare(t.label,a),o.placement?.prepare();function S(R,W){if(o.modal!==void 0)return{modal:R.modal??(W.presentation==="sheet"?!0:o.modal)}}function L(){const R=S(s(),i.get());R&&i.set(R)}function G(R,W){v?.dismiss?v.dismiss(R,W):Y.hide({reason:R,...W})}const z=f0({...e.behavior,preset:o.behavior,position:o.placement?.position,owner:{component:t.label,id:t.id},store:i,trigger:h,returnTrigger:g,contains:(R,W)=>v?.contains?v.contains(R,W):!!h()?.contains(R)||!!D?.contains(R,W),close:G,modal:()=>v?.modal?.()??zc(i.get().modal),parent:()=>v?.parent?.(),persistent:()=>v?.persistent?.()??[],finalFocus:()=>f().finalFocus,takesEscape:v?.takesEscape,onEscape:R=>v?.onEscape?v.onEscape(R):G("escape-key",{event:R,focus:!0}),onShow:R=>v?.onShow?.(R),onOpenChange(R,W){if(v?.onOpenChange?.(R,W),T?.change(R),R){x?.open(),L();return}A?.clear(),C?.clear()},onOpenChangeComplete(R,W){v?.onOpenChangeComplete?.(R,W),s().onOpenChangeComplete?.(R)}}),Y=zv({dismissal:y,popup:z,store:i,payload:o.payload?.(i,(R,W)=>l("payload",R,W)),change:(R,W)=>l("open",R,{...W,...v?.details?.()}),onDestroy:t.onDestroy,get returnFocus(){return v?.returnFocus},rules:{open(R,W){A?.clear(),T?.opening(R.event),v?.open?v.open(R,W):W()},reopen(R){if(A?.clear(),v?.reopen)return v.reopen(R);const{trigger:W,payload:se,payloadReason:ce,event:Ue}=R;W!==void 0&&W!==i.get().trigger&&Y.takeOver({trigger:W,payload:se,reason:ce,event:Ue})},close:(R,W)=>v?.close?v.close(R,W):W()}});L(),Mh(t,["modal"],(R,W,se)=>S(se,{...W,...R}));let K=i.get().modal;i.subscribe(()=>{const{modal:R}=i.get();R!==K&&(K=R,z.updateModal())});const k={dismissal:y,presentation:x,press:D,group:T,hover:A,focus:C,triggerName:b,rules:v};return{...{...Y.api,getPayload:()=>i.get().payload,focus:()=>h()?.focus()},internal:Object.assign(u,k)}}function Vv(n,e,t=()=>!1,i=()=>!1){if(!n)return 0;const r=typeof n=="function"?n():n;if(!r||!r.isConnected)return null;if(t(r))return 1/0;const s=e(r);return s?s.order??0:i(r)?null:0}function Gv(n,e){return n===null?!1:e===void 0||n>=e}function Wv(n){if(!n||!n.tagName)return!1;const e=n;if(e.isContentEditable||e.tagName==="TEXTAREA"||e.tagName==="SELECT")return!0;if(e.tagName!=="INPUT")return!1;const t=e.type;return!/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(t)}var gs=n=>(typeof n.keys=="function"?n.keys():n.keys)||void 0;function Xv(n){const e=Ps().filter(t=>(t.el?.ownerDocument??document)===document).at(-1);return!!e?.onEscape&&e.takesEscape?.()!==!1&&(e.order??0)>n}function Yv(){const n=[],e=new Set;let t=0,i;function r(){return Ps().filter(c=>c.blocking).at(-1)?.order}function s(c,l){const{scope:f,when:h,layer:d}=c.options;if(f!==void 0&&!e.has(f)||h&&!h())return null;const p=Vv(d,Es,Eh,Vg);return Gv(p,l)?p:null}function o(c){if(c.defaultPrevented||Gl(c))return;let l,f;const h=sr();for(const d of n){const p=gs(d),g=p&&Jm(c,p,h);if(!g)continue;l??={typing:Wv(c.composedPath()[0]),blocking:r()};const _=d.options.allowInInput??"modifier";if(l.typing&&!(_==="modifier"?Qm(g):_))continue;const m=s(d,l.blocking);m!==null&&(!f||m>f.order||m===f.order&&d.id>f.entry.id)&&(f={entry:d,order:m})}!f||c.repeat&&!f.entry.options.repeat||c.key==="Escape"&&Xv(f.order)||(c.preventDefault(),f.entry.handler(c))}function a(){i||!Kt||(i=zt(document,"keydown",o))}return{register(c,l,f={}){const h={keys:c,handler:l,options:f,id:t++};return n.push(h),a(),()=>{const d=n.indexOf(h);d!==-1&&n.splice(d,1),n.length||(i?.(),i=void 0)}},list(){const c=Kt?r():void 0,l=sr();return n.filter(f=>!!gs(f)&&s(f,c)!==null).map(f=>({keys:gs(f),hint:Sh(gs(f),l),ariaKeyshortcuts:yh(gs(f),l),description:f.options.description,scope:f.options.scope}))},setScope(c,l){l?e.add(c):e.delete(c)},isScopeActive:c=>e.has(c),destroy(){n.length=0,e.clear(),i?.(),i=void 0}}}var qv=globalThis[Symbol.for("ui-sdk.shortcuts@1")]??=Yv();function Xf(n,e){return n?Sh(n,e):""}function vp(n){queueMicrotask(()=>n.get().apple!==sr()&&n.set({apple:sr()}))}function jv(n,e,t,i,r){let s,o;const a=()=>{const l=n()||void 0;l!==s&&(o?.(),s=l,l?(r&&vp(r),o=qv.register(l,e,t)):o=void 0)};a();const c=i(a);return()=>{c(),o?.()}}function _p(n,e,t,{beside:i=!1}={}){const r="parts"in n?n:{parts:()=>U0(n)};return Hr(r,e).find(o=>o.el.contains(t)||i&&!!t.parentElement?.contains(o.el))?.props?.shortcut}function $v(n,e){return n({props:{shortcut:"string"},state:(t,i)=>({text:Xf(i.props.shortcut??e(t),t.apple)}),attrs:()=>({"aria-hidden":"true",translate:"no"}),asleep(t,i){const{store:r,props:s}=i;if(vp(r),t.childNodes.length)return;const o=()=>{const c=r.get();t.textContent=Xf(s.shortcut??e(c,t,i),c.apple)};o();const a=r.subscribe(o);return()=>{a(),t.textContent=""}}})}var qa=new WeakMap,Yc=new WeakSet;function Kv(n,e){for(let t=e.target;t;t=t.parentElement)if(Yc.has(t))return t===n;return!1}var Zv=["imperative","action","parent-close"];function Jv(n,e){const t=Hh(n);if(e.pending&&!Zv.includes(n)||t&&(!e.dismissible||n==="outside-press"&&!e.outsidePress))return t&&!(n==="outside-press"&&e.beside)?"attempt":"silent"}function Qv(n){return!n||!Kt?[]:typeof n=="function"?n():n.flatMap(e=>typeof e=="string"?Array.from(document.querySelectorAll(e)):[e])}function e_(n,e,t={}){const{store:i,element:r}=n,s=n.options;Rv(n,()=>i.get().pending!==null);const o=()=>i.get().modal;let a=0;const c=()=>!e&&(s().closeOnOutsidePress??o()!==!1);let l;const f=new Set;function h(){const u=f.size?Math.max(...[...f].map(v=>v.stack()+1)):0;u!==i.get().stack&&(i.set({stack:u}),l?.add(d))}const d={close:u=>g.hide({reason:u}),stack:()=>i.get().stack,add(u){f.add(u),h()},remove(u){f.delete(u),h()}},p=Hv(n,{preset:t.preset??fv,role:e?"alertdialog":"dialog",rules:u=>({persistent:()=>Qv(s().persistentElements),takesEscape:()=>o()!==!1||!!u.popup.element()?.contains(It()),onEscape(v){u.control.hide({reason:"escape-key",event:v})},onShow(v){qa.set(v,d),l=void 0;for(let x=v.parent;x&&!l;x=x.parent)l=qa.get(x);l?.add(d),i.set({nested:!!l});const y=t.onShow?.(v);return()=>{y?.(),qa.delete(v)}},onOpenChange(v){if(t.onOpenChange?.(v),v){if(Kt){const y=u.triggerElement()?.ownerDocument??document;o()===!0&&_g(y),Uv(y.defaultView)}return}a++,i.set({pending:null});for(const y of[...f])y.close("parent-close");l?.remove(d),l=void 0},open(v,y){i.set({errors:{}}),y()},refusal:v=>Jv(v,{dismissible:s().dismissible!==!1,outsidePress:c(),pending:i.get().pending!==null,beside:o()!==!0&&!e}),refused:v=>t.onRefuse?.(v),dismiss(v,y){t.intercept?.(v,y.event)||u.control.hide({reason:v,...y})},preferredFocus(){const y=u.popup.element()?.querySelector("[autofocus], [data-autofocus]");if(y&&Bs(y))return y;if(e)return Hr(n,"close").find(({el:x})=>Bs(x))?.el},bind:t.bind})}),{control:g}=p.internal;function _(u,v,y){if(!i.get().open||i.get().pending!==null)return;const x=v.action;if(!x)return g.hide({reason:"close-press",event:y,returnValue:v.value});const{[u]:D,...T}=i.get().errors;i.set({errors:T});const A=ba("action",y);let C=!1;const b=a;Cv(S=>x(y,S),A,{pending(S){b===a&&(C=!0,i.set({pending:S?u:null}),Gf(n,"pending",S,{reason:"action",source:A}))},done(){b===a&&g.hide({reason:"action",event:C?void 0:y,returnValue:v.value})},failed:S=>{b===a&&(i.set({errors:{...i.get().errors,[u]:S}}),Gf(n,"error",S,{reason:"action",source:A}))}})}function m(u,v){const y=n.props("trigger",u)??{};if(!y.disabled){if(i.get().open)return g.hide({reason:"shortcut",event:v});g.show({event:v,by:"keyboard",reason:"shortcut",trigger:u,payload:y.payload})}}return{...p,internal:Object.assign(p.internal,{options:s,show:g.show,hide:g.hide,takeOver:g.takeOver,alert:e,initialFocus:()=>{const{press:u,popup:v,contentProps:y,rules:x}=p.internal;return u.initialFocus(v.element(),y().initialFocus,x?.preferredFocus)},chosenFocus:()=>(p.internal.contentProps().initialFocus??"auto")!=="auto",closePress:_,shortcutPress:m,shortcutOf:u=>_p(n,"trigger",u,{beside:!0}),backdropElement:()=>r("backdrop")})}}var t_=e_;function n_(n,{name:e,alert:t=!1}){const i=mv(n);return{trigger:n({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value",shortcut:"string"},state:i.state,attrs:(r,s)=>({...kh(r,s.id,"dialog",s.key,r.trigger===null?I0(s,"trigger")??s.api.internal.firstTrigger():void 0),"aria-haspopup":"dialog",type:"button",...Bh(s.props),...r.modal===!0&&{"aria-expanded":void 0},"aria-keyshortcuts":s.props.shortcut?yh(s.props.shortcut,r.apple):void 0}),on:{keydown:i.on.keydown},press:i.press,asleep(r,s){const{key:o,id:a,store:c}=s;nu.prepareClient(e,"content"),$l();const l=hp(c,o,h=>N0(s,"trigger",h));c.get().trigger===o&&!r.hasAttribute("id")&&(r.id=`${a}-trigger`);const f=jv(()=>s.props.shortcut,h=>eu(s).internal.shortcutPress(o,h),{layer:r},h=>O0(s,h),c);return()=>{f(),l()}}}),backdrop:n({state:r=>({open:r.open,nested:r.nested,nestedOpen:r.stack>0}),present:(r,s)=>r.mounted||!!(F0(s,"content")??s.api.internal.contentProps()).keepMounted,role:"presentation",attrs:r=>({hidden:r.mounted?void 0:"",...zl(r.open),"data-nested":r.nested?"":void 0,"data-nested-open":r.stack>0?"":void 0}),bind(r,{api:s}){return s.internal.preset.resetStyles?.bind(r),s.internal.popup.backdrop(r)}}),content:n({props:{container:"value",initialFocus:"string",finalFocus:"string",keepMounted:"boolean",inline:"boolean"},connect:Kl,role:t?"alertdialog":"dialog",state:r=>({open:r.open,modal:r.modal,nested:r.nested,nestedOpen:r.stack>0,stack:r.stack,payload:r.payload,pending:r.pending!==null,presentation:r.presentation}),present:(r,{props:s})=>r.mounted||!!s.keepMounted,attrs:(r,{id:s,api:o})=>({...a0(r,s),...o.internal.triggerName?.contentAttrs(r,s),"aria-describedby":r.described?`${s}-description`:void 0,"data-nested":r.nested?"":void 0,"data-nested-open":r.stack>0?"":void 0,"data-presentation":o.internal.presentation&&r.presentation}),on:{keydown(r,{api:s,el:o}){Kv(o,r)&&s.internal.popup.keydown(r)}},bind(r,{api:s,store:o,id:a,key:c}){const l=()=>r.style.setProperty("--dialog-stack",String(o.get().stack));l();const f=o.subscribe(l);Yc.add(r);const h=pv(r,s.internal,c);dv(o,"titled");const d=o.get().presentation==="sheet"?void 0:Lv(r);return()=>{f(),d?.(),h(),Yc.delete(r),r.style.removeProperty("--dialog-stack")}}}),title:vv(n),description:_v(n),close:n({props:{id:"id",value:"string",action:"action"},state:(r,{key:s})=>({pending:r.pending===s,error:r.errors[s]}),attrs:(r,{key:s})=>{const o=r.pending!==null&&r.pending!==s;return{type:"button","data-pending":r.pending===s?"":void 0,"aria-busy":r.pending===s?"true":void 0,"aria-disabled":r.pending!==null?"true":void 0,"data-disabled":o?"":void 0}},press:({api:r,key:s,props:o},a)=>r.internal.closePress(s,o,a)}),shortcut:$v(n,(r,s,o)=>s&&o&&_p(o,"trigger",s,{beside:!0}))}}function i_(n,e,t,i){return Sv({name:n,options:{container:"value",open:"boolean",defaultOpen:"boolean",onOpenChangeComplete:"callback",dismissible:"boolean",onDismissAttempt:"callback",persistentElements:"list",pendingAnnouncement:"string",...t},state:r=>({open:r.defaultOpen??!1,mounted:r.open??r.defaultOpen??!1,titled:null,described:!1,trigger:null,payload:void 0,modal:!0,nested:!1,stack:0,pending:null,errors:{},apple:Ym(),presentation:"dialog"}),asleep:r=>r.open===void 0&&!r.defaultOpen&&!r.controller&&!r.presentation,sync:r=>({...r.open!==void 0&&{open:r.open},modal:r.modal??!0}),api:r=>t_(r,e,i?.rules(r.store,r.options)),slots:r=>({...n_(r,{name:n,alert:e}),...i?.slots(r)}),agent:{actions:["setOpen"]}})}var r_={rules(){let n;return{preset:uv,bind:()=>({onSheet:e=>n=e}),onRefuse:()=>n?.nudge()}},slots:n=>({viewport:gv(n)})},s_=i_("dialog",!1,{onOpenChange:"callback",onPayloadChange:"callback",modal:d0,closeOnOutsidePress:"boolean",presentation:"string",controller:"value"},r_),o_=s_,qc=new WeakMap;function xp(n){let e=qc.get(n);return e||qc.set(n,e={value:void 0,listeners:new Set}),e}var a_=()=>()=>{};function c_(n,e){const t=ae.useCallback(r=>{if(!n)return()=>{};const{listeners:s}=xp(n);return s.add(r),()=>{s.delete(r)}},[n]),i=()=>n?qc.get(n)?.value:void 0;return ae.useSyncExternalStore(n?t:a_,i,()=>{})??e}function l_(n,e){ae.useLayoutEffect(()=>{if(!n)return;const t=xp(n);return t.value=e,t.listeners.forEach(i=>i()),()=>{t.value===e&&(t.value=void 0,t.listeners.forEach(i=>i()))}},[n,e])}function Mp(n){const e=n;return!!(e?.isDefaultPrevented?.()??e?.defaultPrevented)}function u_(...n){const e={};for(const t of n)for(const i in t){const r=t[i];if(r===void 0)continue;const s=e[i];s===void 0?e[i]=r:i==="className"&&s?e.className=`${s} ${r}`:i==="style"&&s?e.style=yp(s,r):i==="ref"&&s?e.ref=ru(s,r):/^on[A-Z]/.test(i)&&typeof s=="function"&&typeof r=="function"?e[i]=(...o)=>{const a=r(...o);return Mp(o[0])||s(...o),a}:e[i]=r}return e}function yp(n,e){if(typeof n!="function"&&typeof e!="function")return{...n,...e};const t=(i,r)=>typeof i=="function"?i(r):i;return i=>({...t(n,i),...t(e,i)})}var Yf=new WeakMap;function ja(n,e){if(typeof n=="function")return n(e);n&&(n.current=e)}function ru(n,e){if(!n||!e)return n??e;let t=Yf.get(n);t||Yf.set(n,t=new WeakMap);let i=t.get(e);return i||(i=r=>{const s=[ja(n,r),ja(e,r)];return()=>s.forEach((o,a)=>typeof o=="function"?o():ja(a?e:n,null))},t.set(e,i)),i}function Sp(n){let e=n,t=e;for(;t?.$$typeof===Symbol.for("react.lazy");)e=t._init(t._payload),t=e;return e}function su(n,e,t,i={}){if(typeof e.className=="function"&&(e={...e,className:e.className(i)}),typeof e.style=="function"&&(e={...e,style:e.style(i)}),typeof e.children=="function"&&(e={...e,children:e.children(i)}),typeof t=="function")return t(e,i);const r=Sp(t);return r?ae.cloneElement(r,u_(e,r.props)):ae.createElement(n,e)}var bp=(n,e="")=>Object.fromEntries(n.split(" ").map(t=>[t.toLowerCase(),e+t])),qf={class:"className",for:"htmlFor",checked:"defaultChecked",...bp("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")},f_=new Set(["hidden","disabled","readonly","required","inert","checked","multiple"]),po=new Map;function d_(n){let e=po.get(n);if(e)return e;e={};for(const t of n.split(";")){const i=t.indexOf(":");if(i===-1)continue;const r=t.slice(0,i).trim();e[r.startsWith("--")?r:r.replace(/-(\w)/g,(s,o)=>o.toUpperCase())]=t.slice(i+1).trim()}return po.size>=500&&po.clear(),po.set(n,e),e}var Ep=Object.assign(bp("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove","on"),{dblclick:"onDoubleClick",focusin:"onFocus",focusout:"onBlur",input:"onChange",submit:"onSubmit"}),wp={by:"framework",attaches:Object.keys(Ep)},$a=new WeakMap;function Tp(n,e){const t=`ui-sdk-${ae.useId()}`,i=(p={})=>Im(()=>n({...e,...p,controller:void 0,id:t})),[r,s]=ae.useState(()=>{const p=i();return(!p.derives||!p.preview({...e,id:t}))&&$a.set(p,e),p});ae.useLayoutEffect(()=>Uc(r),[r]);const o=m_(e),a=$a.get(r)===e&&!o;let c,l;if(!a){const p={...e,id:t};c=p;const g=r.get(),_=ou(o,()=>r.preview(p));_&&(l={options:p,outers:o,base:g,state:_,handed:!1,pending:new Set})}ae.useLayoutEffect(()=>{$a.delete(r),!(a&&e.controller===void 0)&&h_(r,c??{...e,id:t},l,o)});const f=ae.useRef({mounted:0,destroyed:!1});ae.useEffect(()=>{const p=f.current;return p.mounted++,ws.delete(r),jf?.unregister(p),p.destroyed&&(p.destroyed=!1,s(i(M_(n,r,e)))),()=>{p.mounted--,queueMicrotask(()=>{if(p.mounted||p.destroyed)return;Vl(r);const g=()=>{p.destroyed=!0,r.destroy()};cu.has(r)?lu(r)?x_(r,g):g():jf?.register(p,r,p)})}},[r]),ae.useEffect(()=>Jl());const h=ae.useMemo(()=>({primitive:n,instance:r,get state(){return au(this)},get api(){return r.api}}),[r]);if(!l)return h;const d=g_(h,{});return zs.set(d,l),d}var zs=new WeakMap,ta;function h_(n,e,t,i){t&&(t.handed=!0);const r=ta;ta=t;try{ou(i,()=>n.setOptions(e))}finally{ta=r}}var p_=new WeakMap;function m_(n){let e;for(const t in n){const i=p_.get(n[t]);i&&(e??=[]).push(i)}return e}function ou(n,e){if(!n)return e();let t=e;for(const i of n){const r=t;t=()=>Hs(i,r)}return t()}function g_(n,e){const t=Object.defineProperties({},{...Object.getOwnPropertyDescriptors(n),...Object.getOwnPropertyDescriptors(e),state:{get:()=>au(t),enumerable:!0}}),i=zs.get(n);return i&&zs.set(t,i),t}function v_(n,e,t){const i=n.instance.part(e,t);return Hs(n,r=>Gc(i,i.props,r))}function __(n,e,t,i={}){const r=n.instance.part(e,t);return Hs(n,s=>b_(r,r.props,i,s))}function au(n){const{instance:e}=n,t=e.get(),i=zs.get(n);return!i||i.handed?t:(i.base!==t&&(i.base=t,i.state=ou(i.outers,()=>e.preview(i.options))),i.state??t)}function Hs(n,e,t){const i=au(n);return i===n.instance.get()&&!t?e(i):n.instance.view(i,()=>e(i),t)}var cu=new WeakMap,lu=n=>!!cu.get(n)?.isConnected,jf=typeof FinalizationRegistry>"u"?void 0:new FinalizationRegistry(n=>n.destroy()),ws=new Map,Ka;function x_(n,e){ws.set(n,e),Ka??=setInterval(()=>{for(const[t,i]of ws)lu(t)||(ws.delete(t),i());ws.size||(clearInterval(Ka),Ka=void 0)},1e3)}function M_(n,e,t){const i=pp(n).options,r=e.get(),s={};for(const o in r){const a=`default${o[0].toUpperCase()}${o.slice(1)}`;a in i&&t[o]===void 0&&(s[a]=r[o])}return s}var $f=new WeakMap,Ap=new WeakMap,Ns=new WeakMap;function y_(n){let e=$f.get(n);if(e)return e;const t=Jh(n,wp);let i=!1;return e=r=>{if(i=!r,r){const s=Ap.get(n);return s!==void 0&&s!==n.props&&(Ns.has(n)||Ns.set(n,n.props),Kh(n,s)),t(r)}queueMicrotask(()=>{i&&t(null)})},$f.set(n,e),e}var Kf=new WeakMap;function S_(n){const e=$h(n),t=Kf.get(n);if(t&&t.source===e)return t.handlers;let i=null;for(const r in e){const s=Ep[r];if(!s)continue;const o=e[r];(i??={})[s]=a=>{o(a.nativeEvent),a.nativeEvent.defaultPrevented&&!a.isDefaultPrevented()&&a.preventDefault()}}return Kf.set(n,{source:e,handlers:i}),i}function Cp(n,e,t,i,r=!1){const s={},o=S_(n);if(o)for(const l in o)s[l]=o[l];for(const l in t){if(r&&l==="render")continue;const f=t[l];if(f===void 0)continue;const h=s[l];h!==void 0&&typeof h=="function"&&typeof f=="function"?s[l]=(...d)=>{f(...d),Mp(d[0])||h(...d)}:s[l]=f}const a=C0(e,l=>t[qf[l]??l]!=null);for(const l in a){const f=a[l];if(f===void 0)continue;const h=qf[l]??l,d=f_.has(l)?!0:l==="style"?d_(f):f,p=s[h];p===void 0?s[h]=d:h==="className"&&p?s.className=`${p} ${d}`:h==="style"&&p?s.style=yp(p,d):s[h]=d}i!==void 0&&(s.id=i);const c=y_(n);return s.ref=s.ref?ru(s.ref,c):c,s}function b_(n,e,t,i){return tp(n,t.id),Cp(n,Vc(n,e,i),t,t.id)}function na(n,e,t){let i=0;for(const s in n)if(i++,(n[s]!==e[s]||!(s in e))&&!t?.includes(s))return!1;let r=0;for(const s in e)r++;return i===r}var Za=new WeakMap;function E_(n,e){for(const t in n)if(!(typeof n[t]=="function"&&typeof e[t]=="function")&&!Fi(n[t],e[t]))return!0;for(const t in e)if(!(t in n)&&!Fi(void 0,e[t]))return!0;return!1}var Zf={},w_={};function T_(n,e,t,i,r,s,o){const{instance:a}=n,[,c]=ae.useReducer(m=>m+1,0),l=a.part(e,t,!0),f=Hs(n,m=>{const u=Gc(l,t,m);let v=o;if(u){if(s!==void 0){const y=Sp(s);ae.isValidElement(y)&&y.props.id!==void 0&&(v=y.props.id)}tp(l,v)}return{handle:n,around:i,props:t,userId:v,state:m,snapshot:u&&r?If(l,t,m):Zf,read:void 0,attrs:u?Vc(l,t,m):w_,present:u,version:ho(a)}},i),h=f.present&&r?new Proxy(f.snapshot,{get(m,u){return typeof u=="string"&&(f.read??=new Set).add(u),m[u]}}):Zf,d=ae.useRef(f),p=zs.get(n);p&&!p.handed&&p.pending.add(d);const g=ae.useCallback((m,u=!1)=>{const v=d.current;Hs(v.handle,x=>{if(v.read?.size){const T=If(l,v.props,x);for(const A of v.read)if(!Xh(T[A],v.snapshot[A]))return v.snapshot=T,!0}const D=Gc(l,v.props,x);return D!==v.present?!0:ho(a)===v.version&&!u?!1:(v.version=ho(a),D&&!na(Vc(l,v.props,x),v.attrs,m?void 0:R0(l)))},v.around)&&c()},[a,l]);ae.useLayoutEffect(()=>{const m=Ns.has(l)?Ns.get(l):l.props;Ns.delete(l);const u=m!==t&&E_(m,t);Kh(l,t),p?.pending.delete(d),l.el&&!lu(a)&&cu.set(a,l.el),d.current=f,(f.state!==a.get()||f.version!==ho(a)||f.around!==void 0||p!==void 0)&&g(!0),u&&Za.get(a)?.forEach(v=>v())});const _=P0(l,t);return ae.useLayoutEffect(()=>{const m=()=>g(!0,!0);let u=Za.get(a);u||Za.set(a,u=new Set),u.add(m);const v=D0(l,()=>{ta?.pending.has(d)||g(!1)},d.current.props);return()=>{u.delete(m),v()}},[l,_,g]),{part:l,rendered:f,state:h}}var Ja=n=>typeof n=="object"?n.kind:n,Jf=(n,e)=>{if(typeof n!="object")return;const[t,i=e]=n.from.split(".");return{slot:t,prop:i}},mo=n=>n.replace(/(^|-)(\w)/g,(e,t,i)=>i.toUpperCase());function Qa(n,e){const t={},i={};for(const r in n)(r in e?t:i)[r]=n[r];return[t,i]}var Qf=new WeakMap;function Ea(n){let e=Qf.get(n);return e||Qf.set(n,e={context:ae.createContext(null),provides:new Set,keyed:new Set}),e}function uu({handle:n,children:e}){const{context:t}=Ea(n.primitive),i=ae.useMemo(()=>({handle:n,around:{}}),[n]);return oe.jsx(t.Provider,{value:i,children:e})}function fu(n){return ae.useContext(Ea(n).context)?.handle}function A_(n){const e=fu(n);if(!e)throw new Error(`The ${n.name} parts must be used inside their root.`);return e}var go=new WeakMap,ed=new WeakMap;function C_(n){let e=ed.get(n);return e||(e={handle:n,around:{}},ed.set(n,e)),e}var td=Object.freeze({});function Gr(n,e,t,i={},r="div"){const s=typeof n=="function"?n:n.primitive,{context:o,provides:a,keyed:c}=Ea(s),l=ae.useContext(o),f=typeof n=="function"?l?.handle:n;if(!f)throw new Error(`The ${s.name} ${e} part must be used inside its root.`);const h=i.render,d=l?.handle===f?l:C_(f),p=a.has(e)?{handle:f,around:{...d.around,[e]:c.has(e)?{...t,value:t.id}:t},shown:{...d.shown,[e]:t}}:d,g=typeof h=="function"||typeof i.className=="function"||typeof i.style=="function"||typeof i.children=="function",{part:_,rendered:m,state:u}=T_(f,e,t,p.shown,g,h,i.id);ae.useLayoutEffect(()=>()=>{_.el&&Jh(_,wp)(null)},[_]),ae.useInsertionEffect(()=>{_.props!==t&&Ap.set(_,t)}),ae.useLayoutEffect(()=>{const D=go.get(_);D?.shows.has(m)&&(D.committed=m)});const v=go.get(_);if(v?.committed&&v.tag===r&&m.present&&typeof h!="function"&&typeof i.children!="function"&&na(v.props,i)&&na(v.slotProps,t)&&na(v.attrs,m.attrs)&&[...v.read].every(D=>Xh(m.snapshot[D],v.snapshot[D]))){for(const D of v.read)u[D];return v.shows.add(m),p===l?v.element:oe.jsx(o.Provider,{value:p,children:v.element})}const y=m.present?Cp(_,m.attrs,i,m.userId,!0):void 0,x=y?su(r,y,h,u):null;return y?go.set(_,{shows:new WeakSet([m]),tag:r,props:i,slotProps:t,attrs:m.attrs,snapshot:m.snapshot,read:new Set(m.read),element:x}):go.delete(_),p===l?x:oe.jsx(o.Provider,{value:p,children:x})}function R_(n,e){const t=pp(n),{context:i,provides:r,keyed:s}=Ea(n);for(const[h,d]of Object.entries(t.slots))for(const p in d){const g=Jf(d[p],p);g&&r.add(g.slot),Ja(d[p])==="key"&&s.add(h)}const o=mo(n.name??""),a={},c=t.slots.root??{},l=Object.keys(c).length>0;function f(h){const[d,p]=Qa(h,t.options),g=Tp(n,d);if(e.root){const[_,m]=l?Qa(p,c):[td,p];return Gr(g,"root",_,m,e.root)}return oe.jsx(uu,{handle:g,children:h.children})}f.displayName=o,a.Root=f;for(const[h,d]of Object.entries(e)){if(h==="root")continue;const p=t.slots[h]??{},g=Object.keys(p),_=g.filter(D=>Ja(p[D])==="id"),m=g.find(D=>Ja(p[D])==="key"),u=[];for(const D of g){const T=p[D],A=Jf(T,D);A&&u.push({prop:D,slot:A.slot,fromProp:A.prop,required:!!T.required})}const v=g.length>0,y=m!==void 0||u.length>0,x=v?D=>{const[T,A]=Qa(D,p);D.id!==void 0&&(A.id=D.id);for(const C of _){const b=ae.useId();T[C]??=b}if(y){const C=ae.useContext(i);m&&(T.id??=C?.handle.api?.internal.keyOf(T[m]));for(const b of u){if(T[b.prop]!==void 0)continue;const S=C?.around[b.slot];if(!S&&b.required)throw new Error(`<${x.displayName}> must be used inside <${o}${mo(b.slot)}>.`);T[b.prop]=S?.[b.fromProp]}}return Gr(n,h,T,A,d)}:D=>Gr(n,h,td,D,d);x.displayName=o+mo(h),a[mo(h)]=x}return a}var Rp=ae.createContext(void 0);function nd(n){const e=ae.useContext(Rp);return n??e}function P_(n,e){const t=ae.useContext(e);return n??t}function id(n,e){return oe.jsx(L_,{element:n,container:e})}function L_({element:n,container:e}){const t=Gm(e),[i]=ae.useState(D_);ae.useInsertionEffect(()=>{t&&i.placed(t)},[i,t]);const r=n,s=ae.cloneElement(r,{ref:ru(r.props.ref??null,i.track)}),o=e?oe.jsx(Rp.Provider,{value:e,children:s}):s;return oe.jsxs(oe.Fragment,{children:[oe.jsx(I_,{tree:i,target:t}),t?xh.createPortal(o,t):o]})}function D_(){let n=[],e=!1,t,i=null;const r=()=>queueMicrotask(()=>{if(n=n.filter(a=>a.isConnected),e||t)return;const o=n.map(U_);o.length&&(t=()=>o.forEach(a=>a()))}),s=o=>{o instanceof HTMLElement&&!n.includes(o)&&(n=[...n.filter(a=>a.isConnected),o])};return{track:s,placing(o){i=o.lastChild},placed(o){if(o.lastChild===i)return;const a=i?i.parentNode===o?i.nextSibling:o.lastChild:o.firstChild;for(let c=a;c;c=c.nextSibling)s(c);e||r()},shown(){e=!0,t?.(),t=void 0},hidden(){e=!1,r()}}}function I_({tree:n,target:e}){return ae.useInsertionEffect(()=>{e&&n.placing(e)},[n,e]),ae.useLayoutEffect(()=>(n.shown(),n.hidden),[n]),null}function U_(n){const e=n.ownerDocument;n.contains(e.activeElement)&&e.activeElement.blur();for(const s of[n,...n.querySelectorAll("[popover]")])try{s.hidePopover()}catch{}const{style:t}=n;if(t.display==="none")return()=>{};const i=t.getPropertyValue("display"),r=t.getPropertyPriority("display");return t.setProperty("display","none","important"),()=>t.setProperty("display",i,r)}function N_(n,e){return(t,i)=>{const r=su("div",t,e,i);return v_(n,"viewport")?oe.jsx("div",{...__(n,"viewport",{}),children:r}):r}}function F_({primitive:n,controller:e,fallback:t,children:i}){const r=fu(n),s=c_(e,r);return s?e?oe.jsx(uu,{handle:s,children:i}):i:t()}var rd=ae.createContext(null),O_=n=>n.text;function k_(n,e,t){const i=R_(n,{title:"h2",description:"p",close:"button",trigger:"button"}),r=ae.createContext(void 0);function s({children:h,container:d,...p}){const g=Tp(n,p);return l_(p.controller,g),oe.jsx(uu,{handle:g,children:oe.jsx(r.Provider,{value:d,children:h})})}function o({controller:h,...d}){const{disabled:p,focusableWhenDisabled:g,payload:_,shortcut:m,render:u,...v}=d,y=()=>su("button",{type:"button",disabled:p&&!g,"aria-disabled":p&&g||void 0,...v},u,{open:!1,disabled:!!p});return oe.jsx(rd.Provider,{value:{shortcut:m},children:oe.jsx(F_,{primitive:n,controller:h,fallback:y,children:oe.jsx(i.Trigger,{...d})})})}function a(h){const d=nd(ae.useContext(r)),p=Gr(n,"backdrop",{},h);return p&&id(p,d)}function c({initialFocus:h,finalFocus:d,keepMounted:p,inline:g,container:_,render:m,...u}){const v=A_(n),y=nd(P_(_,r)),x={...u,render:t?t(v,m):m},D=Gr(v,"content",{initialFocus:h,finalFocus:d,keepMounted:p,inline:g},x);return D&&(g?D:id(D,y))}function l(h){const d=ae.useContext(rd);if(fu(n))return oe.jsx(f,{inherited:d?.shortcut,...h});if(d)return null;throw new Error(`${e} parts must be used inside <${e}>.`)}function f({inherited:h,shortcut:d,children:p=O_,...g}){return Gr(n,"shortcut",{shortcut:d??h},{...g,children:p},"span")}return{Root:s,Trigger:o,Backdrop:a,Content:c,Title:i.Title,Description:i.Description,Close:i.Close,Shortcut:l}}var Ys=k_(o_,"Dialog",N_),B_=Ys.Root,z_=Ys.Backdrop,H_=Ys.Content,V_=Ys.Title,sd=Ys.Close;const du="170",G_=0,od=1,W_=2,Pp=1,X_=2,pi=3,Bi=0,xn=1,Yn=2,Oi=0,Wr=1,ad=2,cd=3,ld=4,Y_=5,nr=100,q_=101,j_=102,$_=103,K_=104,Z_=200,J_=201,Q_=202,ex=203,jc=204,$c=205,tx=206,nx=207,ix=208,rx=209,sx=210,ox=211,ax=212,cx=213,lx=214,Kc=0,Zc=1,Jc=2,$r=3,Qc=4,el=5,tl=6,nl=7,Lp=0,ux=1,fx=2,ki=0,dx=1,hx=2,px=3,mx=4,gx=5,vx=6,_x=7,Dp=300,Kr=301,Zr=302,il=303,rl=304,wa=306,sl=1e3,qn=1001,ol=1002,Cn=1003,xx=1004,vo=1005,_n=1006,ec=1007,rr=1008,yi=1009,Ip=1010,Up=1011,Vs=1012,hu=1013,ar=1014,_i=1015,cr=1016,pu=1017,mu=1018,Jr=1020,Np=35902,Fp=1021,Op=1022,An=1023,kp=1024,Bp=1025,Xr=1026,Qr=1027,zp=1028,gu=1029,Hp=1030,vu=1031,_u=1033,ia=33776,ra=33777,sa=33778,oa=33779,al=35840,cl=35841,ll=35842,ul=35843,fl=36196,dl=37492,hl=37496,pl=37808,ml=37809,gl=37810,vl=37811,_l=37812,xl=37813,Ml=37814,yl=37815,Sl=37816,bl=37817,El=37818,wl=37819,Tl=37820,Al=37821,aa=36492,Cl=36494,Rl=36495,Vp=36283,Pl=36284,Ll=36285,Dl=36286,Mx=3200,yx=3201,Sx=0,bx=1,Ii="",In="srgb",is="srgb-linear",Ta="linear",Mt="srgb",xr=7680,ud=519,Ex=512,wx=513,Tx=514,Gp=515,Ax=516,Cx=517,Rx=518,Px=519,fd=35044,dd="300 es",xi=2e3,ma=2001;class rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ca=Math.PI/180,Il=180/Math.PI;function qs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function dn(n,e,t){return Math.max(e,Math.min(t,n))}function Lx(n,e){return(n%e+e)%e}function tc(n,e,t){return(1-t)*n+t*e}function vs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class gt{constructor(e=0,t=0){gt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,t,i,r,s,o,a,c,l){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=r[0],m=r[3],u=r[6],v=r[1],y=r[4],x=r[7],D=r[2],T=r[5],A=r[8];return s[0]=o*_+a*v+c*D,s[3]=o*m+a*y+c*T,s[6]=o*u+a*x+c*A,s[1]=l*_+f*v+h*D,s[4]=l*m+f*y+h*T,s[7]=l*u+f*x+h*A,s[2]=d*_+p*v+g*D,s[5]=d*m+p*y+g*T,s[8]=d*u+p*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=f*o-a*l,d=a*c-f*s,p=l*s-o*c,g=t*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*l-f*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(f*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nc.makeScale(e,t)),this}rotate(e){return this.premultiply(nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const nc=new tt;function Wp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dx(){const n=ga("canvas");return n.style.display="block",n}const hd={};function Ts(n){n in hd||(hd[n]=!0,console.warn(n))}function Ix(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Ux(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nx(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const dt={enabled:!0,workingColorSpace:is,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Mt&&(n.r=Mi(n.r),n.g=Mi(n.g),n.b=Mi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(n.r=Yr(n.r),n.g=Yr(n.g),n.b=Yr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ii?Ta:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const pd=[.64,.33,.3,.6,.15,.06],md=[.2126,.7152,.0722],gd=[.3127,.329],vd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[is]:{primaries:pd,whitePoint:gd,transfer:Ta,toXYZ:vd,fromXYZ:_d,luminanceCoefficients:md,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:pd,whitePoint:gd,transfer:Mt,toXYZ:vd,fromXYZ:_d,luminanceCoefficients:md,outputColorSpaceConfig:{drawingBufferColorSpace:In}}});let Mr;class Fx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mr===void 0&&(Mr=ga("canvas")),Mr.width=e.width,Mr.height=e.height;const i=Mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Mr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ga("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ox=0;class Xp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ic(r[o].image)):s.push(ic(r[o]))}else s=ic(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ic(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fx.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kx=0;class hn extends rs{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,i=qn,r=qn,s=_n,o=rr,a=An,c=yi,l=hn.DEFAULT_ANISOTROPY,f=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=qs(),this.name="",this.source=new Xp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sl:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sl:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Dp;hn.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,i=0,r=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],f=c[4],h=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],u=c[10];if(Math.abs(f-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,x=(p+1)/2,D=(u+1)/2,T=(f+d)/4,A=(h+_)/4,C=(g+m)/4;return y>x&&y>D?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=A/i):x>D?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=T/r,s=C/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=A/s,r=C/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(d-f)/v,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bx extends rs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new hn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Xp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lr extends Bx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Yp extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zx extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class js{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],h=i[r+3];const d=s[o+0],p=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==d||l!==p||f!==g){let m=1-a;const u=c*d+l*p+f*g+h*_,v=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){const D=Math.sqrt(y),T=Math.atan2(D,u*v);m=Math.sin(m*T)/D,a=Math.sin(a*T)/D}const x=a*v;if(c=c*m+d*x,l=l*m+p*x,f=f*m+g*x,h=h*m+_*x,m===1-a){const D=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=D,l*=D,f*=D,h*=D}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+f*h+c*p-l*d,e[t+1]=c*g+f*d+l*h-a*p,e[t+2]=l*g+f*p+a*d-c*h,e[t+3]=f*g-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),h=a(s/2),d=c(i/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*f*h+l*p*g,this._y=l*p*h-d*f*g,this._z=l*f*g+d*p*h,this._w=l*f*h-d*p*g;break;case"YXZ":this._x=d*f*h+l*p*g,this._y=l*p*h-d*f*g,this._z=l*f*g-d*p*h,this._w=l*f*h+d*p*g;break;case"ZXY":this._x=d*f*h-l*p*g,this._y=l*p*h+d*f*g,this._z=l*f*g+d*p*h,this._w=l*f*h-d*p*g;break;case"ZYX":this._x=d*f*h-l*p*g,this._y=l*p*h+d*f*g,this._z=l*f*g-d*p*h,this._w=l*f*h+d*p*g;break;case"YZX":this._x=d*f*h+l*p*g,this._y=l*p*h+d*f*g,this._z=l*f*g-d*p*h,this._w=l*f*h-d*p*g;break;case"XZY":this._x=d*f*h-l*p*g,this._y=l*p*h-d*f*g,this._z=l*f*g+d*p*h,this._w=l*f*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(f-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-t)*f)/l,d=Math.sin(t*f)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,i=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),f=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*f,this.y=i+c*f+a*l-s*h,this.z=r+c*h+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rc=new H,xd=new js;class $s{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(s,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),xo.subVectors(this.max,_s),yr.subVectors(e.a,_s),Sr.subVectors(e.b,_s),br.subVectors(e.c,_s),Ti.subVectors(Sr,yr),Ai.subVectors(br,Sr),qi.subVectors(yr,br);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-qi.z,qi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,qi.z,0,-qi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-qi.y,qi.x,0];return!sc(t,yr,Sr,br,xo)||(t=[1,0,0,0,1,0,0,0,1],!sc(t,yr,Sr,br,xo))?!1:(Mo.crossVectors(Ti,Ai),t=[Mo.x,Mo.y,Mo.z],sc(t,yr,Sr,br,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ci=[new H,new H,new H,new H,new H,new H,new H,new H],Vn=new H,_o=new $s,yr=new H,Sr=new H,br=new H,Ti=new H,Ai=new H,qi=new H,_s=new H,xo=new H,Mo=new H,ji=new H;function sc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ji.fromArray(n,s);const a=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),f=i.dot(ji);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Hx=new $s,xs=new H,oc=new H;class Aa{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hx.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);const t=xs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(xs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(oc)),this.expandByPoint(xs.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const li=new H,ac=new H,yo=new H,Ci=new H,cc=new H,So=new H,lc=new H;class qp{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ac.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(ac);const s=e.distanceTo(t)*.5,o=-this.direction.dot(yo),a=Ci.dot(this.direction),c=-Ci.dot(yo),l=Ci.lengthSq(),f=Math.abs(1-o*o);let h,d,p,g;if(f>0)if(h=o*c-a,d=o*a-c,g=s*f,h>=0)if(d>=-g)if(d<=g){const _=1/f;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ac).addScaledVector(yo,d),p}intersectSphere(e,t){li.subVectors(e.center,this.origin);const i=li.dot(this.direction),r=li.dot(li)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),f>=0?(s=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,i,r,s){cc.subVectors(t,e),So.subVectors(i,e),lc.crossVectors(cc,So);let o=this.direction.dot(lc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);const c=a*this.direction.dot(So.crossVectors(Ci,So));if(c<0)return null;const l=a*this.direction.dot(cc.cross(Ci));if(l<0||c+l>o)return null;const f=-a*Ci.dot(lc);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(e,t,i,r,s,o,a,c,l,f,h,d,p,g,_,m){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,f,h,d,p,g,_,m)}set(e,t,i,r,s,o,a,c,l,f,h,d,p,g,_,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=f,u[10]=h,u[14]=d,u[3]=p,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),s=1/Er.setFromMatrixColumn(e,1).length(),o=1/Er.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*f,p=o*h,g=a*f,_=a*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*f,p=c*h,g=l*f,_=l*h;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*f,p=c*h,g=l*f,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*f,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*f,p=o*h,g=a*f,_=a*h;t[0]=c*f,t[4]=g*l-p,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*f,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=d*h+_,t[5]=o*f,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*f,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vx,e,Gx)}lookAt(e,t,i){const r=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Ri.crossVectors(i,En),Ri.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ri.crossVectors(i,En)),Ri.normalize(),bo.crossVectors(En,Ri),r[0]=Ri.x,r[4]=bo.x,r[8]=En.x,r[1]=Ri.y,r[5]=bo.y,r[9]=En.y,r[2]=Ri.z,r[6]=bo.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],u=i[14],v=i[3],y=i[7],x=i[11],D=i[15],T=r[0],A=r[4],C=r[8],b=r[12],S=r[1],L=r[5],G=r[9],z=r[13],Y=r[2],K=r[6],k=r[10],J=r[14],R=r[3],W=r[7],se=r[11],ce=r[15];return s[0]=o*T+a*S+c*Y+l*R,s[4]=o*A+a*L+c*K+l*W,s[8]=o*C+a*G+c*k+l*se,s[12]=o*b+a*z+c*J+l*ce,s[1]=f*T+h*S+d*Y+p*R,s[5]=f*A+h*L+d*K+p*W,s[9]=f*C+h*G+d*k+p*se,s[13]=f*b+h*z+d*J+p*ce,s[2]=g*T+_*S+m*Y+u*R,s[6]=g*A+_*L+m*K+u*W,s[10]=g*C+_*G+m*k+u*se,s[14]=g*b+_*z+m*J+u*ce,s[3]=v*T+y*S+x*Y+D*R,s[7]=v*A+y*L+x*K+D*W,s[11]=v*C+y*G+x*k+D*se,s[15]=v*b+y*z+x*J+D*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],u=e[15];return g*(+s*c*h-r*l*h-s*a*d+i*l*d+r*a*p-i*c*p)+_*(+t*c*p-t*l*d+s*o*d-r*o*p+r*l*f-s*c*f)+m*(+t*l*h-t*a*p-s*o*h+i*o*p+s*a*f-i*l*f)+u*(-r*a*f-t*c*h+t*a*d+r*o*h-i*o*d+i*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],u=e[15],v=h*m*l-_*d*l+_*c*p-a*m*p-h*c*u+a*d*u,y=g*d*l-f*m*l-g*c*p+o*m*p+f*c*u-o*d*u,x=f*_*l-g*h*l+g*a*p-o*_*p-f*a*u+o*h*u,D=g*h*c-f*_*c-g*a*d+o*_*d+f*a*m-o*h*m,T=t*v+i*y+r*x+s*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=v*A,e[1]=(_*d*s-h*m*s-_*r*p+i*m*p+h*r*u-i*d*u)*A,e[2]=(a*m*s-_*c*s+_*r*l-i*m*l-a*r*u+i*c*u)*A,e[3]=(h*c*s-a*d*s-h*r*l+i*d*l+a*r*p-i*c*p)*A,e[4]=y*A,e[5]=(f*m*s-g*d*s+g*r*p-t*m*p-f*r*u+t*d*u)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*u-t*c*u)*A,e[7]=(o*d*s-f*c*s+f*r*l-t*d*l-o*r*p+t*c*p)*A,e[8]=x*A,e[9]=(g*h*s-f*_*s-g*i*p+t*_*p+f*i*u-t*h*u)*A,e[10]=(o*_*s-g*a*s+g*i*l-t*_*l-o*i*u+t*a*u)*A,e[11]=(f*a*s-o*h*s-f*i*l+t*h*l+o*i*p-t*a*p)*A,e[12]=D*A,e[13]=(f*_*r-g*h*r+g*i*d-t*_*d-f*i*m+t*h*m)*A,e[14]=(g*a*r-o*_*r-g*i*c+t*_*c+o*i*m-t*a*m)*A,e[15]=(o*h*r-f*a*r+f*i*c-t*h*c-o*i*d+t*a*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,h=a+a,d=s*l,p=s*f,g=s*h,_=o*f,m=o*h,u=a*h,v=c*l,y=c*f,x=c*h,D=i.x,T=i.y,A=i.z;return r[0]=(1-(_+u))*D,r[1]=(p+x)*D,r[2]=(g-y)*D,r[3]=0,r[4]=(p-x)*T,r[5]=(1-(d+u))*T,r[6]=(m+v)*T,r[7]=0,r[8]=(g+y)*A,r[9]=(m-v)*A,r[10]=(1-(d+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Er.set(r[0],r[1],r[2]).length();const o=Er.set(r[4],r[5],r[6]).length(),a=Er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Gn.copy(this);const l=1/s,f=1/o,h=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=f,Gn.elements[5]*=f,Gn.elements[6]*=f,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,t.setFromRotationMatrix(Gn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=xi){const c=this.elements,l=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r);let p,g;if(a===xi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ma)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=xi){const c=this.elements,l=1/(t-e),f=1/(i-r),h=1/(o-s),d=(t+e)*l,p=(i+r)*f;let g,_;if(a===xi)g=(o+s)*h,_=-2*h;else if(a===ma)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Er=new H,Gn=new Pt,Vx=new H(0,0,0),Gx=new H(1,1,1),Ri=new H,bo=new H,En=new H,Md=new Pt,yd=new js;class Si{constructor(e=0,t=0,i=0,r=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Md,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yd.setFromEuler(this),this.setFromQuaternion(yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class jp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wx=0;const Sd=new H,wr=new js,ui=new Pt,Eo=new H,Ms=new H,Xx=new H,Yx=new js,bd=new H(1,0,0),Ed=new H(0,1,0),wd=new H(0,0,1),Td={type:"added"},qx={type:"removed"},Tr={type:"childadded",child:null},uc={type:"childremoved",child:null};class Mn extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mn.DEFAULT_UP.clone();const e=new H,t=new Si,i=new js,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new tt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=Mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return Sd.copy(e).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Eo.copy(e):Eo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Ms,Eo,this.up):ui.lookAt(Eo,Ms,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(ui),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qx),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,Xx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Yx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Mn.DEFAULT_UP=new H(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new H,fi=new H,fc=new H,di=new H,Ar=new H,Cr=new H,Ad=new H,dc=new H,hc=new H,pc=new H,mc=new Et,gc=new Et,vc=new Et;class Nn{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Wn.subVectors(e,t),r.cross(Wn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Wn.subVectors(r,t),fi.subVectors(i,t),fc.subVectors(e,t);const o=Wn.dot(Wn),a=Wn.dot(fi),c=Wn.dot(fc),l=fi.dot(fi),f=fi.dot(fc),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(l*c-a*f)*d,g=(o*f-a*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return mc.setScalar(0),gc.setScalar(0),vc.setScalar(0),mc.fromBufferAttribute(e,t),gc.fromBufferAttribute(e,i),vc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(mc,s.x),o.addScaledVector(gc,s.y),o.addScaledVector(vc,s.z),o}static isFrontFacing(e,t,i,r){return Wn.subVectors(i,t),fi.subVectors(e,t),Wn.cross(fi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Wn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Nn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ar.subVectors(r,i),Cr.subVectors(s,i),dc.subVectors(e,i);const c=Ar.dot(dc),l=Cr.dot(dc);if(c<=0&&l<=0)return t.copy(i);hc.subVectors(e,r);const f=Ar.dot(hc),h=Cr.dot(hc);if(f>=0&&h<=f)return t.copy(r);const d=c*h-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Ar,o);pc.subVectors(e,s);const p=Ar.dot(pc),g=Cr.dot(pc);if(g>=0&&p<=g)return t.copy(s);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Cr,a);const m=f*g-p*h;if(m<=0&&h-f>=0&&p-g>=0)return Ad.subVectors(s,r),a=(h-f)/(h-f+(p-g)),t.copy(r).addScaledVector(Ad,a);const u=1/(m+_+d);return o=_*u,a=d*u,t.copy(i).addScaledVector(Ar,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function _c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=Lx(e,1),t=dn(t,0,1),i=dn(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=_c(o,s,e+1/3),this.g=_c(o,s,e),this.b=_c(o,s,e-1/3)}return dt.toWorkingColorSpace(this,r),this}setStyle(e,t=In){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){const i=$p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return dt.fromWorkingColorSpace(nn.copy(this),e),Math.round(dn(nn.r*255,0,255))*65536+Math.round(dn(nn.g*255,0,255))*256+Math.round(dn(nn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(nn.copy(this),t);const i=nn.r,r=nn.g,s=nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=In){dt.fromWorkingColorSpace(nn.copy(this),e);const t=nn.r,i=nn.g,r=nn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(wo);const i=tc(Pi.h,wo.h,t),r=tc(Pi.s,wo.s,t),s=tc(Pi.l,wo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Ye;Ye.NAMES=$p;let jx=0;class Ks extends rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=qs(),this.name="",this.blending=Wr,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=$c,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jc&&(i.blendSrc=this.blendSrc),this.blendDst!==$c&&(i.blendDst=this.blendDst),this.blendEquation!==nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ud&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xu extends Ks{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gi=$x();function $x(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,r[c]=24,r[c|256]=24):(i[c]=31744,i[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,s[c]=l|f}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Kx(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=dn(n,-65504,65504),gi.floatView[0]=n;const e=gi.uint32View[0],t=e>>23&511;return gi.baseTable[t]+((e&8388607)>>gi.shiftTable[t])}function Zx(n){const e=n>>10;return gi.uint32View[0]=gi.mantissaTable[gi.offsetTable[e]+(n&1023)]+gi.exponentTable[e],gi.floatView[0]}const Cd={toHalfFloat:Kx,fromHalfFloat:Zx},Dt=new H,To=new gt;class On{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fd,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vs(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vs(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vs(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),r=vn(r,this.array),s=vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fd&&(e.usage=this.usage),e}}class Kp extends On{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Zp extends On{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ut extends On{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Jx=0;const Ln=new Pt,xc=new Mn,Rr=new H,wn=new $s,ys=new $s,Yt=new H;class rn extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wp(e)?Zp:Kp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,i){return Ln.makeTranslation(e,t,i),this.applyMatrix4(Ln),this}scale(e,t,i){return Ln.makeScale(e,t,i),this.applyMatrix4(Ln),this}lookAt(e){return xc.lookAt(e),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Aa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(wn.min,ys.min),wn.expandByPoint(Yt),Yt.addVectors(wn.max,ys.max),wn.expandByPoint(Yt)):(wn.expandByPoint(ys.min),wn.expandByPoint(ys.max))}wn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Yt.fromBufferAttribute(a,l),c&&(Rr.fromBufferAttribute(e,l),Yt.add(Rr)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new On(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new H,c[C]=new H;const l=new H,f=new H,h=new H,d=new gt,p=new gt,g=new gt,_=new H,m=new H;function u(C,b,S){l.fromBufferAttribute(i,C),f.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,S),f.sub(l),h.sub(l),p.sub(d),g.sub(d);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(L),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(L),a[C].add(_),a[b].add(_),a[S].add(_),c[C].add(m),c[b].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,b=v.length;C<b;++C){const S=v[C],L=S.start,G=S.count;for(let z=L,Y=L+G;z<Y;z+=3)u(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const y=new H,x=new H,D=new H,T=new H;function A(C){D.fromBufferAttribute(r,C),T.copy(D);const b=a[C];y.copy(b),y.sub(D.multiplyScalar(D.dot(b))).normalize(),x.crossVectors(T,b);const L=x.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,b=v.length;C<b;++C){const S=v[C],L=S.start,G=S.count;for(let z=L,Y=L+G;z<Y;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new On(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new H,s=new H,o=new H,a=new H,c=new H,l=new H,f=new H,h=new H;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,h=a.normalized,d=new l.constructor(c.length*f);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*f;for(let u=0;u<f;u++)d[g++]=l[p++]}return new On(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,h=l.length;f<h;f++){const d=l[f],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,d=l.length;h<d;h++){const p=l[h];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],h=s[l];for(let d=0,p=h.length;d<p;d++)f.push(h[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rd=new Pt,$i=new qp,Ao=new Aa,Pd=new H,Co=new H,Ro=new H,Po=new H,Mc=new H,Lo=new H,Ld=new H,Do=new H;class Fn extends Mn{constructor(e=new rn,t=new xu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Lo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],h=s[c];f!==0&&(Mc.fromBufferAttribute(h,e),o?Lo.addScaledVector(Mc,f):Lo.addScaledVector(Mc.sub(t),f))}t.add(Lo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(s),$i.copy(e.ray).recast(e.near),!(Ao.containsPoint($i.origin)===!1&&($i.intersectSphere(Ao,Pd)===null||$i.origin.distanceToSquared(Pd)>(e.far-e.near)**2))&&(Rd.copy(s).invert(),$i.copy(e.ray).applyMatrix4(Rd),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],u=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,D=y;x<D;x+=3){const T=a.getX(x),A=a.getX(x+1),C=a.getX(x+2);r=Io(this,u,e,i,l,f,h,T,A,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){const v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);r=Io(this,o,e,i,l,f,h,v,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],u=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,D=y;x<D;x+=3){const T=x,A=x+1,C=x+2;r=Io(this,u,e,i,l,f,h,T,A,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){const v=m,y=m+1,x=m+2;r=Io(this,o,e,i,l,f,h,v,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Qx(n,e,t,i,r,s,o,a){let c;if(e.side===xn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Bi,a),c===null)return null;Do.copy(a),Do.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Do);return l<t.near||l>t.far?null:{distance:l,point:Do.clone(),object:n}}function Io(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Co),n.getVertexPosition(c,Ro),n.getVertexPosition(l,Po);const f=Qx(n,e,t,i,Co,Ro,Po,Ld);if(f){const h=new H;Nn.getBarycoord(Ld,Co,Ro,Po,h),r&&(f.uv=Nn.getInterpolatedAttribute(r,a,c,l,h,new gt)),s&&(f.uv1=Nn.getInterpolatedAttribute(s,a,c,l,h,new gt)),o&&(f.normal=Nn.getInterpolatedAttribute(o,a,c,l,h,new H),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new H,materialIndex:0};Nn.getNormal(Co,Ro,Po,d.normal),f.face=d,f.barycoord=h}return f}class Zs extends rn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(h,2));function g(_,m,u,v,y,x,D,T,A,C,b){const S=x/A,L=D/C,G=x/2,z=D/2,Y=T/2,K=A+1,k=C+1;let J=0,R=0;const W=new H;for(let se=0;se<k;se++){const ce=se*L-z;for(let Ue=0;Ue<K;Ue++){const Ge=Ue*S-G;W[_]=Ge*v,W[m]=ce*y,W[u]=Y,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[u]=T>0?1:-1,f.push(W.x,W.y,W.z),h.push(Ue/A),h.push(1-se/C),J+=1}}for(let se=0;se<C;se++)for(let ce=0;ce<A;ce++){const Ue=d+ce+K*se,Ge=d+ce+K*(se+1),Q=d+(ce+1)+K*(se+1),de=d+(ce+1)+K*se;c.push(Ue,Ge,de),c.push(Ge,Q,de),R+=6}a.addGroup(p,R,b),p+=R,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function es(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function fn(n){const e={};for(let t=0;t<n.length;t++){const i=es(n[t]);for(const r in i)e[r]=i[r]}return e}function eM(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const tM={clone:es,merge:fn};var nM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends Ks{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nM,this.fragmentShader=iM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=eM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Qp extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new H,Dd=new gt,Id=new gt;class Un extends Qp{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Il*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Id),t.subVectors(Id,Dd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ca*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Pr=-90,Lr=1;class rM extends Mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Un(Pr,Lr,e,t);r.layers=this.layers,this.add(r);const s=new Un(Pr,Lr,e,t);s.layers=this.layers,this.add(s);const o=new Un(Pr,Lr,e,t);o.layers=this.layers,this.add(o);const a=new Un(Pr,Lr,e,t);a.layers=this.layers,this.add(a);const c=new Un(Pr,Lr,e,t);c.layers=this.layers,this.add(c);const l=new Un(Pr,Lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ma)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class em extends hn{constructor(e,t,i,r,s,o,a,c,l,f){e=e!==void 0?e:[],t=t!==void 0?t:Kr,super(e,t,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sM extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new em(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zs(5,5,5),s=new ii({name:"CubemapFromEquirect",uniforms:es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Oi});s.uniforms.tEquirect.value=t;const o=new Fn(r,s),a=t.minFilter;return t.minFilter===rr&&(t.minFilter=_n),new rM(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const yc=new H,oM=new H,aM=new tt;class er{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=yc.subVectors(i,t).cross(oM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(yc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||aM.getNormalMatrix(e),r=this.coplanarPoint(yc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new Aa,Uo=new H;class tm{constructor(e=new er,t=new er,i=new er,r=new er,s=new er,o=new er){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],f=r[5],h=r[6],d=r[7],p=r[8],g=r[9],_=r[10],m=r[11],u=r[12],v=r[13],y=r[14],x=r[15];if(i[0].setComponents(c-s,d-l,m-p,x-u).normalize(),i[1].setComponents(c+s,d+l,m+p,x+u).normalize(),i[2].setComponents(c+o,d+f,m+g,x+v).normalize(),i[3].setComponents(c-o,d-f,m-g,x-v).normalize(),i[4].setComponents(c-a,d-h,m-_,x-y).normalize(),t===xi)i[5].setComponents(c+a,d+h,m+_,x+y).normalize();else if(t===ma)i[5].setComponents(a,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Uo.x=r.normal.x>0?e.max.x:e.min.x,Uo.y=r.normal.y>0?e.max.y:e.min.y,Uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function nm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function cM(n){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,f),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const f=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,f);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}class ts extends rn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,h=e/a,d=t/c,p=[],g=[],_=[],m=[];for(let u=0;u<f;u++){const v=u*d-o;for(let y=0;y<l;y++){const x=y*h-s;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<a;v++){const y=v+l*u,x=v+l*(u+1),D=v+1+l*(u+1),T=v+1+l*u;p.push(y,x,T),p.push(x,D,T)}this.setIndex(p),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.width,e.height,e.widthSegments,e.heightSegments)}}var lM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uM=`#ifdef USE_ALPHAHASH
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
#endif`,fM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mM=`#ifdef USE_AOMAP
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
#endif`,gM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vM=`#ifdef USE_BATCHING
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
#endif`,_M=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,SM=`#ifdef USE_IRIDESCENCE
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
#endif`,bM=`#ifdef USE_BUMPMAP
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
#endif`,EM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,TM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,AM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,RM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,PM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,LM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,DM=`#define PI 3.141592653589793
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
} // validated`,IM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,UM=`vec3 transformedNormal = objectNormal;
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
#endif`,NM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,BM="gl_FragColor = linearToOutputTexel( gl_FragColor );",zM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,HM=`#ifdef USE_ENVMAP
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
#endif`,VM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,GM=`#ifdef USE_ENVMAP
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
#endif`,WM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,XM=`#ifdef USE_ENVMAP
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
#endif`,YM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$M=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KM=`#ifdef USE_GRADIENTMAP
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
}`,ZM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,JM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,QM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ey=`uniform bool receiveShadow;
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
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oy=`PhysicalMaterial material;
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
#endif`,ay=`struct PhysicalMaterial {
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
}`,cy=`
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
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
#endif`,uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,my=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_y=`#if defined( USE_POINTS_UV )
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
#endif`,xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,by=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`#ifdef USE_MORPHTARGETS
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
#endif`,wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ly=`#ifdef USE_NORMALMAP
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
#endif`,Dy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ny=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qy=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nS=`#ifdef USE_TRANSMISSION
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
#endif`,iS=`#ifdef USE_TRANSMISSION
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
#endif`,rS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lS=`uniform sampler2D t2D;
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
}`,uS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pS=`#include <common>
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
}`,mS=`#if DEPTH_PACKING == 3200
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
}`,gS=`#define DISTANCE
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
}`,vS=`#define DISTANCE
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
}`,_S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MS=`uniform float scale;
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
}`,yS=`uniform vec3 diffuse;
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
}`,SS=`#include <common>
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
}`,bS=`uniform vec3 diffuse;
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
}`,ES=`#define LAMBERT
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
}`,wS=`#define LAMBERT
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
}`,TS=`#define MATCAP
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
}`,AS=`#define MATCAP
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
}`,CS=`#define NORMAL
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
}`,RS=`#define NORMAL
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
}`,PS=`#define PHONG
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
}`,LS=`#define PHONG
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
}`,DS=`#define STANDARD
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
}`,IS=`#define STANDARD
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
}`,US=`#define TOON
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
}`,NS=`#define TOON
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
}`,FS=`uniform float size;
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
}`,OS=`uniform vec3 diffuse;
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
}`,kS=`#include <common>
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
}`,BS=`uniform vec3 color;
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
}`,zS=`uniform float rotation;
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
}`,HS=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:lM,alphahash_pars_fragment:uM,alphamap_fragment:fM,alphamap_pars_fragment:dM,alphatest_fragment:hM,alphatest_pars_fragment:pM,aomap_fragment:mM,aomap_pars_fragment:gM,batching_pars_vertex:vM,batching_vertex:_M,begin_vertex:xM,beginnormal_vertex:MM,bsdfs:yM,iridescence_fragment:SM,bumpmap_pars_fragment:bM,clipping_planes_fragment:EM,clipping_planes_pars_fragment:wM,clipping_planes_pars_vertex:TM,clipping_planes_vertex:AM,color_fragment:CM,color_pars_fragment:RM,color_pars_vertex:PM,color_vertex:LM,common:DM,cube_uv_reflection_fragment:IM,defaultnormal_vertex:UM,displacementmap_pars_vertex:NM,displacementmap_vertex:FM,emissivemap_fragment:OM,emissivemap_pars_fragment:kM,colorspace_fragment:BM,colorspace_pars_fragment:zM,envmap_fragment:HM,envmap_common_pars_fragment:VM,envmap_pars_fragment:GM,envmap_pars_vertex:WM,envmap_physical_pars_fragment:ty,envmap_vertex:XM,fog_vertex:YM,fog_pars_vertex:qM,fog_fragment:jM,fog_pars_fragment:$M,gradientmap_pars_fragment:KM,lightmap_pars_fragment:ZM,lights_lambert_fragment:JM,lights_lambert_pars_fragment:QM,lights_pars_begin:ey,lights_toon_fragment:ny,lights_toon_pars_fragment:iy,lights_phong_fragment:ry,lights_phong_pars_fragment:sy,lights_physical_fragment:oy,lights_physical_pars_fragment:ay,lights_fragment_begin:cy,lights_fragment_maps:ly,lights_fragment_end:uy,logdepthbuf_fragment:fy,logdepthbuf_pars_fragment:dy,logdepthbuf_pars_vertex:hy,logdepthbuf_vertex:py,map_fragment:my,map_pars_fragment:gy,map_particle_fragment:vy,map_particle_pars_fragment:_y,metalnessmap_fragment:xy,metalnessmap_pars_fragment:My,morphinstance_vertex:yy,morphcolor_vertex:Sy,morphnormal_vertex:by,morphtarget_pars_vertex:Ey,morphtarget_vertex:wy,normal_fragment_begin:Ty,normal_fragment_maps:Ay,normal_pars_fragment:Cy,normal_pars_vertex:Ry,normal_vertex:Py,normalmap_pars_fragment:Ly,clearcoat_normal_fragment_begin:Dy,clearcoat_normal_fragment_maps:Iy,clearcoat_pars_fragment:Uy,iridescence_pars_fragment:Ny,opaque_fragment:Fy,packing:Oy,premultiplied_alpha_fragment:ky,project_vertex:By,dithering_fragment:zy,dithering_pars_fragment:Hy,roughnessmap_fragment:Vy,roughnessmap_pars_fragment:Gy,shadowmap_pars_fragment:Wy,shadowmap_pars_vertex:Xy,shadowmap_vertex:Yy,shadowmask_pars_fragment:qy,skinbase_vertex:jy,skinning_pars_vertex:$y,skinning_vertex:Ky,skinnormal_vertex:Zy,specularmap_fragment:Jy,specularmap_pars_fragment:Qy,tonemapping_fragment:eS,tonemapping_pars_fragment:tS,transmission_fragment:nS,transmission_pars_fragment:iS,uv_pars_fragment:rS,uv_pars_vertex:sS,uv_vertex:oS,worldpos_vertex:aS,background_vert:cS,background_frag:lS,backgroundCube_vert:uS,backgroundCube_frag:fS,cube_vert:dS,cube_frag:hS,depth_vert:pS,depth_frag:mS,distanceRGBA_vert:gS,distanceRGBA_frag:vS,equirect_vert:_S,equirect_frag:xS,linedashed_vert:MS,linedashed_frag:yS,meshbasic_vert:SS,meshbasic_frag:bS,meshlambert_vert:ES,meshlambert_frag:wS,meshmatcap_vert:TS,meshmatcap_frag:AS,meshnormal_vert:CS,meshnormal_frag:RS,meshphong_vert:PS,meshphong_frag:LS,meshphysical_vert:DS,meshphysical_frag:IS,meshtoon_vert:US,meshtoon_frag:NS,points_vert:FS,points_frag:OS,shadow_vert:kS,shadow_frag:BS,sprite_vert:zS,sprite_frag:HS},ye={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ni={basic:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ye(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:fn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:fn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ye(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:fn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:fn([ye.points,ye.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:fn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:fn([ye.common,ye.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:fn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:fn([ye.sprite,ye.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:fn([ye.common,ye.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:fn([ye.lights,ye.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ni.physical={uniforms:fn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const No={r:0,b:0,g:0},Zi=new Si,VS=new Pt;function GS(n,e,t,i,r,s,o){const a=new Ye(0);let c=s===!0?0:1,l,f,h=null,d=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function _(v){let y=!1;const x=g(v);x===null?u(a,c):x&&x.isColor&&(u(x,1),y=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===wa)?(f===void 0&&(f=new Fn(new Zs(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:es(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(D,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Zi.copy(y.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),f.material.uniforms.envMap.value=x,f.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(VS.makeRotationFromEuler(Zi)),f.material.toneMapped=dt.getTransfer(x.colorSpace)!==Mt,(h!==x||d!==x.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,h=x,d=x.version,p=n.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Fn(new ts(2,2),new ii({name:"BackgroundMaterial",uniforms:es(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function u(v,y){v.getRGB(No,Jp(n)),i.buffers.color.setClear(No.r,No.g,No.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,u(a,c)},render:_,addToRenderList:m}}function WS(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(S,L,G,z,Y){let K=!1;const k=h(z,G,L);s!==k&&(s=k,l(s.object)),K=p(S,z,G,Y),K&&g(S,z,G,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(S,L,G,z),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function h(S,L,G){const z=G.wireframe===!0;let Y=i[S.id];Y===void 0&&(Y={},i[S.id]=Y);let K=Y[L.id];K===void 0&&(K={},Y[L.id]=K);let k=K[z];return k===void 0&&(k=d(c()),K[z]=k),k}function d(S){const L=[],G=[],z=[];for(let Y=0;Y<t;Y++)L[Y]=0,G[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:z,object:S,attributes:{},index:null}}function p(S,L,G,z){const Y=s.attributes,K=L.attributes;let k=0;const J=G.getAttributes();for(const R in J)if(J[R].location>=0){const se=Y[R];let ce=K[R];if(ce===void 0&&(R==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),R==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),se===void 0||se.attribute!==ce||ce&&se.data!==ce.data)return!0;k++}return s.attributesNum!==k||s.index!==z}function g(S,L,G,z){const Y={},K=L.attributes;let k=0;const J=G.getAttributes();for(const R in J)if(J[R].location>=0){let se=K[R];se===void 0&&(R==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),R==="instanceColor"&&S.instanceColor&&(se=S.instanceColor));const ce={};ce.attribute=se,se&&se.data&&(ce.data=se.data),Y[R]=ce,k++}s.attributes=Y,s.attributesNum=k,s.index=z}function _(){const S=s.newAttributes;for(let L=0,G=S.length;L<G;L++)S[L]=0}function m(S){u(S,0)}function u(S,L){const G=s.newAttributes,z=s.enabledAttributes,Y=s.attributeDivisors;G[S]=1,z[S]===0&&(n.enableVertexAttribArray(S),z[S]=1),Y[S]!==L&&(n.vertexAttribDivisor(S,L),Y[S]=L)}function v(){const S=s.newAttributes,L=s.enabledAttributes;for(let G=0,z=L.length;G<z;G++)L[G]!==S[G]&&(n.disableVertexAttribArray(G),L[G]=0)}function y(S,L,G,z,Y,K,k){k===!0?n.vertexAttribIPointer(S,L,G,Y,K):n.vertexAttribPointer(S,L,G,z,Y,K)}function x(S,L,G,z){_();const Y=z.attributes,K=G.getAttributes(),k=L.defaultAttributeValues;for(const J in K){const R=K[J];if(R.location>=0){let W=Y[J];if(W===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){const se=W.normalized,ce=W.itemSize,Ue=e.get(W);if(Ue===void 0)continue;const Ge=Ue.buffer,Q=Ue.type,de=Ue.bytesPerElement,Fe=Q===n.INT||Q===n.UNSIGNED_INT||W.gpuType===hu;if(W.isInterleavedBufferAttribute){const me=W.data,Ve=me.stride,O=W.offset;if(me.isInstancedInterleavedBuffer){for(let te=0;te<R.locationSize;te++)u(R.location+te,me.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let te=0;te<R.locationSize;te++)m(R.location+te);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let te=0;te<R.locationSize;te++)y(R.location+te,ce/R.locationSize,Q,se,Ve*de,(O+ce/R.locationSize*te)*de,Fe)}else{if(W.isInstancedBufferAttribute){for(let me=0;me<R.locationSize;me++)u(R.location+me,W.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let me=0;me<R.locationSize;me++)m(R.location+me);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let me=0;me<R.locationSize;me++)y(R.location+me,ce/R.locationSize,Q,se,ce*de,ce/R.locationSize*me*de,Fe)}}else if(k!==void 0){const se=k[J];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(R.location,se);break;case 3:n.vertexAttrib3fv(R.location,se);break;case 4:n.vertexAttrib4fv(R.location,se);break;default:n.vertexAttrib1fv(R.location,se)}}}}v()}function D(){C();for(const S in i){const L=i[S];for(const G in L){const z=L[G];for(const Y in z)f(z[Y].object),delete z[Y];delete L[G]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const L=i[S.id];for(const G in L){const z=L[G];for(const Y in z)f(z[Y].object),delete z[Y];delete L[G]}delete i[S.id]}function A(S){for(const L in i){const G=i[L];if(G[S.id]===void 0)continue;const z=G[S.id];for(const Y in z)f(z[Y].object),delete z[Y];delete G[S.id]}}function C(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function XS(n,e,t){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),t.update(f,i,1)}function o(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),t.update(f,i,h))}function a(l,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let p=0;for(let g=0;g<h;g++)p+=f[g];t.update(p,i,1)}function c(l,f,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],f[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,f,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=f[_]*d[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function YS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==An&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==yi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_i&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:D,maxSamples:T}}function qS(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new er,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=f(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,u=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?f(null):l();else{const v=s?0:i,y=v*4;let x=u.clippingState||null;c.value=x,x=f(g,d,y,p);for(let D=0;D!==y;++D)x[D]=t[D];u.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,d,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const u=p+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let y=0,x=p;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function jS(n){let e=new WeakMap;function t(o,a){return a===il?o.mapping=Kr:a===rl&&(o.mapping=Zr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===il||a===rl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new sM(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class $S extends Qp{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Br=4,Ud=[.125,.215,.35,.446,.526,.582],ir=20,Sc=new $S,Nd=new Ye;let bc=null,Ec=0,wc=0,Tc=!1;const tr=(1+Math.sqrt(5))/2,Dr=1/tr,Fd=[new H(-tr,Dr,0),new H(tr,Dr,0),new H(-Dr,0,tr),new H(Dr,0,tr),new H(0,tr,-Dr),new H(0,tr,Dr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class Od{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){bc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bc,Ec,wc),this._renderer.xr.enabled=Tc,e.scissorTest=!1,Fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:cr,format:An,colorSpace:is,depthBuffer:!1},r=kd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kd(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=KS(s)),this._blurMaterial=ZS(s,e,t)}return r}_compileMaterial(e){const t=new Fn(this._lodPlanes[0],e);this._renderer.compile(t,Sc)}_sceneToCubeUV(e,t,i,r){const a=new Un(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Nd),f.toneMapping=ki,f.autoClear=!1;const p=new xu({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),g=new Fn(new Zs,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Nd),_=!0);for(let u=0;u<6;u++){const v=u%3;v===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):v===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));const y=this._cubeSize;Fo(r,v*y,u>2?y:0,y,y),f.setRenderTarget(r),_&&f.render(g,a),f.render(e,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Kr||e.mapping===Zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Fn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Fo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Sc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fd[(r-s-1)%Fd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new Fn(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ir-1),_=s/g,m=isFinite(s)?1+Math.floor(f*_):ir;m>ir&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ir}`);const u=[];let v=0;for(let A=0;A<ir;++A){const C=A/_,b=Math.exp(-C*C/2);u.push(b),A===0?v+=b:A<m&&(v+=2*b)}for(let A=0;A<u.length;A++)u[A]=u[A]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const x=this._sizeLods[r],D=3*x*(r>y-Br?r-y+Br:0),T=4*(this._cubeSize-x);Fo(t,D,T,3*x,2*x),c.setRenderTarget(t),c.render(h,Sc)}}function KS(n){const e=[],t=[],i=[];let r=n;const s=n-Br+1+Ud.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Br?c=Ud[o-n+Br-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,h=1+l,d=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,g=6,_=3,m=2,u=1,v=new Float32Array(_*g*p),y=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,C=T>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(b,_*g*T),y.set(d,m*g*T);const S=[T,T,T,T,T,T];x.set(S,u*g*T)}const D=new rn;D.setAttribute("position",new On(v,_)),D.setAttribute("uv",new On(y,m)),D.setAttribute("faceIndex",new On(x,u)),e.push(D),r>Br&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function kd(n,e,t){const i=new lr(n,e,t);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ZS(n,e,t){const i=new Float32Array(ir),r=new H(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Bd(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function zd(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Mu(){return`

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
	`}function JS(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===il||c===rl,f=c===Kr||c===Zr;if(l||f){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Od(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return l&&p&&p.height>0||f&&p&&r(p)?(t===null&&(t=new Od(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function QS(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ts("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function eb(n,e,t,i){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,u=_.length;m<u;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const _=p[g];for(let m=0,u=_.length;m<u;m++)e.update(_[m],n.ARRAY_BUFFER)}}function l(h){const d=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let y=0,x=v.length;y<x;y+=3){const D=v[y+0],T=v[y+1],A=v[y+2];d.push(D,T,T,A,A,D)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const D=y+0,T=y+1,A=y+2;d.push(D,T,T,A,A,D)}}else return;const m=new(Wp(d)?Zp:Kp)(d,1);m.version=_;const u=s.get(h);u&&e.remove(u),s.set(h,m)}function f(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function tb(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function f(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,i,1)}function h(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)l(d[u]/o,p[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,_,0,g);let u=0;for(let v=0;v<g;v++)u+=p[v]*_[v];t.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function nb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ib(n,e,t){const i=new WeakMap,r=new Et;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,D=1;x>e.maxTextureSize&&(D=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const T=new Float32Array(x*D*4*h),A=new Yp(T,x,D,h);A.type=_i,A.needsUpdate=!0;const C=y*4;for(let S=0;S<h;S++){const L=m[S],G=u[S],z=v[S],Y=x*D*4*S;for(let K=0;K<L.count;K++){const k=K*C;p===!0&&(r.fromBufferAttribute(L,K),T[Y+k+0]=r.x,T[Y+k+1]=r.y,T[Y+k+2]=r.z,T[Y+k+3]=0),g===!0&&(r.fromBufferAttribute(G,K),T[Y+k+4]=r.x,T[Y+k+5]=r.y,T[Y+k+6]=r.z,T[Y+k+7]=0),_===!0&&(r.fromBufferAttribute(z,K),T[Y+k+8]=r.x,T[Y+k+9]=r.y,T[Y+k+10]=r.z,T[Y+k+11]=z.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new gt(x,D)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function rb(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}class im extends hn{constructor(e,t,i,r,s,o,a,c,l,f=Xr){if(f!==Xr&&f!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Xr&&(i=ar),i===void 0&&f===Qr&&(i=Jr),super(null,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Cn,this.minFilter=c!==void 0?c:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const rm=new hn,Hd=new im(1,1),sm=new Yp,om=new zx,am=new em,Vd=[],Gd=[],Wd=new Float32Array(16),Xd=new Float32Array(9),Yd=new Float32Array(4);function ss(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Vd[r];if(s===void 0&&(s=new Float32Array(r),Vd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ca(n,e){let t=Gd[e];t===void 0&&(t=new Int32Array(e),Gd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ob(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function ab(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function cb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function lb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;Yd.set(i),n.uniformMatrix2fv(this.addr,!1,Yd),Gt(t,i)}}function ub(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;Xd.set(i),n.uniformMatrix3fv(this.addr,!1,Xd),Gt(t,i)}}function fb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;Wd.set(i),n.uniformMatrix4fv(this.addr,!1,Wd),Gt(t,i)}}function db(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function pb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function gb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function _b(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function xb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Mb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Hd.compareFunction=Gp,s=Hd):s=rm,t.setTexture2D(e||s,r)}function yb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||om,r)}function Sb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||am,r)}function bb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||sm,r)}function Eb(n){switch(n){case 5126:return sb;case 35664:return ob;case 35665:return ab;case 35666:return cb;case 35674:return lb;case 35675:return ub;case 35676:return fb;case 5124:case 35670:return db;case 35667:case 35671:return hb;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return vb;case 36295:return _b;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return bb}}function wb(n,e){n.uniform1fv(this.addr,e)}function Tb(n,e){const t=ss(e,this.size,2);n.uniform2fv(this.addr,t)}function Ab(n,e){const t=ss(e,this.size,3);n.uniform3fv(this.addr,t)}function Cb(n,e){const t=ss(e,this.size,4);n.uniform4fv(this.addr,t)}function Rb(n,e){const t=ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Pb(n,e){const t=ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lb(n,e){const t=ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Db(n,e){n.uniform1iv(this.addr,e)}function Ib(n,e){n.uniform2iv(this.addr,e)}function Ub(n,e){n.uniform3iv(this.addr,e)}function Nb(n,e){n.uniform4iv(this.addr,e)}function Fb(n,e){n.uniform1uiv(this.addr,e)}function Ob(n,e){n.uniform2uiv(this.addr,e)}function kb(n,e){n.uniform3uiv(this.addr,e)}function Bb(n,e){n.uniform4uiv(this.addr,e)}function zb(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||rm,s[o])}function Hb(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||om,s[o])}function Vb(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||am,s[o])}function Gb(n,e,t){const i=this.cache,r=e.length,s=Ca(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||sm,s[o])}function Wb(n){switch(n){case 5126:return wb;case 35664:return Tb;case 35665:return Ab;case 35666:return Cb;case 35674:return Rb;case 35675:return Pb;case 35676:return Lb;case 5124:case 35670:return Db;case 35667:case 35671:return Ib;case 35668:case 35672:return Ub;case 35669:case 35673:return Nb;case 5125:return Fb;case 36294:return Ob;case 36295:return kb;case 36296:return Bb;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return Hb;case 35680:case 36300:case 36308:case 36293:return Vb;case 36289:case 36303:case 36311:case 36292:return Gb}}class Xb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Eb(t.type)}}class Yb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wb(t.type)}}class qb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ac=/(\w+)(\])?(\[|\.)?/g;function qd(n,e){n.seq.push(e),n.map[e.id]=e}function jb(n,e,t){const i=n.name,r=i.length;for(Ac.lastIndex=0;;){const s=Ac.exec(i),o=Ac.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){qd(t,l===void 0?new Xb(a,n,e):new Yb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new qb(a),qd(t,h)),t=h}}}class la{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);jb(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function jd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $b=37297;let Kb=0;function Zb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const $d=new tt;function Jb(n){dt._getMatrix($d,dt.workingColorSpace,n);const e=`mat3( ${$d.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ta:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Zb(n.getShaderSource(e),o)}else return r}function Qb(n,e){const t=Jb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function eE(n,e){let t;switch(e){case dx:t="Linear";break;case hx:t="Reinhard";break;case px:t="Cineon";break;case mx:t="ACESFilmic";break;case vx:t="AgX";break;case _x:t="Neutral";break;case gx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oo=new H;function tE(){dt.getLuminanceCoefficients(Oo);const n=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function iE(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rE(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function As(n){return n!==""}function Zd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(n){return n.replace(sE,aE)}const oE=new Map;function aE(n,e){let t=nt[e];if(t===void 0){const i=oE.get(e);if(i!==void 0)t=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ul(t)}const cE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(n){return n.replace(cE,lE)}function lE(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function eh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function uE(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===X_?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function fE(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Kr:case Zr:e="ENVMAP_TYPE_CUBE";break;case wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dE(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zr&&(e="ENVMAP_MODE_REFRACTION"),e}function hE(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Lp:e="ENVMAP_BLENDING_MULTIPLY";break;case ux:e="ENVMAP_BLENDING_MIX";break;case fx:e="ENVMAP_BLENDING_ADD";break}return e}function pE(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function mE(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=uE(t),l=fE(t),f=dE(t),h=hE(t),d=pE(t),p=nE(t),g=iE(s),_=r.createProgram();let m,u,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(As).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(As).join(`
`),u.length>0&&(u+=`
`)):(m=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),u=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?nt.tonemapping_pars_fragment:"",t.toneMapping!==ki?eE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Qb("linearToOutputTexel",t.outputColorSpace),tE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(As).join(`
`)),o=Ul(o),o=Zd(o,t),o=Jd(o,t),a=Ul(a),a=Zd(a,t),a=Jd(a,t),o=Qd(o),a=Qd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const y=v+m+o,x=v+u+a,D=jd(r,r.VERTEX_SHADER,y),T=jd(r,r.FRAGMENT_SHADER,x);r.attachShader(_,D),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(L){if(n.debug.checkShaderErrors){const G=r.getProgramInfoLog(_).trim(),z=r.getShaderInfoLog(D).trim(),Y=r.getShaderInfoLog(T).trim();let K=!0,k=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,D,T);else{const J=Kd(r,D,"vertex"),R=Kd(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+J+`
`+R)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(z===""||Y==="")&&(k=!1);k&&(L.diagnostics={runnable:K,programLog:G,vertexShader:{log:z,prefix:m},fragmentShader:{log:Y,prefix:u}})}r.deleteShader(D),r.deleteShader(T),C=new la(r,_),b=rE(r,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,$b)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=T,this}let gE=0;class vE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new _E(e),t.set(e,i)),i}}class _E{constructor(e){this.id=gE++,this.code=e,this.usedTimes=0}}function xE(n,e,t,i,r,s,o){const a=new jp,c=new vE,l=new Set,f=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,L,G,z){const Y=G.fog,K=z.geometry,k=b.isMeshStandardMaterial?G.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),R=J&&J.mapping===wa?J.image.height:null,W=g[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const se=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ce=se!==void 0?se.length:0;let Ue=0;K.morphAttributes.position!==void 0&&(Ue=1),K.morphAttributes.normal!==void 0&&(Ue=2),K.morphAttributes.color!==void 0&&(Ue=3);let Ge,Q,de,Fe;if(W){const ct=ni[W];Ge=ct.vertexShader,Q=ct.fragmentShader}else Ge=b.vertexShader,Q=b.fragmentShader,c.update(b),de=c.getVertexShaderID(b),Fe=c.getFragmentShaderID(b);const me=n.getRenderTarget(),Ve=n.state.buffers.depth.getReversed(),O=z.isInstancedMesh===!0,te=z.isBatchedMesh===!0,Se=!!b.map,he=!!b.matcap,Oe=!!J,I=!!b.aoMap,Ce=!!b.lightMap,Me=!!b.bumpMap,Le=!!b.normalMap,Re=!!b.displacementMap,We=!!b.emissiveMap,Pe=!!b.metalnessMap,w=!!b.roughnessMap,M=b.anisotropy>0,V=b.clearcoat>0,X=b.dispersion>0,ee=b.iridescence>0,j=b.sheen>0,Te=b.transmission>0,pe=M&&!!b.anisotropyMap,_e=V&&!!b.clearcoatMap,et=V&&!!b.clearcoatNormalMap,F=V&&!!b.clearcoatRoughnessMap,ne=ee&&!!b.iridescenceMap,Ee=ee&&!!b.iridescenceThicknessMap,Ae=j&&!!b.sheenColorMap,we=j&&!!b.sheenRoughnessMap,Ke=!!b.specularMap,Ze=!!b.specularColorMap,vt=!!b.specularIntensityMap,N=Te&&!!b.transmissionMap,ge=Te&&!!b.thicknessMap,Z=!!b.gradientMap,ie=!!b.alphaMap,be=b.alphaTest>0,xe=!!b.alphaHash,qe=!!b.extensions;let at=ki;b.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(at=n.toneMapping);const Nt={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:Ge,fragmentShader:Q,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:Fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:te,batchingColor:te&&z._colorsTexture!==null,instancing:O,instancingColor:O&&z.instanceColor!==null,instancingMorph:O&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:is,alphaToCoverage:!!b.alphaToCoverage,map:Se,matcap:he,envMap:Oe,envMapMode:Oe&&J.mapping,envMapCubeUVHeight:R,aoMap:I,lightMap:Ce,bumpMap:Me,normalMap:Le,displacementMap:d&&Re,emissiveMap:We,normalMapObjectSpace:Le&&b.normalMapType===bx,normalMapTangentSpace:Le&&b.normalMapType===Sx,metalnessMap:Pe,roughnessMap:w,anisotropy:M,anisotropyMap:pe,clearcoat:V,clearcoatMap:_e,clearcoatNormalMap:et,clearcoatRoughnessMap:F,dispersion:X,iridescence:ee,iridescenceMap:ne,iridescenceThicknessMap:Ee,sheen:j,sheenColorMap:Ae,sheenRoughnessMap:we,specularMap:Ke,specularColorMap:Ze,specularIntensityMap:vt,transmission:Te,transmissionMap:N,thicknessMap:ge,gradientMap:Z,opaque:b.transparent===!1&&b.blending===Wr&&b.alphaToCoverage===!1,alphaMap:ie,alphaTest:be,alphaHash:xe,combine:b.combine,mapUv:Se&&_(b.map.channel),aoMapUv:I&&_(b.aoMap.channel),lightMapUv:Ce&&_(b.lightMap.channel),bumpMapUv:Me&&_(b.bumpMap.channel),normalMapUv:Le&&_(b.normalMap.channel),displacementMapUv:Re&&_(b.displacementMap.channel),emissiveMapUv:We&&_(b.emissiveMap.channel),metalnessMapUv:Pe&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:pe&&_(b.anisotropyMap.channel),clearcoatMapUv:_e&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:et&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(b.sheenRoughnessMap.channel),specularMapUv:Ke&&_(b.specularMap.channel),specularColorMapUv:Ze&&_(b.specularColorMap.channel),specularIntensityMapUv:vt&&_(b.specularIntensityMap.channel),transmissionMapUv:N&&_(b.transmissionMap.channel),thicknessMapUv:ge&&_(b.thicknessMap.channel),alphaMapUv:ie&&_(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Le||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(Se||ie),fog:!!Y,useFog:b.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ve,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ue,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Se&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===Mt,decodeVideoTextureEmissive:We&&b.emissiveMap.isVideoTexture===!0&&dt.getTransfer(b.emissiveMap.colorSpace)===Mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Yn,flipSided:b.side===xn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&b.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function u(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(v(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=g[b.type];let L;if(S){const G=ni[S];L=tM.clone(G.uniforms)}else L=b.uniforms;return L}function D(b,S){let L;for(let G=0,z=f.length;G<z;G++){const Y=f[G];if(Y.cacheKey===S){L=Y,++L.usedTimes;break}}return L===void 0&&(L=new mE(n,S,b,s),f.push(L)),L}function T(b){if(--b.usedTimes===0){const S=f.indexOf(b);f[S]=f[f.length-1],f.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:D,releaseProgram:T,releaseShaderCache:A,programs:f,dispose:C}}function ME(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function yE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function th(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,p,g,_,m){let u=n[e];return u===void 0?(u={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=u):(u.id=h.id,u.object=h,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=_,u.group=m),e++,u}function a(h,d,p,g,_,m){const u=o(h,d,p,g,_,m);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):t.push(u)}function c(h,d,p,g,_,m){const u=o(h,d,p,g,_,m);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):t.unshift(u)}function l(h,d){t.length>1&&t.sort(h||yE),i.length>1&&i.sort(d||th),r.length>1&&r.sort(d||th)}function f(){for(let h=e,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function SE(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new nh,n.set(i,[o])):r>=s.length?(o=new nh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function bE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ye};break;case"SpotLight":t={position:new H,direction:new H,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function EE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let wE=0;function TE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function AE(n){const e=new bE,t=EE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);const r=new H,s=new Pt,o=new Pt;function a(l){let f=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,u=0,v=0,y=0,x=0,D=0,T=0,A=0;l.sort(TE);for(let b=0,S=l.length;b<S;b++){const L=l[b],G=L.color,z=L.intensity,Y=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=G.r*z,h+=G.g*z,d+=G.b*z;else if(L.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(L.sh.coefficients[k],z);A++}else if(L.isDirectionalLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,R=t.get(L);R.shadowIntensity=J.intensity,R.shadowBias=J.bias,R.shadowNormalBias=J.normalBias,R.shadowRadius=J.radius,R.shadowMapSize=J.mapSize,i.directionalShadow[p]=R,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=L.shadow.matrix,v++}i.directional[p]=k,p++}else if(L.isSpotLight){const k=e.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(G).multiplyScalar(z),k.distance=Y,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,i.spot[_]=k;const J=L.shadow;if(L.map&&(i.spotLightMap[D]=L.map,D++,J.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[_]=J.matrix,L.castShadow){const R=t.get(L);R.shadowIntensity=J.intensity,R.shadowBias=J.bias,R.shadowNormalBias=J.normalBias,R.shadowRadius=J.radius,R.shadowMapSize=J.mapSize,i.spotShadow[_]=R,i.spotShadowMap[_]=K,x++}_++}else if(L.isRectAreaLight){const k=e.get(L);k.color.copy(G).multiplyScalar(z),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=k,m++}else if(L.isPointLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const J=L.shadow,R=t.get(L);R.shadowIntensity=J.intensity,R.shadowBias=J.bias,R.shadowNormalBias=J.normalBias,R.shadowRadius=J.radius,R.shadowMapSize=J.mapSize,R.shadowCameraNear=J.camera.near,R.shadowCameraFar=J.camera.far,i.pointShadow[g]=R,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=L.shadow.matrix,y++}i.point[g]=k,g++}else if(L.isHemisphereLight){const k=e.get(L);k.skyColor.copy(L.color).multiplyScalar(z),k.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[u]=k,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==u||C.numDirectionalShadows!==v||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==D||C.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+D-T,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=u,C.numDirectionalShadows=v,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=D,C.numLightProbes=A,i.version=wE++)}function c(l,f){let h=0,d=0,p=0,g=0,_=0;const m=f.matrixWorldInverse;for(let u=0,v=l.length;u<v;u++){const y=l[u];if(y.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(y.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function ih(n){const e=new AE(n),t=[],i=[];function r(f){l.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function CE(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new ih(n),e.set(r,[a])):s>=o.length?(a=new ih(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class RE extends Ks{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class PE extends Ks{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const LE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DE=`uniform sampler2D shadow_pass;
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
}`;function IE(n,e,t){let i=new tm;const r=new gt,s=new gt,o=new Et,a=new RE({depthPacking:yx}),c=new PE,l={},f=t.maxTextureSize,h={[Bi]:xn,[xn]:Bi,[Yn]:Yn},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:LE,fragmentShader:DE}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new rn;g.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Fn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pp;let u=this.type;this.render=function(T,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Oi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const z=u!==pi&&this.type===pi,Y=u===pi&&this.type!==pi;for(let K=0,k=T.length;K<k;K++){const J=T[K],R=J.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);const W=R.getFrameExtents();if(r.multiply(W),s.copy(R.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/W.x),r.x=s.x*W.x,R.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/W.y),r.y=s.y*W.y,R.mapSize.y=s.y)),R.map===null||z===!0||Y===!0){const ce=this.type!==pi?{minFilter:Cn,magFilter:Cn}:{};R.map!==null&&R.map.dispose(),R.map=new lr(r.x,r.y,ce),R.map.texture.name=J.name+".shadowMap",R.camera.updateProjectionMatrix()}n.setRenderTarget(R.map),n.clear();const se=R.getViewportCount();for(let ce=0;ce<se;ce++){const Ue=R.getViewport(ce);o.set(s.x*Ue.x,s.y*Ue.y,s.x*Ue.z,s.y*Ue.w),G.viewport(o),R.updateMatrices(J,ce),i=R.getFrustum(),x(A,C,R.camera,J,this.type)}R.isPointLightShadow!==!0&&this.type===pi&&v(R,C),R.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,L)};function v(T,A){const C=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new lr(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,C,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,C,p,_,null)}function y(T,A,C,b){let S=null;const L=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=C.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const G=S.uuid,z=A.uuid;let Y=l[G];Y===void 0&&(Y={},l[G]=Y);let K=Y[z];K===void 0&&(K=S.clone(),Y[z]=K,A.addEventListener("dispose",D)),S=K}if(S.visible=A.visible,S.wireframe=A.wireframe,b===pi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const G=n.properties.get(S);G.light=C}return S}function x(T,A,C,b,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===pi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const z=e.update(T),Y=T.material;if(Array.isArray(Y)){const K=z.groups;for(let k=0,J=K.length;k<J;k++){const R=K[k],W=Y[R.materialIndex];if(W&&W.visible){const se=y(T,W,b,S);T.onBeforeShadow(n,T,A,C,z,se,R),n.renderBufferDirect(C,null,z,se,T,R),T.onAfterShadow(n,T,A,C,z,se,R)}}}else if(Y.visible){const K=y(T,Y,b,S);T.onBeforeShadow(n,T,A,C,z,K,null),n.renderBufferDirect(C,null,z,K,T,null),T.onAfterShadow(n,T,A,C,z,K,null)}}const G=T.children;for(let z=0,Y=G.length;z<Y;z++)x(G[z],A,C,b,S)}function D(T){T.target.removeEventListener("dispose",D);for(const C in l){const b=l[C],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const UE={[Kc]:Zc,[Jc]:tl,[Qc]:nl,[$r]:el,[Zc]:Kc,[tl]:Jc,[nl]:Qc,[el]:$r};function NE(n,e){function t(){let N=!1;const ge=new Et;let Z=null;const ie=new Et(0,0,0,0);return{setMask:function(be){Z!==be&&!N&&(n.colorMask(be,be,be,be),Z=be)},setLocked:function(be){N=be},setClear:function(be,xe,qe,at,Nt){Nt===!0&&(be*=at,xe*=at,qe*=at),ge.set(be,xe,qe,at),ie.equals(ge)===!1&&(n.clearColor(be,xe,qe,at),ie.copy(ge))},reset:function(){N=!1,Z=null,ie.set(-1,0,0,0)}}}function i(){let N=!1,ge=!1,Z=null,ie=null,be=null;return{setReversed:function(xe){if(ge!==xe){const qe=e.get("EXT_clip_control");ge?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const at=be;be=null,this.setClear(at)}ge=xe},getReversed:function(){return ge},setTest:function(xe){xe?me(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(xe){Z!==xe&&!N&&(n.depthMask(xe),Z=xe)},setFunc:function(xe){if(ge&&(xe=UE[xe]),ie!==xe){switch(xe){case Kc:n.depthFunc(n.NEVER);break;case Zc:n.depthFunc(n.ALWAYS);break;case Jc:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case Qc:n.depthFunc(n.EQUAL);break;case el:n.depthFunc(n.GEQUAL);break;case tl:n.depthFunc(n.GREATER);break;case nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=xe}},setLocked:function(xe){N=xe},setClear:function(xe){be!==xe&&(ge&&(xe=1-xe),n.clearDepth(xe),be=xe)},reset:function(){N=!1,Z=null,ie=null,be=null,ge=!1}}}function r(){let N=!1,ge=null,Z=null,ie=null,be=null,xe=null,qe=null,at=null,Nt=null;return{setTest:function(ct){N||(ct?me(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(ct){ge!==ct&&!N&&(n.stencilMask(ct),ge=ct)},setFunc:function(ct,sn,pn){(Z!==ct||ie!==sn||be!==pn)&&(n.stencilFunc(ct,sn,pn),Z=ct,ie=sn,be=pn)},setOp:function(ct,sn,pn){(xe!==ct||qe!==sn||at!==pn)&&(n.stencilOp(ct,sn,pn),xe=ct,qe=sn,at=pn)},setLocked:function(ct){N=ct},setClear:function(ct){Nt!==ct&&(n.clearStencil(ct),Nt=ct)},reset:function(){N=!1,ge=null,Z=null,ie=null,be=null,xe=null,qe=null,at=null,Nt=null}}}const s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let f={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,u=null,v=null,y=null,x=null,D=null,T=null,A=new Ye(0,0,0),C=0,b=!1,S=null,L=null,G=null,z=null,Y=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,J=0;const R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(R)[1]),k=J>=1):R.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),k=J>=2);let W=null,se={};const ce=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),Ge=new Et().fromArray(ce),Q=new Et().fromArray(Ue);function de(N,ge,Z,ie){const be=new Uint8Array(4),xe=n.createTexture();n.bindTexture(N,xe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<Z;qe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(ge+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return xe}const Fe={};Fe[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(n.DEPTH_TEST),o.setFunc($r),Me(!1),Le(od),me(n.CULL_FACE),I(Oi);function me(N){f[N]!==!0&&(n.enable(N),f[N]=!0)}function Ve(N){f[N]!==!1&&(n.disable(N),f[N]=!1)}function O(N,ge){return h[N]!==ge?(n.bindFramebuffer(N,ge),h[N]=ge,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ge),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function te(N,ge){let Z=p,ie=!1;if(N){Z=d.get(ge),Z===void 0&&(Z=[],d.set(ge,Z));const be=N.textures;if(Z.length!==be.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,qe=be.length;xe<qe;xe++)Z[xe]=n.COLOR_ATTACHMENT0+xe;Z.length=be.length,ie=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ie=!0);ie&&n.drawBuffers(Z)}function Se(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const he={[nr]:n.FUNC_ADD,[q_]:n.FUNC_SUBTRACT,[j_]:n.FUNC_REVERSE_SUBTRACT};he[$_]=n.MIN,he[K_]=n.MAX;const Oe={[Z_]:n.ZERO,[J_]:n.ONE,[Q_]:n.SRC_COLOR,[jc]:n.SRC_ALPHA,[sx]:n.SRC_ALPHA_SATURATE,[ix]:n.DST_COLOR,[tx]:n.DST_ALPHA,[ex]:n.ONE_MINUS_SRC_COLOR,[$c]:n.ONE_MINUS_SRC_ALPHA,[rx]:n.ONE_MINUS_DST_COLOR,[nx]:n.ONE_MINUS_DST_ALPHA,[ox]:n.CONSTANT_COLOR,[ax]:n.ONE_MINUS_CONSTANT_COLOR,[cx]:n.CONSTANT_ALPHA,[lx]:n.ONE_MINUS_CONSTANT_ALPHA};function I(N,ge,Z,ie,be,xe,qe,at,Nt,ct){if(N===Oi){_===!0&&(Ve(n.BLEND),_=!1);return}if(_===!1&&(me(n.BLEND),_=!0),N!==Y_){if(N!==m||ct!==b){if((u!==nr||x!==nr)&&(n.blendEquation(n.FUNC_ADD),u=nr,x=nr),ct)switch(N){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ad:n.blendFunc(n.ONE,n.ONE);break;case cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ld:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ad:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ld:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,D=null,T=null,A.set(0,0,0),C=0,m=N,b=ct}return}be=be||ge,xe=xe||Z,qe=qe||ie,(ge!==u||be!==x)&&(n.blendEquationSeparate(he[ge],he[be]),u=ge,x=be),(Z!==v||ie!==y||xe!==D||qe!==T)&&(n.blendFuncSeparate(Oe[Z],Oe[ie],Oe[xe],Oe[qe]),v=Z,y=ie,D=xe,T=qe),(at.equals(A)===!1||Nt!==C)&&(n.blendColor(at.r,at.g,at.b,Nt),A.copy(at),C=Nt),m=N,b=!1}function Ce(N,ge){N.side===Yn?Ve(n.CULL_FACE):me(n.CULL_FACE);let Z=N.side===xn;ge&&(Z=!Z),Me(Z),N.blending===Wr&&N.transparent===!1?I(Oi):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const ie=N.stencilWrite;a.setTest(ie),ie&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),We(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function Le(N){N!==G_?(me(n.CULL_FACE),N!==L&&(N===od?n.cullFace(n.BACK):N===W_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),L=N}function Re(N){N!==G&&(k&&n.lineWidth(N),G=N)}function We(N,ge,Z){N?(me(n.POLYGON_OFFSET_FILL),(z!==ge||Y!==Z)&&(n.polygonOffset(ge,Z),z=ge,Y=Z)):Ve(n.POLYGON_OFFSET_FILL)}function Pe(N){N?me(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function w(N){N===void 0&&(N=n.TEXTURE0+K-1),W!==N&&(n.activeTexture(N),W=N)}function M(N,ge,Z){Z===void 0&&(W===null?Z=n.TEXTURE0+K-1:Z=W);let ie=se[Z];ie===void 0&&(ie={type:void 0,texture:void 0},se[Z]=ie),(ie.type!==N||ie.texture!==ge)&&(W!==Z&&(n.activeTexture(Z),W=Z),n.bindTexture(N,ge||Fe[N]),ie.type=N,ie.texture=ge)}function V(){const N=se[W];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function X(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function F(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(N){Ge.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Ge.copy(N))}function we(N){Q.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function Ke(N,ge){let Z=l.get(ge);Z===void 0&&(Z=new WeakMap,l.set(ge,Z));let ie=Z.get(N);ie===void 0&&(ie=n.getUniformBlockIndex(ge,N.name),Z.set(N,ie))}function Ze(N,ge){const ie=l.get(ge).get(N);c.get(ge)!==ie&&(n.uniformBlockBinding(ge,ie,N.__bindingPointIndex),c.set(ge,ie))}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},W=null,se={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,u=null,v=null,y=null,x=null,D=null,T=null,A=new Ye(0,0,0),C=0,b=!1,S=null,L=null,G=null,z=null,Y=null,Ge.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:Ve,bindFramebuffer:O,drawBuffers:te,useProgram:Se,setBlending:I,setMaterial:Ce,setFlipSided:Me,setCullFace:Le,setLineWidth:Re,setPolygonOffset:We,setScissorTest:Pe,activeTexture:w,bindTexture:M,unbindTexture:V,compressedTexImage2D:X,compressedTexImage3D:ee,texImage2D:ne,texImage3D:Ee,updateUBOMapping:Ke,uniformBlockBinding:Ze,texStorage2D:et,texStorage3D:F,texSubImage2D:j,texSubImage3D:Te,compressedTexSubImage2D:pe,compressedTexSubImage3D:_e,scissor:Ae,viewport:we,reset:vt}}function rh(n,e,t,i){const r=FE(i);switch(t){case Fp:return n*e;case kp:return n*e;case Bp:return n*e*2;case zp:return n*e/r.components*r.byteLength;case gu:return n*e/r.components*r.byteLength;case Hp:return n*e*2/r.components*r.byteLength;case vu:return n*e*2/r.components*r.byteLength;case Op:return n*e*3/r.components*r.byteLength;case An:return n*e*4/r.components*r.byteLength;case _u:return n*e*4/r.components*r.byteLength;case ia:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sa:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:case ul:return Math.max(n,16)*Math.max(e,8)/4;case al:case ll:return Math.max(n,8)*Math.max(e,8)/2;case fl:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case aa:case Cl:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vp:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function FE(n){switch(n){case yi:case Ip:return{byteLength:1,components:1};case Vs:case Up:case cr:return{byteLength:2,components:1};case pu:case mu:return{byteLength:2,components:4};case ar:case hu:case _i:return{byteLength:4,components:1};case Np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function OE(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,f=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return p?new OffscreenCanvas(w,M):ga("canvas")}function _(w,M,V){let X=1;const ee=Pe(w);if((ee.width>V||ee.height>V)&&(X=V/Math.max(ee.width,ee.height)),X<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const j=Math.floor(X*ee.width),Te=Math.floor(X*ee.height);h===void 0&&(h=g(j,Te));const pe=M?g(j,Te):h;return pe.width=j,pe.height=Te,pe.getContext("2d").drawImage(w,0,0,j,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+Te+")."),pe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function m(w){return w.generateMipmaps}function u(w){n.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,M,V,X,ee=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=M;if(M===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8)),M===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),M===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8)),M===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),M===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),M===n.RGBA){const Te=ee?Ta:dt.getTransfer(X);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=Te===Mt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(w,M){let V;return w?M===null||M===ar||M===Jr?V=n.DEPTH24_STENCIL8:M===_i?V=n.DEPTH32F_STENCIL8:M===Vs&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ar||M===Jr?V=n.DEPTH_COMPONENT24:M===_i?V=n.DEPTH_COMPONENT32F:M===Vs&&(V=n.DEPTH_COMPONENT16),V}function D(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Cn&&w.minFilter!==_n?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function T(w){const M=w.target;M.removeEventListener("dispose",T),C(M),M.isVideoTexture&&f.delete(M)}function A(w){const M=w.target;M.removeEventListener("dispose",A),S(M)}function C(w){const M=i.get(w);if(M.__webglInit===void 0)return;const V=w.source,X=d.get(V);if(X){const ee=X[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(w),Object.keys(X).length===0&&d.delete(V)}i.remove(w)}function b(w){const M=i.get(w);n.deleteTexture(M.__webglTexture);const V=w.source,X=d.get(V);delete X[M.__cacheKey],o.memory.textures--}function S(w){const M=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let ee=0;ee<M.__webglFramebuffer[X].length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[X][ee]);else n.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)n.deleteFramebuffer(M.__webglFramebuffer[X]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=w.textures;for(let X=0,ee=V.length;X<ee;X++){const j=i.get(V[X]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(V[X])}i.remove(w)}let L=0;function G(){L=0}function z(){const w=L;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),L+=1,w}function Y(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function K(w,M){const V=i.get(w);if(w.isVideoTexture&&Re(w),w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){const X=w.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,w,M);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+M)}function k(w,M){const V=i.get(w);if(w.version>0&&V.__version!==w.version){Q(V,w,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+M)}function J(w,M){const V=i.get(w);if(w.version>0&&V.__version!==w.version){Q(V,w,M);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+M)}function R(w,M){const V=i.get(w);if(w.version>0&&V.__version!==w.version){de(V,w,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+M)}const W={[sl]:n.REPEAT,[qn]:n.CLAMP_TO_EDGE,[ol]:n.MIRRORED_REPEAT},se={[Cn]:n.NEAREST,[xx]:n.NEAREST_MIPMAP_NEAREST,[vo]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[ec]:n.LINEAR_MIPMAP_NEAREST,[rr]:n.LINEAR_MIPMAP_LINEAR},ce={[Ex]:n.NEVER,[Px]:n.ALWAYS,[wx]:n.LESS,[Gp]:n.LEQUAL,[Tx]:n.EQUAL,[Rx]:n.GEQUAL,[Ax]:n.GREATER,[Cx]:n.NOTEQUAL};function Ue(w,M){if(M.type===_i&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===_n||M.magFilter===ec||M.magFilter===vo||M.magFilter===rr||M.minFilter===_n||M.minFilter===ec||M.minFilter===vo||M.minFilter===rr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,W[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,W[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,W[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,se[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,se[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Cn||M.minFilter!==vo&&M.minFilter!==rr||M.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ge(w,M){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",T));const X=M.source;let ee=d.get(X);ee===void 0&&(ee={},d.set(X,ee));const j=Y(M);if(j!==w.__cacheKey){ee[j]===void 0&&(ee[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ee[j].usedTimes++;const Te=ee[w.__cacheKey];Te!==void 0&&(ee[w.__cacheKey].usedTimes--,Te.usedTimes===0&&b(M)),w.__cacheKey=j,w.__webglTexture=ee[j].texture}return V}function Q(w,M,V){let X=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=n.TEXTURE_3D);const ee=Ge(w,M),j=M.source;t.bindTexture(X,w.__webglTexture,n.TEXTURE0+V);const Te=i.get(j);if(j.version!==Te.__version||ee===!0){t.activeTexture(n.TEXTURE0+V);const pe=dt.getPrimaries(dt.workingColorSpace),_e=M.colorSpace===Ii?null:dt.getPrimaries(M.colorSpace),et=M.colorSpace===Ii||pe===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let F=_(M.image,!1,r.maxTextureSize);F=We(M,F);const ne=s.convert(M.format,M.colorSpace),Ee=s.convert(M.type);let Ae=y(M.internalFormat,ne,Ee,M.colorSpace,M.isVideoTexture);Ue(X,M);let we;const Ke=M.mipmaps,Ze=M.isVideoTexture!==!0,vt=Te.__version===void 0||ee===!0,N=j.dataReady,ge=D(M,F);if(M.isDepthTexture)Ae=x(M.format===Qr,M.type),vt&&(Ze?t.texStorage2D(n.TEXTURE_2D,1,Ae,F.width,F.height):t.texImage2D(n.TEXTURE_2D,0,Ae,F.width,F.height,0,ne,Ee,null));else if(M.isDataTexture)if(Ke.length>0){Ze&&vt&&t.texStorage2D(n.TEXTURE_2D,ge,Ae,Ke[0].width,Ke[0].height);for(let Z=0,ie=Ke.length;Z<ie;Z++)we=Ke[Z],Ze?N&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,we.width,we.height,ne,Ee,we.data):t.texImage2D(n.TEXTURE_2D,Z,Ae,we.width,we.height,0,ne,Ee,we.data);M.generateMipmaps=!1}else Ze?(vt&&t.texStorage2D(n.TEXTURE_2D,ge,Ae,F.width,F.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,F.width,F.height,ne,Ee,F.data)):t.texImage2D(n.TEXTURE_2D,0,Ae,F.width,F.height,0,ne,Ee,F.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ze&&vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ae,Ke[0].width,Ke[0].height,F.depth);for(let Z=0,ie=Ke.length;Z<ie;Z++)if(we=Ke[Z],M.format!==An)if(ne!==null)if(Ze){if(N)if(M.layerUpdates.size>0){const be=rh(we.width,we.height,M.format,M.type);for(const xe of M.layerUpdates){const qe=we.data.subarray(xe*be/we.data.BYTES_PER_ELEMENT,(xe+1)*be/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,xe,we.width,we.height,1,ne,qe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,we.width,we.height,F.depth,ne,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Ae,we.width,we.height,F.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,we.width,we.height,F.depth,ne,Ee,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,Ae,we.width,we.height,F.depth,0,ne,Ee,we.data)}else{Ze&&vt&&t.texStorage2D(n.TEXTURE_2D,ge,Ae,Ke[0].width,Ke[0].height);for(let Z=0,ie=Ke.length;Z<ie;Z++)we=Ke[Z],M.format!==An?ne!==null?Ze?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,we.width,we.height,ne,we.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,Ae,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?N&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,we.width,we.height,ne,Ee,we.data):t.texImage2D(n.TEXTURE_2D,Z,Ae,we.width,we.height,0,ne,Ee,we.data)}else if(M.isDataArrayTexture)if(Ze){if(vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ae,F.width,F.height,F.depth),N)if(M.layerUpdates.size>0){const Z=rh(F.width,F.height,M.format,M.type);for(const ie of M.layerUpdates){const be=F.data.subarray(ie*Z/F.data.BYTES_PER_ELEMENT,(ie+1)*Z/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,F.width,F.height,1,ne,Ee,be)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,ne,Ee,F.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,F.width,F.height,F.depth,0,ne,Ee,F.data);else if(M.isData3DTexture)Ze?(vt&&t.texStorage3D(n.TEXTURE_3D,ge,Ae,F.width,F.height,F.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,ne,Ee,F.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,F.width,F.height,F.depth,0,ne,Ee,F.data);else if(M.isFramebufferTexture){if(vt)if(Ze)t.texStorage2D(n.TEXTURE_2D,ge,Ae,F.width,F.height);else{let Z=F.width,ie=F.height;for(let be=0;be<ge;be++)t.texImage2D(n.TEXTURE_2D,be,Ae,Z,ie,0,ne,Ee,null),Z>>=1,ie>>=1}}else if(Ke.length>0){if(Ze&&vt){const Z=Pe(Ke[0]);t.texStorage2D(n.TEXTURE_2D,ge,Ae,Z.width,Z.height)}for(let Z=0,ie=Ke.length;Z<ie;Z++)we=Ke[Z],Ze?N&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,ne,Ee,we):t.texImage2D(n.TEXTURE_2D,Z,Ae,ne,Ee,we);M.generateMipmaps=!1}else if(Ze){if(vt){const Z=Pe(F);t.texStorage2D(n.TEXTURE_2D,ge,Ae,Z.width,Z.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,Ee,F)}else t.texImage2D(n.TEXTURE_2D,0,Ae,ne,Ee,F);m(M)&&u(X),Te.__version=j.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function de(w,M,V){if(M.image.length!==6)return;const X=Ge(w,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+V);const j=i.get(ee);if(ee.version!==j.__version||X===!0){t.activeTexture(n.TEXTURE0+V);const Te=dt.getPrimaries(dt.workingColorSpace),pe=M.colorSpace===Ii?null:dt.getPrimaries(M.colorSpace),_e=M.colorSpace===Ii||Te===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const et=M.isCompressedTexture||M.image[0].isCompressedTexture,F=M.image[0]&&M.image[0].isDataTexture,ne=[];for(let ie=0;ie<6;ie++)!et&&!F?ne[ie]=_(M.image[ie],!0,r.maxCubemapSize):ne[ie]=F?M.image[ie].image:M.image[ie],ne[ie]=We(M,ne[ie]);const Ee=ne[0],Ae=s.convert(M.format,M.colorSpace),we=s.convert(M.type),Ke=y(M.internalFormat,Ae,we,M.colorSpace),Ze=M.isVideoTexture!==!0,vt=j.__version===void 0||X===!0,N=ee.dataReady;let ge=D(M,Ee);Ue(n.TEXTURE_CUBE_MAP,M);let Z;if(et){Ze&&vt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ke,Ee.width,Ee.height);for(let ie=0;ie<6;ie++){Z=ne[ie].mipmaps;for(let be=0;be<Z.length;be++){const xe=Z[be];M.format!==An?Ae!==null?Ze?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,0,0,xe.width,xe.height,Ae,xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,Ke,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,0,0,xe.width,xe.height,Ae,we,xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,Ke,xe.width,xe.height,0,Ae,we,xe.data)}}}else{if(Z=M.mipmaps,Ze&&vt){Z.length>0&&ge++;const ie=Pe(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ke,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(F){Ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ne[ie].width,ne[ie].height,Ae,we,ne[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ke,ne[ie].width,ne[ie].height,0,Ae,we,ne[ie].data);for(let be=0;be<Z.length;be++){const qe=Z[be].image[ie].image;Ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,0,0,qe.width,qe.height,Ae,we,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,Ke,qe.width,qe.height,0,Ae,we,qe.data)}}else{Ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ae,we,ne[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ke,Ae,we,ne[ie]);for(let be=0;be<Z.length;be++){const xe=Z[be];Ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,0,0,Ae,we,xe.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,Ke,Ae,we,xe.image[ie])}}}m(M)&&u(n.TEXTURE_CUBE_MAP),j.__version=ee.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Fe(w,M,V,X,ee,j){const Te=s.convert(V.format,V.colorSpace),pe=s.convert(V.type),_e=y(V.internalFormat,Te,pe,V.colorSpace),et=i.get(M),F=i.get(V);if(F.__renderTarget=M,!et.__hasExternalTextures){const ne=Math.max(1,M.width>>j),Ee=Math.max(1,M.height>>j);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,_e,ne,Ee,M.depth,0,Te,pe,null):t.texImage2D(ee,j,_e,ne,Ee,0,Te,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Le(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,ee,F.__webglTexture,0,Me(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,ee,F.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(w,M,V){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){const X=M.depthTexture,ee=X&&X.isDepthTexture?X.type:null,j=x(M.stencilBuffer,ee),Te=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=Me(M);Le(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,j,M.width,M.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,w)}else{const X=M.textures;for(let ee=0;ee<X.length;ee++){const j=X[ee],Te=s.convert(j.format,j.colorSpace),pe=s.convert(j.type),_e=y(j.internalFormat,Te,pe,j.colorSpace),et=Me(M);V&&Le(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,_e,M.width,M.height):Le(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,_e,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,_e,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ve(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);const ee=X.__webglTexture,j=Me(M);if(M.depthTexture.format===Xr)Le(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(M.depthTexture.format===Qr)Le(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function O(w){const M=i.get(w),V=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const X=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){const ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",ee)};X.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=X}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ve(M.__webglFramebuffer,w)}else if(V){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=n.createRenderbuffer(),me(M.__webglDepthbuffer[X],w,!1);else{const ee=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),me(M.__webglDepthbuffer,w,!1);else{const X=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(w,M,V){const X=i.get(w);M!==void 0&&Fe(X.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&O(w)}function Se(w){const M=w.texture,V=i.get(w),X=i.get(M);w.addEventListener("dispose",A);const ee=w.textures,j=w.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=M.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[pe]=[];for(let _e=0;_e<M.mipmaps.length;_e++)V.__webglFramebuffer[pe][_e]=n.createFramebuffer()}else V.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)V.__webglFramebuffer[pe]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Te)for(let pe=0,_e=ee.length;pe<_e;pe++){const et=i.get(ee[pe]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Le(w)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){const _e=ee[pe];V.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[pe]);const et=s.convert(_e.format,_e.colorSpace),F=s.convert(_e.type),ne=y(_e.internalFormat,et,F,_e.colorSpace,w.isXRRenderTarget===!0),Ee=Me(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,ne,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,V.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),me(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,M);for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)Fe(V.__webglFramebuffer[pe][_e],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,_e);else Fe(V.__webglFramebuffer[pe],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(M)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let pe=0,_e=ee.length;pe<_e;pe++){const et=ee[pe],F=i.get(et);t.bindTexture(n.TEXTURE_2D,F.__webglTexture),Ue(n.TEXTURE_2D,et),Fe(V.__webglFramebuffer,w,et,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),m(et)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,X.__webglTexture),Ue(pe,M),M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)Fe(V.__webglFramebuffer[_e],w,M,n.COLOR_ATTACHMENT0,pe,_e);else Fe(V.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,pe,0);m(M)&&u(pe),t.unbindTexture()}w.depthBuffer&&O(w)}function he(w){const M=w.textures;for(let V=0,X=M.length;V<X;V++){const ee=M[V];if(m(ee)){const j=v(w),Te=i.get(ee).__webglTexture;t.bindTexture(j,Te),u(j),t.unbindTexture()}}}const Oe=[],I=[];function Ce(w){if(w.samples>0){if(Le(w)===!1){const M=w.textures,V=w.width,X=w.height;let ee=n.COLOR_BUFFER_BIT;const j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(w),pe=M.length>1;if(pe)for(let _e=0;_e<M.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let _e=0;_e<M.length;_e++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[_e]);const et=i.get(M[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,V,X,0,0,V,X,ee,n.NEAREST),c===!0&&(Oe.length=0,I.length=0,Oe.push(n.COLOR_ATTACHMENT0+_e),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Oe.push(j),I.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let _e=0;_e<M.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Te.__webglColorRenderbuffer[_e]);const et=i.get(M[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,et,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Me(w){return Math.min(r.maxSamples,w.samples)}function Le(w){const M=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Re(w){const M=o.render.frame;f.get(w)!==M&&(f.set(w,M),w.update())}function We(w,M){const V=w.colorSpace,X=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==is&&V!==Ii&&(dt.getTransfer(V)===Mt?(X!==An||ee!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Pe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=G,this.setTexture2D=K,this.setTexture2DArray=k,this.setTexture3D=J,this.setTextureCube=R,this.rebindTextures=te,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Le}function kE(n,e){function t(i,r=Ii){let s;const o=dt.getTransfer(r);if(i===yi)return n.UNSIGNED_BYTE;if(i===pu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Np)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ip)return n.BYTE;if(i===Up)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===hu)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===cr)return n.HALF_FLOAT;if(i===Fp)return n.ALPHA;if(i===Op)return n.RGB;if(i===An)return n.RGBA;if(i===kp)return n.LUMINANCE;if(i===Bp)return n.LUMINANCE_ALPHA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===Qr)return n.DEPTH_STENCIL;if(i===zp)return n.RED;if(i===gu)return n.RED_INTEGER;if(i===Hp)return n.RG;if(i===vu)return n.RG_INTEGER;if(i===_u)return n.RGBA_INTEGER;if(i===ia||i===ra||i===sa||i===oa)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===al||i===cl||i===ll||i===ul)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fl||i===dl||i===hl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===fl||i===dl)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===hl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pl||i===ml||i===gl||i===vl||i===_l||i===xl||i===Ml||i===yl||i===Sl||i===bl||i===El||i===wl||i===Tl||i===Al)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===pl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ml)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===El)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===aa||i===Cl||i===Rl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===aa)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vp||i===Pl||i===Ll||i===Dl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===aa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ll)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class BE extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class vi extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zE={type:"move"};class Cc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),u=this._getHandJoint(l,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=f.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zE)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new vi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const HE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VE=`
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

}`;class GE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new hn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ii({vertexShader:HE,fragmentShader:VE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fn(new ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class WE extends rs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,d=null,p=null,g=null;const _=new GE,m=t.getContextAttributes();let u=null,v=null;const y=[],x=[],D=new gt;let T=null;const A=new Un;A.viewport=new Et;const C=new Un;C.viewport=new Et;const b=[A,C],S=new BE;let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=y[Q];return de===void 0&&(de=new Cc,y[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=y[Q];return de===void 0&&(de=new Cc,y[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=y[Q];return de===void 0&&(de=new Cc,y[Q]=de),de.getHandSpace()};function z(Q){const de=x.indexOf(Q.inputSource);if(de===-1)return;const Fe=y[de];Fe!==void 0&&(Fe.update(Q.inputSource,Q.frame,l||o),Fe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",K);for(let Q=0;Q<y.length;Q++){const de=x[Q];de!==null&&(x[Q]=null,y[Q].disconnect(de))}L=null,G=null,_.reset(),e.setRenderTarget(u),p=null,d=null,h=null,r=null,v=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){const de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new lr(p.framebufferWidth,p.framebufferHeight,{format:An,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let de=null,Fe=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?Qr:Xr,Fe=m.stencil?Jr:ar);const Ve={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(Ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new lr(d.textureWidth,d.textureHeight,{format:An,type:yi,depthTexture:new im(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ge.setContext(r),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(Q){for(let de=0;de<Q.removed.length;de++){const Fe=Q.removed[de],me=x.indexOf(Fe);me>=0&&(x[me]=null,y[me].disconnect(Fe))}for(let de=0;de<Q.added.length;de++){const Fe=Q.added[de];let me=x.indexOf(Fe);if(me===-1){for(let O=0;O<y.length;O++)if(O>=x.length){x.push(Fe),me=O;break}else if(x[O]===null){x[O]=Fe,me=O;break}if(me===-1)break}const Ve=y[me];Ve&&Ve.connect(Fe)}}const k=new H,J=new H;function R(Q,de,Fe){k.setFromMatrixPosition(de.matrixWorld),J.setFromMatrixPosition(Fe.matrixWorld);const me=k.distanceTo(J),Ve=de.projectionMatrix.elements,O=Fe.projectionMatrix.elements,te=Ve[14]/(Ve[10]-1),Se=Ve[14]/(Ve[10]+1),he=(Ve[9]+1)/Ve[5],Oe=(Ve[9]-1)/Ve[5],I=(Ve[8]-1)/Ve[0],Ce=(O[8]+1)/O[0],Me=te*I,Le=te*Ce,Re=me/(-I+Ce),We=Re*-I;if(de.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(We),Q.translateZ(Re),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ve[10]===-1)Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Pe=te+Re,w=Se+Re,M=Me-We,V=Le+(me-We),X=he*Se/w*Pe,ee=Oe*Se/w*Pe;Q.projectionMatrix.makePerspective(M,V,X,ee,Pe,w),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function W(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let de=Q.near,Fe=Q.far;_.texture!==null&&(_.depthNear>0&&(de=_.depthNear),_.depthFar>0&&(Fe=_.depthFar)),S.near=C.near=A.near=de,S.far=C.far=A.far=Fe,(L!==S.near||G!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,G=S.far),A.layers.mask=Q.layers.mask|2,C.layers.mask=Q.layers.mask|4,S.layers.mask=A.layers.mask|C.layers.mask;const me=Q.parent,Ve=S.cameras;W(S,me);for(let O=0;O<Ve.length;O++)W(Ve[O],me);Ve.length===2?R(S,A,C):S.projectionMatrix.copy(A.projectionMatrix),se(Q,S,me)};function se(Q,de,Fe){Fe===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(Fe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Il*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let ce=null;function Ue(Q,de){if(f=de.getViewerPose(l||o),g=de,f!==null){const Fe=f.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let me=!1;Fe.length!==S.cameras.length&&(S.cameras.length=0,me=!0);for(let O=0;O<Fe.length;O++){const te=Fe[O];let Se=null;if(p!==null)Se=p.getViewport(te);else{const Oe=h.getViewSubImage(d,te);Se=Oe.viewport,O===0&&(e.setRenderTargetTextures(v,Oe.colorTexture,d.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(v))}let he=b[O];he===void 0&&(he=new Un,he.layers.enable(O),he.viewport=new Et,b[O]=he),he.matrix.fromArray(te.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(te.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Se.x,Se.y,Se.width,Se.height),O===0&&(S.matrix.copy(he.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),me===!0&&S.cameras.push(he)}const Ve=r.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")){const O=h.getDepthInformation(Fe[0]);O&&O.isValid&&O.texture&&_.init(e,O,r.renderState)}}for(let Fe=0;Fe<y.length;Fe++){const me=x[Fe],Ve=y[Fe];me!==null&&Ve!==void 0&&Ve.update(me,de,l||o)}ce&&ce(Q,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}const Ge=new nm;Ge.setAnimationLoop(Ue),this.setAnimationLoop=function(Q){ce=Q},this.dispose=function(){}}}const Ji=new Si,XE=new Pt;function YE(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Jp(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,v,y,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(m,u):u.isMeshToonMaterial?(s(m,u),h(m,u)):u.isMeshPhongMaterial?(s(m,u),f(m,u)):u.isMeshStandardMaterial?(s(m,u),d(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(s(m,u),g(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),_(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,v,y):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===xn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===xn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const v=e.get(u),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,Ji.copy(x),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(XE.makeRotationFromEuler(Ji)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,v,y){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=y*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,v){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===xn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const v=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function qE(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const x=y.program;i.uniformBlockBinding(v,x)}function l(v,y){let x=r[v.id];x===void 0&&(g(v),x=f(v),r[v.id]=x,v.addEventListener("dispose",m));const D=y.program;i.updateUBOMapping(v,D);const T=e.render.frame;s[v.id]!==T&&(d(v),s[v.id]=T)}function f(v){const y=h();v.__bindingPointIndex=y;const x=n.createBuffer(),D=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,D,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=r[v.id],x=v.uniforms,D=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,A=x.length;T<A;T++){const C=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,S=C.length;b<S;b++){const L=C[b];if(p(L,T,b,D)===!0){const G=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let Y=0;for(let K=0;K<z.length;K++){const k=z[K],J=_(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,G+Y,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,Y),Y+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,x,D){const T=v.value,A=y+"_"+x;if(D[A]===void 0)return typeof T=="number"||typeof T=="boolean"?D[A]=T:D[A]=T.clone(),!0;{const C=D[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return D[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(v){const y=v.uniforms;let x=0;const D=16;for(let A=0,C=y.length;A<C;A++){const b=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,L=b.length;S<L;S++){const G=b[S],z=Array.isArray(G.value)?G.value:[G.value];for(let Y=0,K=z.length;Y<K;Y++){const k=z[Y],J=_(k),R=x%D,W=R%J.boundary,se=R+W;x+=W,se!==0&&D-se<J.storage&&(x+=D-se),G.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=J.storage}}}const T=x%D;return T>0&&(x+=D-T),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function u(){for(const v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:u}}class jE{constructor(e={}){const{canvas:t=Dx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=ki,this.toneMappingExposure=1;const x=this;let D=!1,T=0,A=0,C=null,b=-1,S=null;const L=new Et,G=new Et;let z=null;const Y=new Ye(0);let K=0,k=t.width,J=t.height,R=1,W=null,se=null;const ce=new Et(0,0,k,J),Ue=new Et(0,0,k,J);let Ge=!1;const Q=new tm;let de=!1,Fe=!1;const me=new Pt,Ve=new Pt,O=new H,te=new Et,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function Oe(){return C===null?R:1}let I=i;function Ce(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${du}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",xe,!1),I===null){const B="webgl2";if(I=Ce(B,E),I===null)throw Ce(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Me,Le,Re,We,Pe,w,M,V,X,ee,j,Te,pe,_e,et,F,ne,Ee,Ae,we,Ke,Ze,vt,N;function ge(){Me=new QS(I),Me.init(),Ze=new kE(I,Me),Le=new YS(I,Me,e,Ze),Re=new NE(I,Me),Le.reverseDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),We=new nb(I),Pe=new ME,w=new OE(I,Me,Re,Pe,Le,Ze,We),M=new jS(x),V=new JS(x),X=new cM(I),vt=new WS(I,X),ee=new eb(I,X,We,vt),j=new rb(I,ee,X,We),Ae=new ib(I,Le,w),F=new qS(Pe),Te=new xE(x,M,V,Me,Le,vt,F),pe=new YE(x,Pe),_e=new SE,et=new CE(Me),Ee=new GS(x,M,V,Re,j,p,c),ne=new IE(x,j,Le),N=new qE(I,We,Le,Re),we=new XS(I,Me,We),Ke=new tb(I,Me,We),We.programs=Te.programs,x.capabilities=Le,x.extensions=Me,x.properties=Pe,x.renderLists=_e,x.shadowMap=ne,x.state=Re,x.info=We}ge();const Z=new WE(x,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(E){E!==void 0&&(R=E,this.setSize(k,J,!1))},this.getSize=function(E){return E.set(k,J)},this.setSize=function(E,B,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,J=B,t.width=Math.floor(E*R),t.height=Math.floor(B*R),q===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(k*R,J*R).floor()},this.setDrawingBufferSize=function(E,B,q){k=E,J=B,R=q,t.width=Math.floor(E*q),t.height=Math.floor(B*q),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ce)},this.setViewport=function(E,B,q,$){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,B,q,$),Re.viewport(L.copy(ce).multiplyScalar(R).round())},this.getScissor=function(E){return E.copy(Ue)},this.setScissor=function(E,B,q,$){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,B,q,$),Re.scissor(G.copy(Ue).multiplyScalar(R).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(E){Re.setScissorTest(Ge=E)},this.setOpaqueSort=function(E){W=E},this.setTransparentSort=function(E){se=E},this.getClearColor=function(E){return E.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(E=!0,B=!0,q=!0){let $=0;if(E){let U=!1;if(C!==null){const le=C.texture.format;U=le===_u||le===vu||le===gu}if(U){const le=C.texture.type,ue=le===yi||le===ar||le===Vs||le===Jr||le===pu||le===mu,Be=Ee.getClearColor(),Ne=Ee.getClearAlpha(),je=Be.r,Je=Be.g,ke=Be.b;ue?(g[0]=je,g[1]=Je,g[2]=ke,g[3]=Ne,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=je,_[1]=Je,_[2]=ke,_[3]=Ne,I.clearBufferiv(I.COLOR,0,_))}else $|=I.COLOR_BUFFER_BIT}B&&($|=I.DEPTH_BUFFER_BIT),q&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),_e.dispose(),et.dispose(),Pe.dispose(),M.dispose(),V.dispose(),j.dispose(),vt.dispose(),N.dispose(),Te.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",fr),Z.removeEventListener("sessionend",dr),Wt.stop()};function ie(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const E=We.autoReset,B=ne.enabled,q=ne.autoUpdate,$=ne.needsUpdate,U=ne.type;ge(),We.autoReset=E,ne.enabled=B,ne.autoUpdate=q,ne.needsUpdate=$,ne.type=U}function xe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qe(E){const B=E.target;B.removeEventListener("dispose",qe),at(B)}function at(E){Nt(E),Pe.remove(E)}function Nt(E){const B=Pe.get(E).programs;B!==void 0&&(B.forEach(function(q){Te.releaseProgram(q)}),E.isShaderMaterial&&Te.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,q,$,U,le){B===null&&(B=Se);const ue=U.isMesh&&U.matrixWorld.determinant()<0,Be=Qs(E,B,q,$,U);Re.setMaterial($,ue);let Ne=q.index,je=1;if($.wireframe===!0){if(Ne=ee.getWireframeAttribute(q),Ne===void 0)return;je=2}const Je=q.drawRange,ke=q.attributes.position;let ze=Je.start*je,ht=(Je.start+Je.count)*je;le!==null&&(ze=Math.max(ze,le.start*je),ht=Math.min(ht,(le.start+le.count)*je)),Ne!==null?(ze=Math.max(ze,0),ht=Math.min(ht,Ne.count)):ke!=null&&(ze=Math.max(ze,0),ht=Math.min(ht,ke.count));const xt=ht-ze;if(xt<0||xt===1/0)return;vt.setup(U,$,Be,q,Ne);let Zt,lt=we;if(Ne!==null&&(Zt=X.get(Ne),lt=Ke,lt.setIndex(Zt)),U.isMesh)$.wireframe===!0?(Re.setLineWidth($.wireframeLinewidth*Oe()),lt.setMode(I.LINES)):lt.setMode(I.TRIANGLES);else if(U.isLine){let He=$.linewidth;He===void 0&&(He=1),Re.setLineWidth(He*Oe()),U.isLineSegments?lt.setMode(I.LINES):U.isLineLoop?lt.setMode(I.LINE_LOOP):lt.setMode(I.LINE_STRIP)}else U.isPoints?lt.setMode(I.POINTS):U.isSprite&&lt.setMode(I.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)lt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))lt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const He=U._multiDrawStarts,kn=U._multiDrawCounts,ut=U._multiDrawCount,yn=Ne?X.get(Ne).bytesPerElement:1,$n=Pe.get($).currentProgram.getUniforms();for(let P=0;P<ut;P++)$n.setValue(I,"_gl_DrawID",P),lt.render(He[P]/yn,kn[P])}else if(U.isInstancedMesh)lt.renderInstances(ze,xt,U.count);else if(q.isInstancedBufferGeometry){const He=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,kn=Math.min(q.instanceCount,He);lt.renderInstances(ze,xt,kn)}else lt.render(ze,xt)};function ct(E,B,q){E.transparent===!0&&E.side===Yn&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,bi(E,B,q),E.side=Bi,E.needsUpdate=!0,bi(E,B,q),E.side=Yn):bi(E,B,q)}this.compile=function(E,B,q=null){q===null&&(q=E),u=et.get(q),u.init(B),y.push(u),q.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),E!==q&&E.traverseVisible(function(U){U.isLight&&U.layers.test(B.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();const $=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const le=U.material;if(le)if(Array.isArray(le))for(let ue=0;ue<le.length;ue++){const Be=le[ue];ct(Be,q,U),$.add(Be)}else ct(le,q,U),$.add(le)}),y.pop(),u=null,$},this.compileAsync=function(E,B,q=null){const $=this.compile(E,B,q);return new Promise(U=>{function le(){if($.forEach(function(ue){Pe.get(ue).currentProgram.isReady()&&$.delete(ue)}),$.size===0){U(E);return}setTimeout(le,10)}Me.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let sn=null;function pn(E){sn&&sn(E)}function fr(){Wt.stop()}function dr(){Wt.start()}const Wt=new nm;Wt.setAnimationLoop(pn),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(E){sn=E,Z.setAnimationLoop(E),E===null?Wt.stop():Wt.start()},Z.addEventListener("sessionstart",fr),Z.addEventListener("sessionend",dr),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,C),u=et.get(E,y.length),u.init(B),y.push(u),Ve.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Q.setFromProjectionMatrix(Ve),Fe=this.localClippingEnabled,de=F.init(this.clippingPlanes,Fe),m=_e.get(E,v.length),m.init(),v.push(m),Z.enabled===!0&&Z.isPresenting===!0){const le=x.xr.getDepthSensingMesh();le!==null&&os(le,B,-1/0,x.sortObjects)}os(E,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(W,se),he=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,he&&Ee.addToRenderList(m,E),this.info.render.frame++,de===!0&&F.beginShadows();const q=u.state.shadowsArray;ne.render(q,E,B),de===!0&&F.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,U=m.transmissive;if(u.setupLights(),B.isArrayCamera){const le=B.cameras;if(U.length>0)for(let ue=0,Be=le.length;ue<Be;ue++){const Ne=le[ue];zi($,U,E,Ne)}he&&Ee.render(E);for(let ue=0,Be=le.length;ue<Be;ue++){const Ne=le[ue];Js(m,E,Ne,Ne.viewport)}}else U.length>0&&zi($,U,E,B),he&&Ee.render(E),Js(m,E,B);C!==null&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,B),vt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(u=y[y.length-1],de===!0&&F.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function os(E,B,q,$){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Q.intersectsSprite(E)){$&&te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ve);const ue=j.update(E),Be=E.material;Be.visible&&m.push(E,ue,Be,q,te.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Q.intersectsObject(E))){const ue=j.update(E),Be=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),te.copy(E.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),te.copy(ue.boundingSphere.center)),te.applyMatrix4(E.matrixWorld).applyMatrix4(Ve)),Array.isArray(Be)){const Ne=ue.groups;for(let je=0,Je=Ne.length;je<Je;je++){const ke=Ne[je],ze=Be[ke.materialIndex];ze&&ze.visible&&m.push(E,ue,ze,q,te.z,ke)}}else Be.visible&&m.push(E,ue,Be,q,te.z,null)}}const le=E.children;for(let ue=0,Be=le.length;ue<Be;ue++)os(le[ue],B,q,$)}function Js(E,B,q,$){const U=E.opaque,le=E.transmissive,ue=E.transparent;u.setupLightsView(q),de===!0&&F.setGlobalState(x.clippingPlanes,q),$&&Re.viewport(L.copy($)),U.length>0&&Hi(U,B,q),le.length>0&&Hi(le,B,q),ue.length>0&&Hi(ue,B,q),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function zi(E,B,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[$.id]===void 0&&(u.state.transmissionRenderTarget[$.id]=new lr(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?cr:yi,minFilter:rr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const le=u.state.transmissionRenderTarget[$.id],ue=$.viewport||L;le.setSize(ue.z,ue.w);const Be=x.getRenderTarget();x.setRenderTarget(le),x.getClearColor(Y),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),he&&Ee.render(q);const Ne=x.toneMapping;x.toneMapping=ki;const je=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),u.setupLightsView($),de===!0&&F.setGlobalState(x.clippingPlanes,$),Hi(E,q,$),w.updateMultisampleRenderTarget(le),w.updateRenderTargetMipmap(le),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ke=0,ze=B.length;ke<ze;ke++){const ht=B[ke],xt=ht.object,Zt=ht.geometry,lt=ht.material,He=ht.group;if(lt.side===Yn&&xt.layers.test($.layers)){const kn=lt.side;lt.side=xn,lt.needsUpdate=!0,hr(xt,q,$,Zt,lt,He),lt.side=kn,lt.needsUpdate=!0,Je=!0}}Je===!0&&(w.updateMultisampleRenderTarget(le),w.updateRenderTargetMipmap(le))}x.setRenderTarget(Be),x.setClearColor(Y,K),je!==void 0&&($.viewport=je),x.toneMapping=Ne}function Hi(E,B,q){const $=B.isScene===!0?B.overrideMaterial:null;for(let U=0,le=E.length;U<le;U++){const ue=E[U],Be=ue.object,Ne=ue.geometry,je=$===null?ue.material:$,Je=ue.group;Be.layers.test(q.layers)&&hr(Be,B,q,Ne,je,Je)}}function hr(E,B,q,$,U,le){E.onBeforeRender(x,B,q,$,U,le),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(x,B,q,$,E,le),U.transparent===!0&&U.side===Yn&&U.forceSinglePass===!1?(U.side=xn,U.needsUpdate=!0,x.renderBufferDirect(q,B,$,U,E,le),U.side=Bi,U.needsUpdate=!0,x.renderBufferDirect(q,B,$,U,E,le),U.side=Yn):x.renderBufferDirect(q,B,$,U,E,le),E.onAfterRender(x,B,q,$,U,le)}function bi(E,B,q){B.isScene!==!0&&(B=Se);const $=Pe.get(E),U=u.state.lights,le=u.state.shadowsArray,ue=U.state.version,Be=Te.getParameters(E,U.state,le,B,q),Ne=Te.getProgramCacheKey(Be);let je=$.programs;$.environment=E.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(E.isMeshStandardMaterial?V:M).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,je===void 0&&(E.addEventListener("dispose",qe),je=new Map,$.programs=je);let Je=je.get(Ne);if(Je!==void 0){if($.currentProgram===Je&&$.lightsStateVersion===ue)return jn(E,Be),Je}else Be.uniforms=Te.getUniforms(E),E.onBeforeCompile(Be,x),Je=Te.acquireProgram(Be,Ne),je.set(Ne,Je),$.uniforms=Be.uniforms;const ke=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=F.uniform),jn(E,Be),$.needsLights=it(E),$.lightsStateVersion=ue,$.needsLights&&(ke.ambientLightColor.value=U.state.ambient,ke.lightProbe.value=U.state.probe,ke.directionalLights.value=U.state.directional,ke.directionalLightShadows.value=U.state.directionalShadow,ke.spotLights.value=U.state.spot,ke.spotLightShadows.value=U.state.spotShadow,ke.rectAreaLights.value=U.state.rectArea,ke.ltc_1.value=U.state.rectAreaLTC1,ke.ltc_2.value=U.state.rectAreaLTC2,ke.pointLights.value=U.state.point,ke.pointLightShadows.value=U.state.pointShadow,ke.hemisphereLights.value=U.state.hemi,ke.directionalShadowMap.value=U.state.directionalShadowMap,ke.directionalShadowMatrix.value=U.state.directionalShadowMatrix,ke.spotShadowMap.value=U.state.spotShadowMap,ke.spotLightMatrix.value=U.state.spotLightMatrix,ke.spotLightMap.value=U.state.spotLightMap,ke.pointShadowMap.value=U.state.pointShadowMap,ke.pointShadowMatrix.value=U.state.pointShadowMatrix),$.currentProgram=Je,$.uniformsList=null,Je}function pr(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=la.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function jn(E,B){const q=Pe.get(E);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Qs(E,B,q,$,U){B.isScene!==!0&&(B=Se),w.resetTextureUnits();const le=B.fog,ue=$.isMeshStandardMaterial?B.environment:null,Be=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:is,Ne=($.isMeshStandardMaterial?V:M).get($.envMap||ue),je=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Je=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ke=!!q.morphAttributes.position,ze=!!q.morphAttributes.normal,ht=!!q.morphAttributes.color;let xt=ki;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xt=x.toneMapping);const Zt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,lt=Zt!==void 0?Zt.length:0,He=Pe.get($),kn=u.state.lights;if(de===!0&&(Fe===!0||E!==S)){const Qe=E===S&&$.id===b;F.setState($,E,Qe)}let ut=!1;$.version===He.__version?(He.needsLights&&He.lightsStateVersion!==kn.state.version||He.outputColorSpace!==Be||U.isBatchedMesh&&He.batching===!1||!U.isBatchedMesh&&He.batching===!0||U.isBatchedMesh&&He.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&He.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&He.instancing===!1||!U.isInstancedMesh&&He.instancing===!0||U.isSkinnedMesh&&He.skinning===!1||!U.isSkinnedMesh&&He.skinning===!0||U.isInstancedMesh&&He.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&He.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&He.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&He.instancingMorph===!1&&U.morphTexture!==null||He.envMap!==Ne||$.fog===!0&&He.fog!==le||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==F.numPlanes||He.numIntersection!==F.numIntersection)||He.vertexAlphas!==je||He.vertexTangents!==Je||He.morphTargets!==ke||He.morphNormals!==ze||He.morphColors!==ht||He.toneMapping!==xt||He.morphTargetsCount!==lt)&&(ut=!0):(ut=!0,He.__version=$.version);let yn=He.currentProgram;ut===!0&&(yn=bi($,B,U));let $n=!1,P=!1,ve=!1;const re=yn.getUniforms(),De=He.uniforms;if(Re.useProgram(yn.program)&&($n=!0,P=!0,ve=!0),$.id!==b&&(b=$.id,P=!0),$n||S!==E){Re.buffers.depth.getReversed()?(me.copy(E.projectionMatrix),Ux(me),Nx(me),re.setValue(I,"projectionMatrix",me)):re.setValue(I,"projectionMatrix",E.projectionMatrix),re.setValue(I,"viewMatrix",E.matrixWorldInverse);const $e=re.map.cameraPosition;$e!==void 0&&$e.setValue(I,O.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&re.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&re.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,P=!0,ve=!0)}if(U.isSkinnedMesh){re.setOptional(I,U,"bindMatrix"),re.setOptional(I,U,"bindMatrixInverse");const Qe=U.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),re.setValue(I,"boneTexture",Qe.boneTexture,w))}U.isBatchedMesh&&(re.setOptional(I,U,"batchingTexture"),re.setValue(I,"batchingTexture",U._matricesTexture,w),re.setOptional(I,U,"batchingIdTexture"),re.setValue(I,"batchingIdTexture",U._indirectTexture,w),re.setOptional(I,U,"batchingColorTexture"),U._colorsTexture!==null&&re.setValue(I,"batchingColorTexture",U._colorsTexture,w));const ot=q.morphAttributes;if((ot.position!==void 0||ot.normal!==void 0||ot.color!==void 0)&&Ae.update(U,q,yn),(P||He.receiveShadow!==U.receiveShadow)&&(He.receiveShadow=U.receiveShadow,re.setValue(I,"receiveShadow",U.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(De.envMap.value=Ne,De.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(De.envMapIntensity.value=B.environmentIntensity),P&&(re.setValue(I,"toneMappingExposure",x.toneMappingExposure),He.needsLights&&eo(De,ve),le&&$.fog===!0&&pe.refreshFogUniforms(De,le),pe.refreshMaterialUniforms(De,$,R,J,u.state.transmissionRenderTarget[E.id]),la.upload(I,pr(He),De,w)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(la.upload(I,pr(He),De,w),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&re.setValue(I,"center",U.center),re.setValue(I,"modelViewMatrix",U.modelViewMatrix),re.setValue(I,"normalMatrix",U.normalMatrix),re.setValue(I,"modelMatrix",U.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Qe=$.uniformsGroups;for(let $e=0,ft=Qe.length;$e<ft;$e++){const Lt=Qe[$e];N.update(Lt,yn),N.bind(Lt,yn)}}return yn}function eo(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function it(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,q){Pe.get(E.texture).__webglTexture=B,Pe.get(E.depthTexture).__webglTexture=q;const $=Pe.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const q=Pe.get(E);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,q=0){C=E,T=B,A=q;let $=!0,U=null,le=!1,ue=!1;if(E){const Ne=Pe.get(E);if(Ne.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Ne.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Ne.__hasExternalTextures)w.rebindTextures(E,Pe.get(E.texture).__webglTexture,Pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ke=E.depthTexture;if(Ne.__boundDepthTexture!==ke){if(ke!==null&&Pe.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const je=E.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(ue=!0);const Je=Pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[B])?U=Je[B][q]:U=Je[B],le=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?U=Pe.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?U=Je[q]:U=Je,L.copy(E.viewport),G.copy(E.scissor),z=E.scissorTest}else L.copy(ce).multiplyScalar(R).floor(),G.copy(Ue).multiplyScalar(R).floor(),z=Ge;if(Re.bindFramebuffer(I.FRAMEBUFFER,U)&&$&&Re.drawBuffers(E,U),Re.viewport(L),Re.scissor(G),Re.setScissorTest(z),le){const Ne=Pe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ne.__webglTexture,q)}else if(ue){const Ne=Pe.get(E.texture),je=B||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.__webglTexture,q||0,je)}b=-1},this.readRenderTargetPixels=function(E,B,q,$,U,le,ue){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(Be=Be[ue]),Be){Re.bindFramebuffer(I.FRAMEBUFFER,Be);try{const Ne=E.texture,je=Ne.format,Je=Ne.type;if(!Le.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-$&&q>=0&&q<=E.height-U&&I.readPixels(B,q,$,U,Ze.convert(je),Ze.convert(Je),le)}finally{const Ne=C!==null?Pe.get(C).__webglFramebuffer:null;Re.bindFramebuffer(I.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,B,q,$,U,le,ue){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(Be=Be[ue]),Be){const Ne=E.texture,je=Ne.format,Je=Ne.type;if(!Le.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-$&&q>=0&&q<=E.height-U){Re.bindFramebuffer(I.FRAMEBUFFER,Be);const ke=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ke),I.bufferData(I.PIXEL_PACK_BUFFER,le.byteLength,I.STREAM_READ),I.readPixels(B,q,$,U,Ze.convert(je),Ze.convert(Je),0);const ze=C!==null?Pe.get(C).__webglFramebuffer:null;Re.bindFramebuffer(I.FRAMEBUFFER,ze);const ht=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ix(I,ht,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ke),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,le),I.deleteBuffer(ke),I.deleteSync(ht),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,q=0){E.isTexture!==!0&&(Ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const $=Math.pow(2,-q),U=Math.floor(E.image.width*$),le=Math.floor(E.image.height*$),ue=B!==null?B.x:0,Be=B!==null?B.y:0;w.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,ue,Be,U,le),Re.unbindTexture()},this.copyTextureToTexture=function(E,B,q=null,$=null,U=0){E.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],B=arguments[2],U=arguments[3]||0,q=null);let le,ue,Be,Ne,je,Je,ke,ze,ht;const xt=E.isCompressedTexture?E.mipmaps[U]:E.image;q!==null?(le=q.max.x-q.min.x,ue=q.max.y-q.min.y,Be=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,je=q.min.y,Je=q.isBox3?q.min.z:0):(le=xt.width,ue=xt.height,Be=xt.depth||1,Ne=0,je=0,Je=0),$!==null?(ke=$.x,ze=$.y,ht=$.z):(ke=0,ze=0,ht=0);const Zt=Ze.convert(B.format),lt=Ze.convert(B.type);let He;B.isData3DTexture?(w.setTexture3D(B,0),He=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(w.setTexture2DArray(B,0),He=I.TEXTURE_2D_ARRAY):(w.setTexture2D(B,0),He=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const kn=I.getParameter(I.UNPACK_ROW_LENGTH),ut=I.getParameter(I.UNPACK_IMAGE_HEIGHT),yn=I.getParameter(I.UNPACK_SKIP_PIXELS),$n=I.getParameter(I.UNPACK_SKIP_ROWS),P=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ne),I.pixelStorei(I.UNPACK_SKIP_ROWS,je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Je);const ve=E.isDataArrayTexture||E.isData3DTexture,re=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const De=Pe.get(E),ot=Pe.get(B),Qe=Pe.get(De.__renderTarget),$e=Pe.get(ot.__renderTarget);Re.bindFramebuffer(I.READ_FRAMEBUFFER,Qe.__webglFramebuffer),Re.bindFramebuffer(I.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let ft=0;ft<Be;ft++)ve&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pe.get(E).__webglTexture,U,Je+ft),E.isDepthTexture?(re&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pe.get(B).__webglTexture,U,ht+ft),I.blitFramebuffer(Ne,je,le,ue,ke,ze,le,ue,I.DEPTH_BUFFER_BIT,I.NEAREST)):re?I.copyTexSubImage3D(He,U,ke,ze,ht+ft,Ne,je,le,ue):I.copyTexSubImage2D(He,U,ke,ze,ht+ft,Ne,je,le,ue);Re.bindFramebuffer(I.READ_FRAMEBUFFER,null),Re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else re?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(He,U,ke,ze,ht,le,ue,Be,Zt,lt,xt.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(He,U,ke,ze,ht,le,ue,Be,Zt,xt.data):I.texSubImage3D(He,U,ke,ze,ht,le,ue,Be,Zt,lt,xt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,U,ke,ze,le,ue,Zt,lt,xt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,U,ke,ze,xt.width,xt.height,Zt,xt.data):I.texSubImage2D(I.TEXTURE_2D,U,ke,ze,le,ue,Zt,lt,xt);I.pixelStorei(I.UNPACK_ROW_LENGTH,kn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ut),I.pixelStorei(I.UNPACK_SKIP_PIXELS,yn),I.pixelStorei(I.UNPACK_SKIP_ROWS,$n),I.pixelStorei(I.UNPACK_SKIP_IMAGES,P),U===0&&B.generateMipmaps&&I.generateMipmap(He),Re.unbindTexture()},this.copyTextureToTexture3D=function(E,B,q=null,$=null,U=0){return E.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,E=arguments[2],B=arguments[3],U=arguments[4]||0),Ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,q,$,U)},this.initRenderTarget=function(E){Pe.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),Re.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,Re.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}class $E extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class sh extends hn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Cn,f=Cn,h,d){super(null,o,a,c,l,f,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zr extends Ks{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const va=new H,_a=new H,oh=new Pt,Ss=new qp,ko=new Aa,Rc=new H,ah=new H;class cm extends Mn{constructor(e=new rn,t=new zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)va.fromBufferAttribute(t,r-1),_a.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=va.distanceTo(_a);e.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(r),ko.radius+=s,e.ray.intersectsSphere(ko)===!1)return;oh.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(oh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const u=f.getX(_),v=f.getX(_+1),y=Bo(this,e,Ss,c,u,v);y&&t.push(y)}if(this.isLineLoop){const _=f.getX(g-1),m=f.getX(p),u=Bo(this,e,Ss,c,_,m);u&&t.push(u)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const u=Bo(this,e,Ss,c,_,_+1);u&&t.push(u)}if(this.isLineLoop){const _=Bo(this,e,Ss,c,g-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Bo(n,e,t,i,r,s){const o=n.geometry.attributes.position;if(va.fromBufferAttribute(o,r),_a.fromBufferAttribute(o,s),t.distanceSqToSegment(va,_a,Rc,ah)>i)return;Rc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Rc);if(!(c<e.near||c>e.far))return{distance:c,point:ah.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const ch=new H,lh=new H;class bs extends cm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)ch.fromBufferAttribute(t,r),lh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ch.distanceTo(lh);e.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yu extends rn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),l(i),f(),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(s.slice(),3)),this.setAttribute("uv",new Ut(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new H,x=new H,D=new H;for(let T=0;T<t.length;T+=3)p(t[T+0],y),p(t[T+1],x),p(t[T+2],D),c(y,x,D,v)}function c(v,y,x,D){const T=D+1,A=[];for(let C=0;C<=T;C++){A[C]=[];const b=v.clone().lerp(x,C/T),S=y.clone().lerp(x,C/T),L=T-C;for(let G=0;G<=L;G++)G===0&&C===T?A[C][G]=b:A[C][G]=b.clone().lerp(S,G/L)}for(let C=0;C<T;C++)for(let b=0;b<2*(T-C)-1;b++){const S=Math.floor(b/2);b%2===0?(d(A[C][S+1]),d(A[C+1][S]),d(A[C][S])):(d(A[C][S+1]),d(A[C+1][S+1]),d(A[C+1][S]))}}function l(v){const y=new H;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(v),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function f(){const v=new H;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const x=m(v)/2/Math.PI+.5,D=u(v)/Math.PI+.5;o.push(x,1-D)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],D=o[v+4],T=Math.max(y,x,D),A=Math.min(y,x,D);T>.9&&A<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),D<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function p(v,y){const x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const v=new H,y=new H,x=new H,D=new H,T=new gt,A=new gt,C=new gt;for(let b=0,S=0;b<s.length;b+=9,S+=6){v.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),T.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),D.copy(v).add(y).add(x).divideScalar(3);const L=m(D);_(T,S+0,v,L),_(A,S+2,y,L),_(C,S+4,x,L)}}function _(v,y,x,D){D<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=D/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yu(e.vertices,e.indices,e.radius,e.details)}}const zo=new H,Ho=new H,Pc=new H,Vo=new Nn;class Go extends rn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(ca*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],f=["a","b","c"],h=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:_,b:m,c:u}=Vo;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),u.fromBufferAttribute(a,l[2]),Vo.getNormal(Pc),h[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(u.x*r)},${Math.round(u.y*r)},${Math.round(u.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){const y=(v+1)%3,x=h[v],D=h[y],T=Vo[f[v]],A=Vo[f[y]],C=`${x}_${D}`,b=`${D}_${x}`;b in d&&d[b]?(Pc.dot(d[b].normal)<=s&&(p.push(T.x,T.y,T.z),p.push(A.x,A.y,A.z)),d[b]=null):C in d||(d[C]={index0:l[v],index1:l[y],normal:Pc.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:m}=d[g];zo.fromBufferAttribute(a,_),Ho.fromBufferAttribute(a,m),p.push(zo.x,zo.y,zo.z),p.push(Ho.x,Ho.y,Ho.z)}this.setAttribute("position",new Ut(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Fs extends yu{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fs(e.radius,e.detail)}}class Su extends rn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],f=new H,h=new H,d=new H;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const _=g/r*s,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const _=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,u=(r+1)*(p-1)+g,v=(r+1)*p+g;o.push(_,m,v),o.push(m,u,v)}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Su(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class uh extends zr{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:du}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=du);const fh=new Map,Nl=new Set,KE=new Set,ZE=new Set;function JE(n,e){return fh.set(n,e),Nl.add(n),KE.forEach(t=>t()),()=>{fh.delete(n),Nl.delete(n)}}function QE(n){Nl.add(n),ZE.forEach(e=>e())}const lm=ae.createContext("original");lm.Provider;const ew=()=>ae.useContext(lm);ae.createContext(null);const tw="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z",nw=10,Tn=nw/2,ei=1.65,Ui=8,ti=192,qr=6,Fl=8,Rt=Math.PI/180,mi=2.6,Cs=16*Rt,Wo=88.5*Rt,um=38,xa=Math.tan(um*.5*Rt),Ol=40075016686e-3;function iw(n=1){const e=Math.max(.25,Math.min(4,Number.isFinite(n)&&n>0?n:1));return e>=1?[Tn,Tn/e]:[Tn*e,Tn]}function Ir(n,e,t,i,r=Tn,s=Tn){const o=Math.max(.65,Math.min(3,e)),a=r/(xa*o),c=s/xa,l=Math.min(a,c),f=n>78*Rt,h=Math.max(0,Math.min(1,(n-Cs)/(54*Rt))),d=f?Math.max(4.6,l*.96):Math.max(5.6,Math.min(7.8+1.4*h,l*1.12));return t?Math.max(d,13.5+i*1.45):d}function dh(n,e,t,i=Tn,r=Tn){const s=Math.max(.65,Math.min(3,t)),o=Math.max(0,Math.min(1,(e-n)/Math.max(.5,e-mi))),a=n*xa,c=a*s,l=Math.max(0,Math.min(i*.72,(.35+.65*o)*i,Math.max(.3,i-c*.55))),f=Math.max(0,Math.min(r*.72,(.35+.65*o)*r,Math.max(.3,r-a*.55)));return[l,f]}const fm="https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png",Xo=new Map;function dm(n){const e=Xo.get(n);if(e)return e;const t=new Promise((i,r)=>{const s=new Image;s.crossOrigin="anonymous",s.decoding="async",s.onload=()=>{try{const o=s.naturalWidth||s.width,a=s.naturalHeight||s.height,c=document.createElement("canvas");c.width=o,c.height=a;const l=c.getContext("2d",{willReadFrequently:!0});if(!l)throw new Error("2D canvas context unavailable for DEM decode");l.drawImage(s,0,0);const f=l.getImageData(0,0,o,a);i({data:f.data,width:o,height:a})}catch(o){Xo.delete(n),r(o instanceof Error?o:new Error(String(o)))}},s.onerror=()=>{Xo.delete(n),r(new Error(`Failed to load elevation image: ${n}`))},s.src=n});return Xo.set(n,t),t}function hm(n,e,t,i,r){if(i==="terrarium")return n*256+e+t/256-32768;if(i==="mapbox")return-1e4+(n*65536+e*256+t)*.1;const s=(.299*n+.587*e+.114*t)/255;return r[0]+s*(r[1]-r[0])}function pm(n,e,t){const i=2**t,r=Math.max(-85.0511,Math.min(85.0511,n)),s=(e+180)/360*i,o=r*Rt,a=(1-Math.log(Math.tan(o)+1/Math.cos(o))/Math.PI)/2*i;return[s,a]}function rw(n,e,t=1.15){const i=Math.max(.15,Math.cos(Math.max(-85,Math.min(85,n))*Rt)),r=Ol*i,s=Math.max(.85,Math.min(6,t)),o=Math.max(.25,e)*2e3/s,a=Math.round(Math.log2(Math.max(1,r/o)));return Math.max(2,Math.min(14,a))}function mm(n){const e=Math.max(.25,n.radiusKm??12);let t=n.zoom!==void 0?Math.max(2,Math.min(14,Math.round(n.zoom))):rw(n.lat,e,n.tiles??1.2);const i=Math.max(.15,Math.cos(Math.max(-85,Math.min(85,n.lat))*Rt));for(;t>2;){const l=2**t,f=Ol*i/l;if(e*2e3/f<=Fl-1)break;t--}const r=2**t,s=Ol*i/r,o=e*1e3/s,[a,c]=pm(n.lat,n.lng,t);return{radiusKm:e,zoom:t,n:r,halfTiles:o,cx:a,cy:c}}async function gm(n,e){const{zoom:t,n:i,halfTiles:r,cx:s,cy:o}=mm(n),a=n.tileUrl??fm,c=n.encoding??"terrarium",l=Math.floor(s-r),f=Math.floor(s+r),h=Math.max(0,Math.floor(o-r)),d=Math.min(i-1,Math.floor(o+r)),p=new Map,g=[];for(let G=h;G<=d;G++)for(let z=l;z<=f;z++){const Y=(z%i+i)%i,K=a.replace("{z}",String(t)).replace("{x}",String(Y)).replace("{y}",String(G)),k=`${z},${G}`;g.push(dm(K).then(J=>{p.set(k,J)}))}await Promise.all(g);const _=p.values().next().value,m=_?.width??256,u=_?.height??256,v=p.size,y=e??Math.min(256,Math.max(128,Math.round(Math.max(f-l+1,d-h+1)*96))),x=(G,z)=>{const Y=Math.floor(G/m),K=Math.floor(z/u),k=Math.max(l,Math.min(f,Y)),J=Math.max(h,Math.min(d,K)),R=p.get(`${k},${J}`);if(!R)return 0;const W=Y<l?0:Y>f?m-1:(G%m+m)%m,ce=((K<h?0:K>d?u-1:(z%u+u)%u)*R.width+W)*4;return hm(R.data[ce],R.data[ce+1],R.data[ce+2],c,[0,1e3])},D=(G,z)=>{const Y=G*m-.5,K=z*u-.5,k=Math.floor(Y),J=Math.floor(K),R=Y-k,W=K-J,se=x(k,J),ce=x(k+1,J),Ue=x(k,J+1),Ge=x(k+1,J+1);return se+(ce-se)*R+(Ue-se)*W+(se-ce-Ue+Ge)*R*W},T=new Array(y);let A=1/0,C=-1/0;const b=s-r,S=o-r,L=r*2;for(let G=0;G<y;G++){const z=new Array(y),Y=S+G/(y-1)*L;for(let K=0;K<y;K++){const k=b+K/(y-1)*L,J=D(k,Y);z[K]=J,J<A&&(A=J),J>C&&(C=J)}T[G]=z}return{data:T,range:[Math.round(A),Math.round(C)],zoom:t,tileCount:v}}async function kl(n,e=128){const t=await dm(n.src),i=n.encoding??"grayscale",r=n.range??[0,1e3],s=new Array(e);let o=1/0,a=-1/0;for(let c=0;c<e;c++){const l=new Array(e),f=c/(e-1)*(t.height-1),h=Math.floor(f),d=Math.min(t.height-1,h+1),p=f-h;for(let g=0;g<e;g++){const _=g/(e-1)*(t.width-1),m=Math.floor(_),u=Math.min(t.width-1,m+1),v=_-m,y=(b,S)=>{const L=(S*t.width+b)*4;return hm(t.data[L],t.data[L+1],t.data[L+2],i,r)},x=y(m,h),D=y(u,h),T=y(m,d),A=y(u,d),C=x+(D-x)*v+(T-x)*p+(x-D-T+A)*v*p;l[g]=C,C<o&&(o=C),C>a&&(a=C)}s[c]=l}return{data:s,range:i==="grayscale"?r:[Math.round(o),Math.round(a)]}}function sw(n,e,t){const i=n.length,r=i>0?n[0].length:0;if(i<2||r<2)return Array.from({length:e},()=>Array.from({length:t},()=>0));if(i===e&&r===t)return n;const s=new Array(e);for(let o=0;o<e;o++){const a=o/(e-1)*(i-1),c=Math.floor(a),l=Math.min(i-1,c+1),f=a-c,h=new Array(t);for(let d=0;d<t;d++){const p=d/(t-1)*(r-1),g=Math.floor(p),_=Math.min(r-1,g+1),m=p-g,u=n[c][g],v=n[c][_],y=n[l][g],x=n[l][_];h[d]=u+(v-u)*m+(y-u)*f+(u-v-y+x)*m*f}s[o]=h}return s}function vm(n,e){const t=n.length,i=t>0?Math.max(...n.map(T=>T.length),0):0;if(t===0||i===0)return{data:[[0,0],[0,0]],range:e?.range??[0,500],cols:1,rows:1,aspect:1};let r=0,s=0;for(let T=0;T<t;T++){for(let A=0;A<n[T].length;A++){const C=n[T][A];if(C&&C.length>=2&&C[0].length>=2){r=C.length,s=C[0].length;break}}if(r>0)break}const o=Math.max(t,i),a=Math.max(24,Math.min(128,Math.floor(384/o))),c=e?.tileResolution?Math.max(8,Math.min(128,Math.round(e.tileResolution))):Math.max(8,Math.min(a,r||a)),l=e?.tileResolution?Math.max(8,Math.min(128,Math.round(e.tileResolution))):Math.max(8,Math.min(a,s||a)),f=c-1,h=l-1,d=t*f+1,p=i*h+1,g=new Float64Array(d*p),_=new Uint8Array(d*p),m=[];for(let T=0;T<t;T++){const A=[];for(let C=0;C<i;C++){const b=n[T]?.[C],S=b&&b.length>=2?sw(b,c,l):null;if(A.push(S),!S)continue;const L=T*f,G=C*h;for(let z=0;z<c;z++){const Y=(L+z)*p,K=S[z];for(let k=0;k<l;k++){const J=Y+G+k,R=K[k];Number.isFinite(R)&&(g[J]+=R,_[J]+=1)}}}m.push(A)}const u=new Array(d);for(let T=0;T<d;T++){const A=new Array(p),C=T*p;for(let b=0;b<p;b++){const S=_[C+b];A[b]=S>0?g[C+b]/S:0}u[T]=A}const v=Math.max(0,Math.min(Math.floor(Math.min(f,h)/2),Math.round(e?.seamBlend??0)));if(v>0){for(let T=1;T<i;T++){const A=T*h;for(let C=0;C<d;C++){const b=m[Math.min(t-1,Math.floor(C/f))]?.[T-1],S=m[Math.min(t-1,Math.floor(C/f))]?.[T];if(!b||!S)continue;const L=C-Math.min(t-1,Math.floor(C/f))*f,G=b[L][l-1],Y=(S[L][0]-G)*.5;for(let K=1;K<=v;K++){const k=.5*(1+Math.cos(Math.PI*K/(v+1)));u[C][A-K]+=Y*k,u[C][A+K]-=Y*k}}}for(let T=1;T<t;T++){const A=T*f;for(let C=0;C<p;C++){const b=Math.min(i-1,Math.floor(C/h)),S=m[T-1]?.[b],L=m[T]?.[b];if(!S||!L)continue;const G=C-b*h,z=S[c-1][G],K=(L[0][G]-z)*.5;for(let k=1;k<=v;k++){const J=.5*(1+Math.cos(Math.PI*k/(v+1)));u[A-k][C]+=K*J,u[A+k][C]-=K*J}}}}let y=1/0,x=-1/0;for(let T=0;T<d;T++){const A=u[T];for(let C=0;C<p;C++){const b=A[C];b<y&&(y=b),b>x&&(x=b)}}const D=e?.range??[Math.round(Number.isFinite(y)?y:0),Math.round(Number.isFinite(x)?x:500)];return{data:u,range:D,cols:i,rows:t,aspect:i/t}}function bu(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&!("type"in n)&&typeof n.z=="number"&&typeof n.x=="number"&&typeof n.y=="number"}function Eu(n){if(!Array.isArray(n.tiles)||n.tiles.length===0)return[];if(Array.isArray(n.tiles[0])&&typeof n.tiles[0][0]!="number")return n.tiles;const e=n.tiles;if(n.cols===void 0&&e.every(s=>bu(s))){const s=e;let o=1/0,a=-1/0,c=1/0,l=-1/0;for(const p of s)p.x<o&&(o=p.x),p.x>a&&(a=p.x),p.y<c&&(c=p.y),p.y>l&&(l=p.y);const f=Math.min(Fl,a-o+1),h=Math.min(Fl,l-c+1),d=Array.from({length:h},()=>Array.from({length:f},()=>null));for(const p of s){const g=p.y-c,_=p.x-o;g>=0&&g<h&&_>=0&&_<f&&(d[g][_]=p)}return d}const t=Math.max(1,Math.round(n.cols??Math.ceil(Math.sqrt(e.length)))),i=Math.ceil(e.length/t),r=[];for(let s=0;s<i;s++){const o=[];for(let a=0;a<t;a++)o.push(e[s*t+a]??null);r.push(o)}return r}function _m(n){return n?bu(n)||wu(n)||Tu(n):!1}async function ow(n){const e=Eu(n),t=e.length,i=t>0?Math.max(...e.map(a=>a.length),0):0,r=Math.max(1,t,i),s=Math.max(24,Math.min(128,Math.round(n.tileResolution??Math.floor(320/r)))),o=await Promise.all(e.map(a=>Promise.all(a.map(async c=>{if(!c)return null;if(bu(c)){const f=(c.tileUrl??fm).replace("{z}",String(c.z)).replace("{x}",String(c.x)).replace("{y}",String(c.y));return(await kl({src:f,encoding:c.encoding??"terrarium"},s)).data}return wu(c)?(await gm(c,s)).data:Tu(c)?(await kl(c,s)).data:Ma(c)?Os(c,s).data:Array.isArray(c)?c:Bl(c)?c.data:typeof c=="function"?Os({type:"custom",sample:c},s).data:null}))));return vm(o,{range:n.range,tileResolution:n.tileResolution,seamBlend:n.seamBlend})}function Rs(n,e,t=1,i){const r=n.length,s=r>0?n[0].length:0;if(r<2||s<2)return{normAt:()=>0,valueAt:()=>0,range:e??[0,500],isFlat:!0,aspect:1};let o=1/0,a=-1/0;for(let _=0;_<r;_++)for(let m=0;m<s;m++){const u=n[_][m];Number.isFinite(u)&&(u<o&&(o=u),u>a&&(a=u))}Number.isFinite(o)||(o=0,a=0);const c=a-o,l=e??[Math.round(o),Math.round(a)],f=e?Math.min(e[0],o):o,h=e?Math.max(e[1],a):a,d=Math.max(t,h-f),p=c<Math.min(t,.001),g=(_,m)=>{const u=Math.max(0,Math.min(1,(_+1)*.5))*(s-1),v=Math.max(0,Math.min(1,(m+1)*.5))*(r-1),y=Math.floor(u),x=Math.floor(v),D=Math.min(s-1,y+1),T=Math.min(r-1,x+1),A=u-y,C=v-x,b=n[x][y],S=n[x][D],L=n[T][y],G=n[T][D];return b+(S-b)*A+(L-b)*C+(b-S-L+G)*A*C};return{valueAt:g,normAt:(_,m)=>Math.max(0,(g(_,m)-f)/d),range:l,isFlat:p,aspect:i??s/r}}function aw(n,e){let t=1/0,i=-1/0;for(let c=0;c<=16;c++){const l=c/16*2-1;for(let f=0;f<=16;f++){const h=f/16*2-1,d=n(h,l);Number.isFinite(d)&&(d<t&&(t=d),d>i&&(i=d))}}Number.isFinite(t)||(t=0,i=0);const r=i-t,s=r<1e-4,o=i<=1.25&&t>=-.25&&e!==void 0,a=e??(o?[0,1e3]:[Math.round(t),Math.round(i||500)]);return{isFlat:s,range:a,normAt:(c,l)=>{const f=n(c,l);return!Number.isFinite(f)||s?0:o?Math.max(0,f):(f-t)/Math.max(1e-4,r)},valueAt:(c,l)=>{const f=n(c,l);return Number.isFinite(f)?o?a[0]+f*(a[1]-a[0]):f:a[0]}}}function wu(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="geo"}function xm(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="tiles"}function Ma(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="custom"}function Tu(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="heightmap"}function Bl(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)&&"type"in n&&n.type==="grid"}function Yo(n,e,t){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return i=(i^i>>>13)>>>0,i=Math.imul(i,1274126177)>>>0,((i^i>>>16)>>>0)/4294967295}function Mm(n,e,t){const i=Math.floor(n),r=Math.floor(e),s=n-i,o=e-r,a=s*s*(3-2*s),c=o*o*(3-2*o),l=Yo(i,r,t),f=Yo(i+1,r,t),h=Yo(i,r+1,t),d=Yo(i+1,r+1,t);return l+(f-l)*a+(h-l)*c+(l-f-h+d)*a*c}function Lc(n,e,t,i){let r=0,s=.5,o=1,a=0;for(let c=0;c<i;c++)r+=s*Mm(n*o,e*o,t+c*31),a+=s,o*=2.04,s*=.5;return a>0?r/a:0}function cw(n,e,t,i){let r=0,s=.55,o=1.15,a=1,c=0;for(let l=0;l<i;l++){const f=Mm(n*o,e*o,t+l*53)*2-1;let h=1-Math.abs(f);h*=h*a,a=Math.max(.15,Math.min(1,h*1.85)),r+=h*s,c+=s,o*=2.12,s*=.48}return c>0?r/c:0}function Os(n,e=128){if(n.data&&n.data.length>0){let g=1/0,_=-1/0;for(const u of n.data)for(const v of u)Number.isFinite(v)&&(v<g&&(g=v),v>_&&(_=v));const m=n.range??[Math.round(Number.isFinite(g)?g:0),Math.round(Number.isFinite(_)?_:1e3)];return{data:n.data,range:m}}const[t,i]=n.range??[0,1600],r=Math.max(1,i-t);if(n.sample){const g=[];let _=1/0,m=-1/0;for(let v=0;v<e;v++){const y=v/(e-1)*2-1,x=[];for(let D=0;D<e;D++){const T=D/(e-1)*2-1,A=n.sample(T,y),C=Number.isFinite(A)?A:t;C<_&&(_=C),C>m&&(m=C),x.push(C)}g.push(x)}const u=n.range??[Math.round(_),Math.round(m||i)];return{data:g,range:u}}const s=Math.round(n.seed??1),o=Math.max(0,Math.min(1,n.roughness??.48)),a=Math.max(1,Math.min(6,Math.round(n.octaves??5))),c=n.features??[],l=c.length>0,f=[];let h=1/0,d=-1/0;for(let g=0;g<e;g++){const _=g/(e-1)*2-1,m=[];for(let u=0;u<e;u++){const v=u/(e-1)*2-1,y=(Lc(v*1.9+3.1,_*1.9-1.7,s+17,3)-.5)*.42,x=(Lc(v*1.9-2.4,_*1.9+4.3,s+41,3)-.5)*.42,D=cw((v+y)*2.15,(_+x)*2.15,s,a),T=Lc((v+y*.5)*1.3,(_+x*.5)*1.3,s+97,3);let A=l?(.14+D*.46+T*.16)*(.35+o*.9):D*(.55+o*.45)+T*.25;for(let b=0;b<c.length;b++){const S=c[b],L=v-S.x,G=_-S.z,z=Math.max(.05,S.radius??.35),Y=Math.abs(S.height)<=1.5?S.height:S.height/r,K=1+(T-.5)*.24*o;if(S.kind==="caldera"){const k=Math.hypot(L,G)/(z*K),J=Math.max(.12,Math.min(.75,S.rim??.32)),R=Math.exp(-Math.pow((k-1)/J,2)),W=Math.exp(-Math.pow(k/.62,2.4)),se=Math.exp(-Math.pow(Math.max(0,k-1)/.95,1.5))*.42;A+=Y*(R*.95+se-W*.52)}else if(S.kind==="ridge"){const k=(S.angle??0)*Rt,J=Math.cos(k),R=Math.sin(k),W=L*J+G*R,se=-L*R+G*J,ce=Math.max(1.2,S.aspect??2.8),Ue=W/(z*ce),Ge=se/(z*.48*K),Q=Math.exp(-Math.pow(Math.abs(Ge),1.25))*Math.exp(-Ue*Ue*1.15);A+=Y*Q*(.78+.36*D)}else if(S.kind==="peak"){const k=Math.hypot(L,G)/(z*K),J=Math.exp(-Math.pow(k,1.35));A+=Y*J*(.82+.3*D)}else if(S.kind==="basin"){const k=Math.hypot(L,G)/(z*K);A-=Math.abs(Y)*Math.exp(-Math.pow(k,2.1))}else{const k=Math.hypot(L,G)/(z*K),J=Math.max(0,Math.min(1,(k-.62)/.38)),R=1-J*J*(3-2*J);A+=Y*R}}const C=A;C<h&&(h=C),C>d&&(d=C),m.push(C)}f.push(m)}const p=Math.max(1e-4,d-h);for(let g=0;g<e;g++){const _=f[g];for(let m=0;m<e;m++)_[m]=t+(_[m]-h)/p*r}return{data:f,range:[t,i]}}function hh(n,e){if(n==="flat")return{normAt:()=>0,valueAt:()=>0,range:e??[0,500],isFlat:!0,aspect:1};if(xm(n)){const t=Eu(n);if(!t.some(r=>r.some(s=>_m(s)))&&t.length>0){const r=Math.max(1,t.length,t[0]?.length??1),s=Math.max(24,Math.min(128,Math.round(n.tileResolution??Math.floor(320/r)))),o=t.map(c=>c.map(l=>l?Ma(l)?Os(l,s).data:Array.isArray(l)?l:Bl(l)?l.data:typeof l=="function"?Os({type:"custom",sample:l},s).data:null:null)),a=vm(o,{range:e??n.range,tileResolution:n.tileResolution,seamBlend:n.seamBlend});return Rs(a.data,e??a.range,1e-4,a.aspect)}return{normAt:()=>0,valueAt:()=>0,range:e??n.range??[0,1e3],isFlat:!0,aspect:1}}if(Ma(n)){const t=Os(n,128);return Rs(t.data,e??t.range,15,1)}return typeof n=="function"?aw(n,e):Array.isArray(n)?Rs(n,e,1e-4):Bl(n)?Rs(n.data,e??n.range,1e-4):{normAt:()=>0,valueAt:()=>0,range:e??[0,1e3],isFlat:!0,aspect:1}}function Ur(n,e,t,i=1){if(i<=1e-4)return 0;let r=0;for(let s=0;s<t.length;s++){const o=t[s],a=o.amplitude*i;if(a<=1e-4)continue;const c=Math.max(.12,o.radiusWorld),l=Math.max(.45,Math.min(1.4,o.sharpness)),f=n-o.wx,h=e-o.wz,d=Math.hypot(f*2.25,h*1.15);let p=Math.exp(-Math.pow(d/(c*.22),l));if(p+=.12*Math.exp(-Math.hypot(f,h)/(c*.78)),o.harmonics>.5){const g=Math.hypot((f+c*.34)*2.25,(h-c*.24)*1.35),_=Math.hypot((f-c*.3)*2.25,(h-c*.14)*1.35),m=Math.hypot((f+c*.18)*2.15,(h+c*.26)*1.35),u=Math.hypot((f-c*.46)*2.1,(h+c*.12)*1.35);p+=.54*Math.exp(-Math.pow(g/(c*.15),l)),p+=.44*Math.exp(-Math.pow(_/(c*.14),l)),p+=.34*Math.exp(-Math.pow(m/(c*.14),l)),p+=.22*Math.exp(-Math.pow(u/(c*.13),l))}r+=a*p}return r}function lw(n){if(n<=0)return 0;if(n<.045)return .14*(n/.045);if(n<.135){const e=(n-.045)/.09;return .14+.8*(1-(1-e)*(1-e))}return n<.195?.94+.06*((n-.135)/.06):1}function At(n,e){const t=Number.parseInt(e.slice(1),16);return n.set((t>>16&255)/255,(t>>8&255)/255,(t&255)/255)}const uw={original:{bg:"#24272d",floorTint:"#283a4a",lineLow:"#268bd2",lineHigh:"#93a1a1",lineMajor:"#2aa198",gridMajor:"#586e75",gridTick:"#93a1a1",frame:"#859900",heatLow:"#24272d",heatMid:"#b58900",heatHigh:"#dc322f",stackGrid:"#839496",carto:{bedDark:"#24272d",bedMid:"#283a4a",bedBright:"#268bd2",lineMicro:"#586e75",linePrimary:"#268bd2",lineIndex:"#93a1a1",lineVein:"#2aa198",glow:"#1f4a6b",regTick:"#93a1a1",grainTint:[.15,.55,.82],params:[1,1,.05,0]},tones:{red:"#dc322f",blue:"#268bd2",yellow:"#b58900",amber:"#b58900",mint:"#2aa198",orange:"#cb4b16",violet:"#6c71c4",magenta:"#d33682"}},modern:{bg:"#121215",floorTint:"#141d36",lineLow:"#3a66cc",lineHigh:"#6da0ff",lineMajor:"#5e92ff",gridMajor:"#2e4680",gridTick:"#d5b465",frame:"#4b6cb8",heatLow:"#291810",heatMid:"#a85624",heatHigh:"#e3be68",stackGrid:"#c7b17b",carto:{bedDark:"#070a14",bedMid:"#0d1834",bedBright:"#182f6b",lineMicro:"#21418f",linePrimary:"#3162db",lineIndex:"#5e92ff",lineVein:"#294fb0",glow:"#183a94",regTick:"#d5b465",grainTint:[.35,.58,1],params:[.68,.38,.02,0]},tones:{red:"#e84125",blue:"#4f7bf5",yellow:"#e8c44a",amber:"#d5b465",mint:"#74c9a0",orange:"#e8873a",violet:"#8f86e8",magenta:"#e05fa8"}},mono:{bg:"#121212",floorTint:"#1e1e1e",lineLow:"#7c7c7c",lineHigh:"#f4f4f5",lineMajor:"#d4d4d4",gridMajor:"#636363",gridTick:"#e5e5e5",frame:"#737373",heatLow:"#1e1e1e",heatMid:"#666666",heatHigh:"#ececec",stackGrid:"#bcbcbc",carto:{bedDark:"#0b0b0c",bedMid:"#1e1e20",bedBright:"#4e4e52",lineMicro:"#59595e",linePrimary:"#b4b4b8",lineIndex:"#f4f4f6",lineVein:"#cfcfd4",glow:"#38383c",regTick:"#e5e5e5",grainTint:[1,1,1],params:[.72,.42,.024,0]},tones:{red:"#ffffff",blue:"#b8b8b8",yellow:"#dcdcdc",amber:"#cccccc",mint:"#a3a3a3",orange:"#bdbdbd",violet:"#8f8f8f",magenta:"#b0b0b0"}}},Nr={"3d":{pitch:38,dist:6.4,targetY:.25},top:{pitch:88.5,dist:6.2,targetY:0},low:{pitch:22,dist:5.6,targetY:.35},stack:{pitch:24,dist:11.4,targetY:1.75}},fw=`
  attribute float aNormH;
  varying vec3 vWorldPos;
  varying float vNormH;
  varying float vSpikeH;

  uniform float uReliefScale;
  uniform int uSpikeCount;
  uniform vec4 uSpikePos[${qr}];    // x, z, amplitude, radiusWorld
  uniform vec4 uSpikeParams[${qr}]; // sharpness, harmonics, pad, pad
  uniform float uSpikeBlend;

  void main() {
    vec3 pos = position;
    float baseY = aNormH * uReliefScale;

    float spikeY = 0.0;
    if (uSpikeBlend > 0.0005) {
      for (int i = 0; i < ${qr}; i++) {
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
`,dw=`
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
  uniform vec4 uZoneStyle[${Ui}];    // r, g, b, opacity
  uniform float uZoneContour[${Ui}]; // 1.0 = contour-aware, 0.0 = strict geometric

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

      for (int i = 0; i < ${Ui}; i++) {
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
`,hw=`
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
`,pw=`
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
`;function ph(n,e){const t=n>=0?"N":"S",i=e>=0?"E":"W";return`${Math.abs(n).toFixed(2)}°${t} ${Math.abs(e).toFixed(2)}°${i}`}function mw(n){if(n==="diamond"){const t=new Fs(.22,0);return t.scale(.82,1.4,.82),{edges:new Go(t),core:t}}if(n==="ring"){const t=new Su(.22,.024,6,20);return{edges:new Go(t),core:t}}if(n==="pin"){const t=new Fs(.11,0);return{edges:new Go(t),core:t}}const e=new Fs(.28,0);return{edges:new Go(e),core:e}}function gw(n,e){const t=[],r=a=>{for(let c=0;c<24;c++){const l=c/24*Math.PI*2,f=(c+1)/24*Math.PI*2;t.push(Math.cos(l)*a,0,Math.sin(l)*a,Math.cos(f)*a,0,Math.sin(f)*a)}};r(n),e&&r(n*.5);const s=n*1.4;t.push(-s,0,0,s,0,0,0,0,-s,0,0,s);const o=new rn;return o.setAttribute("position",new Ut(t,3)),o}function vw(n,e,t,i){const r=[],s=Math.max(.5,i-t);r.push(n,t,e,n,i,e);const o=20;for(let c=0;c<=o;c++){const l=t+c/o*s,f=c%4===0,h=f?.24:.095,d=f?.07:0;r.push(n-d,l,e,n+h,l,e),f&&r.push(n,l+.018,e,n+h,l+.018,e)}r.push(n-.09,t-.04,e,n+.14,t-.04,e),r.push(n,t-.04,e,n+.14,t+.07,e),r.push(n+.14,t-.04,e,n+.14,t+.07,e);const a=new rn;return a.setAttribute("position",new Ut(r,3)),a}function _w(n,e,t){const i=t.length;let r=1/0,s=!1;for(let a=0,c=i-1;a<i;c=a++){const l=t[a][0],f=t[a][1],h=t[c][0],d=t[c][1];f>e!=d>e&&n<(h-l)*(e-f)/(d-f)+l&&(s=!s);const p=h-l,g=d-f,_=n-l,m=e-f,u=p*p+g*g,v=u>1e-10?Math.max(0,Math.min(1,(_*p+m*g)/u)):0,y=_-p*v,x=m-g*v,D=y*y+x*x;D<r&&(r=D)}const o=Math.sqrt(r);return s?-o:o}function xw(n,e,t,i,r,s,o){const a=n-t,c=e-i,l=Math.hypot(a,c),h=(Math.atan2(c,a)/(Math.PI*2)%1+1)%1,d=Math.floor(h*s),p=Math.sin(d*12.9898+o*78.233)*43758.5453,g=p-Math.floor(p),_=r*(.76+.3*g);return l-_}function Mw(n,e,t,i=ti){const r=Cd.toHalfFloat(2);e.fill(r),t.fill(r);const s=Math.min(Ui,n.length);if(s!==0)for(let o=0;o<s;o++){const a=n[o],c=o<4?e:t,l=o<4?o:o-4,f=a.cornerRadius;for(let h=0;h<i;h++){const d=(h+.5)/i*2-1,p=h*i*4;for(let g=0;g<i;g++){const _=(g+.5)/i*2-1;let m;a.kind==="polygon"&&a.polyPts&&a.polyPts.length>=3?m=_w(_,d,a.polyPts)-f:a.kind==="radial"?m=xw(_,d,a.px,a.pz,a.rad,a.sectors,a.seed):m=Math.hypot(_-a.px,d-a.pz)-a.rad,c[p+g*4+l]=Cd.toHalfFloat(m)}}}}function mh(){return oe.jsx("svg",{width:"13",height:"13",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:oe.jsx("path",{d:"M2 5.5V2H5.5M8.5 2H12V5.5M12 8.5V12H8.5M5.5 12H2V8.5",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"square"})})}function gh(){return oe.jsx("svg",{width:"13",height:"13",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:oe.jsx("path",{d:"M5.5 2V5.5H2M12 5.5H8.5V2M8.5 12V8.5H12M2 8.5H5.5V12",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"square"})})}function yw({surface:n,elevationRange:e,unit:t="M",resolution:i=196,contourLevels:r=22,wheelZoom:s=!1,controlsPortal:o=null,step:a,relief:c=1,waterLevel:l,spikes:f=[],zones:h=[],showZones:d=!0,markers:p=[],showMarkers:g=!0,showLabels:_=!0,tooltip:m="hover",selectedMarkerId:u,defaultSelectedMarkerId:v,onSelectMarker:y,layers:x=[],layerGap:D=1.45,frame:T=!1,onSurfaceLoad:A,onSurfaceError:C,view:b,defaultView:S="3d",onViewChange:L,yaw:G=22,pitch:z,autoRotate:Y=!1,interactive:K=!0,header:k=!1,controls:J=!0,fullscreen:R=!0,fullscreenFooter:W,elevationRuler:se=!1,readouts:ce,telemetry:Ue=!1,footer:Ge,height:Q=520,ariaLabel:de="3D topographic elevation map",className:Fe}){const me=ew(),Ve=uw[me],O=ae.useMemo(()=>x.filter(P=>P.visible!==!1),[x]),te=O.length>0,[Se,he]=ae.useState(!1),[Oe,I]=ae.useState(S),Ce=b??Oe,Me=ae.useCallback(P=>{b===void 0&&I(P),L?.(P)},[b,L]),[Le,Re]=ae.useState(v!==void 0?v:void 0),[We,Pe]=ae.useState(null),w=ae.useMemo(()=>g?u!==void 0?u:Le===null?null:Le&&p.some(P=>P.id===Le)?Le:p.find(P=>P.locked)?.id??null:null,[g,u,Le,p]),M=ae.useMemo(()=>!g||m===!1?null:m==="hover"&&We&&p.some(P=>P.id===We)?We:w,[g,m,We,w,p]),V=ae.useCallback(P=>{u===void 0&&Re(P),y?.(P)},[u,y]),X=wu(n)?n:null,ee=Tu(n)?n:null,j=xm(n)?n:null,Te=ae.useMemo(()=>j?Eu(j).some(P=>P.some(ve=>_m(ve))):!1,[j]),pe=ae.useMemo(()=>{if(X)return`geo:${X.lat}:${X.lng}:${X.radiusKm??12}:${X.tiles??"auto"}:${X.zoom??"auto"}:${X.tileUrl??""}:${X.encoding??"terrarium"}`;if(ee)return`hm:${ee.src}:${ee.encoding??"grayscale"}:${ee.range?.join(",")??""}`;if(j&&Te)try{return`tiles:${JSON.stringify(j)}`}catch{return`tiles:${j.cols??"auto"}:${j.tileResolution??"auto"}:${j.seamBlend??0}`}return null},[X,ee,j,Te]),[_e,et]=ae.useState(null),[F,ne]=ae.useState("idle"),Ee=ae.useRef({onSurfaceLoad:A,onSurfaceError:C});ae.useEffect(()=>{Ee.current={onSurfaceLoad:A,onSurfaceError:C}}),ae.useEffect(()=>{if(!pe)return;let P=!1;queueMicrotask(()=>{P||ne("loading")});const ve=X?gm(X).then(re=>({data:re.data,range:re.range,aspect:1})):ee?kl(ee,128).then(re=>({data:re.data,range:re.range,aspect:1})):j&&Te?ow(j).then(re=>({data:re.data,range:re.range,aspect:re.aspect})):null;if(ve)return ve.then(re=>{P||(et({key:pe,data:re.data,range:re.range,aspect:re.aspect}),ne("idle"),Ee.current.onSurfaceLoad?.({min:re.range[0],max:re.range[1],width:re.data[0]?.length??0,height:re.data.length}))}).catch(re=>{P||(ne("error"),Ee.current.onSurfaceError?.(re instanceof Error?re:new Error(String(re))))}),()=>{P=!0}},[pe]);const Ae=ae.useMemo(()=>{if(n==="flat"){const P=p.reduce((re,De)=>Math.max(re,De.altitude??0),0),ve=P>0?Math.max(100,Math.ceil(P*1.4/50)*50):500;return{normAt:()=>0,valueAt:()=>0,range:e??[0,ve],isFlat:!0,aspect:1}}return pe&&_e&&_e.key===pe?Rs(_e.data,e??_e.range,X?25:1,_e.aspect):hh(n,e)},[n,e,pe,_e,X,p]),[we,Ke]=ae.useMemo(()=>iw(Ae.aspect),[Ae.aspect]),Ze=Ma(n)?n:null,vt=Ze?Math.max(.5,Ze.radiusKm??12):null;ae.useEffect(()=>{if(pe)return;const[P,ve]=Ae.range;Ee.current.onSurfaceLoad?.({min:P,max:ve,width:128,height:128})},[pe,Ae]);const N=ae.useMemo(()=>{if(!X)return null;const P=mm(X);return{radiusKm:P.radiusKm,toPlaneXZ:(ve,re)=>{const[De,ot]=pm(ve,re,P.zoom);return[(De-P.cx)/P.halfTiles,(ot-P.cy)/P.halfTiles]},kmToPlaneRadius:ve=>ve/P.radiusKm}},[X]),ge=ae.useMemo(()=>p.map(P=>{if(N&&P.lat!==void 0&&P.lng!==void 0){const[ve,re]=N.toPlaneXZ(P.lat,P.lng);return{...P,px:ve,pz:re}}return{...P,px:P.x??0,pz:P.z??0}}),[p,N]),Z=ae.useMemo(()=>f.slice(0,qr).map(P=>{let ve=P.x??0,re=P.z??0;return N&&P.lat!==void 0&&P.lng!==void 0&&([ve,re]=N.toPlaneXZ(P.lat,P.lng)),{wx:ve*we,wz:re*Ke,amplitude:P.amplitude??1.35,radiusWorld:(P.radius??.24)*Math.min(we,Ke),sharpness:P.sharpness??.78,harmonics:P.harmonics!==!1?1:0,gauge:P.gauge!==!1,label:P.label,tone:P.tone??"red"}}),[f,N,we,Ke]),ie=ae.useMemo(()=>d?h.slice(0,Ui).map((P,ve)=>{const re=P.id??`zone-${ve}`;if(Array.isArray(P.points)&&P.points.length>=3&&P.points){const ft=P.points.map(_t=>Array.isArray(_t)?_t:N&&_t.lat!==void 0&&_t.lng!==void 0?N.toPlaneXZ(_t.lat,_t.lng):[_t.x??0,_t.z??0]);let Lt=0,Jt=0;for(const[_t,qt]of ft)Lt+=_t,Jt+=qt;return Lt/=ft.length,Jt/=ft.length,{key:re,label:P.label,kind:"polygon",px:Lt,pz:Jt,rad:0,polyPts:ft,cornerRadius:Math.max(0,P.cornerRadius??.02),sectors:P.sectors??12,contourAware:P.contourAware!==!1,opacity:P.opacity??.34,tone:P.tone,color:P.color,seed:ve+1}}let ot=P.x??0,Qe=P.z??0,$e=P.radius??.34;return N&&P.lat!==void 0&&P.lng!==void 0&&([ot,Qe]=N.toPlaneXZ(P.lat,P.lng)),N&&P.radiusKm!==void 0?$e=N.kmToPlaneRadius(P.radiusKm):vt!==null&&P.radiusKm!==void 0&&($e=P.radiusKm/vt),{key:re,label:P.label,kind:P.shape==="radial"?"radial":"circle",px:ot,pz:Qe,rad:$e,polyPts:null,cornerRadius:0,sectors:P.sectors??12,contourAware:P.contourAware!==!1,opacity:P.opacity??.34,tone:P.tone,color:P.color,seed:ve+1}}):[],[h,d,N,vt]),be=Math.max(48,Math.min(256,Math.round(i))),[xe,qe]=Ae.range,at=Math.max(1,qe-xe),Nt=ae.useCallback(P=>P/at*ei*c*1.15,[at,c]),ct=ae.useMemo(()=>l===void 0||Ae.isFlat?-1:Math.max(.002,Math.min(.95,(l-xe)/at)),[l,Ae.isFlat,xe,at]),sn=ae.useMemo(()=>a!==void 0&&a>0?Math.max(4,Math.min(64,at/a)):Math.max(4,Math.min(64,r)),[a,at,r]),{terrainPeakY:pn,basePeakCeiling:fr}=ae.useMemo(()=>{let P=0;if(!Ae.isFlat)for(let ot=0;ot<=28;ot++){const Qe=ot/28*2-1;for(let $e=0;$e<=28;$e++){const ft=$e/28*2-1,Lt=Ae.normAt(ft,Qe);Lt>P&&(P=Lt)}}const ve=P*ei*c;let re=ve;for(const De of Z){const Qe=Ae.normAt(De.wx/Tn,De.wz/Tn)*ei*c+Ur(De.wx,De.wz,[De],1)+(De.gauge?.14:0);Qe>re&&(re=Qe)}return{terrainPeakY:ve,basePeakCeiling:re}},[Ae,c,Z]),{resolvedLayerOffsets:dr,topLayerCeiling:Wt}=ae.useMemo(()=>{const P=Math.max(.9,.78+pn*.42),ve=Math.max(D,1.15+pn*.36),re=[];let De=fr,ot=fr;for(let Qe=0;Qe<O.length;Qe++){const $e=O[Qe],ft=$e.scale??($e.kind==="grid"?.9:1),Lt=Math.abs($e.tilt??0)*Rt,Jt=Tn*ft*Math.sin(Lt),_t=($e.relief??0)>0&&!Ae.isFlat?Math.max(.35,pn)*($e.relief??0):0,Kn=De+(Qe===0?P:ve)+Jt,Vi=$e.offsetY!==void 0?Math.max($e.offsetY,Kn):Kn;re.push(Vi);const Ei=Vi+Math.max(Jt*.65,_t);De=Ei,Ei>ot&&(ot=Ei)}return{resolvedLayerOffsets:re,topLayerCeiling:ot}},[O,fr,pn,D,Ae.isFlat]),[os,Js]=ae.useState(!1),zi=ae.useRef(null),Hi=ae.useRef(null),hr=ae.useRef(null),bi=ae.useRef(new Map),pr=ae.useRef(new Map),jn=ae.useRef(null),Qs=ae.useRef(null),eo=Math.max(Cs,Math.min(Wo,(z??Nr[Ce].pitch)*Rt)),it=ae.useRef({yaw:G*Rt,pitch:eo,dist:Nr[Ce].dist,targetX:0,targetY:Nr[Ce].targetY,targetZ:0,goalYaw:G*Rt,goalPitch:eo,goalDist:Nr[Ce].dist,goalTargetX:0,goalTargetY:Nr[Ce].targetY,goalTargetZ:0,dragging:!1,dragMode:"orbit",moved:!1,downX:0,downY:0,lastX:0,lastY:0});ae.useEffect(()=>{const P=Nr[Ce],ve=zi.current,re=ve?Math.max(.65,ve.clientWidth/Math.max(1,ve.clientHeight)):1.55,De=te&&Ce!=="top",ot=z!==void 0?z:te&&Ce==="3d"?26:P.pitch,Qe=Math.max(Cs,Math.min(Wo,ot*Rt)),$e=Ir(Qe,re,De,Wt,we,Ke);if(it.current.goalPitch=Qe,it.current.goalTargetX=0,it.current.goalTargetZ=0,Ce==="top")it.current.goalYaw=0,it.current.goalTargetY=0,it.current.goalDist=Math.max(mi,$e);else if(te&&(Ce==="stack"||Ce==="3d")){it.current.goalYaw=G*Rt,it.current.goalTargetY=Wt*(Ce==="stack"?.48:.44);const ft=Ce==="stack"?Math.max(P.dist,9.2+Wt*1.15):Math.max(9.8,8.2+Wt*1.08);it.current.goalDist=Math.max(mi,Math.min($e,ft))}else te&&Ce==="low"?(it.current.goalYaw=G*Rt,it.current.goalTargetY=Wt*.36,it.current.goalDist=Math.max(mi,Math.min($e,8.6+Wt*.96))):(it.current.goalYaw=G*Rt,it.current.goalTargetY=P.targetY,it.current.goalDist=Math.max(mi,Math.min($e,P.dist)))},[Ce,te,Wt,G,z,Se,we,Ke]);const E=k===!1&&(J||R),B=ae.useRef({activeSpikes:Z,wantActive:Z.length>0,phase:Z.length>0?"active":"idle",timer:Z.length>0?.5:0,blend:Z.length>0?1:0}),q=ae.useMemo(()=>Z.map(P=>`${P.wx.toFixed(2)},${P.wz.toFixed(2)},${P.amplitude}`).join("|"),[Z]),$=ae.useRef(q);ae.useEffect(()=>{const P=B.current,ve=$.current;$.current=q,Z.length>0?(P.activeSpikes=Z,P.wantActive=!0,(ve===""||ve!==q)&&(P.phase="erupting",P.timer=0,P.blend=0)):(P.wantActive=!1,P.blend>.001?(P.phase="retracting",P.timer=0):P.phase="idle")},[Z,q]);const U=ae.useRef({skin:Ve,effectiveContourLevels:sn,normalizedWaterLevel:ct,frame:T,autoRotate:Y,markers:ge,showMarkers:g,showLabels:_,spikes:Z,zones:ie,layers:O,hasLayers:te,topLayerCeiling:Wt,activeView:Ce,layerOffsets:dr,displayedMarkerId:M,pinnedMarkerId:w,elevMin:xe,elevMax:qe,elevSpan:at,resolvedSurface:Ae,halfW:we,halfD:Ke,relief:c,altToWorld:Nt,clampedRes:be,elevationRuler:se,hasTopRightChrome:E});ae.useEffect(()=>{U.current={skin:Ve,effectiveContourLevels:sn,normalizedWaterLevel:ct,frame:T,autoRotate:Y,markers:ge,showMarkers:g,showLabels:_,spikes:Z,zones:ie,layers:O,hasLayers:te,topLayerCeiling:Wt,activeView:Ce,layerOffsets:dr,displayedMarkerId:M,pinnedMarkerId:w,elevMin:xe,elevMax:qe,elevSpan:at,resolvedSurface:Ae,halfW:we,halfD:Ke,relief:c,altToWorld:Nt,clampedRes:be,elevationRuler:se,hasTopRightChrome:E}});const le=ae.useRef({w:1,h:1}),ue=ae.useRef({});ae.useEffect(()=>{const P=Hi.current,ve=zi.current;if(!P||!ve)return;let re;try{re=new jE({canvas:P,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch{queueMicrotask(()=>Js(!0));return}const De=Math.min(window.devicePixelRatio||1,2);re.setPixelRatio(De);const ot=Math.max(1,ve.clientWidth),Qe=Math.max(1,ve.clientHeight);le.current={w:ot,h:Qe},re.setSize(ot,Qe,!1);const $e=new $E,ft=new Un(um,ot/Qe,.1,120),Lt=new Uint16Array(ti*ti*4),Jt=new Uint16Array(ti*ti*4),_t=new sh(Lt,ti,ti,An,cr);_t.magFilter=_n,_t.minFilter=_n,_t.wrapS=qn,_t.wrapT=qn,_t.generateMipmaps=!1;const qt=new sh(Jt,ti,ti,An,cr);qt.magFilter=_n,qt.minFilter=_n,qt.wrapS=qn,qt.wrapT=qn,qt.generateMipmaps=!1;const Kn=Array.from({length:Ui},()=>new Et(1,0,0,.34)),Vi=Array.from({length:Ui},()=>1),Ei=Array.from({length:qr},()=>new Et),as=Array.from({length:qr},()=>new Et(.78,1,0,0)),mn=U.current.skin.carto,pt={uBg:{value:At(new H,U.current.skin.bg)},uFloorTint:{value:At(new H,U.current.skin.floorTint)},uLineLow:{value:new Ye(U.current.skin.lineLow)},uGridMajor:{value:new Ye(U.current.skin.gridMajor)},uGridTick:{value:new Ye(U.current.skin.gridTick)},uFrame:{value:new Ye(U.current.skin.frame)},uBedDark:{value:At(new H,mn.bedDark)},uBedMid:{value:At(new H,mn.bedMid)},uBedBright:{value:At(new H,mn.bedBright)},uLineMicro:{value:At(new H,mn.lineMicro)},uLinePrimary:{value:At(new H,mn.linePrimary)},uLineIndex:{value:At(new H,mn.lineIndex)},uLineVein:{value:At(new H,mn.lineVein)},uGlow:{value:At(new H,mn.glow)},uRegTick:{value:At(new H,mn.regTick)},uGrainTint:{value:new H(...mn.grainTint)},uCartoParams:{value:new Et(...mn.params)},uContourLevels:{value:U.current.effectiveContourLevels},uWaterLevel:{value:U.current.normalizedWaterLevel},uIsFlat:{value:U.current.resolvedSurface.isFlat?1:0},uShowFrame:{value:U.current.frame?1:0},uAlpha:{value:1},uPlaneHalf:{value:new gt(U.current.halfW,U.current.halfD)},uReliefScale:{value:ei*U.current.relief},uSpikeCount:{value:0},uSpikePos:{value:Ei},uSpikeParams:{value:as},uSpikeBlend:{value:B.current.blend},uZoneCount:{value:0},uZoneSdfA:{value:_t},uZoneSdfB:{value:qt},uZoneStyle:{value:Kn},uZoneContour:{value:Vi}},cs=new ii({vertexShader:fw,fragmentShader:dw,uniforms:pt,side:Yn}),si=new vi;$e.add(si);let Gi=[],oi=null;const Au=()=>{for(;si.children.length>0;)si.remove(si.children[0]);for(const Xe of Gi)Xe.dispose();Gi=[],oi=null},Cu=()=>{Au();const{clampedRes:Xe,resolvedSurface:yt,halfW:wt,halfD:fe,relief:Ft,frame:Ot,skin:on}=U.current,an=wt*2,cn=fe*2,Sn=yt.isFlat&&U.current.spikes.length===0,Zn=Sn?1:Math.max(24,Math.round(Xe*(wt/Tn))),wi=Sn?1:Math.max(24,Math.round(Xe*(fe/Tn))),Ie=new ts(an,cn,Zn,wi);Ie.rotateX(-Math.PI/2);const mt=Ie.attributes.position,Ct=new Float32Array(mt.count);for(let kt=0;kt<mt.count;kt++){const ln=mt.getX(kt),jt=mt.getZ(kt);Ct[kt]=yt.normAt(ln/wt,jt/fe)}if(Ie.setAttribute("aNormH",new On(Ct,1)),si.add(new Fn(Ie,cs)),Gi.push(Ie),pt.uIsFlat.value=yt.isFlat?1:0,pt.uReliefScale.value=ei*Ft,pt.uShowFrame.value=Ot?1:0,pt.uPlaneHalf.value.set(wt,fe),Ot){const ln=[[-wt,-fe],[wt,-fe],[wt,fe],[-wt,fe]],jt=[];for(let zn=0;zn<4;zn++){const[un,Xt]=ln[zn],[bn,Rn]=ln[(zn+1)%4];jt.push(un,-.04,Xt,bn,-.04,Rn);const Pn=yt.normAt(un/wt,Xt/fe)*ei*Ft;Pn>.05&&jt.push(un,-.04,Xt,un,Pn,Xt)}const gn=new rn;gn.setAttribute("position",new Ut(jt,3)),oi=new zr({color:new Ye(on.frame),transparent:!0,opacity:.52}),si.add(new bs(gn,oi)),Gi.push(gn,oi)}},mr=new vi;$e.add(mr);let to=[];const Ru=()=>{for(;mr.children.length>0;)mr.remove(mr.children[0]);for(const Xe of to)Xe.dispose();to=[]},Pu=()=>{Ru();const{layers:Xe,layerOffsets:yt,resolvedSurface:wt,halfW:fe,halfD:Ft,skin:Ot}=U.current;if(Xe.length===0)return;let on=0;Xe.forEach((Ie,mt)=>{const Ct=yt[mt]??1.85+mt*1.45;Ct>on&&(on=Ct);const kt=Ie.kind==="heatmap"?0:Ie.kind==="grid"?1:2,ln=Ie.surface?hh(Ie.surface):wt,jt=Ie.scale??(Ie.kind==="grid"?.9:1),gn=Ie.relief??0,zn=Ie.kind==="grid"&&gn===0?2:84,un=fe*2*jt,Xt=Ft*2*jt,bn=new ts(un,Xt,zn,zn);bn.rotateX(-Math.PI/2);const Rn=bn.attributes.position,Pn=new Float32Array(Rn.count);for(let St=0;St<Rn.count;St++){const fs=Rn.getX(St),Bt=Rn.getZ(St),ds=ln.normAt(fs/(un/2),Bt/(Xt/2));Pn[St]=ds,gn>0&&Rn.setY(St,ds*gn)}bn.setAttribute("aNormH",new On(Pn,1));let st=new Ye(Ot.heatLow),Qt=new Ye(Ot.heatMid),en=new Ye(Ot.heatHigh);if(Ie.color){const St=new Ye(Ie.color);st=St.clone().multiplyScalar(.24),Qt=St.clone(),en=St.clone().offsetHSL(0,0,.18)}else if(Ie.kind==="grid"){const St=Ie.tone?Ot.tones[Ie.tone]:Ot.stackGrid;st=new Ye(St),Qt=new Ye(St),en=new Ye(St).offsetHSL(0,0,.14)}else if(Ie.kind!=="heatmap"){const St=Ie.tone?Ot.tones[Ie.tone]:Ot.lineMajor;st=new Ye(St).multiplyScalar(.45),Qt=new Ye(St),en=new Ye(St).offsetHSL(0,0,.15)}else if(Ie.tone&&Ie.tone!=="amber"){const St=new Ye(Ot.tones[Ie.tone]);st=St.clone().multiplyScalar(.18),Qt=St.clone().multiplyScalar(.75),en=St.clone().offsetHSL(0,0,.22)}const Jn=Ie.kind==="grid"?8:Ie.kind==="heatmap"?18:16,Yi=new ii({vertexShader:hw,fragmentShader:pw,transparent:!0,depthWrite:!1,side:Yn,uniforms:{uLayerKind:{value:kt},uColLow:{value:st},uColMid:{value:Qt},uColHigh:{value:en},uDensity:{value:Ie.density??Jn},uOpacity:{value:Ie.opacity??(Ie.kind==="heatmap"?.76:Ie.kind==="grid"?.68:.7)}}}),Qn=new Fn(bn,Yi);Qn.position.y=Ct,Ie.tilt&&(Qn.rotation.x=Ie.tilt*Rt),Qn.renderOrder=2+mt,mr.add(Qn),to.push(bn,Yi)});const an=[],cn=[[-fe,-Ft],[fe,-Ft],[fe,Ft],[-fe,Ft]];for(const[Ie,mt]of cn)an.push(Ie,0,mt,Ie,on,mt);const Sn=new rn;Sn.setAttribute("position",new Ut(an,3));const Zn=new uh({color:new Ye(Ot.frame),dashSize:.14,gapSize:.14,transparent:!0,opacity:.34}),wi=new bs(Sn,Zn);wi.computeLineDistances(),mr.add(wi),to.push(Sn,Zn)},Wi=new vi;$e.add(Wi);const gr=new vi;$e.add(gr);let vr=[];const no=[],Ra=new Map,Pa=new Map,Lu=()=>{for(;Wi.children.length>0;)Wi.remove(Wi.children[0]);for(;gr.children.length>0;)gr.remove(gr.children[0]);for(const Xe of vr)Xe.dispose();vr=[],no.length=0,Ra.clear(),Pa.clear()},Du=()=>{Lu();const{skin:Xe,markers:yt,showMarkers:wt,zones:fe,spikes:Ft,pinnedMarkerId:Ot,altToWorld:on,resolvedSurface:an,halfW:cn,halfD:Sn,relief:Zn}=U.current;if(wt)for(const Ie of yt){const mt=Ie.px*cn,Ct=Ie.pz*Sn,kt=an.normAt(Ie.px,Ie.pz)*ei*Zn,ln=Math.max(.08,on(Ie.altitude??0)),jt=kt+Ur(mt,Ct,Ft,B.current.blend),gn=jt+ln,zn=Xe.tones[Ie.tone??"amber"],un=new Ye(zn),Xt=Ie.id===Ot;Ra.set(Ie.id,{wx:mt,wz:Ct,terrainY:kt,altOff:ln});const{edges:bn,core:Rn}=mw(Ie.shape??(Xt?"octahedron":"pin")),Pn=new zr({color:un,transparent:!0,opacity:.96}),st=new xu({color:un,transparent:!0,opacity:Xt?.24:.16,depthWrite:!1}),Qt=new vi;if(Qt.position.set(mt,gn,Ct),Qt.add(new Fn(Rn,st)),Qt.add(new bs(bn,Pn)),Wi.add(Qt),no.push({mesh:Qt,terrainY:kt,altOff:ln,wx:mt,wz:Ct,angle:Math.atan2(mt,-Ct)}),vr.push(bn,Rn,Pn,st),gn-jt>.1){const Qn=new rn().setFromPoints([new H(mt,gn-.1,Ct),new H(mt,jt+.03,Ct)]),St=new uh({color:un,dashSize:.12,gapSize:.09,transparent:!0,opacity:Xt?.9:.62}),fs=new cm(Qn,St);fs.computeLineDistances(),Wi.add(fs),vr.push(Qn,St)}const en=gw(Xt?.34:.16,Xt),Jn=new zr({color:Xt?new Ye(Xe.tones.red):un,transparent:!0,opacity:Xt?.92:.72}),Yi=new bs(en,Jn);Yi.position.set(mt,jt+.035,Ct),Wi.add(Yi),vr.push(en,Jn)}const wi=(Ie,mt)=>an.normAt(Ie,mt)*ei*Zn+Ur(Ie*cn,mt*Sn,Ft,1);for(const Ie of fe)if(Ie.label){const mt=wi(Ie.px,Ie.pz)+.18;Pa.set(Ie.key,new H(Ie.px*cn,mt,Ie.pz*Sn))}for(const Ie of Ft){if(!Ie.gauge)continue;const mt=an.normAt(Ie.wx/cn,Ie.wz/Sn)*ei*Zn,Ct=mt+Ur(Ie.wx,Ie.wz,[Ie],1),kt=vw(Ie.wx+.44,Ie.wz+.08,Math.max(.02,mt-.12),Ct+.02),ln=new zr({color:new Ye(Xe.tones[Ie.tone??"red"]),transparent:!0,opacity:.95});gr.add(new bs(kt,ln)),vr.push(kt,ln)}},Iu=()=>{const{zones:Xe}=U.current;Mw(Xe,Lt,Jt,ti),_t.needsUpdate=!0,qt.needsUpdate=!0},Uu=()=>{const{skin:Xe,effectiveContourLevels:yt,normalizedWaterLevel:wt,frame:fe,zones:Ft}=U.current;re.setClearColor(Xe.bg,1),At(pt.uBg.value,Xe.bg),At(pt.uFloorTint.value,Xe.floorTint),pt.uLineLow.value.set(Xe.lineLow),pt.uGridMajor.value.set(Xe.gridMajor),pt.uGridTick.value.set(Xe.gridTick),pt.uFrame.value.set(Xe.frame),At(pt.uBedDark.value,Xe.carto.bedDark),At(pt.uBedMid.value,Xe.carto.bedMid),At(pt.uBedBright.value,Xe.carto.bedBright),At(pt.uLineMicro.value,Xe.carto.lineMicro),At(pt.uLinePrimary.value,Xe.carto.linePrimary),At(pt.uLineIndex.value,Xe.carto.lineIndex),At(pt.uLineVein.value,Xe.carto.lineVein),At(pt.uGlow.value,Xe.carto.glow),At(pt.uRegTick.value,Xe.carto.regTick),pt.uGrainTint.value.set(...Xe.carto.grainTint),pt.uCartoParams.value.set(...Xe.carto.params),pt.uContourLevels.value=yt,pt.uWaterLevel.value=wt,pt.uShowFrame.value=fe?1:0;const Ot=Math.min(Ui,Ft.length);pt.uZoneCount.value=Ot;for(let on=0;on<Ot;on++){const an=Ft[on],cn=new Ye(an.color??Xe.tones[an.tone??"red"]);Kn[on].set(cn.r,cn.g,cn.b,an.opacity),Vi[on]=an.contourAware?1:0}oi&&oi.color.set(Xe.frame)};Cu(),Pu(),Iu(),Uu(),Du();let Bn=ot,ai=Qe,ls=!0,Xi=0,io=null,La=0,ro=!0,Nu=!1,Fu="",Ou="",so=!1,ku="",Da=200,Ia=52;const Bu=new Map,zu=new Map,Hu=new ResizeObserver(Xe=>{const yt=Xe[0]?.borderBoxSize?.[0];yt?(Da=yt.inlineSize||200,Ia=yt.blockSize||52):jn.current&&(Da=jn.current.offsetWidth||200,Ia=jn.current.offsetHeight||52),ro=!0});jn.current&&Hu.observe(jn.current);const Vu=()=>{!ls||document.hidden||Xi||(io=null,Xi=requestAnimationFrame(ju))},Ua=()=>{Xi&&(cancelAnimationFrame(Xi),Xi=0)},oo=()=>{ro=!0,Vu()};ue.current={rebuildTerrain:Cu,rebuildLayers:Pu,syncZoneSdf:Iu,applyTheme:Uu,rebuildOverlay:Du,markDirty:oo};const Gu=new ResizeObserver(()=>{const Xe=Math.max(1,ve.clientWidth),yt=Math.max(1,ve.clientHeight);Xe===Bn&&yt===ai||(Bn=Xe,ai=yt,le.current={w:Bn,h:ai},re.setSize(Bn,ai,!1),ft.aspect=Bn/ai,ft.updateProjectionMatrix(),oo())});Gu.observe(ve);const Wu=new IntersectionObserver(Xe=>{const yt=Xe[0]?.isIntersecting??!0;yt!==ls&&(ls=yt,ls?oo():Ua())},{threshold:.02});Wu.observe(ve);const Xu=()=>{document.hidden?Ua():oo()};document.addEventListener("visibilitychange",Xu);const ym=JE(P,()=>{re.render($e,ft)}),Sm=window.matchMedia("(prefers-reduced-motion: reduce)"),us=new H,Yu=new H,qu=Xe=>(us.copy(Xe).project(ft),{x:(us.x*.5+.5)*Bn,y:(-us.y*.5+.5)*ai,inFront:us.z>=-1&&us.z<=1}),ju=Xe=>{if(Xi=0,!ls||document.hidden)return;const yt=io===null?0:Math.max(0,Math.min(.05,(Xe-io)/1e3));io=Xe;const wt=Sm.matches;wt||(La+=yt);const fe=it.current,{autoRotate:Ft,displayedMarkerId:Ot,showMarkers:on,showLabels:an,elevationRuler:cn,hasTopRightChrome:Sn,activeView:Zn,hasLayers:wi,topLayerCeiling:Ie,resolvedSurface:mt,halfW:Ct,halfD:kt,relief:ln}=U.current,jt=!wt&&!fe.dragging&&!!Ft;if(jt){const Bt=typeof Ft=="number"?Ft:4;fe.goalYaw+=Bt*Rt*yt}const gn=Bn/Math.max(1,ai),zn=wi&&Zn!=="top";fe.goalPitch=Math.max(Cs,Math.min(Wo,fe.goalPitch));const un=Ir(fe.goalPitch,gn,zn,Ie,Ct,kt);fe.goalDist=Math.max(mi,Math.min(un,fe.goalDist));const[Xt,bn]=dh(fe.goalDist,un,gn,Ct,kt);fe.goalTargetX=Math.max(-Xt,Math.min(Xt,fe.goalTargetX)),fe.goalTargetZ=Math.max(-bn,Math.min(bn,fe.goalTargetZ));const Rn=Math.abs(fe.goalYaw-fe.yaw)+Math.abs(fe.goalPitch-fe.pitch)+Math.abs(fe.goalDist-fe.dist)+Math.abs(fe.goalTargetX-fe.targetX)+Math.abs(fe.goalTargetY-fe.targetY)+Math.abs(fe.goalTargetZ-fe.targetZ),Pn=fe.dragging||Rn>2e-4;if(Pn){const Bt=1-Math.exp(-9*yt);fe.yaw+=(fe.goalYaw-fe.yaw)*Bt,fe.pitch+=(fe.goalPitch-fe.pitch)*Bt,fe.dist+=(fe.goalDist-fe.dist)*Bt,fe.targetX+=(fe.goalTargetX-fe.targetX)*Bt,fe.targetY+=(fe.goalTargetY-fe.targetY)*Bt,fe.targetZ+=(fe.goalTargetZ-fe.targetZ)*Bt}else fe.yaw=fe.goalYaw,fe.pitch=fe.goalPitch,fe.dist=fe.goalDist,fe.targetX=fe.goalTargetX,fe.targetY=fe.goalTargetY,fe.targetZ=fe.goalTargetZ;const st=B.current;let Qt=!1;if(st.phase==="erupting")Qt=!0,st.timer+=yt,st.blend=wt?1:lw(st.timer),st.blend>=1&&(st.blend=1,st.phase="active");else if(st.phase==="active")st.timer+=yt,st.blend=1;else if(st.phase==="retracting"){Qt=!0,st.timer+=yt;const Bt=Math.min(1,st.timer/.12);st.blend=wt?0:1-Bt*Bt,st.blend<=.001&&(st.blend=0,st.phase="idle",st.activeSpikes=[])}const en=st.blend>.001?st.activeSpikes:[];let Jn=!1;if(st.phase==="active"&&en.length>0)if(wt)Jn=!0;else{const Bt=st.timer-.34;Jn=Bt>=0&&Bt%.52<.24}const Yi=Jn!==Nu;Nu=Jn;const Qn=!wt&&no.length>0;if(ro||Pn||jt||Qt||Yi||Qn){ro=!1;const Bt=Math.cos(fe.pitch),ds=fe.targetX+Math.sin(fe.yaw)*Bt*fe.dist,$u=fe.targetZ+Math.cos(fe.yaw)*Bt*fe.dist;let Na=fe.targetY+Math.sin(fe.pitch)*fe.dist;if(!mt.isFlat){const rt=Math.max(-1,Math.min(1,ds/Ct)),bt=Math.max(-1,Math.min(1,$u/kt)),Tt=mt.normAt(rt,bt)*ei*ln;Na<Tt+.35&&(Na=Tt+.35)}ft.position.set(ds,Na,$u),ft.lookAt(fe.targetX,fe.targetY,fe.targetZ),pt.uSpikeCount.value=en.length,pt.uSpikeBlend.value=st.blend;for(let rt=0;rt<en.length;rt++){const bt=en[rt];Ei[rt].set(bt.wx,bt.wz,bt.amplitude,bt.radiusWorld),as[rt].set(bt.sharpness,bt.harmonics,0,0)}gr.visible=Jn;for(const rt of no){const bt=Ur(rt.wx,rt.wz,en,st.blend);wt?rt.mesh.position.y=rt.terrainY+bt+rt.altOff:(rt.mesh.rotation.y=La*.72+rt.angle,rt.mesh.position.y=rt.terrainY+bt+rt.altOff+Math.sin(La*2.1+rt.angle)*.03)}if(re.render($e,ft),QE(P),hr.current){const rt=(Math.round(fe.yaw/Rt)%360+360)%360,bt=Math.round(fe.pitch/Rt),Tt=`AZM ${String(rt).padStart(3,"0")}° · ELV ${String(bt).padStart(2,"0")}°`;Tt!==Fu&&(Fu=Tt,hr.current.textContent=Tt)}pr.current.forEach((rt,bt)=>{const Tt=an?Pa.get(bt):void 0;let Hn="0";if(Tt){const $t=qu(Tt);$t.inFront&&$t.x>16&&$t.x<Bn-(cn?76:16)&&$t.y>14&&$t.y<ai-14&&(Hn=`translate3d(${$t.x.toFixed(1)}px, ${$t.y.toFixed(1)}px, 0) translate(-50%, -50%)`)}zu.get(bt)!==Hn&&(zu.set(bt,Hn),Hn==="0"?rt.style.opacity="0":(rt.style.opacity="1",rt.style.transform=Hn))});let ao=null;on&&bi.current.forEach((rt,bt)=>{const Tt=Ra.get(bt);if(!Tt)return;const Hn=Ur(Tt.wx,Tt.wz,en,st.blend);Yu.set(Tt.wx,Tt.terrainY+Hn+Tt.altOff,Tt.wz);const $t=qu(Yu),_r=$t.inFront?`translate3d(${$t.x.toFixed(1)}px, ${$t.y.toFixed(1)}px, 0) translate(-50%, -50%)`:"0";$t.inFront&&bt===Ot&&(ao={x:$t.x,y:$t.y}),Bu.get(bt)!==_r&&(Bu.set(bt,_r),_r==="0"?rt.style.opacity="0":(rt.style.opacity="1",rt.style.transform=_r))});const co=jn.current,lo=Qs.current;if(co&&lo)if(ao){const rt=ao.x,bt=ao.y,Tt=Da,Hn=Ia,$t=cn?84:14,_r=rt+48+Tt<=Bn-$t,bm=rt-48-Tt>=14,hs=!_r&&bm?!0:rt>Bn*.56,Ku=hs?-52:52,Zu=!hs&&Sn?50:14,Em=bt<Zu+72?36:-40,wm=Math.max(14,Bn-Tt-$t),Fa=Math.max(14,Math.min(wm,hs?rt+Ku-Tt:rt+Ku)),Ju=Math.max(Zu,Math.min(ai-Hn-14,bt+Em-Hn*.5)),Oa=hs?Fa+Tt:Fa,Qu=Ju+Hn*.5,Tm=hs?Oa+16:Oa-16,ka=`translate3d(${Fa.toFixed(1)}px, ${Ju.toFixed(1)}px, 0)`,Ba=`M ${rt.toFixed(1)} ${bt.toFixed(1)} L ${Tm.toFixed(1)} ${Qu.toFixed(1)} L ${Oa.toFixed(1)} ${Qu.toFixed(1)}`;so||(so=!0,co.style.opacity="1",lo.style.opacity="1"),ka!==ku&&(ku=ka,co.style.transform=ka),Ba!==Ou&&(Ou=Ba,lo.setAttribute("d",Ba))}else so&&(so=!1,co.style.opacity="0",lo.style.opacity="0")}(Pn||jt||Qt||Qn||!wt&&st.phase==="active"&&en.length>0)&&(Xi=requestAnimationFrame(ju))};return Vu(),()=>{Ua(),ym(),document.removeEventListener("visibilitychange",Xu),Hu.disconnect(),Gu.disconnect(),Wu.disconnect(),ue.current={},Lu(),Ru(),Au(),_t.dispose(),qt.dispose(),cs.dispose(),re.dispose()}},[Se]);const Be=Z.length>0;ae.useEffect(()=>{ue.current.rebuildTerrain?.(),ue.current.rebuildLayers?.(),ue.current.applyTheme?.(),ue.current.rebuildOverlay?.(),ue.current.markDirty?.()},[be,Ae,c,T,Be]),ae.useEffect(()=>{ue.current.rebuildLayers?.(),ue.current.markDirty?.()},[O,dr,me]),ae.useEffect(()=>{ue.current.syncZoneSdf?.(),ue.current.markDirty?.()},[ie]),ae.useEffect(()=>{ue.current.applyTheme?.(),ue.current.rebuildOverlay?.(),ue.current.markDirty?.()},[me,sn,ct,ge,g,_,M,w,ie,Z]),ae.useEffect(()=>{ue.current.markDirty?.()},[Ce,te,Wt,G,z,we,Ke,q]);const Ne=ae.useCallback(P=>{const{w:ve,h:re}=le.current,De=ve>1&&re>1?Math.max(.65,ve/re):1.55,ot=it.current,{activeView:Qe,hasLayers:$e,topLayerCeiling:ft,halfW:Lt,halfD:Jt}=U.current,_t=Ir(ot.goalPitch,De,$e&&Qe!=="top",ft,Lt,Jt);ot.goalDist=Math.max(mi,Math.min(_t,ot.goalDist*P)),ue.current.markDirty?.()},[]),je=P=>{if(!K||P.target.closest("button")||P.button!==0&&P.button!==2)return;const ve=P.button===2||P.button===0&&P.shiftKey;it.current.dragging=!0,it.current.dragMode=ve?"pan":"orbit",it.current.moved=!1,it.current.downX=P.clientX,it.current.downY=P.clientY,it.current.lastX=P.clientX,it.current.lastY=P.clientY,P.currentTarget.setPointerCapture(P.pointerId)},Je=P=>{if(!K||!it.current.dragging)return;const ve=P.clientX-it.current.lastX,re=P.clientY-it.current.lastY;Math.hypot(P.clientX-it.current.downX,P.clientY-it.current.downY)>4&&(it.current.moved=!0),it.current.lastX=P.clientX,it.current.lastY=P.clientY;const De=it.current,ot=Math.max(1,le.current.w),Qe=Math.max(1,le.current.h),$e=ot/Qe,{activeView:ft,hasLayers:Lt,topLayerCeiling:Jt,halfW:_t,halfD:qt}=U.current,Kn=Lt&&ft!=="top",Vi=Ir(De.goalPitch,$e,Kn,Jt,_t,qt);if(De.dragMode==="pan"){const as=De.goalDist*2*xa/Qe,mn=-ve*as,pt=re*as/Math.max(.45,Math.sin(De.pitch)),cs=Math.cos(De.yaw),si=Math.sin(De.yaw),[Gi,oi]=dh(De.goalDist,Vi,$e,_t,qt);De.goalTargetX=Math.max(-Gi,Math.min(Gi,De.goalTargetX+mn*cs-pt*si)),De.goalTargetZ=Math.max(-oi,Math.min(oi,De.goalTargetZ-mn*si-pt*cs)),ue.current.markDirty?.();return}De.goalYaw-=ve*.0075,De.goalPitch=Math.max(Cs,Math.min(Wo,De.goalPitch+re*.0065));const Ei=Ir(De.goalPitch,$e,Kn,Jt,_t,qt);De.goalDist=Math.max(mi,Math.min(Ei,De.goalDist)),ue.current.markDirty?.()},ke=P=>{if(!it.current.dragging)return;const ve=!it.current.moved;it.current.dragging=!1,P.currentTarget.hasPointerCapture(P.pointerId)&&P.currentTarget.releasePointerCapture(P.pointerId),ve&&P.button===0&&w&&V(null)};ae.useEffect(()=>{const P=zi.current;if(!P||!K)return;const ve=re=>{if(!(!s&&!re.ctrlKey&&!re.metaKey&&Math.abs(re.deltaY)<4)&&(s||re.ctrlKey||re.metaKey)){re.preventDefault();const De=(re.deltaMode===1?re.deltaY*16:re.deltaY)*(re.ctrlKey||re.metaKey?1:.3),ot=Math.max(.65,le.current.w/Math.max(1,le.current.h)),Qe=it.current,{activeView:$e,hasLayers:ft,topLayerCeiling:Lt,halfW:Jt,halfD:_t}=U.current,qt=Ir(Qe.goalPitch,ot,ft&&$e!=="top",Lt,Jt,_t),Kn=Math.max(.45,Qe.goalDist/6);Qe.goalDist=Math.max(mi,Math.min(qt,Qe.goalDist+De*.009*Kn)),ue.current.markDirty?.()}};return P.addEventListener("wheel",ve,{passive:!1}),()=>P.removeEventListener("wheel",ve)},[K,Se,s]);const ze=ge.find(P=>P.id===M)??null,ht=!!(ze&&ze.id===w),xt=ae.useMemo(()=>_?O.filter(P=>!!P.label):[],[_,O]),Zt=ae.useMemo(()=>Array.from({length:5},(ve,re)=>{const De=Math.round(qe-re/4*at);return`${De>0?"+":""}${De.toLocaleString("en-US")}${t}`}),[qe,at,t]),lt=te?[{id:"3d",label:"ABOVE"},{id:"low",label:"LOW"},{id:"stack",label:"STACK"}]:[{id:"3d",label:"ABOVE"},{id:"low",label:"LOW"}],He={height:typeof Q=="number"?`${Q}px`:Q},kn=ae.useMemo(()=>{if(!ze)return null;const P=Math.round(Ae.valueAt(ze.px,ze.pz)),ve=Math.round(ze.altitude??0);if(X&&ze.lat!==void 0&&ze.lng!==void 0){const De=(P+ve).toLocaleString("en-US");return`${ph(ze.lat,ze.lng)} · ${De}${t}`}const re=`${ze.px>=0?"+":""}${ze.px.toFixed(2)}, ${ze.pz>=0?"+":""}${ze.pz.toFixed(2)}`;return Ae.isFlat?`GRID ${re} · ALT ${ve>=0?"+":""}${ve}${t}`:`GRID ${re} · VAL ${P.toLocaleString("en-US")}${t}`},[ze,Ae,X,t]),ut=ae.useCallback(()=>{he(P=>!P)},[]),yn=P=>o?xh.createPortal(P,o):P,$n=oe.jsxs("div",{className:["eu-tm",Se?"eu-tm--fs":void 0,Fe].filter(Boolean).join(" "),"data-interactive":K?"":void 0,role:"region","aria-label":de,children:[k!==!1&&oe.jsxs("div",{className:"eu-tm-head",children:[oe.jsxs("div",{className:"eu-tm-title-wrap",children:[k.jp?oe.jsx("span",{className:"eu-tm-jp",children:k.jp}):null,oe.jsxs("div",{className:"eu-tm-title-stack",children:[k.title?oe.jsx("span",{className:"eu-tm-title",children:k.title}):null,k.subtitle?oe.jsx("span",{className:"eu-tm-sub",children:k.subtitle}):null]})]}),oe.jsxs("div",{className:"eu-tm-head-right",children:[J&&oe.jsx("div",{className:"eu-tm-views",role:"group","aria-label":"Camera angle",children:lt.map(P=>oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-pressed":Ce===P.id,onClick:()=>Me(P.id),children:P.label},P.id))}),J&&K&&oe.jsxs("div",{className:"eu-tm-views",role:"group","aria-label":"Zoom",children:[oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom out",title:s?"Zoom out (scroll)":"Zoom out (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>Ne(1.22),children:"−"}),oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom in",title:s?"Zoom in (scroll)":"Zoom in (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>Ne(.82),children:"+"})]}),k.badge?oe.jsx("span",{className:"eu-tm-badge","data-tone":k.badgeTone??"red","data-bloom":"box text",children:k.badge}):null,R&&(Se?oe.jsx(sd,{className:"eu-tm-fs-btn","aria-label":"Exit fullscreen",title:"Exit fullscreen (Esc)",onClick:()=>void 0,children:oe.jsx(gh,{})}):oe.jsx("button",{type:"button",className:"eu-tm-fs-btn","aria-label":"Open fullscreen",title:"Open fullscreen",onClick:ut,children:oe.jsx(mh,{})}))]})]}),oe.jsxs("div",{ref:zi,className:"eu-tm-stage",style:Se?void 0:He,onPointerDown:je,onPointerMove:Je,onPointerUp:ke,onPointerCancel:ke,onContextMenu:P=>{K&&P.preventDefault()},children:[os?oe.jsx("div",{className:"eu-tm-fallback",children:"WEBGL UNAVAILABLE"}):oe.jsx("canvas",{ref:Hi,className:"eu-tm-canvas","data-bloom":"","aria-hidden":"true"}),k===!1&&(J||R)&&yn(oe.jsxs("div",{className:"eu-tm-floating-views",role:"group","aria-label":"Viewport controls",children:[J&&lt.map(P=>oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-pressed":Ce===P.id,onClick:()=>Me(P.id),children:P.label},P.id)),J&&K&&oe.jsxs(oe.Fragment,{children:[oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom out",title:s?"Zoom out (scroll)":"Zoom out (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>Ne(1.22),children:"−"}),oe.jsx("button",{type:"button",className:"eu-tm-view-btn","aria-label":"Zoom in",title:s?"Zoom in (scroll)":"Zoom in (Ctrl+scroll)",style:{padding:"6px 8px"},onClick:()=>Ne(.82),children:"+"})]}),R&&(Se?oe.jsx(sd,{className:"eu-tm-fs-btn","aria-label":"Exit fullscreen",title:"Exit fullscreen (Esc)",onClick:()=>void 0,children:oe.jsx(gh,{})}):oe.jsx("button",{type:"button",className:"eu-tm-fs-btn","aria-label":"Open fullscreen",title:"Open fullscreen",onClick:ut,children:oe.jsx(mh,{})}))]})),oe.jsxs("div",{className:"eu-tm-hud","data-has-top-right":E?"":void 0,children:[oe.jsx("svg",{className:"eu-tm-leader-svg","aria-hidden":"true",children:oe.jsx("path",{ref:Qs,className:"eu-tm-leader-path","data-tone":ze?.tone??"red",style:{opacity:0}})}),_&&ie.map(P=>P.label?oe.jsx("span",{ref:ve=>{ve?pr.current.set(P.key,ve):pr.current.delete(P.key)},className:"eu-tm-route-tag","data-tone":P.tone??"red",style:{opacity:0,...P.color?{color:P.color}:void 0},children:P.label},P.key):null),xt.length>0&&oe.jsx("div",{className:"eu-tm-layer-legend","aria-label":"Active layers",children:[...xt].reverse().map(P=>oe.jsxs("div",{className:"eu-tm-layer-item","data-tone":P.tone??(P.kind==="heatmap"?"amber":"mint"),children:[oe.jsx("span",{className:"eu-tm-layer-swatch",style:P.color?{background:P.color}:void 0,"aria-hidden":"true"}),oe.jsx("span",{children:P.label})]},P.id))}),g&&ge.map(P=>{const ve=P.id===w,re=P.id===M;return oe.jsx("button",{ref:De=>{De?bi.current.set(P.id,De):bi.current.delete(P.id)},type:"button",className:"eu-tm-hotspot","data-locked":ve?"":void 0,"data-hover":re&&!ve?"":void 0,"data-tone":P.tone??"amber","aria-pressed":ve,"aria-label":`${P.label}, coordinates ${P.px.toFixed(2)}, ${P.pz.toFixed(2)}`,onPointerEnter:()=>{m==="hover"&&Pe(P.id)},onPointerLeave:()=>{m==="hover"&&Pe(De=>De===P.id?null:De)},onFocus:()=>{m==="hover"&&Pe(P.id)},onBlur:()=>{m==="hover"&&Pe(De=>De===P.id?null:De)},onClick:De=>{De.stopPropagation(),m!==!1&&V(ve?null:P.id)},children:re&&oe.jsx("span",{className:"eu-tm-brackets","aria-hidden":"true"})},P.id)}),oe.jsx("div",{ref:jn,className:"eu-tm-callout","data-tone":ze?.tone??"red","data-pinned":ht?"":void 0,"data-link":ht&&ze?.href?"":void 0,role:"status","aria-live":"polite",style:{opacity:0},children:ze?(()=>{const P=ht?ze.href:void 0,ve=oe.jsxs(oe.Fragment,{children:[oe.jsxs("div",{className:"eu-tm-callout-head",children:[oe.jsxs("span",{className:"eu-tm-callout-title",children:[ze.icon?oe.jsx("svg",{className:"eu-tm-callout-icon",viewBox:"0 0 256 256","aria-hidden":"true",children:oe.jsx("path",{d:ze.icon,fill:"currentColor"})}):null,oe.jsx("span",{className:"eu-tm-callout-name",children:ze.label})]}),ht?oe.jsx("span",{className:"eu-tm-callout-tag",children:P?oe.jsx("svg",{className:"eu-tm-callout-arrow",viewBox:"0 0 256 256","aria-hidden":"true",children:oe.jsx("path",{d:tw,fill:"currentColor"})}):"PINNED"}):null]}),oe.jsx("div",{className:"eu-tm-callout-meta",children:kn}),ze.detail?oe.jsx("div",{className:"eu-tm-callout-detail",children:ze.detail}):null]});return P?oe.jsx("a",{className:"eu-tm-callout-link",href:P,onPointerDown:re=>re.stopPropagation(),children:ve}):ve})():null}),se&&oe.jsx("div",{className:"eu-tm-ruler","aria-hidden":"true",children:Zt.map((P,ve)=>oe.jsxs("div",{className:"eu-tm-ruler-tick",children:[oe.jsx("span",{className:"eu-tm-ruler-bar"}),oe.jsx("span",{className:"eu-tm-ruler-val",children:P})]},`${P}-${ve}`))}),ce&&ce.length>0&&oe.jsx("div",{className:"eu-tm-readouts",children:ce.map(P=>oe.jsxs("div",{className:"eu-tm-readout-row","data-tone":P.tone,children:[oe.jsx("span",{className:"eu-tm-readout-k",children:P.label}),oe.jsx("span",{className:"eu-tm-readout-v",children:P.value}),P.progress!==void 0&&oe.jsx("span",{className:"eu-tm-readout-bar","aria-hidden":"true",children:oe.jsx("i",{style:{width:`${Math.max(0,Math.min(100,P.progress*100))}%`}})})]},P.label))}),Ue&&oe.jsxs("div",{className:"eu-tm-telemetry",children:[oe.jsx("span",{ref:hr,children:"AZM 022° · ELV 38°"}),X?oe.jsxs("span",{children:[" · ",ph(X.lat,X.lng)]}):null,F==="loading"?oe.jsx("span",{children:" · LOADING…"}):null,F==="error"?oe.jsx("span",{children:" · ELEVATION UNAVAILABLE"}):null,F==="idle"&&te?oe.jsxs("span",{children:[" · ",O.length+1," LAYERS"]}):null]}),!Ue&&F!=="idle"&&oe.jsx("div",{className:"eu-tm-telemetry",children:F==="loading"?"LOADING ELEVATION…":"ELEVATION UNAVAILABLE"})]})]}),Ge?oe.jsx("div",{className:"eu-tm-foot",children:Ge}):null,Se&&W?oe.jsx("div",{className:"eu-tm-fs-footer",children:W}):null]});return R?oe.jsxs(oe.Fragment,{children:[Se?oe.jsx("div",{className:"eu-tm-placeholder",style:{height:typeof Q=="number"?`${Q+(k!==!1?56:0)}px`:Q},"aria-hidden":"true"}):$n,oe.jsxs(B_,{open:Se,onOpenChange:he,children:[oe.jsx(z_,{className:"eu-dialog-backdrop"}),oe.jsxs(H_,{className:"eu-tm-fs-dialog","data-bloom-cover":"",children:[oe.jsx(V_,{className:"sr-only",children:k!==!1&&typeof k.title=="string"?k.title:de}),Se?$n:null]})]})]}):$n}const Sw=[{kind:"caldera",x:.02,z:.04,height:1120,radius:.44,rim:.3},{kind:"ridge",x:-.1,z:-.68,height:1240,radius:.42,angle:14,aspect:3},{kind:"peak",x:.62,z:-.22,height:1360,radius:.36},{kind:"basin",x:-.54,z:.44,height:680,radius:.36},{kind:"ridge",x:.48,z:.58,height:980,radius:.34,angle:-26,aspect:2.5}],vh={himalayas:{type:"geo",lat:27.9881,lng:86.925,radiusKm:14},tokyo3:{type:"custom",seed:3,radiusKm:10,range:[0,1850],roughness:.56,octaves:5,features:Sw},hakone:{type:"geo",lat:35.2324,lng:139.0246,radiusKm:9},fuji:{type:"geo",lat:35.3606,lng:138.7274,radiusKm:12}},Dc={agora:{x:-.42,z:-.38,tone:"blue"},pantheon:{x:-.7,z:.18,tone:"orange"},kykeon:{x:.12,z:-.05,tone:"mint"},browser:{x:.55,z:-.5,tone:"violet"},solo5:{x:.48,z:.48,tone:"yellow"},soma:{x:-.12,z:.62,tone:"magenta"}},bw=Cm.map(n=>({id:n.id,label:n.name,detail:n.tagline.toUpperCase(),x:Dc[n.id].x,z:Dc[n.id].z,tone:Dc[n.id].tone,icon:Rm[n.id],href:n.page})),Ew=window.matchMedia("(prefers-reduced-motion: reduce)").matches;function ww(){const[n]=ae.useState(()=>{const e=Object.keys(vh);return e[Math.floor(Math.random()*e.length)]});return oe.jsx(yw,{surface:vh[n],contourLevels:5,markers:bw,controls:!0,fullscreen:!1,autoRotate:Ew?!1:3,height:"auto",wheelZoom:!0,controlsPortal:document.getElementById("map-views"),ariaLabel:"Rococompute projects as markers on a topographic map"},n)}const Cw=Object.freeze(Object.defineProperty({__proto__:null,default:ww},Symbol.toStringTag,{value:"Module"}));export{Cw as T,hg as a,Vm as b,Aw as i,zt as o,lf as s,Lv as t,ql as w};

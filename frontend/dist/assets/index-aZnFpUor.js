var Qy=Object.defineProperty;var Jy=(r,t,i)=>t in r?Qy(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var Re=(r,t,i)=>Jy(r,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function uv(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var hd={exports:{}},Io={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k0;function $y(){if(k0)return Io;k0=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:d,ref:l!==void 0?l:null,props:c}}return Io.Fragment=t,Io.jsx=i,Io.jsxs=i,Io}var j0;function tS(){return j0||(j0=1,hd.exports=$y()),hd.exports}var w=tS(),pd={exports:{}},se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X0;function eS(){if(X0)return se;X0=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),y=Symbol.iterator;function M(z){return z===null||typeof z!="object"?null:(z=y&&z[y]||z["@@iterator"],typeof z=="function"?z:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},A=Object.assign,S={};function v(z,et,St){this.props=z,this.context=et,this.refs=S,this.updater=St||b}v.prototype.isReactComponent={},v.prototype.setState=function(z,et){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,et,"setState")},v.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function O(){}O.prototype=v.prototype;function N(z,et,St){this.props=z,this.context=et,this.refs=S,this.updater=St||b}var R=N.prototype=new O;R.constructor=N,A(R,v.prototype),R.isPureReactComponent=!0;var j=Array.isArray;function I(){}var P={H:null,A:null,T:null,S:null},q=Object.prototype.hasOwnProperty;function U(z,et,St){var Z=St.ref;return{$$typeof:r,type:z,key:et,ref:Z!==void 0?Z:null,props:St}}function D(z,et){return U(z.type,et,z.props)}function V(z){return typeof z=="object"&&z!==null&&z.$$typeof===r}function lt(z){var et={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(St){return et[St]})}var ot=/\/+/g;function dt(z,et){return typeof z=="object"&&z!==null&&z.key!=null?lt(""+z.key):et.toString(36)}function vt(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(I,I):(z.status="pending",z.then(function(et){z.status==="pending"&&(z.status="fulfilled",z.value=et)},function(et){z.status==="pending"&&(z.status="rejected",z.reason=et)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function B(z,et,St,Z,ft){var bt=typeof z;(bt==="undefined"||bt==="boolean")&&(z=null);var yt=!1;if(z===null)yt=!0;else switch(bt){case"bigint":case"string":case"number":yt=!0;break;case"object":switch(z.$$typeof){case r:case t:yt=!0;break;case g:return yt=z._init,B(yt(z._payload),et,St,Z,ft)}}if(yt)return ft=ft(z),yt=Z===""?"."+dt(z,0):Z,j(ft)?(St="",yt!=null&&(St=yt.replace(ot,"$&/")+"/"),B(ft,et,St,"",function(Bt){return Bt})):ft!=null&&(V(ft)&&(ft=D(ft,St+(ft.key==null||z&&z.key===ft.key?"":(""+ft.key).replace(ot,"$&/")+"/")+yt)),et.push(ft)),1;yt=0;var mt=Z===""?".":Z+":";if(j(z))for(var Rt=0;Rt<z.length;Rt++)Z=z[Rt],bt=mt+dt(Z,Rt),yt+=B(Z,et,St,bt,ft);else if(Rt=M(z),typeof Rt=="function")for(z=Rt.call(z),Rt=0;!(Z=z.next()).done;)Z=Z.value,bt=mt+dt(Z,Rt++),yt+=B(Z,et,St,bt,ft);else if(bt==="object"){if(typeof z.then=="function")return B(vt(z),et,St,Z,ft);throw et=String(z),Error("Objects are not valid as a React child (found: "+(et==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":et)+"). If you meant to render a collection of children, use an array instead.")}return yt}function Q(z,et,St){if(z==null)return z;var Z=[],ft=0;return B(z,Z,"","",function(bt){return et.call(St,bt,ft++)}),Z}function K(z){if(z._status===-1){var et=z._result;et=et(),et.then(function(St){(z._status===0||z._status===-1)&&(z._status=1,z._result=St)},function(St){(z._status===0||z._status===-1)&&(z._status=2,z._result=St)}),z._status===-1&&(z._status=0,z._result=et)}if(z._status===1)return z._result.default;throw z._result}var Mt=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var et=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(et))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},Tt={map:Q,forEach:function(z,et,St){Q(z,function(){et.apply(this,arguments)},St)},count:function(z){var et=0;return Q(z,function(){et++}),et},toArray:function(z){return Q(z,function(et){return et})||[]},only:function(z){if(!V(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return se.Activity=_,se.Children=Tt,se.Component=v,se.Fragment=i,se.Profiler=l,se.PureComponent=N,se.StrictMode=s,se.Suspense=p,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,se.__COMPILER_RUNTIME={__proto__:null,c:function(z){return P.H.useMemoCache(z)}},se.cache=function(z){return function(){return z.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(z,et,St){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Z=A({},z.props),ft=z.key;if(et!=null)for(bt in et.key!==void 0&&(ft=""+et.key),et)!q.call(et,bt)||bt==="key"||bt==="__self"||bt==="__source"||bt==="ref"&&et.ref===void 0||(Z[bt]=et[bt]);var bt=arguments.length-2;if(bt===1)Z.children=St;else if(1<bt){for(var yt=Array(bt),mt=0;mt<bt;mt++)yt[mt]=arguments[mt+2];Z.children=yt}return U(z.type,ft,Z)},se.createContext=function(z){return z={$$typeof:d,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},se.createElement=function(z,et,St){var Z,ft={},bt=null;if(et!=null)for(Z in et.key!==void 0&&(bt=""+et.key),et)q.call(et,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(ft[Z]=et[Z]);var yt=arguments.length-2;if(yt===1)ft.children=St;else if(1<yt){for(var mt=Array(yt),Rt=0;Rt<yt;Rt++)mt[Rt]=arguments[Rt+2];ft.children=mt}if(z&&z.defaultProps)for(Z in yt=z.defaultProps,yt)ft[Z]===void 0&&(ft[Z]=yt[Z]);return U(z,bt,ft)},se.createRef=function(){return{current:null}},se.forwardRef=function(z){return{$$typeof:h,render:z}},se.isValidElement=V,se.lazy=function(z){return{$$typeof:g,_payload:{_status:-1,_result:z},_init:K}},se.memo=function(z,et){return{$$typeof:m,type:z,compare:et===void 0?null:et}},se.startTransition=function(z){var et=P.T,St={};P.T=St;try{var Z=z(),ft=P.S;ft!==null&&ft(St,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(I,Mt)}catch(bt){Mt(bt)}finally{et!==null&&St.types!==null&&(et.types=St.types),P.T=et}},se.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},se.use=function(z){return P.H.use(z)},se.useActionState=function(z,et,St){return P.H.useActionState(z,et,St)},se.useCallback=function(z,et){return P.H.useCallback(z,et)},se.useContext=function(z){return P.H.useContext(z)},se.useDebugValue=function(){},se.useDeferredValue=function(z,et){return P.H.useDeferredValue(z,et)},se.useEffect=function(z,et){return P.H.useEffect(z,et)},se.useEffectEvent=function(z){return P.H.useEffectEvent(z)},se.useId=function(){return P.H.useId()},se.useImperativeHandle=function(z,et,St){return P.H.useImperativeHandle(z,et,St)},se.useInsertionEffect=function(z,et){return P.H.useInsertionEffect(z,et)},se.useLayoutEffect=function(z,et){return P.H.useLayoutEffect(z,et)},se.useMemo=function(z,et){return P.H.useMemo(z,et)},se.useOptimistic=function(z,et){return P.H.useOptimistic(z,et)},se.useReducer=function(z,et,St){return P.H.useReducer(z,et,St)},se.useRef=function(z){return P.H.useRef(z)},se.useState=function(z){return P.H.useState(z)},se.useSyncExternalStore=function(z,et,St){return P.H.useSyncExternalStore(z,et,St)},se.useTransition=function(){return P.H.useTransition()},se.version="19.2.8",se}var W0;function Xh(){return W0||(W0=1,pd.exports=eS()),pd.exports}var ne=Xh();const nS=uv(ne);var md={exports:{}},Bo={},gd={exports:{}},_d={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q0;function iS(){return q0||(q0=1,function(r){function t(B,Q){var K=B.length;B.push(Q);t:for(;0<K;){var Mt=K-1>>>1,Tt=B[Mt];if(0<l(Tt,Q))B[Mt]=Q,B[K]=Tt,K=Mt;else break t}}function i(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var Q=B[0],K=B.pop();if(K!==Q){B[0]=K;t:for(var Mt=0,Tt=B.length,z=Tt>>>1;Mt<z;){var et=2*(Mt+1)-1,St=B[et],Z=et+1,ft=B[Z];if(0>l(St,K))Z<Tt&&0>l(ft,St)?(B[Mt]=ft,B[Z]=K,Mt=Z):(B[Mt]=St,B[et]=K,Mt=et);else if(Z<Tt&&0>l(ft,K))B[Mt]=ft,B[Z]=K,Mt=Z;else break t}}return Q}function l(B,Q){var K=B.sortIndex-Q.sortIndex;return K!==0?K:B.id-Q.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();r.unstable_now=function(){return d.now()-h}}var p=[],m=[],g=1,_=null,y=3,M=!1,b=!1,A=!1,S=!1,v=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function R(B){for(var Q=i(m);Q!==null;){if(Q.callback===null)s(m);else if(Q.startTime<=B)s(m),Q.sortIndex=Q.expirationTime,t(p,Q);else break;Q=i(m)}}function j(B){if(A=!1,R(B),!b)if(i(p)!==null)b=!0,I||(I=!0,lt());else{var Q=i(m);Q!==null&&vt(j,Q.startTime-B)}}var I=!1,P=-1,q=5,U=-1;function D(){return S?!0:!(r.unstable_now()-U<q)}function V(){if(S=!1,I){var B=r.unstable_now();U=B;var Q=!0;try{t:{b=!1,A&&(A=!1,O(P),P=-1),M=!0;var K=y;try{e:{for(R(B),_=i(p);_!==null&&!(_.expirationTime>B&&D());){var Mt=_.callback;if(typeof Mt=="function"){_.callback=null,y=_.priorityLevel;var Tt=Mt(_.expirationTime<=B);if(B=r.unstable_now(),typeof Tt=="function"){_.callback=Tt,R(B),Q=!0;break e}_===i(p)&&s(p),R(B)}else s(p);_=i(p)}if(_!==null)Q=!0;else{var z=i(m);z!==null&&vt(j,z.startTime-B),Q=!1}}break t}finally{_=null,y=K,M=!1}Q=void 0}}finally{Q?lt():I=!1}}}var lt;if(typeof N=="function")lt=function(){N(V)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,dt=ot.port2;ot.port1.onmessage=V,lt=function(){dt.postMessage(null)}}else lt=function(){v(V,0)};function vt(B,Q){P=v(function(){B(r.unstable_now())},Q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(B){B.callback=null},r.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<B?Math.floor(1e3/B):5},r.unstable_getCurrentPriorityLevel=function(){return y},r.unstable_next=function(B){switch(y){case 1:case 2:case 3:var Q=3;break;default:Q=y}var K=y;y=Q;try{return B()}finally{y=K}},r.unstable_requestPaint=function(){S=!0},r.unstable_runWithPriority=function(B,Q){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var K=y;y=B;try{return Q()}finally{y=K}},r.unstable_scheduleCallback=function(B,Q,K){var Mt=r.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?Mt+K:Mt):K=Mt,B){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=K+Tt,B={id:g++,callback:Q,priorityLevel:B,startTime:K,expirationTime:Tt,sortIndex:-1},K>Mt?(B.sortIndex=K,t(m,B),i(p)===null&&B===i(m)&&(A?(O(P),P=-1):A=!0,vt(j,K-Mt))):(B.sortIndex=Tt,t(p,B),b||M||(b=!0,I||(I=!0,lt()))),B},r.unstable_shouldYield=D,r.unstable_wrapCallback=function(B){var Q=y;return function(){var K=y;y=Q;try{return B.apply(this,arguments)}finally{y=K}}}}(_d)),_d}var Y0;function aS(){return Y0||(Y0=1,gd.exports=iS()),gd.exports}var vd={exports:{}},Dn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z0;function sS(){if(Z0)return Dn;Z0=1;var r=Xh();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,g){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:p,containerInfo:m,implementation:g}}var d=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Dn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Dn.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,g)},Dn.flushSync=function(p){var m=d.T,g=s.p;try{if(d.T=null,s.p=2,p)return p()}finally{d.T=m,s.p=g,s.d.f()}},Dn.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(p,m))},Dn.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},Dn.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,_=h(g,m.crossOrigin),y=typeof m.integrity=="string"?m.integrity:void 0,M=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?s.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:_,integrity:y,fetchPriority:M}):g==="script"&&s.d.X(p,{crossOrigin:_,integrity:y,fetchPriority:M,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Dn.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=h(m.as,m.crossOrigin);s.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&s.d.M(p)},Dn.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,_=h(g,m.crossOrigin);s.d.L(p,g,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Dn.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=h(m.as,m.crossOrigin);s.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else s.d.m(p)},Dn.requestFormReset=function(p){s.d.r(p)},Dn.unstable_batchedUpdates=function(p,m){return p(m)},Dn.useFormState=function(p,m,g){return d.H.useFormState(p,m,g)},Dn.useFormStatus=function(){return d.H.useHostTransitionStatus()},Dn.version="19.2.8",Dn}var K0;function rS(){if(K0)return vd.exports;K0=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),vd.exports=sS(),vd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q0;function oS(){if(Q0)return Bo;Q0=1;var r=aS(),t=Xh(),i=rS();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===o)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=f;else{for(var x=!1,E=u.child;E;){if(E===a){x=!0,a=u,o=f;break}if(E===o){x=!0,o=u,a=f;break}E=E.sibling}if(!x){for(E=f.child;E;){if(E===a){x=!0,a=f,o=u;break}if(E===o){x=!0,o=f,a=u;break}E=E.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var _=Object.assign,y=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),O=Symbol.for("react.consumer"),N=Symbol.for("react.context"),R=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),U=Symbol.for("react.activity"),D=Symbol.for("react.memo_cache_sentinel"),V=Symbol.iterator;function lt(e){return e===null||typeof e!="object"?null:(e=V&&e[V]||e["@@iterator"],typeof e=="function"?e:null)}var ot=Symbol.for("react.client.reference");function dt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ot?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case A:return"Fragment";case v:return"Profiler";case S:return"StrictMode";case j:return"Suspense";case I:return"SuspenseList";case U:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case b:return"Portal";case N:return e.displayName||"Context";case O:return(e._context.displayName||"Context")+".Consumer";case R:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case P:return n=e.displayName||null,n!==null?n:dt(e.type)||"Memo";case q:n=e._payload,e=e._init;try{return dt(e(n))}catch{}}return null}var vt=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K={pending:!1,data:null,method:null,action:null},Mt=[],Tt=-1;function z(e){return{current:e}}function et(e){0>Tt||(e.current=Mt[Tt],Mt[Tt]=null,Tt--)}function St(e,n){Tt++,Mt[Tt]=e.current,e.current=n}var Z=z(null),ft=z(null),bt=z(null),yt=z(null);function mt(e,n){switch(St(bt,n),St(ft,e),St(Z,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?d0(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=d0(n),e=h0(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}et(Z),St(Z,e)}function Rt(){et(Z),et(ft),et(bt)}function Bt(e){e.memoizedState!==null&&St(yt,e);var n=Z.current,a=h0(n,e.type);n!==a&&(St(ft,e),St(Z,a))}function Te(e){ft.current===e&&(et(Z),et(ft)),yt.current===e&&(et(yt),No._currentValue=K)}var Ce,re;function H(e){if(Ce===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ce=n&&n[1]||"",re=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ce+e+re}var rn=!1;function ce(e,n){if(!e||rn)return"";rn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(rt){var nt=rt}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(rt){nt=rt}e.call(_t.prototype)}}else{try{throw Error()}catch(rt){nt=rt}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(rt){if(rt&&nt&&typeof rt.stack=="string")return[rt.stack,nt.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),x=f[0],E=f[1];if(x&&E){var F=x.split(`
`),tt=E.split(`
`);for(u=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;u<tt.length&&!tt[u].includes("DetermineComponentFrameRoot");)u++;if(o===F.length||u===tt.length)for(o=F.length-1,u=tt.length-1;1<=o&&0<=u&&F[o]!==tt[u];)u--;for(;1<=o&&0<=u;o--,u--)if(F[o]!==tt[u]){if(o!==1||u!==1)do if(o--,u--,0>u||F[o]!==tt[u]){var ut=`
`+F[o].replace(" at new "," at ");return e.displayName&&ut.includes("<anonymous>")&&(ut=ut.replace("<anonymous>",e.displayName)),ut}while(1<=o&&0<=u);break}}}finally{rn=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?H(a):""}function ae(e,n){switch(e.tag){case 26:case 27:case 5:return H(e.type);case 16:return H("Lazy");case 13:return e.child!==n&&n!==null?H("Suspense Fallback"):H("Suspense");case 19:return H("SuspenseList");case 0:case 15:return ce(e.type,!1);case 11:return ce(e.type.render,!1);case 1:return ce(e.type,!0);case 31:return H("Activity");default:return""}}function jt(e){try{var n="",a=null;do n+=ae(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var De=Object.prototype.hasOwnProperty,Gt=r.unstable_scheduleCallback,L=r.unstable_cancelCallback,T=r.unstable_shouldYield,it=r.unstable_requestPaint,ht=r.unstable_now,Et=r.unstable_getCurrentPriorityLevel,gt=r.unstable_ImmediatePriority,Xt=r.unstable_UserBlockingPriority,Ut=r.unstable_NormalPriority,Ft=r.unstable_LowPriority,_e=r.unstable_IdlePriority,Ct=r.log,Ht=r.unstable_setDisableYieldValue,Kt=null,Wt=null;function Pt(e){if(typeof Ct=="function"&&Ht(e),Wt&&typeof Wt.setStrictMode=="function")try{Wt.setStrictMode(Kt,e)}catch{}}var Jt=Math.clz32?Math.clz32:X,oe=Math.log,Be=Math.LN2;function X(e){return e>>>=0,e===0?32:31-(oe(e)/Be|0)|0}var wt=256,ct=262144,xt=4194304;function Dt(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Lt(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,f=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var E=o&134217727;return E!==0?(o=E&~f,o!==0?u=Dt(o):(x&=E,x!==0?u=Dt(x):a||(a=E&~e,a!==0&&(u=Dt(a))))):(E=o&~f,E!==0?u=Dt(E):x!==0?u=Dt(x):a||(a=o&~e,a!==0&&(u=Dt(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function $t(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Ke(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hn(){var e=xt;return xt<<=1,(xt&62914560)===0&&(xt=4194304),e}function we(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Mn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function vi(e,n,a,o,u,f){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var E=e.entanglements,F=e.expirationTimes,tt=e.hiddenUpdates;for(a=x&~a;0<a;){var ut=31-Jt(a),_t=1<<ut;E[ut]=0,F[ut]=-1;var nt=tt[ut];if(nt!==null)for(tt[ut]=null,ut=0;ut<nt.length;ut++){var rt=nt[ut];rt!==null&&(rt.lane&=-536870913)}a&=~_t}o!==0&&jr(e,o,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(x&~n))}function jr(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-Jt(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function Xr(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-Jt(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function Ni(e,n){var a=n&-n;return a=(a&42)!==0?1:$a(a),(a&(e.suspendedLanes|n))!==0?0:a}function $a(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Os(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Wr(){var e=Q.p;return e!==0?e:(e=window.event,e===void 0?32:P0(e.type))}function ts(e,n){var a=Q.p;try{return Q.p=e,n()}finally{Q.p=a}}var xi=Math.random().toString(36).slice(2),Je="__reactFiber$"+xi,bn="__reactProps$"+xi,Gi="__reactContainer$"+xi,qr="__reactEvents$"+xi,ru="__reactListeners$"+xi,ou="__reactHandles$"+xi,nl="__reactResources$"+xi,es="__reactMarker$"+xi;function Yr(e){delete e[Je],delete e[bn],delete e[qr],delete e[ru],delete e[ou]}function C(e){var n=e[Je];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Gi]||a[Je]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=y0(e);e!==null;){if(a=e[Je])return a;e=y0(e)}return n}e=a,a=e.parentNode}return null}function W(e){if(e=e[Je]||e[Gi]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function at(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function st(e){var n=e[nl];return n||(n=e[nl]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function k(e){e[es]=!0}var At=new Set,Nt={};function zt(e,n){It(e,n),It(e+"Capture",n)}function It(e,n){for(Nt[e]=n,e=0;e<n.length;e++)At.add(n[e])}var te=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ee={},qt={};function ye(e){return De.call(qt,e)?!0:De.call(ee,e)?!1:te.test(e)?qt[e]=!0:(ee[e]=!0,!1)}function Se(e,n,a){if(ye(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function qe(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function Ue(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+o)}}function ie(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Zt(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function pn(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ae(e){if(!e._valueTracker){var n=Zt(e)?"checked":"value";e._valueTracker=pn(e,n,""+e[n])}}function Vn(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=Zt(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}function yi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Nn=/[\n"\\]/g;function vn(e){return e.replace(Nn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Fe(e,n,a,o,u,f,x,E){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ie(n)):e.value!==""+ie(n)&&(e.value=""+ie(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?wn(e,x,ie(n)):a!=null?wn(e,x,ie(a)):o!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?e.name=""+ie(E):e.removeAttribute("name")}function On(e,n,a,o,u,f,x,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Ae(e);return}a=a!=null?""+ie(a):"",n=n!=null?""+ie(n):a,E||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=E?e.checked:!!o,e.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),Ae(e)}function wn(e,n,a){n==="number"&&yi(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function $e(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+ie(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function En(e,n,a){if(n!=null&&(n=""+ie(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ie(a):""}function zs(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(vt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=ie(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),Ae(e)}function Gn(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Wv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function cp(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||Wv.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function up(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&cp(e,u,o)}else for(var f in n)n.hasOwnProperty(f)&&cp(e,f,n[f])}function lu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Yv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function il(e){return Yv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ki(){}var cu=null;function uu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ps=null,Is=null;function fp(e){var n=W(e);if(n&&(e=n.stateNode)){var a=e[bn]||null;t:switch(e=n.stateNode,n.type){case"input":if(Fe(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+vn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[bn]||null;if(!u)throw Error(s(90));Fe(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&Vn(o)}break t;case"textarea":En(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&$e(e,!!a.multiple,n,!1)}}}var fu=!1;function dp(e,n,a){if(fu)return e(n,a);fu=!0;try{var o=e(n);return o}finally{if(fu=!1,(Ps!==null||Is!==null)&&(jl(),Ps&&(n=Ps,e=Is,Is=Ps=null,fp(n),e)))for(n=0;n<e.length;n++)fp(e[n])}}function Zr(e,n){var a=e.stateNode;if(a===null)return null;var o=a[bn]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ji=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),du=!1;if(ji)try{var Kr={};Object.defineProperty(Kr,"passive",{get:function(){du=!0}}),window.addEventListener("test",Kr,Kr),window.removeEventListener("test",Kr,Kr)}catch{du=!1}var ga=null,hu=null,al=null;function hp(){if(al)return al;var e,n=hu,a=n.length,o,u="value"in ga?ga.value:ga.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var x=a-e;for(o=1;o<=x&&n[a-o]===u[f-o];o++);return al=u.slice(e,1<o?1-o:void 0)}function sl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function rl(){return!0}function pp(){return!1}function kn(e){function n(a,o,u,f,x){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var E in e)e.hasOwnProperty(E)&&(a=e[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?rl:pp,this.isPropagationStopped=pp,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=rl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=rl)},persist:function(){},isPersistent:rl}),n}var ns={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ol=kn(ns),Qr=_({},ns,{view:0,detail:0}),Zv=kn(Qr),pu,mu,Jr,ll=_({},Qr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_u,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Jr&&(Jr&&e.type==="mousemove"?(pu=e.screenX-Jr.screenX,mu=e.screenY-Jr.screenY):mu=pu=0,Jr=e),pu)},movementY:function(e){return"movementY"in e?e.movementY:mu}}),mp=kn(ll),Kv=_({},ll,{dataTransfer:0}),Qv=kn(Kv),Jv=_({},Qr,{relatedTarget:0}),gu=kn(Jv),$v=_({},ns,{animationName:0,elapsedTime:0,pseudoElement:0}),tx=kn($v),ex=_({},ns,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),nx=kn(ex),ix=_({},ns,{data:0}),gp=kn(ix),ax={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ox(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=rx[e])?!!n[e]:!1}function _u(){return ox}var lx=_({},Qr,{key:function(e){if(e.key){var n=ax[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=sl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?sx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_u,charCode:function(e){return e.type==="keypress"?sl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?sl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cx=kn(lx),ux=_({},ll,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_p=kn(ux),fx=_({},Qr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_u}),dx=kn(fx),hx=_({},ns,{propertyName:0,elapsedTime:0,pseudoElement:0}),px=kn(hx),mx=_({},ll,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gx=kn(mx),_x=_({},ns,{newState:0,oldState:0}),vx=kn(_x),xx=[9,13,27,32],vu=ji&&"CompositionEvent"in window,$r=null;ji&&"documentMode"in document&&($r=document.documentMode);var yx=ji&&"TextEvent"in window&&!$r,vp=ji&&(!vu||$r&&8<$r&&11>=$r),xp=" ",yp=!1;function Sp(e,n){switch(e){case"keyup":return xx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Bs=!1;function Sx(e,n){switch(e){case"compositionend":return Mp(n);case"keypress":return n.which!==32?null:(yp=!0,xp);case"textInput":return e=n.data,e===xp&&yp?null:e;default:return null}}function Mx(e,n){if(Bs)return e==="compositionend"||!vu&&Sp(e,n)?(e=hp(),al=hu=ga=null,Bs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return vp&&n.locale!=="ko"?null:n.data;default:return null}}var bx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bp(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!bx[e.type]:n==="textarea"}function Ep(e,n,a,o){Ps?Is?Is.push(o):Is=[o]:Ps=o,n=Ql(n,"onChange"),0<n.length&&(a=new ol("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var to=null,eo=null;function Ex(e){r0(e,0)}function cl(e){var n=at(e);if(Vn(n))return e}function Tp(e,n){if(e==="change")return n}var Ap=!1;if(ji){var xu;if(ji){var yu="oninput"in document;if(!yu){var Rp=document.createElement("div");Rp.setAttribute("oninput","return;"),yu=typeof Rp.oninput=="function"}xu=yu}else xu=!1;Ap=xu&&(!document.documentMode||9<document.documentMode)}function Cp(){to&&(to.detachEvent("onpropertychange",wp),eo=to=null)}function wp(e){if(e.propertyName==="value"&&cl(eo)){var n=[];Ep(n,eo,e,uu(e)),dp(Ex,n)}}function Tx(e,n,a){e==="focusin"?(Cp(),to=n,eo=a,to.attachEvent("onpropertychange",wp)):e==="focusout"&&Cp()}function Ax(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return cl(eo)}function Rx(e,n){if(e==="click")return cl(n)}function Cx(e,n){if(e==="input"||e==="change")return cl(n)}function wx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Qn=typeof Object.is=="function"?Object.is:wx;function no(e,n){if(Qn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!De.call(n,u)||!Qn(e[u],n[u]))return!1}return!0}function Dp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Up(e,n){var a=Dp(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Dp(a)}}function Lp(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Lp(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Np(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=yi(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=yi(e.document)}return n}function Su(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Dx=ji&&"documentMode"in document&&11>=document.documentMode,Fs=null,Mu=null,io=null,bu=!1;function Op(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bu||Fs==null||Fs!==yi(o)||(o=Fs,"selectionStart"in o&&Su(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),io&&no(io,o)||(io=o,o=Ql(Mu,"onSelect"),0<o.length&&(n=new ol("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=Fs)))}function is(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Hs={animationend:is("Animation","AnimationEnd"),animationiteration:is("Animation","AnimationIteration"),animationstart:is("Animation","AnimationStart"),transitionrun:is("Transition","TransitionRun"),transitionstart:is("Transition","TransitionStart"),transitioncancel:is("Transition","TransitionCancel"),transitionend:is("Transition","TransitionEnd")},Eu={},zp={};ji&&(zp=document.createElement("div").style,"AnimationEvent"in window||(delete Hs.animationend.animation,delete Hs.animationiteration.animation,delete Hs.animationstart.animation),"TransitionEvent"in window||delete Hs.transitionend.transition);function as(e){if(Eu[e])return Eu[e];if(!Hs[e])return e;var n=Hs[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in zp)return Eu[e]=n[a];return e}var Pp=as("animationend"),Ip=as("animationiteration"),Bp=as("animationstart"),Ux=as("transitionrun"),Lx=as("transitionstart"),Nx=as("transitioncancel"),Fp=as("transitionend"),Hp=new Map,Tu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Tu.push("scrollEnd");function Si(e,n){Hp.set(e,n),zt(n,[e])}var ul=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ri=[],Vs=0,Au=0;function fl(){for(var e=Vs,n=Au=Vs=0;n<e;){var a=ri[n];ri[n++]=null;var o=ri[n];ri[n++]=null;var u=ri[n];ri[n++]=null;var f=ri[n];if(ri[n++]=null,o!==null&&u!==null){var x=o.pending;x===null?u.next=u:(u.next=x.next,x.next=u),o.pending=u}f!==0&&Vp(a,u,f)}}function dl(e,n,a,o){ri[Vs++]=e,ri[Vs++]=n,ri[Vs++]=a,ri[Vs++]=o,Au|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Ru(e,n,a,o){return dl(e,n,a,o),hl(e)}function ss(e,n){return dl(e,null,null,n),hl(e)}function Vp(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Jt(a),e=f.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function hl(e){if(50<Ao)throw Ao=0,If=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Gs={};function Ox(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,n,a,o){return new Ox(e,n,a,o)}function Cu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xi(e,n){var a=e.alternate;return a===null?(a=Jn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Gp(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function pl(e,n,a,o,u,f){var x=0;if(o=e,typeof e=="function")Cu(e)&&(x=1);else if(typeof e=="string")x=Fy(e,a,Z.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case U:return e=Jn(31,a,n,u),e.elementType=U,e.lanes=f,e;case A:return rs(a.children,u,f,n);case S:x=8,u|=24;break;case v:return e=Jn(12,a,n,u|2),e.elementType=v,e.lanes=f,e;case j:return e=Jn(13,a,n,u),e.elementType=j,e.lanes=f,e;case I:return e=Jn(19,a,n,u),e.elementType=I,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case N:x=10;break t;case O:x=9;break t;case R:x=11;break t;case P:x=14;break t;case q:x=16,o=null;break t}x=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=Jn(x,a,n,u),n.elementType=e,n.type=o,n.lanes=f,n}function rs(e,n,a,o){return e=Jn(7,e,o,n),e.lanes=a,e}function wu(e,n,a){return e=Jn(6,e,null,n),e.lanes=a,e}function kp(e){var n=Jn(18,null,null,0);return n.stateNode=e,n}function Du(e,n,a){return n=Jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var jp=new WeakMap;function oi(e,n){if(typeof e=="object"&&e!==null){var a=jp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:jt(n)},jp.set(e,n),n)}return{value:e,source:n,stack:jt(n)}}var ks=[],js=0,ml=null,ao=0,li=[],ci=0,_a=null,Oi=1,zi="";function Wi(e,n){ks[js++]=ao,ks[js++]=ml,ml=e,ao=n}function Xp(e,n,a){li[ci++]=Oi,li[ci++]=zi,li[ci++]=_a,_a=e;var o=Oi;e=zi;var u=32-Jt(o)-1;o&=~(1<<u),a+=1;var f=32-Jt(n)+u;if(30<f){var x=u-u%5;f=(o&(1<<x)-1).toString(32),o>>=x,u-=x,Oi=1<<32-Jt(n)+u|a<<u|o,zi=f+e}else Oi=1<<f|a<<u|o,zi=e}function Uu(e){e.return!==null&&(Wi(e,1),Xp(e,1,0))}function Lu(e){for(;e===ml;)ml=ks[--js],ks[js]=null,ao=ks[--js],ks[js]=null;for(;e===_a;)_a=li[--ci],li[ci]=null,zi=li[--ci],li[ci]=null,Oi=li[--ci],li[ci]=null}function Wp(e,n){li[ci++]=Oi,li[ci++]=zi,li[ci++]=_a,Oi=n.id,zi=n.overflow,_a=e}var Tn=null,Ye=null,Me=!1,va=null,ui=!1,Nu=Error(s(519));function xa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw so(oi(n,e)),Nu}function qp(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[Je]=e,n[bn]=o,a){case"dialog":ge("cancel",n),ge("close",n);break;case"iframe":case"object":case"embed":ge("load",n);break;case"video":case"audio":for(a=0;a<Co.length;a++)ge(Co[a],n);break;case"source":ge("error",n);break;case"img":case"image":case"link":ge("error",n),ge("load",n);break;case"details":ge("toggle",n);break;case"input":ge("invalid",n),On(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":ge("invalid",n);break;case"textarea":ge("invalid",n),zs(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||u0(n.textContent,a)?(o.popover!=null&&(ge("beforetoggle",n),ge("toggle",n)),o.onScroll!=null&&ge("scroll",n),o.onScrollEnd!=null&&ge("scrollend",n),o.onClick!=null&&(n.onclick=ki),n=!0):n=!1,n||xa(e,!0)}function Yp(e){for(Tn=e.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:ui=!1;return;case 27:case 3:ui=!0;return;default:Tn=Tn.return}}function Xs(e){if(e!==Tn)return!1;if(!Me)return Yp(e),Me=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Jf(e.type,e.memoizedProps)),a=!a),a&&Ye&&xa(e),Yp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ye=x0(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ye=x0(e)}else n===27?(n=Ye,Na(e.type)?(e=id,id=null,Ye=e):Ye=n):Ye=Tn?di(e.stateNode.nextSibling):null;return!0}function os(){Ye=Tn=null,Me=!1}function Ou(){var e=va;return e!==null&&(qn===null?qn=e:qn.push.apply(qn,e),va=null),e}function so(e){va===null?va=[e]:va.push(e)}var zu=z(null),ls=null,qi=null;function ya(e,n,a){St(zu,n._currentValue),n._currentValue=a}function Yi(e){e._currentValue=zu.current,et(zu)}function Pu(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function Iu(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var E=f;f=u;for(var F=0;F<n.length;F++)if(E.context===n[F]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),Pu(f.return,a,e),o||(x=null);break t}f=E.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),Pu(x,a,e),x=null}else x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===e){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Ws(e,n,a,o){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var E=u.type;Qn(u.pendingProps.value,x.value)||(e!==null?e.push(E):e=[E])}}else if(u===yt.current){if(x=u.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(No):e=[No])}u=u.return}e!==null&&Iu(n,e,a,o),n.flags|=262144}function gl(e){for(e=e.firstContext;e!==null;){if(!Qn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function cs(e){ls=e,qi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function An(e){return Zp(ls,e)}function _l(e,n){return ls===null&&cs(e),Zp(e,n)}function Zp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},qi===null){if(e===null)throw Error(s(308));qi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else qi=qi.next=n;return a}var zx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},Px=r.unstable_scheduleCallback,Ix=r.unstable_NormalPriority,on={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Bu(){return{controller:new zx,data:new Map,refCount:0}}function ro(e){e.refCount--,e.refCount===0&&Px(Ix,function(){e.controller.abort()})}var oo=null,Fu=0,qs=0,Ys=null;function Bx(e,n){if(oo===null){var a=oo=[];Fu=0,qs=kf(),Ys={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Fu++,n.then(Kp,Kp),n}function Kp(){if(--Fu===0&&oo!==null){Ys!==null&&(Ys.status="fulfilled");var e=oo;oo=null,qs=0,Ys=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Fx(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var Qp=B.S;B.S=function(e,n){Og=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Bx(e,n),Qp!==null&&Qp(e,n)};var us=z(null);function Hu(){var e=us.current;return e!==null?e:Xe.pooledCache}function vl(e,n){n===null?St(us,us.current):St(us,n.pool)}function Jp(){var e=Hu();return e===null?null:{parent:on._currentValue,pool:e}}var Zs=Error(s(460)),Vu=Error(s(474)),xl=Error(s(542)),yl={then:function(){}};function $p(e){return e=e.status,e==="fulfilled"||e==="rejected"}function tm(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(ki,ki),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,nm(e),e;default:if(typeof n.status=="string")n.then(ki,ki);else{if(e=Xe,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,nm(e),e}throw ds=n,Zs}}function fs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ds=a,Zs):a}}var ds=null;function em(){if(ds===null)throw Error(s(459));var e=ds;return ds=null,e}function nm(e){if(e===Zs||e===xl)throw Error(s(483))}var Ks=null,lo=0;function Sl(e){var n=lo;return lo+=1,Ks===null&&(Ks=[]),tm(Ks,e,n)}function co(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Ml(e,n){throw n.$$typeof===y?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function im(e){function n(Y,G){if(e){var $=Y.deletions;$===null?(Y.deletions=[G],Y.flags|=16):$.push(G)}}function a(Y,G){if(!e)return null;for(;G!==null;)n(Y,G),G=G.sibling;return null}function o(Y){for(var G=new Map;Y!==null;)Y.key!==null?G.set(Y.key,Y):G.set(Y.index,Y),Y=Y.sibling;return G}function u(Y,G){return Y=Xi(Y,G),Y.index=0,Y.sibling=null,Y}function f(Y,G,$){return Y.index=$,e?($=Y.alternate,$!==null?($=$.index,$<G?(Y.flags|=67108866,G):$):(Y.flags|=67108866,G)):(Y.flags|=1048576,G)}function x(Y){return e&&Y.alternate===null&&(Y.flags|=67108866),Y}function E(Y,G,$,pt){return G===null||G.tag!==6?(G=wu($,Y.mode,pt),G.return=Y,G):(G=u(G,$),G.return=Y,G)}function F(Y,G,$,pt){var Yt=$.type;return Yt===A?ut(Y,G,$.props.children,pt,$.key):G!==null&&(G.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===q&&fs(Yt)===G.type)?(G=u(G,$.props),co(G,$),G.return=Y,G):(G=pl($.type,$.key,$.props,null,Y.mode,pt),co(G,$),G.return=Y,G)}function tt(Y,G,$,pt){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=Du($,Y.mode,pt),G.return=Y,G):(G=u(G,$.children||[]),G.return=Y,G)}function ut(Y,G,$,pt,Yt){return G===null||G.tag!==7?(G=rs($,Y.mode,pt,Yt),G.return=Y,G):(G=u(G,$),G.return=Y,G)}function _t(Y,G,$){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=wu(""+G,Y.mode,$),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case M:return $=pl(G.type,G.key,G.props,null,Y.mode,$),co($,G),$.return=Y,$;case b:return G=Du(G,Y.mode,$),G.return=Y,G;case q:return G=fs(G),_t(Y,G,$)}if(vt(G)||lt(G))return G=rs(G,Y.mode,$,null),G.return=Y,G;if(typeof G.then=="function")return _t(Y,Sl(G),$);if(G.$$typeof===N)return _t(Y,_l(Y,G),$);Ml(Y,G)}return null}function nt(Y,G,$,pt){var Yt=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Yt!==null?null:E(Y,G,""+$,pt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case M:return $.key===Yt?F(Y,G,$,pt):null;case b:return $.key===Yt?tt(Y,G,$,pt):null;case q:return $=fs($),nt(Y,G,$,pt)}if(vt($)||lt($))return Yt!==null?null:ut(Y,G,$,pt,null);if(typeof $.then=="function")return nt(Y,G,Sl($),pt);if($.$$typeof===N)return nt(Y,G,_l(Y,$),pt);Ml(Y,$)}return null}function rt(Y,G,$,pt,Yt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Y=Y.get($)||null,E(G,Y,""+pt,Yt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case M:return Y=Y.get(pt.key===null?$:pt.key)||null,F(G,Y,pt,Yt);case b:return Y=Y.get(pt.key===null?$:pt.key)||null,tt(G,Y,pt,Yt);case q:return pt=fs(pt),rt(Y,G,$,pt,Yt)}if(vt(pt)||lt(pt))return Y=Y.get($)||null,ut(G,Y,pt,Yt,null);if(typeof pt.then=="function")return rt(Y,G,$,Sl(pt),Yt);if(pt.$$typeof===N)return rt(Y,G,$,_l(G,pt),Yt);Ml(G,pt)}return null}function Vt(Y,G,$,pt){for(var Yt=null,Le=null,kt=G,ue=G=0,xe=null;kt!==null&&ue<$.length;ue++){kt.index>ue?(xe=kt,kt=null):xe=kt.sibling;var Ne=nt(Y,kt,$[ue],pt);if(Ne===null){kt===null&&(kt=xe);break}e&&kt&&Ne.alternate===null&&n(Y,kt),G=f(Ne,G,ue),Le===null?Yt=Ne:Le.sibling=Ne,Le=Ne,kt=xe}if(ue===$.length)return a(Y,kt),Me&&Wi(Y,ue),Yt;if(kt===null){for(;ue<$.length;ue++)kt=_t(Y,$[ue],pt),kt!==null&&(G=f(kt,G,ue),Le===null?Yt=kt:Le.sibling=kt,Le=kt);return Me&&Wi(Y,ue),Yt}for(kt=o(kt);ue<$.length;ue++)xe=rt(kt,Y,ue,$[ue],pt),xe!==null&&(e&&xe.alternate!==null&&kt.delete(xe.key===null?ue:xe.key),G=f(xe,G,ue),Le===null?Yt=xe:Le.sibling=xe,Le=xe);return e&&kt.forEach(function(Ba){return n(Y,Ba)}),Me&&Wi(Y,ue),Yt}function Qt(Y,G,$,pt){if($==null)throw Error(s(151));for(var Yt=null,Le=null,kt=G,ue=G=0,xe=null,Ne=$.next();kt!==null&&!Ne.done;ue++,Ne=$.next()){kt.index>ue?(xe=kt,kt=null):xe=kt.sibling;var Ba=nt(Y,kt,Ne.value,pt);if(Ba===null){kt===null&&(kt=xe);break}e&&kt&&Ba.alternate===null&&n(Y,kt),G=f(Ba,G,ue),Le===null?Yt=Ba:Le.sibling=Ba,Le=Ba,kt=xe}if(Ne.done)return a(Y,kt),Me&&Wi(Y,ue),Yt;if(kt===null){for(;!Ne.done;ue++,Ne=$.next())Ne=_t(Y,Ne.value,pt),Ne!==null&&(G=f(Ne,G,ue),Le===null?Yt=Ne:Le.sibling=Ne,Le=Ne);return Me&&Wi(Y,ue),Yt}for(kt=o(kt);!Ne.done;ue++,Ne=$.next())Ne=rt(kt,Y,ue,Ne.value,pt),Ne!==null&&(e&&Ne.alternate!==null&&kt.delete(Ne.key===null?ue:Ne.key),G=f(Ne,G,ue),Le===null?Yt=Ne:Le.sibling=Ne,Le=Ne);return e&&kt.forEach(function(Ky){return n(Y,Ky)}),Me&&Wi(Y,ue),Yt}function Ge(Y,G,$,pt){if(typeof $=="object"&&$!==null&&$.type===A&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case M:t:{for(var Yt=$.key;G!==null;){if(G.key===Yt){if(Yt=$.type,Yt===A){if(G.tag===7){a(Y,G.sibling),pt=u(G,$.props.children),pt.return=Y,Y=pt;break t}}else if(G.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===q&&fs(Yt)===G.type){a(Y,G.sibling),pt=u(G,$.props),co(pt,$),pt.return=Y,Y=pt;break t}a(Y,G);break}else n(Y,G);G=G.sibling}$.type===A?(pt=rs($.props.children,Y.mode,pt,$.key),pt.return=Y,Y=pt):(pt=pl($.type,$.key,$.props,null,Y.mode,pt),co(pt,$),pt.return=Y,Y=pt)}return x(Y);case b:t:{for(Yt=$.key;G!==null;){if(G.key===Yt)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){a(Y,G.sibling),pt=u(G,$.children||[]),pt.return=Y,Y=pt;break t}else{a(Y,G);break}else n(Y,G);G=G.sibling}pt=Du($,Y.mode,pt),pt.return=Y,Y=pt}return x(Y);case q:return $=fs($),Ge(Y,G,$,pt)}if(vt($))return Vt(Y,G,$,pt);if(lt($)){if(Yt=lt($),typeof Yt!="function")throw Error(s(150));return $=Yt.call($),Qt(Y,G,$,pt)}if(typeof $.then=="function")return Ge(Y,G,Sl($),pt);if($.$$typeof===N)return Ge(Y,G,_l(Y,$),pt);Ml(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,G!==null&&G.tag===6?(a(Y,G.sibling),pt=u(G,$),pt.return=Y,Y=pt):(a(Y,G),pt=wu($,Y.mode,pt),pt.return=Y,Y=pt),x(Y)):a(Y,G)}return function(Y,G,$,pt){try{lo=0;var Yt=Ge(Y,G,$,pt);return Ks=null,Yt}catch(kt){if(kt===Zs||kt===xl)throw kt;var Le=Jn(29,kt,null,Y.mode);return Le.lanes=pt,Le.return=Y,Le}finally{}}}var hs=im(!0),am=im(!1),Sa=!1;function Gu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ku(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ma(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ba(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(ze&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=hl(e),Vp(e,null,a),n}return dl(e,o,n,a),hl(e)}function uo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Xr(e,a)}}function ju(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Xu=!1;function fo(){if(Xu){var e=Ys;if(e!==null)throw e}}function ho(e,n,a,o){Xu=!1;var u=e.updateQueue;Sa=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var F=E,tt=F.next;F.next=null,x===null?f=tt:x.next=tt,x=F;var ut=e.alternate;ut!==null&&(ut=ut.updateQueue,E=ut.lastBaseUpdate,E!==x&&(E===null?ut.firstBaseUpdate=tt:E.next=tt,ut.lastBaseUpdate=F))}if(f!==null){var _t=u.baseState;x=0,ut=tt=F=null,E=f;do{var nt=E.lane&-536870913,rt=nt!==E.lane;if(rt?(ve&nt)===nt:(o&nt)===nt){nt!==0&&nt===qs&&(Xu=!0),ut!==null&&(ut=ut.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Vt=e,Qt=E;nt=n;var Ge=a;switch(Qt.tag){case 1:if(Vt=Qt.payload,typeof Vt=="function"){_t=Vt.call(Ge,_t,nt);break t}_t=Vt;break t;case 3:Vt.flags=Vt.flags&-65537|128;case 0:if(Vt=Qt.payload,nt=typeof Vt=="function"?Vt.call(Ge,_t,nt):Vt,nt==null)break t;_t=_({},_t,nt);break t;case 2:Sa=!0}}nt=E.callback,nt!==null&&(e.flags|=64,rt&&(e.flags|=8192),rt=u.callbacks,rt===null?u.callbacks=[nt]:rt.push(nt))}else rt={lane:nt,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ut===null?(tt=ut=rt,F=_t):ut=ut.next=rt,x|=nt;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;rt=E,E=rt.next,rt.next=null,u.lastBaseUpdate=rt,u.shared.pending=null}}while(!0);ut===null&&(F=_t),u.baseState=F,u.firstBaseUpdate=tt,u.lastBaseUpdate=ut,f===null&&(u.shared.lanes=0),Ca|=x,e.lanes=x,e.memoizedState=_t}}function sm(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function rm(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)sm(a[e],n)}var Qs=z(null),bl=z(0);function om(e,n){e=ia,St(bl,e),St(Qs,n),ia=e|n.baseLanes}function Wu(){St(bl,ia),St(Qs,Qs.current)}function qu(){ia=bl.current,et(Qs),et(bl)}var $n=z(null),fi=null;function Ea(e){var n=e.alternate;St(an,an.current&1),St($n,e),fi===null&&(n===null||Qs.current!==null||n.memoizedState!==null)&&(fi=e)}function Yu(e){St(an,an.current),St($n,e),fi===null&&(fi=e)}function lm(e){e.tag===22?(St(an,an.current),St($n,e),fi===null&&(fi=e)):Ta()}function Ta(){St(an,an.current),St($n,$n.current)}function ti(e){et($n),fi===e&&(fi=null),et(an)}var an=z(0);function El(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ed(a)||nd(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Zi=0,le=null,He=null,ln=null,Tl=!1,Js=!1,ps=!1,Al=0,po=0,$s=null,Hx=0;function tn(){throw Error(s(321))}function Zu(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Qn(e[a],n[a]))return!1;return!0}function Ku(e,n,a,o,u,f){return Zi=f,le=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=e===null||e.memoizedState===null?Xm:df,ps=!1,f=a(o,u),ps=!1,Js&&(f=um(n,a,o,u)),cm(e),f}function cm(e){B.H=_o;var n=He!==null&&He.next!==null;if(Zi=0,ln=He=le=null,Tl=!1,po=0,$s=null,n)throw Error(s(300));e===null||cn||(e=e.dependencies,e!==null&&gl(e)&&(cn=!0))}function um(e,n,a,o){le=e;var u=0;do{if(Js&&($s=null),po=0,Js=!1,25<=u)throw Error(s(301));if(u+=1,ln=He=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}B.H=Wm,f=n(a,o)}while(Js);return f}function Vx(){var e=B.H,n=e.useState()[0];return n=typeof n.then=="function"?mo(n):n,e=e.useState()[0],(He!==null?He.memoizedState:null)!==e&&(le.flags|=1024),n}function Qu(){var e=Al!==0;return Al=0,e}function Ju(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function $u(e){if(Tl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Tl=!1}Zi=0,ln=He=le=null,Js=!1,po=Al=0,$s=null}function zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?le.memoizedState=ln=e:ln=ln.next=e,ln}function sn(){if(He===null){var e=le.alternate;e=e!==null?e.memoizedState:null}else e=He.next;var n=ln===null?le.memoizedState:ln.next;if(n!==null)ln=n,He=e;else{if(e===null)throw le.alternate===null?Error(s(467)):Error(s(310));He=e,e={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},ln===null?le.memoizedState=ln=e:ln=ln.next=e}return ln}function Rl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mo(e){var n=po;return po+=1,$s===null&&($s=[]),e=tm($s,e,n),n=le,(ln===null?n.memoizedState:ln.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?Xm:df),e}function Cl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return mo(e);if(e.$$typeof===N)return An(e)}throw Error(s(438,String(e)))}function tf(e){var n=null,a=le.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=le.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Rl(),le.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=D;return n.index++,a}function Ki(e,n){return typeof n=="function"?n(e):n}function wl(e){var n=sn();return ef(n,He,e)}function ef(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=e.baseQueue,f=o.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,o.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var E=x=null,F=null,tt=n,ut=!1;do{var _t=tt.lane&-536870913;if(_t!==tt.lane?(ve&_t)===_t:(Zi&_t)===_t){var nt=tt.revertLane;if(nt===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),_t===qs&&(ut=!0);else if((Zi&nt)===nt){tt=tt.next,nt===qs&&(ut=!0);continue}else _t={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},F===null?(E=F=_t,x=f):F=F.next=_t,le.lanes|=nt,Ca|=nt;_t=tt.action,ps&&a(f,_t),f=tt.hasEagerState?tt.eagerState:a(f,_t)}else nt={lane:_t,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},F===null?(E=F=nt,x=f):F=F.next=nt,le.lanes|=_t,Ca|=_t;tt=tt.next}while(tt!==null&&tt!==n);if(F===null?x=f:F.next=E,!Qn(f,e.memoizedState)&&(cn=!0,ut&&(a=Ys,a!==null)))throw a;e.memoizedState=f,e.baseState=x,e.baseQueue=F,o.lastRenderedState=f}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function nf(e){var n=sn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=e(f,x.action),x=x.next;while(x!==u);Qn(f,n.memoizedState)||(cn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function fm(e,n,a){var o=le,u=sn(),f=Me;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!Qn((He||u).memoizedState,a);if(x&&(u.memoizedState=a,cn=!0),u=u.queue,rf(pm.bind(null,o,u,e),[e]),u.getSnapshot!==n||x||ln!==null&&ln.memoizedState.tag&1){if(o.flags|=2048,tr(9,{destroy:void 0},hm.bind(null,o,u,a,n),null),Xe===null)throw Error(s(349));f||(Zi&127)!==0||dm(o,n,a)}return a}function dm(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=le.updateQueue,n===null?(n=Rl(),le.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function hm(e,n,a,o){n.value=a,n.getSnapshot=o,mm(n)&&gm(e)}function pm(e,n,a){return a(function(){mm(n)&&gm(e)})}function mm(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Qn(e,a)}catch{return!0}}function gm(e){var n=ss(e,2);n!==null&&Yn(n,e,2)}function af(e){var n=zn();if(typeof e=="function"){var a=e;if(e=a(),ps){Pt(!0);try{a()}finally{Pt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ki,lastRenderedState:e},n}function _m(e,n,a,o){return e.baseState=a,ef(e,He,typeof o=="function"?o:Ki)}function Gx(e,n,a,o,u){if(Ll(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};B.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,vm(n,f)):(f.next=a.next,n.pending=a.next=f)}}function vm(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var f=B.T,x={};B.T=x;try{var E=a(u,o),F=B.S;F!==null&&F(x,E),xm(e,n,E)}catch(tt){sf(e,n,tt)}finally{f!==null&&x.types!==null&&(f.types=x.types),B.T=f}}else try{f=a(u,o),xm(e,n,f)}catch(tt){sf(e,n,tt)}}function xm(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){ym(e,n,o)},function(o){return sf(e,n,o)}):ym(e,n,a)}function ym(e,n,a){n.status="fulfilled",n.value=a,Sm(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,vm(e,a)))}function sf(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Sm(n),n=n.next;while(n!==o)}e.action=null}function Sm(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Mm(e,n){return n}function bm(e,n){if(Me){var a=Xe.formState;if(a!==null){t:{var o=le;if(Me){if(Ye){e:{for(var u=Ye,f=ui;u.nodeType!==8;){if(!f){u=null;break e}if(u=di(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ye=di(u.nextSibling),o=u.data==="F!";break t}}xa(o)}o=!1}o&&(n=a[0])}}return a=zn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mm,lastRenderedState:n},a.queue=o,a=Gm.bind(null,le,o),o.dispatch=a,o=af(!1),f=ff.bind(null,le,!1,o.queue),o=zn(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=Gx.bind(null,le,u,f,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function Em(e){var n=sn();return Tm(n,He,e)}function Tm(e,n,a){if(n=ef(e,n,Mm)[0],e=wl(Ki)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=mo(n)}catch(x){throw x===Zs?xl:x}else o=n;n=sn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(le.flags|=2048,tr(9,{destroy:void 0},kx.bind(null,u,a),null)),[o,f,e]}function kx(e,n){e.action=n}function Am(e){var n=sn(),a=He;if(a!==null)return Tm(n,a,e);sn(),n=n.memoizedState,a=sn();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function tr(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=le.updateQueue,n===null&&(n=Rl(),le.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function Rm(){return sn().memoizedState}function Dl(e,n,a,o){var u=zn();le.flags|=e,u.memoizedState=tr(1|n,{destroy:void 0},a,o===void 0?null:o)}function Ul(e,n,a,o){var u=sn();o=o===void 0?null:o;var f=u.memoizedState.inst;He!==null&&o!==null&&Zu(o,He.memoizedState.deps)?u.memoizedState=tr(n,f,a,o):(le.flags|=e,u.memoizedState=tr(1|n,f,a,o))}function Cm(e,n){Dl(8390656,8,e,n)}function rf(e,n){Ul(2048,8,e,n)}function jx(e){le.flags|=4;var n=le.updateQueue;if(n===null)n=Rl(),le.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function wm(e){var n=sn().memoizedState;return jx({ref:n,nextImpl:e}),function(){if((ze&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Dm(e,n){return Ul(4,2,e,n)}function Um(e,n){return Ul(4,4,e,n)}function Lm(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Nm(e,n,a){a=a!=null?a.concat([e]):null,Ul(4,4,Lm.bind(null,n,e),a)}function of(){}function Om(e,n){var a=sn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Zu(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function zm(e,n){var a=sn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Zu(n,o[1]))return o[0];if(o=e(),ps){Pt(!0);try{e()}finally{Pt(!1)}}return a.memoizedState=[o,n],o}function lf(e,n,a){return a===void 0||(Zi&1073741824)!==0&&(ve&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Pg(),le.lanes|=e,Ca|=e,a)}function Pm(e,n,a,o){return Qn(a,n)?a:Qs.current!==null?(e=lf(e,a,o),Qn(e,n)||(cn=!0),e):(Zi&42)===0||(Zi&1073741824)!==0&&(ve&261930)===0?(cn=!0,e.memoizedState=a):(e=Pg(),le.lanes|=e,Ca|=e,n)}function Im(e,n,a,o,u){var f=Q.p;Q.p=f!==0&&8>f?f:8;var x=B.T,E={};B.T=E,ff(e,!1,n,a);try{var F=u(),tt=B.S;if(tt!==null&&tt(E,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ut=Fx(F,o);go(e,n,ut,ii(e))}else go(e,n,o,ii(e))}catch(_t){go(e,n,{then:function(){},status:"rejected",reason:_t},ii())}finally{Q.p=f,x!==null&&E.types!==null&&(x.types=E.types),B.T=x}}function Xx(){}function cf(e,n,a,o){if(e.tag!==5)throw Error(s(476));var u=Bm(e).queue;Im(e,u,n,K,a===null?Xx:function(){return Fm(e),a(o)})}function Bm(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:K,baseState:K,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ki,lastRenderedState:K},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ki,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Fm(e){var n=Bm(e);n.next===null&&(n=e.alternate.memoizedState),go(e,n.next.queue,{},ii())}function uf(){return An(No)}function Hm(){return sn().memoizedState}function Vm(){return sn().memoizedState}function Wx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=ii();e=Ma(a);var o=ba(n,e,a);o!==null&&(Yn(o,n,a),uo(o,n,a)),n={cache:Bu()},e.payload=n;return}n=n.return}}function qx(e,n,a){var o=ii();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ll(e)?km(n,a):(a=Ru(e,n,a,o),a!==null&&(Yn(a,e,o),jm(a,n,o)))}function Gm(e,n,a){var o=ii();go(e,n,a,o)}function go(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ll(e))km(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,E=f(x,a);if(u.hasEagerState=!0,u.eagerState=E,Qn(E,x))return dl(e,n,u,0),Xe===null&&fl(),!1}catch{}finally{}if(a=Ru(e,n,u,o),a!==null)return Yn(a,e,o),jm(a,n,o),!0}return!1}function ff(e,n,a,o){if(o={lane:2,revertLane:kf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Ll(e)){if(n)throw Error(s(479))}else n=Ru(e,a,o,2),n!==null&&Yn(n,e,2)}function Ll(e){var n=e.alternate;return e===le||n!==null&&n===le}function km(e,n){Js=Tl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function jm(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Xr(e,a)}}var _o={readContext:An,use:Cl,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn};_o.useEffectEvent=tn;var Xm={readContext:An,use:Cl,useCallback:function(e,n){return zn().memoizedState=[e,n===void 0?null:n],e},useContext:An,useEffect:Cm,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Dl(4194308,4,Lm.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Dl(4194308,4,e,n)},useInsertionEffect:function(e,n){Dl(4,2,e,n)},useMemo:function(e,n){var a=zn();n=n===void 0?null:n;var o=e();if(ps){Pt(!0);try{e()}finally{Pt(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=zn();if(a!==void 0){var u=a(n);if(ps){Pt(!0);try{a(n)}finally{Pt(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=qx.bind(null,le,e),[o.memoizedState,e]},useRef:function(e){var n=zn();return e={current:e},n.memoizedState=e},useState:function(e){e=af(e);var n=e.queue,a=Gm.bind(null,le,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:of,useDeferredValue:function(e,n){var a=zn();return lf(a,e,n)},useTransition:function(){var e=af(!1);return e=Im.bind(null,le,e.queue,!0,!1),zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=le,u=zn();if(Me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Xe===null)throw Error(s(349));(ve&127)!==0||dm(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Cm(pm.bind(null,o,f,e),[e]),o.flags|=2048,tr(9,{destroy:void 0},hm.bind(null,o,f,a,n),null),a},useId:function(){var e=zn(),n=Xe.identifierPrefix;if(Me){var a=zi,o=Oi;a=(o&~(1<<32-Jt(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Al++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Hx++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:uf,useFormState:bm,useActionState:bm,useOptimistic:function(e){var n=zn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ff.bind(null,le,!0,a),a.dispatch=n,[e,n]},useMemoCache:tf,useCacheRefresh:function(){return zn().memoizedState=Wx.bind(null,le)},useEffectEvent:function(e){var n=zn(),a={impl:e};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},df={readContext:An,use:Cl,useCallback:Om,useContext:An,useEffect:rf,useImperativeHandle:Nm,useInsertionEffect:Dm,useLayoutEffect:Um,useMemo:zm,useReducer:wl,useRef:Rm,useState:function(){return wl(Ki)},useDebugValue:of,useDeferredValue:function(e,n){var a=sn();return Pm(a,He.memoizedState,e,n)},useTransition:function(){var e=wl(Ki)[0],n=sn().memoizedState;return[typeof e=="boolean"?e:mo(e),n]},useSyncExternalStore:fm,useId:Hm,useHostTransitionStatus:uf,useFormState:Em,useActionState:Em,useOptimistic:function(e,n){var a=sn();return _m(a,He,e,n)},useMemoCache:tf,useCacheRefresh:Vm};df.useEffectEvent=wm;var Wm={readContext:An,use:Cl,useCallback:Om,useContext:An,useEffect:rf,useImperativeHandle:Nm,useInsertionEffect:Dm,useLayoutEffect:Um,useMemo:zm,useReducer:nf,useRef:Rm,useState:function(){return nf(Ki)},useDebugValue:of,useDeferredValue:function(e,n){var a=sn();return He===null?lf(a,e,n):Pm(a,He.memoizedState,e,n)},useTransition:function(){var e=nf(Ki)[0],n=sn().memoizedState;return[typeof e=="boolean"?e:mo(e),n]},useSyncExternalStore:fm,useId:Hm,useHostTransitionStatus:uf,useFormState:Am,useActionState:Am,useOptimistic:function(e,n){var a=sn();return He!==null?_m(a,He,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:tf,useCacheRefresh:Vm};Wm.useEffectEvent=wm;function hf(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:_({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var pf={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=ii(),u=Ma(o);u.payload=n,a!=null&&(u.callback=a),n=ba(e,u,o),n!==null&&(Yn(n,e,o),uo(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=ii(),u=Ma(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ba(e,u,o),n!==null&&(Yn(n,e,o),uo(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=ii(),o=Ma(a);o.tag=2,n!=null&&(o.callback=n),n=ba(e,o,a),n!==null&&(Yn(n,e,a),uo(n,e,a))}};function qm(e,n,a,o,u,f,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,x):n.prototype&&n.prototype.isPureReactComponent?!no(a,o)||!no(u,f):!0}function Ym(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&pf.enqueueReplaceState(n,n.state,null)}function ms(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=_({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Zm(e){ul(e)}function Km(e){console.error(e)}function Qm(e){ul(e)}function Nl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Jm(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function mf(e,n,a){return a=Ma(a),a.tag=3,a.payload={element:null},a.callback=function(){Nl(e,n)},a}function $m(e){return e=Ma(e),e.tag=3,e}function tg(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;e.payload=function(){return u(f)},e.callback=function(){Jm(n,a,o)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){Jm(n,a,o),typeof u!="function"&&(wa===null?wa=new Set([this]):wa.add(this));var E=o.stack;this.componentDidCatch(o.value,{componentStack:E!==null?E:""})})}function Yx(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Ws(n,a,u,!0),a=$n.current,a!==null){switch(a.tag){case 31:case 13:return fi===null?Xl():a.alternate===null&&en===0&&(en=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===yl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Hf(e,o,u)),!1;case 22:return a.flags|=65536,o===yl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Hf(e,o,u)),!1}throw Error(s(435,a.tag))}return Hf(e,o,u),Xl(),!1}if(Me)return n=$n.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Nu&&(e=Error(s(422),{cause:o}),so(oi(e,a)))):(o!==Nu&&(n=Error(s(423),{cause:o}),so(oi(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=oi(o,a),u=mf(e.stateNode,o,u),ju(e,u),en!==4&&(en=2)),!1;var f=Error(s(520),{cause:o});if(f=oi(f,a),To===null?To=[f]:To.push(f),en!==4&&(en=2),n===null)return!0;o=oi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=mf(a.stateNode,o,e),ju(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(wa===null||!wa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=$m(u),tg(u,e,a,o),ju(a,u),!1}a=a.return}while(a!==null);return!1}var gf=Error(s(461)),cn=!1;function Rn(e,n,a,o){n.child=e===null?am(n,null,a,o):hs(n,e.child,a,o)}function eg(e,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var x={};for(var E in o)E!=="ref"&&(x[E]=o[E])}else x=o;return cs(n),o=Ku(e,n,a,x,f,u),E=Qu(),e!==null&&!cn?(Ju(e,n,u),Qi(e,n,u)):(Me&&E&&Uu(n),n.flags|=1,Rn(e,n,o,u),n.child)}function ng(e,n,a,o,u){if(e===null){var f=a.type;return typeof f=="function"&&!Cu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,ig(e,n,f,o,u)):(e=pl(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Ef(e,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:no,a(x,o)&&e.ref===n.ref)return Qi(e,n,u)}return n.flags|=1,e=Xi(f,o),e.ref=n.ref,e.return=n,n.child=e}function ig(e,n,a,o,u){if(e!==null){var f=e.memoizedProps;if(no(f,o)&&e.ref===n.ref)if(cn=!1,n.pendingProps=o=f,Ef(e,u))(e.flags&131072)!==0&&(cn=!0);else return n.lanes=e.lanes,Qi(e,n,u)}return _f(e,n,a,o,u)}function ag(e,n,a,o){var u=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return sg(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&vl(n,f!==null?f.cachePool:null),f!==null?om(n,f):Wu(),lm(n);else return o=n.lanes=536870912,sg(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(vl(n,f.cachePool),om(n,f),Ta(),n.memoizedState=null):(e!==null&&vl(n,null),Wu(),Ta());return Rn(e,n,u,a),n.child}function vo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function sg(e,n,a,o,u){var f=Hu();return f=f===null?null:{parent:on._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&vl(n,null),Wu(),lm(n),e!==null&&Ws(e,n,o,!0),n.childLanes=u,null}function Ol(e,n){return n=Pl({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function rg(e,n,a){return hs(n,e.child,null,a),e=Ol(n,n.pendingProps),e.flags|=2,ti(n),n.memoizedState=null,e}function Zx(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Me){if(o.mode==="hidden")return e=Ol(n,o),n.lanes=536870912,vo(null,e);if(Yu(n),(e=Ye)?(e=v0(e,ui),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:_a!==null?{id:Oi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},a=kp(e),a.return=n,n.child=a,Tn=n,Ye=null)):e=null,e===null)throw xa(n);return n.lanes=536870912,null}return Ol(n,o)}var f=e.memoizedState;if(f!==null){var x=f.dehydrated;if(Yu(n),u)if(n.flags&256)n.flags&=-257,n=rg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(cn||Ws(e,n,a,!1),u=(a&e.childLanes)!==0,cn||u){if(o=Xe,o!==null&&(x=Ni(o,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,ss(e,x),Yn(o,e,x),gf;Xl(),n=rg(e,n,a)}else e=f.treeContext,Ye=di(x.nextSibling),Tn=n,Me=!0,va=null,ui=!1,e!==null&&Wp(n,e),n=Ol(n,o),n.flags|=4096;return n}return e=Xi(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function zl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function _f(e,n,a,o,u){return cs(n),a=Ku(e,n,a,o,void 0,u),o=Qu(),e!==null&&!cn?(Ju(e,n,u),Qi(e,n,u)):(Me&&o&&Uu(n),n.flags|=1,Rn(e,n,a,u),n.child)}function og(e,n,a,o,u,f){return cs(n),n.updateQueue=null,a=um(n,o,a,u),cm(e),o=Qu(),e!==null&&!cn?(Ju(e,n,f),Qi(e,n,f)):(Me&&o&&Uu(n),n.flags|=1,Rn(e,n,a,f),n.child)}function lg(e,n,a,o,u){if(cs(n),n.stateNode===null){var f=Gs,x=a.contextType;typeof x=="object"&&x!==null&&(f=An(x)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=pf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Gu(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?An(x):Gs,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(hf(n,a,x,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&pf.enqueueReplaceState(f,f.state,null),ho(n,o,f,u),fo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var E=n.memoizedProps,F=ms(a,E);f.props=F;var tt=f.context,ut=a.contextType;x=Gs,typeof ut=="object"&&ut!==null&&(x=An(ut));var _t=a.getDerivedStateFromProps;ut=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ut||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||tt!==x)&&Ym(n,f,o,x),Sa=!1;var nt=n.memoizedState;f.state=nt,ho(n,o,f,u),fo(),tt=n.memoizedState,E||nt!==tt||Sa?(typeof _t=="function"&&(hf(n,a,_t,o),tt=n.memoizedState),(F=Sa||qm(n,a,F,o,nt,tt,x))?(ut||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=tt),f.props=o,f.state=tt,f.context=x,o=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,ku(e,n),x=n.memoizedProps,ut=ms(a,x),f.props=ut,_t=n.pendingProps,nt=f.context,tt=a.contextType,F=Gs,typeof tt=="object"&&tt!==null&&(F=An(tt)),E=a.getDerivedStateFromProps,(tt=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==_t||nt!==F)&&Ym(n,f,o,F),Sa=!1,nt=n.memoizedState,f.state=nt,ho(n,o,f,u),fo();var rt=n.memoizedState;x!==_t||nt!==rt||Sa||e!==null&&e.dependencies!==null&&gl(e.dependencies)?(typeof E=="function"&&(hf(n,a,E,o),rt=n.memoizedState),(ut=Sa||qm(n,a,ut,o,nt,rt,F)||e!==null&&e.dependencies!==null&&gl(e.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,rt,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,rt,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&nt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&nt===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=rt),f.props=o,f.state=rt,f.context=F,o=ut):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&nt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&nt===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,zl(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=hs(n,e.child,null,u),n.child=hs(n,null,a,u)):Rn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Qi(e,n,u),e}function cg(e,n,a,o){return os(),n.flags|=256,Rn(e,n,a,o),n.child}var vf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xf(e){return{baseLanes:e,cachePool:Jp()}}function yf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=ni),e}function ug(e,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=e!==null&&e.memoizedState===null?!1:(an.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(Me){if(u?Ea(n):Ta(),(e=Ye)?(e=v0(e,ui),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:_a!==null?{id:Oi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},a=kp(e),a.return=n,n.child=a,Tn=n,Ye=null)):e=null,e===null)throw xa(n);return nd(e)?n.lanes=32:n.lanes=536870912,null}var E=o.children;return o=o.fallback,u?(Ta(),u=n.mode,E=Pl({mode:"hidden",children:E},u),o=rs(o,u,a,null),E.return=n,o.return=n,E.sibling=o,n.child=E,o=n.child,o.memoizedState=xf(a),o.childLanes=yf(e,x,a),n.memoizedState=vf,vo(null,o)):(Ea(n),Sf(n,E))}var F=e.memoizedState;if(F!==null&&(E=F.dehydrated,E!==null)){if(f)n.flags&256?(Ea(n),n.flags&=-257,n=Mf(e,n,a)):n.memoizedState!==null?(Ta(),n.child=e.child,n.flags|=128,n=null):(Ta(),E=o.fallback,u=n.mode,o=Pl({mode:"visible",children:o.children},u),E=rs(E,u,a,null),E.flags|=2,o.return=n,E.return=n,o.sibling=E,n.child=o,hs(n,e.child,null,a),o=n.child,o.memoizedState=xf(a),o.childLanes=yf(e,x,a),n.memoizedState=vf,n=vo(null,o));else if(Ea(n),nd(E)){if(x=E.nextSibling&&E.nextSibling.dataset,x)var tt=x.dgst;x=tt,o=Error(s(419)),o.stack="",o.digest=x,so({value:o,source:null,stack:null}),n=Mf(e,n,a)}else if(cn||Ws(e,n,a,!1),x=(a&e.childLanes)!==0,cn||x){if(x=Xe,x!==null&&(o=Ni(x,a),o!==0&&o!==F.retryLane))throw F.retryLane=o,ss(e,o),Yn(x,e,o),gf;ed(E)||Xl(),n=Mf(e,n,a)}else ed(E)?(n.flags|=192,n.child=e.child,n=null):(e=F.treeContext,Ye=di(E.nextSibling),Tn=n,Me=!0,va=null,ui=!1,e!==null&&Wp(n,e),n=Sf(n,o.children),n.flags|=4096);return n}return u?(Ta(),E=o.fallback,u=n.mode,F=e.child,tt=F.sibling,o=Xi(F,{mode:"hidden",children:o.children}),o.subtreeFlags=F.subtreeFlags&65011712,tt!==null?E=Xi(tt,E):(E=rs(E,u,a,null),E.flags|=2),E.return=n,o.return=n,o.sibling=E,n.child=o,vo(null,o),o=n.child,E=e.child.memoizedState,E===null?E=xf(a):(u=E.cachePool,u!==null?(F=on._currentValue,u=u.parent!==F?{parent:F,pool:F}:u):u=Jp(),E={baseLanes:E.baseLanes|a,cachePool:u}),o.memoizedState=E,o.childLanes=yf(e,x,a),n.memoizedState=vf,vo(e.child,o)):(Ea(n),a=e.child,e=a.sibling,a=Xi(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function Sf(e,n){return n=Pl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Pl(e,n){return e=Jn(22,e,null,n),e.lanes=0,e}function Mf(e,n,a){return hs(n,e.child,null,a),e=Sf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function fg(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),Pu(e.return,n,a)}function bf(e,n,a,o,u,f){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function dg(e,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var x=an.current,E=(x&2)!==0;if(E?(x=x&1|2,n.flags|=128):x&=1,St(an,x),Rn(e,n,o,a),o=Me?ao:0,!E&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&fg(e,a,n);else if(e.tag===19)fg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&El(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),bf(n,!1,u,a,f,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&El(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}bf(n,!0,a,null,f,o);break;case"together":bf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function Qi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Ca|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Ws(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Xi(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Xi(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Ef(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&gl(e)))}function Kx(e,n,a){switch(n.tag){case 3:mt(n,n.stateNode.containerInfo),ya(n,on,e.memoizedState.cache),os();break;case 27:case 5:Bt(n);break;case 4:mt(n,n.stateNode.containerInfo);break;case 10:ya(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Yu(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Ea(n),n.flags|=128,null):(a&n.child.childLanes)!==0?ug(e,n,a):(Ea(n),e=Qi(e,n,a),e!==null?e.sibling:null);Ea(n);break;case 19:var u=(e.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(Ws(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return dg(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),St(an,an.current),o)break;return null;case 22:return n.lanes=0,ag(e,n,a,n.pendingProps);case 24:ya(n,on,e.memoizedState.cache)}return Qi(e,n,a)}function hg(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)cn=!0;else{if(!Ef(e,a)&&(n.flags&128)===0)return cn=!1,Kx(e,n,a);cn=(e.flags&131072)!==0}else cn=!1,Me&&(n.flags&1048576)!==0&&Xp(n,ao,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=fs(n.elementType),n.type=e,typeof e=="function")Cu(e)?(o=ms(e,o),n.tag=1,n=lg(null,n,e,o,a)):(n.tag=0,n=_f(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===R){n.tag=11,n=eg(null,n,e,o,a);break t}else if(u===P){n.tag=14,n=ng(null,n,e,o,a);break t}}throw n=dt(e)||e,Error(s(306,n,""))}}return n;case 0:return _f(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=ms(o,n.pendingProps),lg(e,n,o,u,a);case 3:t:{if(mt(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,ku(e,n),ho(n,o,null,a);var x=n.memoizedState;if(o=x.cache,ya(n,on,o),o!==f.cache&&Iu(n,[on],a,!0),fo(),o=x.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=cg(e,n,o,a);break t}else if(o!==u){u=oi(Error(s(424)),n),so(u),n=cg(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ye=di(e.firstChild),Tn=n,Me=!0,va=null,ui=!0,a=am(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(os(),o===u){n=Qi(e,n,a);break t}Rn(e,n,o,a)}n=n.child}return n;case 26:return zl(e,n),e===null?(a=E0(n.type,null,n.pendingProps,null))?n.memoizedState=a:Me||(a=n.type,e=n.pendingProps,o=Jl(bt.current).createElement(a),o[Je]=n,o[bn]=e,Cn(o,a,e),k(o),n.stateNode=o):n.memoizedState=E0(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Bt(n),e===null&&Me&&(o=n.stateNode=S0(n.type,n.pendingProps,bt.current),Tn=n,ui=!0,u=Ye,Na(n.type)?(id=u,Ye=di(o.firstChild)):Ye=u),Rn(e,n,n.pendingProps.children,a),zl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Me&&((u=o=Ye)&&(o=Ay(o,n.type,n.pendingProps,ui),o!==null?(n.stateNode=o,Tn=n,Ye=di(o.firstChild),ui=!1,u=!0):u=!1),u||xa(n)),Bt(n),u=n.type,f=n.pendingProps,x=e!==null?e.memoizedProps:null,o=f.children,Jf(u,f)?o=null:x!==null&&Jf(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=Ku(e,n,Vx,null,null,a),No._currentValue=u),zl(e,n),Rn(e,n,o,a),n.child;case 6:return e===null&&Me&&((e=a=Ye)&&(a=Ry(a,n.pendingProps,ui),a!==null?(n.stateNode=a,Tn=n,Ye=null,e=!0):e=!1),e||xa(n)),null;case 13:return ug(e,n,a);case 4:return mt(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=hs(n,null,o,a):Rn(e,n,o,a),n.child;case 11:return eg(e,n,n.type,n.pendingProps,a);case 7:return Rn(e,n,n.pendingProps,a),n.child;case 8:return Rn(e,n,n.pendingProps.children,a),n.child;case 12:return Rn(e,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,ya(n,n.type,o.value),Rn(e,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,cs(n),u=An(u),o=o(u),n.flags|=1,Rn(e,n,o,a),n.child;case 14:return ng(e,n,n.type,n.pendingProps,a);case 15:return ig(e,n,n.type,n.pendingProps,a);case 19:return dg(e,n,a);case 31:return Zx(e,n,a);case 22:return ag(e,n,a,n.pendingProps);case 24:return cs(n),o=An(on),e===null?(u=Hu(),u===null&&(u=Xe,f=Bu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},Gu(n),ya(n,on,u)):((e.lanes&a)!==0&&(ku(e,n),ho(n,null,null,a),fo()),u=e.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ya(n,on,o)):(o=f.cache,ya(n,on,o),o!==u.cache&&Iu(n,[on],a,!0))),Rn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ji(e){e.flags|=4}function Tf(e,n,a,o,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Hg())e.flags|=8192;else throw ds=yl,Vu}else e.flags&=-16777217}function pg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!w0(n))if(Hg())e.flags|=8192;else throw ds=yl,Vu}function Il(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?hn():536870912,e.lanes|=n,ar|=n)}function xo(e,n){if(!Me)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Ze(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function Qx(e,n,a){var o=n.pendingProps;switch(Lu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(n),null;case 1:return Ze(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Yi(on),Rt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Xs(n)?Ji(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ou())),Ze(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Ji(n),f!==null?(Ze(n),pg(n,f)):(Ze(n),Tf(n,u,null,o,a))):f?f!==e.memoizedState?(Ji(n),Ze(n),pg(n,f)):(Ze(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&Ji(n),Ze(n),Tf(n,u,e,o,a)),null;case 27:if(Te(n),a=bt.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Ji(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Ze(n),null}e=Z.current,Xs(n)?qp(n):(e=S0(u,o,a),n.stateNode=e,Ji(n))}return Ze(n),null;case 5:if(Te(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Ji(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Ze(n),null}if(f=Z.current,Xs(n))qp(n);else{var x=Jl(bt.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?x.createElement(u,{is:o.is}):x.createElement(u)}}f[Je]=n,f[bn]=o;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(Cn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Ji(n)}}return Ze(n),Tf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Ji(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=bt.current,Xs(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=Tn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[Je]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||u0(e.nodeValue,a)),e||xa(n,!0)}else e=Jl(e).createTextNode(o),e[Je]=n,n.stateNode=e}return Ze(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=Xs(n),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Je]=n}else os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),e=!1}else a=Ou(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(ti(n),n):(ti(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ze(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Xs(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Je]=n}else os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),u=!1}else u=Ou(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ti(n),n):(ti(n),null)}return ti(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Il(n,n.updateQueue),Ze(n),null);case 4:return Rt(),e===null&&qf(n.stateNode.containerInfo),Ze(n),null;case 10:return Yi(n.type),Ze(n),null;case 19:if(et(an),o=n.memoizedState,o===null)return Ze(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)xo(o,!1);else{if(en!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=El(e),f!==null){for(n.flags|=128,xo(o,!1),e=f.updateQueue,n.updateQueue=e,Il(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Gp(a,e),a=a.sibling;return St(an,an.current&1|2),Me&&Wi(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&ht()>Gl&&(n.flags|=128,u=!0,xo(o,!1),n.lanes=4194304)}else{if(!u)if(e=El(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Il(n,e),xo(o,!0),o.tail===null&&o.tailMode==="hidden"&&!f.alternate&&!Me)return Ze(n),null}else 2*ht()-o.renderingStartTime>Gl&&a!==536870912&&(n.flags|=128,u=!0,xo(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=ht(),e.sibling=null,a=an.current,St(an,u?a&1|2:a&1),Me&&Wi(n,o.treeForkCount),e):(Ze(n),null);case 22:case 23:return ti(n),qu(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Ze(n),n.subtreeFlags&6&&(n.flags|=8192)):Ze(n),a=n.updateQueue,a!==null&&Il(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&et(us),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Yi(on),Ze(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Jx(e,n){switch(Lu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Yi(on),Rt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Te(n),null;case 31:if(n.memoizedState!==null){if(ti(n),n.alternate===null)throw Error(s(340));os()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ti(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));os()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return et(an),null;case 4:return Rt(),null;case 10:return Yi(n.type),null;case 22:case 23:return ti(n),qu(),e!==null&&et(us),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Yi(on),null;case 25:return null;default:return null}}function mg(e,n){switch(Lu(n),n.tag){case 3:Yi(on),Rt();break;case 26:case 27:case 5:Te(n);break;case 4:Rt();break;case 31:n.memoizedState!==null&&ti(n);break;case 13:ti(n);break;case 19:et(an);break;case 10:Yi(n.type);break;case 22:case 23:ti(n),qu(),e!==null&&et(us);break;case 24:Yi(on)}}function yo(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var f=a.create,x=a.inst;o=f(),x.destroy=o}a=a.next}while(a!==u)}}catch(E){Ie(n,n.return,E)}}function Aa(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&e)===e){var x=o.inst,E=x.destroy;if(E!==void 0){x.destroy=void 0,u=n;var F=a,tt=E;try{tt()}catch(ut){Ie(u,F,ut)}}}o=o.next}while(o!==f)}}catch(ut){Ie(n,n.return,ut)}}function gg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{rm(n,a)}catch(o){Ie(e,e.return,o)}}}function _g(e,n,a){a.props=ms(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){Ie(e,n,o)}}function So(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(u){Ie(e,n,u)}}function Pi(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Ie(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ie(e,n,u)}else a.current=null}function vg(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Ie(e,e.return,u)}}function Af(e,n,a){try{var o=e.stateNode;yy(o,e.type,a,n),o[bn]=n}catch(u){Ie(e,e.return,u)}}function xg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Na(e.type)||e.tag===4}function Rf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||xg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Na(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Cf(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ki));else if(o!==4&&(o===27&&Na(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(Cf(e,n,a),e=e.sibling;e!==null;)Cf(e,n,a),e=e.sibling}function Bl(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(o!==4&&(o===27&&Na(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Bl(e,n,a),e=e.sibling;e!==null;)Bl(e,n,a),e=e.sibling}function yg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Cn(n,o,a),n[Je]=e,n[bn]=a}catch(f){Ie(e,e.return,f)}}var $i=!1,un=!1,wf=!1,Sg=typeof WeakSet=="function"?WeakSet:Set,xn=null;function $x(e,n){if(e=e.containerInfo,Kf=sc,e=Np(e),Su(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var x=0,E=-1,F=-1,tt=0,ut=0,_t=e,nt=null;e:for(;;){for(var rt;_t!==a||u!==0&&_t.nodeType!==3||(E=x+u),_t!==f||o!==0&&_t.nodeType!==3||(F=x+o),_t.nodeType===3&&(x+=_t.nodeValue.length),(rt=_t.firstChild)!==null;)nt=_t,_t=rt;for(;;){if(_t===e)break e;if(nt===a&&++tt===u&&(E=x),nt===f&&++ut===o&&(F=x),(rt=_t.nextSibling)!==null)break;_t=nt,nt=_t.parentNode}_t=rt}a=E===-1||F===-1?null:{start:E,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(Qf={focusedElem:e,selectionRange:a},sc=!1,xn=n;xn!==null;)if(n=xn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,xn=e;else for(;xn!==null;){switch(n=xn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,o=a.stateNode;try{var Vt=ms(a.type,u);e=o.getSnapshotBeforeUpdate(Vt,f),o.__reactInternalSnapshotBeforeUpdate=e}catch(Qt){Ie(a,a.return,Qt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)td(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":td(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,xn=e;break}xn=n.return}}function Mg(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ea(e,a),o&4&&yo(5,a);break;case 1:if(ea(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){Ie(a,a.return,x)}else{var u=ms(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Ie(a,a.return,x)}}o&64&&gg(a),o&512&&So(a,a.return);break;case 3:if(ea(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{rm(e,n)}catch(x){Ie(a,a.return,x)}}break;case 27:n===null&&o&4&&yg(a);case 26:case 5:ea(e,a),n===null&&o&4&&vg(a),o&512&&So(a,a.return);break;case 12:ea(e,a);break;case 31:ea(e,a),o&4&&Tg(e,a);break;case 13:ea(e,a),o&4&&Ag(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=ly.bind(null,a),Cy(e,a))));break;case 22:if(o=a.memoizedState!==null||$i,!o){n=n!==null&&n.memoizedState!==null||un,u=$i;var f=un;$i=o,(un=n)&&!f?na(e,a,(a.subtreeFlags&8772)!==0):ea(e,a),$i=u,un=f}break;case 30:break;default:ea(e,a)}}function bg(e){var n=e.alternate;n!==null&&(e.alternate=null,bg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Yr(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Qe=null,jn=!1;function ta(e,n,a){for(a=a.child;a!==null;)Eg(e,n,a),a=a.sibling}function Eg(e,n,a){if(Wt&&typeof Wt.onCommitFiberUnmount=="function")try{Wt.onCommitFiberUnmount(Kt,a)}catch{}switch(a.tag){case 26:un||Pi(a,n),ta(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:un||Pi(a,n);var o=Qe,u=jn;Na(a.type)&&(Qe=a.stateNode,jn=!1),ta(e,n,a),Do(a.stateNode),Qe=o,jn=u;break;case 5:un||Pi(a,n);case 6:if(o=Qe,u=jn,Qe=null,ta(e,n,a),Qe=o,jn=u,Qe!==null)if(jn)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(a.stateNode)}catch(f){Ie(a,n,f)}else try{Qe.removeChild(a.stateNode)}catch(f){Ie(a,n,f)}break;case 18:Qe!==null&&(jn?(e=Qe,g0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),dr(e)):g0(Qe,a.stateNode));break;case 4:o=Qe,u=jn,Qe=a.stateNode.containerInfo,jn=!0,ta(e,n,a),Qe=o,jn=u;break;case 0:case 11:case 14:case 15:Aa(2,a,n),un||Aa(4,a,n),ta(e,n,a);break;case 1:un||(Pi(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&_g(a,n,o)),ta(e,n,a);break;case 21:ta(e,n,a);break;case 22:un=(o=un)||a.memoizedState!==null,ta(e,n,a),un=o;break;default:ta(e,n,a)}}function Tg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{dr(e)}catch(a){Ie(n,n.return,a)}}}function Ag(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{dr(e)}catch(a){Ie(n,n.return,a)}}function ty(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Sg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Sg),n;default:throw Error(s(435,e.tag))}}function Fl(e,n){var a=ty(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=cy.bind(null,e,o);o.then(u,u)}})}function Xn(e,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],f=e,x=n,E=x;t:for(;E!==null;){switch(E.tag){case 27:if(Na(E.type)){Qe=E.stateNode,jn=!1;break t}break;case 5:Qe=E.stateNode,jn=!1;break t;case 3:case 4:Qe=E.stateNode.containerInfo,jn=!0;break t}E=E.return}if(Qe===null)throw Error(s(160));Eg(f,x,u),Qe=null,jn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Rg(n,e),n=n.sibling}var Mi=null;function Rg(e,n){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Xn(n,e),Wn(e),o&4&&(Aa(3,e,e.return),yo(3,e),Aa(5,e,e.return));break;case 1:Xn(n,e),Wn(e),o&512&&(un||a===null||Pi(a,a.return)),o&64&&$i&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=Mi;if(Xn(n,e),Wn(e),o&512&&(un||a===null||Pi(a,a.return)),o&4){var f=a!==null?a.memoizedState:null;if(o=e.memoizedState,a===null)if(o===null)if(e.stateNode===null){t:{o=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(o){case"title":f=u.getElementsByTagName("title")[0],(!f||f[es]||f[Je]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(o),u.head.insertBefore(f,u.querySelector("head > title"))),Cn(f,o,a),f[Je]=e,k(f),o=f;break t;case"link":var x=R0("link","href",u).get(o+(a.href||""));if(x){for(var E=0;E<x.length;E++)if(f=x[E],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){x.splice(E,1);break e}}f=u.createElement(o),Cn(f,o,a),u.head.appendChild(f);break;case"meta":if(x=R0("meta","content",u).get(o+(a.content||""))){for(E=0;E<x.length;E++)if(f=x[E],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){x.splice(E,1);break e}}f=u.createElement(o),Cn(f,o,a),u.head.appendChild(f);break;default:throw Error(s(468,o))}f[Je]=e,k(f),o=f}e.stateNode=o}else C0(u,e.type,e.stateNode);else e.stateNode=A0(u,o,e.memoizedProps);else f!==o?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,o===null?C0(u,e.type,e.stateNode):A0(u,o,e.memoizedProps)):o===null&&e.stateNode!==null&&Af(e,e.memoizedProps,a.memoizedProps)}break;case 27:Xn(n,e),Wn(e),o&512&&(un||a===null||Pi(a,a.return)),a!==null&&o&4&&Af(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Xn(n,e),Wn(e),o&512&&(un||a===null||Pi(a,a.return)),e.flags&32){u=e.stateNode;try{Gn(u,"")}catch(Vt){Ie(e,e.return,Vt)}}o&4&&e.stateNode!=null&&(u=e.memoizedProps,Af(e,u,a!==null?a.memoizedProps:u)),o&1024&&(wf=!0);break;case 6:if(Xn(n,e),Wn(e),o&4){if(e.stateNode===null)throw Error(s(162));o=e.memoizedProps,a=e.stateNode;try{a.nodeValue=o}catch(Vt){Ie(e,e.return,Vt)}}break;case 3:if(ec=null,u=Mi,Mi=$l(n.containerInfo),Xn(n,e),Mi=u,Wn(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{dr(n.containerInfo)}catch(Vt){Ie(e,e.return,Vt)}wf&&(wf=!1,Cg(e));break;case 4:o=Mi,Mi=$l(e.stateNode.containerInfo),Xn(n,e),Wn(e),Mi=o;break;case 12:Xn(n,e),Wn(e);break;case 31:Xn(n,e),Wn(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Fl(e,o)));break;case 13:Xn(n,e),Wn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Vl=ht()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Fl(e,o)));break;case 22:u=e.memoizedState!==null;var F=a!==null&&a.memoizedState!==null,tt=$i,ut=un;if($i=tt||u,un=ut||F,Xn(n,e),un=ut,$i=tt,Wn(e),o&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||F||$i||un||gs(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){F=a=n;try{if(f=F.stateNode,u)x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{E=F.stateNode;var _t=F.memoizedProps.style,nt=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;E.style.display=nt==null||typeof nt=="boolean"?"":(""+nt).trim()}}catch(Vt){Ie(F,F.return,Vt)}}}else if(n.tag===6){if(a===null){F=n;try{F.stateNode.nodeValue=u?"":F.memoizedProps}catch(Vt){Ie(F,F.return,Vt)}}}else if(n.tag===18){if(a===null){F=n;try{var rt=F.stateNode;u?_0(rt,!0):_0(F.stateNode,!1)}catch(Vt){Ie(F,F.return,Vt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=e.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Fl(e,a))));break;case 19:Xn(n,e),Wn(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Fl(e,o)));break;case 30:break;case 21:break;default:Xn(n,e),Wn(e)}}function Wn(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(xg(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=Rf(e);Bl(e,f,u);break;case 5:var x=a.stateNode;a.flags&32&&(Gn(x,""),a.flags&=-33);var E=Rf(e);Bl(e,E,x);break;case 3:case 4:var F=a.stateNode.containerInfo,tt=Rf(e);Cf(e,tt,F);break;default:throw Error(s(161))}}catch(ut){Ie(e,e.return,ut)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Cg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Cg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function ea(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Mg(e,n.alternate,n),n=n.sibling}function gs(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Aa(4,n,n.return),gs(n);break;case 1:Pi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&_g(n,n.return,a),gs(n);break;case 27:Do(n.stateNode);case 26:case 5:Pi(n,n.return),gs(n);break;case 22:n.memoizedState===null&&gs(n);break;case 30:gs(n);break;default:gs(n)}e=e.sibling}}function na(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=e,f=n,x=f.flags;switch(f.tag){case 0:case 11:case 15:na(u,f,a),yo(4,f);break;case 1:if(na(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(tt){Ie(o,o.return,tt)}if(o=f,u=o.updateQueue,u!==null){var E=o.stateNode;try{var F=u.shared.hiddenCallbacks;if(F!==null)for(u.shared.hiddenCallbacks=null,u=0;u<F.length;u++)sm(F[u],E)}catch(tt){Ie(o,o.return,tt)}}a&&x&64&&gg(f),So(f,f.return);break;case 27:yg(f);case 26:case 5:na(u,f,a),a&&o===null&&x&4&&vg(f),So(f,f.return);break;case 12:na(u,f,a);break;case 31:na(u,f,a),a&&x&4&&Tg(u,f);break;case 13:na(u,f,a),a&&x&4&&Ag(u,f);break;case 22:f.memoizedState===null&&na(u,f,a),So(f,f.return);break;case 30:break;default:na(u,f,a)}n=n.sibling}}function Df(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&ro(a))}function Uf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&ro(e))}function bi(e,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)wg(e,n,a,o),n=n.sibling}function wg(e,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:bi(e,n,a,o),u&2048&&yo(9,n);break;case 1:bi(e,n,a,o);break;case 3:bi(e,n,a,o),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&ro(e)));break;case 12:if(u&2048){bi(e,n,a,o),e=n.stateNode;try{var f=n.memoizedProps,x=f.id,E=f.onPostCommit;typeof E=="function"&&E(x,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(F){Ie(n,n.return,F)}}else bi(e,n,a,o);break;case 31:bi(e,n,a,o);break;case 13:bi(e,n,a,o);break;case 23:break;case 22:f=n.stateNode,x=n.alternate,n.memoizedState!==null?f._visibility&2?bi(e,n,a,o):Mo(e,n):f._visibility&2?bi(e,n,a,o):(f._visibility|=2,er(e,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Df(x,n);break;case 24:bi(e,n,a,o),u&2048&&Uf(n.alternate,n);break;default:bi(e,n,a,o)}}function er(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,x=n,E=a,F=o,tt=x.flags;switch(x.tag){case 0:case 11:case 15:er(f,x,E,F,u),yo(8,x);break;case 23:break;case 22:var ut=x.stateNode;x.memoizedState!==null?ut._visibility&2?er(f,x,E,F,u):Mo(f,x):(ut._visibility|=2,er(f,x,E,F,u)),u&&tt&2048&&Df(x.alternate,x);break;case 24:er(f,x,E,F,u),u&&tt&2048&&Uf(x.alternate,x);break;default:er(f,x,E,F,u)}n=n.sibling}}function Mo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:Mo(a,o),u&2048&&Df(o.alternate,o);break;case 24:Mo(a,o),u&2048&&Uf(o.alternate,o);break;default:Mo(a,o)}n=n.sibling}}var bo=8192;function nr(e,n,a){if(e.subtreeFlags&bo)for(e=e.child;e!==null;)Dg(e,n,a),e=e.sibling}function Dg(e,n,a){switch(e.tag){case 26:nr(e,n,a),e.flags&bo&&e.memoizedState!==null&&Hy(a,Mi,e.memoizedState,e.memoizedProps);break;case 5:nr(e,n,a);break;case 3:case 4:var o=Mi;Mi=$l(e.stateNode.containerInfo),nr(e,n,a),Mi=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=bo,bo=16777216,nr(e,n,a),bo=o):nr(e,n,a));break;default:nr(e,n,a)}}function Ug(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Eo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];xn=o,Ng(o,e)}Ug(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Lg(e),e=e.sibling}function Lg(e){switch(e.tag){case 0:case 11:case 15:Eo(e),e.flags&2048&&Aa(9,e,e.return);break;case 3:Eo(e);break;case 12:Eo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Hl(e)):Eo(e);break;default:Eo(e)}}function Hl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];xn=o,Ng(o,e)}Ug(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Aa(8,n,n.return),Hl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Hl(n));break;default:Hl(n)}e=e.sibling}}function Ng(e,n){for(;xn!==null;){var a=xn;switch(a.tag){case 0:case 11:case 15:Aa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:ro(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,xn=o;else t:for(a=e;xn!==null;){o=xn;var u=o.sibling,f=o.return;if(bg(o),o===a){xn=null;break t}if(u!==null){u.return=f,xn=u;break t}xn=f}}}var ey={getCacheForType:function(e){var n=An(on),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return An(on).controller.signal}},ny=typeof WeakMap=="function"?WeakMap:Map,ze=0,Xe=null,me=null,ve=0,Pe=0,ei=null,Ra=!1,ir=!1,Lf=!1,ia=0,en=0,Ca=0,_s=0,Nf=0,ni=0,ar=0,To=null,qn=null,Of=!1,Vl=0,Og=0,Gl=1/0,kl=null,wa=null,mn=0,Da=null,sr=null,aa=0,zf=0,Pf=null,zg=null,Ao=0,If=null;function ii(){return(ze&2)!==0&&ve!==0?ve&-ve:B.T!==null?kf():Wr()}function Pg(){if(ni===0)if((ve&536870912)===0||Me){var e=ct;ct<<=1,(ct&3932160)===0&&(ct=262144),ni=e}else ni=536870912;return e=$n.current,e!==null&&(e.flags|=32),ni}function Yn(e,n,a){(e===Xe&&(Pe===2||Pe===9)||e.cancelPendingCommit!==null)&&(rr(e,0),Ua(e,ve,ni,!1)),Mn(e,a),((ze&2)===0||e!==Xe)&&(e===Xe&&((ze&2)===0&&(_s|=a),en===4&&Ua(e,ve,ni,!1)),Ii(e))}function Ig(e,n,a){if((ze&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||$t(e,n),u=o?sy(e,n):Ff(e,n,!0),f=o;do{if(u===0){ir&&!o&&Ua(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!iy(a)){u=Ff(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var E=e;u=To;var F=E.current.memoizedState.isDehydrated;if(F&&(rr(E,x).flags|=256),x=Ff(E,x,!1),x!==2){if(Lf&&!F){E.errorRecoveryDisabledLanes|=f,_s|=f,u=4;break t}f=qn,qn=u,f!==null&&(qn===null?qn=f:qn.push.apply(qn,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){rr(e,0),Ua(e,n,0,!0);break}t:{switch(o=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Ua(o,n,ni,!Ra);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Vl+300-ht(),10<u)){if(Ua(o,n,ni,!Ra),Lt(o,0,!0)!==0)break t;aa=n,o.timeoutHandle=p0(Bg.bind(null,o,a,qn,kl,Of,n,ni,_s,ar,Ra,f,"Throttled",-0,0),u);break t}Bg(o,a,qn,kl,Of,n,ni,_s,ar,Ra,f,null,-0,0)}}break}while(!0);Ii(e)}function Bg(e,n,a,o,u,f,x,E,F,tt,ut,_t,nt,rt){if(e.timeoutHandle=-1,_t=n.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ki},Dg(n,f,_t);var Vt=(f&62914560)===f?Vl-ht():(f&4194048)===f?Og-ht():0;if(Vt=Vy(_t,Vt),Vt!==null){aa=f,e.cancelPendingCommit=Vt(Wg.bind(null,e,n,f,a,o,u,x,E,F,ut,_t,null,nt,rt)),Ua(e,f,x,!tt);return}}Wg(e,n,f,a,o,u,x,E,F)}function iy(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!Qn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ua(e,n,a,o){n&=~Nf,n&=~_s,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var f=31-Jt(u),x=1<<f;o[f]=-1,u&=~x}a!==0&&jr(e,a,n)}function jl(){return(ze&6)===0?(Ro(0),!1):!0}function Bf(){if(me!==null){if(Pe===0)var e=me.return;else e=me,qi=ls=null,$u(e),Ks=null,lo=0,e=me;for(;e!==null;)mg(e.alternate,e),e=e.return;me=null}}function rr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,by(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),aa=0,Bf(),Xe=e,me=a=Xi(e.current,null),ve=n,Pe=0,ei=null,Ra=!1,ir=$t(e,n),Lf=!1,ar=ni=Nf=_s=Ca=en=0,qn=To=null,Of=!1,(n&8)!==0&&(n|=n&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=n;0<o;){var u=31-Jt(o),f=1<<u;n|=e[u],o&=~f}return ia=n,fl(),a}function Fg(e,n){le=null,B.H=_o,n===Zs||n===xl?(n=em(),Pe=3):n===Vu?(n=em(),Pe=4):Pe=n===gf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ei=n,me===null&&(en=1,Nl(e,oi(n,e.current)))}function Hg(){var e=$n.current;return e===null?!0:(ve&4194048)===ve?fi===null:(ve&62914560)===ve||(ve&536870912)!==0?e===fi:!1}function Vg(){var e=B.H;return B.H=_o,e===null?_o:e}function Gg(){var e=B.A;return B.A=ey,e}function Xl(){en=4,Ra||(ve&4194048)!==ve&&$n.current!==null||(ir=!0),(Ca&134217727)===0&&(_s&134217727)===0||Xe===null||Ua(Xe,ve,ni,!1)}function Ff(e,n,a){var o=ze;ze|=2;var u=Vg(),f=Gg();(Xe!==e||ve!==n)&&(kl=null,rr(e,n)),n=!1;var x=en;t:do try{if(Pe!==0&&me!==null){var E=me,F=ei;switch(Pe){case 8:Bf(),x=6;break t;case 3:case 2:case 9:case 6:$n.current===null&&(n=!0);var tt=Pe;if(Pe=0,ei=null,or(e,E,F,tt),a&&ir){x=0;break t}break;default:tt=Pe,Pe=0,ei=null,or(e,E,F,tt)}}ay(),x=en;break}catch(ut){Fg(e,ut)}while(!0);return n&&e.shellSuspendCounter++,qi=ls=null,ze=o,B.H=u,B.A=f,me===null&&(Xe=null,ve=0,fl()),x}function ay(){for(;me!==null;)kg(me)}function sy(e,n){var a=ze;ze|=2;var o=Vg(),u=Gg();Xe!==e||ve!==n?(kl=null,Gl=ht()+500,rr(e,n)):ir=$t(e,n);t:do try{if(Pe!==0&&me!==null){n=me;var f=ei;e:switch(Pe){case 1:Pe=0,ei=null,or(e,n,f,1);break;case 2:case 9:if($p(f)){Pe=0,ei=null,jg(n);break}n=function(){Pe!==2&&Pe!==9||Xe!==e||(Pe=7),Ii(e)},f.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:$p(f)?(Pe=0,ei=null,jg(n)):(Pe=0,ei=null,or(e,n,f,7));break;case 5:var x=null;switch(me.tag){case 26:x=me.memoizedState;case 5:case 27:var E=me;if(x?w0(x):E.stateNode.complete){Pe=0,ei=null;var F=E.sibling;if(F!==null)me=F;else{var tt=E.return;tt!==null?(me=tt,Wl(tt)):me=null}break e}}Pe=0,ei=null,or(e,n,f,5);break;case 6:Pe=0,ei=null,or(e,n,f,6);break;case 8:Bf(),en=6;break t;default:throw Error(s(462))}}ry();break}catch(ut){Fg(e,ut)}while(!0);return qi=ls=null,B.H=o,B.A=u,ze=a,me!==null?0:(Xe=null,ve=0,fl(),en)}function ry(){for(;me!==null&&!T();)kg(me)}function kg(e){var n=hg(e.alternate,e,ia);e.memoizedProps=e.pendingProps,n===null?Wl(e):me=n}function jg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=og(a,n,n.pendingProps,n.type,void 0,ve);break;case 11:n=og(a,n,n.pendingProps,n.type.render,n.ref,ve);break;case 5:$u(n);default:mg(a,n),n=me=Gp(n,ia),n=hg(a,n,ia)}e.memoizedProps=e.pendingProps,n===null?Wl(e):me=n}function or(e,n,a,o){qi=ls=null,$u(n),Ks=null,lo=0;var u=n.return;try{if(Yx(e,u,n,a,ve)){en=1,Nl(e,oi(a,e.current)),me=null;return}}catch(f){if(u!==null)throw me=u,f;en=1,Nl(e,oi(a,e.current)),me=null;return}n.flags&32768?(Me||o===1?e=!0:ir||(ve&536870912)!==0?e=!1:(Ra=e=!0,(o===2||o===9||o===3||o===6)&&(o=$n.current,o!==null&&o.tag===13&&(o.flags|=16384))),Xg(n,e)):Wl(n)}function Wl(e){var n=e;do{if((n.flags&32768)!==0){Xg(n,Ra);return}e=n.return;var a=Qx(n.alternate,n,ia);if(a!==null){me=a;return}if(n=n.sibling,n!==null){me=n;return}me=n=e}while(n!==null);en===0&&(en=5)}function Xg(e,n){do{var a=Jx(e.alternate,e);if(a!==null){a.flags&=32767,me=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){me=e;return}me=e=a}while(e!==null);en=6,me=null}function Wg(e,n,a,o,u,f,x,E,F){e.cancelPendingCommit=null;do ql();while(mn!==0);if((ze&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=Au,vi(e,a,f,x,E,F),e===Xe&&(me=Xe=null,ve=0),sr=n,Da=e,aa=a,zf=f,Pf=u,zg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,uy(Ut,function(){return Qg(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=B.T,B.T=null,u=Q.p,Q.p=2,x=ze,ze|=4;try{$x(e,n,a)}finally{ze=x,Q.p=u,B.T=o}}mn=1,qg(),Yg(),Zg()}}function qg(){if(mn===1){mn=0;var e=Da,n=sr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var o=Q.p;Q.p=2;var u=ze;ze|=4;try{Rg(n,e);var f=Qf,x=Np(e.containerInfo),E=f.focusedElem,F=f.selectionRange;if(x!==E&&E&&E.ownerDocument&&Lp(E.ownerDocument.documentElement,E)){if(F!==null&&Su(E)){var tt=F.start,ut=F.end;if(ut===void 0&&(ut=tt),"selectionStart"in E)E.selectionStart=tt,E.selectionEnd=Math.min(ut,E.value.length);else{var _t=E.ownerDocument||document,nt=_t&&_t.defaultView||window;if(nt.getSelection){var rt=nt.getSelection(),Vt=E.textContent.length,Qt=Math.min(F.start,Vt),Ge=F.end===void 0?Qt:Math.min(F.end,Vt);!rt.extend&&Qt>Ge&&(x=Ge,Ge=Qt,Qt=x);var Y=Up(E,Qt),G=Up(E,Ge);if(Y&&G&&(rt.rangeCount!==1||rt.anchorNode!==Y.node||rt.anchorOffset!==Y.offset||rt.focusNode!==G.node||rt.focusOffset!==G.offset)){var $=_t.createRange();$.setStart(Y.node,Y.offset),rt.removeAllRanges(),Qt>Ge?(rt.addRange($),rt.extend(G.node,G.offset)):($.setEnd(G.node,G.offset),rt.addRange($))}}}}for(_t=[],rt=E;rt=rt.parentNode;)rt.nodeType===1&&_t.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<_t.length;E++){var pt=_t[E];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}sc=!!Kf,Qf=Kf=null}finally{ze=u,Q.p=o,B.T=a}}e.current=n,mn=2}}function Yg(){if(mn===2){mn=0;var e=Da,n=sr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=B.T,B.T=null;var o=Q.p;Q.p=2;var u=ze;ze|=4;try{Mg(e,n.alternate,n)}finally{ze=u,Q.p=o,B.T=a}}mn=3}}function Zg(){if(mn===4||mn===3){mn=0,it();var e=Da,n=sr,a=aa,o=zg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?mn=5:(mn=0,sr=Da=null,Kg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(wa=null),Os(a),n=n.stateNode,Wt&&typeof Wt.onCommitFiberRoot=="function")try{Wt.onCommitFiberRoot(Kt,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=B.T,u=Q.p,Q.p=2,B.T=null;try{for(var f=e.onRecoverableError,x=0;x<o.length;x++){var E=o[x];f(E.value,{componentStack:E.stack})}}finally{B.T=n,Q.p=u}}(aa&3)!==0&&ql(),Ii(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===If?Ao++:(Ao=0,If=e):Ao=0,Ro(0)}}function Kg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,ro(n)))}function ql(){return qg(),Yg(),Zg(),Qg()}function Qg(){if(mn!==5)return!1;var e=Da,n=zf;zf=0;var a=Os(aa),o=B.T,u=Q.p;try{Q.p=32>a?32:a,B.T=null,a=Pf,Pf=null;var f=Da,x=aa;if(mn=0,sr=Da=null,aa=0,(ze&6)!==0)throw Error(s(331));var E=ze;if(ze|=4,Lg(f.current),wg(f,f.current,x,a),ze=E,Ro(0,!1),Wt&&typeof Wt.onPostCommitFiberRoot=="function")try{Wt.onPostCommitFiberRoot(Kt,f)}catch{}return!0}finally{Q.p=u,B.T=o,Kg(e,n)}}function Jg(e,n,a){n=oi(a,n),n=mf(e.stateNode,n,2),e=ba(e,n,2),e!==null&&(Mn(e,2),Ii(e))}function Ie(e,n,a){if(e.tag===3)Jg(e,e,a);else for(;n!==null;){if(n.tag===3){Jg(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(wa===null||!wa.has(o))){e=oi(a,e),a=$m(2),o=ba(n,a,2),o!==null&&(tg(a,o,n,e),Mn(o,2),Ii(o));break}}n=n.return}}function Hf(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new ny;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Lf=!0,u.add(a),e=oy.bind(null,e,n,a),n.then(e,e))}function oy(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Xe===e&&(ve&a)===a&&(en===4||en===3&&(ve&62914560)===ve&&300>ht()-Vl?(ze&2)===0&&rr(e,0):Nf|=a,ar===ve&&(ar=0)),Ii(e)}function $g(e,n){n===0&&(n=hn()),e=ss(e,n),e!==null&&(Mn(e,n),Ii(e))}function ly(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),$g(e,a)}function cy(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),$g(e,a)}function uy(e,n){return Gt(e,n)}var Yl=null,lr=null,Vf=!1,Zl=!1,Gf=!1,La=0;function Ii(e){e!==lr&&e.next===null&&(lr===null?Yl=lr=e:lr=lr.next=e),Zl=!0,Vf||(Vf=!0,dy())}function Ro(e,n){if(!Gf&&Zl){Gf=!0;do for(var a=!1,o=Yl;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var x=o.suspendedLanes,E=o.pingedLanes;f=(1<<31-Jt(42|e)+1)-1,f&=u&~(x&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,i0(o,f))}else f=ve,f=Lt(o,o===Xe?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||$t(o,f)||(a=!0,i0(o,f));o=o.next}while(a);Gf=!1}}function fy(){t0()}function t0(){Zl=Vf=!1;var e=0;La!==0&&My()&&(e=La);for(var n=ht(),a=null,o=Yl;o!==null;){var u=o.next,f=e0(o,n);f===0?(o.next=null,a===null?Yl=u:a.next=u,u===null&&(lr=a)):(a=o,(e!==0||(f&3)!==0)&&(Zl=!0)),o=u}mn!==0&&mn!==5||Ro(e),La!==0&&(La=0)}function e0(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var x=31-Jt(f),E=1<<x,F=u[x];F===-1?((E&a)===0||(E&o)!==0)&&(u[x]=Ke(E,n)):F<=n&&(e.expiredLanes|=E),f&=~E}if(n=Xe,a=ve,a=Lt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(Pe===2||Pe===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&L(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$t(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&L(o),Os(a)){case 2:case 8:a=Xt;break;case 32:a=Ut;break;case 268435456:a=_e;break;default:a=Ut}return o=n0.bind(null,e),a=Gt(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&L(o),e.callbackPriority=2,e.callbackNode=null,2}function n0(e,n){if(mn!==0&&mn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(ql()&&e.callbackNode!==a)return null;var o=ve;return o=Lt(e,e===Xe?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Ig(e,o,n),e0(e,ht()),e.callbackNode!=null&&e.callbackNode===a?n0.bind(null,e):null)}function i0(e,n){if(ql())return null;Ig(e,n,!0)}function dy(){Ey(function(){(ze&6)!==0?Gt(gt,fy):t0()})}function kf(){if(La===0){var e=qs;e===0&&(e=wt,wt<<=1,(wt&261888)===0&&(wt=256)),La=e}return La}function a0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:il(""+e)}function s0(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function hy(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=a0((u[bn]||null).action),x=o.submitter;x&&(n=(n=x[bn]||null)?a0(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var E=new ol("action","action",null,o,u);e.push({event:E,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(La!==0){var F=x?s0(u,x):new FormData(u);cf(a,{pending:!0,data:F,method:u.method,action:f},null,F)}}else typeof f=="function"&&(E.preventDefault(),F=x?s0(u,x):new FormData(u),cf(a,{pending:!0,data:F,method:u.method,action:f},f,F))},currentTarget:u}]})}}for(var jf=0;jf<Tu.length;jf++){var Xf=Tu[jf],py=Xf.toLowerCase(),my=Xf[0].toUpperCase()+Xf.slice(1);Si(py,"on"+my)}Si(Pp,"onAnimationEnd"),Si(Ip,"onAnimationIteration"),Si(Bp,"onAnimationStart"),Si("dblclick","onDoubleClick"),Si("focusin","onFocus"),Si("focusout","onBlur"),Si(Ux,"onTransitionRun"),Si(Lx,"onTransitionStart"),Si(Nx,"onTransitionCancel"),Si(Fp,"onTransitionEnd"),It("onMouseEnter",["mouseout","mouseover"]),It("onMouseLeave",["mouseout","mouseover"]),It("onPointerEnter",["pointerout","pointerover"]),It("onPointerLeave",["pointerout","pointerover"]),zt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),zt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),zt("onBeforeInput",["compositionend","keypress","textInput","paste"]),zt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),zt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),zt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Co));function r0(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var x=o.length-1;0<=x;x--){var E=o[x],F=E.instance,tt=E.currentTarget;if(E=E.listener,F!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=tt;try{f(u)}catch(ut){ul(ut)}u.currentTarget=null,f=F}else for(x=0;x<o.length;x++){if(E=o[x],F=E.instance,tt=E.currentTarget,E=E.listener,F!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=tt;try{f(u)}catch(ut){ul(ut)}u.currentTarget=null,f=F}}}}function ge(e,n){var a=n[qr];a===void 0&&(a=n[qr]=new Set);var o=e+"__bubble";a.has(o)||(o0(n,e,2,!1),a.add(o))}function Wf(e,n,a){var o=0;n&&(o|=4),o0(a,e,o,n)}var Kl="_reactListening"+Math.random().toString(36).slice(2);function qf(e){if(!e[Kl]){e[Kl]=!0,At.forEach(function(a){a!=="selectionchange"&&(gy.has(a)||Wf(a,!1,e),Wf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Kl]||(n[Kl]=!0,Wf("selectionchange",!1,n))}}function o0(e,n,a,o){switch(P0(n)){case 2:var u=jy;break;case 8:u=Xy;break;default:u=ld}a=u.bind(null,n,a,e),u=void 0,!du||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Yf(e,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var E=o.stateNode.containerInfo;if(E===u)break;if(x===4)for(x=o.return;x!==null;){var F=x.tag;if((F===3||F===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;E!==null;){if(x=C(E),x===null)return;if(F=x.tag,F===5||F===6||F===26||F===27){o=f=x;continue t}E=E.parentNode}}o=o.return}dp(function(){var tt=f,ut=uu(a),_t=[];t:{var nt=Hp.get(e);if(nt!==void 0){var rt=ol,Vt=e;switch(e){case"keypress":if(sl(a)===0)break t;case"keydown":case"keyup":rt=cx;break;case"focusin":Vt="focus",rt=gu;break;case"focusout":Vt="blur",rt=gu;break;case"beforeblur":case"afterblur":rt=gu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=mp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=Qv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=dx;break;case Pp:case Ip:case Bp:rt=tx;break;case Fp:rt=px;break;case"scroll":case"scrollend":rt=Zv;break;case"wheel":rt=gx;break;case"copy":case"cut":case"paste":rt=nx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=_p;break;case"toggle":case"beforetoggle":rt=vx}var Qt=(n&4)!==0,Ge=!Qt&&(e==="scroll"||e==="scrollend"),Y=Qt?nt!==null?nt+"Capture":null:nt;Qt=[];for(var G=tt,$;G!==null;){var pt=G;if($=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||$===null||Y===null||(pt=Zr(G,Y),pt!=null&&Qt.push(wo(G,pt,$))),Ge)break;G=G.return}0<Qt.length&&(nt=new rt(nt,Vt,null,a,ut),_t.push({event:nt,listeners:Qt}))}}if((n&7)===0){t:{if(nt=e==="mouseover"||e==="pointerover",rt=e==="mouseout"||e==="pointerout",nt&&a!==cu&&(Vt=a.relatedTarget||a.fromElement)&&(C(Vt)||Vt[Gi]))break t;if((rt||nt)&&(nt=ut.window===ut?ut:(nt=ut.ownerDocument)?nt.defaultView||nt.parentWindow:window,rt?(Vt=a.relatedTarget||a.toElement,rt=tt,Vt=Vt?C(Vt):null,Vt!==null&&(Ge=c(Vt),Qt=Vt.tag,Vt!==Ge||Qt!==5&&Qt!==27&&Qt!==6)&&(Vt=null)):(rt=null,Vt=tt),rt!==Vt)){if(Qt=mp,pt="onMouseLeave",Y="onMouseEnter",G="mouse",(e==="pointerout"||e==="pointerover")&&(Qt=_p,pt="onPointerLeave",Y="onPointerEnter",G="pointer"),Ge=rt==null?nt:at(rt),$=Vt==null?nt:at(Vt),nt=new Qt(pt,G+"leave",rt,a,ut),nt.target=Ge,nt.relatedTarget=$,pt=null,C(ut)===tt&&(Qt=new Qt(Y,G+"enter",Vt,a,ut),Qt.target=$,Qt.relatedTarget=Ge,pt=Qt),Ge=pt,rt&&Vt)e:{for(Qt=_y,Y=rt,G=Vt,$=0,pt=Y;pt;pt=Qt(pt))$++;pt=0;for(var Yt=G;Yt;Yt=Qt(Yt))pt++;for(;0<$-pt;)Y=Qt(Y),$--;for(;0<pt-$;)G=Qt(G),pt--;for(;$--;){if(Y===G||G!==null&&Y===G.alternate){Qt=Y;break e}Y=Qt(Y),G=Qt(G)}Qt=null}else Qt=null;rt!==null&&l0(_t,nt,rt,Qt,!1),Vt!==null&&Ge!==null&&l0(_t,Ge,Vt,Qt,!0)}}t:{if(nt=tt?at(tt):window,rt=nt.nodeName&&nt.nodeName.toLowerCase(),rt==="select"||rt==="input"&&nt.type==="file")var Le=Tp;else if(bp(nt))if(Ap)Le=Cx;else{Le=Ax;var kt=Tx}else rt=nt.nodeName,!rt||rt.toLowerCase()!=="input"||nt.type!=="checkbox"&&nt.type!=="radio"?tt&&lu(tt.elementType)&&(Le=Tp):Le=Rx;if(Le&&(Le=Le(e,tt))){Ep(_t,Le,a,ut);break t}kt&&kt(e,nt,tt),e==="focusout"&&tt&&nt.type==="number"&&tt.memoizedProps.value!=null&&wn(nt,"number",nt.value)}switch(kt=tt?at(tt):window,e){case"focusin":(bp(kt)||kt.contentEditable==="true")&&(Fs=kt,Mu=tt,io=null);break;case"focusout":io=Mu=Fs=null;break;case"mousedown":bu=!0;break;case"contextmenu":case"mouseup":case"dragend":bu=!1,Op(_t,a,ut);break;case"selectionchange":if(Dx)break;case"keydown":case"keyup":Op(_t,a,ut)}var ue;if(vu)t:{switch(e){case"compositionstart":var xe="onCompositionStart";break t;case"compositionend":xe="onCompositionEnd";break t;case"compositionupdate":xe="onCompositionUpdate";break t}xe=void 0}else Bs?Sp(e,a)&&(xe="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(xe="onCompositionStart");xe&&(vp&&a.locale!=="ko"&&(Bs||xe!=="onCompositionStart"?xe==="onCompositionEnd"&&Bs&&(ue=hp()):(ga=ut,hu="value"in ga?ga.value:ga.textContent,Bs=!0)),kt=Ql(tt,xe),0<kt.length&&(xe=new gp(xe,e,null,a,ut),_t.push({event:xe,listeners:kt}),ue?xe.data=ue:(ue=Mp(a),ue!==null&&(xe.data=ue)))),(ue=yx?Sx(e,a):Mx(e,a))&&(xe=Ql(tt,"onBeforeInput"),0<xe.length&&(kt=new gp("onBeforeInput","beforeinput",null,a,ut),_t.push({event:kt,listeners:xe}),kt.data=ue)),hy(_t,e,tt,a,ut)}r0(_t,n)})}function wo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Ql(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Zr(e,a),u!=null&&o.unshift(wo(e,u,f)),u=Zr(e,n),u!=null&&o.push(wo(e,u,f))),e.tag===3)return o;e=e.return}return[]}function _y(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function l0(e,n,a,o,u){for(var f=n._reactName,x=[];a!==null&&a!==o;){var E=a,F=E.alternate,tt=E.stateNode;if(E=E.tag,F!==null&&F===o)break;E!==5&&E!==26&&E!==27||tt===null||(F=tt,u?(tt=Zr(a,f),tt!=null&&x.unshift(wo(a,tt,F))):u||(tt=Zr(a,f),tt!=null&&x.push(wo(a,tt,F)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var vy=/\r\n?/g,xy=/\u0000|\uFFFD/g;function c0(e){return(typeof e=="string"?e:""+e).replace(vy,`
`).replace(xy,"")}function u0(e,n){return n=c0(n),c0(e)===n}function Ve(e,n,a,o,u,f){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Gn(e,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Gn(e,""+o);break;case"className":qe(e,"class",o);break;case"tabIndex":qe(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":qe(e,a,o);break;case"style":up(e,o,f);break;case"data":if(n!=="object"){qe(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=il(""+o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ve(e,n,"name",u.name,u,null),Ve(e,n,"formEncType",u.formEncType,u,null),Ve(e,n,"formMethod",u.formMethod,u,null),Ve(e,n,"formTarget",u.formTarget,u,null)):(Ve(e,n,"encType",u.encType,u,null),Ve(e,n,"method",u.method,u,null),Ve(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=il(""+o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=ki);break;case"onScroll":o!=null&&ge("scroll",e);break;case"onScrollEnd":o!=null&&ge("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=il(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""+o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":ge("beforetoggle",e),ge("toggle",e),Se(e,"popover",o);break;case"xlinkActuate":Ue(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ue(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ue(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ue(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ue(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ue(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ue(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ue(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ue(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Se(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=qv.get(a)||a,Se(e,a,o))}}function Zf(e,n,a,o,u,f){switch(a){case"style":up(e,o,f);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof o=="string"?Gn(e,o):(typeof o=="number"||typeof o=="bigint")&&Gn(e,""+o);break;case"onScroll":o!=null&&ge("scroll",e);break;case"onScrollEnd":o!=null&&ge("scrollend",e);break;case"onClick":o!=null&&(e.onclick=ki);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Nt.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[bn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof o=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,o,u);break t}a in e?e[a]=o:o===!0?e.setAttribute(a,""):Se(e,a,o)}}}function Cn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",e),ge("load",e);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(e,n,f,x,a,null)}}u&&Ve(e,n,"srcSet",a.srcSet,a,null),o&&Ve(e,n,"src",a.src,a,null);return;case"input":ge("invalid",e);var E=f=x=u=null,F=null,tt=null;for(o in a)if(a.hasOwnProperty(o)){var ut=a[o];if(ut!=null)switch(o){case"name":u=ut;break;case"type":x=ut;break;case"checked":F=ut;break;case"defaultChecked":tt=ut;break;case"value":f=ut;break;case"defaultValue":E=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(s(137,n));break;default:Ve(e,n,o,ut,a,null)}}On(e,f,E,F,tt,x,u,!1);return;case"select":ge("invalid",e),o=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":f=E;break;case"defaultValue":x=E;break;case"multiple":o=E;default:Ve(e,n,u,E,a,null)}n=f,a=x,e.multiple=!!o,n!=null?$e(e,!!o,n,!1):a!=null&&$e(e,!!o,a,!0);return;case"textarea":ge("invalid",e),f=u=o=null;for(x in a)if(a.hasOwnProperty(x)&&(E=a[x],E!=null))switch(x){case"value":o=E;break;case"defaultValue":u=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ve(e,n,x,E,a,null)}zs(e,o,u,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(o=a[F],o!=null))switch(F){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Ve(e,n,F,o,a,null)}return;case"dialog":ge("beforetoggle",e),ge("toggle",e),ge("cancel",e),ge("close",e);break;case"iframe":case"object":ge("load",e);break;case"video":case"audio":for(o=0;o<Co.length;o++)ge(Co[o],e);break;case"image":ge("error",e),ge("load",e);break;case"details":ge("toggle",e);break;case"embed":case"source":case"link":ge("error",e),ge("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(o=a[tt],o!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(e,n,tt,o,a,null)}return;default:if(lu(n)){for(ut in a)a.hasOwnProperty(ut)&&(o=a[ut],o!==void 0&&Zf(e,n,ut,o,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(o=a[E],o!=null&&Ve(e,n,E,o,a,null))}function yy(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,E=null,F=null,tt=null,ut=null;for(rt in a){var _t=a[rt];if(a.hasOwnProperty(rt)&&_t!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":F=_t;default:o.hasOwnProperty(rt)||Ve(e,n,rt,null,o,_t)}}for(var nt in o){var rt=o[nt];if(_t=a[nt],o.hasOwnProperty(nt)&&(rt!=null||_t!=null))switch(nt){case"type":f=rt;break;case"name":u=rt;break;case"checked":tt=rt;break;case"defaultChecked":ut=rt;break;case"value":x=rt;break;case"defaultValue":E=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==_t&&Ve(e,n,nt,rt,o,_t)}}Fe(e,x,E,F,tt,ut,f,u);return;case"select":rt=x=E=nt=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":rt=F;default:o.hasOwnProperty(f)||Ve(e,n,f,null,o,F)}for(u in o)if(f=o[u],F=a[u],o.hasOwnProperty(u)&&(f!=null||F!=null))switch(u){case"value":nt=f;break;case"defaultValue":E=f;break;case"multiple":x=f;default:f!==F&&Ve(e,n,u,f,o,F)}n=E,a=x,o=rt,nt!=null?$e(e,!!a,nt,!1):!!o!=!!a&&(n!=null?$e(e,!!a,n,!0):$e(e,!!a,a?[]:"",!1));return;case"textarea":rt=nt=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!o.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ve(e,n,E,null,o,u)}for(x in o)if(u=o[x],f=a[x],o.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":nt=u;break;case"defaultValue":rt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ve(e,n,x,u,o,f)}En(e,nt,rt);return;case"option":for(var Vt in a)if(nt=a[Vt],a.hasOwnProperty(Vt)&&nt!=null&&!o.hasOwnProperty(Vt))switch(Vt){case"selected":e.selected=!1;break;default:Ve(e,n,Vt,null,o,nt)}for(F in o)if(nt=o[F],rt=a[F],o.hasOwnProperty(F)&&nt!==rt&&(nt!=null||rt!=null))switch(F){case"selected":e.selected=nt&&typeof nt!="function"&&typeof nt!="symbol";break;default:Ve(e,n,F,nt,o,rt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in a)nt=a[Qt],a.hasOwnProperty(Qt)&&nt!=null&&!o.hasOwnProperty(Qt)&&Ve(e,n,Qt,null,o,nt);for(tt in o)if(nt=o[tt],rt=a[tt],o.hasOwnProperty(tt)&&nt!==rt&&(nt!=null||rt!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,n));break;default:Ve(e,n,tt,nt,o,rt)}return;default:if(lu(n)){for(var Ge in a)nt=a[Ge],a.hasOwnProperty(Ge)&&nt!==void 0&&!o.hasOwnProperty(Ge)&&Zf(e,n,Ge,void 0,o,nt);for(ut in o)nt=o[ut],rt=a[ut],!o.hasOwnProperty(ut)||nt===rt||nt===void 0&&rt===void 0||Zf(e,n,ut,nt,o,rt);return}}for(var Y in a)nt=a[Y],a.hasOwnProperty(Y)&&nt!=null&&!o.hasOwnProperty(Y)&&Ve(e,n,Y,null,o,nt);for(_t in o)nt=o[_t],rt=a[_t],!o.hasOwnProperty(_t)||nt===rt||nt==null&&rt==null||Ve(e,n,_t,nt,o,rt)}function f0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Sy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,x=u.initiatorType,E=u.duration;if(f&&E&&f0(x)){for(x=0,E=u.responseEnd,o+=1;o<a.length;o++){var F=a[o],tt=F.startTime;if(tt>E)break;var ut=F.transferSize,_t=F.initiatorType;ut&&f0(_t)&&(F=F.responseEnd,x+=ut*(F<E?1:(E-tt)/(F-tt)))}if(--o,n+=8*(f+x)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Kf=null,Qf=null;function Jl(e){return e.nodeType===9?e:e.ownerDocument}function d0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function h0(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Jf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $f=null;function My(){var e=window.event;return e&&e.type==="popstate"?e===$f?!1:($f=e,!0):($f=null,!1)}var p0=typeof setTimeout=="function"?setTimeout:void 0,by=typeof clearTimeout=="function"?clearTimeout:void 0,m0=typeof Promise=="function"?Promise:void 0,Ey=typeof queueMicrotask=="function"?queueMicrotask:typeof m0<"u"?function(e){return m0.resolve(null).then(e).catch(Ty)}:p0;function Ty(e){setTimeout(function(){throw e})}function Na(e){return e==="head"}function g0(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),dr(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Do(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Do(a);for(var f=a.firstChild;f;){var x=f.nextSibling,E=f.nodeName;f[es]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&Do(e.ownerDocument.body);a=u}while(a);dr(n)}function _0(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function td(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":td(a),Yr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Ay(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[es])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=di(e.nextSibling),e===null)break}return null}function Ry(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=di(e.nextSibling),e===null))return null;return e}function v0(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=di(e.nextSibling),e===null))return null;return e}function ed(e){return e.data==="$?"||e.data==="$~"}function nd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Cy(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function di(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var id=null;function x0(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return di(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function y0(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function S0(e,n,a){switch(n=Jl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Do(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Yr(e)}var hi=new Map,M0=new Set;function $l(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var sa=Q.d;Q.d={f:wy,r:Dy,D:Uy,C:Ly,L:Ny,m:Oy,X:Py,S:zy,M:Iy};function wy(){var e=sa.f(),n=jl();return e||n}function Dy(e){var n=W(e);n!==null&&n.tag===5&&n.type==="form"?Fm(n):sa.r(e)}var cr=typeof document>"u"?null:document;function b0(e,n,a){var o=cr;if(o&&typeof n=="string"&&n){var u=vn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),M0.has(u)||(M0.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),Cn(n,"link",e),k(n),o.head.appendChild(n)))}}function Uy(e){sa.D(e),b0("dns-prefetch",e,null)}function Ly(e,n){sa.C(e,n),b0("preconnect",e,n)}function Ny(e,n,a){sa.L(e,n,a);var o=cr;if(o&&e&&n){var u='link[rel="preload"][as="'+vn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+vn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+vn(a.imageSizes)+'"]')):u+='[href="'+vn(e)+'"]';var f=u;switch(n){case"style":f=ur(e);break;case"script":f=fr(e)}hi.has(f)||(e=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),hi.set(f,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(Uo(f))||n==="script"&&o.querySelector(Lo(f))||(n=o.createElement("link"),Cn(n,"link",e),k(n),o.head.appendChild(n)))}}function Oy(e,n){sa.m(e,n);var a=cr;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+vn(o)+'"][href="'+vn(e)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=fr(e)}if(!hi.has(f)&&(e=_({rel:"modulepreload",href:e},n),hi.set(f,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Lo(f)))return}o=a.createElement("link"),Cn(o,"link",e),k(o),a.head.appendChild(o)}}}function zy(e,n,a){sa.S(e,n,a);var o=cr;if(o&&e){var u=st(o).hoistableStyles,f=ur(e);n=n||"default";var x=u.get(f);if(!x){var E={loading:0,preload:null};if(x=o.querySelector(Uo(f)))E.loading=5;else{e=_({rel:"stylesheet",href:e,"data-precedence":n},a),(a=hi.get(f))&&ad(e,a);var F=x=o.createElement("link");k(F),Cn(F,"link",e),F._p=new Promise(function(tt,ut){F.onload=tt,F.onerror=ut}),F.addEventListener("load",function(){E.loading|=1}),F.addEventListener("error",function(){E.loading|=2}),E.loading|=4,tc(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:E},u.set(f,x)}}}function Py(e,n){sa.X(e,n);var a=cr;if(a&&e){var o=st(a).hoistableScripts,u=fr(e),f=o.get(u);f||(f=a.querySelector(Lo(u)),f||(e=_({src:e,async:!0},n),(n=hi.get(u))&&sd(e,n),f=a.createElement("script"),k(f),Cn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function Iy(e,n){sa.M(e,n);var a=cr;if(a&&e){var o=st(a).hoistableScripts,u=fr(e),f=o.get(u);f||(f=a.querySelector(Lo(u)),f||(e=_({src:e,async:!0,type:"module"},n),(n=hi.get(u))&&sd(e,n),f=a.createElement("script"),k(f),Cn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function E0(e,n,a,o){var u=(u=bt.current)?$l(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=ur(a.href),a=st(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ur(a.href);var f=st(u).hoistableStyles,x=f.get(e);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,x),(f=u.querySelector(Uo(e)))&&!f._p&&(x.instance=f,x.state.loading=5),hi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},hi.set(e,a),f||By(u,e,a,x.state))),n&&o===null)throw Error(s(528,""));return x}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=fr(a),a=st(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function ur(e){return'href="'+vn(e)+'"'}function Uo(e){return'link[rel="stylesheet"]['+e+"]"}function T0(e){return _({},e,{"data-precedence":e.precedence,precedence:null})}function By(e,n,a,o){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=e.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),Cn(n,"link",a),k(n),e.head.appendChild(n))}function fr(e){return'[src="'+vn(e)+'"]'}function Lo(e){return"script[async]"+e}function A0(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+vn(a.href)+'"]');if(o)return n.instance=o,k(o),o;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),k(o),Cn(o,"style",u),tc(o,a.precedence,e),n.instance=o;case"stylesheet":u=ur(a.href);var f=e.querySelector(Uo(u));if(f)return n.state.loading|=4,n.instance=f,k(f),f;o=T0(a),(u=hi.get(u))&&ad(o,u),f=(e.ownerDocument||e).createElement("link"),k(f);var x=f;return x._p=new Promise(function(E,F){x.onload=E,x.onerror=F}),Cn(f,"link",o),n.state.loading|=4,tc(f,a.precedence,e),n.instance=f;case"script":return f=fr(a.src),(u=e.querySelector(Lo(f)))?(n.instance=u,k(u),u):(o=a,(u=hi.get(f))&&(o=_({},a),sd(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),k(u),Cn(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,tc(o,a.precedence,e));return n.instance}function tc(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,x=0;x<o.length;x++){var E=o[x];if(E.dataset.precedence===n)f=E;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function ad(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function sd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var ec=null;function R0(e,n,a){if(ec===null){var o=new Map,u=ec=new Map;u.set(a,o)}else u=ec,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[es]||f[Je]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=e+x;var E=o.get(x);E?E.push(f):o.set(x,[f])}}return o}function C0(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function Fy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function w0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Hy(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=ur(o.href),f=n.querySelector(Uo(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=nc.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,k(f);return}f=n.ownerDocument||n,o=T0(o),(u=hi.get(u))&&ad(o,u),f=f.createElement("link"),k(f);var x=f;x._p=new Promise(function(E,F){x.onload=E,x.onerror=F}),Cn(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=nc.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var rd=0;function Vy(e,n){return e.stylesheets&&e.count===0&&ac(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&ac(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&rd===0&&(rd=62500*Sy());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ac(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>rd?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function nc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ac(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var ic=null;function ac(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ic=new Map,n.forEach(Gy,e),ic=null,nc.call(e))}function Gy(e,n){if(!(n.state.loading&4)){var a=ic.get(e);if(a)var o=a.get(null);else{a=new Map,ic.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),o=x)}o&&a.set(null,o)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||o,f===o&&a.set(null,u),a.set(x,u),this.count++,o=nc.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var No={$$typeof:N,Provider:null,Consumer:null,_currentValue:K,_currentValue2:K,_threadCount:0};function ky(e,n,a,o,u,f,x,E,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=we(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=we(0),this.hiddenUpdates=we(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.incompleteTransitions=new Map}function D0(e,n,a,o,u,f,x,E,F,tt,ut,_t){return e=new ky(e,n,a,x,F,tt,ut,_t,E),n=1,f===!0&&(n|=24),f=Jn(3,null,null,n),e.current=f,f.stateNode=e,n=Bu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Gu(f),e}function U0(e){return e?(e=Gs,e):Gs}function L0(e,n,a,o,u,f){u=U0(u),o.context===null?o.context=u:o.pendingContext=u,o=Ma(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=ba(e,o,n),a!==null&&(Yn(a,e,n),uo(a,e,n))}function N0(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function od(e,n){N0(e,n),(e=e.alternate)&&N0(e,n)}function O0(e){if(e.tag===13||e.tag===31){var n=ss(e,67108864);n!==null&&Yn(n,e,67108864),od(e,67108864)}}function z0(e){if(e.tag===13||e.tag===31){var n=ii();n=$a(n);var a=ss(e,n);a!==null&&Yn(a,e,n),od(e,n)}}var sc=!0;function jy(e,n,a,o){var u=B.T;B.T=null;var f=Q.p;try{Q.p=2,ld(e,n,a,o)}finally{Q.p=f,B.T=u}}function Xy(e,n,a,o){var u=B.T;B.T=null;var f=Q.p;try{Q.p=8,ld(e,n,a,o)}finally{Q.p=f,B.T=u}}function ld(e,n,a,o){if(sc){var u=cd(o);if(u===null)Yf(e,n,o,rc,a),I0(e,o);else if(qy(u,e,n,a,o))o.stopPropagation();else if(I0(e,o),n&4&&-1<Wy.indexOf(e)){for(;u!==null;){var f=W(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Dt(f.pendingLanes);if(x!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;x;){var F=1<<31-Jt(x);E.entanglements[1]|=F,x&=~F}Ii(f),(ze&6)===0&&(Gl=ht()+500,Ro(0))}}break;case 31:case 13:E=ss(f,2),E!==null&&Yn(E,f,2),jl(),od(f,2)}if(f=cd(o),f===null&&Yf(e,n,o,rc,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else Yf(e,n,o,null,a)}}function cd(e){return e=uu(e),ud(e)}var rc=null;function ud(e){if(rc=null,e=C(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return rc=e,null}function P0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Et()){case gt:return 2;case Xt:return 8;case Ut:case Ft:return 32;case _e:return 268435456;default:return 32}default:return 32}}var fd=!1,Oa=null,za=null,Pa=null,Oo=new Map,zo=new Map,Ia=[],Wy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function I0(e,n){switch(e){case"focusin":case"focusout":Oa=null;break;case"dragenter":case"dragleave":za=null;break;case"mouseover":case"mouseout":Pa=null;break;case"pointerover":case"pointerout":Oo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":zo.delete(n.pointerId)}}function Po(e,n,a,o,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=W(n),n!==null&&O0(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function qy(e,n,a,o,u){switch(n){case"focusin":return Oa=Po(Oa,e,n,a,o,u),!0;case"dragenter":return za=Po(za,e,n,a,o,u),!0;case"mouseover":return Pa=Po(Pa,e,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return Oo.set(f,Po(Oo.get(f)||null,e,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,zo.set(f,Po(zo.get(f)||null,e,n,a,o,u)),!0}return!1}function B0(e){var n=C(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,ts(e.priority,function(){z0(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,ts(e.priority,function(){z0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function oc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=cd(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);cu=o,a.target.dispatchEvent(o),cu=null}else return n=W(a),n!==null&&O0(n),e.blockedOn=a,!1;n.shift()}return!0}function F0(e,n,a){oc(e)&&a.delete(n)}function Yy(){fd=!1,Oa!==null&&oc(Oa)&&(Oa=null),za!==null&&oc(za)&&(za=null),Pa!==null&&oc(Pa)&&(Pa=null),Oo.forEach(F0),zo.forEach(F0)}function lc(e,n){e.blockedOn===n&&(e.blockedOn=null,fd||(fd=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Yy)))}var cc=null;function H0(e){cc!==e&&(cc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){cc===e&&(cc=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(ud(o||a)===null)continue;break}var f=W(a);f!==null&&(e.splice(n,3),n-=3,cf(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function dr(e){function n(F){return lc(F,e)}Oa!==null&&lc(Oa,e),za!==null&&lc(za,e),Pa!==null&&lc(Pa,e),Oo.forEach(n),zo.forEach(n);for(var a=0;a<Ia.length;a++){var o=Ia[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Ia.length&&(a=Ia[0],a.blockedOn===null);)B0(a),a.blockedOn===null&&Ia.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],x=u[bn]||null;if(typeof f=="function")x||H0(a);else if(x){var E=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[bn]||null)E=x.formAction;else if(ud(u)!==null)continue}else E=x.action;typeof E=="function"?a[o+1]=E:(a.splice(o,3),o-=3),H0(a)}}}function V0(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function dd(e){this._internalRoot=e}uc.prototype.render=dd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=ii();L0(a,o,e,n,null,null)},uc.prototype.unmount=dd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;L0(e.current,2,null,e,null,null),jl(),n[Gi]=null}};function uc(e){this._internalRoot=e}uc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Wr();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Ia.length&&n!==0&&n<Ia[a].priority;a++);Ia.splice(a,0,e),a===0&&B0(e)}};var G0=t.version;if(G0!=="19.2.8")throw Error(s(527,G0,"19.2.8"));Q.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var Zy={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fc.isDisabled&&fc.supportsFiber)try{Kt=fc.inject(Zy),Wt=fc}catch{}}return Bo.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",u=Zm,f=Km,x=Qm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=D0(e,1,!1,null,null,a,o,null,u,f,x,V0),e[Gi]=n.current,qf(e),new dd(n)},Bo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,u="",f=Zm,x=Km,E=Qm,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=D0(e,1,!0,n,a??null,o,u,F,f,x,E,V0),n.context=U0(null),a=n.current,o=ii(),o=$a(o),u=Ma(o),u.callback=null,ba(a,u,o),a=o,n.current.lanes=a,Mn(n,a),Ii(n),e[Gi]=n.current,qf(e),new uc(n)},Bo.version="19.2.8",Bo}var J0;function lS(){if(J0)return md.exports;J0=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),md.exports=oS(),md.exports}var cS=lS();const uS=uv(cS),Ei="/api";class Ti{static async getHealth(){const t=await fetch(`${Ei}/health`);if(!t.ok)throw new Error(`Health check failed (${t.status})`);return t.json()}static async getDatasets(){const t=await fetch(`${Ei}/datasets`);if(!t.ok)throw new Error(`Failed to load datasets (${t.status})`);return(await t.json()).data}static async getVariables(){const t=await fetch(`${Ei}/variables`);if(!t.ok)throw new Error(`Failed to load variables (${t.status})`);return(await t.json()).data}static async getDepths(){const t=await fetch(`${Ei}/depths`);if(!t.ok)throw new Error(`Failed to load depths (${t.status})`);return(await t.json()).data}static async getTimes(){const t=await fetch(`${Ei}/times`);if(!t.ok)throw new Error(`Failed to load timesteps (${t.status})`);return(await t.json()).data}static async getSlice(t){const i=new URLSearchParams({variable:t.variable,depth:String(t.depthMeters),time:t.timeIso,...t.datasetId?{datasetId:t.datasetId}:{}}),s=await fetch(`${Ei}/slice?${i.toString()}`);if(!s.ok){const c=await s.json().catch(()=>({error:"Unknown slice fetch error"}));throw new Error(c.error||`Failed to load slice (${s.status})`)}return(await s.json()).data}static async getObservations(){const t=await fetch(`${Ei}/observations`);if(!t.ok)throw new Error(`Failed to load observations (${t.status})`);return(await t.json()).data}static async getProfile(t){const i=await fetch(`${Ei}/profiles/${encodeURIComponent(t)}`);if(!i.ok)throw new Error(`Failed to load profile for ${t} (${i.status})`);return(await i.json()).data}static async getTrack(t){const i=await fetch(`${Ei}/tracks/${encodeURIComponent(t)}`);if(!i.ok)throw new Error(`Failed to load track for ${t} (${i.status})`);return(await i.json()).data}static async getComparison(t){const i=new URLSearchParams({profileId:t.profileId,...t.variable?{variable:t.variable}:{},...t.datasetId?{datasetId:t.datasetId}:{}}),s=await fetch(`${Ei}/comparison?${i.toString()}`);if(!s.ok){const c=await s.json().catch(()=>({error:"Failed to compute comparison"}));throw new Error(c.error||`Failed comparison query (${s.status})`)}return(await s.json()).data}static async getMetadata(){const t=await fetch(`${Ei}/metadata`);if(!t.ok)throw new Error(`Failed to load metadata (${t.status})`);return(await t.json()).data}}const fS={position:[0,45,60],target:[0,0,0],zoom:1,preset:"INDIAN_OCEAN_OVERVIEW"},dS={selectedDatasetId:"incois-demo-hindcast-01",selectedVariable:"temperature",selectedDepthIndex:0,selectedTimeIndex:0,probedLocation:null,selectedObservationId:null,selectedProfileId:null,camera:fS,layers:{surfaceRaster:{id:"surfaceRaster",label:"Sea Surface Grid",visible:!0,opacity:.95,type:"HEATMAP"},subsurfaceSlice:{id:"subsurfaceSlice",label:"Depth Slice",visible:!0,opacity:.85,type:"HEATMAP"},velocityVectors:{id:"velocityVectors",label:"Current Flow Vectors",visible:!0,opacity:.75,type:"VECTOR_FLOW"},bathymetryMesh:{id:"bathymetryMesh",label:"3D Bathymetry Floor",visible:!0,opacity:.9,type:"BATHYMETRY"},argoFloats:{id:"argoFloats",label:"Argo Floats & Buoys",visible:!0,opacity:1,type:"ARGO_PINS"},vesselTracks:{id:"vesselTracks",label:"Research Tracks",visible:!1,opacity:.8,type:"VESSEL_TRACK"}},isPlayingTime:!1,playbackFps:1,activePanel:"CONTROLS",isInspectMode:!0},Us={temperature:{id:"temperature",name:"Sea Water Temperature",standardName:"sea_water_temperature",units:"°C",minVal:4,maxVal:32,colorPalette:"thermal",description:"Potential temperature of seawater at specified depth level.",isAvailable:!0,provenance:"DEMONSTRATION_DATA"},salinity:{id:"salinity",name:"Practical Salinity",standardName:"sea_water_practical_salinity",units:"PSU",minVal:32,maxVal:37,colorPalette:"haline",description:"Practical salinity measured on the PSS-78 scale across Arabian Sea and Bay of Bengal.",isAvailable:!0,provenance:"DEMONSTRATION_DATA"},current_u:{id:"current_u",name:"Zonal Velocity (Eastward)",standardName:"eastward_sea_water_velocity",units:"m/s",minVal:-1.5,maxVal:1.5,colorPalette:"diverging_velocity",description:"East-West zonal horizontal current velocity component.",isAvailable:!0,provenance:"DEMONSTRATION_DATA"},current_v:{id:"current_v",name:"Meridional Velocity (Northward)",standardName:"northward_sea_water_velocity",units:"m/s",minVal:-1.5,maxVal:1.5,colorPalette:"diverging_velocity",description:"North-South meridional horizontal current velocity component.",isAvailable:!0,provenance:"DEMONSTRATION_DATA"},chlorophyll:{id:"chlorophyll",name:"Chlorophyll-a Concentration",standardName:"mass_concentration_of_chlorophyll_a_in_sea_water",units:"mg/m³",minVal:.01,maxVal:10,colorPalette:"algae_chlorophyll",description:"Upper euphotic zone phytoplankton proxy from bio-optical sensors.",isAvailable:!1,provenance:"DEMONSTRATION_DATA"},oxygen:{id:"oxygen",name:"Dissolved Oxygen",standardName:"volume_fraction_of_oxygen_in_sea_water",units:"μmol/kg",minVal:10,maxVal:260,colorPalette:"oxygen_gradient",description:"Dissolved oxygen highlighting Oxygen Minimum Zones (OMZ) in the northern Indian Ocean.",isAvailable:!1,provenance:"DEMONSTRATION_DATA"}};Object.keys(Us).filter(r=>Us[r].isAvailable);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=(...r)=>r.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,s)=>s?s.toUpperCase():i.toLowerCase());/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0=r=>{const t=pS(r);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xd={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=r=>{for(const t in r)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},gS=ne.createContext({}),_S=()=>ne.useContext(gS),vS=ne.forwardRef(({color:r,size:t,strokeWidth:i,absoluteStrokeWidth:s,className:l="",children:c,iconNode:d,...h},p)=>{const{size:m=24,strokeWidth:g=2,absoluteStrokeWidth:_=!1,color:y="currentColor",className:M=""}=_S()??{},b=s??_?Number(i??g)*24/Number(t??m):i??g;return ne.createElement("svg",{ref:p,...xd,width:t??m??xd.width,height:t??m??xd.height,stroke:r??y,strokeWidth:b,className:fv("lucide",M,l),...!c&&!mS(h)&&{"aria-hidden":"true"},...h},[...d.map(([A,S])=>ne.createElement(A,S)),...Array.isArray(c)?c:[c]])});/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=(r,t)=>{const i=ne.forwardRef(({className:s,...l},c)=>ne.createElement(vS,{ref:c,iconNode:t,className:fv(`lucide-${hS($0(r))}`,`lucide-${r}`,s),...l}));return i.displayName=$0(r),i};/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],Wh=Ee("activity",xS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],SS=Ee("arrow-down",yS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}]],bS=Ee("calendar",MS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],TS=Ee("chart-column",ES);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],t_=Ee("chevron-left",AS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],e_=Ee("chevron-right",RS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],wS=Ee("circle-alert",CS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],US=Ee("circle-check",DS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]],NS=Ee("clock",LS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]],zS=Ee("compass",OS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],n_=Ee("database",PS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]],BS=Ee("droplets",IS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],HS=Ee("eye-off",FS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],GS=Ee("eye",VS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],jS=Ee("flame",kS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7",key:"1yeb86"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9",key:"19pyzm"}]],dv=Ee("git-compare",XS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],qS=Ee("layers",WS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],ZS=Ee("leaf",YS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],$d=Ee("map-pin",KS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],JS=Ee("navigation",QS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",key:"e79jfc"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}]],tM=Ee("palette",$S);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eM=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],nM=Ee("pause",eM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iM=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],aM=Ee("play",iM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sM=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],rM=Ee("radio",sM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oM=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],hv=Ee("refresh-cw",oM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lM=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],cM=Ee("rotate-ccw",lM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],fM=Ee("shield-alert",uM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],hM=Ee("shield-check",dM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pM=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"15892j"}],["path",{d:"M3 20V4",key:"1ptbpl"}]],mM=Ee("skip-back",pM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gM=[["path",{d:"M21 4v16",key:"7j8fe9"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",key:"zs4d6"}]],_M=Ee("skip-forward",gM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vM=[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],xM=Ee("sliders-vertical",vM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yM=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],SM=Ee("triangle-alert",yM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MM=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0",key:"8ddzzs"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0",key:"1wj4st"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0",key:"69x50u"}]],bM=Ee("waves-horizontal",MM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EM=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]],TM=Ee("wind",EM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AM=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],RM=Ee("x",AM),CM=({engineStatus:r,datasetName:t,isLive:i,isLoading:s,onRefresh:l})=>w.jsxs("header",{className:"glass-panel",style:{margin:"10px 14px 0 14px",padding:"10px 18px",display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:20},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[w.jsx("div",{style:{width:32,height:32,borderRadius:"8px",background:"linear-gradient(135deg, #0284c7 0%, #06b6d4 100%)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 15px rgba(6, 182, 212, 0.4)"},children:w.jsx(bM,{size:18,color:"#ffffff"})}),w.jsxs("div",{children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[w.jsx("h1",{style:{fontSize:"16px",fontWeight:700,letterSpacing:"-0.02em",margin:0},children:"OceanXplorer"}),w.jsx("span",{style:{fontSize:"10px",background:"rgba(2, 132, 199, 0.25)",color:"#38bdf8",padding:"1px 6px",borderRadius:"4px",fontWeight:600},children:"v0.1.0-MVP"}),w.jsxs("span",{className:"mono",style:{fontSize:"10px",color:"var(--text-dim)"},children:["[",t,"]"]})]}),w.jsx("p",{style:{fontSize:"11px",color:"var(--text-muted)",margin:0},children:"INCOIS Ocean Digital Twin — Indian Ocean Command & Telemetry"})]})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[w.jsxs("span",{className:i?"badge-live":"badge-demo",children:[w.jsx(fM,{size:12}),i?"INCOIS LIVE TELEMETRY":"DEMONSTRATION DATA"]}),w.jsxs("div",{className:"glass-panel",style:{padding:"4px 10px",fontSize:"11px",display:"flex",alignItems:"center",gap:"6px"},children:[w.jsx(Wh,{size:13,color:r==="HEALTHY"?"#10b981":"#f59e0b"}),w.jsx("span",{className:"mono",style:{color:"var(--text-muted)"},children:"DATA ENGINE:"}),w.jsx("span",{className:"mono",style:{fontWeight:600,color:r==="HEALTHY"?"#34d399":"#fbbf24"},children:r})]}),w.jsxs("button",{onClick:l,disabled:s,title:"Reload active slice and probe data",style:{background:"rgba(255, 255, 255, 0.05)",border:"1px solid var(--border-subtle)",color:"var(--text-main)",borderRadius:"6px",padding:"6px 10px",cursor:s?"not-allowed":"pointer",display:"flex",alignItems:"center",gap:"6px",fontSize:"11px",fontWeight:500},children:[w.jsx(hv,{size:12,className:s?"animate-spin":""}),w.jsx("span",{children:s?"Syncing...":"Sync"})]})]})]}),wM=({selectedVariable:r,onSelect:t})=>{const i=s=>{switch(s){case"temperature":return w.jsx(jS,{size:14,color:"#f97316"});case"salinity":return w.jsx(BS,{size:14,color:"#06b6d4"});case"current_u":case"current_v":return w.jsx(TM,{size:14,color:"#38bdf8"});case"chlorophyll":return w.jsx(ZS,{size:14,color:"#10b981"});case"oxygen":return w.jsx(Wh,{size:14,color:"#a855f7"});default:return w.jsx(n_,{size:14})}};return w.jsxs("section",{"aria-label":"Scientific Variable Selector",style:{display:"flex",flexDirection:"column",gap:"8px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"6px"},children:[w.jsx(n_,{size:14,color:"#38bdf8"}),w.jsx("h2",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",margin:0},children:"Ocean Variables"})]}),w.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"6px"},children:Object.values(Us).map(s=>{const l=r===s.id;return w.jsxs("button",{onClick:()=>s.isAvailable&&t(s.id),disabled:!s.isAvailable,"aria-pressed":l,style:{display:"flex",flexDirection:"column",textAlign:"left",padding:"8px 10px",borderRadius:"6px",cursor:s.isAvailable?"pointer":"not-allowed",background:l?"rgba(2, 132, 199, 0.28)":"rgba(255, 255, 255, 0.02)",border:l?"1px solid var(--color-cyan)":"1px solid var(--border-subtle)",opacity:s.isAvailable?1:.45,color:"var(--text-main)",transition:"all 0.15s ease"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",width:"100%"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[i(s.id),w.jsx("span",{style:{fontSize:"12px",fontWeight:l?700:500},children:s.name})]}),w.jsxs("span",{className:"mono",style:{fontSize:"11px",color:l?"#38bdf8":"var(--text-dim)",fontWeight:700},children:["[",s.units,"]"]})]}),w.jsx("p",{style:{fontSize:"10px",color:"var(--text-muted)",margin:"4px 0 0 0",lineHeight:1.3},children:s.description}),!s.isAvailable&&w.jsx("div",{style:{fontSize:"9px",color:"var(--color-amber)",fontStyle:"italic",marginTop:"3px"},children:"* Sensor integration pending"})]},s.id)})})]})},DM=({depths:r,selectedIndex:t,onSelectIndex:i})=>{const s=r[t]||r[0],l=c=>{switch(c){case"EPIPELAGIC":return"#38bdf8";case"MESOPELAGIC":return"#818cf8";case"BATHYPELAGIC":return"#c084fc";case"ABYSSOPELAGIC":return"#94a3b8"}};return w.jsxs("section",{"aria-label":"Vertical Depth Controls",style:{display:"flex",flexDirection:"column",gap:"8px"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"6px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[w.jsx(SS,{size:14,color:"#06b6d4"}),w.jsx("h2",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",margin:0},children:"Vertical Depth Level"})]}),w.jsx("span",{className:"mono",style:{fontSize:"11px",color:"#06b6d4",fontWeight:700},children:s?`${s.depthMeters} m`:"0 m"})]}),w.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[w.jsx("span",{style:{fontSize:"10px",color:"var(--text-dim)"},children:"0m"}),w.jsx("input",{type:"range",min:0,max:Math.max(0,r.length-1),step:1,value:t,onChange:c=>i(Number(c.target.value)),"aria-label":"Depth level slider",style:{flex:1,accentColor:"var(--color-cyan)",cursor:"pointer"}}),w.jsx("span",{style:{fontSize:"10px",color:"var(--text-dim)"},children:"2000m"})]}),w.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"4px"},children:r.map((c,d)=>{const h=t===d;return w.jsxs("button",{onClick:()=>i(d),"aria-pressed":h,style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"5px 8px",borderRadius:"4px",border:h?"1px solid #06b6d4":"1px solid var(--border-subtle)",background:h?"rgba(6, 182, 212, 0.2)":"rgba(255, 255, 255, 0.02)",color:"var(--text-main)",cursor:"pointer",fontSize:"11px",transition:"all 0.12s ease"},children:[w.jsx("span",{className:"mono",style:{fontWeight:h?700:500},children:c.depthMeters===0?"Surface":`${c.depthMeters}m`}),w.jsx("span",{style:{fontSize:"8px",padding:"1px 4px",borderRadius:"3px",background:`${l(c.zone)}22`,color:l(c.zone),fontWeight:700},children:c.zone.slice(0,4)})]},c.id)})})]})]})},UM=({times:r,selectedIndex:t,isPlaying:i,playbackFps:s,onSelectIndex:l,onTogglePlay:c,onSetFps:d})=>{const h=r[t]||r[0];ne.useEffect(()=>{if(!i||r.length<=1)return;const g=setInterval(()=>{l((t+1)%r.length)},1e3/s);return()=>clearInterval(g)},[i,t,r.length,s,l]);const p=()=>{l((t-1+r.length)%r.length)},m=()=>{l((t+1)%r.length)};return w.jsxs("section",{"aria-label":"Simulation Time Controls",style:{display:"flex",flexDirection:"column",gap:"8px"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"6px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[w.jsx(NS,{size:14,color:"#38bdf8"}),w.jsx("h2",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",margin:0},children:"Temporal Horizon"})]}),w.jsx("span",{className:"mono",style:{fontSize:"10px",color:"#38bdf8",fontWeight:600},children:(h==null?void 0:h.label)||"STATIC"})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"8px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[w.jsx("button",{onClick:p,title:"Previous Timestep","aria-label":"Previous Timestep",style:{padding:"6px",borderRadius:"4px",border:"1px solid var(--border-subtle)",background:"rgba(255,255,255,0.04)",color:"var(--text-main)",cursor:"pointer"},children:w.jsx(mM,{size:13})}),w.jsxs("button",{onClick:c,title:i?"Pause Animation":"Play Time Animation","aria-label":i?"Pause Time Animation":"Play Time Animation",style:{padding:"6px 12px",borderRadius:"4px",border:i?"1px solid #f59e0b":"1px solid #0284c7",background:i?"rgba(245, 158, 11, 0.2)":"rgba(2, 132, 199, 0.25)",color:"#ffffff",cursor:"pointer",display:"flex",alignItems:"center",gap:"6px",fontSize:"11px",fontWeight:600},children:[i?w.jsx(nM,{size:13,color:"#fbbf24"}):w.jsx(aM,{size:13,color:"#38bdf8"}),w.jsx("span",{children:i?"PAUSE":"PLAY"})]}),w.jsx("button",{onClick:m,title:"Next Timestep","aria-label":"Next Timestep",style:{padding:"6px",borderRadius:"4px",border:"1px solid var(--border-subtle)",background:"rgba(255,255,255,0.04)",color:"var(--text-main)",cursor:"pointer"},children:w.jsx(_M,{size:13})})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"4px",fontSize:"10px"},children:[w.jsx("span",{style:{color:"var(--text-dim)"},children:"SPEED:"}),[.5,1,2].map(g=>w.jsxs("button",{onClick:()=>d(g),style:{padding:"2px 5px",borderRadius:"3px",border:s===g?"1px solid #06b6d4":"1px solid var(--border-subtle)",background:s===g?"rgba(6, 182, 212, 0.2)":"transparent",color:s===g?"#38bdf8":"var(--text-muted)",cursor:"pointer",fontSize:"10px",fontWeight:600},children:[g,"x"]},g))]})]}),w.jsx("input",{type:"range",min:0,max:Math.max(0,r.length-1),step:1,value:t,onChange:g=>l(Number(g.target.value)),"aria-label":"Time horizon timeline slider",style:{width:"100%",accentColor:"var(--color-primary)",cursor:"pointer"}})]})},LM=({layers:r,onToggleLayer:t,onChangeOpacity:i})=>w.jsxs("section",{"aria-label":"Visual Layer Manager",style:{display:"flex",flexDirection:"column",gap:"8px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"6px"},children:[w.jsx(qS,{size:14,color:"#38bdf8"}),w.jsx("h2",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",margin:0},children:"Visual Layers"})]}),w.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"6px"},children:Object.values(r).map(s=>w.jsxs("div",{style:{padding:"6px 10px",borderRadius:"6px",background:"rgba(255, 255, 255, 0.02)",border:"1px solid var(--border-subtle)",display:"flex",flexDirection:"column",gap:"6px"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[w.jsx("span",{style:{fontSize:"11px",fontWeight:600,color:s.visible?"var(--text-main)":"var(--text-dim)"},children:s.label}),w.jsx("button",{onClick:()=>t(s.id),title:s.visible?`Hide ${s.label}`:`Show ${s.label}`,"aria-label":`Toggle visibility for ${s.label}`,style:{background:"transparent",border:"none",color:s.visible?"#38bdf8":"var(--text-dim)",cursor:"pointer",padding:"2px",display:"flex",alignItems:"center"},children:s.visible?w.jsx(GS,{size:14}):w.jsx(HS,{size:14})})]}),s.visible&&w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[w.jsx("span",{style:{fontSize:"9px",color:"var(--text-dim)"},children:"OPACITY"}),w.jsx("input",{type:"range",min:.1,max:1,step:.05,value:s.opacity,onChange:l=>i(s.id,Number(l.target.value)),"aria-label":`${s.label} opacity`,style:{flex:1,accentColor:"#38bdf8",cursor:"pointer"}}),w.jsxs("span",{className:"mono",style:{fontSize:"9px",color:"var(--text-muted)"},children:[Math.round(s.opacity*100),"%"]})]})]},s.id))})]}),i_=({title:r,variableKey:t,unit:i,color:s,levels:l,minVal:c,maxVal:d})=>{const[h,p]=ne.useState(null),m=l.filter(I=>I[t]!==void 0&&I[t]!==null&&!isNaN(I[t]));if(m.length===0)return w.jsxs("div",{style:{padding:"10px",textAlign:"center",background:"rgba(0,0,0,0.2)",borderRadius:"6px",border:"1px dashed var(--border-subtle)",color:"var(--text-dim)",fontSize:"10px"},children:["No ",r.toLowerCase()," measurement data in float record."]});const g=m.map(I=>I[t]),_=c!==void 0?c:Math.floor(Math.min(...g)*.95),y=d!==void 0?d:Math.ceil(Math.max(...g)*1.05),M=Math.max(...m.map(I=>I.depthMeters),100),b=260,A=160,S={top:15,right:15,bottom:25,left:35},v=b-S.left-S.right,O=A-S.top-S.bottom,N=I=>{const P=y-_||1;return S.left+Math.max(0,Math.min(1,(I-_)/P))*v},R=I=>S.top+I/M*O,j=m.map(I=>`${N(I[t])},${R(I.depthMeters)}`).join(" ");return w.jsxs("div",{className:"glass-panel",style:{padding:"10px",display:"flex",flexDirection:"column",gap:"6px",background:"rgba(15, 23, 42, 0.6)"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"10px"},children:[w.jsx("span",{style:{fontWeight:700,color:"var(--text-main)"},children:r}),w.jsx("span",{className:"mono",style:{color:s,fontWeight:700},children:h?`${h[t]} ${i} @ ${h.depthMeters}m`:`${m[0][t]} ${i} (Surface)`})]}),w.jsxs("svg",{width:"100%",height:A,viewBox:`0 0 ${b} ${A}`,style:{overflow:"visible"},onMouseLeave:()=>p(null),children:[[0,M*.25,M*.5,M*.75,M].map(I=>w.jsxs("g",{children:[w.jsx("line",{x1:S.left,y1:R(I),x2:S.left+v,y2:R(I),stroke:"rgba(255,255,255,0.06)",strokeDasharray:"2 2"}),w.jsxs("text",{x:S.left-4,y:R(I)+3,fill:"var(--text-dim)",fontSize:"8",fontFamily:"monospace",textAnchor:"end",children:[Math.round(I),"m"]})]},I)),w.jsx("polyline",{fill:"none",stroke:s,strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",points:j}),m.map(I=>{const P=N(I[t]),q=R(I.depthMeters),U=(h==null?void 0:h.depthMeters)===I.depthMeters;return w.jsx("g",{children:w.jsx("circle",{cx:P,cy:q,r:U?"5":"3",fill:U?"#ffffff":s,stroke:"rgba(0,0,0,0.5)",strokeWidth:"1",style:{cursor:"pointer",transition:"r 0.15s ease"},onMouseEnter:()=>p(I)})},I.depthMeters)}),h&&w.jsxs("g",{children:[w.jsx("line",{x1:S.left,y1:R(h.depthMeters),x2:S.left+v,y2:R(h.depthMeters),stroke:"rgba(255,255,255,0.3)",strokeDasharray:"3 3"}),w.jsx("line",{x1:N(h[t]),y1:S.top,x2:N(h[t]),y2:S.top+O,stroke:"rgba(255,255,255,0.3)",strokeDasharray:"3 3"})]}),w.jsxs("text",{x:S.left,y:A-4,fill:"var(--text-dim)",fontSize:"8",fontFamily:"monospace",children:[_," ",i]}),w.jsxs("text",{x:S.left+v,y:A-4,fill:"var(--text-dim)",fontSize:"8",fontFamily:"monospace",textAnchor:"end",children:[y," ",i]})]})]})},NM=({selectedLocation:r,datasetId:t,datasetName:i,observations:s,selectedFloatId:l,activeProfile:c,onSelectFloat:d,onProbeCoordinate:h,onTriggerComparison:p})=>{const m=r?Us[r.variable]:null;return w.jsxs("aside",{"aria-label":"Scientific Telemetry & Point Inspector",className:"glass-panel",style:{padding:"14px",display:"flex",flexDirection:"column",gap:"14px",overflowY:"auto",height:"100%"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"6px"},children:[w.jsx(zS,{size:14,color:"#38bdf8"}),w.jsx("h2",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",margin:0},children:"Telemetry & Point Inspector"})]}),r?w.jsxs("div",{style:{padding:"12px",background:"rgba(2, 132, 199, 0.1)",border:"1px solid rgba(56, 189, 248, 0.25)",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"8px"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[w.jsx($d,{size:13,color:"#06b6d4"}),w.jsx("span",{style:{fontSize:"11px",fontWeight:700},children:"COORDINATE PROBE"})]}),w.jsx("span",{className:"badge-demo",style:{fontSize:"9px",padding:"1px 5px"},children:"SIMULATED"})]}),w.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6px",fontSize:"11px"},children:[w.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:"6px",borderRadius:"4px"},children:[w.jsx("div",{style:{color:"var(--text-dim)",fontSize:"9px"},children:"LATITUDE"}),w.jsx("div",{className:"mono",style:{fontWeight:700,color:"#38bdf8"},children:r.lat>=0?`${r.lat.toFixed(2)}° N`:`${Math.abs(r.lat).toFixed(2)}° S`})]}),w.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:"6px",borderRadius:"4px"},children:[w.jsx("div",{style:{color:"var(--text-dim)",fontSize:"9px"},children:"LONGITUDE"}),w.jsx("div",{className:"mono",style:{fontWeight:700,color:"#38bdf8"},children:`${r.lon.toFixed(2)}° E`})]}),w.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:"6px",borderRadius:"4px"},children:[w.jsx("div",{style:{color:"var(--text-dim)",fontSize:"9px"},children:"DEPTH STRATUM"}),w.jsxs("div",{className:"mono",style:{fontWeight:700},children:[r.depthMeters," m"]})]}),w.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:"6px",borderRadius:"4px"},children:[w.jsx("div",{style:{color:"var(--text-dim)",fontSize:"9px"},children:"QUALITY FLAG"}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"4px"},children:[r.quality==="GOOD"?w.jsx(US,{size:11,color:"#10b981"}):w.jsx(SM,{size:11,color:"#f59e0b"}),w.jsx("span",{className:"mono",style:{fontWeight:700,color:r.quality==="GOOD"?"#34d399":"#fbbf24"},children:r.quality})]})]})]}),w.jsxs("div",{style:{marginTop:"4px",padding:"8px 10px",background:"rgba(0,0,0,0.3)",borderRadius:"6px",border:"1px solid rgba(255,255,255,0.05)",display:"flex",justifyContent:"space-between",alignItems:"baseline"},children:[w.jsxs("div",{children:[w.jsx("div",{style:{fontSize:"10px",color:"var(--text-muted)"},children:(m==null?void 0:m.name)||r.variable}),w.jsx("div",{style:{fontSize:"9px",color:"var(--text-dim)"},children:r.timestamp})]}),w.jsx("div",{style:{textAlign:"right"},children:r.value!==null?w.jsxs("span",{className:"mono",style:{fontSize:"18px",fontWeight:700,color:"#38bdf8"},children:[r.value," ",w.jsx("span",{style:{fontSize:"12px",color:"var(--text-dim)"},children:r.units})]}):w.jsx("span",{className:"mono",style:{fontSize:"13px",color:"#f43f5e",fontWeight:600},children:"LAND / MASKED"})})]})]}):w.jsxs("div",{style:{padding:"16px",textAlign:"center",borderRadius:"8px",background:"rgba(255,255,255,0.02)",border:"1px dashed var(--border-subtle)",color:"var(--text-muted)",fontSize:"11px"},children:[w.jsx($d,{size:20,color:"var(--text-dim)",style:{margin:"0 auto 6px auto",display:"block"}}),"Click anywhere in the ocean viewport to inspect localized physical coordinates and values."]}),w.jsxs("div",{style:{padding:"10px 12px",borderRadius:"6px",background:"rgba(255, 255, 255, 0.02)",border:"1px solid var(--border-subtle)",display:"flex",flexDirection:"column",gap:"6px",fontSize:"11px"},children:[w.jsx("div",{style:{color:"var(--text-dim)",fontSize:"9px",textTransform:"uppercase",letterSpacing:"0.05em"},children:"DATASET PROVENANCE"}),w.jsx("div",{style:{fontWeight:600,color:"var(--text-main)"},children:i}),w.jsxs("div",{className:"mono",style:{fontSize:"10px",color:"var(--text-dim)"},children:["ID: ",t]}),w.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginTop:"2px",borderTop:"1px solid var(--border-subtle)",paddingTop:"4px"},children:[w.jsx("span",{style:{color:"var(--text-dim)",fontSize:"10px"},children:"GRID RESOLUTION:"}),w.jsx("span",{className:"mono",style:{fontSize:"10px"},children:"1.0° × 1.0° (Geographic)"})]}),w.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[w.jsx("span",{style:{color:"var(--text-dim)",fontSize:"10px"},children:"SPATIAL DOMAIN:"}),w.jsx("span",{className:"mono",style:{fontSize:"10px"},children:"15°S-25°N, 45°E-100°E"})]})]}),w.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"6px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"4px"},children:[w.jsx(rM,{size:13,color:"#06b6d4"}),w.jsx("h3",{style:{fontSize:"11px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"In-Situ Argo Floats & Buoys"})]}),w.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"4px",maxHeight:"180px",overflowY:"auto"},children:s.map(g=>{const _=l===g.id;return w.jsxs("button",{onClick:()=>{d(g.id),h(g.lat,g.lon)},style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 8px",borderRadius:"4px",border:_?"1px solid #06b6d4":"1px solid var(--border-subtle)",background:_?"rgba(6, 182, 212, 0.18)":"rgba(255,255,255,0.02)",color:"var(--text-main)",cursor:"pointer",fontSize:"11px",textAlign:"left"},children:[w.jsxs("div",{children:[w.jsx("div",{style:{fontWeight:600,fontSize:"11px"},children:g.id}),w.jsxs("div",{className:"mono",style:{fontSize:"9px",color:"var(--text-dim)"},children:[g.lat,"°N, ",g.lon,"°E | ",g.platform]})]}),w.jsx("div",{className:"mono",style:{fontSize:"11px",fontWeight:700,color:"#38bdf8"},children:g.measurements.temperature?`${g.measurements.temperature}°C`:""})]},g.id)})})]}),c&&w.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"10px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"4px"},children:[w.jsx(Wh,{size:13,color:"#38bdf8"}),w.jsx("h3",{style:{fontSize:"11px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Vertical Profile Stratification"})]}),w.jsx(i_,{title:"Depth vs Temperature",variableKey:"temperature",unit:"°C",color:"#f97316",levels:c.levels}),w.jsx(i_,{title:"Depth vs Salinity",variableKey:"salinity",unit:"PSU",color:"#06b6d4",levels:c.levels}),p&&w.jsxs("button",{onClick:p,style:{display:"flex",alignItems:"center",justifyContent:"center",gap:"6px",padding:"8px 12px",borderRadius:"6px",background:"rgba(56, 189, 248, 0.15)",border:"1px solid rgba(56, 189, 248, 0.4)",color:"#38bdf8",cursor:"pointer",fontSize:"11px",fontWeight:700,marginTop:"4px",transition:"all 0.15s ease"},children:[w.jsx(dv,{size:14}),"COMPARE MODEL VS OBSERVATION"]})]})]})},OM=({comparison:r,onClose:t})=>{const[i,s]=ne.useState(null),l=Us[r.variable],c=l?l.units:"",d=r.levels.filter(R=>R.modelValue!==null&&R.observationValue!==null),h=Math.max(...r.levels.map(R=>R.depthMeters),100),p=d.flatMap(R=>[R.modelValue,R.observationValue]),m=p.length>0?Math.floor(Math.min(...p)*.95):0,g=p.length>0?Math.ceil(Math.max(...p)*1.05):35,_=320,y=220,M={top:20,right:20,bottom:30,left:40},b=_-M.left-M.right,A=y-M.top-M.bottom,S=R=>{const j=g-m||1;return M.left+Math.max(0,Math.min(1,(R-m)/j))*b},v=R=>M.top+R/h*A,O=d.map(R=>`${S(R.modelValue)},${v(R.depthMeters)}`).join(" "),N=d.map(R=>`${S(R.observationValue)},${v(R.depthMeters)}`).join(" ");return w.jsxs("div",{"aria-label":"Model vs Observation Scientific Comparison Panel",className:"glass-panel",style:{position:"fixed",top:"70px",right:"370px",width:"380px",maxHeight:"calc(100vh - 90px)",zIndex:50,padding:"16px",display:"flex",flexDirection:"column",gap:"12px",overflowY:"auto",boxShadow:"0 12px 36px rgba(0,0,0,0.6)",border:"1px solid rgba(56, 189, 248, 0.3)"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"8px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[w.jsx(dv,{size:16,color:"#38bdf8"}),w.jsx("h2",{style:{fontSize:"13px",fontWeight:700,margin:0,textTransform:"uppercase",letterSpacing:"0.05em"},children:"Model vs Observation Comparison"})]}),w.jsx("button",{onClick:t,style:{background:"transparent",border:"none",color:"var(--text-muted)",cursor:"pointer"},children:w.jsx(RM,{size:16})})]}),w.jsxs("div",{style:{fontSize:"11px",display:"flex",flexDirection:"column",gap:"4px",background:"rgba(0,0,0,0.2)",padding:"8px",borderRadius:"6px"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[w.jsx("span",{style:{color:"var(--text-dim)"},children:"FLOAT / PLATFORM:"}),w.jsx("span",{className:"mono",style:{fontWeight:700,color:"#f97316"},children:r.platformId})]}),w.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[w.jsx("span",{style:{color:"var(--text-dim)"},children:"COORDINATES:"}),w.jsxs("span",{className:"mono",style:{color:"#38bdf8"},children:[r.lat.toFixed(2),"°N, ",r.lon.toFixed(2),"°E"]})]}),w.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[w.jsx("span",{style:{color:"var(--text-dim)"},children:"VARIABLE:"}),w.jsx("span",{style:{fontWeight:600,color:"var(--text-main)"},children:(l==null?void 0:l.name)||r.variable})]})]}),w.jsxs("div",{style:{display:"flex",justifyContent:"space-around",fontSize:"10px",background:"rgba(255,255,255,0.03)",padding:"6px",borderRadius:"4px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5px"},children:[w.jsx("div",{style:{width:"12px",height:"3px",background:"#38bdf8",borderRadius:"2px"}}),w.jsx("span",{style:{color:"#38bdf8",fontWeight:600},children:"MODEL SLICE"})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5px"},children:[w.jsx("div",{style:{width:"12px",height:"3px",background:"#f97316",borderRadius:"2px"}}),w.jsx("span",{style:{color:"#f97316",fontWeight:600},children:"ARGO IN-SITU"})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"5px"},children:[w.jsx("div",{style:{width:"8px",height:"8px",background:"#f43f5e",borderRadius:"2px"}}),w.jsx("span",{style:{color:"#f43f5e",fontWeight:600},children:"DELTA Δ"})]})]}),w.jsxs("div",{style:{position:"relative",width:"100%",background:"rgba(0,0,0,0.3)",borderRadius:"6px",padding:"6px"},children:[w.jsxs("svg",{width:"100%",height:y,viewBox:`0 0 ${_} ${y}`,onMouseLeave:()=>s(null),children:[[0,h*.25,h*.5,h*.75,h].map(R=>w.jsxs("g",{children:[w.jsx("line",{x1:M.left,y1:v(R),x2:M.left+b,y2:v(R),stroke:"rgba(255,255,255,0.06)",strokeDasharray:"2 2"}),w.jsxs("text",{x:M.left-4,y:v(R)+3,fill:"var(--text-dim)",fontSize:"8",fontFamily:"monospace",textAnchor:"end",children:[Math.round(R),"m"]})]},R)),w.jsx("polyline",{fill:"none",stroke:"#38bdf8",strokeWidth:"2.5",points:O}),w.jsx("polyline",{fill:"none",stroke:"#f97316",strokeWidth:"2.5",points:N}),d.map(R=>{const j=S(R.modelValue),I=S(R.observationValue),P=v(R.depthMeters),q=(i==null?void 0:i.depthMeters)===R.depthMeters;return w.jsxs("g",{children:[w.jsx("line",{x1:j,y1:P,x2:I,y2:P,stroke:"#f43f5e",strokeWidth:"2",strokeOpacity:"0.7"}),w.jsx("circle",{cx:j,cy:P,r:q?5:3,fill:"#38bdf8",onMouseEnter:()=>s(R),style:{cursor:"pointer"}}),w.jsx("circle",{cx:I,cy:P,r:q?5:3,fill:"#f97316",onMouseEnter:()=>s(R),style:{cursor:"pointer"}})]},R.depthMeters)}),i&&w.jsx("g",{children:w.jsx("line",{x1:M.left,y1:v(i.depthMeters),x2:M.left+b,y2:v(i.depthMeters),stroke:"rgba(255,255,255,0.4)",strokeDasharray:"3 3"})}),w.jsxs("text",{x:M.left,y:y-4,fill:"var(--text-dim)",fontSize:"8",fontFamily:"monospace",children:[m," ",c]}),w.jsxs("text",{x:M.left+b,y:y-4,fill:"var(--text-dim)",fontSize:"8",fontFamily:"monospace",textAnchor:"end",children:[g," ",c]})]}),i&&w.jsxs("div",{className:"mono",style:{marginTop:"6px",padding:"6px 10px",background:"rgba(15, 23, 42, 0.9)",borderRadius:"4px",border:"1px solid #38bdf8",fontSize:"10px",display:"flex",justifyContent:"space-between"},children:[w.jsxs("span",{children:["STRATUM: ",i.depthMeters,"m"]}),w.jsxs("span",{style:{color:"#38bdf8"},children:["MODEL: ",i.modelValue," ",c]}),w.jsxs("span",{style:{color:"#f97316"},children:["OBS: ",i.observationValue," ",c]}),w.jsxs("span",{style:{color:"#f43f5e",fontWeight:700},children:["Δ: ",i.difference!==null&&i.difference>0?`+${i.difference}`:i.difference," ",c]})]})]}),w.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"4px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",fontSize:"10px",color:"var(--text-dim)",textTransform:"uppercase",letterSpacing:"0.05em"},children:[w.jsx(TS,{size:12,color:"#38bdf8"}),w.jsx("span",{children:"STATISTICAL ERROR METRICS"})]}),r.statistics.pairedCount>=3?w.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"6px",textAlign:"center"},children:[w.jsxs("div",{style:{background:"rgba(0,0,0,0.3)",padding:"6px",borderRadius:"4px",border:"1px solid var(--border-subtle)"},children:[w.jsx("div",{style:{fontSize:"9px",color:"var(--text-dim)"},children:"MEAN BIAS"}),w.jsxs("div",{className:"mono",style:{fontSize:"13px",fontWeight:700,color:r.statistics.bias>=0?"#38bdf8":"#f43f5e"},children:[r.statistics.bias>0?`+${r.statistics.bias}`:r.statistics.bias," ",c]})]}),w.jsxs("div",{style:{background:"rgba(0,0,0,0.3)",padding:"6px",borderRadius:"4px",border:"1px solid var(--border-subtle)"},children:[w.jsx("div",{style:{fontSize:"9px",color:"var(--text-dim)"},children:"RMSE"}),w.jsxs("div",{className:"mono",style:{fontSize:"13px",fontWeight:700,color:"#f97316"},children:[r.statistics.rmse," ",c]})]}),w.jsxs("div",{style:{background:"rgba(0,0,0,0.3)",padding:"6px",borderRadius:"4px",border:"1px solid var(--border-subtle)"},children:[w.jsx("div",{style:{fontSize:"9px",color:"var(--text-dim)"},children:"MAE"}),w.jsxs("div",{className:"mono",style:{fontSize:"13px",fontWeight:700,color:"#10b981"},children:[r.statistics.mae," ",c]})]})]}):w.jsx("div",{style:{padding:"8px",textAlign:"center",background:"rgba(239, 68, 68, 0.1)",color:"#fca5a5",fontSize:"10px",borderRadius:"4px"},children:"INSUFFICIENT PAIRED DATA (Minimum 3 paired levels required)"})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",padding:"6px 8px",background:"rgba(2, 132, 199, 0.1)",border:"1px solid rgba(56, 189, 248, 0.2)",borderRadius:"4px",fontSize:"9px",color:"var(--text-dim)"},children:[w.jsx(hM,{size:12,color:"#06b6d4"}),w.jsx("span",{children:"SIMULATED DEMONSTRATION COMPARISON | Not operational scientific validation."})]})]})},zM=({variable:r,minObserved:t,maxObserved:i,probedValue:s,activePalette:l="Thermal",isReversed:c=!1,onPaletteChange:d})=>{const[h,p]=ne.useState(l),[m,g]=ne.useState(c),_=Us[r];if(!_)return null;const y=t!==void 0?t:_.minVal,M=i!==void 0?i:_.maxVal,b=(O,N)=>{let R;switch(O){case"Viridis":R=["#440154","#3b528b","#21918c","#5ec962","#fde725"];break;case"Coolwarm":R=["#3b4cc0","#8cbdff","#f2f2f2","#f7a789","#b40426"];break;case"Spectral":R=["#2b83ba","#abdda4","#ffffbf","#fdae61","#d7191c"];break;case"Thermal":default:R=["#03071e","#370617","#6a040f","#d00000","#f48c06","#faa307","#ffba08"];break}return N&&(R=[...R].reverse()),`linear-gradient(to right, ${R.join(", ")})`},A=O=>{p(O),d==null||d(O,m)},S=()=>{const O=!m;g(O),d==null||d(h,O)};let v=null;if(s!=null&&M>y){const O=(s-y)/(M-y),N=Math.min(100,Math.max(0,O*100));v=m?100-N:N}return w.jsxs("div",{"aria-label":"Scientific colormap legend",className:"glass-panel",style:{padding:"8px 12px",display:"flex",flexDirection:"column",gap:"6px",minWidth:"300px",maxWidth:"400px"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"10px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[w.jsx(tM,{size:12,color:"#38bdf8"}),w.jsx("span",{style:{fontWeight:700,color:"var(--text-main)"},children:_.name})]}),w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[w.jsxs("select",{value:h,onChange:O=>A(O.target.value),style:{background:"rgba(0,0,0,0.4)",border:"1px solid var(--border-subtle)",color:"#38bdf8",borderRadius:"3px",padding:"1px 4px",fontSize:"10px",cursor:"pointer"},children:[w.jsx("option",{value:"Thermal",children:"Thermal"}),w.jsx("option",{value:"Viridis",children:"Viridis"}),w.jsx("option",{value:"Coolwarm",children:"Coolwarm"}),w.jsx("option",{value:"Spectral",children:"Spectral"})]}),w.jsx("button",{onClick:S,title:"Reverse Colormap Scale",style:{background:m?"rgba(56, 189, 248, 0.2)":"rgba(255,255,255,0.05)",border:"1px solid var(--border-subtle)",color:m?"#38bdf8":"var(--text-dim)",borderRadius:"3px",padding:"2px 4px",cursor:"pointer",display:"flex",alignItems:"center"},children:w.jsx(hv,{size:10})}),w.jsx("span",{className:"mono",style:{color:"#38bdf8",fontWeight:600},children:_.units})]})]}),w.jsxs("div",{style:{position:"relative",width:"100%",height:"12px",borderRadius:"3px",overflow:"hidden"},children:[w.jsx("div",{style:{width:"100%",height:"100%",background:b(h,m)}}),v!==null&&w.jsx("div",{style:{position:"absolute",top:0,bottom:0,left:`${v}%`,width:"2px",background:"#ffffff",boxShadow:"0 0 4px #000000",zIndex:2}})]}),w.jsxs("div",{className:"mono",style:{display:"flex",justifyContent:"space-between",fontSize:"9px",color:"var(--text-dim)"},children:[w.jsx("span",{children:m?M.toFixed(1):y.toFixed(1)}),w.jsx("span",{children:((y+M)/2).toFixed(1)}),w.jsxs("span",{children:[m?y.toFixed(1):M.toFixed(1)," ",_.units]})]})]})},PM=({times:r,selectedIndex:t,onSelectIndex:i})=>w.jsxs("div",{"aria-label":"Simulation Time Horizon Overlay",className:"glass-panel",style:{padding:"6px 14px",display:"flex",alignItems:"center",gap:"12px"},children:[w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",fontSize:"11px",color:"var(--text-muted)"},children:[w.jsx(bS,{size:13,color:"#38bdf8"}),w.jsx("span",{style:{fontWeight:600},children:"TIME STEPS:"})]}),w.jsx("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:r.map((s,l)=>{const c=t===l,d=s.label.split(" ")[0].slice(5);return w.jsx("button",{onClick:()=>i(l),style:{padding:"4px 8px",borderRadius:"4px",border:c?"1px solid #0284c7":"1px solid var(--border-subtle)",background:c?"rgba(2, 132, 199, 0.3)":"rgba(255,255,255,0.02)",color:c?"#38bdf8":"var(--text-dim)",cursor:"pointer",fontSize:"10px",fontWeight:c?700:500},children:d},s.isoString)})})]});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qh="174",IM=0,a_=1,BM=2,pv=1,FM=2,fa=3,Ka=0,Zn=1,wi=2,qa=0,Lr=1,th=2,s_=3,r_=4,HM=5,Rs=100,VM=101,GM=102,kM=103,jM=104,XM=200,WM=201,qM=202,YM=203,eh=204,nh=205,ZM=206,KM=207,QM=208,JM=209,$M=210,t1=211,e1=212,n1=213,i1=214,ih=0,ah=1,sh=2,zr=3,rh=4,oh=5,lh=6,ch=7,Yh=0,a1=1,s1=2,Ya=0,r1=1,o1=2,l1=3,mv=4,c1=5,u1=6,f1=7,gv=300,Pr=301,Ir=302,uh=303,fh=304,iu=306,dh=1e3,ws=1001,hh=1002,Li=1003,d1=1004,dc=1005,Di=1006,yd=1007,Ds=1008,ma=1009,_v=1010,vv=1011,Zo=1012,Zh=1013,Ls=1014,da=1015,Ko=1016,Kh=1017,Qh=1018,Br=1020,xv=35902,yv=1021,Sv=1022,Ui=1023,Mv=1024,bv=1025,Nr=1026,Fr=1027,Ev=1028,Jh=1029,Tv=1030,$h=1031,tp=1033,Vc=33776,Gc=33777,kc=33778,jc=33779,ph=35840,mh=35841,gh=35842,_h=35843,vh=36196,xh=37492,yh=37496,Sh=37808,Mh=37809,bh=37810,Eh=37811,Th=37812,Ah=37813,Rh=37814,Ch=37815,wh=37816,Dh=37817,Uh=37818,Lh=37819,Nh=37820,Oh=37821,Xc=36492,zh=36494,Ph=36495,Av=36283,Ih=36284,Bh=36285,Fh=36286,h1=3200,p1=3201,Rv=0,m1=1,Xa="",mi="srgb",Hr="srgb-linear",Zc="linear",ke="srgb",hr=7680,o_=519,g1=512,_1=513,v1=514,Cv=515,x1=516,y1=517,S1=518,M1=519,Hh=35044,l_="300 es",ha=2e3,Kc=2001;class Gr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,t);t.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sd=Math.PI/180,Vh=180/Math.PI;function Za(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Un[r&255]+Un[r>>8&255]+Un[r>>16&255]+Un[r>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[i&63|128]+Un[i>>8&255]+"-"+Un[i>>16&255]+Un[i>>24&255]+Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]).toLowerCase()}function be(r,t,i){return Math.max(t,Math.min(i,r))}function b1(r,t){return(r%t+t)%t}function Md(r,t,i){return(1-i)*r+i*t}function Hi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function je(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class he{constructor(t=0,i=0){he.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=be(this.x,t.x,i.x),this.y=be(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=be(this.x,t,i),this.y=be(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(be(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,d=this.y-t.y;return this.x=c*s-d*l+t.x,this.y=c*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,i,s,l,c,d,h,p,m){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,d,h,p,m)}set(t,i,s,l,c,d,h,p,m){const g=this.elements;return g[0]=t,g[1]=l,g[2]=h,g[3]=i,g[4]=c,g[5]=p,g[6]=s,g[7]=d,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,d=s[0],h=s[3],p=s[6],m=s[1],g=s[4],_=s[7],y=s[2],M=s[5],b=s[8],A=l[0],S=l[3],v=l[6],O=l[1],N=l[4],R=l[7],j=l[2],I=l[5],P=l[8];return c[0]=d*A+h*O+p*j,c[3]=d*S+h*N+p*I,c[6]=d*v+h*R+p*P,c[1]=m*A+g*O+_*j,c[4]=m*S+g*N+_*I,c[7]=m*v+g*R+_*P,c[2]=y*A+M*O+b*j,c[5]=y*S+M*N+b*I,c[8]=y*v+M*R+b*P,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],g=t[8];return i*d*g-i*h*m-s*c*g+s*h*p+l*c*m-l*d*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],g=t[8],_=g*d-h*m,y=h*p-g*c,M=m*c-d*p,b=i*_+s*y+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=_*A,t[1]=(l*m-g*s)*A,t[2]=(h*s-l*d)*A,t[3]=y*A,t[4]=(g*i-l*p)*A,t[5]=(l*c-h*i)*A,t[6]=M*A,t[7]=(s*p-m*i)*A,t[8]=(d*i-s*c)*A,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,d,h){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*d+m*h)+d+t,-l*m,l*p,-l*(-m*d+p*h)+h+i,0,0,1),this}scale(t,i){return this.premultiply(bd.makeScale(t,i)),this}rotate(t){return this.premultiply(bd.makeRotation(-t)),this}translate(t,i){return this.premultiply(bd.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const bd=new fe;function wv(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Qc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function E1(){const r=Qc("canvas");return r.style.display="block",r}const c_={};function Es(r){r in c_||(c_[r]=!0,console.warn(r))}function T1(r,t,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function A1(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function R1(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const u_=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),f_=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C1(){const r={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===ke&&(l.r=pa(l.r),l.g=pa(l.g),l.b=pa(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===ke&&(l.r=Or(l.r),l.g=Or(l.g),l.b=Or(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Xa?Zc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[Hr]:{primaries:t,whitePoint:s,transfer:Zc,toXYZ:u_,fromXYZ:f_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:t,whitePoint:s,transfer:ke,toXYZ:u_,fromXYZ:f_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),r}const Oe=C1();function pa(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Or(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let pr;class w1{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{pr===void 0&&(pr=Qc("canvas")),pr.width=t.width,pr.height=t.height;const s=pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=pr}return i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Qc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=pa(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(pa(i[s]/255)*255):i[s]=pa(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let D1=0;class ep{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Za(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(Ed(l[d].image)):c.push(Ed(l[d]))}else c=Ed(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function Ed(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?w1.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let U1=0;class Hn extends Gr{constructor(t=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,s=ws,l=ws,c=Di,d=Ds,h=Ui,p=ma,m=Hn.DEFAULT_ANISOTROPY,g=Xa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Za(),this.name="",this.source=new ep(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dh:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case hh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dh:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case hh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=gv;Hn.DEFAULT_ANISOTROPY=1;class nn{constructor(t=0,i=0,s=0,l=1){nn.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],g=p[4],_=p[8],y=p[1],M=p[5],b=p[9],A=p[2],S=p[6],v=p[10];if(Math.abs(g-y)<.01&&Math.abs(_-A)<.01&&Math.abs(b-S)<.01){if(Math.abs(g+y)<.1&&Math.abs(_+A)<.1&&Math.abs(b+S)<.1&&Math.abs(m+M+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(m+1)/2,R=(M+1)/2,j=(v+1)/2,I=(g+y)/4,P=(_+A)/4,q=(b+S)/4;return N>R&&N>j?N<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(N),l=I/s,c=P/s):R>j?R<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(R),s=I/l,c=q/l):j<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(j),s=P/c,l=q/c),this.set(s,l,c,i),this}let O=Math.sqrt((S-b)*(S-b)+(_-A)*(_-A)+(y-g)*(y-g));return Math.abs(O)<.001&&(O=1),this.x=(S-b)/O,this.y=(_-A)/O,this.z=(y-g)/O,this.w=Math.acos((m+M+v-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=be(this.x,t.x,i.x),this.y=be(this.y,t.y,i.y),this.z=be(this.z,t.z,i.z),this.w=be(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=be(this.x,t,i),this.y=be(this.y,t,i),this.z=be(this.z,t,i),this.w=be(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class L1 extends Gr{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new nn(0,0,t,i),this.scissorTest=!1,this.viewport=new nn(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Hn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new ep(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ns extends L1{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class Dv extends Hn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Li,this.minFilter=Li,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class N1 extends Hn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Li,this.minFilter=Li,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qo{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,d,h){let p=s[l+0],m=s[l+1],g=s[l+2],_=s[l+3];const y=c[d+0],M=c[d+1],b=c[d+2],A=c[d+3];if(h===0){t[i+0]=p,t[i+1]=m,t[i+2]=g,t[i+3]=_;return}if(h===1){t[i+0]=y,t[i+1]=M,t[i+2]=b,t[i+3]=A;return}if(_!==A||p!==y||m!==M||g!==b){let S=1-h;const v=p*y+m*M+g*b+_*A,O=v>=0?1:-1,N=1-v*v;if(N>Number.EPSILON){const j=Math.sqrt(N),I=Math.atan2(j,v*O);S=Math.sin(S*I)/j,h=Math.sin(h*I)/j}const R=h*O;if(p=p*S+y*R,m=m*S+M*R,g=g*S+b*R,_=_*S+A*R,S===1-h){const j=1/Math.sqrt(p*p+m*m+g*g+_*_);p*=j,m*=j,g*=j,_*=j}}t[i]=p,t[i+1]=m,t[i+2]=g,t[i+3]=_}static multiplyQuaternionsFlat(t,i,s,l,c,d){const h=s[l],p=s[l+1],m=s[l+2],g=s[l+3],_=c[d],y=c[d+1],M=c[d+2],b=c[d+3];return t[i]=h*b+g*_+p*M-m*y,t[i+1]=p*b+g*y+m*_-h*M,t[i+2]=m*b+g*M+h*y-p*_,t[i+3]=g*b-h*_-p*y-m*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,d=t._order,h=Math.cos,p=Math.sin,m=h(s/2),g=h(l/2),_=h(c/2),y=p(s/2),M=p(l/2),b=p(c/2);switch(d){case"XYZ":this._x=y*g*_+m*M*b,this._y=m*M*_-y*g*b,this._z=m*g*b+y*M*_,this._w=m*g*_-y*M*b;break;case"YXZ":this._x=y*g*_+m*M*b,this._y=m*M*_-y*g*b,this._z=m*g*b-y*M*_,this._w=m*g*_+y*M*b;break;case"ZXY":this._x=y*g*_-m*M*b,this._y=m*M*_+y*g*b,this._z=m*g*b+y*M*_,this._w=m*g*_-y*M*b;break;case"ZYX":this._x=y*g*_-m*M*b,this._y=m*M*_+y*g*b,this._z=m*g*b-y*M*_,this._w=m*g*_+y*M*b;break;case"YZX":this._x=y*g*_+m*M*b,this._y=m*M*_+y*g*b,this._z=m*g*b-y*M*_,this._w=m*g*_-y*M*b;break;case"XZY":this._x=y*g*_-m*M*b,this._y=m*M*_-y*g*b,this._z=m*g*b+y*M*_,this._w=m*g*_+y*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],d=i[1],h=i[5],p=i[9],m=i[2],g=i[6],_=i[10],y=s+h+_;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(g-p)*M,this._y=(c-m)*M,this._z=(d-l)*M}else if(s>h&&s>_){const M=2*Math.sqrt(1+s-h-_);this._w=(g-p)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(c+m)/M}else if(h>_){const M=2*Math.sqrt(1+h-s-_);this._w=(c-m)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(p+g)/M}else{const M=2*Math.sqrt(1+_-s-h);this._w=(d-l)/M,this._x=(c+m)/M,this._y=(p+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,d=t._w,h=i._x,p=i._y,m=i._z,g=i._w;return this._x=s*g+d*h+l*m-c*p,this._y=l*g+d*p+c*h-s*m,this._z=c*g+d*m+s*p-l*h,this._w=d*g-s*h-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,d=this._w;let h=d*t._w+s*t._x+l*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=d,this._x=s,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const M=1-i;return this._w=M*d+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),_=Math.sin((1-i)*g)/m,y=Math.sin(i*g)/m;return this._w=d*_+this._w*y,this._x=s*_+this._x*y,this._y=l*_+this._y*y,this._z=c*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(t=0,i=0,s=0){J.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(d_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(d_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,d=t.y,h=t.z,p=t.w,m=2*(d*l-h*s),g=2*(h*i-c*l),_=2*(c*s-d*i);return this.x=i+p*m+d*_-h*g,this.y=s+p*g+h*m-c*_,this.z=l+p*_+c*g-d*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=be(this.x,t.x,i.x),this.y=be(this.y,t.y,i.y),this.z=be(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=be(this.x,t,i),this.y=be(this.y,t,i),this.z=be(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*d-s*p,this.z=s*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Td.copy(this).projectOnVector(t),this.sub(Td)}reflect(t){return this.sub(Td.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(be(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Td=new J,d_=new Qo;class Jo{constructor(t=new J(1/0,1/0,1/0),i=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Ai.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Ai.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Ai.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,Ai):Ai.fromBufferAttribute(c,d),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),hc.copy(s.boundingBox)),hc.applyMatrix4(t.matrixWorld),this.union(hc)}const l=t.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fo),pc.subVectors(this.max,Fo),mr.subVectors(t.a,Fo),gr.subVectors(t.b,Fo),_r.subVectors(t.c,Fo),Fa.subVectors(gr,mr),Ha.subVectors(_r,gr),vs.subVectors(mr,_r);let i=[0,-Fa.z,Fa.y,0,-Ha.z,Ha.y,0,-vs.z,vs.y,Fa.z,0,-Fa.x,Ha.z,0,-Ha.x,vs.z,0,-vs.x,-Fa.y,Fa.x,0,-Ha.y,Ha.x,0,-vs.y,vs.x,0];return!Ad(i,mr,gr,_r,pc)||(i=[1,0,0,0,1,0,0,0,1],!Ad(i,mr,gr,_r,pc))?!1:(mc.crossVectors(Fa,Ha),i=[mc.x,mc.y,mc.z],Ad(i,mr,gr,_r,pc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ra[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ra[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ra[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ra[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ra[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ra[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ra[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ra[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ra),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ra=[new J,new J,new J,new J,new J,new J,new J,new J],Ai=new J,hc=new Jo,mr=new J,gr=new J,_r=new J,Fa=new J,Ha=new J,vs=new J,Fo=new J,pc=new J,mc=new J,xs=new J;function Ad(r,t,i,s,l){for(let c=0,d=r.length-3;c<=d;c+=3){xs.fromArray(r,c);const h=l.x*Math.abs(xs.x)+l.y*Math.abs(xs.y)+l.z*Math.abs(xs.z),p=t.dot(xs),m=i.dot(xs),g=s.dot(xs);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const O1=new Jo,Ho=new J,Rd=new J;class $o{constructor(t=new J,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):O1.setFromPoints(t).getCenter(s);let l=0;for(let c=0,d=t.length;c<d;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ho.subVectors(t,this.center);const i=Ho.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ho,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ho.copy(t.center).add(Rd)),this.expandByPoint(Ho.copy(t.center).sub(Rd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const oa=new J,Cd=new J,gc=new J,Va=new J,wd=new J,_c=new J,Dd=new J;class au{constructor(t=new J,i=new J(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oa)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=oa.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(oa.copy(this.origin).addScaledVector(this.direction,i),oa.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Cd.copy(t).add(i).multiplyScalar(.5),gc.copy(i).sub(t).normalize(),Va.copy(this.origin).sub(Cd);const c=t.distanceTo(i)*.5,d=-this.direction.dot(gc),h=Va.dot(this.direction),p=-Va.dot(gc),m=Va.lengthSq(),g=Math.abs(1-d*d);let _,y,M,b;if(g>0)if(_=d*p-h,y=d*h-p,b=c*g,_>=0)if(y>=-b)if(y<=b){const A=1/g;_*=A,y*=A,M=_*(_+d*y+2*h)+y*(d*_+y+2*p)+m}else y=c,_=Math.max(0,-(d*y+h)),M=-_*_+y*(y+2*p)+m;else y=-c,_=Math.max(0,-(d*y+h)),M=-_*_+y*(y+2*p)+m;else y<=-b?(_=Math.max(0,-(-d*c+h)),y=_>0?-c:Math.min(Math.max(-c,-p),c),M=-_*_+y*(y+2*p)+m):y<=b?(_=0,y=Math.min(Math.max(-c,-p),c),M=y*(y+2*p)+m):(_=Math.max(0,-(d*c+h)),y=_>0?c:Math.min(Math.max(-c,-p),c),M=-_*_+y*(y+2*p)+m);else y=d>0?-c:c,_=Math.max(0,-(d*y+h)),M=-_*_+y*(y+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Cd).addScaledVector(gc,y),M}intersectSphere(t,i){oa.subVectors(t.center,this.origin);const s=oa.dot(this.direction),l=oa.dot(oa)-s*s,c=t.radius*t.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,d,h,p;const m=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,y=this.origin;return m>=0?(s=(t.min.x-y.x)*m,l=(t.max.x-y.x)*m):(s=(t.max.x-y.x)*m,l=(t.min.x-y.x)*m),g>=0?(c=(t.min.y-y.y)*g,d=(t.max.y-y.y)*g):(c=(t.max.y-y.y)*g,d=(t.min.y-y.y)*g),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),_>=0?(h=(t.min.z-y.z)*_,p=(t.max.z-y.z)*_):(h=(t.max.z-y.z)*_,p=(t.min.z-y.z)*_),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,oa)!==null}intersectTriangle(t,i,s,l,c){wd.subVectors(i,t),_c.subVectors(s,t),Dd.crossVectors(wd,_c);let d=this.direction.dot(Dd),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Va.subVectors(this.origin,t);const p=h*this.direction.dot(_c.crossVectors(Va,_c));if(p<0)return null;const m=h*this.direction.dot(wd.cross(Va));if(m<0||p+m>d)return null;const g=-h*Va.dot(Dd);return g<0?null:this.at(g/d,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(t,i,s,l,c,d,h,p,m,g,_,y,M,b,A,S){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,d,h,p,m,g,_,y,M,b,A,S)}set(t,i,s,l,c,d,h,p,m,g,_,y,M,b,A,S){const v=this.elements;return v[0]=t,v[4]=i,v[8]=s,v[12]=l,v[1]=c,v[5]=d,v[9]=h,v[13]=p,v[2]=m,v[6]=g,v[10]=_,v[14]=y,v[3]=M,v[7]=b,v[11]=A,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/vr.setFromMatrixColumn(t,0).length(),c=1/vr.setFromMatrixColumn(t,1).length(),d=1/vr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),_=Math.sin(c);if(t.order==="XYZ"){const y=d*g,M=d*_,b=h*g,A=h*_;i[0]=p*g,i[4]=-p*_,i[8]=m,i[1]=M+b*m,i[5]=y-A*m,i[9]=-h*p,i[2]=A-y*m,i[6]=b+M*m,i[10]=d*p}else if(t.order==="YXZ"){const y=p*g,M=p*_,b=m*g,A=m*_;i[0]=y+A*h,i[4]=b*h-M,i[8]=d*m,i[1]=d*_,i[5]=d*g,i[9]=-h,i[2]=M*h-b,i[6]=A+y*h,i[10]=d*p}else if(t.order==="ZXY"){const y=p*g,M=p*_,b=m*g,A=m*_;i[0]=y-A*h,i[4]=-d*_,i[8]=b+M*h,i[1]=M+b*h,i[5]=d*g,i[9]=A-y*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(t.order==="ZYX"){const y=d*g,M=d*_,b=h*g,A=h*_;i[0]=p*g,i[4]=b*m-M,i[8]=y*m+A,i[1]=p*_,i[5]=A*m+y,i[9]=M*m-b,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(t.order==="YZX"){const y=d*p,M=d*m,b=h*p,A=h*m;i[0]=p*g,i[4]=A-y*_,i[8]=b*_+M,i[1]=_,i[5]=d*g,i[9]=-h*g,i[2]=-m*g,i[6]=M*_+b,i[10]=y-A*_}else if(t.order==="XZY"){const y=d*p,M=d*m,b=h*p,A=h*m;i[0]=p*g,i[4]=-_,i[8]=m*g,i[1]=y*_+A,i[5]=d*g,i[9]=M*_-b,i[2]=b*_-M,i[6]=h*g,i[10]=A*_+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(z1,t,P1)}lookAt(t,i,s){const l=this.elements;return ai.subVectors(t,i),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Ga.crossVectors(s,ai),Ga.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Ga.crossVectors(s,ai)),Ga.normalize(),vc.crossVectors(ai,Ga),l[0]=Ga.x,l[4]=vc.x,l[8]=ai.x,l[1]=Ga.y,l[5]=vc.y,l[9]=ai.y,l[2]=Ga.z,l[6]=vc.z,l[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,d=s[0],h=s[4],p=s[8],m=s[12],g=s[1],_=s[5],y=s[9],M=s[13],b=s[2],A=s[6],S=s[10],v=s[14],O=s[3],N=s[7],R=s[11],j=s[15],I=l[0],P=l[4],q=l[8],U=l[12],D=l[1],V=l[5],lt=l[9],ot=l[13],dt=l[2],vt=l[6],B=l[10],Q=l[14],K=l[3],Mt=l[7],Tt=l[11],z=l[15];return c[0]=d*I+h*D+p*dt+m*K,c[4]=d*P+h*V+p*vt+m*Mt,c[8]=d*q+h*lt+p*B+m*Tt,c[12]=d*U+h*ot+p*Q+m*z,c[1]=g*I+_*D+y*dt+M*K,c[5]=g*P+_*V+y*vt+M*Mt,c[9]=g*q+_*lt+y*B+M*Tt,c[13]=g*U+_*ot+y*Q+M*z,c[2]=b*I+A*D+S*dt+v*K,c[6]=b*P+A*V+S*vt+v*Mt,c[10]=b*q+A*lt+S*B+v*Tt,c[14]=b*U+A*ot+S*Q+v*z,c[3]=O*I+N*D+R*dt+j*K,c[7]=O*P+N*V+R*vt+j*Mt,c[11]=O*q+N*lt+R*B+j*Tt,c[15]=O*U+N*ot+R*Q+j*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],d=t[1],h=t[5],p=t[9],m=t[13],g=t[2],_=t[6],y=t[10],M=t[14],b=t[3],A=t[7],S=t[11],v=t[15];return b*(+c*p*_-l*m*_-c*h*y+s*m*y+l*h*M-s*p*M)+A*(+i*p*M-i*m*y+c*d*y-l*d*M+l*m*g-c*p*g)+S*(+i*m*_-i*h*M-c*d*_+s*d*M+c*h*g-s*m*g)+v*(-l*h*g-i*p*_+i*h*y+l*d*_-s*d*y+s*p*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],p=t[6],m=t[7],g=t[8],_=t[9],y=t[10],M=t[11],b=t[12],A=t[13],S=t[14],v=t[15],O=_*S*m-A*y*m+A*p*M-h*S*M-_*p*v+h*y*v,N=b*y*m-g*S*m-b*p*M+d*S*M+g*p*v-d*y*v,R=g*A*m-b*_*m+b*h*M-d*A*M-g*h*v+d*_*v,j=b*_*p-g*A*p-b*h*y+d*A*y+g*h*S-d*_*S,I=i*O+s*N+l*R+c*j;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/I;return t[0]=O*P,t[1]=(A*y*c-_*S*c-A*l*M+s*S*M+_*l*v-s*y*v)*P,t[2]=(h*S*c-A*p*c+A*l*m-s*S*m-h*l*v+s*p*v)*P,t[3]=(_*p*c-h*y*c-_*l*m+s*y*m+h*l*M-s*p*M)*P,t[4]=N*P,t[5]=(g*S*c-b*y*c+b*l*M-i*S*M-g*l*v+i*y*v)*P,t[6]=(b*p*c-d*S*c-b*l*m+i*S*m+d*l*v-i*p*v)*P,t[7]=(d*y*c-g*p*c+g*l*m-i*y*m-d*l*M+i*p*M)*P,t[8]=R*P,t[9]=(b*_*c-g*A*c-b*s*M+i*A*M+g*s*v-i*_*v)*P,t[10]=(d*A*c-b*h*c+b*s*m-i*A*m-d*s*v+i*h*v)*P,t[11]=(g*h*c-d*_*c-g*s*m+i*_*m+d*s*M-i*h*M)*P,t[12]=j*P,t[13]=(g*A*l-b*_*l+b*s*y-i*A*y-g*s*S+i*_*S)*P,t[14]=(b*h*l-d*A*l-b*s*p+i*A*p+d*s*S-i*h*S)*P,t[15]=(d*_*l-g*h*l+g*s*p-i*_*p-d*s*y+i*h*y)*P,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=t.x,h=t.y,p=t.z,m=c*d,g=c*h;return this.set(m*d+s,m*h-l*p,m*p+l*h,0,m*h+l*p,g*h+s,g*p-l*d,0,m*p-l*h,g*p+l*d,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,d){return this.set(1,s,c,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,d=i._y,h=i._z,p=i._w,m=c+c,g=d+d,_=h+h,y=c*m,M=c*g,b=c*_,A=d*g,S=d*_,v=h*_,O=p*m,N=p*g,R=p*_,j=s.x,I=s.y,P=s.z;return l[0]=(1-(A+v))*j,l[1]=(M+R)*j,l[2]=(b-N)*j,l[3]=0,l[4]=(M-R)*I,l[5]=(1-(y+v))*I,l[6]=(S+O)*I,l[7]=0,l[8]=(b+N)*P,l[9]=(S-O)*P,l[10]=(1-(y+A))*P,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=vr.set(l[0],l[1],l[2]).length();const d=vr.set(l[4],l[5],l[6]).length(),h=vr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],Ri.copy(this);const m=1/c,g=1/d,_=1/h;return Ri.elements[0]*=m,Ri.elements[1]*=m,Ri.elements[2]*=m,Ri.elements[4]*=g,Ri.elements[5]*=g,Ri.elements[6]*=g,Ri.elements[8]*=_,Ri.elements[9]*=_,Ri.elements[10]*=_,i.setFromRotationMatrix(Ri),s.x=c,s.y=d,s.z=h,this}makePerspective(t,i,s,l,c,d,h=ha){const p=this.elements,m=2*c/(i-t),g=2*c/(s-l),_=(i+t)/(i-t),y=(s+l)/(s-l);let M,b;if(h===ha)M=-(d+c)/(d-c),b=-2*d*c/(d-c);else if(h===Kc)M=-d/(d-c),b=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,d,h=ha){const p=this.elements,m=1/(i-t),g=1/(s-l),_=1/(d-c),y=(i+t)*m,M=(s+l)*g;let b,A;if(h===ha)b=(d+c)*_,A=-2*_;else if(h===Kc)b=c*_,A=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=A,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const vr=new J,Ri=new We,z1=new J(0,0,0),P1=new J(1,1,1),Ga=new J,vc=new J,ai=new J,h_=new We,p_=new Qo;class Vi{constructor(t=0,i=0,s=0,l=Vi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],g=l[9],_=l[2],y=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-be(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(be(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-be(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return h_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(h_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return p_.setFromEuler(this),this.setFromQuaternion(p_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vi.DEFAULT_ORDER="XYZ";class np{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let I1=0;const m_=new J,xr=new Qo,la=new We,xc=new J,Vo=new J,B1=new J,F1=new Qo,g_=new J(1,0,0),__=new J(0,1,0),v_=new J(0,0,1),x_={type:"added"},H1={type:"removed"},yr={type:"childadded",child:null},Ud={type:"childremoved",child:null};class dn extends Gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new J,i=new Vi,s=new Qo,l=new J(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new We},normalMatrix:{value:new fe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new np,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return xr.setFromAxisAngle(t,i),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,i){return xr.setFromAxisAngle(t,i),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(g_,t)}rotateY(t){return this.rotateOnAxis(__,t)}rotateZ(t){return this.rotateOnAxis(v_,t)}translateOnAxis(t,i){return m_.copy(t).applyQuaternion(this.quaternion),this.position.add(m_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(g_,t)}translateY(t){return this.translateOnAxis(__,t)}translateZ(t){return this.translateOnAxis(v_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(la.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?xc.copy(t):xc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?la.lookAt(Vo,xc,this.up):la.lookAt(xc,Vo,this.up),this.quaternion.setFromRotationMatrix(la),l&&(la.extractRotation(l.matrixWorld),xr.setFromRotationMatrix(la),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(x_),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(H1),Ud.child=t,this.dispatchEvent(Ud),Ud.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),la.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),la.multiply(t.parent.matrixWorld)),t.applyMatrix4(la),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(x_),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,B1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,F1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const _=p[m];c(t.shapes,_)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(t.materials,this.material[p]));l.material=h}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(t.animations,p))}}if(i){const h=d(t.geometries),p=d(t.materials),m=d(t.textures),g=d(t.images),_=d(t.shapes),y=d(t.skeletons),M=d(t.animations),b=d(t.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),_.length>0&&(s.shapes=_),y.length>0&&(s.skeletons=y),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=l,s;function d(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}dn.DEFAULT_UP=new J(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new J,ca=new J,Ld=new J,ua=new J,Sr=new J,Mr=new J,y_=new J,Nd=new J,Od=new J,zd=new J,Pd=new nn,Id=new nn,Bd=new nn;class _i{constructor(t=new J,i=new J,s=new J){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Ci.subVectors(t,i),l.cross(Ci);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Ci.subVectors(l,i),ca.subVectors(s,i),Ld.subVectors(t,i);const d=Ci.dot(Ci),h=Ci.dot(ca),p=Ci.dot(Ld),m=ca.dot(ca),g=ca.dot(Ld),_=d*m-h*h;if(_===0)return c.set(0,0,0),null;const y=1/_,M=(m*p-h*g)*y,b=(d*g-h*p)*y;return c.set(1-M-b,b,M)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,ua)===null?!1:ua.x>=0&&ua.y>=0&&ua.x+ua.y<=1}static getInterpolation(t,i,s,l,c,d,h,p){return this.getBarycoord(t,i,s,l,ua)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ua.x),p.addScaledVector(d,ua.y),p.addScaledVector(h,ua.z),p)}static getInterpolatedAttribute(t,i,s,l,c,d){return Pd.setScalar(0),Id.setScalar(0),Bd.setScalar(0),Pd.fromBufferAttribute(t,i),Id.fromBufferAttribute(t,s),Bd.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(Pd,c.x),d.addScaledVector(Id,c.y),d.addScaledVector(Bd,c.z),d}static isFrontFacing(t,i,s,l){return Ci.subVectors(s,i),ca.subVectors(t,i),Ci.cross(ca).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),ca.subVectors(this.a,this.b),Ci.cross(ca).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return _i.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return _i.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return _i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let d,h;Sr.subVectors(l,s),Mr.subVectors(c,s),Nd.subVectors(t,s);const p=Sr.dot(Nd),m=Mr.dot(Nd);if(p<=0&&m<=0)return i.copy(s);Od.subVectors(t,l);const g=Sr.dot(Od),_=Mr.dot(Od);if(g>=0&&_<=g)return i.copy(l);const y=p*_-g*m;if(y<=0&&p>=0&&g<=0)return d=p/(p-g),i.copy(s).addScaledVector(Sr,d);zd.subVectors(t,c);const M=Sr.dot(zd),b=Mr.dot(zd);if(b>=0&&M<=b)return i.copy(c);const A=M*m-p*b;if(A<=0&&m>=0&&b<=0)return h=m/(m-b),i.copy(s).addScaledVector(Mr,h);const S=g*b-M*_;if(S<=0&&_-g>=0&&M-b>=0)return y_.subVectors(c,l),h=(_-g)/(_-g+(M-b)),i.copy(l).addScaledVector(y_,h);const v=1/(S+A+y);return d=A*v,h=y*v,i.copy(s).addScaledVector(Sr,d).addScaledVector(Mr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Uv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ka={h:0,s:0,l:0},yc={h:0,s:0,l:0};function Fd(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class pe{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=Oe.workingColorSpace){return this.r=t,this.g=i,this.b=s,Oe.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=Oe.workingColorSpace){if(t=b1(t,1),i=be(i,0,1),s=be(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=Fd(d,c,t+1/3),this.g=Fd(d,c,t),this.b=Fd(d,c,t-1/3)}return Oe.toWorkingColorSpace(this,l),this}setStyle(t,i=mi){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=mi){const s=Uv[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pa(t.r),this.g=pa(t.g),this.b=pa(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mi){return Oe.fromWorkingColorSpace(Ln.copy(this),t),Math.round(be(Ln.r*255,0,255))*65536+Math.round(be(Ln.g*255,0,255))*256+Math.round(be(Ln.b*255,0,255))}getHexString(t=mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Oe.workingColorSpace){Oe.fromWorkingColorSpace(Ln.copy(this),i);const s=Ln.r,l=Ln.g,c=Ln.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let p,m;const g=(h+d)/2;if(h===d)p=0,m=0;else{const _=d-h;switch(m=g<=.5?_/(d+h):_/(2-d-h),d){case s:p=(l-c)/_+(l<c?6:0);break;case l:p=(c-s)/_+2;break;case c:p=(s-l)/_+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,i=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(Ln.copy(this),i),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=mi){Oe.fromWorkingColorSpace(Ln.copy(this),t);const i=Ln.r,s=Ln.g,l=Ln.b;return t!==mi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(ka),this.setHSL(ka.h+t,ka.s+i,ka.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(ka),t.getHSL(yc);const s=Md(ka.h,yc.h,i),l=Md(ka.s,yc.s,i),c=Md(ka.l,yc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new pe;pe.NAMES=Uv;let V1=0;class Ja extends Gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=Lr,this.side=Ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=nh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(s.blending=this.blending),this.side!==Ka&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==eh&&(s.blendSrc=this.blendSrc),this.blendDst!==nh&&(s.blendDst=this.blendDst),this.blendEquation!==Rs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==o_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(i){const c=l(t.textures),d=l(t.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jc extends Ja{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fn=new J,Sc=new he;let G1=0;class Fn{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G1++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=Hh,this.updateRanges=[],this.gpuType=da,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Sc.fromBufferAttribute(this,i),Sc.applyMatrix3(t),this.setXY(i,Sc.x,Sc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix3(t),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix4(t),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyNormalMatrix(t),this.setXYZ(i,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.transformDirection(t),this.setXYZ(i,fn.x,fn.y,fn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Hi(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=je(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Hi(i,this.array)),i}setX(t,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Hi(i,this.array)),i}setY(t,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Hi(i,this.array)),i}setZ(t,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Hi(i,this.array)),i}setW(t,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=je(i,this.array),s=je(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=je(i,this.array),s=je(s,this.array),l=je(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=je(i,this.array),s=je(s,this.array),l=je(l,this.array),c=je(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hh&&(t.usage=this.usage),t}}class Lv extends Fn{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Nv extends Fn{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Kn extends Fn{constructor(t,i,s){super(new Float32Array(t),i,s)}}let k1=0;const pi=new We,Hd=new dn,br=new J,si=new Jo,Go=new Jo,yn=new J;class Sn extends Gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wv(t)?Nv:Lv)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new fe().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,i,s){return pi.makeTranslation(t,i,s),this.applyMatrix4(pi),this}scale(t,i,s){return pi.makeScale(t,i,s),this.applyMatrix4(pi),this}lookAt(t){return Hd.lookAt(t),Hd.updateMatrix(),this.applyMatrix4(Hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Kn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];si.setFromBufferAttribute(c),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){const s=this.boundingSphere.center;if(si.setFromBufferAttribute(t),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];Go.setFromBufferAttribute(h),this.morphTargetsRelative?(yn.addVectors(si.min,Go.min),si.expandByPoint(yn),yn.addVectors(si.max,Go.max),si.expandByPoint(yn)):(si.expandByPoint(Go.min),si.expandByPoint(Go.max))}si.getCenter(s);let l=0;for(let c=0,d=t.count;c<d;c++)yn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(yn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)yn.fromBufferAttribute(h,m),p&&(br.fromBufferAttribute(t,m),yn.add(br)),l=Math.max(l,s.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let q=0;q<s.count;q++)h[q]=new J,p[q]=new J;const m=new J,g=new J,_=new J,y=new he,M=new he,b=new he,A=new J,S=new J;function v(q,U,D){m.fromBufferAttribute(s,q),g.fromBufferAttribute(s,U),_.fromBufferAttribute(s,D),y.fromBufferAttribute(c,q),M.fromBufferAttribute(c,U),b.fromBufferAttribute(c,D),g.sub(m),_.sub(m),M.sub(y),b.sub(y);const V=1/(M.x*b.y-b.x*M.y);isFinite(V)&&(A.copy(g).multiplyScalar(b.y).addScaledVector(_,-M.y).multiplyScalar(V),S.copy(_).multiplyScalar(M.x).addScaledVector(g,-b.x).multiplyScalar(V),h[q].add(A),h[U].add(A),h[D].add(A),p[q].add(S),p[U].add(S),p[D].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let q=0,U=O.length;q<U;++q){const D=O[q],V=D.start,lt=D.count;for(let ot=V,dt=V+lt;ot<dt;ot+=3)v(t.getX(ot+0),t.getX(ot+1),t.getX(ot+2))}const N=new J,R=new J,j=new J,I=new J;function P(q){j.fromBufferAttribute(l,q),I.copy(j);const U=h[q];N.copy(U),N.sub(j.multiplyScalar(j.dot(U))).normalize(),R.crossVectors(I,U);const V=R.dot(p[q])<0?-1:1;d.setXYZW(q,N.x,N.y,N.z,V)}for(let q=0,U=O.length;q<U;++q){const D=O[q],V=D.start,lt=D.count;for(let ot=V,dt=V+lt;ot<dt;ot+=3)P(t.getX(ot+0)),P(t.getX(ot+1)),P(t.getX(ot+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Fn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,M=s.count;y<M;y++)s.setXYZ(y,0,0,0);const l=new J,c=new J,d=new J,h=new J,p=new J,m=new J,g=new J,_=new J;if(t)for(let y=0,M=t.count;y<M;y+=3){const b=t.getX(y+0),A=t.getX(y+1),S=t.getX(y+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,S),g.subVectors(d,c),_.subVectors(l,c),g.cross(_),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,A),m.fromBufferAttribute(s,S),h.add(g),p.add(g),m.add(g),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let y=0,M=i.count;y<M;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),g.subVectors(d,c),_.subVectors(l,c),g.cross(_),s.setXYZ(y+0,g.x,g.y,g.z),s.setXYZ(y+1,g.x,g.y,g.z),s.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)yn.fromBufferAttribute(t,i),yn.normalize(),t.setXYZ(i,yn.x,yn.y,yn.z)}toNonIndexed(){function t(h,p){const m=h.array,g=h.itemSize,_=h.normalized,y=new m.constructor(p.length*g);let M=0,b=0;for(let A=0,S=p.length;A<S;A++){h.isInterleavedBufferAttribute?M=p[A]*h.data.stride+h.offset:M=p[A]*g;for(let v=0;v<g;v++)y[b++]=m[M++]}return new Fn(y,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Sn,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=t(p,s);i.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,_=m.length;g<_;g++){const y=m[g],M=t(y,s);p.push(M)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let _=0,y=m.length;_<y;_++){const M=m[_];g.push(M.toJSON(t.data))}g.length>0&&(l[p]=g,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=t.morphAttributes;for(const m in c){const g=[],_=c[m];for(let y=0,M=_.length;y<M;y++)g.push(_[y].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let m=0,g=d.length;m<g;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const S_=new We,ys=new au,Mc=new $o,M_=new J,bc=new J,Ec=new J,Tc=new J,Vd=new J,Ac=new J,b_=new J,Rc=new J;class Bn extends dn{constructor(t=new Sn,i=new Jc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(c&&h){Ac.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],_=c[p];g!==0&&(Vd.fromBufferAttribute(_,t),d?Ac.addScaledVector(Vd,g):Ac.addScaledVector(Vd.sub(i),g))}i.add(Ac)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Mc.copy(s.boundingSphere),Mc.applyMatrix4(c),ys.copy(t.ray).recast(t.near),!(Mc.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Mc,M_)===null||ys.origin.distanceToSquared(M_)>(t.far-t.near)**2))&&(S_.copy(c).invert(),ys.copy(t.ray).applyMatrix4(S_),!(s.boundingBox!==null&&ys.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,ys)))}_computeIntersections(t,i,s){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,_=c.attributes.normal,y=c.groups,M=c.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,A=y.length;b<A;b++){const S=y[b],v=d[S.materialIndex],O=Math.max(S.start,M.start),N=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let R=O,j=N;R<j;R+=3){const I=h.getX(R),P=h.getX(R+1),q=h.getX(R+2);l=Cc(this,v,t,s,m,g,_,I,P,q),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),A=Math.min(h.count,M.start+M.count);for(let S=b,v=A;S<v;S+=3){const O=h.getX(S),N=h.getX(S+1),R=h.getX(S+2);l=Cc(this,d,t,s,m,g,_,O,N,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,A=y.length;b<A;b++){const S=y[b],v=d[S.materialIndex],O=Math.max(S.start,M.start),N=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let R=O,j=N;R<j;R+=3){const I=R,P=R+1,q=R+2;l=Cc(this,v,t,s,m,g,_,I,P,q),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),A=Math.min(p.count,M.start+M.count);for(let S=b,v=A;S<v;S+=3){const O=S,N=S+1,R=S+2;l=Cc(this,d,t,s,m,g,_,O,N,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function j1(r,t,i,s,l,c,d,h){let p;if(t.side===Zn?p=s.intersectTriangle(d,c,l,!0,h):p=s.intersectTriangle(l,c,d,t.side===Ka,h),p===null)return null;Rc.copy(h),Rc.applyMatrix4(r.matrixWorld);const m=i.ray.origin.distanceTo(Rc);return m<i.near||m>i.far?null:{distance:m,point:Rc.clone(),object:r}}function Cc(r,t,i,s,l,c,d,h,p,m){r.getVertexPosition(h,bc),r.getVertexPosition(p,Ec),r.getVertexPosition(m,Tc);const g=j1(r,t,i,s,bc,Ec,Tc,b_);if(g){const _=new J;_i.getBarycoord(b_,bc,Ec,Tc,_),l&&(g.uv=_i.getInterpolatedAttribute(l,h,p,m,_,new he)),c&&(g.uv1=_i.getInterpolatedAttribute(c,h,p,m,_,new he)),d&&(g.normal=_i.getInterpolatedAttribute(d,h,p,m,_,new J),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const y={a:h,b:p,c:m,normal:new J,materialIndex:0};_i.getNormal(bc,Ec,Tc,y.normal),g.face=y,g.barycoord=_}return g}class tl extends Sn{constructor(t=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],m=[],g=[],_=[];let y=0,M=0;b("z","y","x",-1,-1,s,i,t,d,c,0),b("z","y","x",1,-1,s,i,-t,d,c,1),b("x","z","y",1,1,t,s,i,l,d,2),b("x","z","y",1,-1,t,s,-i,l,d,3),b("x","y","z",1,-1,t,i,s,l,c,4),b("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new Kn(m,3)),this.setAttribute("normal",new Kn(g,3)),this.setAttribute("uv",new Kn(_,2));function b(A,S,v,O,N,R,j,I,P,q,U){const D=R/P,V=j/q,lt=R/2,ot=j/2,dt=I/2,vt=P+1,B=q+1;let Q=0,K=0;const Mt=new J;for(let Tt=0;Tt<B;Tt++){const z=Tt*V-ot;for(let et=0;et<vt;et++){const St=et*D-lt;Mt[A]=St*O,Mt[S]=z*N,Mt[v]=dt,m.push(Mt.x,Mt.y,Mt.z),Mt[A]=0,Mt[S]=0,Mt[v]=I>0?1:-1,g.push(Mt.x,Mt.y,Mt.z),_.push(et/P),_.push(1-Tt/q),Q+=1}}for(let Tt=0;Tt<q;Tt++)for(let z=0;z<P;z++){const et=y+z+vt*Tt,St=y+z+vt*(Tt+1),Z=y+(z+1)+vt*(Tt+1),ft=y+(z+1)+vt*Tt;p.push(et,St,ft),p.push(St,Z,ft),K+=6}h.addGroup(M,K,U),M+=K,y+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vr(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function In(r){const t={};for(let i=0;i<r.length;i++){const s=Vr(r[i]);for(const l in s)t[l]=s[l]}return t}function X1(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function Ov(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}const W1={clone:Vr,merge:In};var q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qa extends Ja{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q1,this.fragmentShader=Y1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=X1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class zv extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ha}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ja=new J,E_=new he,T_=new he;class gi extends zv{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Vh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vh*2*Math.atan(Math.tan(Sd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){ja.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ja.x,ja.y).multiplyScalar(-t/ja.z),ja.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ja.x,ja.y).multiplyScalar(-t/ja.z)}getViewSize(t,i){return this.getViewBounds(t,E_,T_),i.subVectors(T_,E_)}setViewOffset(t,i,s,l,c,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Sd*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/p,i-=d.offsetY*s/m,l*=d.width/p,s*=d.height/m}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Er=-90,Tr=1;class Z1 extends dn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new gi(Er,Tr,t,i);l.layers=this.layers,this.add(l);const c=new gi(Er,Tr,t,i);c.layers=this.layers,this.add(c);const d=new gi(Er,Tr,t,i);d.layers=this.layers,this.add(d);const h=new gi(Er,Tr,t,i);h.layers=this.layers,this.add(h);const p=new gi(Er,Tr,t,i);p.layers=this.layers,this.add(p);const m=new gi(Er,Tr,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,h,p]=i;for(const m of i)this.remove(m);if(t===ha)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Kc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,m,g]=this.children,_=t.getRenderTarget(),y=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,d),t.setRenderTarget(s,2,l),t.render(i,h),t.setRenderTarget(s,3,l),t.render(i,p),t.setRenderTarget(s,4,l),t.render(i,m),s.texture.generateMipmaps=A,t.setRenderTarget(s,5,l),t.render(i,g),t.setRenderTarget(_,y,M),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Pv extends Hn{constructor(t,i,s,l,c,d,h,p,m,g){t=t!==void 0?t:[],i=i!==void 0?i:Pr,super(t,i,s,l,c,d,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class K1 extends Ns{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new Pv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Di}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new tl(5,5,5),c=new Qa({name:"CubemapFromEquirect",uniforms:Vr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Zn,blending:qa});c.uniforms.tEquirect.value=i;const d=new Bn(l,c),h=i.minFilter;return i.minFilter===Ds&&(i.minFilter=Di),new Z1(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i,s,l){const c=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(c)}}class Wa extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Q1={type:"move"};class Gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){d=!0;for(const A of t.hand.values()){const S=i.getJointPose(A,s),v=this._getHandJoint(m,A);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}const g=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],y=g.position.distanceTo(_.position),M=.02,b=.005;m.inputState.pinching&&y>M+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&y<=M-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Wa;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}class ip{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(t),this.density=i}clone(){return new ip(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class J1 extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class $1{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=Hh,this.updateRanges=[],this.version=0,this.uuid=Za()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[t+l]=i.array[s+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Za()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Za()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Pn=new J;class $c{constructor(t,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)Pn.fromBufferAttribute(this,i),Pn.applyMatrix4(t),this.setXYZ(i,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Pn.fromBufferAttribute(this,i),Pn.applyNormalMatrix(t),this.setXYZ(i,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Pn.fromBufferAttribute(this,i),Pn.transformDirection(t),this.setXYZ(i,Pn.x,Pn.y,Pn.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=Hi(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=je(s,this.array)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=je(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=je(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=je(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=je(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Hi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Hi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Hi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Hi(i,this.array)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=je(i,this.array),s=je(s,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=je(i,this.array),s=je(s,this.array),l=je(l,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t=t*this.data.stride+this.offset,this.normalized&&(i=je(i,this.array),s=je(s,this.array),l=je(l,this.array),c=je(c,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this.data.array[t+3]=c,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new Fn(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $c(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Iv extends Ja{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ar;const ko=new J,Rr=new J,Cr=new J,wr=new he,jo=new he,Bv=new We,wc=new J,Xo=new J,Dc=new J,A_=new he,kd=new he,R_=new he;class C_ extends dn{constructor(t=new Iv){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new Sn;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new $1(i,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new $c(s,3,0,!1)),Ar.setAttribute("uv",new $c(s,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new he(.5,.5)}raycast(t,i){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Bv.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);const s=this.material.rotation;let l,c;s!==0&&(c=Math.cos(s),l=Math.sin(s));const d=this.center;Uc(wc.set(-.5,-.5,0),Cr,d,Rr,l,c),Uc(Xo.set(.5,-.5,0),Cr,d,Rr,l,c),Uc(Dc.set(.5,.5,0),Cr,d,Rr,l,c),A_.set(0,0),kd.set(1,0),R_.set(1,1);let h=t.ray.intersectTriangle(wc,Xo,Dc,!1,ko);if(h===null&&(Uc(Xo.set(-.5,.5,0),Cr,d,Rr,l,c),kd.set(0,1),h=t.ray.intersectTriangle(wc,Dc,Xo,!1,ko),h===null))return;const p=t.ray.origin.distanceTo(ko);p<t.near||p>t.far||i.push({distance:p,point:ko.clone(),uv:_i.getInterpolation(ko,wc,Xo,Dc,A_,kd,R_,new he),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Uc(r,t,i,s,l,c){wr.subVectors(r,i).addScalar(.5).multiply(s),l!==void 0?(jo.x=c*wr.x-l*wr.y,jo.y=l*wr.x+c*wr.y):jo.copy(wr),r.copy(t),r.x+=jo.x,r.y+=jo.y,r.applyMatrix4(Bv)}const jd=new J,tb=new J,eb=new fe;class Ts{constructor(t=new J(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=jd.subVectors(s,i).cross(tb.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(jd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||eb.getNormalMatrix(t),l=this.coplanarPoint(jd).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new $o,Lc=new J;class ap{constructor(t=new Ts,i=new Ts,s=new Ts,l=new Ts,c=new Ts,d=new Ts){this.planes=[t,i,s,l,c,d]}set(t,i,s,l,c,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=ha){const s=this.planes,l=t.elements,c=l[0],d=l[1],h=l[2],p=l[3],m=l[4],g=l[5],_=l[6],y=l[7],M=l[8],b=l[9],A=l[10],S=l[11],v=l[12],O=l[13],N=l[14],R=l[15];if(s[0].setComponents(p-c,y-m,S-M,R-v).normalize(),s[1].setComponents(p+c,y+m,S+M,R+v).normalize(),s[2].setComponents(p+d,y+g,S+b,R+O).normalize(),s[3].setComponents(p-d,y-g,S-b,R-O).normalize(),s[4].setComponents(p-h,y-_,S-A,R-N).normalize(),i===ha)s[5].setComponents(p+h,y+_,S+A,R+N).normalize();else if(i===Kc)s[5].setComponents(h,_,A,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ss.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Lc.x=l.normal.x>0?t.max.x:t.min.x,Lc.y=l.normal.y>0?t.max.y:t.min.y,Lc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Lc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sp extends Ja{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const tu=new J,eu=new J,w_=new We,Wo=new au,Nc=new $o,Xd=new J,D_=new J;class qo extends dn{constructor(t=new Sn,i=new sp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)tu.fromBufferAttribute(i,l-1),eu.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=tu.distanceTo(eu);t.setAttribute("lineDistance",new Kn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Nc.copy(s.boundingSphere),Nc.applyMatrix4(l),Nc.radius+=c,t.ray.intersectsSphere(Nc)===!1)return;w_.copy(l).invert(),Wo.copy(t.ray).applyMatrix4(w_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,g=s.index,y=s.attributes.position;if(g!==null){const M=Math.max(0,d.start),b=Math.min(g.count,d.start+d.count);for(let A=M,S=b-1;A<S;A+=m){const v=g.getX(A),O=g.getX(A+1),N=Oc(this,t,Wo,p,v,O,A);N&&i.push(N)}if(this.isLineLoop){const A=g.getX(b-1),S=g.getX(M),v=Oc(this,t,Wo,p,A,S,b-1);v&&i.push(v)}}else{const M=Math.max(0,d.start),b=Math.min(y.count,d.start+d.count);for(let A=M,S=b-1;A<S;A+=m){const v=Oc(this,t,Wo,p,A,A+1,A);v&&i.push(v)}if(this.isLineLoop){const A=Oc(this,t,Wo,p,b-1,M,b-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Oc(r,t,i,s,l,c,d){const h=r.geometry.attributes.position;if(tu.fromBufferAttribute(h,l),eu.fromBufferAttribute(h,c),i.distanceSqToSegment(tu,eu,Xd,D_)>s)return;Xd.applyMatrix4(r.matrixWorld);const m=t.ray.origin.distanceTo(Xd);if(!(m<t.near||m>t.far))return{distance:m,point:D_.clone().applyMatrix4(r.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:r}}class Wc extends Ja{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const U_=new We,Gh=new au,zc=new $o,Pc=new J;class Ic extends dn{constructor(t=new Sn,i=new Wc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),zc.copy(s.boundingSphere),zc.applyMatrix4(l),zc.radius+=c,t.ray.intersectsSphere(zc)===!1)return;U_.copy(l).invert(),Gh.copy(t.ray).applyMatrix4(U_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=s.index,_=s.attributes.position;if(m!==null){const y=Math.max(0,d.start),M=Math.min(m.count,d.start+d.count);for(let b=y,A=M;b<A;b++){const S=m.getX(b);Pc.fromBufferAttribute(_,S),L_(Pc,S,p,l,t,i,this)}}else{const y=Math.max(0,d.start),M=Math.min(_.count,d.start+d.count);for(let b=y,A=M;b<A;b++)Pc.fromBufferAttribute(_,b),L_(Pc,b,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function L_(r,t,i,s,l,c,d){const h=Gh.distanceSqToPoint(r);if(h<i){const p=new J;Gh.closestPointToPoint(r,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(h),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:d})}}class nb extends Hn{constructor(t,i,s,l,c,d,h,p,m){super(t,i,s,l,c,d,h,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fv extends Hn{constructor(t,i,s,l,c,d,h,p,m,g=Nr){if(g!==Nr&&g!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===Nr&&(s=Ls),s===void 0&&g===Fr&&(s=Br),super(null,l,c,d,h,p,g,s,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=h!==void 0?h:Li,this.minFilter=p!==void 0?p:Li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ep(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class el extends Sn{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,d=i/2,h=Math.floor(s),p=Math.floor(l),m=h+1,g=p+1,_=t/h,y=i/p,M=[],b=[],A=[],S=[];for(let v=0;v<g;v++){const O=v*y-d;for(let N=0;N<m;N++){const R=N*_-c;b.push(R,-O,0),A.push(0,0,1),S.push(N/h),S.push(1-v/p)}}for(let v=0;v<p;v++)for(let O=0;O<h;O++){const N=O+m*v,R=O+m*(v+1),j=O+1+m*(v+1),I=O+1+m*v;M.push(N,R,I),M.push(R,j,I)}this.setIndex(M),this.setAttribute("position",new Kn(b,3)),this.setAttribute("normal",new Kn(A,3)),this.setAttribute("uv",new Kn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new el(t.width,t.height,t.widthSegments,t.heightSegments)}}class nu extends Sn{constructor(t=.5,i=1,s=32,l=1,c=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:d},s=Math.max(3,s),l=Math.max(1,l);const h=[],p=[],m=[],g=[];let _=t;const y=(i-t)/l,M=new J,b=new he;for(let A=0;A<=l;A++){for(let S=0;S<=s;S++){const v=c+S/s*d;M.x=_*Math.cos(v),M.y=_*Math.sin(v),p.push(M.x,M.y,M.z),m.push(0,0,1),b.x=(M.x/i+1)/2,b.y=(M.y/i+1)/2,g.push(b.x,b.y)}_+=y}for(let A=0;A<l;A++){const S=A*(s+1);for(let v=0;v<s;v++){const O=v+S,N=O,R=O+s+1,j=O+s+2,I=O+1;h.push(N,R,I),h.push(R,j,I)}}this.setIndex(h),this.setAttribute("position",new Kn(p,3)),this.setAttribute("normal",new Kn(m,3)),this.setAttribute("uv",new Kn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class rp extends Sn{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(d+h,Math.PI);let m=0;const g=[],_=new J,y=new J,M=[],b=[],A=[],S=[];for(let v=0;v<=s;v++){const O=[],N=v/s;let R=0;v===0&&d===0?R=.5/i:v===s&&p===Math.PI&&(R=-.5/i);for(let j=0;j<=i;j++){const I=j/i;_.x=-t*Math.cos(l+I*c)*Math.sin(d+N*h),_.y=t*Math.cos(d+N*h),_.z=t*Math.sin(l+I*c)*Math.sin(d+N*h),b.push(_.x,_.y,_.z),y.copy(_).normalize(),A.push(y.x,y.y,y.z),S.push(I+R,1-N),O.push(m++)}g.push(O)}for(let v=0;v<s;v++)for(let O=0;O<i;O++){const N=g[v][O+1],R=g[v][O],j=g[v+1][O],I=g[v+1][O+1];(v!==0||d>0)&&M.push(N,R,I),(v!==s-1||p<Math.PI)&&M.push(R,j,I)}this.setIndex(M),this.setAttribute("position",new Kn(b,3)),this.setAttribute("normal",new Kn(A,3)),this.setAttribute("uv",new Kn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rp(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class N_ extends Ja{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pe(16777215),this.specular=new pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rv,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ib extends Ja{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ab extends Ja{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class sb extends sp{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class op extends dn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class rb extends op{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}const Wd=new We,O_=new J,z_=new J;class ob{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ap,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;O_.setFromMatrixPosition(t.matrixWorld),i.position.copy(O_),z_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(z_),i.updateMatrixWorld(),Wd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Wd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Hv extends zv{constructor(t=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,d=s+t,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class lb extends ob{constructor(){super(new Hv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cb extends op{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new lb}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ub extends op{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class fb extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class db{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=P_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=P_();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function P_(){return performance.now()}const I_=new We;class hb{constructor(t,i,s=0,l=1/0){this.ray=new au(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new np,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return I_.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(I_),this}intersectObject(t,i=!0,s=[]){return kh(t,this,s,i),s.sort(B_),s}intersectObjects(t,i=!0,s=[]){for(let l=0,c=t.length;l<c;l++)kh(t[l],this,s,i);return s.sort(B_),s}}function B_(r,t){return r.distance-t.distance}function kh(r,t,i,s){let l=!0;if(r.layers.test(t.layers)&&r.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const c=r.children;for(let d=0,h=c.length;d<h;d++)kh(c[d],t,i,!0)}}function F_(r,t,i,s){const l=pb(s);switch(i){case yv:return r*t;case Mv:return r*t;case bv:return r*t*2;case Ev:return r*t/l.components*l.byteLength;case Jh:return r*t/l.components*l.byteLength;case Tv:return r*t*2/l.components*l.byteLength;case $h:return r*t*2/l.components*l.byteLength;case Sv:return r*t*3/l.components*l.byteLength;case Ui:return r*t*4/l.components*l.byteLength;case tp:return r*t*4/l.components*l.byteLength;case Vc:case Gc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case kc:case jc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case mh:case _h:return Math.max(r,16)*Math.max(t,8)/4;case ph:case gh:return Math.max(r,8)*Math.max(t,8)/2;case vh:case xh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case yh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case bh:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Th:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case wh:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Oh:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Xc:case zh:case Ph:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Av:case Ih:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Bh:case Fh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function pb(r){switch(r){case ma:case _v:return{byteLength:1,components:1};case Zo:case vv:case Ko:return{byteLength:2,components:1};case Kh:case Qh:return{byteLength:2,components:4};case Ls:case Zh:case da:return{byteLength:4,components:1};case xv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vv(){let r=null,t=!1,i=null,s=null;function l(c,d){i(c,d),s=r.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function mb(r){const t=new WeakMap;function i(h,p){const m=h.array,g=h.usage,_=m.byteLength,y=r.createBuffer();r.bindBuffer(p,y),r.bufferData(p,m,g),h.onUploadCallback();let M;if(m instanceof Float32Array)M=r.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=r.SHORT;else if(m instanceof Uint32Array)M=r.UNSIGNED_INT;else if(m instanceof Int32Array)M=r.INT;else if(m instanceof Int8Array)M=r.BYTE;else if(m instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,p,m){const g=p.array,_=p.updateRanges;if(r.bindBuffer(m,h),_.length===0)r.bufferSubData(m,0,g);else{_.sort((M,b)=>M.start-b.start);let y=0;for(let M=1;M<_.length;M++){const b=_[y],A=_[M];A.start<=b.start+b.count+1?b.count=Math.max(b.count,A.start+A.count-b.start):(++y,_[y]=A)}_.length=y+1;for(let M=0,b=_.length;M<b;M++){const A=_[M];r.bufferSubData(m,A.start*g.BYTES_PER_ELEMENT,g,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(r.deleteBuffer(p.buffer),t.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=t.get(h);if(m===void 0)t.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:d}}var gb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_b=`#ifdef USE_ALPHAHASH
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
#endif`,vb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mb=`#ifdef USE_AOMAP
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
#endif`,bb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eb=`#ifdef USE_BATCHING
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
#endif`,Tb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wb=`#ifdef USE_IRIDESCENCE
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
#endif`,Db=`#ifdef USE_BUMPMAP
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
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ob=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ib=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fb=`#define PI 3.141592653589793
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
} // validated`,Hb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vb=`vec3 transformedNormal = objectNormal;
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
#endif`,Gb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wb="gl_FragColor = linearToOutputTexel( gl_FragColor );",qb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yb=`#ifdef USE_ENVMAP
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
#endif`,Zb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kb=`#ifdef USE_ENVMAP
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
#endif`,Qb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jb=`#ifdef USE_ENVMAP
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
#endif`,$b=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iE=`#ifdef USE_GRADIENTMAP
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
}`,aE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oE=`uniform bool receiveShadow;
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
#endif`,lE=`#ifdef USE_ENVMAP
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
#endif`,cE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hE=`PhysicalMaterial material;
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
#endif`,pE=`struct PhysicalMaterial {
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
}`,mE=`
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
#endif`,gE=`#if defined( RE_IndirectDiffuse )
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
#endif`,_E=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ME=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,EE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,TE=`#if defined( USE_POINTS_UV )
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
#endif`,AE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,DE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UE=`#ifdef USE_MORPHTARGETS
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
#endif`,LE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,OE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,BE=`#ifdef USE_NORMALMAP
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
#endif`,FE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,VE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,GE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,XE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ZE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$E=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tT=`float getShadowMask() {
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
}`,eT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nT=`#ifdef USE_SKINNING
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
#endif`,iT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aT=`#ifdef USE_SKINNING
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
#endif`,sT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cT=`#ifdef USE_TRANSMISSION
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
#endif`,uT=`#ifdef USE_TRANSMISSION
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
#endif`,fT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gT=`uniform sampler2D t2D;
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
}`,_T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ST=`#include <common>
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
}`,MT=`#if DEPTH_PACKING == 3200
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
}`,bT=`#define DISTANCE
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
}`,ET=`#define DISTANCE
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
}`,TT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RT=`uniform float scale;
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
}`,CT=`uniform vec3 diffuse;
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
}`,wT=`#include <common>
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
}`,DT=`uniform vec3 diffuse;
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
}`,UT=`#define LAMBERT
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
}`,LT=`#define LAMBERT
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
}`,NT=`#define MATCAP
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
}`,OT=`#define MATCAP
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
}`,zT=`#define NORMAL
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
}`,PT=`#define NORMAL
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
}`,IT=`#define PHONG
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
}`,BT=`#define PHONG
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
}`,FT=`#define STANDARD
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
}`,HT=`#define STANDARD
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
}`,VT=`#define TOON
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
}`,GT=`#define TOON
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
}`,kT=`uniform float size;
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
}`,jT=`uniform vec3 diffuse;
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
}`,XT=`#include <common>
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
}`,WT=`uniform vec3 color;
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
}`,qT=`uniform float rotation;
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
}`,YT=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:gb,alphahash_pars_fragment:_b,alphamap_fragment:vb,alphamap_pars_fragment:xb,alphatest_fragment:yb,alphatest_pars_fragment:Sb,aomap_fragment:Mb,aomap_pars_fragment:bb,batching_pars_vertex:Eb,batching_vertex:Tb,begin_vertex:Ab,beginnormal_vertex:Rb,bsdfs:Cb,iridescence_fragment:wb,bumpmap_pars_fragment:Db,clipping_planes_fragment:Ub,clipping_planes_pars_fragment:Lb,clipping_planes_pars_vertex:Nb,clipping_planes_vertex:Ob,color_fragment:zb,color_pars_fragment:Pb,color_pars_vertex:Ib,color_vertex:Bb,common:Fb,cube_uv_reflection_fragment:Hb,defaultnormal_vertex:Vb,displacementmap_pars_vertex:Gb,displacementmap_vertex:kb,emissivemap_fragment:jb,emissivemap_pars_fragment:Xb,colorspace_fragment:Wb,colorspace_pars_fragment:qb,envmap_fragment:Yb,envmap_common_pars_fragment:Zb,envmap_pars_fragment:Kb,envmap_pars_vertex:Qb,envmap_physical_pars_fragment:lE,envmap_vertex:Jb,fog_vertex:$b,fog_pars_vertex:tE,fog_fragment:eE,fog_pars_fragment:nE,gradientmap_pars_fragment:iE,lightmap_pars_fragment:aE,lights_lambert_fragment:sE,lights_lambert_pars_fragment:rE,lights_pars_begin:oE,lights_toon_fragment:cE,lights_toon_pars_fragment:uE,lights_phong_fragment:fE,lights_phong_pars_fragment:dE,lights_physical_fragment:hE,lights_physical_pars_fragment:pE,lights_fragment_begin:mE,lights_fragment_maps:gE,lights_fragment_end:_E,logdepthbuf_fragment:vE,logdepthbuf_pars_fragment:xE,logdepthbuf_pars_vertex:yE,logdepthbuf_vertex:SE,map_fragment:ME,map_pars_fragment:bE,map_particle_fragment:EE,map_particle_pars_fragment:TE,metalnessmap_fragment:AE,metalnessmap_pars_fragment:RE,morphinstance_vertex:CE,morphcolor_vertex:wE,morphnormal_vertex:DE,morphtarget_pars_vertex:UE,morphtarget_vertex:LE,normal_fragment_begin:NE,normal_fragment_maps:OE,normal_pars_fragment:zE,normal_pars_vertex:PE,normal_vertex:IE,normalmap_pars_fragment:BE,clearcoat_normal_fragment_begin:FE,clearcoat_normal_fragment_maps:HE,clearcoat_pars_fragment:VE,iridescence_pars_fragment:GE,opaque_fragment:kE,packing:jE,premultiplied_alpha_fragment:XE,project_vertex:WE,dithering_fragment:qE,dithering_pars_fragment:YE,roughnessmap_fragment:ZE,roughnessmap_pars_fragment:KE,shadowmap_pars_fragment:QE,shadowmap_pars_vertex:JE,shadowmap_vertex:$E,shadowmask_pars_fragment:tT,skinbase_vertex:eT,skinning_pars_vertex:nT,skinning_vertex:iT,skinnormal_vertex:aT,specularmap_fragment:sT,specularmap_pars_fragment:rT,tonemapping_fragment:oT,tonemapping_pars_fragment:lT,transmission_fragment:cT,transmission_pars_fragment:uT,uv_pars_fragment:fT,uv_pars_vertex:dT,uv_vertex:hT,worldpos_vertex:pT,background_vert:mT,background_frag:gT,backgroundCube_vert:_T,backgroundCube_frag:vT,cube_vert:xT,cube_frag:yT,depth_vert:ST,depth_frag:MT,distanceRGBA_vert:bT,distanceRGBA_frag:ET,equirect_vert:TT,equirect_frag:AT,linedashed_vert:RT,linedashed_frag:CT,meshbasic_vert:wT,meshbasic_frag:DT,meshlambert_vert:UT,meshlambert_frag:LT,meshmatcap_vert:NT,meshmatcap_frag:OT,meshnormal_vert:zT,meshnormal_frag:PT,meshphong_vert:IT,meshphong_frag:BT,meshphysical_vert:FT,meshphysical_frag:HT,meshtoon_vert:VT,meshtoon_frag:GT,points_vert:kT,points_frag:jT,shadow_vert:XT,shadow_frag:WT,sprite_vert:qT,sprite_frag:YT},Ot={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Fi={basic:{uniforms:In([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:In([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:In([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:In([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:In([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new pe(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:In([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:In([Ot.points,Ot.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:In([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:In([Ot.common,Ot.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:In([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:In([Ot.sprite,Ot.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:In([Ot.common,Ot.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:In([Ot.lights,Ot.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Fi.physical={uniforms:In([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const Bc={r:0,b:0,g:0},Ms=new Vi,ZT=new We;function KT(r,t,i,s,l,c,d){const h=new pe(0);let p=c===!0?0:1,m,g,_=null,y=0,M=null;function b(N){let R=N.isScene===!0?N.background:null;return R&&R.isTexture&&(R=(N.backgroundBlurriness>0?i:t).get(R)),R}function A(N){let R=!1;const j=b(N);j===null?v(h,p):j&&j.isColor&&(v(j,1),R=!0);const I=r.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,d):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(r.autoClear||R)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(N,R){const j=b(R);j&&(j.isCubeTexture||j.mapping===iu)?(g===void 0&&(g=new Bn(new tl(1,1,1),new Qa({name:"BackgroundCubeMaterial",uniforms:Vr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(I,P,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),Ms.copy(R.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.material.uniforms.envMap.value=j,g.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(ZT.makeRotationFromEuler(Ms)),g.material.toneMapped=Oe.getTransfer(j.colorSpace)!==ke,(_!==j||y!==j.version||M!==r.toneMapping)&&(g.material.needsUpdate=!0,_=j,y=j.version,M=r.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null)):j&&j.isTexture&&(m===void 0&&(m=new Bn(new el(2,2),new Qa({name:"BackgroundMaterial",uniforms:Vr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ka,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=j,m.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(j.colorSpace)!==ke,j.matrixAutoUpdate===!0&&j.updateMatrix(),m.material.uniforms.uvTransform.value.copy(j.matrix),(_!==j||y!==j.version||M!==r.toneMapping)&&(m.material.needsUpdate=!0,_=j,y=j.version,M=r.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function v(N,R){N.getRGB(Bc,Ov(r)),s.buffers.color.setClear(Bc.r,Bc.g,Bc.b,R,d)}function O(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return h},setClearColor:function(N,R=1){h.set(N),p=R,v(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,v(h,p)},render:A,addToRenderList:S,dispose:O}}function QT(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,d=!1;function h(D,V,lt,ot,dt){let vt=!1;const B=_(ot,lt,V);c!==B&&(c=B,m(c.object)),vt=M(D,ot,lt,dt),vt&&b(D,ot,lt,dt),dt!==null&&t.update(dt,r.ELEMENT_ARRAY_BUFFER),(vt||d)&&(d=!1,R(D,V,lt,ot),dt!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(dt).buffer))}function p(){return r.createVertexArray()}function m(D){return r.bindVertexArray(D)}function g(D){return r.deleteVertexArray(D)}function _(D,V,lt){const ot=lt.wireframe===!0;let dt=s[D.id];dt===void 0&&(dt={},s[D.id]=dt);let vt=dt[V.id];vt===void 0&&(vt={},dt[V.id]=vt);let B=vt[ot];return B===void 0&&(B=y(p()),vt[ot]=B),B}function y(D){const V=[],lt=[],ot=[];for(let dt=0;dt<i;dt++)V[dt]=0,lt[dt]=0,ot[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:lt,attributeDivisors:ot,object:D,attributes:{},index:null}}function M(D,V,lt,ot){const dt=c.attributes,vt=V.attributes;let B=0;const Q=lt.getAttributes();for(const K in Q)if(Q[K].location>=0){const Tt=dt[K];let z=vt[K];if(z===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(z=D.instanceColor)),Tt===void 0||Tt.attribute!==z||z&&Tt.data!==z.data)return!0;B++}return c.attributesNum!==B||c.index!==ot}function b(D,V,lt,ot){const dt={},vt=V.attributes;let B=0;const Q=lt.getAttributes();for(const K in Q)if(Q[K].location>=0){let Tt=vt[K];Tt===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Tt=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Tt=D.instanceColor));const z={};z.attribute=Tt,Tt&&Tt.data&&(z.data=Tt.data),dt[K]=z,B++}c.attributes=dt,c.attributesNum=B,c.index=ot}function A(){const D=c.newAttributes;for(let V=0,lt=D.length;V<lt;V++)D[V]=0}function S(D){v(D,0)}function v(D,V){const lt=c.newAttributes,ot=c.enabledAttributes,dt=c.attributeDivisors;lt[D]=1,ot[D]===0&&(r.enableVertexAttribArray(D),ot[D]=1),dt[D]!==V&&(r.vertexAttribDivisor(D,V),dt[D]=V)}function O(){const D=c.newAttributes,V=c.enabledAttributes;for(let lt=0,ot=V.length;lt<ot;lt++)V[lt]!==D[lt]&&(r.disableVertexAttribArray(lt),V[lt]=0)}function N(D,V,lt,ot,dt,vt,B){B===!0?r.vertexAttribIPointer(D,V,lt,dt,vt):r.vertexAttribPointer(D,V,lt,ot,dt,vt)}function R(D,V,lt,ot){A();const dt=ot.attributes,vt=lt.getAttributes(),B=V.defaultAttributeValues;for(const Q in vt){const K=vt[Q];if(K.location>=0){let Mt=dt[Q];if(Mt===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),Mt!==void 0){const Tt=Mt.normalized,z=Mt.itemSize,et=t.get(Mt);if(et===void 0)continue;const St=et.buffer,Z=et.type,ft=et.bytesPerElement,bt=Z===r.INT||Z===r.UNSIGNED_INT||Mt.gpuType===Zh;if(Mt.isInterleavedBufferAttribute){const yt=Mt.data,mt=yt.stride,Rt=Mt.offset;if(yt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<K.locationSize;Bt++)v(K.location+Bt,yt.meshPerAttribute);D.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Bt=0;Bt<K.locationSize;Bt++)S(K.location+Bt);r.bindBuffer(r.ARRAY_BUFFER,St);for(let Bt=0;Bt<K.locationSize;Bt++)N(K.location+Bt,z/K.locationSize,Z,Tt,mt*ft,(Rt+z/K.locationSize*Bt)*ft,bt)}else{if(Mt.isInstancedBufferAttribute){for(let yt=0;yt<K.locationSize;yt++)v(K.location+yt,Mt.meshPerAttribute);D.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let yt=0;yt<K.locationSize;yt++)S(K.location+yt);r.bindBuffer(r.ARRAY_BUFFER,St);for(let yt=0;yt<K.locationSize;yt++)N(K.location+yt,z/K.locationSize,Z,Tt,z*ft,z/K.locationSize*yt*ft,bt)}}else if(B!==void 0){const Tt=B[Q];if(Tt!==void 0)switch(Tt.length){case 2:r.vertexAttrib2fv(K.location,Tt);break;case 3:r.vertexAttrib3fv(K.location,Tt);break;case 4:r.vertexAttrib4fv(K.location,Tt);break;default:r.vertexAttrib1fv(K.location,Tt)}}}}O()}function j(){q();for(const D in s){const V=s[D];for(const lt in V){const ot=V[lt];for(const dt in ot)g(ot[dt].object),delete ot[dt];delete V[lt]}delete s[D]}}function I(D){if(s[D.id]===void 0)return;const V=s[D.id];for(const lt in V){const ot=V[lt];for(const dt in ot)g(ot[dt].object),delete ot[dt];delete V[lt]}delete s[D.id]}function P(D){for(const V in s){const lt=s[V];if(lt[D.id]===void 0)continue;const ot=lt[D.id];for(const dt in ot)g(ot[dt].object),delete ot[dt];delete lt[D.id]}}function q(){U(),d=!0,c!==l&&(c=l,m(c.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:q,resetDefaultState:U,dispose:j,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:A,enableAttribute:S,disableUnusedAttributes:O}}function JT(r,t,i){let s;function l(m){s=m}function c(m,g){r.drawArrays(s,m,g),i.update(g,s,1)}function d(m,g,_){_!==0&&(r.drawArraysInstanced(s,m,g,_),i.update(g,s,_))}function h(m,g,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,g,0,_);let M=0;for(let b=0;b<_;b++)M+=g[b];i.update(M,s,1)}function p(m,g,_,y){if(_===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<m.length;b++)d(m[b],g[b],y[b]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,g,0,y,0,_);let b=0;for(let A=0;A<_;A++)b+=g[A]*y[A];i.update(b,s,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function $T(r,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(P){return!(P!==Ui&&s.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const q=P===Ko&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ma&&s.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==da&&!q)}function p(P){if(P==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),O=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),N=r.getParameter(r.MAX_VARYING_VECTORS),R=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),j=b>0,I=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:b,maxTextureSize:A,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:O,maxVaryings:N,maxFragmentUniforms:R,vertexTextures:j,maxSamples:I}}function tA(r){const t=this;let i=null,s=0,l=!1,c=!1;const d=new Ts,h=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const M=_.length!==0||y||s!==0||l;return l=y,s=_.length,M},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,y){i=g(_,y,0)},this.setState=function(_,y,M){const b=_.clippingPlanes,A=_.clipIntersection,S=_.clipShadows,v=r.get(_);if(!l||b===null||b.length===0||c&&!S)c?g(null):m();else{const O=c?0:s,N=O*4;let R=v.clippingState||null;p.value=R,R=g(b,y,N,M);for(let j=0;j!==N;++j)R[j]=i[j];v.clippingState=R,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=O}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function g(_,y,M,b){const A=_!==null?_.length:0;let S=null;if(A!==0){if(S=p.value,b!==!0||S===null){const v=M+A*4,O=y.matrixWorldInverse;h.getNormalMatrix(O),(S===null||S.length<v)&&(S=new Float32Array(v));for(let N=0,R=M;N!==A;++N,R+=4)d.copy(_[N]).applyMatrix4(O,h),d.normal.toArray(S,R),S[R+3]=d.constant}p.value=S,p.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,S}}function eA(r){let t=new WeakMap;function i(d,h){return h===uh?d.mapping=Pr:h===fh&&(d.mapping=Ir),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===uh||h===fh)if(t.has(d)){const p=t.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new K1(p.height);return m.fromEquirectangularTexture(r,d),t.set(d,m),d.addEventListener("dispose",l),i(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}const Ur=4,H_=[.125,.215,.35,.446,.526,.582],Cs=20,qd=new Hv,V_=new pe;let Yd=null,Zd=0,Kd=0,Qd=!1;const As=(1+Math.sqrt(5))/2,Dr=1/As,G_=[new J(-As,Dr,0),new J(As,Dr,0),new J(-Dr,0,As),new J(Dr,0,As),new J(0,As,-Dr),new J(0,As,Dr),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],nA=new J;class k_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100,c={}){const{size:d=256,position:h=nA}=c;Yd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(t,s,l,p,h),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=X_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yd,Zd,Kd),this._renderer.xr.enabled=Qd,t.scissorTest=!1,Fc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Pr||t.mapping===Ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:Ko,format:Ui,colorSpace:Hr,depthBuffer:!1},l=j_(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=j_(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iA(c)),this._blurMaterial=aA(c,t,i)}return l}_compileMaterial(t){const i=new Bn(this._lodPlanes[0],t);this._renderer.compile(i,qd)}_sceneToCubeUV(t,i,s,l,c){const p=new gi(90,1,i,s),m=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],_=this._renderer,y=_.autoClear,M=_.toneMapping;_.getClearColor(V_),_.toneMapping=Ya,_.autoClear=!1;const b=new Jc({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1}),A=new Bn(new tl,b);let S=!1;const v=t.background;v?v.isColor&&(b.color.copy(v),t.background=null,S=!0):(b.color.copy(V_),S=!0);for(let O=0;O<6;O++){const N=O%3;N===0?(p.up.set(0,m[O],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+g[O],c.y,c.z)):N===1?(p.up.set(0,0,m[O]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+g[O],c.z)):(p.up.set(0,m[O],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+g[O]));const R=this._cubeSize;Fc(l,N*R,O>2?R:0,R,R),_.setRenderTarget(l),S&&_.render(A,p),_.render(t,p)}A.geometry.dispose(),A.material.dispose(),_.toneMapping=M,_.autoClear=y,t.background=v}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===Pr||t.mapping===Ir;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=W_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=X_());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new Bn(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const p=this._cubeSize;Fc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(d,qd)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=G_[(l-c-1)%G_.length];this._blur(t,c-1,c,d,h)}i.autoClear=s}_blur(t,i,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(t,d,i,s,l,"latitudinal",c),this._halfBlur(d,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,d,h){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new Bn(this._lodPlanes[l],m),y=m.uniforms,M=this._sizeLods[s]-1,b=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Cs-1),A=c/b,S=isFinite(c)?1+Math.floor(g*A):Cs;S>Cs&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Cs}`);const v=[];let O=0;for(let P=0;P<Cs;++P){const q=P/A,U=Math.exp(-q*q/2);v.push(U),P===0?O+=U:P<S&&(O+=2*U)}for(let P=0;P<v.length;P++)v[P]=v[P]/O;y.envMap.value=t.texture,y.samples.value=S,y.weights.value=v,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:N}=this;y.dTheta.value=b,y.mipInt.value=N-s;const R=this._sizeLods[l],j=3*R*(l>N-Ur?l-N+Ur:0),I=4*(this._cubeSize-R);Fc(i,j,I,3*R,2*R),p.setRenderTarget(i),p.render(_,qd)}}function iA(r){const t=[],i=[],s=[];let l=r;const c=r-Ur+1+H_.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let p=1/h;d>r-Ur?p=H_[d-r+Ur-1]:d===0&&(p=0),s.push(p);const m=1/(h-2),g=-m,_=1+m,y=[g,g,_,g,_,_,g,g,_,_,g,_],M=6,b=6,A=3,S=2,v=1,O=new Float32Array(A*b*M),N=new Float32Array(S*b*M),R=new Float32Array(v*b*M);for(let I=0;I<M;I++){const P=I%3*2/3-1,q=I>2?0:-1,U=[P,q,0,P+2/3,q,0,P+2/3,q+1,0,P,q,0,P+2/3,q+1,0,P,q+1,0];O.set(U,A*b*I),N.set(y,S*b*I);const D=[I,I,I,I,I,I];R.set(D,v*b*I)}const j=new Sn;j.setAttribute("position",new Fn(O,A)),j.setAttribute("uv",new Fn(N,S)),j.setAttribute("faceIndex",new Fn(R,v)),t.push(j),l>Ur&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function j_(r,t,i){const s=new Ns(r,t,i);return s.texture.mapping=iu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Fc(r,t,i,s,l){r.viewport.set(t,i,s,l),r.scissor.set(t,i,s,l)}function aA(r,t,i){const s=new Float32Array(Cs),l=new J(0,1,0);return new Qa({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:lp(),fragmentShader:`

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
		`,blending:qa,depthTest:!1,depthWrite:!1})}function X_(){return new Qa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lp(),fragmentShader:`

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
		`,blending:qa,depthTest:!1,depthWrite:!1})}function W_(){return new Qa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qa,depthTest:!1,depthWrite:!1})}function lp(){return`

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
	`}function sA(r){let t=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const p=h.mapping,m=p===uh||p===fh,g=p===Pr||p===Ir;if(m||g){let _=t.get(h);const y=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new k_(r)),_=m?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),_.texture;if(_!==void 0)return _.texture;{const M=h.image;return m&&M&&M.height>0||g&&M&&l(M)?(i===null&&(i=new k_(r)),_=m?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function l(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function rA(r){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Es("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function oA(r,t,i,s){const l={},c=new WeakMap;function d(_){const y=_.target;y.index!==null&&t.remove(y.index);for(const b in y.attributes)t.remove(y.attributes[b]);y.removeEventListener("dispose",d),delete l[y.id];const M=c.get(y);M&&(t.remove(M),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(_,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function p(_){const y=_.attributes;for(const M in y)t.update(y[M],r.ARRAY_BUFFER)}function m(_){const y=[],M=_.index,b=_.attributes.position;let A=0;if(M!==null){const O=M.array;A=M.version;for(let N=0,R=O.length;N<R;N+=3){const j=O[N+0],I=O[N+1],P=O[N+2];y.push(j,I,I,P,P,j)}}else if(b!==void 0){const O=b.array;A=b.version;for(let N=0,R=O.length/3-1;N<R;N+=3){const j=N+0,I=N+1,P=N+2;y.push(j,I,I,P,P,j)}}else return;const S=new(wv(y)?Nv:Lv)(y,1);S.version=A;const v=c.get(_);v&&t.remove(v),c.set(_,S)}function g(_){const y=c.get(_);if(y){const M=_.index;M!==null&&y.version<M.version&&m(_)}else m(_);return c.get(_)}return{get:h,update:p,getWireframeAttribute:g}}function lA(r,t,i){let s;function l(y){s=y}let c,d;function h(y){c=y.type,d=y.bytesPerElement}function p(y,M){r.drawElements(s,M,c,y*d),i.update(M,s,1)}function m(y,M,b){b!==0&&(r.drawElementsInstanced(s,M,c,y*d,b),i.update(M,s,b))}function g(y,M,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,c,y,0,b);let S=0;for(let v=0;v<b;v++)S+=M[v];i.update(S,s,1)}function _(y,M,b,A){if(b===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let v=0;v<y.length;v++)m(y[v]/d,M[v],A[v]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,c,y,0,A,0,b);let v=0;for(let O=0;O<b;O++)v+=M[O]*A[O];i.update(v,s,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function cA(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(i.calls++,d){case r.TRIANGLES:i.triangles+=h*(c/3);break;case r.LINES:i.lines+=h*(c/2);break;case r.LINE_STRIP:i.lines+=h*(c-1);break;case r.LINE_LOOP:i.lines+=h*c;break;case r.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function uA(r,t,i){const s=new WeakMap,l=new nn;function c(d,h,p){const m=d.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let y=s.get(h);if(y===void 0||y.count!==_){let D=function(){q.dispose(),s.delete(h),h.removeEventListener("dispose",D)};var M=D;y!==void 0&&y.texture.dispose();const b=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],O=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let R=0;b===!0&&(R=1),A===!0&&(R=2),S===!0&&(R=3);let j=h.attributes.position.count*R,I=1;j>t.maxTextureSize&&(I=Math.ceil(j/t.maxTextureSize),j=t.maxTextureSize);const P=new Float32Array(j*I*4*_),q=new Dv(P,j,I,_);q.type=da,q.needsUpdate=!0;const U=R*4;for(let V=0;V<_;V++){const lt=v[V],ot=O[V],dt=N[V],vt=j*I*4*V;for(let B=0;B<lt.count;B++){const Q=B*U;b===!0&&(l.fromBufferAttribute(lt,B),P[vt+Q+0]=l.x,P[vt+Q+1]=l.y,P[vt+Q+2]=l.z,P[vt+Q+3]=0),A===!0&&(l.fromBufferAttribute(ot,B),P[vt+Q+4]=l.x,P[vt+Q+5]=l.y,P[vt+Q+6]=l.z,P[vt+Q+7]=0),S===!0&&(l.fromBufferAttribute(dt,B),P[vt+Q+8]=l.x,P[vt+Q+9]=l.y,P[vt+Q+10]=l.z,P[vt+Q+11]=dt.itemSize===4?l.w:1)}}y={count:_,texture:q,size:new he(j,I)},s.set(h,y),h.addEventListener("dispose",D)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",d.morphTexture,i);else{let b=0;for(let S=0;S<m.length;S++)b+=m[S];const A=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(r,"morphTargetBaseInfluence",A),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",y.size)}return{update:c}}function fA(r,t,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,g=p.geometry,_=t.get(p,g);if(l.get(_)!==m&&(t.update(_),l.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return _}function d(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:d}}const Gv=new Hn,q_=new Fv(1,1),kv=new Dv,jv=new N1,Xv=new Pv,Y_=[],Z_=[],K_=new Float32Array(16),Q_=new Float32Array(9),J_=new Float32Array(4);function kr(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let c=Y_[l];if(c===void 0&&(c=new Float32Array(l),Y_[l]=c),t!==0){s.toArray(c,0);for(let d=1,h=0;d!==t;++d)h+=i,r[d].toArray(c,h)}return c}function gn(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function _n(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function su(r,t){let i=Z_[t];i===void 0&&(i=new Int32Array(t),Z_[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function dA(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function hA(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(gn(i,t))return;r.uniform2fv(this.addr,t),_n(i,t)}}function pA(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(gn(i,t))return;r.uniform3fv(this.addr,t),_n(i,t)}}function mA(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(gn(i,t))return;r.uniform4fv(this.addr,t),_n(i,t)}}function gA(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(gn(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),_n(i,t)}else{if(gn(i,s))return;J_.set(s),r.uniformMatrix2fv(this.addr,!1,J_),_n(i,s)}}function _A(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(gn(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),_n(i,t)}else{if(gn(i,s))return;Q_.set(s),r.uniformMatrix3fv(this.addr,!1,Q_),_n(i,s)}}function vA(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(gn(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),_n(i,t)}else{if(gn(i,s))return;K_.set(s),r.uniformMatrix4fv(this.addr,!1,K_),_n(i,s)}}function xA(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function yA(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(gn(i,t))return;r.uniform2iv(this.addr,t),_n(i,t)}}function SA(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(gn(i,t))return;r.uniform3iv(this.addr,t),_n(i,t)}}function MA(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(gn(i,t))return;r.uniform4iv(this.addr,t),_n(i,t)}}function bA(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function EA(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(gn(i,t))return;r.uniform2uiv(this.addr,t),_n(i,t)}}function TA(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(gn(i,t))return;r.uniform3uiv(this.addr,t),_n(i,t)}}function AA(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(gn(i,t))return;r.uniform4uiv(this.addr,t),_n(i,t)}}function RA(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(q_.compareFunction=Cv,c=q_):c=Gv,i.setTexture2D(t||c,l)}function CA(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||jv,l)}function wA(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||Xv,l)}function DA(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||kv,l)}function UA(r){switch(r){case 5126:return dA;case 35664:return hA;case 35665:return pA;case 35666:return mA;case 35674:return gA;case 35675:return _A;case 35676:return vA;case 5124:case 35670:return xA;case 35667:case 35671:return yA;case 35668:case 35672:return SA;case 35669:case 35673:return MA;case 5125:return bA;case 36294:return EA;case 36295:return TA;case 36296:return AA;case 35678:case 36198:case 36298:case 36306:case 35682:return RA;case 35679:case 36299:case 36307:return CA;case 35680:case 36300:case 36308:case 36293:return wA;case 36289:case 36303:case 36311:case 36292:return DA}}function LA(r,t){r.uniform1fv(this.addr,t)}function NA(r,t){const i=kr(t,this.size,2);r.uniform2fv(this.addr,i)}function OA(r,t){const i=kr(t,this.size,3);r.uniform3fv(this.addr,i)}function zA(r,t){const i=kr(t,this.size,4);r.uniform4fv(this.addr,i)}function PA(r,t){const i=kr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function IA(r,t){const i=kr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function BA(r,t){const i=kr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function FA(r,t){r.uniform1iv(this.addr,t)}function HA(r,t){r.uniform2iv(this.addr,t)}function VA(r,t){r.uniform3iv(this.addr,t)}function GA(r,t){r.uniform4iv(this.addr,t)}function kA(r,t){r.uniform1uiv(this.addr,t)}function jA(r,t){r.uniform2uiv(this.addr,t)}function XA(r,t){r.uniform3uiv(this.addr,t)}function WA(r,t){r.uniform4uiv(this.addr,t)}function qA(r,t,i){const s=this.cache,l=t.length,c=su(i,l);gn(s,c)||(r.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTexture2D(t[d]||Gv,c[d])}function YA(r,t,i){const s=this.cache,l=t.length,c=su(i,l);gn(s,c)||(r.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||jv,c[d])}function ZA(r,t,i){const s=this.cache,l=t.length,c=su(i,l);gn(s,c)||(r.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTextureCube(t[d]||Xv,c[d])}function KA(r,t,i){const s=this.cache,l=t.length,c=su(i,l);gn(s,c)||(r.uniform1iv(this.addr,c),_n(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||kv,c[d])}function QA(r){switch(r){case 5126:return LA;case 35664:return NA;case 35665:return OA;case 35666:return zA;case 35674:return PA;case 35675:return IA;case 35676:return BA;case 5124:case 35670:return FA;case 35667:case 35671:return HA;case 35668:case 35672:return VA;case 35669:case 35673:return GA;case 5125:return kA;case 36294:return jA;case 36295:return XA;case 36296:return WA;case 35678:case 36198:case 36298:case 36306:case 35682:return qA;case 35679:case 36299:case 36307:return YA;case 35680:case 36300:case 36308:case 36293:return ZA;case 36289:case 36303:case 36311:case 36292:return KA}}class JA{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=UA(i.type)}}class $A{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=QA(i.type)}}class t2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(t,i[h.id],s)}}}const Jd=/(\w+)(\])?(\[|\.)?/g;function $_(r,t){r.seq.push(t),r.map[t.id]=t}function e2(r,t,i){const s=r.name,l=s.length;for(Jd.lastIndex=0;;){const c=Jd.exec(s),d=Jd.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){$_(i,m===void 0?new JA(h,r,t):new $A(h,r,t));break}else{let _=i.map[h];_===void 0&&(_=new t2(h),$_(i,_)),i=_}}}class qc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),d=t.getUniformLocation(i,c.name);e2(c,d,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function tv(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const n2=37297;let i2=0;function a2(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const ev=new fe;function s2(r){Oe._getMatrix(ev,Oe.workingColorSpace,r);const t=`mat3( ${ev.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(r)){case Zc:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function nv(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),l=r.getShaderInfoLog(t).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+a2(r.getShaderSource(t),d)}else return l}function r2(r,t){const i=s2(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function o2(r,t){let i;switch(t){case r1:i="Linear";break;case o1:i="Reinhard";break;case l1:i="Cineon";break;case mv:i="ACESFilmic";break;case u1:i="AgX";break;case f1:i="Neutral";break;case c1:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Hc=new J;function l2(){Oe.getLuminanceCoefficients(Hc);const r=Hc.x.toFixed(4),t=Hc.y.toFixed(4),i=Hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c2(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function u2(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function f2(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(t,l),d=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:r.getAttribLocation(t,d),locationSize:h}}return i}function Yo(r){return r!==""}function iv(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function av(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const d2=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(r){return r.replace(d2,p2)}const h2=new Map;function p2(r,t){let i=de[t];if(i===void 0){const s=h2.get(t);if(s!==void 0)i=de[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return jh(i)}const m2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sv(r){return r.replace(m2,g2)}function g2(r,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function rv(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _2(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===pv?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===FM?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===fa&&(t="SHADOWMAP_TYPE_VSM"),t}function v2(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Pr:case Ir:t="ENVMAP_TYPE_CUBE";break;case iu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x2(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ir:t="ENVMAP_MODE_REFRACTION";break}return t}function y2(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Yh:t="ENVMAP_BLENDING_MULTIPLY";break;case a1:t="ENVMAP_BLENDING_MIX";break;case s1:t="ENVMAP_BLENDING_ADD";break}return t}function S2(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),7*16)),texelHeight:s,maxMip:i}}function M2(r,t,i,s){const l=r.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=_2(i),m=v2(i),g=x2(i),_=y2(i),y=S2(i),M=c2(i),b=u2(c),A=l.createProgram();let S,v,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Yo).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Yo).join(`
`),v.length>0&&(v+=`
`)):(S=[rv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),v=[rv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ya?"#define TONE_MAPPING":"",i.toneMapping!==Ya?de.tonemapping_pars_fragment:"",i.toneMapping!==Ya?o2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,r2("linearToOutputTexel",i.outputColorSpace),l2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Yo).join(`
`)),d=jh(d),d=iv(d,i),d=av(d,i),h=jh(h),h=iv(h,i),h=av(h,i),d=sv(d),h=sv(h),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",i.glslVersion===l_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===l_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const N=O+S+d,R=O+v+h,j=tv(l,l.VERTEX_SHADER,N),I=tv(l,l.FRAGMENT_SHADER,R);l.attachShader(A,j),l.attachShader(A,I),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function P(V){if(r.debug.checkShaderErrors){const lt=l.getProgramInfoLog(A).trim(),ot=l.getShaderInfoLog(j).trim(),dt=l.getShaderInfoLog(I).trim();let vt=!0,B=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(vt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,A,j,I);else{const Q=nv(l,j,"vertex"),K=nv(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+lt+`
`+Q+`
`+K)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(ot===""||dt==="")&&(B=!1);B&&(V.diagnostics={runnable:vt,programLog:lt,vertexShader:{log:ot,prefix:S},fragmentShader:{log:dt,prefix:v}})}l.deleteShader(j),l.deleteShader(I),q=new qc(l,A),U=f2(l,A)}let q;this.getUniforms=function(){return q===void 0&&P(this),q};let U;this.getAttributes=function(){return U===void 0&&P(this),U};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=l.getProgramParameter(A,n2)),D},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=i2++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=j,this.fragmentShader=I,this}let b2=0;class E2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(t);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new T2(t),i.set(t,s)),s}}class T2{constructor(t){this.id=b2++,this.code=t,this.usedTimes=0}}function A2(r,t,i,s,l,c,d){const h=new np,p=new E2,m=new Set,g=[],_=l.logarithmicDepthBuffer,y=l.vertexTextures;let M=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(U){return m.add(U),U===0?"uv":`uv${U}`}function S(U,D,V,lt,ot){const dt=lt.fog,vt=ot.geometry,B=U.isMeshStandardMaterial?lt.environment:null,Q=(U.isMeshStandardMaterial?i:t).get(U.envMap||B),K=Q&&Q.mapping===iu?Q.image.height:null,Mt=b[U.type];U.precision!==null&&(M=l.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const Tt=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,z=Tt!==void 0?Tt.length:0;let et=0;vt.morphAttributes.position!==void 0&&(et=1),vt.morphAttributes.normal!==void 0&&(et=2),vt.morphAttributes.color!==void 0&&(et=3);let St,Z,ft,bt;if(Mt){const we=Fi[Mt];St=we.vertexShader,Z=we.fragmentShader}else St=U.vertexShader,Z=U.fragmentShader,p.update(U),ft=p.getVertexShaderID(U),bt=p.getFragmentShaderID(U);const yt=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),Rt=ot.isInstancedMesh===!0,Bt=ot.isBatchedMesh===!0,Te=!!U.map,Ce=!!U.matcap,re=!!Q,H=!!U.aoMap,rn=!!U.lightMap,ce=!!U.bumpMap,ae=!!U.normalMap,jt=!!U.displacementMap,De=!!U.emissiveMap,Gt=!!U.metalnessMap,L=!!U.roughnessMap,T=U.anisotropy>0,it=U.clearcoat>0,ht=U.dispersion>0,Et=U.iridescence>0,gt=U.sheen>0,Xt=U.transmission>0,Ut=T&&!!U.anisotropyMap,Ft=it&&!!U.clearcoatMap,_e=it&&!!U.clearcoatNormalMap,Ct=it&&!!U.clearcoatRoughnessMap,Ht=Et&&!!U.iridescenceMap,Kt=Et&&!!U.iridescenceThicknessMap,Wt=gt&&!!U.sheenColorMap,Pt=gt&&!!U.sheenRoughnessMap,Jt=!!U.specularMap,oe=!!U.specularColorMap,Be=!!U.specularIntensityMap,X=Xt&&!!U.transmissionMap,wt=Xt&&!!U.thicknessMap,ct=!!U.gradientMap,xt=!!U.alphaMap,Dt=U.alphaTest>0,Lt=!!U.alphaHash,$t=!!U.extensions;let Ke=Ya;U.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Ke=r.toneMapping);const hn={shaderID:Mt,shaderType:U.type,shaderName:U.name,vertexShader:St,fragmentShader:Z,defines:U.defines,customVertexShaderID:ft,customFragmentShaderID:bt,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:Bt,batchingColor:Bt&&ot._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&ot.instanceColor!==null,instancingMorph:Rt&&ot.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:yt===null?r.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Hr,alphaToCoverage:!!U.alphaToCoverage,map:Te,matcap:Ce,envMap:re,envMapMode:re&&Q.mapping,envMapCubeUVHeight:K,aoMap:H,lightMap:rn,bumpMap:ce,normalMap:ae,displacementMap:y&&jt,emissiveMap:De,normalMapObjectSpace:ae&&U.normalMapType===m1,normalMapTangentSpace:ae&&U.normalMapType===Rv,metalnessMap:Gt,roughnessMap:L,anisotropy:T,anisotropyMap:Ut,clearcoat:it,clearcoatMap:Ft,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ct,dispersion:ht,iridescence:Et,iridescenceMap:Ht,iridescenceThicknessMap:Kt,sheen:gt,sheenColorMap:Wt,sheenRoughnessMap:Pt,specularMap:Jt,specularColorMap:oe,specularIntensityMap:Be,transmission:Xt,transmissionMap:X,thicknessMap:wt,gradientMap:ct,opaque:U.transparent===!1&&U.blending===Lr&&U.alphaToCoverage===!1,alphaMap:xt,alphaTest:Dt,alphaHash:Lt,combine:U.combine,mapUv:Te&&A(U.map.channel),aoMapUv:H&&A(U.aoMap.channel),lightMapUv:rn&&A(U.lightMap.channel),bumpMapUv:ce&&A(U.bumpMap.channel),normalMapUv:ae&&A(U.normalMap.channel),displacementMapUv:jt&&A(U.displacementMap.channel),emissiveMapUv:De&&A(U.emissiveMap.channel),metalnessMapUv:Gt&&A(U.metalnessMap.channel),roughnessMapUv:L&&A(U.roughnessMap.channel),anisotropyMapUv:Ut&&A(U.anisotropyMap.channel),clearcoatMapUv:Ft&&A(U.clearcoatMap.channel),clearcoatNormalMapUv:_e&&A(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&A(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&A(U.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&A(U.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&A(U.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&A(U.sheenRoughnessMap.channel),specularMapUv:Jt&&A(U.specularMap.channel),specularColorMapUv:oe&&A(U.specularColorMap.channel),specularIntensityMapUv:Be&&A(U.specularIntensityMap.channel),transmissionMapUv:X&&A(U.transmissionMap.channel),thicknessMapUv:wt&&A(U.thicknessMap.channel),alphaMapUv:xt&&A(U.alphaMap.channel),vertexTangents:!!vt.attributes.tangent&&(ae||T),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!vt.attributes.uv&&(Te||xt),fog:!!dt,useFog:U.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:mt,skinning:ot.isSkinnedMesh===!0,morphTargets:vt.morphAttributes.position!==void 0,morphNormals:vt.morphAttributes.normal!==void 0,morphColors:vt.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:et,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:U.dithering,shadowMapEnabled:r.shadowMap.enabled&&V.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Te&&U.map.isVideoTexture===!0&&Oe.getTransfer(U.map.colorSpace)===ke,decodeVideoTextureEmissive:De&&U.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(U.emissiveMap.colorSpace)===ke,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===wi,flipSided:U.side===Zn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:$t&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&U.extensions.multiDraw===!0||Bt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return hn.vertexUv1s=m.has(1),hn.vertexUv2s=m.has(2),hn.vertexUv3s=m.has(3),m.clear(),hn}function v(U){const D=[];if(U.shaderID?D.push(U.shaderID):(D.push(U.customVertexShaderID),D.push(U.customFragmentShaderID)),U.defines!==void 0)for(const V in U.defines)D.push(V),D.push(U.defines[V]);return U.isRawShaderMaterial===!1&&(O(D,U),N(D,U),D.push(r.outputColorSpace)),D.push(U.customProgramCacheKey),D.join()}function O(U,D){U.push(D.precision),U.push(D.outputColorSpace),U.push(D.envMapMode),U.push(D.envMapCubeUVHeight),U.push(D.mapUv),U.push(D.alphaMapUv),U.push(D.lightMapUv),U.push(D.aoMapUv),U.push(D.bumpMapUv),U.push(D.normalMapUv),U.push(D.displacementMapUv),U.push(D.emissiveMapUv),U.push(D.metalnessMapUv),U.push(D.roughnessMapUv),U.push(D.anisotropyMapUv),U.push(D.clearcoatMapUv),U.push(D.clearcoatNormalMapUv),U.push(D.clearcoatRoughnessMapUv),U.push(D.iridescenceMapUv),U.push(D.iridescenceThicknessMapUv),U.push(D.sheenColorMapUv),U.push(D.sheenRoughnessMapUv),U.push(D.specularMapUv),U.push(D.specularColorMapUv),U.push(D.specularIntensityMapUv),U.push(D.transmissionMapUv),U.push(D.thicknessMapUv),U.push(D.combine),U.push(D.fogExp2),U.push(D.sizeAttenuation),U.push(D.morphTargetsCount),U.push(D.morphAttributeCount),U.push(D.numDirLights),U.push(D.numPointLights),U.push(D.numSpotLights),U.push(D.numSpotLightMaps),U.push(D.numHemiLights),U.push(D.numRectAreaLights),U.push(D.numDirLightShadows),U.push(D.numPointLightShadows),U.push(D.numSpotLightShadows),U.push(D.numSpotLightShadowsWithMaps),U.push(D.numLightProbes),U.push(D.shadowMapType),U.push(D.toneMapping),U.push(D.numClippingPlanes),U.push(D.numClipIntersection),U.push(D.depthPacking)}function N(U,D){h.disableAll(),D.supportsVertexTextures&&h.enable(0),D.instancing&&h.enable(1),D.instancingColor&&h.enable(2),D.instancingMorph&&h.enable(3),D.matcap&&h.enable(4),D.envMap&&h.enable(5),D.normalMapObjectSpace&&h.enable(6),D.normalMapTangentSpace&&h.enable(7),D.clearcoat&&h.enable(8),D.iridescence&&h.enable(9),D.alphaTest&&h.enable(10),D.vertexColors&&h.enable(11),D.vertexAlphas&&h.enable(12),D.vertexUv1s&&h.enable(13),D.vertexUv2s&&h.enable(14),D.vertexUv3s&&h.enable(15),D.vertexTangents&&h.enable(16),D.anisotropy&&h.enable(17),D.alphaHash&&h.enable(18),D.batching&&h.enable(19),D.dispersion&&h.enable(20),D.batchingColor&&h.enable(21),U.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reverseDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),U.push(h.mask)}function R(U){const D=b[U.type];let V;if(D){const lt=Fi[D];V=W1.clone(lt.uniforms)}else V=U.uniforms;return V}function j(U,D){let V;for(let lt=0,ot=g.length;lt<ot;lt++){const dt=g[lt];if(dt.cacheKey===D){V=dt,++V.usedTimes;break}}return V===void 0&&(V=new M2(r,D,U,c),g.push(V)),V}function I(U){if(--U.usedTimes===0){const D=g.indexOf(U);g[D]=g[g.length-1],g.pop(),U.destroy()}}function P(U){p.remove(U)}function q(){p.dispose()}return{getParameters:S,getProgramCacheKey:v,getUniforms:R,acquireProgram:j,releaseProgram:I,releaseShaderCache:P,programs:g,dispose:q}}function R2(){let r=new WeakMap;function t(d){return r.has(d)}function i(d){let h=r.get(d);return h===void 0&&(h={},r.set(d,h)),h}function s(d){r.delete(d)}function l(d,h,p){r.get(d)[h]=p}function c(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function C2(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ov(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function lv(){const r=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function d(_,y,M,b,A,S){let v=r[t];return v===void 0?(v={id:_.id,object:_,geometry:y,material:M,groupOrder:b,renderOrder:_.renderOrder,z:A,group:S},r[t]=v):(v.id=_.id,v.object=_,v.geometry=y,v.material=M,v.groupOrder=b,v.renderOrder=_.renderOrder,v.z=A,v.group=S),t++,v}function h(_,y,M,b,A,S){const v=d(_,y,M,b,A,S);M.transmission>0?s.push(v):M.transparent===!0?l.push(v):i.push(v)}function p(_,y,M,b,A,S){const v=d(_,y,M,b,A,S);M.transmission>0?s.unshift(v):M.transparent===!0?l.unshift(v):i.unshift(v)}function m(_,y){i.length>1&&i.sort(_||C2),s.length>1&&s.sort(y||ov),l.length>1&&l.sort(y||ov)}function g(){for(let _=t,y=r.length;_<y;_++){const M=r[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:h,unshift:p,finish:g,sort:m}}function w2(){let r=new WeakMap;function t(s,l){const c=r.get(s);let d;return c===void 0?(d=new lv,r.set(s,[d])):l>=c.length?(d=new lv,c.push(d)):d=c[l],d}function i(){r=new WeakMap}return{get:t,dispose:i}}function D2(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new J,color:new pe};break;case"SpotLight":i={position:new J,direction:new J,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new J,color:new pe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new J,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":i={color:new pe,position:new J,halfWidth:new J,halfHeight:new J};break}return r[t.id]=i,i}}}function U2(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let L2=0;function N2(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function O2(r){const t=new D2,i=U2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new J);const l=new J,c=new We,d=new We;function h(m){let g=0,_=0,y=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let M=0,b=0,A=0,S=0,v=0,O=0,N=0,R=0,j=0,I=0,P=0;m.sort(N2);for(let U=0,D=m.length;U<D;U++){const V=m[U],lt=V.color,ot=V.intensity,dt=V.distance,vt=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)g+=lt.r*ot,_+=lt.g*ot,y+=lt.b*ot;else if(V.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(V.sh.coefficients[B],ot);P++}else if(V.isDirectionalLight){const B=t.get(V);if(B.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const Q=V.shadow,K=i.get(V);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,s.directionalShadow[M]=K,s.directionalShadowMap[M]=vt,s.directionalShadowMatrix[M]=V.shadow.matrix,O++}s.directional[M]=B,M++}else if(V.isSpotLight){const B=t.get(V);B.position.setFromMatrixPosition(V.matrixWorld),B.color.copy(lt).multiplyScalar(ot),B.distance=dt,B.coneCos=Math.cos(V.angle),B.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),B.decay=V.decay,s.spot[A]=B;const Q=V.shadow;if(V.map&&(s.spotLightMap[j]=V.map,j++,Q.updateMatrices(V),V.castShadow&&I++),s.spotLightMatrix[A]=Q.matrix,V.castShadow){const K=i.get(V);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,s.spotShadow[A]=K,s.spotShadowMap[A]=vt,R++}A++}else if(V.isRectAreaLight){const B=t.get(V);B.color.copy(lt).multiplyScalar(ot),B.halfWidth.set(V.width*.5,0,0),B.halfHeight.set(0,V.height*.5,0),s.rectArea[S]=B,S++}else if(V.isPointLight){const B=t.get(V);if(B.color.copy(V.color).multiplyScalar(V.intensity),B.distance=V.distance,B.decay=V.decay,V.castShadow){const Q=V.shadow,K=i.get(V);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,K.shadowCameraNear=Q.camera.near,K.shadowCameraFar=Q.camera.far,s.pointShadow[b]=K,s.pointShadowMap[b]=vt,s.pointShadowMatrix[b]=V.shadow.matrix,N++}s.point[b]=B,b++}else if(V.isHemisphereLight){const B=t.get(V);B.skyColor.copy(V.color).multiplyScalar(ot),B.groundColor.copy(V.groundColor).multiplyScalar(ot),s.hemi[v]=B,v++}}S>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ot.LTC_FLOAT_1,s.rectAreaLTC2=Ot.LTC_FLOAT_2):(s.rectAreaLTC1=Ot.LTC_HALF_1,s.rectAreaLTC2=Ot.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=_,s.ambient[2]=y;const q=s.hash;(q.directionalLength!==M||q.pointLength!==b||q.spotLength!==A||q.rectAreaLength!==S||q.hemiLength!==v||q.numDirectionalShadows!==O||q.numPointShadows!==N||q.numSpotShadows!==R||q.numSpotMaps!==j||q.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=S,s.point.length=b,s.hemi.length=v,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=R+j-I,s.spotLightMap.length=j,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=P,q.directionalLength=M,q.pointLength=b,q.spotLength=A,q.rectAreaLength=S,q.hemiLength=v,q.numDirectionalShadows=O,q.numPointShadows=N,q.numSpotShadows=R,q.numSpotMaps=j,q.numLightProbes=P,s.version=L2++)}function p(m,g){let _=0,y=0,M=0,b=0,A=0;const S=g.matrixWorldInverse;for(let v=0,O=m.length;v<O;v++){const N=m[v];if(N.isDirectionalLight){const R=s.directional[_];R.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(l),R.direction.transformDirection(S),_++}else if(N.isSpotLight){const R=s.spot[M];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(S),R.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(l),R.direction.transformDirection(S),M++}else if(N.isRectAreaLight){const R=s.rectArea[b];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(S),d.identity(),c.copy(N.matrixWorld),c.premultiply(S),d.extractRotation(c),R.halfWidth.set(N.width*.5,0,0),R.halfHeight.set(0,N.height*.5,0),R.halfWidth.applyMatrix4(d),R.halfHeight.applyMatrix4(d),b++}else if(N.isPointLight){const R=s.point[y];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(S),y++}else if(N.isHemisphereLight){const R=s.hemi[A];R.direction.setFromMatrixPosition(N.matrixWorld),R.direction.transformDirection(S),A++}}}return{setup:h,setupView:p,state:s}}function cv(r){const t=new O2(r),i=[],s=[];function l(g){m.camera=g,i.length=0,s.length=0}function c(g){i.push(g)}function d(g){s.push(g)}function h(){t.setup(i)}function p(g){t.setupView(i,g)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:d}}function z2(r){let t=new WeakMap;function i(l,c=0){const d=t.get(l);let h;return d===void 0?(h=new cv(r),t.set(l,[h])):c>=d.length?(h=new cv(r),d.push(h)):h=d[c],h}function s(){t=new WeakMap}return{get:i,dispose:s}}const P2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I2=`uniform sampler2D shadow_pass;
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
}`;function B2(r,t,i){let s=new ap;const l=new he,c=new he,d=new nn,h=new ib({depthPacking:p1}),p=new ab,m={},g=i.maxTextureSize,_={[Ka]:Zn,[Zn]:Ka,[wi]:wi},y=new Qa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:P2,fragmentShader:I2}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const b=new Sn;b.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Bn(b,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pv;let v=this.type;this.render=function(I,P,q){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;const U=r.getRenderTarget(),D=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),lt=r.state;lt.setBlending(qa),lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const ot=v!==fa&&this.type===fa,dt=v===fa&&this.type!==fa;for(let vt=0,B=I.length;vt<B;vt++){const Q=I[vt],K=Q.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const Mt=K.getFrameExtents();if(l.multiply(Mt),c.copy(K.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/Mt.x),l.x=c.x*Mt.x,K.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/Mt.y),l.y=c.y*Mt.y,K.mapSize.y=c.y)),K.map===null||ot===!0||dt===!0){const z=this.type!==fa?{minFilter:Li,magFilter:Li}:{};K.map!==null&&K.map.dispose(),K.map=new Ns(l.x,l.y,z),K.map.texture.name=Q.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();const Tt=K.getViewportCount();for(let z=0;z<Tt;z++){const et=K.getViewport(z);d.set(c.x*et.x,c.y*et.y,c.x*et.z,c.y*et.w),lt.viewport(d),K.updateMatrices(Q,z),s=K.getFrustum(),R(P,q,K.camera,Q,this.type)}K.isPointLightShadow!==!0&&this.type===fa&&O(K,q),K.needsUpdate=!1}v=this.type,S.needsUpdate=!1,r.setRenderTarget(U,D,V)};function O(I,P){const q=t.update(A);y.defines.VSM_SAMPLES!==I.blurSamples&&(y.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ns(l.x,l.y)),y.uniforms.shadow_pass.value=I.map.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,r.setRenderTarget(I.mapPass),r.clear(),r.renderBufferDirect(P,null,q,y,A,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,r.setRenderTarget(I.map),r.clear(),r.renderBufferDirect(P,null,q,M,A,null)}function N(I,P,q,U){let D=null;const V=q.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(V!==void 0)D=V;else if(D=q.isPointLight===!0?p:h,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const lt=D.uuid,ot=P.uuid;let dt=m[lt];dt===void 0&&(dt={},m[lt]=dt);let vt=dt[ot];vt===void 0&&(vt=D.clone(),dt[ot]=vt,P.addEventListener("dispose",j)),D=vt}if(D.visible=P.visible,D.wireframe=P.wireframe,U===fa?D.side=P.shadowSide!==null?P.shadowSide:P.side:D.side=P.shadowSide!==null?P.shadowSide:_[P.side],D.alphaMap=P.alphaMap,D.alphaTest=P.alphaTest,D.map=P.map,D.clipShadows=P.clipShadows,D.clippingPlanes=P.clippingPlanes,D.clipIntersection=P.clipIntersection,D.displacementMap=P.displacementMap,D.displacementScale=P.displacementScale,D.displacementBias=P.displacementBias,D.wireframeLinewidth=P.wireframeLinewidth,D.linewidth=P.linewidth,q.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const lt=r.properties.get(D);lt.light=q}return D}function R(I,P,q,U,D){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&D===fa)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,I.matrixWorld);const ot=t.update(I),dt=I.material;if(Array.isArray(dt)){const vt=ot.groups;for(let B=0,Q=vt.length;B<Q;B++){const K=vt[B],Mt=dt[K.materialIndex];if(Mt&&Mt.visible){const Tt=N(I,Mt,U,D);I.onBeforeShadow(r,I,P,q,ot,Tt,K),r.renderBufferDirect(q,null,ot,Tt,I,K),I.onAfterShadow(r,I,P,q,ot,Tt,K)}}}else if(dt.visible){const vt=N(I,dt,U,D);I.onBeforeShadow(r,I,P,q,ot,vt,null),r.renderBufferDirect(q,null,ot,vt,I,null),I.onAfterShadow(r,I,P,q,ot,vt,null)}}const lt=I.children;for(let ot=0,dt=lt.length;ot<dt;ot++)R(lt[ot],P,q,U,D)}function j(I){I.target.removeEventListener("dispose",j);for(const q in m){const U=m[q],D=I.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}const F2={[ih]:ah,[sh]:lh,[rh]:ch,[zr]:oh,[ah]:ih,[lh]:sh,[ch]:rh,[oh]:zr};function H2(r,t){function i(){let X=!1;const wt=new nn;let ct=null;const xt=new nn(0,0,0,0);return{setMask:function(Dt){ct!==Dt&&!X&&(r.colorMask(Dt,Dt,Dt,Dt),ct=Dt)},setLocked:function(Dt){X=Dt},setClear:function(Dt,Lt,$t,Ke,hn){hn===!0&&(Dt*=Ke,Lt*=Ke,$t*=Ke),wt.set(Dt,Lt,$t,Ke),xt.equals(wt)===!1&&(r.clearColor(Dt,Lt,$t,Ke),xt.copy(wt))},reset:function(){X=!1,ct=null,xt.set(-1,0,0,0)}}}function s(){let X=!1,wt=!1,ct=null,xt=null,Dt=null;return{setReversed:function(Lt){if(wt!==Lt){const $t=t.get("EXT_clip_control");wt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Ke=Dt;Dt=null,this.setClear(Ke)}wt=Lt},getReversed:function(){return wt},setTest:function(Lt){Lt?yt(r.DEPTH_TEST):mt(r.DEPTH_TEST)},setMask:function(Lt){ct!==Lt&&!X&&(r.depthMask(Lt),ct=Lt)},setFunc:function(Lt){if(wt&&(Lt=F2[Lt]),xt!==Lt){switch(Lt){case ih:r.depthFunc(r.NEVER);break;case ah:r.depthFunc(r.ALWAYS);break;case sh:r.depthFunc(r.LESS);break;case zr:r.depthFunc(r.LEQUAL);break;case rh:r.depthFunc(r.EQUAL);break;case oh:r.depthFunc(r.GEQUAL);break;case lh:r.depthFunc(r.GREATER);break;case ch:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}xt=Lt}},setLocked:function(Lt){X=Lt},setClear:function(Lt){Dt!==Lt&&(wt&&(Lt=1-Lt),r.clearDepth(Lt),Dt=Lt)},reset:function(){X=!1,ct=null,xt=null,Dt=null,wt=!1}}}function l(){let X=!1,wt=null,ct=null,xt=null,Dt=null,Lt=null,$t=null,Ke=null,hn=null;return{setTest:function(we){X||(we?yt(r.STENCIL_TEST):mt(r.STENCIL_TEST))},setMask:function(we){wt!==we&&!X&&(r.stencilMask(we),wt=we)},setFunc:function(we,Mn,vi){(ct!==we||xt!==Mn||Dt!==vi)&&(r.stencilFunc(we,Mn,vi),ct=we,xt=Mn,Dt=vi)},setOp:function(we,Mn,vi){(Lt!==we||$t!==Mn||Ke!==vi)&&(r.stencilOp(we,Mn,vi),Lt=we,$t=Mn,Ke=vi)},setLocked:function(we){X=we},setClear:function(we){hn!==we&&(r.clearStencil(we),hn=we)},reset:function(){X=!1,wt=null,ct=null,xt=null,Dt=null,Lt=null,$t=null,Ke=null,hn=null}}}const c=new i,d=new s,h=new l,p=new WeakMap,m=new WeakMap;let g={},_={},y=new WeakMap,M=[],b=null,A=!1,S=null,v=null,O=null,N=null,R=null,j=null,I=null,P=new pe(0,0,0),q=0,U=!1,D=null,V=null,lt=null,ot=null,dt=null;const vt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Q=0;const K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),B=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),B=Q>=2);let Mt=null,Tt={};const z=r.getParameter(r.SCISSOR_BOX),et=r.getParameter(r.VIEWPORT),St=new nn().fromArray(z),Z=new nn().fromArray(et);function ft(X,wt,ct,xt){const Dt=new Uint8Array(4),Lt=r.createTexture();r.bindTexture(X,Lt),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<ct;$t++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(wt,0,r.RGBA,1,1,xt,0,r.RGBA,r.UNSIGNED_BYTE,Dt):r.texImage2D(wt+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Dt);return Lt}const bt={};bt[r.TEXTURE_2D]=ft(r.TEXTURE_2D,r.TEXTURE_2D,1),bt[r.TEXTURE_CUBE_MAP]=ft(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[r.TEXTURE_2D_ARRAY]=ft(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),bt[r.TEXTURE_3D]=ft(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),yt(r.DEPTH_TEST),d.setFunc(zr),ce(!1),ae(a_),yt(r.CULL_FACE),H(qa);function yt(X){g[X]!==!0&&(r.enable(X),g[X]=!0)}function mt(X){g[X]!==!1&&(r.disable(X),g[X]=!1)}function Rt(X,wt){return _[X]!==wt?(r.bindFramebuffer(X,wt),_[X]=wt,X===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=wt),X===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=wt),!0):!1}function Bt(X,wt){let ct=M,xt=!1;if(X){ct=y.get(wt),ct===void 0&&(ct=[],y.set(wt,ct));const Dt=X.textures;if(ct.length!==Dt.length||ct[0]!==r.COLOR_ATTACHMENT0){for(let Lt=0,$t=Dt.length;Lt<$t;Lt++)ct[Lt]=r.COLOR_ATTACHMENT0+Lt;ct.length=Dt.length,xt=!0}}else ct[0]!==r.BACK&&(ct[0]=r.BACK,xt=!0);xt&&r.drawBuffers(ct)}function Te(X){return b!==X?(r.useProgram(X),b=X,!0):!1}const Ce={[Rs]:r.FUNC_ADD,[VM]:r.FUNC_SUBTRACT,[GM]:r.FUNC_REVERSE_SUBTRACT};Ce[kM]=r.MIN,Ce[jM]=r.MAX;const re={[XM]:r.ZERO,[WM]:r.ONE,[qM]:r.SRC_COLOR,[eh]:r.SRC_ALPHA,[$M]:r.SRC_ALPHA_SATURATE,[QM]:r.DST_COLOR,[ZM]:r.DST_ALPHA,[YM]:r.ONE_MINUS_SRC_COLOR,[nh]:r.ONE_MINUS_SRC_ALPHA,[JM]:r.ONE_MINUS_DST_COLOR,[KM]:r.ONE_MINUS_DST_ALPHA,[t1]:r.CONSTANT_COLOR,[e1]:r.ONE_MINUS_CONSTANT_COLOR,[n1]:r.CONSTANT_ALPHA,[i1]:r.ONE_MINUS_CONSTANT_ALPHA};function H(X,wt,ct,xt,Dt,Lt,$t,Ke,hn,we){if(X===qa){A===!0&&(mt(r.BLEND),A=!1);return}if(A===!1&&(yt(r.BLEND),A=!0),X!==HM){if(X!==S||we!==U){if((v!==Rs||R!==Rs)&&(r.blendEquation(r.FUNC_ADD),v=Rs,R=Rs),we)switch(X){case Lr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case th:r.blendFunc(r.ONE,r.ONE);break;case s_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case r_:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Lr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case th:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case s_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case r_:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}O=null,N=null,j=null,I=null,P.set(0,0,0),q=0,S=X,U=we}return}Dt=Dt||wt,Lt=Lt||ct,$t=$t||xt,(wt!==v||Dt!==R)&&(r.blendEquationSeparate(Ce[wt],Ce[Dt]),v=wt,R=Dt),(ct!==O||xt!==N||Lt!==j||$t!==I)&&(r.blendFuncSeparate(re[ct],re[xt],re[Lt],re[$t]),O=ct,N=xt,j=Lt,I=$t),(Ke.equals(P)===!1||hn!==q)&&(r.blendColor(Ke.r,Ke.g,Ke.b,hn),P.copy(Ke),q=hn),S=X,U=!1}function rn(X,wt){X.side===wi?mt(r.CULL_FACE):yt(r.CULL_FACE);let ct=X.side===Zn;wt&&(ct=!ct),ce(ct),X.blending===Lr&&X.transparent===!1?H(qa):H(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),c.setMask(X.colorWrite);const xt=X.stencilWrite;h.setTest(xt),xt&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),De(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?yt(r.SAMPLE_ALPHA_TO_COVERAGE):mt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ce(X){D!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),D=X)}function ae(X){X!==IM?(yt(r.CULL_FACE),X!==V&&(X===a_?r.cullFace(r.BACK):X===BM?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):mt(r.CULL_FACE),V=X}function jt(X){X!==lt&&(B&&r.lineWidth(X),lt=X)}function De(X,wt,ct){X?(yt(r.POLYGON_OFFSET_FILL),(ot!==wt||dt!==ct)&&(r.polygonOffset(wt,ct),ot=wt,dt=ct)):mt(r.POLYGON_OFFSET_FILL)}function Gt(X){X?yt(r.SCISSOR_TEST):mt(r.SCISSOR_TEST)}function L(X){X===void 0&&(X=r.TEXTURE0+vt-1),Mt!==X&&(r.activeTexture(X),Mt=X)}function T(X,wt,ct){ct===void 0&&(Mt===null?ct=r.TEXTURE0+vt-1:ct=Mt);let xt=Tt[ct];xt===void 0&&(xt={type:void 0,texture:void 0},Tt[ct]=xt),(xt.type!==X||xt.texture!==wt)&&(Mt!==ct&&(r.activeTexture(ct),Mt=ct),r.bindTexture(X,wt||bt[X]),xt.type=X,xt.texture=wt)}function it(){const X=Tt[Mt];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ht(){try{r.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(){try{r.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{r.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{r.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{r.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ft(){try{r.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{r.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(){try{r.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ht(){try{r.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Kt(){try{r.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(X){St.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),St.copy(X))}function Pt(X){Z.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),Z.copy(X))}function Jt(X,wt){let ct=m.get(wt);ct===void 0&&(ct=new WeakMap,m.set(wt,ct));let xt=ct.get(X);xt===void 0&&(xt=r.getUniformBlockIndex(wt,X.name),ct.set(X,xt))}function oe(X,wt){const xt=m.get(wt).get(X);p.get(wt)!==xt&&(r.uniformBlockBinding(wt,xt,X.__bindingPointIndex),p.set(wt,xt))}function Be(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),d.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},Mt=null,Tt={},_={},y=new WeakMap,M=[],b=null,A=!1,S=null,v=null,O=null,N=null,R=null,j=null,I=null,P=new pe(0,0,0),q=0,U=!1,D=null,V=null,lt=null,ot=null,dt=null,St.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:yt,disable:mt,bindFramebuffer:Rt,drawBuffers:Bt,useProgram:Te,setBlending:H,setMaterial:rn,setFlipSided:ce,setCullFace:ae,setLineWidth:jt,setPolygonOffset:De,setScissorTest:Gt,activeTexture:L,bindTexture:T,unbindTexture:it,compressedTexImage2D:ht,compressedTexImage3D:Et,texImage2D:Ht,texImage3D:Kt,updateUBOMapping:Jt,uniformBlockBinding:oe,texStorage2D:_e,texStorage3D:Ct,texSubImage2D:gt,texSubImage3D:Xt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ft,scissor:Wt,viewport:Pt,reset:Be}}function V2(r,t,i,s,l,c,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new he,g=new WeakMap;let _;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,T){return M?new OffscreenCanvas(L,T):Qc("canvas")}function A(L,T,it){let ht=1;const Et=Gt(L);if((Et.width>it||Et.height>it)&&(ht=it/Math.max(Et.width,Et.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const gt=Math.floor(ht*Et.width),Xt=Math.floor(ht*Et.height);_===void 0&&(_=b(gt,Xt));const Ut=T?b(gt,Xt):_;return Ut.width=gt,Ut.height=Xt,Ut.getContext("2d").drawImage(L,0,0,gt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+gt+"x"+Xt+")."),Ut}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),L;return L}function S(L){return L.generateMipmaps}function v(L){r.generateMipmap(L)}function O(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(L,T,it,ht,Et=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt=T;if(T===r.RED&&(it===r.FLOAT&&(gt=r.R32F),it===r.HALF_FLOAT&&(gt=r.R16F),it===r.UNSIGNED_BYTE&&(gt=r.R8)),T===r.RED_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.R8UI),it===r.UNSIGNED_SHORT&&(gt=r.R16UI),it===r.UNSIGNED_INT&&(gt=r.R32UI),it===r.BYTE&&(gt=r.R8I),it===r.SHORT&&(gt=r.R16I),it===r.INT&&(gt=r.R32I)),T===r.RG&&(it===r.FLOAT&&(gt=r.RG32F),it===r.HALF_FLOAT&&(gt=r.RG16F),it===r.UNSIGNED_BYTE&&(gt=r.RG8)),T===r.RG_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.RG8UI),it===r.UNSIGNED_SHORT&&(gt=r.RG16UI),it===r.UNSIGNED_INT&&(gt=r.RG32UI),it===r.BYTE&&(gt=r.RG8I),it===r.SHORT&&(gt=r.RG16I),it===r.INT&&(gt=r.RG32I)),T===r.RGB_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.RGB8UI),it===r.UNSIGNED_SHORT&&(gt=r.RGB16UI),it===r.UNSIGNED_INT&&(gt=r.RGB32UI),it===r.BYTE&&(gt=r.RGB8I),it===r.SHORT&&(gt=r.RGB16I),it===r.INT&&(gt=r.RGB32I)),T===r.RGBA_INTEGER&&(it===r.UNSIGNED_BYTE&&(gt=r.RGBA8UI),it===r.UNSIGNED_SHORT&&(gt=r.RGBA16UI),it===r.UNSIGNED_INT&&(gt=r.RGBA32UI),it===r.BYTE&&(gt=r.RGBA8I),it===r.SHORT&&(gt=r.RGBA16I),it===r.INT&&(gt=r.RGBA32I)),T===r.RGB&&it===r.UNSIGNED_INT_5_9_9_9_REV&&(gt=r.RGB9_E5),T===r.RGBA){const Xt=Et?Zc:Oe.getTransfer(ht);it===r.FLOAT&&(gt=r.RGBA32F),it===r.HALF_FLOAT&&(gt=r.RGBA16F),it===r.UNSIGNED_BYTE&&(gt=Xt===ke?r.SRGB8_ALPHA8:r.RGBA8),it===r.UNSIGNED_SHORT_4_4_4_4&&(gt=r.RGBA4),it===r.UNSIGNED_SHORT_5_5_5_1&&(gt=r.RGB5_A1)}return(gt===r.R16F||gt===r.R32F||gt===r.RG16F||gt===r.RG32F||gt===r.RGBA16F||gt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function R(L,T){let it;return L?T===null||T===Ls||T===Br?it=r.DEPTH24_STENCIL8:T===da?it=r.DEPTH32F_STENCIL8:T===Zo&&(it=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ls||T===Br?it=r.DEPTH_COMPONENT24:T===da?it=r.DEPTH_COMPONENT32F:T===Zo&&(it=r.DEPTH_COMPONENT16),it}function j(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Li&&L.minFilter!==Di?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function I(L){const T=L.target;T.removeEventListener("dispose",I),q(T),T.isVideoTexture&&g.delete(T)}function P(L){const T=L.target;T.removeEventListener("dispose",P),D(T)}function q(L){const T=s.get(L);if(T.__webglInit===void 0)return;const it=L.source,ht=y.get(it);if(ht){const Et=ht[T.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&U(L),Object.keys(ht).length===0&&y.delete(it)}s.remove(L)}function U(L){const T=s.get(L);r.deleteTexture(T.__webglTexture);const it=L.source,ht=y.get(it);delete ht[T.__cacheKey],d.memory.textures--}function D(L){const T=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(T.__webglFramebuffer[ht]))for(let Et=0;Et<T.__webglFramebuffer[ht].length;Et++)r.deleteFramebuffer(T.__webglFramebuffer[ht][Et]);else r.deleteFramebuffer(T.__webglFramebuffer[ht]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ht])}else{if(Array.isArray(T.__webglFramebuffer))for(let ht=0;ht<T.__webglFramebuffer.length;ht++)r.deleteFramebuffer(T.__webglFramebuffer[ht]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ht=0;ht<T.__webglColorRenderbuffer.length;ht++)T.__webglColorRenderbuffer[ht]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ht]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const it=L.textures;for(let ht=0,Et=it.length;ht<Et;ht++){const gt=s.get(it[ht]);gt.__webglTexture&&(r.deleteTexture(gt.__webglTexture),d.memory.textures--),s.remove(it[ht])}s.remove(L)}let V=0;function lt(){V=0}function ot(){const L=V;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),V+=1,L}function dt(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function vt(L,T){const it=s.get(L);if(L.isVideoTexture&&jt(L),L.isRenderTargetTexture===!1&&L.version>0&&it.__version!==L.version){const ht=L.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(it,L,T);return}}i.bindTexture(r.TEXTURE_2D,it.__webglTexture,r.TEXTURE0+T)}function B(L,T){const it=s.get(L);if(L.version>0&&it.__version!==L.version){Z(it,L,T);return}i.bindTexture(r.TEXTURE_2D_ARRAY,it.__webglTexture,r.TEXTURE0+T)}function Q(L,T){const it=s.get(L);if(L.version>0&&it.__version!==L.version){Z(it,L,T);return}i.bindTexture(r.TEXTURE_3D,it.__webglTexture,r.TEXTURE0+T)}function K(L,T){const it=s.get(L);if(L.version>0&&it.__version!==L.version){ft(it,L,T);return}i.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture,r.TEXTURE0+T)}const Mt={[dh]:r.REPEAT,[ws]:r.CLAMP_TO_EDGE,[hh]:r.MIRRORED_REPEAT},Tt={[Li]:r.NEAREST,[d1]:r.NEAREST_MIPMAP_NEAREST,[dc]:r.NEAREST_MIPMAP_LINEAR,[Di]:r.LINEAR,[yd]:r.LINEAR_MIPMAP_NEAREST,[Ds]:r.LINEAR_MIPMAP_LINEAR},z={[g1]:r.NEVER,[M1]:r.ALWAYS,[_1]:r.LESS,[Cv]:r.LEQUAL,[v1]:r.EQUAL,[S1]:r.GEQUAL,[x1]:r.GREATER,[y1]:r.NOTEQUAL};function et(L,T){if(T.type===da&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Di||T.magFilter===yd||T.magFilter===dc||T.magFilter===Ds||T.minFilter===Di||T.minFilter===yd||T.minFilter===dc||T.minFilter===Ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,Mt[T.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Mt[T.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Mt[T.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,Tt[T.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,Tt[T.minFilter]),T.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,z[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Li||T.minFilter!==dc&&T.minFilter!==Ds||T.type===da&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function St(L,T){let it=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",I));const ht=T.source;let Et=y.get(ht);Et===void 0&&(Et={},y.set(ht,Et));const gt=dt(T);if(gt!==L.__cacheKey){Et[gt]===void 0&&(Et[gt]={texture:r.createTexture(),usedTimes:0},d.memory.textures++,it=!0),Et[gt].usedTimes++;const Xt=Et[L.__cacheKey];Xt!==void 0&&(Et[L.__cacheKey].usedTimes--,Xt.usedTimes===0&&U(T)),L.__cacheKey=gt,L.__webglTexture=Et[gt].texture}return it}function Z(L,T,it){let ht=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ht=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ht=r.TEXTURE_3D);const Et=St(L,T),gt=T.source;i.bindTexture(ht,L.__webglTexture,r.TEXTURE0+it);const Xt=s.get(gt);if(gt.version!==Xt.__version||Et===!0){i.activeTexture(r.TEXTURE0+it);const Ut=Oe.getPrimaries(Oe.workingColorSpace),Ft=T.colorSpace===Xa?null:Oe.getPrimaries(T.colorSpace),_e=T.colorSpace===Xa||Ut===Ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ct=A(T.image,!1,l.maxTextureSize);Ct=De(T,Ct);const Ht=c.convert(T.format,T.colorSpace),Kt=c.convert(T.type);let Wt=N(T.internalFormat,Ht,Kt,T.colorSpace,T.isVideoTexture);et(ht,T);let Pt;const Jt=T.mipmaps,oe=T.isVideoTexture!==!0,Be=Xt.__version===void 0||Et===!0,X=gt.dataReady,wt=j(T,Ct);if(T.isDepthTexture)Wt=R(T.format===Fr,T.type),Be&&(oe?i.texStorage2D(r.TEXTURE_2D,1,Wt,Ct.width,Ct.height):i.texImage2D(r.TEXTURE_2D,0,Wt,Ct.width,Ct.height,0,Ht,Kt,null));else if(T.isDataTexture)if(Jt.length>0){oe&&Be&&i.texStorage2D(r.TEXTURE_2D,wt,Wt,Jt[0].width,Jt[0].height);for(let ct=0,xt=Jt.length;ct<xt;ct++)Pt=Jt[ct],oe?X&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Pt.width,Pt.height,Ht,Kt,Pt.data):i.texImage2D(r.TEXTURE_2D,ct,Wt,Pt.width,Pt.height,0,Ht,Kt,Pt.data);T.generateMipmaps=!1}else oe?(Be&&i.texStorage2D(r.TEXTURE_2D,wt,Wt,Ct.width,Ct.height),X&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Ct.width,Ct.height,Ht,Kt,Ct.data)):i.texImage2D(r.TEXTURE_2D,0,Wt,Ct.width,Ct.height,0,Ht,Kt,Ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&Be&&i.texStorage3D(r.TEXTURE_2D_ARRAY,wt,Wt,Jt[0].width,Jt[0].height,Ct.depth);for(let ct=0,xt=Jt.length;ct<xt;ct++)if(Pt=Jt[ct],T.format!==Ui)if(Ht!==null)if(oe){if(X)if(T.layerUpdates.size>0){const Dt=F_(Pt.width,Pt.height,T.format,T.type);for(const Lt of T.layerUpdates){const $t=Pt.data.subarray(Lt*Dt/Pt.data.BYTES_PER_ELEMENT,(Lt+1)*Dt/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,Lt,Pt.width,Pt.height,1,Ht,$t)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Pt.width,Pt.height,Ct.depth,Ht,Pt.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,Wt,Pt.width,Pt.height,Ct.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?X&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Pt.width,Pt.height,Ct.depth,Ht,Kt,Pt.data):i.texImage3D(r.TEXTURE_2D_ARRAY,ct,Wt,Pt.width,Pt.height,Ct.depth,0,Ht,Kt,Pt.data)}else{oe&&Be&&i.texStorage2D(r.TEXTURE_2D,wt,Wt,Jt[0].width,Jt[0].height);for(let ct=0,xt=Jt.length;ct<xt;ct++)Pt=Jt[ct],T.format!==Ui?Ht!==null?oe?X&&i.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,Pt.width,Pt.height,Ht,Pt.data):i.compressedTexImage2D(r.TEXTURE_2D,ct,Wt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?X&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Pt.width,Pt.height,Ht,Kt,Pt.data):i.texImage2D(r.TEXTURE_2D,ct,Wt,Pt.width,Pt.height,0,Ht,Kt,Pt.data)}else if(T.isDataArrayTexture)if(oe){if(Be&&i.texStorage3D(r.TEXTURE_2D_ARRAY,wt,Wt,Ct.width,Ct.height,Ct.depth),X)if(T.layerUpdates.size>0){const ct=F_(Ct.width,Ct.height,T.format,T.type);for(const xt of T.layerUpdates){const Dt=Ct.data.subarray(xt*ct/Ct.data.BYTES_PER_ELEMENT,(xt+1)*ct/Ct.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,xt,Ct.width,Ct.height,1,Ht,Kt,Dt)}T.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Ht,Kt,Ct.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,Wt,Ct.width,Ct.height,Ct.depth,0,Ht,Kt,Ct.data);else if(T.isData3DTexture)oe?(Be&&i.texStorage3D(r.TEXTURE_3D,wt,Wt,Ct.width,Ct.height,Ct.depth),X&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Ht,Kt,Ct.data)):i.texImage3D(r.TEXTURE_3D,0,Wt,Ct.width,Ct.height,Ct.depth,0,Ht,Kt,Ct.data);else if(T.isFramebufferTexture){if(Be)if(oe)i.texStorage2D(r.TEXTURE_2D,wt,Wt,Ct.width,Ct.height);else{let ct=Ct.width,xt=Ct.height;for(let Dt=0;Dt<wt;Dt++)i.texImage2D(r.TEXTURE_2D,Dt,Wt,ct,xt,0,Ht,Kt,null),ct>>=1,xt>>=1}}else if(Jt.length>0){if(oe&&Be){const ct=Gt(Jt[0]);i.texStorage2D(r.TEXTURE_2D,wt,Wt,ct.width,ct.height)}for(let ct=0,xt=Jt.length;ct<xt;ct++)Pt=Jt[ct],oe?X&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Ht,Kt,Pt):i.texImage2D(r.TEXTURE_2D,ct,Wt,Ht,Kt,Pt);T.generateMipmaps=!1}else if(oe){if(Be){const ct=Gt(Ct);i.texStorage2D(r.TEXTURE_2D,wt,Wt,ct.width,ct.height)}X&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Ht,Kt,Ct)}else i.texImage2D(r.TEXTURE_2D,0,Wt,Ht,Kt,Ct);S(T)&&v(ht),Xt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ft(L,T,it){if(T.image.length!==6)return;const ht=St(L,T),Et=T.source;i.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+it);const gt=s.get(Et);if(Et.version!==gt.__version||ht===!0){i.activeTexture(r.TEXTURE0+it);const Xt=Oe.getPrimaries(Oe.workingColorSpace),Ut=T.colorSpace===Xa?null:Oe.getPrimaries(T.colorSpace),Ft=T.colorSpace===Xa||Xt===Ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const _e=T.isCompressedTexture||T.image[0].isCompressedTexture,Ct=T.image[0]&&T.image[0].isDataTexture,Ht=[];for(let xt=0;xt<6;xt++)!_e&&!Ct?Ht[xt]=A(T.image[xt],!0,l.maxCubemapSize):Ht[xt]=Ct?T.image[xt].image:T.image[xt],Ht[xt]=De(T,Ht[xt]);const Kt=Ht[0],Wt=c.convert(T.format,T.colorSpace),Pt=c.convert(T.type),Jt=N(T.internalFormat,Wt,Pt,T.colorSpace),oe=T.isVideoTexture!==!0,Be=gt.__version===void 0||ht===!0,X=Et.dataReady;let wt=j(T,Kt);et(r.TEXTURE_CUBE_MAP,T);let ct;if(_e){oe&&Be&&i.texStorage2D(r.TEXTURE_CUBE_MAP,wt,Jt,Kt.width,Kt.height);for(let xt=0;xt<6;xt++){ct=Ht[xt].mipmaps;for(let Dt=0;Dt<ct.length;Dt++){const Lt=ct[Dt];T.format!==Ui?Wt!==null?oe?X&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,0,0,Lt.width,Lt.height,Wt,Lt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,Jt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?X&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,0,0,Lt.width,Lt.height,Wt,Pt,Lt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt,Jt,Lt.width,Lt.height,0,Wt,Pt,Lt.data)}}}else{if(ct=T.mipmaps,oe&&Be){ct.length>0&&wt++;const xt=Gt(Ht[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,wt,Jt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Ct){oe?X&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Ht[xt].width,Ht[xt].height,Wt,Pt,Ht[xt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Jt,Ht[xt].width,Ht[xt].height,0,Wt,Pt,Ht[xt].data);for(let Dt=0;Dt<ct.length;Dt++){const $t=ct[Dt].image[xt].image;oe?X&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,0,0,$t.width,$t.height,Wt,Pt,$t.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,Jt,$t.width,$t.height,0,Wt,Pt,$t.data)}}else{oe?X&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Wt,Pt,Ht[xt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Jt,Wt,Pt,Ht[xt]);for(let Dt=0;Dt<ct.length;Dt++){const Lt=ct[Dt];oe?X&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,0,0,Wt,Pt,Lt.image[xt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt+1,Jt,Wt,Pt,Lt.image[xt])}}}S(T)&&v(r.TEXTURE_CUBE_MAP),gt.__version=Et.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function bt(L,T,it,ht,Et,gt){const Xt=c.convert(it.format,it.colorSpace),Ut=c.convert(it.type),Ft=N(it.internalFormat,Xt,Ut,it.colorSpace),_e=s.get(T),Ct=s.get(it);if(Ct.__renderTarget=T,!_e.__hasExternalTextures){const Ht=Math.max(1,T.width>>gt),Kt=Math.max(1,T.height>>gt);Et===r.TEXTURE_3D||Et===r.TEXTURE_2D_ARRAY?i.texImage3D(Et,gt,Ft,Ht,Kt,T.depth,0,Xt,Ut,null):i.texImage2D(Et,gt,Ft,Ht,Kt,0,Xt,Ut,null)}i.bindFramebuffer(r.FRAMEBUFFER,L),ae(T)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,Et,Ct.__webglTexture,0,ce(T)):(Et===r.TEXTURE_2D||Et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ht,Et,Ct.__webglTexture,gt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function yt(L,T,it){if(r.bindRenderbuffer(r.RENDERBUFFER,L),T.depthBuffer){const ht=T.depthTexture,Et=ht&&ht.isDepthTexture?ht.type:null,gt=R(T.stencilBuffer,Et),Xt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=ce(T);ae(T)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut,gt,T.width,T.height):it?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,gt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,gt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Xt,r.RENDERBUFFER,L)}else{const ht=T.textures;for(let Et=0;Et<ht.length;Et++){const gt=ht[Et],Xt=c.convert(gt.format,gt.colorSpace),Ut=c.convert(gt.type),Ft=N(gt.internalFormat,Xt,Ut,gt.colorSpace),_e=ce(T);it&&ae(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,_e,Ft,T.width,T.height):ae(T)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_e,Ft,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Ft,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function mt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=s.get(T.depthTexture);ht.__renderTarget=T,(!ht.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),vt(T.depthTexture,0);const Et=ht.__webglTexture,gt=ce(T);if(T.depthTexture.format===Nr)ae(T)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Et,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Et,0);else if(T.depthTexture.format===Fr)ae(T)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Et,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function Rt(L){const T=s.get(L),it=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const ht=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ht){const Et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ht.removeEventListener("dispose",Et)};ht.addEventListener("dispose",Et),T.__depthDisposeCallback=Et}T.__boundDepthTexture=ht}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");mt(T.__webglFramebuffer,L)}else if(it){T.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ht]),T.__webglDepthbuffer[ht]===void 0)T.__webglDepthbuffer[ht]=r.createRenderbuffer(),yt(T.__webglDepthbuffer[ht],L,!1);else{const Et=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[ht];r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Et,r.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),yt(T.__webglDepthbuffer,L,!1);else{const ht=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Et),r.framebufferRenderbuffer(r.FRAMEBUFFER,ht,r.RENDERBUFFER,Et)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function Bt(L,T,it){const ht=s.get(L);T!==void 0&&bt(ht.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),it!==void 0&&Rt(L)}function Te(L){const T=L.texture,it=s.get(L),ht=s.get(T);L.addEventListener("dispose",P);const Et=L.textures,gt=L.isWebGLCubeRenderTarget===!0,Xt=Et.length>1;if(Xt||(ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture()),ht.__version=T.version,d.memory.textures++),gt){it.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer[Ut]=[];for(let Ft=0;Ft<T.mipmaps.length;Ft++)it.__webglFramebuffer[Ut][Ft]=r.createFramebuffer()}else it.__webglFramebuffer[Ut]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ut=0;Ut<T.mipmaps.length;Ut++)it.__webglFramebuffer[Ut]=r.createFramebuffer()}else it.__webglFramebuffer=r.createFramebuffer();if(Xt)for(let Ut=0,Ft=Et.length;Ut<Ft;Ut++){const _e=s.get(Et[Ut]);_e.__webglTexture===void 0&&(_e.__webglTexture=r.createTexture(),d.memory.textures++)}if(L.samples>0&&ae(L)===!1){it.__webglMultisampledFramebuffer=r.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Et.length;Ut++){const Ft=Et[Ut];it.__webglColorRenderbuffer[Ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,it.__webglColorRenderbuffer[Ut]);const _e=c.convert(Ft.format,Ft.colorSpace),Ct=c.convert(Ft.type),Ht=N(Ft.internalFormat,_e,Ct,Ft.colorSpace,L.isXRRenderTarget===!0),Kt=ce(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Kt,Ht,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,it.__webglColorRenderbuffer[Ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(it.__webglDepthRenderbuffer=r.createRenderbuffer(),yt(it.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(gt){i.bindTexture(r.TEXTURE_CUBE_MAP,ht.__webglTexture),et(r.TEXTURE_CUBE_MAP,T);for(let Ut=0;Ut<6;Ut++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)bt(it.__webglFramebuffer[Ut][Ft],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Ft);else bt(it.__webglFramebuffer[Ut],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);S(T)&&v(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Ut=0,Ft=Et.length;Ut<Ft;Ut++){const _e=Et[Ut],Ct=s.get(_e);i.bindTexture(r.TEXTURE_2D,Ct.__webglTexture),et(r.TEXTURE_2D,_e),bt(it.__webglFramebuffer,L,_e,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,0),S(_e)&&v(r.TEXTURE_2D)}i.unbindTexture()}else{let Ut=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ut=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Ut,ht.__webglTexture),et(Ut,T),T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)bt(it.__webglFramebuffer[Ft],L,T,r.COLOR_ATTACHMENT0,Ut,Ft);else bt(it.__webglFramebuffer,L,T,r.COLOR_ATTACHMENT0,Ut,0);S(T)&&v(Ut),i.unbindTexture()}L.depthBuffer&&Rt(L)}function Ce(L){const T=L.textures;for(let it=0,ht=T.length;it<ht;it++){const Et=T[it];if(S(Et)){const gt=O(L),Xt=s.get(Et).__webglTexture;i.bindTexture(gt,Xt),v(gt),i.unbindTexture()}}}const re=[],H=[];function rn(L){if(L.samples>0){if(ae(L)===!1){const T=L.textures,it=L.width,ht=L.height;let Et=r.COLOR_BUFFER_BIT;const gt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Xt=s.get(L),Ut=T.length>1;if(Ut)for(let Ft=0;Ft<T.length;Ft++)i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Ft=0;Ft<T.length;Ft++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Et|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Et|=r.STENCIL_BUFFER_BIT)),Ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Xt.__webglColorRenderbuffer[Ft]);const _e=s.get(T[Ft]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,_e,0)}r.blitFramebuffer(0,0,it,ht,0,0,it,ht,Et,r.NEAREST),p===!0&&(re.length=0,H.length=0,re.push(r.COLOR_ATTACHMENT0+Ft),L.depthBuffer&&L.resolveDepthBuffer===!1&&(re.push(gt),H.push(gt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,H)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ut)for(let Ft=0;Ft<T.length;Ft++){i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.RENDERBUFFER,Xt.__webglColorRenderbuffer[Ft]);const _e=s.get(T[Ft]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ft,r.TEXTURE_2D,_e,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const T=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function ce(L){return Math.min(l.maxSamples,L.samples)}function ae(L){const T=s.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function jt(L){const T=d.render.frame;g.get(L)!==T&&(g.set(L,T),L.update())}function De(L,T){const it=L.colorSpace,ht=L.format,Et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||it!==Hr&&it!==Xa&&(Oe.getTransfer(it)===ke?(ht!==Ui||Et!==ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),T}function Gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=ot,this.resetTextureUnits=lt,this.setTexture2D=vt,this.setTexture2DArray=B,this.setTexture3D=Q,this.setTextureCube=K,this.rebindTextures=Bt,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ae}function G2(r,t){function i(s,l=Xa){let c;const d=Oe.getTransfer(l);if(s===ma)return r.UNSIGNED_BYTE;if(s===Kh)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Qh)return r.UNSIGNED_SHORT_5_5_5_1;if(s===xv)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===_v)return r.BYTE;if(s===vv)return r.SHORT;if(s===Zo)return r.UNSIGNED_SHORT;if(s===Zh)return r.INT;if(s===Ls)return r.UNSIGNED_INT;if(s===da)return r.FLOAT;if(s===Ko)return r.HALF_FLOAT;if(s===yv)return r.ALPHA;if(s===Sv)return r.RGB;if(s===Ui)return r.RGBA;if(s===Mv)return r.LUMINANCE;if(s===bv)return r.LUMINANCE_ALPHA;if(s===Nr)return r.DEPTH_COMPONENT;if(s===Fr)return r.DEPTH_STENCIL;if(s===Ev)return r.RED;if(s===Jh)return r.RED_INTEGER;if(s===Tv)return r.RG;if(s===$h)return r.RG_INTEGER;if(s===tp)return r.RGBA_INTEGER;if(s===Vc||s===Gc||s===kc||s===jc)if(d===ke)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Vc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Gc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===kc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===jc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Vc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Gc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===kc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===jc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ph||s===mh||s===gh||s===_h)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===ph)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===mh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===gh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===_h)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===vh||s===xh||s===yh)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===vh||s===xh)return d===ke?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===yh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Sh||s===Mh||s===bh||s===Eh||s===Th||s===Ah||s===Rh||s===Ch||s===wh||s===Dh||s===Uh||s===Lh||s===Nh||s===Oh)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Sh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Mh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===bh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Eh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Th)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ah)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Rh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ch)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===wh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Dh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Uh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Lh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Nh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Oh)return d===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Xc||s===zh||s===Ph)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Xc)return d===ke?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===zh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ph)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Av||s===Ih||s===Bh||s===Fh)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Xc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Ih)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Bh)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Fh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Br?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const k2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j2=`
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

}`;class X2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new Hn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Qa({vertexShader:k2,fragmentShader:j2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Bn(new el(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W2 extends Gr{constructor(t,i){super();const s=this;let l=null,c=1,d=null,h="local-floor",p=1,m=null,g=null,_=null,y=null,M=null,b=null;const A=new X2,S=i.getContextAttributes();let v=null,O=null;const N=[],R=[],j=new he;let I=null;const P=new gi;P.viewport=new nn;const q=new gi;q.viewport=new nn;const U=[P,q],D=new fb;let V=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=N[Z];return ft===void 0&&(ft=new Gd,N[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=N[Z];return ft===void 0&&(ft=new Gd,N[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=N[Z];return ft===void 0&&(ft=new Gd,N[Z]=ft),ft.getHandSpace()};function ot(Z){const ft=R.indexOf(Z.inputSource);if(ft===-1)return;const bt=N[ft];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,m||d),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function dt(){l.removeEventListener("select",ot),l.removeEventListener("selectstart",ot),l.removeEventListener("selectend",ot),l.removeEventListener("squeeze",ot),l.removeEventListener("squeezestart",ot),l.removeEventListener("squeezeend",ot),l.removeEventListener("end",dt),l.removeEventListener("inputsourceschange",vt);for(let Z=0;Z<N.length;Z++){const ft=R[Z];ft!==null&&(R[Z]=null,N[Z].disconnect(ft))}V=null,lt=null,A.reset(),t.setRenderTarget(v),M=null,y=null,_=null,l=null,O=null,St.stop(),s.isPresenting=!1,t.setPixelRatio(I),t.setSize(j.width,j.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){c=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){h=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(Z){m=Z},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return _},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(Z){if(l=Z,l!==null){if(v=t.getRenderTarget(),l.addEventListener("select",ot),l.addEventListener("selectstart",ot),l.addEventListener("selectend",ot),l.addEventListener("squeeze",ot),l.addEventListener("squeezestart",ot),l.addEventListener("squeezeend",ot),l.addEventListener("end",dt),l.addEventListener("inputsourceschange",vt),S.xrCompatible!==!0&&await i.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(j),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,yt=null,mt=null;S.depth&&(mt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,bt=S.stencil?Fr:Nr,yt=S.stencil?Br:Ls);const Rt={colorFormat:i.RGBA8,depthFormat:mt,scaleFactor:c};_=new XRWebGLBinding(l,i),y=_.createProjectionLayer(Rt),l.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),O=new Ns(y.textureWidth,y.textureHeight,{format:Ui,type:ma,depthTexture:new Fv(y.textureWidth,y.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const bt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,bt),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new Ns(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:ma,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),St.setContext(l),St.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function vt(Z){for(let ft=0;ft<Z.removed.length;ft++){const bt=Z.removed[ft],yt=R.indexOf(bt);yt>=0&&(R[yt]=null,N[yt].disconnect(bt))}for(let ft=0;ft<Z.added.length;ft++){const bt=Z.added[ft];let yt=R.indexOf(bt);if(yt===-1){for(let Rt=0;Rt<N.length;Rt++)if(Rt>=R.length){R.push(bt),yt=Rt;break}else if(R[Rt]===null){R[Rt]=bt,yt=Rt;break}if(yt===-1)break}const mt=N[yt];mt&&mt.connect(bt)}}const B=new J,Q=new J;function K(Z,ft,bt){B.setFromMatrixPosition(ft.matrixWorld),Q.setFromMatrixPosition(bt.matrixWorld);const yt=B.distanceTo(Q),mt=ft.projectionMatrix.elements,Rt=bt.projectionMatrix.elements,Bt=mt[14]/(mt[10]-1),Te=mt[14]/(mt[10]+1),Ce=(mt[9]+1)/mt[5],re=(mt[9]-1)/mt[5],H=(mt[8]-1)/mt[0],rn=(Rt[8]+1)/Rt[0],ce=Bt*H,ae=Bt*rn,jt=yt/(-H+rn),De=jt*-H;if(ft.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(De),Z.translateZ(jt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),mt[10]===-1)Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{const Gt=Bt+jt,L=Te+jt,T=ce-De,it=ae+(yt-De),ht=Ce*Te/L*Gt,Et=re*Te/L*Gt;Z.projectionMatrix.makePerspective(T,it,ht,Et,Gt,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Mt(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(l===null)return;let ft=Z.near,bt=Z.far;A.texture!==null&&(A.depthNear>0&&(ft=A.depthNear),A.depthFar>0&&(bt=A.depthFar)),D.near=q.near=P.near=ft,D.far=q.far=P.far=bt,(V!==D.near||lt!==D.far)&&(l.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,lt=D.far),P.layers.mask=Z.layers.mask|2,q.layers.mask=Z.layers.mask|4,D.layers.mask=P.layers.mask|q.layers.mask;const yt=Z.parent,mt=D.cameras;Mt(D,yt);for(let Rt=0;Rt<mt.length;Rt++)Mt(mt[Rt],yt);mt.length===2?K(D,P,q):D.projectionMatrix.copy(P.projectionMatrix),Tt(Z,D,yt)};function Tt(Z,ft,bt){bt===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Vh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(y===null&&M===null))return p},this.setFoveation=function(Z){p=Z,y!==null&&(y.fixedFoveation=Z),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Z)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(D)};let z=null;function et(Z,ft){if(g=ft.getViewerPose(m||d),b=ft,g!==null){const bt=g.views;M!==null&&(t.setRenderTargetFramebuffer(O,M.framebuffer),t.setRenderTarget(O));let yt=!1;bt.length!==D.cameras.length&&(D.cameras.length=0,yt=!0);for(let Bt=0;Bt<bt.length;Bt++){const Te=bt[Bt];let Ce=null;if(M!==null)Ce=M.getViewport(Te);else{const H=_.getViewSubImage(y,Te);Ce=H.viewport,Bt===0&&(t.setRenderTargetTextures(O,H.colorTexture,y.ignoreDepthValues?void 0:H.depthStencilTexture),t.setRenderTarget(O))}let re=U[Bt];re===void 0&&(re=new gi,re.layers.enable(Bt),re.viewport=new nn,U[Bt]=re),re.matrix.fromArray(Te.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Te.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Bt===0&&(D.matrix.copy(re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),yt===!0&&D.cameras.push(re)}const mt=l.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&_){const Bt=_.getDepthInformation(bt[0]);Bt&&Bt.isValid&&Bt.texture&&A.init(t,Bt,l.renderState)}}for(let bt=0;bt<N.length;bt++){const yt=R[bt],mt=N[bt];yt!==null&&mt!==void 0&&mt.update(yt,ft,m||d)}z&&z(Z,ft),ft.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ft}),b=null}const St=new Vv;St.setAnimationLoop(et),this.setAnimationLoop=function(Z){z=Z},this.dispose=function(){}}}const bs=new Vi,q2=new We;function Y2(r,t){function i(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function s(S,v){v.color.getRGB(S.fogColor.value,Ov(r)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function l(S,v,O,N,R){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(S,v):v.isMeshToonMaterial?(c(S,v),_(S,v)):v.isMeshPhongMaterial?(c(S,v),g(S,v)):v.isMeshStandardMaterial?(c(S,v),y(S,v),v.isMeshPhysicalMaterial&&M(S,v,R)):v.isMeshMatcapMaterial?(c(S,v),b(S,v)):v.isMeshDepthMaterial?c(S,v):v.isMeshDistanceMaterial?(c(S,v),A(S,v)):v.isMeshNormalMaterial?c(S,v):v.isLineBasicMaterial?(d(S,v),v.isLineDashedMaterial&&h(S,v)):v.isPointsMaterial?p(S,v,O,N):v.isSpriteMaterial?m(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,i(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,i(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===Zn&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,i(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===Zn&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,i(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,i(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);const O=t.get(v),N=O.envMap,R=O.envMapRotation;N&&(S.envMap.value=N,bs.copy(R),bs.x*=-1,bs.y*=-1,bs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),S.envMapRotation.value.setFromMatrix4(q2.makeRotationFromEuler(bs)),S.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,S.aoMapTransform))}function d(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,i(v.map,S.mapTransform))}function h(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function p(S,v,O,N){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*O,S.scale.value=N*.5,v.map&&(S.map.value=v.map,i(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function m(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,i(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function g(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function _(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function y(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function M(S,v,O){S.ior.value=v.ior,v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Zn&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=O.texture,S.transmissionSamplerSize.value.set(O.width,O.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,v){v.matcap&&(S.matcap.value=v.matcap)}function A(S,v){const O=t.get(v).light;S.referencePosition.value.setFromMatrixPosition(O.matrixWorld),S.nearDistance.value=O.shadow.camera.near,S.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Z2(r,t,i,s){let l={},c={},d=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,N){const R=N.program;s.uniformBlockBinding(O,R)}function m(O,N){let R=l[O.id];R===void 0&&(b(O),R=g(O),l[O.id]=R,O.addEventListener("dispose",S));const j=N.program;s.updateUBOMapping(O,j);const I=t.render.frame;c[O.id]!==I&&(y(O),c[O.id]=I)}function g(O){const N=_();O.__bindingPointIndex=N;const R=r.createBuffer(),j=O.__size,I=O.usage;return r.bindBuffer(r.UNIFORM_BUFFER,R),r.bufferData(r.UNIFORM_BUFFER,j,I),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,N,R),R}function _(){for(let O=0;O<h;O++)if(d.indexOf(O)===-1)return d.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(O){const N=l[O.id],R=O.uniforms,j=O.__cache;r.bindBuffer(r.UNIFORM_BUFFER,N);for(let I=0,P=R.length;I<P;I++){const q=Array.isArray(R[I])?R[I]:[R[I]];for(let U=0,D=q.length;U<D;U++){const V=q[U];if(M(V,I,U,j)===!0){const lt=V.__offset,ot=Array.isArray(V.value)?V.value:[V.value];let dt=0;for(let vt=0;vt<ot.length;vt++){const B=ot[vt],Q=A(B);typeof B=="number"||typeof B=="boolean"?(V.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,lt+dt,V.__data)):B.isMatrix3?(V.__data[0]=B.elements[0],V.__data[1]=B.elements[1],V.__data[2]=B.elements[2],V.__data[3]=0,V.__data[4]=B.elements[3],V.__data[5]=B.elements[4],V.__data[6]=B.elements[5],V.__data[7]=0,V.__data[8]=B.elements[6],V.__data[9]=B.elements[7],V.__data[10]=B.elements[8],V.__data[11]=0):(B.toArray(V.__data,dt),dt+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,lt,V.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(O,N,R,j){const I=O.value,P=N+"_"+R;if(j[P]===void 0)return typeof I=="number"||typeof I=="boolean"?j[P]=I:j[P]=I.clone(),!0;{const q=j[P];if(typeof I=="number"||typeof I=="boolean"){if(q!==I)return j[P]=I,!0}else if(q.equals(I)===!1)return q.copy(I),!0}return!1}function b(O){const N=O.uniforms;let R=0;const j=16;for(let P=0,q=N.length;P<q;P++){const U=Array.isArray(N[P])?N[P]:[N[P]];for(let D=0,V=U.length;D<V;D++){const lt=U[D],ot=Array.isArray(lt.value)?lt.value:[lt.value];for(let dt=0,vt=ot.length;dt<vt;dt++){const B=ot[dt],Q=A(B),K=R%j,Mt=K%Q.boundary,Tt=K+Mt;R+=Mt,Tt!==0&&j-Tt<Q.storage&&(R+=j-Tt),lt.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=R,R+=Q.storage}}}const I=R%j;return I>0&&(R+=j-I),O.__size=R,O.__cache={},this}function A(O){const N={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(N.boundary=4,N.storage=4):O.isVector2?(N.boundary=8,N.storage=8):O.isVector3||O.isColor?(N.boundary=16,N.storage=12):O.isVector4?(N.boundary=16,N.storage=16):O.isMatrix3?(N.boundary=48,N.storage=48):O.isMatrix4?(N.boundary=64,N.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),N}function S(O){const N=O.target;N.removeEventListener("dispose",S);const R=d.indexOf(N.__bindingPointIndex);d.splice(R,1),r.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function v(){for(const O in l)r.deleteBuffer(l[O]);d=[],l={},c={}}return{bind:p,update:m,dispose:v}}class K2{constructor(t={}){const{canvas:i=E1(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:y=!1}=t;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const b=new Uint32Array(4),A=new Int32Array(4);let S=null,v=null;const O=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mi,this.toneMapping=Ya,this.toneMappingExposure=1;const R=this;let j=!1,I=0,P=0,q=null,U=-1,D=null;const V=new nn,lt=new nn;let ot=null;const dt=new pe(0);let vt=0,B=i.width,Q=i.height,K=1,Mt=null,Tt=null;const z=new nn(0,0,B,Q),et=new nn(0,0,B,Q);let St=!1;const Z=new ap;let ft=!1,bt=!1;this.transmissionResolutionScale=1;const yt=new We,mt=new We,Rt=new J,Bt=new nn,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ce=!1;function re(){return q===null?K:1}let H=s;function rn(C,W){return i.getContext(C,W)}try{const C={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${qh}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",Dt,!1),i.addEventListener("webglcontextcreationerror",Lt,!1),H===null){const W="webgl2";if(H=rn(W,C),H===null)throw rn(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ce,ae,jt,De,Gt,L,T,it,ht,Et,gt,Xt,Ut,Ft,_e,Ct,Ht,Kt,Wt,Pt,Jt,oe,Be,X;function wt(){ce=new rA(H),ce.init(),oe=new G2(H,ce),ae=new $T(H,ce,t,oe),jt=new H2(H,ce),ae.reverseDepthBuffer&&y&&jt.buffers.depth.setReversed(!0),De=new cA(H),Gt=new R2,L=new V2(H,ce,jt,Gt,ae,oe,De),T=new eA(R),it=new sA(R),ht=new mb(H),Be=new QT(H,ht),Et=new oA(H,ht,De,Be),gt=new fA(H,Et,ht,De),Wt=new uA(H,ae,L),Ct=new tA(Gt),Xt=new A2(R,T,it,ce,ae,Be,Ct),Ut=new Y2(R,Gt),Ft=new w2,_e=new z2(ce),Kt=new KT(R,T,it,jt,gt,M,p),Ht=new B2(R,gt,ae),X=new Z2(H,De,ae,jt),Pt=new JT(H,ce,De),Jt=new lA(H,ce,De),De.programs=Xt.programs,R.capabilities=ae,R.extensions=ce,R.properties=Gt,R.renderLists=Ft,R.shadowMap=Ht,R.state=jt,R.info=De}wt();const ct=new W2(R,H);this.xr=ct,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C!==void 0&&(K=C,this.setSize(B,Q,!1))},this.getSize=function(C){return C.set(B,Q)},this.setSize=function(C,W,at=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,Q=W,i.width=Math.floor(C*K),i.height=Math.floor(W*K),at===!0&&(i.style.width=C+"px",i.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(B*K,Q*K).floor()},this.setDrawingBufferSize=function(C,W,at){B=C,Q=W,K=at,i.width=Math.floor(C*at),i.height=Math.floor(W*at),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(V)},this.getViewport=function(C){return C.copy(z)},this.setViewport=function(C,W,at,st){C.isVector4?z.set(C.x,C.y,C.z,C.w):z.set(C,W,at,st),jt.viewport(V.copy(z).multiplyScalar(K).round())},this.getScissor=function(C){return C.copy(et)},this.setScissor=function(C,W,at,st){C.isVector4?et.set(C.x,C.y,C.z,C.w):et.set(C,W,at,st),jt.scissor(lt.copy(et).multiplyScalar(K).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(C){jt.setScissorTest(St=C)},this.setOpaqueSort=function(C){Mt=C},this.setTransparentSort=function(C){Tt=C},this.getClearColor=function(C){return C.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,at=!0){let st=0;if(C){let k=!1;if(q!==null){const At=q.texture.format;k=At===tp||At===$h||At===Jh}if(k){const At=q.texture.type,Nt=At===ma||At===Ls||At===Zo||At===Br||At===Kh||At===Qh,zt=Kt.getClearColor(),It=Kt.getClearAlpha(),te=zt.r,ee=zt.g,qt=zt.b;Nt?(b[0]=te,b[1]=ee,b[2]=qt,b[3]=It,H.clearBufferuiv(H.COLOR,0,b)):(A[0]=te,A[1]=ee,A[2]=qt,A[3]=It,H.clearBufferiv(H.COLOR,0,A))}else st|=H.COLOR_BUFFER_BIT}W&&(st|=H.DEPTH_BUFFER_BIT),at&&(st|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",Dt,!1),i.removeEventListener("webglcontextcreationerror",Lt,!1),Kt.dispose(),Ft.dispose(),_e.dispose(),Gt.dispose(),T.dispose(),it.dispose(),gt.dispose(),Be.dispose(),X.dispose(),Xt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",jr),ct.removeEventListener("sessionend",Xr),Ni.stop()};function xt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const C=De.autoReset,W=Ht.enabled,at=Ht.autoUpdate,st=Ht.needsUpdate,k=Ht.type;wt(),De.autoReset=C,Ht.enabled=W,Ht.autoUpdate=at,Ht.needsUpdate=st,Ht.type=k}function Lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){const W=C.target;W.removeEventListener("dispose",$t),Ke(W)}function Ke(C){hn(C),Gt.remove(C)}function hn(C){const W=Gt.get(C).programs;W!==void 0&&(W.forEach(function(at){Xt.releaseProgram(at)}),C.isShaderMaterial&&Xt.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,at,st,k,At){W===null&&(W=Te);const Nt=k.isMesh&&k.matrixWorld.determinant()<0,zt=qr(C,W,at,st,k);jt.setMaterial(st,Nt);let It=at.index,te=1;if(st.wireframe===!0){if(It=Et.getWireframeAttribute(at),It===void 0)return;te=2}const ee=at.drawRange,qt=at.attributes.position;let ye=ee.start*te,Se=(ee.start+ee.count)*te;At!==null&&(ye=Math.max(ye,At.start*te),Se=Math.min(Se,(At.start+At.count)*te)),It!==null?(ye=Math.max(ye,0),Se=Math.min(Se,It.count)):qt!=null&&(ye=Math.max(ye,0),Se=Math.min(Se,qt.count));const qe=Se-ye;if(qe<0||qe===1/0)return;Be.setup(k,st,zt,at,It);let Ue,ie=Pt;if(It!==null&&(Ue=ht.get(It),ie=Jt,ie.setIndex(Ue)),k.isMesh)st.wireframe===!0?(jt.setLineWidth(st.wireframeLinewidth*re()),ie.setMode(H.LINES)):ie.setMode(H.TRIANGLES);else if(k.isLine){let Zt=st.linewidth;Zt===void 0&&(Zt=1),jt.setLineWidth(Zt*re()),k.isLineSegments?ie.setMode(H.LINES):k.isLineLoop?ie.setMode(H.LINE_LOOP):ie.setMode(H.LINE_STRIP)}else k.isPoints?ie.setMode(H.POINTS):k.isSprite&&ie.setMode(H.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))ie.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Zt=k._multiDrawStarts,pn=k._multiDrawCounts,Ae=k._multiDrawCount,Vn=It?ht.get(It).bytesPerElement:1,yi=Gt.get(st).currentProgram.getUniforms();for(let Nn=0;Nn<Ae;Nn++)yi.setValue(H,"_gl_DrawID",Nn),ie.render(Zt[Nn]/Vn,pn[Nn])}else if(k.isInstancedMesh)ie.renderInstances(ye,qe,k.count);else if(at.isInstancedBufferGeometry){const Zt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,pn=Math.min(at.instanceCount,Zt);ie.renderInstances(ye,qe,pn)}else ie.render(ye,qe)};function we(C,W,at){C.transparent===!0&&C.side===wi&&C.forceSinglePass===!1?(C.side=Zn,C.needsUpdate=!0,Je(C,W,at),C.side=Ka,C.needsUpdate=!0,Je(C,W,at),C.side=wi):Je(C,W,at)}this.compile=function(C,W,at=null){at===null&&(at=C),v=_e.get(at),v.init(W),N.push(v),at.traverseVisible(function(k){k.isLight&&k.layers.test(W.layers)&&(v.pushLight(k),k.castShadow&&v.pushShadow(k))}),C!==at&&C.traverseVisible(function(k){k.isLight&&k.layers.test(W.layers)&&(v.pushLight(k),k.castShadow&&v.pushShadow(k))}),v.setupLights();const st=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const At=k.material;if(At)if(Array.isArray(At))for(let Nt=0;Nt<At.length;Nt++){const zt=At[Nt];we(zt,at,k),st.add(zt)}else we(At,at,k),st.add(At)}),v=N.pop(),st},this.compileAsync=function(C,W,at=null){const st=this.compile(C,W,at);return new Promise(k=>{function At(){if(st.forEach(function(Nt){Gt.get(Nt).currentProgram.isReady()&&st.delete(Nt)}),st.size===0){k(C);return}setTimeout(At,10)}ce.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Mn=null;function vi(C){Mn&&Mn(C)}function jr(){Ni.stop()}function Xr(){Ni.start()}const Ni=new Vv;Ni.setAnimationLoop(vi),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(C){Mn=C,ct.setAnimationLoop(C),C===null?Ni.stop():Ni.start()},ct.addEventListener("sessionstart",jr),ct.addEventListener("sessionend",Xr),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(W),W=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,W,q),v=_e.get(C,N.length),v.init(W),N.push(v),mt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z.setFromProjectionMatrix(mt),bt=this.localClippingEnabled,ft=Ct.init(this.clippingPlanes,bt),S=Ft.get(C,O.length),S.init(),O.push(S),ct.enabled===!0&&ct.isPresenting===!0){const At=R.xr.getDepthSensingMesh();At!==null&&$a(At,W,-1/0,R.sortObjects)}$a(C,W,0,R.sortObjects),S.finish(),R.sortObjects===!0&&S.sort(Mt,Tt),Ce=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ce&&Kt.addToRenderList(S,C),this.info.render.frame++,ft===!0&&Ct.beginShadows();const at=v.state.shadowsArray;Ht.render(at,C,W),ft===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=S.opaque,k=S.transmissive;if(v.setupLights(),W.isArrayCamera){const At=W.cameras;if(k.length>0)for(let Nt=0,zt=At.length;Nt<zt;Nt++){const It=At[Nt];Wr(st,k,C,It)}Ce&&Kt.render(C);for(let Nt=0,zt=At.length;Nt<zt;Nt++){const It=At[Nt];Os(S,C,It,It.viewport)}}else k.length>0&&Wr(st,k,C,W),Ce&&Kt.render(C),Os(S,C,W);q!==null&&P===0&&(L.updateMultisampleRenderTarget(q),L.updateRenderTargetMipmap(q)),C.isScene===!0&&C.onAfterRender(R,C,W),Be.resetDefaultState(),U=-1,D=null,N.pop(),N.length>0?(v=N[N.length-1],ft===!0&&Ct.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,O.pop(),O.length>0?S=O[O.length-1]:S=null};function $a(C,W,at,st){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)at=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){st&&Bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(mt);const Nt=gt.update(C),zt=C.material;zt.visible&&S.push(C,Nt,zt,at,Bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){const Nt=gt.update(C),zt=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Bt.copy(C.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Bt.copy(Nt.boundingSphere.center)),Bt.applyMatrix4(C.matrixWorld).applyMatrix4(mt)),Array.isArray(zt)){const It=Nt.groups;for(let te=0,ee=It.length;te<ee;te++){const qt=It[te],ye=zt[qt.materialIndex];ye&&ye.visible&&S.push(C,Nt,ye,at,Bt.z,qt)}}else zt.visible&&S.push(C,Nt,zt,at,Bt.z,null)}}const At=C.children;for(let Nt=0,zt=At.length;Nt<zt;Nt++)$a(At[Nt],W,at,st)}function Os(C,W,at,st){const k=C.opaque,At=C.transmissive,Nt=C.transparent;v.setupLightsView(at),ft===!0&&Ct.setGlobalState(R.clippingPlanes,at),st&&jt.viewport(V.copy(st)),k.length>0&&ts(k,W,at),At.length>0&&ts(At,W,at),Nt.length>0&&ts(Nt,W,at),jt.buffers.depth.setTest(!0),jt.buffers.depth.setMask(!0),jt.buffers.color.setMask(!0),jt.setPolygonOffset(!1)}function Wr(C,W,at,st){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[st.id]===void 0&&(v.state.transmissionRenderTarget[st.id]=new Ns(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Ko:ma,minFilter:Ds,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const At=v.state.transmissionRenderTarget[st.id],Nt=st.viewport||V;At.setSize(Nt.z*R.transmissionResolutionScale,Nt.w*R.transmissionResolutionScale);const zt=R.getRenderTarget();R.setRenderTarget(At),R.getClearColor(dt),vt=R.getClearAlpha(),vt<1&&R.setClearColor(16777215,.5),R.clear(),Ce&&Kt.render(at);const It=R.toneMapping;R.toneMapping=Ya;const te=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),v.setupLightsView(st),ft===!0&&Ct.setGlobalState(R.clippingPlanes,st),ts(C,at,st),L.updateMultisampleRenderTarget(At),L.updateRenderTargetMipmap(At),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let qt=0,ye=W.length;qt<ye;qt++){const Se=W[qt],qe=Se.object,Ue=Se.geometry,ie=Se.material,Zt=Se.group;if(ie.side===wi&&qe.layers.test(st.layers)){const pn=ie.side;ie.side=Zn,ie.needsUpdate=!0,xi(qe,at,st,Ue,ie,Zt),ie.side=pn,ie.needsUpdate=!0,ee=!0}}ee===!0&&(L.updateMultisampleRenderTarget(At),L.updateRenderTargetMipmap(At))}R.setRenderTarget(zt),R.setClearColor(dt,vt),te!==void 0&&(st.viewport=te),R.toneMapping=It}function ts(C,W,at){const st=W.isScene===!0?W.overrideMaterial:null;for(let k=0,At=C.length;k<At;k++){const Nt=C[k],zt=Nt.object,It=Nt.geometry,te=st===null?Nt.material:st,ee=Nt.group;zt.layers.test(at.layers)&&xi(zt,W,at,It,te,ee)}}function xi(C,W,at,st,k,At){C.onBeforeRender(R,W,at,st,k,At),C.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(R,W,at,st,C,At),k.transparent===!0&&k.side===wi&&k.forceSinglePass===!1?(k.side=Zn,k.needsUpdate=!0,R.renderBufferDirect(at,W,st,k,C,At),k.side=Ka,k.needsUpdate=!0,R.renderBufferDirect(at,W,st,k,C,At),k.side=wi):R.renderBufferDirect(at,W,st,k,C,At),C.onAfterRender(R,W,at,st,k,At)}function Je(C,W,at){W.isScene!==!0&&(W=Te);const st=Gt.get(C),k=v.state.lights,At=v.state.shadowsArray,Nt=k.state.version,zt=Xt.getParameters(C,k.state,At,W,at),It=Xt.getProgramCacheKey(zt);let te=st.programs;st.environment=C.isMeshStandardMaterial?W.environment:null,st.fog=W.fog,st.envMap=(C.isMeshStandardMaterial?it:T).get(C.envMap||st.environment),st.envMapRotation=st.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",$t),te=new Map,st.programs=te);let ee=te.get(It);if(ee!==void 0){if(st.currentProgram===ee&&st.lightsStateVersion===Nt)return Gi(C,zt),ee}else zt.uniforms=Xt.getUniforms(C),C.onBeforeCompile(zt,R),ee=Xt.acquireProgram(zt,It),te.set(It,ee),st.uniforms=zt.uniforms;const qt=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qt.clippingPlanes=Ct.uniform),Gi(C,zt),st.needsLights=ou(C),st.lightsStateVersion=Nt,st.needsLights&&(qt.ambientLightColor.value=k.state.ambient,qt.lightProbe.value=k.state.probe,qt.directionalLights.value=k.state.directional,qt.directionalLightShadows.value=k.state.directionalShadow,qt.spotLights.value=k.state.spot,qt.spotLightShadows.value=k.state.spotShadow,qt.rectAreaLights.value=k.state.rectArea,qt.ltc_1.value=k.state.rectAreaLTC1,qt.ltc_2.value=k.state.rectAreaLTC2,qt.pointLights.value=k.state.point,qt.pointLightShadows.value=k.state.pointShadow,qt.hemisphereLights.value=k.state.hemi,qt.directionalShadowMap.value=k.state.directionalShadowMap,qt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,qt.spotShadowMap.value=k.state.spotShadowMap,qt.spotLightMatrix.value=k.state.spotLightMatrix,qt.spotLightMap.value=k.state.spotLightMap,qt.pointShadowMap.value=k.state.pointShadowMap,qt.pointShadowMatrix.value=k.state.pointShadowMatrix),st.currentProgram=ee,st.uniformsList=null,ee}function bn(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=qc.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Gi(C,W){const at=Gt.get(C);at.outputColorSpace=W.outputColorSpace,at.batching=W.batching,at.batchingColor=W.batchingColor,at.instancing=W.instancing,at.instancingColor=W.instancingColor,at.instancingMorph=W.instancingMorph,at.skinning=W.skinning,at.morphTargets=W.morphTargets,at.morphNormals=W.morphNormals,at.morphColors=W.morphColors,at.morphTargetsCount=W.morphTargetsCount,at.numClippingPlanes=W.numClippingPlanes,at.numIntersection=W.numClipIntersection,at.vertexAlphas=W.vertexAlphas,at.vertexTangents=W.vertexTangents,at.toneMapping=W.toneMapping}function qr(C,W,at,st,k){W.isScene!==!0&&(W=Te),L.resetTextureUnits();const At=W.fog,Nt=st.isMeshStandardMaterial?W.environment:null,zt=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Hr,It=(st.isMeshStandardMaterial?it:T).get(st.envMap||Nt),te=st.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ee=!!at.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),qt=!!at.morphAttributes.position,ye=!!at.morphAttributes.normal,Se=!!at.morphAttributes.color;let qe=Ya;st.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(qe=R.toneMapping);const Ue=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ie=Ue!==void 0?Ue.length:0,Zt=Gt.get(st),pn=v.state.lights;if(ft===!0&&(bt===!0||C!==D)){const $e=C===D&&st.id===U;Ct.setState(st,C,$e)}let Ae=!1;st.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==pn.state.version||Zt.outputColorSpace!==zt||k.isBatchedMesh&&Zt.batching===!1||!k.isBatchedMesh&&Zt.batching===!0||k.isBatchedMesh&&Zt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Zt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Zt.instancing===!1||!k.isInstancedMesh&&Zt.instancing===!0||k.isSkinnedMesh&&Zt.skinning===!1||!k.isSkinnedMesh&&Zt.skinning===!0||k.isInstancedMesh&&Zt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Zt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Zt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Zt.instancingMorph===!1&&k.morphTexture!==null||Zt.envMap!==It||st.fog===!0&&Zt.fog!==At||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Ct.numPlanes||Zt.numIntersection!==Ct.numIntersection)||Zt.vertexAlphas!==te||Zt.vertexTangents!==ee||Zt.morphTargets!==qt||Zt.morphNormals!==ye||Zt.morphColors!==Se||Zt.toneMapping!==qe||Zt.morphTargetsCount!==ie)&&(Ae=!0):(Ae=!0,Zt.__version=st.version);let Vn=Zt.currentProgram;Ae===!0&&(Vn=Je(st,W,k));let yi=!1,Nn=!1,vn=!1;const Fe=Vn.getUniforms(),On=Zt.uniforms;if(jt.useProgram(Vn.program)&&(yi=!0,Nn=!0,vn=!0),st.id!==U&&(U=st.id,Nn=!0),yi||D!==C){jt.buffers.depth.getReversed()?(yt.copy(C.projectionMatrix),A1(yt),R1(yt),Fe.setValue(H,"projectionMatrix",yt)):Fe.setValue(H,"projectionMatrix",C.projectionMatrix),Fe.setValue(H,"viewMatrix",C.matrixWorldInverse);const En=Fe.map.cameraPosition;En!==void 0&&En.setValue(H,Rt.setFromMatrixPosition(C.matrixWorld)),ae.logarithmicDepthBuffer&&Fe.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Fe.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),D!==C&&(D=C,Nn=!0,vn=!0)}if(k.isSkinnedMesh){Fe.setOptional(H,k,"bindMatrix"),Fe.setOptional(H,k,"bindMatrixInverse");const $e=k.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Fe.setValue(H,"boneTexture",$e.boneTexture,L))}k.isBatchedMesh&&(Fe.setOptional(H,k,"batchingTexture"),Fe.setValue(H,"batchingTexture",k._matricesTexture,L),Fe.setOptional(H,k,"batchingIdTexture"),Fe.setValue(H,"batchingIdTexture",k._indirectTexture,L),Fe.setOptional(H,k,"batchingColorTexture"),k._colorsTexture!==null&&Fe.setValue(H,"batchingColorTexture",k._colorsTexture,L));const wn=at.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Wt.update(k,at,Vn),(Nn||Zt.receiveShadow!==k.receiveShadow)&&(Zt.receiveShadow=k.receiveShadow,Fe.setValue(H,"receiveShadow",k.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(On.envMap.value=It,On.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&W.environment!==null&&(On.envMapIntensity.value=W.environmentIntensity),Nn&&(Fe.setValue(H,"toneMappingExposure",R.toneMappingExposure),Zt.needsLights&&ru(On,vn),At&&st.fog===!0&&Ut.refreshFogUniforms(On,At),Ut.refreshMaterialUniforms(On,st,K,Q,v.state.transmissionRenderTarget[C.id]),qc.upload(H,bn(Zt),On,L)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(qc.upload(H,bn(Zt),On,L),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Fe.setValue(H,"center",k.center),Fe.setValue(H,"modelViewMatrix",k.modelViewMatrix),Fe.setValue(H,"normalMatrix",k.normalMatrix),Fe.setValue(H,"modelMatrix",k.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const $e=st.uniformsGroups;for(let En=0,zs=$e.length;En<zs;En++){const Gn=$e[En];X.update(Gn,Vn),X.bind(Gn,Vn)}}return Vn}function ru(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function ou(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(C,W,at){Gt.get(C.texture).__webglTexture=W,Gt.get(C.depthTexture).__webglTexture=at;const st=Gt.get(C);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=at===void 0,st.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,W){const at=Gt.get(C);at.__webglFramebuffer=W,at.__useDefaultFramebuffer=W===void 0};const nl=H.createFramebuffer();this.setRenderTarget=function(C,W=0,at=0){q=C,I=W,P=at;let st=!0,k=null,At=!1,Nt=!1;if(C){const It=Gt.get(C);if(It.__useDefaultFramebuffer!==void 0)jt.bindFramebuffer(H.FRAMEBUFFER,null),st=!1;else if(It.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(It.__hasExternalTextures)L.rebindTextures(C,Gt.get(C.texture).__webglTexture,Gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const qt=C.depthTexture;if(It.__boundDepthTexture!==qt){if(qt!==null&&Gt.has(qt)&&(C.width!==qt.image.width||C.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const te=C.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Nt=!0);const ee=Gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ee[W])?k=ee[W][at]:k=ee[W],At=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?k=Gt.get(C).__webglMultisampledFramebuffer:Array.isArray(ee)?k=ee[at]:k=ee,V.copy(C.viewport),lt.copy(C.scissor),ot=C.scissorTest}else V.copy(z).multiplyScalar(K).floor(),lt.copy(et).multiplyScalar(K).floor(),ot=St;if(at!==0&&(k=nl),jt.bindFramebuffer(H.FRAMEBUFFER,k)&&st&&jt.drawBuffers(C,k),jt.viewport(V),jt.scissor(lt),jt.setScissorTest(ot),At){const It=Gt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,It.__webglTexture,at)}else if(Nt){const It=Gt.get(C.texture),te=W;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.__webglTexture,at,te)}else if(C!==null&&at!==0){const It=Gt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,It.__webglTexture,at)}U=-1},this.readRenderTargetPixels=function(C,W,at,st,k,At,Nt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(zt=zt[Nt]),zt){jt.bindFramebuffer(H.FRAMEBUFFER,zt);try{const It=C.texture,te=It.format,ee=It.type;if(!ae.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-st&&at>=0&&at<=C.height-k&&H.readPixels(W,at,st,k,oe.convert(te),oe.convert(ee),At)}finally{const It=q!==null?Gt.get(q).__webglFramebuffer:null;jt.bindFramebuffer(H.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(C,W,at,st,k,At,Nt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(zt=zt[Nt]),zt){const It=C.texture,te=It.format,ee=It.type;if(!ae.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=C.width-st&&at>=0&&at<=C.height-k){jt.bindFramebuffer(H.FRAMEBUFFER,zt);const qt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,qt),H.bufferData(H.PIXEL_PACK_BUFFER,At.byteLength,H.STREAM_READ),H.readPixels(W,at,st,k,oe.convert(te),oe.convert(ee),0);const ye=q!==null?Gt.get(q).__webglFramebuffer:null;jt.bindFramebuffer(H.FRAMEBUFFER,ye);const Se=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await T1(H,Se,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,qt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,At),H.deleteBuffer(qt),H.deleteSync(Se),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,W=null,at=0){C.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1]);const st=Math.pow(2,-at),k=Math.floor(C.image.width*st),At=Math.floor(C.image.height*st),Nt=W!==null?W.x:0,zt=W!==null?W.y:0;L.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,at,0,0,Nt,zt,k,At),jt.unbindTexture()};const es=H.createFramebuffer(),Yr=H.createFramebuffer();this.copyTextureToTexture=function(C,W,at=null,st=null,k=0,At=null){C.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,C=arguments[1],W=arguments[2],At=arguments[3]||0,at=null),At===null&&(k!==0?(Es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=k,k=0):At=0);let Nt,zt,It,te,ee,qt,ye,Se,qe;const Ue=C.isCompressedTexture?C.mipmaps[At]:C.image;if(at!==null)Nt=at.max.x-at.min.x,zt=at.max.y-at.min.y,It=at.isBox3?at.max.z-at.min.z:1,te=at.min.x,ee=at.min.y,qt=at.isBox3?at.min.z:0;else{const wn=Math.pow(2,-k);Nt=Math.floor(Ue.width*wn),zt=Math.floor(Ue.height*wn),C.isDataArrayTexture?It=Ue.depth:C.isData3DTexture?It=Math.floor(Ue.depth*wn):It=1,te=0,ee=0,qt=0}st!==null?(ye=st.x,Se=st.y,qe=st.z):(ye=0,Se=0,qe=0);const ie=oe.convert(W.format),Zt=oe.convert(W.type);let pn;W.isData3DTexture?(L.setTexture3D(W,0),pn=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(L.setTexture2DArray(W,0),pn=H.TEXTURE_2D_ARRAY):(L.setTexture2D(W,0),pn=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);const Ae=H.getParameter(H.UNPACK_ROW_LENGTH),Vn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),yi=H.getParameter(H.UNPACK_SKIP_PIXELS),Nn=H.getParameter(H.UNPACK_SKIP_ROWS),vn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ue.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ue.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,te),H.pixelStorei(H.UNPACK_SKIP_ROWS,ee),H.pixelStorei(H.UNPACK_SKIP_IMAGES,qt);const Fe=C.isDataArrayTexture||C.isData3DTexture,On=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const wn=Gt.get(C),$e=Gt.get(W),En=Gt.get(wn.__renderTarget),zs=Gt.get($e.__renderTarget);jt.bindFramebuffer(H.READ_FRAMEBUFFER,En.__webglFramebuffer),jt.bindFramebuffer(H.DRAW_FRAMEBUFFER,zs.__webglFramebuffer);for(let Gn=0;Gn<It;Gn++)Fe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(C).__webglTexture,k,qt+Gn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(W).__webglTexture,At,qe+Gn)),H.blitFramebuffer(te,ee,Nt,zt,ye,Se,Nt,zt,H.DEPTH_BUFFER_BIT,H.NEAREST);jt.bindFramebuffer(H.READ_FRAMEBUFFER,null),jt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(k!==0||C.isRenderTargetTexture||Gt.has(C)){const wn=Gt.get(C),$e=Gt.get(W);jt.bindFramebuffer(H.READ_FRAMEBUFFER,es),jt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Yr);for(let En=0;En<It;En++)Fe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,wn.__webglTexture,k,qt+En):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wn.__webglTexture,k),On?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$e.__webglTexture,At,qe+En):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,$e.__webglTexture,At),k!==0?H.blitFramebuffer(te,ee,Nt,zt,ye,Se,Nt,zt,H.COLOR_BUFFER_BIT,H.NEAREST):On?H.copyTexSubImage3D(pn,At,ye,Se,qe+En,te,ee,Nt,zt):H.copyTexSubImage2D(pn,At,ye,Se,te,ee,Nt,zt);jt.bindFramebuffer(H.READ_FRAMEBUFFER,null),jt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else On?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(pn,At,ye,Se,qe,Nt,zt,It,ie,Zt,Ue.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(pn,At,ye,Se,qe,Nt,zt,It,ie,Ue.data):H.texSubImage3D(pn,At,ye,Se,qe,Nt,zt,It,ie,Zt,Ue):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,At,ye,Se,Nt,zt,ie,Zt,Ue.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,At,ye,Se,Ue.width,Ue.height,ie,Ue.data):H.texSubImage2D(H.TEXTURE_2D,At,ye,Se,Nt,zt,ie,Zt,Ue);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ae),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Vn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,yi),H.pixelStorei(H.UNPACK_SKIP_ROWS,Nn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,vn),At===0&&W.generateMipmaps&&H.generateMipmap(pn),jt.unbindTexture()},this.copyTextureToTexture3D=function(C,W,at=null,st=null,k=0){return C.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,st=arguments[1]||null,C=arguments[2],W=arguments[3],k=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,W,at,st,k)},this.initRenderTarget=function(C){Gt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),jt.unbindTexture()},this.resetState=function(){I=0,P=0,q=null,jt.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Oe._getDrawingBufferColorSpace(t),i.unpackColorSpace=Oe._getUnpackColorSpace()}}function Q2(r,t,i,s="Thermal",l=!1){let c=Math.max(0,Math.min(1,(r-t)/(i-t||1)));if(l&&(c=1-c),s==="Viridis"){const d=Math.sin(c*Math.PI*.8-.5)*.5+.4,h=c*.9+.1,p=Math.cos(c*Math.PI*.7)*.6+.3;return[Math.max(0,Math.min(1,d)),Math.max(0,Math.min(1,h)),Math.max(0,Math.min(1,p))]}else if(s==="Coolwarm"){const d=c<.5?c*1.6:.8+(c-.5)*.4,h=c<.5?c*1.6:.8-(c-.5)*1.4,p=c<.5?.9-c*.2:(1-c)*1.4;return[Math.max(0,Math.min(1,d)),Math.max(0,Math.min(1,h)),Math.max(0,Math.min(1,p))]}else if(s==="Spectral"){const d=c<.33?0:c<.66?(c-.33)*3:1,h=c<.33?c*3:c<.66?1:(1-c)*3,p=c<.33?1:c<.66?(.66-c)*3:0;return[Math.max(0,Math.min(1,d)),Math.max(0,Math.min(1,h)),Math.max(0,Math.min(1,p))]}else{const d=c<.35?c*.5:c<.7?(c-.35)*2.2:.8+(c-.7)*.67,h=c<.2?c*2:c<.6?.4+(c-.2)*1.25:(1-c)*2.2,p=c<.3?.4+c*2:c<.6?1-(c-.3)*2.5:.1;return[Math.max(0,Math.min(1,d)),Math.max(0,Math.min(1,h)),Math.max(0,Math.min(1,p))]}}const J2=3718648,$2=1981023,Yc={INDIAN_OCEAN_OVERVIEW:{name:"Indian Ocean Overview",position:[0,25,45],target:[0,0,0]},ARABIAN_SEA:{name:"Arabian Sea",position:[-12,18,35],target:[-8,0,5]},BAY_OF_BENGAL:{name:"Bay of Bengal",position:[12,18,35],target:[8,0,5]},EQUATORIAL_PROFILE:{name:"Equatorial Cross-Section",position:[0,8,50],target:[0,-5,0]},UNDERWATER_EXPLORE:{name:"Underwater Exploration",position:[0,-5,30],target:[0,-8,0]}};function Bi(r,t){return r>=8.2&&r<=25&&(r<16&&t>=74+(r-8)*.3&&t<=80.5-(r-8)*.1||r>=16&&r<=24&&t>=69.5&&t<=87.5||r>=20&&r<=25&&t>=68&&t<=74)||r>=5.9&&r<=9.8&&t>=79.5&&t<=81.9||r>=12&&r<=25&&t>=45&&t<=58&&t<58-(r-12)*.4||r<=12&&t<=51&&(r>=-5&&t<45+(12-r)*.6||r<-5&&t<42)||r>=10&&r<=25&&t>=94||r>=-5&&r<10&&t>=95+(r+5)*.4}class tR{constructor(t){Re(this,"renderer");Re(this,"scene");Re(this,"camera");Re(this,"container");Re(this,"animationId",null);Re(this,"clock");Re(this,"oceanMesh",null);Re(this,"landGroup");Re(this,"atmosphereMesh",null);Re(this,"gridLines");Re(this,"ambientLight");Re(this,"directionalLight");Re(this,"hemisphereLight");Re(this,"isDragging",!1);Re(this,"isPanning",!1);Re(this,"lastMouse",{x:0,y:0});Re(this,"spherical",{radius:50,theta:Math.PI/4,phi:Math.PI/3});Re(this,"panOffset",new J(0,0,0));Re(this,"target",new J(0,0,0));Re(this,"particlePoints",null);Re(this,"particleCount",2e3);Re(this,"particleSpeed",1);Re(this,"particleLifetimes",null);Re(this,"particleMaxLifetimes",null);Re(this,"uSliceData",null);Re(this,"vSliceData",null);Re(this,"particleVisible",!0);Re(this,"argoGroup");Re(this,"trackGroup");Re(this,"argoFloatsVisible",!0);Re(this,"_disposed",!1);Re(this,"resizeObserver",null);Re(this,"animate",()=>{if(this._disposed)return;this.animationId=requestAnimationFrame(this.animate);const t=this.clock.getElapsedTime();if(this.oceanMesh){const d=this.oceanMesh.geometry.attributes.position;for(let h=0;h<d.count;h++){const p=d.getX(h),m=d.getZ(h),g=45+(p+27.5)/55*55,_=-15+(m+20)/40*40;if(!Bi(_,g)){const y=Math.sin(p*.4+t*.6)*Math.cos(m*.3+t*.4)*.1;d.setY(h,y)}}d.needsUpdate=!0}this.animateParticles(.016);const i=Math.sin(this.spherical.phi),s=Math.cos(this.spherical.phi),l=Math.sin(this.spherical.theta),c=Math.cos(this.spherical.theta);this.camera.position.set(this.target.x+this.spherical.radius*i*l,this.target.y+this.spherical.radius*s,this.target.z+this.spherical.radius*i*c),this.camera.lookAt(this.target),this.renderer.render(this.scene,this.camera)});this.container=t,this.clock=new db,this.renderer=new K2({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.setClearColor(133136,1),this.renderer.toneMapping=mv,this.renderer.toneMappingExposure=1.2,t.appendChild(this.renderer.domElement),this.camera=new gi(45,t.clientWidth/t.clientHeight,.1,500),this.scene=new J1,this.scene.fog=new ip(133136,.008),this.ambientLight=new ub(4491468,.5),this.scene.add(this.ambientLight),this.directionalLight=new cb(16777215,1.2),this.directionalLight.position.set(30,40,20),this.scene.add(this.directionalLight),this.hemisphereLight=new rb(8965375,8772,.4),this.scene.add(this.hemisphereLight),this.landGroup=new Wa,this.gridLines=new Wa,this.argoGroup=new Wa,this.trackGroup=new Wa,this.scene.add(this.landGroup),this.scene.add(this.gridLines),this.scene.add(this.argoGroup),this.scene.add(this.trackGroup),this.buildOceanSurface(),this.buildLandMasses(),this.buildAtmosphere(),this.buildLatLonGrid(),this.buildStarfield(),this.buildParticleSystem(),this.flyTo("INDIAN_OCEAN_OVERVIEW",!1),this.setupControls(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(t),this.animate()}buildOceanSurface(){const t=new el(55,40,55,40);t.rotateX(-Math.PI/2);const i=new Float32Array(t.attributes.position.count*3),s=t.attributes.position;for(let c=0;c<s.count;c++){const d=s.getX(c),h=s.getZ(c),p=45+(d+27.5)/55*55,m=-15+(h+20)/40*40;if(Bi(m,p))i[c*3]=.08+Math.random()*.04,i[c*3+1]=.18+Math.random()*.06,i[c*3+2]=.1+Math.random()*.03,s.setY(c,.3+Math.random()*.2);else{const g=.02+Math.abs(Math.sin(d*.3+h*.2))*.06;i[c*3]=g*.4,i[c*3+1]=g*.6+.03,i[c*3+2]=g+.08;const _=Math.sin(d*.5)*Math.cos(h*.4)*.08;s.setY(c,_)}}t.setAttribute("color",new Fn(i,3)),t.computeVertexNormals();const l=new N_({vertexColors:!0,flatShading:!1,shininess:60,specular:new pe(1718879),transparent:!0,opacity:.95});this.oceanMesh=new Bn(t,l),this.oceanMesh.position.set(0,0,0),this.scene.add(this.oceanMesh)}buildLandMasses(){const t=[];for(let s=-15;s<=25;s+=.8)for(let l=45;l<=100;l+=.8){const c=Bi(s,l),h=[Bi(s+.8,l),Bi(s-.8,l),Bi(s,l+.8),Bi(s,l-.8)].some(p=>!p);if(c&&h){const p=(l-45)/55*55-27.5,m=(s- -15)/40*40-20;t.push(new J(p,.5,m))}}if(t.length>0){const s=new Sn().setFromPoints(t),l=new Wc({color:3718648,size:.18,transparent:!0,opacity:.7,sizeAttenuation:!0}),c=new Ic(s,l);this.landGroup.add(c)}}buildAtmosphere(){const t=new nu(30,35,64);t.rotateX(-Math.PI/2);const i=new Jc({color:J2,transparent:!0,opacity:.04,side:wi});this.atmosphereMesh=new Bn(t,i),this.atmosphereMesh.position.set(0,-.5,0),this.scene.add(this.atmosphereMesh)}buildLatLonGrid(){const t=new sp({color:$2,transparent:!0,opacity:.25});for(let s=-10;s<=20;s+=10){const l=(s- -15)/40*40-20,c=[new J(-27.5,.02,l),new J(27.5,.02,l)],d=new Sn().setFromPoints(c);this.gridLines.add(new qo(d,t))}for(let s=50;s<=100;s+=10){const l=(s-45)/55*55-27.5,c=[new J(l,.02,-20),new J(l,.02,20)],d=new Sn().setFromPoints(c);this.gridLines.add(new qo(d,t))}const i=[{text:"10°S",x:-28.5,z:5/40*40-20},{text:"EQ",x:-28.5,z:15/40*40-20},{text:"10°N",x:-28.5,z:25/40*40-20},{text:"20°N",x:-28.5,z:35/40*40-20},{text:"60°E",x:15/55*55-27.5,z:-21.5},{text:"80°E",x:35/55*55-27.5,z:-21.5}];for(const s of i){const l=this.makeTextSprite(s.text);l.position.set(s.x,.5,s.z),l.scale.set(3,1.5,1),this.gridLines.add(l)}}makeTextSprite(t){const i=document.createElement("canvas");i.width=128,i.height=64;const s=i.getContext("2d");s.fillStyle="transparent",s.fillRect(0,0,128,64),s.font="600 20px JetBrains Mono, monospace",s.fillStyle="#4488aa",s.textAlign="center",s.textBaseline="middle",s.fillText(t,64,32);const l=new nb(i);l.minFilter=Di;const c=new Iv({map:l,transparent:!0,depthWrite:!1});return new C_(c)}buildStarfield(){const i=new Float32Array(2400);for(let c=0;c<800;c++)i[c*3]=(Math.random()-.5)*300,i[c*3+1]=Math.random()*120+30,i[c*3+2]=(Math.random()-.5)*300;const s=new Sn;s.setAttribute("position",new Fn(i,3));const l=new Wc({color:13426158,size:.15,transparent:!0,opacity:.5,sizeAttenuation:!0});this.scene.add(new Ic(s,l))}setupControls(){const t=this.renderer.domElement;t.addEventListener("pointerdown",i=>{i.button===0?(this.isDragging=!0,this.isPanning=i.shiftKey):i.button===2&&(this.isDragging=!0,this.isPanning=!0),this.lastMouse={x:i.clientX,y:i.clientY},t.setPointerCapture(i.pointerId)}),t.addEventListener("pointermove",i=>{if(!this.isDragging)return;const s=i.clientX-this.lastMouse.x,l=i.clientY-this.lastMouse.y;if(this.lastMouse={x:i.clientX,y:i.clientY},this.isPanning){const d=new J,h=new J;this.camera.getWorldDirection(new J),d.setFromMatrixColumn(this.camera.matrixWorld,0),h.setFromMatrixColumn(this.camera.matrixWorld,1),this.panOffset.add(d.multiplyScalar(-s*.05)),this.panOffset.add(h.multiplyScalar(l*.05)),this.target.add(this.panOffset.clone()),this.panOffset.set(0,0,0)}else this.spherical.theta-=s*.005,this.spherical.phi=Math.max(.15,Math.min(Math.PI-.15,this.spherical.phi-l*.005))}),t.addEventListener("pointerup",i=>{this.isDragging=!1,this.isPanning=!1,t.releasePointerCapture(i.pointerId)}),t.addEventListener("wheel",i=>{i.preventDefault();const s=1.08;i.deltaY>0?this.spherical.radius=Math.min(120,this.spherical.radius*s):this.spherical.radius=Math.max(8,this.spherical.radius/s)},{passive:!1}),t.addEventListener("contextmenu",i=>i.preventDefault())}flyTo(t,i=!0){const s=Yc[t];if(!s)return;const l=new J(...s.position),c=new J(...s.target);if(i){const d=this.target.clone(),h=this.spherical.radius,p=this.spherical.phi,m=this.spherical.theta,g=l.clone().sub(c),_=g.length(),y=Math.acos(Math.max(-1,Math.min(1,g.y/_))),M=Math.atan2(g.x,g.z),b=1200,A=performance.now(),S=()=>{const v=performance.now(),O=Math.min(1,(v-A)/b),N=O<.5?2*O*O:1-Math.pow(-2*O+2,2)/2;this.target.lerpVectors(d,c,N),this.spherical.radius=h+(_-h)*N,this.spherical.phi=p+(y-p)*N,this.spherical.theta=m+(M-m)*N,O<1&&requestAnimationFrame(S)};requestAnimationFrame(S)}else{this.target.copy(c);const d=l.clone().sub(c);this.spherical.radius=d.length(),this.spherical.phi=Math.acos(Math.max(-1,Math.min(1,d.y/this.spherical.radius))),this.spherical.theta=Math.atan2(d.x,d.z)}}resetCamera(){this.flyTo("INDIAN_OCEAN_OVERVIEW",!0)}setGridVisible(t){this.gridLines.visible=t}updateDataSlice(t,i="Thermal",s=!1){if(!this.oceanMesh||!t)return;const l=this.oceanMesh.geometry,c=l.attributes.position,d=l.attributes.color,h=d.array,p=t.minObserved??4,m=t.maxObserved??32,g=-Math.min(15,t.depthMeters/2e3*12);this.oceanMesh.position.y=g;for(let _=0;_<c.count;_++){const y=c.getX(_),M=c.getZ(_),b=45+(y+27.5)/55*55,A=-15+(M+20)/40*40;if(Bi(A,b))h[_*3]=.08,h[_*3+1]=.16,h[_*3+2]=.1;else{const S=Math.min(t.resolution.rows-1,Math.max(0,Math.round((25-A)/40*(t.resolution.rows-1)))),v=Math.min(t.resolution.cols-1,Math.max(0,Math.round((b-45)/55*(t.resolution.cols-1))));let O=null;if(t.values&&t.values[S]&&t.values[S][v]!==void 0&&(O=t.values[S][v]),O!==null&&!isNaN(O)){const[N,R,j]=Q2(O,p,m,i,s);h[_*3]=N,h[_*3+1]=R,h[_*3+2]=j}else h[_*3]=.02,h[_*3+1]=.04,h[_*3+2]=.08}}d.needsUpdate=!0}buildParticleSystem(t=2e3){this.particleCount=t,this.particlePoints&&(this.scene.remove(this.particlePoints),this.particlePoints.geometry.dispose(),this.particlePoints.material.dispose(),this.particlePoints=null);const i=new Sn,s=new Float32Array(t*3),l=new Float32Array(t*3);this.particleLifetimes=new Float32Array(t),this.particleMaxLifetimes=new Float32Array(t);for(let d=0;d<t;d++)this.respawnParticle(d,s,l);i.setAttribute("position",new Fn(s,3)),i.setAttribute("color",new Fn(l,3));const c=new Wc({size:.35,vertexColors:!0,transparent:!0,opacity:.85,sizeAttenuation:!0,blending:th});this.particlePoints=new Ic(i,c),this.particlePoints.visible=this.particleVisible,this.scene.add(this.particlePoints)}respawnParticle(t,i,s){let l=(Math.random()-.5)*50,c=(Math.random()-.5)*36,d=-15+(c+20)/40*40,h=45+(l+27.5)/55*55,p=0;for(;Bi(d,h)&&p<10;)l=(Math.random()-.5)*50,c=(Math.random()-.5)*36,d=-15+(c+20)/40*40,h=45+(l+27.5)/55*55,p++;i[t*3]=l,i[t*3+1]=.25+Math.random()*.1,i[t*3+2]=c,s[t*3]=.2+Math.random()*.2,s[t*3+1]=.7+Math.random()*.3,s[t*3+2]=.95,this.particleLifetimes&&(this.particleLifetimes[t]=0),this.particleMaxLifetimes&&(this.particleMaxLifetimes[t]=3+Math.random()*4)}updateVelocityField(t,i){this.uSliceData=(t==null?void 0:t.values)??null,this.vSliceData=(i==null?void 0:i.values)??null}setParticlesVisible(t){this.particleVisible=t,this.particlePoints&&(this.particlePoints.visible=t)}setParticleSpeed(t){this.particleSpeed=t}animateParticles(t){var p,m,g,_,y;if(!this.particlePoints||!this.particleVisible)return;const i=this.particlePoints.geometry.attributes.position,s=this.particlePoints.geometry.attributes.color,l=i.array,c=s.array,d=((p=this.uSliceData)==null?void 0:p.length)||26,h=((g=(m=this.uSliceData)==null?void 0:m[0])==null?void 0:g.length)||56;for(let M=0;M<this.particleCount;M++){if(this.particleLifetimes&&this.particleMaxLifetimes&&(this.particleLifetimes[M]+=t,this.particleLifetimes[M]>=this.particleMaxLifetimes[M])){this.respawnParticle(M,l,c);continue}let b=l[M*3],A=l[M*3+2];const S=45+(b+27.5)/55*55,v=-15+(A+20)/40*40;if(Bi(v,S)){this.respawnParticle(M,l,c);continue}let O=.3,N=.2;if(this.uSliceData&&this.vSliceData){const j=Math.min(d-1,Math.max(0,Math.round((25-v)/40*(d-1)))),I=Math.min(h-1,Math.max(0,Math.round((S-45)/55*(h-1)))),P=(_=this.uSliceData[j])==null?void 0:_[I],q=(y=this.vSliceData[j])==null?void 0:y[I];P!=null&&!isNaN(P)&&(O=P),q!=null&&!isNaN(q)&&(N=q)}const R=.08*this.particleSpeed;b+=O*R,A-=N*R,l[M*3]=b,l[M*3+2]=A}i.needsUpdate=!0,s.needsUpdate=!0}setArgoFloatsVisible(t){this.argoFloatsVisible=t,this.argoGroup.visible=t,this.trackGroup.visible=t}updateArgoFloats(t,i=null){for(;this.argoGroup.children.length>0;){const s=this.argoGroup.children[0];this.argoGroup.remove(s),s instanceof Bn&&(s.geometry.dispose(),Array.isArray(s.material)?s.material.forEach(l=>l.dispose()):s.material.dispose())}if(!(!this.argoFloatsVisible||t.length===0))for(const s of t){const l=i===s.id,c=(s.lon-45)/55*55-27.5,d=(s.lat- -15)/40*40-20,h=new rp(l?.6:.4,16,16),p=new N_({color:l?440020:16347926,emissive:l?561586:10105874,shininess:80}),m=new Bn(h,p);m.position.set(c,.5,d),m.userData={floatId:s.id,platform:s.platformId};const g=new nu(.7,1.1,32);g.rotateX(-Math.PI/2);const _=new Jc({color:l?3718648:16486972,transparent:!0,opacity:l?.8:.4,side:wi}),y=new Bn(g,_);y.position.set(c,.45,d),this.argoGroup.add(m),this.argoGroup.add(y)}}updateActiveTrack(t){for(;this.trackGroup.children.length>0;){const d=this.trackGroup.children[0];this.trackGroup.remove(d),d instanceof qo&&(d.geometry.dispose(),d.material.dispose())}if(!t||!t.points||t.points.length<2)return;const i=t.points.map(d=>{const h=(d.lon-45)/55*55-27.5,p=(d.lat- -15)/40*40-20;return new J(h,.4,p)}),s=new Sn().setFromPoints(i),l=new sb({color:440020,linewidth:2,scale:1,dashSize:.8,gapSize:.4}),c=new qo(s,l);c.computeLineDistances(),this.trackGroup.add(c)}hitTestFloat(t,i){if(!this.argoGroup.visible)return null;const s=new hb,l=new he(t,i);s.setFromCamera(l,this.camera);const c=s.intersectObjects(this.argoGroup.children,!0);for(const d of c)if(d.object.userData&&d.object.userData.floatId)return d.object.userData.floatId;return null}getPresetKeys(){return Object.keys(Yc)}getPresets(){return{...Yc}}handleResize(){if(this._disposed)return;const t=this.container.clientWidth,i=this.container.clientHeight;t===0||i===0||(this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,i))}dispose(){this._disposed=!0,this.animationId!==null&&cancelAnimationFrame(this.animationId),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.scene.traverse(t=>{var i,s;(t instanceof Bn||t instanceof qo||t instanceof Ic)&&((i=t.geometry)==null||i.dispose(),Array.isArray(t.material)?t.material.forEach(l=>l.dispose()):t.material&&t.material.dispose()),t instanceof C_&&((s=t.material.map)==null||s.dispose(),t.material.dispose())}),this.renderer.dispose(),this.renderer.domElement.parentElement&&this.renderer.domElement.parentElement.removeChild(this.renderer.domElement)}}const eR=ne.forwardRef(function(t,i){const s=ne.useRef(null),l=ne.useRef(null);ne.useEffect(()=>{if(!s.current)return;const p=new tR(s.current);return l.current=p,()=>{p.dispose(),l.current=null}},[]),ne.useEffect(()=>{l.current&&t.slice&&l.current.updateDataSlice(t.slice,t.colormap||"Thermal",t.reverseColor||!1)},[t.slice,t.colormap,t.reverseColor]),ne.useEffect(()=>{l.current&&(l.current.setParticlesVisible(t.showCurrents),l.current.updateVelocityField(t.velocityU||null,t.velocityV||null),t.particleSpeed!==void 0&&l.current.setParticleSpeed(t.particleSpeed))},[t.showCurrents,t.velocityU,t.velocityV,t.particleSpeed]),ne.useEffect(()=>{l.current&&(l.current.setArgoFloatsVisible(t.showArgo),l.current.updateArgoFloats(t.observations||[],t.selectedFloatId||null),l.current.updateActiveTrack(t.track||null))},[t.showArgo,t.observations,t.selectedFloatId,t.track]),ne.useImperativeHandle(i,()=>({flyTo:p=>{var m;return(m=l.current)==null?void 0:m.flyTo(p)},resetCamera:()=>{var p;return(p=l.current)==null?void 0:p.resetCamera()},setGridVisible:p=>{var m;return(m=l.current)==null?void 0:m.setGridVisible(p)},setColorScale:(p,m)=>{l.current&&t.slice&&l.current.updateDataSlice(t.slice,p,m)},setParticlesVisible:p=>{var m;return(m=l.current)==null?void 0:m.setParticlesVisible(p)}}),[t.slice]);const c=ne.useCallback(()=>{var p;(p=l.current)==null||p.resetCamera()},[]),d=ne.useCallback(p=>{var m;(m=l.current)==null||m.flyTo(p)},[]),h=ne.useCallback(p=>{if(!s.current)return;const m=s.current.getBoundingClientRect(),g=(p.clientX-m.left)/m.width,_=(p.clientY-m.top)/m.height,y=g*2-1,M=-(_*2)+1;if(l.current&&t.onSelectFloat){const b=l.current.hitTestFloat(y,M);if(b){t.onSelectFloat(b);return}}if(t.onProbeCoordinate){const b=45+g*55,A=25-_*40;t.onProbeCoordinate(Math.round(A*10)/10,Math.round(b*10)/10)}},[t.onProbeCoordinate,t.onSelectFloat]);return w.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",overflow:"hidden"},"aria-label":"3D Ocean Visualization Viewport",children:[w.jsx("div",{ref:s,onClick:h,style:{position:"absolute",inset:0,cursor:"grab"}}),w.jsxs("div",{style:{position:"absolute",top:"14px",right:"14px",display:"flex",flexDirection:"column",gap:"6px",zIndex:10},children:[w.jsx("button",{onClick:c,title:"Reset to Indian Ocean Overview","aria-label":"Reset camera to Indian Ocean Overview",style:{padding:"8px",borderRadius:"6px",background:"rgba(15, 23, 42, 0.8)",backdropFilter:"blur(8px)",border:"1px solid rgba(56, 189, 248, 0.25)",color:"#38bdf8",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"},children:w.jsx(cM,{size:16})}),Object.entries(Yc).map(([p,m])=>w.jsxs("button",{onClick:()=>d(p),title:`Fly to ${m.name}`,"aria-label":`Fly camera to ${m.name}`,style:{padding:"6px 10px",borderRadius:"5px",background:"rgba(15, 23, 42, 0.8)",backdropFilter:"blur(8px)",border:"1px solid rgba(255, 255, 255, 0.08)",color:"var(--text-muted)",cursor:"pointer",fontSize:"10px",fontWeight:600,display:"flex",alignItems:"center",gap:"6px",whiteSpace:"nowrap"},children:[w.jsx(JS,{size:10}),m.name]},p))]}),w.jsxs("div",{style:{position:"absolute",top:"14px",left:"14px",display:"flex",alignItems:"center",gap:"8px",background:"rgba(15, 23, 42, 0.8)",backdropFilter:"blur(8px)",padding:"6px 12px",borderRadius:"6px",border:"1px solid rgba(255, 255, 255, 0.08)",fontSize:"11px",zIndex:10},children:[w.jsx($d,{size:13,color:"#06b6d4"}),w.jsx("span",{className:"mono",style:{color:"var(--text-muted)"},children:"INDIAN OCEAN"}),w.jsx("span",{className:"mono",style:{color:"#06b6d4",fontWeight:700},children:"15°S–25°N, 45°E–100°E"})]}),w.jsxs("div",{style:{position:"absolute",bottom:"14px",right:"14px",background:"rgba(15, 23, 42, 0.7)",backdropFilter:"blur(8px)",padding:"5px 10px",borderRadius:"5px",border:"1px solid rgba(255, 255, 255, 0.06)",fontSize:"10px",color:"var(--text-dim)",zIndex:10,display:"flex",gap:"12px"},children:[w.jsx("span",{children:"🖱️ Drag: Orbit"}),w.jsx("span",{children:"⇧+Drag: Pan"}),w.jsx("span",{children:"Scroll: Zoom"})]})]})}),nR=()=>{var yt;const[r,t]=ne.useState(dS),[i,s]=ne.useState([]),[l,c]=ne.useState([]),[d,h]=ne.useState([]),[p,m]=ne.useState([]),[g,_]=ne.useState(null),[y,M]=ne.useState(null),[b,A]=ne.useState(null),[S,v]=ne.useState(null),[O,N]=ne.useState("Thermal"),[R,j]=ne.useState(!1),[I,P]=ne.useState("CHECKING..."),[q,U]=ne.useState(!0),[D,V]=ne.useState(null),[lt,ot]=ne.useState(!0),[dt,vt]=ne.useState(!0);ne.useEffect(()=>{let mt=!0;async function Rt(){var Bt;try{U(!0);const[Te,Ce,re,H,rn]=await Promise.all([Ti.getHealth().catch(()=>({status:"STANDALONE"})),Ti.getDatasets().catch(()=>[]),Ti.getDepths().catch(()=>[]),Ti.getTimes().catch(()=>[]),Ti.getObservations().catch(()=>[])]);if(!mt)return;P(Te.status||"ONLINE"),s(Ce),c(re),h(H),m(rn),z(12.5,66.2,0,"temperature",((Bt=H[0])==null?void 0:Bt.isoString)||"2026-08-20T00:00:00Z")}catch(Te){mt&&V(Te.message||"Failed to initialize scientific workspace")}finally{mt&&U(!1)}}return Rt(),()=>{mt=!1}},[]);const[B,Q]=ne.useState(null),[K,Mt]=ne.useState(null),Tt=ne.useCallback(async()=>{if(l.length===0||d.length===0)return;const mt=l[r.selectedDepthIndex]||l[0],Rt=d[r.selectedTimeIndex]||d[0];try{U(!0);const[Bt,Te,Ce]=await Promise.all([Ti.getSlice({variable:r.selectedVariable,depthMeters:mt.depthMeters,timeIso:Rt.isoString,datasetId:r.selectedDatasetId}),r.layers.velocityVectors.visible?Ti.getSlice({variable:"current_u",depthMeters:mt.depthMeters,timeIso:Rt.isoString,datasetId:r.selectedDatasetId}).catch(()=>null):Promise.resolve(null),r.layers.velocityVectors.visible?Ti.getSlice({variable:"current_v",depthMeters:mt.depthMeters,timeIso:Rt.isoString,datasetId:r.selectedDatasetId}).catch(()=>null):Promise.resolve(null)]);_(Bt),Q(Te),Mt(Ce),V(null)}catch(Bt){V(Bt.message||"Failed to fetch scientific slice")}finally{U(!1)}},[r.selectedVariable,r.selectedDepthIndex,r.selectedTimeIndex,r.selectedDatasetId,r.layers.velocityVectors.visible,l,d]);ne.useEffect(()=>{Tt()},[Tt]);const z=ne.useCallback((mt,Rt,Bt,Te,Ce)=>{var De,Gt;const re=Bt!==void 0?Bt:((De=l[r.selectedDepthIndex])==null?void 0:De.depthMeters)||0,H=Te||r.selectedVariable,rn=Ce||((Gt=d[r.selectedTimeIndex])==null?void 0:Gt.isoString)||"2026-08-20T00:00:00Z",ce=Us[H];let ae=null,jt="GOOD";if(g&&g.values){const L=Math.round((25-mt)/1),T=Math.round((Rt-45)/1);L>=0&&L<g.values.length&&T>=0&&T<g.values[0].length&&(ae=g.values[L][T])}ae===null&&(mt>=8&&mt<=25&&Rt>=70&&Rt<=86||mt>=12&&Rt<=55?(jt="LAND",ae=null):(ae=H==="temperature"?28.5-re/200*12:35.2,ae=Math.round(ae*100)/100)),t(L=>({...L,probedLocation:{lat:mt,lon:Rt,depthMeters:re,value:ae,variable:H,units:ce?ce.units:"",timestamp:rn.replace("T"," ").replace("Z"," UTC"),quality:jt}}))},[g,l,r.selectedDepthIndex,r.selectedVariable,r.selectedTimeIndex,d]),et=async mt=>{t(Rt=>({...Rt,selectedObservationId:mt}));try{const[Rt,Bt]=await Promise.all([Ti.getProfile(mt).catch(()=>null),Ti.getTrack(mt).catch(()=>null)]);M(Rt),A(Bt),v(null)}catch{M(null),A(null),v(null)}},St=async()=>{if(r.selectedObservationId)try{U(!0);const mt=await Ti.getComparison({profileId:r.selectedObservationId,variable:r.selectedVariable,datasetId:r.selectedDatasetId});v(mt)}catch(mt){V(mt.message||"Failed to compute scientific comparison")}finally{U(!1)}},Z=l[r.selectedDepthIndex]||{depthMeters:0},ft=d[r.selectedTimeIndex]||{isoString:"2026-08-20T00:00:00Z"},bt=i.find(mt=>mt.id===r.selectedDatasetId)||{title:"INCOIS Indian Ocean Numerical Reanalysis"};return w.jsxs("div",{style:{display:"flex",flexDirection:"column",height:"100vh",width:"100vw",background:"var(--bg-deep)",overflow:"hidden"},children:[w.jsx(CM,{engineStatus:I,datasetName:bt.title,isLive:!1,isLoading:q,onRefresh:Tt}),D&&w.jsxs("div",{style:{margin:"8px 14px 0 14px",padding:"8px 14px",background:"rgba(239, 68, 68, 0.2)",border:"1px solid rgba(239, 68, 68, 0.4)",borderRadius:"6px",display:"flex",alignItems:"center",gap:"8px",fontSize:"12px",color:"#fca5a5",zIndex:30},children:[w.jsx(wS,{size:15,color:"#ef4444"}),w.jsx("span",{children:D}),w.jsx("button",{onClick:()=>V(null),style:{marginLeft:"auto",background:"transparent",border:"none",color:"#fca5a5",cursor:"pointer",fontWeight:700},children:"✕"})]}),w.jsxs("main",{style:{flex:1,display:"grid",gridTemplateColumns:`${lt?"320px":"48px"} 1fr ${dt?"340px":"48px"}`,gap:"12px",padding:"10px 14px 14px 14px",overflow:"hidden",transition:"grid-template-columns 0.2s ease"},children:[w.jsxs("aside",{className:"glass-panel",style:{padding:lt?"14px":"10px 6px",display:"flex",flexDirection:"column",gap:"14px",overflowY:lt?"auto":"hidden",overflowX:"hidden"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:lt?"space-between":"center",alignItems:"center"},children:[lt&&w.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[w.jsx(xM,{size:14,color:"#38bdf8"}),w.jsx("span",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em"},children:"Control Room"})]}),w.jsx("button",{onClick:()=>ot(!lt),title:lt?"Collapse Controls":"Expand Controls",style:{background:"rgba(255,255,255,0.05)",border:"1px solid var(--border-subtle)",color:"var(--text-muted)",borderRadius:"4px",padding:"4px",cursor:"pointer",display:"flex",alignItems:"center"},children:lt?w.jsx(t_,{size:14}):w.jsx(e_,{size:14})})]}),lt&&w.jsxs(w.Fragment,{children:[w.jsx(wM,{selectedVariable:r.selectedVariable,onSelect:mt=>t(Rt=>({...Rt,selectedVariable:mt}))}),w.jsx(DM,{depths:l,selectedIndex:r.selectedDepthIndex,onSelectIndex:mt=>t(Rt=>({...Rt,selectedDepthIndex:mt}))}),w.jsx(UM,{times:d,selectedIndex:r.selectedTimeIndex,isPlaying:r.isPlayingTime,playbackFps:r.playbackFps,onSelectIndex:mt=>t(Rt=>({...Rt,selectedTimeIndex:mt})),onTogglePlay:()=>t(mt=>({...mt,isPlayingTime:!mt.isPlayingTime})),onSetFps:mt=>t(Rt=>({...Rt,playbackFps:mt}))}),w.jsx(LM,{layers:r.layers,onToggleLayer:mt=>t(Rt=>({...Rt,layers:{...Rt.layers,[mt]:{...Rt.layers[mt],visible:!Rt.layers[mt].visible}}})),onChangeOpacity:(mt,Rt)=>t(Bt=>({...Bt,layers:{...Bt.layers,[mt]:{...Bt.layers[mt],opacity:Rt}}}))})]})]}),w.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",display:"flex",flexDirection:"column",overflow:"hidden"},children:[w.jsx(eR,{dataset:r.selectedDatasetId,variable:r.selectedVariable,depth:Z.depthMeters,time:ft.isoString,showCurrents:r.layers.velocityVectors.visible,showArgo:r.layers.argoFloats.visible,slice:g,velocityU:B,velocityV:K,observations:p,selectedFloatId:r.selectedObservationId,track:b,colormap:O,reverseColor:R,onProbeCoordinate:(mt,Rt)=>z(mt,Rt),onSelectFloat:et}),w.jsxs("div",{style:{position:"absolute",bottom:"16px",left:"16px",right:"16px",display:"flex",justifyContent:"space-between",alignItems:"flex-end",gap:"16px",pointerEvents:"none",zIndex:10},children:[w.jsx("div",{style:{pointerEvents:"auto"},children:w.jsx(zM,{variable:r.selectedVariable,minObserved:g==null?void 0:g.minObserved,maxObserved:g==null?void 0:g.maxObserved,probedValue:(yt=r.probedLocation)==null?void 0:yt.value,activePalette:O,isReversed:R,onPaletteChange:(mt,Rt)=>{N(mt),j(Rt)}})}),w.jsx("div",{style:{pointerEvents:"auto"},children:w.jsx(PM,{times:d,selectedIndex:r.selectedTimeIndex,onSelectIndex:mt=>t(Rt=>({...Rt,selectedTimeIndex:mt}))})})]})]}),w.jsxs("aside",{className:"glass-panel",style:{padding:dt?"14px":"10px 6px",display:"flex",flexDirection:"column",gap:"14px",overflowY:dt?"auto":"hidden",overflowX:"hidden"},children:[w.jsxs("div",{style:{display:"flex",justifyContent:dt?"space-between":"center",alignItems:"center"},children:[w.jsx("button",{onClick:()=>vt(!dt),title:dt?"Collapse Inspector":"Expand Inspector",style:{background:"rgba(255,255,255,0.05)",border:"1px solid var(--border-subtle)",color:"var(--text-muted)",borderRadius:"4px",padding:"4px",cursor:"pointer",display:"flex",alignItems:"center"},children:dt?w.jsx(e_,{size:14}):w.jsx(t_,{size:14})}),dt&&w.jsx("span",{style:{fontSize:"11px",color:"var(--text-dim)",fontWeight:600},children:"TELEMETRY INSPECTION"})]}),dt&&w.jsx(NM,{selectedLocation:r.probedLocation,datasetId:r.selectedDatasetId,datasetName:bt.title,observations:p,selectedFloatId:r.selectedObservationId,activeProfile:y,onSelectFloat:et,onProbeCoordinate:(mt,Rt)=>z(mt,Rt),onTriggerComparison:St})]})]}),S&&w.jsx(OM,{comparison:S,onClose:()=>v(null)})]})};uS.createRoot(document.getElementById("root")).render(w.jsx(nS.StrictMode,{children:w.jsx(nR,{})}));

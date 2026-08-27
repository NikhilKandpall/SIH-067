var ky=Object.defineProperty;var Xy=(o,t,i)=>t in o?ky(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i;var Qe=(o,t,i)=>Xy(o,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function ev(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var od={exports:{}},Io={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I0;function Wy(){if(I0)return Io;I0=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:c}}return Io.Fragment=t,Io.jsx=i,Io.jsxs=i,Io}var B0;function jy(){return B0||(B0=1,od.exports=Wy()),od.exports}var B=jy(),ld={exports:{}},ie={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F0;function qy(){if(F0)return ie;F0=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),y=Symbol.iterator;function M(N){return N===null||typeof N!="object"?null:(N=y&&N[y]||N["@@iterator"],typeof N=="function"?N:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,S={};function v(N,nt,St){this.props=N,this.context=nt,this.refs=S,this.updater=St||T}v.prototype.isReactComponent={},v.prototype.setState=function(N,nt){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,nt,"setState")},v.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function I(){}I.prototype=v.prototype;function O(N,nt,St){this.props=N,this.context=nt,this.refs=S,this.updater=St||T}var w=O.prototype=new I;w.constructor=O,R(w,v.prototype),w.isPureReactComponent=!0;var Q=Array.isArray;function H(){}var z={H:null,A:null,T:null,S:null},K=Object.prototype.hasOwnProperty;function D(N,nt,St){var q=St.ref;return{$$typeof:o,type:N,key:nt,ref:q!==void 0?q:null,props:St}}function C(N,nt){return D(N.type,nt,N.props)}function V(N){return typeof N=="object"&&N!==null&&N.$$typeof===o}function ut(N){var nt={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(St){return nt[St]})}var ot=/\/+/g;function _t(N,nt){return typeof N=="object"&&N!==null&&N.key!=null?ut(""+N.key):nt.toString(36)}function et(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(H,H):(N.status="pending",N.then(function(nt){N.status==="pending"&&(N.status="fulfilled",N.value=nt)},function(nt){N.status==="pending"&&(N.status="rejected",N.reason=nt)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function U(N,nt,St,q,dt){var Mt=typeof N;(Mt==="undefined"||Mt==="boolean")&&(N=null);var xt=!1;if(N===null)xt=!0;else switch(Mt){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(N.$$typeof){case o:case t:xt=!0;break;case g:return xt=N._init,U(xt(N._payload),nt,St,q,dt)}}if(xt)return dt=dt(N),xt=q===""?"."+_t(N,0):q,Q(dt)?(St="",xt!=null&&(St=xt.replace(ot,"$&/")+"/"),U(dt,nt,St,"",function(Kt){return Kt})):dt!=null&&(V(dt)&&(dt=C(dt,St+(dt.key==null||N&&N.key===dt.key?"":(""+dt.key).replace(ot,"$&/")+"/")+xt)),nt.push(dt)),1;xt=0;var zt=q===""?".":q+":";if(Q(N))for(var Xt=0;Xt<N.length;Xt++)q=N[Xt],Mt=zt+_t(q,Xt),xt+=U(q,nt,St,Mt,dt);else if(Xt=M(N),typeof Xt=="function")for(N=Xt.call(N),Xt=0;!(q=N.next()).done;)q=q.value,Mt=zt+_t(q,Xt++),xt+=U(q,nt,St,Mt,dt);else if(Mt==="object"){if(typeof N.then=="function")return U(et(N),nt,St,q,dt);throw nt=String(N),Error("Objects are not valid as a React child (found: "+(nt==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":nt)+"). If you meant to render a collection of children, use an array instead.")}return xt}function X(N,nt,St){if(N==null)return N;var q=[],dt=0;return U(N,q,"","",function(Mt){return nt.call(St,Mt,dt++)}),q}function Y(N){if(N._status===-1){var nt=N._result;nt=nt(),nt.then(function(St){(N._status===0||N._status===-1)&&(N._status=1,N._result=St)},function(St){(N._status===0||N._status===-1)&&(N._status=2,N._result=St)}),N._status===-1&&(N._status=0,N._result=nt)}if(N._status===1)return N._result.default;throw N._result}var yt=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var nt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(nt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)},bt={map:X,forEach:function(N,nt,St){X(N,function(){nt.apply(this,arguments)},St)},count:function(N){var nt=0;return X(N,function(){nt++}),nt},toArray:function(N){return X(N,function(nt){return nt})||[]},only:function(N){if(!V(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return ie.Activity=x,ie.Children=bt,ie.Component=v,ie.Fragment=i,ie.Profiler=l,ie.PureComponent=O,ie.StrictMode=s,ie.Suspense=m,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,ie.__COMPILER_RUNTIME={__proto__:null,c:function(N){return z.H.useMemoCache(N)}},ie.cache=function(N){return function(){return N.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(N,nt,St){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var q=R({},N.props),dt=N.key;if(nt!=null)for(Mt in nt.key!==void 0&&(dt=""+nt.key),nt)!K.call(nt,Mt)||Mt==="key"||Mt==="__self"||Mt==="__source"||Mt==="ref"&&nt.ref===void 0||(q[Mt]=nt[Mt]);var Mt=arguments.length-2;if(Mt===1)q.children=St;else if(1<Mt){for(var xt=Array(Mt),zt=0;zt<Mt;zt++)xt[zt]=arguments[zt+2];q.children=xt}return D(N.type,dt,q)},ie.createContext=function(N){return N={$$typeof:d,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:c,_context:N},N},ie.createElement=function(N,nt,St){var q,dt={},Mt=null;if(nt!=null)for(q in nt.key!==void 0&&(Mt=""+nt.key),nt)K.call(nt,q)&&q!=="key"&&q!=="__self"&&q!=="__source"&&(dt[q]=nt[q]);var xt=arguments.length-2;if(xt===1)dt.children=St;else if(1<xt){for(var zt=Array(xt),Xt=0;Xt<xt;Xt++)zt[Xt]=arguments[Xt+2];dt.children=zt}if(N&&N.defaultProps)for(q in xt=N.defaultProps,xt)dt[q]===void 0&&(dt[q]=xt[q]);return D(N,Mt,dt)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(N){return{$$typeof:h,render:N}},ie.isValidElement=V,ie.lazy=function(N){return{$$typeof:g,_payload:{_status:-1,_result:N},_init:Y}},ie.memo=function(N,nt){return{$$typeof:p,type:N,compare:nt===void 0?null:nt}},ie.startTransition=function(N){var nt=z.T,St={};z.T=St;try{var q=N(),dt=z.S;dt!==null&&dt(St,q),typeof q=="object"&&q!==null&&typeof q.then=="function"&&q.then(H,yt)}catch(Mt){yt(Mt)}finally{nt!==null&&St.types!==null&&(nt.types=St.types),z.T=nt}},ie.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},ie.use=function(N){return z.H.use(N)},ie.useActionState=function(N,nt,St){return z.H.useActionState(N,nt,St)},ie.useCallback=function(N,nt){return z.H.useCallback(N,nt)},ie.useContext=function(N){return z.H.useContext(N)},ie.useDebugValue=function(){},ie.useDeferredValue=function(N,nt){return z.H.useDeferredValue(N,nt)},ie.useEffect=function(N,nt){return z.H.useEffect(N,nt)},ie.useEffectEvent=function(N){return z.H.useEffectEvent(N)},ie.useId=function(){return z.H.useId()},ie.useImperativeHandle=function(N,nt,St){return z.H.useImperativeHandle(N,nt,St)},ie.useInsertionEffect=function(N,nt){return z.H.useInsertionEffect(N,nt)},ie.useLayoutEffect=function(N,nt){return z.H.useLayoutEffect(N,nt)},ie.useMemo=function(N,nt){return z.H.useMemo(N,nt)},ie.useOptimistic=function(N,nt){return z.H.useOptimistic(N,nt)},ie.useReducer=function(N,nt,St){return z.H.useReducer(N,nt,St)},ie.useRef=function(N){return z.H.useRef(N)},ie.useState=function(N){return z.H.useState(N)},ie.useSyncExternalStore=function(N,nt,St){return z.H.useSyncExternalStore(N,nt,St)},ie.useTransition=function(){return z.H.useTransition()},ie.version="19.2.8",ie}var H0;function Hh(){return H0||(H0=1,ld.exports=qy()),ld.exports}var Te=Hh();const Yy=ev(Te);var cd={exports:{}},Bo={},ud={exports:{}},fd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G0;function Zy(){return G0||(G0=1,function(o){function t(U,X){var Y=U.length;U.push(X);t:for(;0<Y;){var yt=Y-1>>>1,bt=U[yt];if(0<l(bt,X))U[yt]=X,U[Y]=bt,Y=yt;else break t}}function i(U){return U.length===0?null:U[0]}function s(U){if(U.length===0)return null;var X=U[0],Y=U.pop();if(Y!==X){U[0]=Y;t:for(var yt=0,bt=U.length,N=bt>>>1;yt<N;){var nt=2*(yt+1)-1,St=U[nt],q=nt+1,dt=U[q];if(0>l(St,Y))q<bt&&0>l(dt,St)?(U[yt]=dt,U[q]=Y,yt=q):(U[yt]=St,U[nt]=Y,yt=nt);else if(q<bt&&0>l(dt,Y))U[yt]=dt,U[q]=Y,yt=q;else break t}}return X}function l(U,X){var Y=U.sortIndex-X.sortIndex;return Y!==0?Y:U.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],p=[],g=1,x=null,y=3,M=!1,T=!1,R=!1,S=!1,v=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function w(U){for(var X=i(p);X!==null;){if(X.callback===null)s(p);else if(X.startTime<=U)s(p),X.sortIndex=X.expirationTime,t(m,X);else break;X=i(p)}}function Q(U){if(R=!1,w(U),!T)if(i(m)!==null)T=!0,H||(H=!0,ut());else{var X=i(p);X!==null&&et(Q,X.startTime-U)}}var H=!1,z=-1,K=5,D=-1;function C(){return S?!0:!(o.unstable_now()-D<K)}function V(){if(S=!1,H){var U=o.unstable_now();D=U;var X=!0;try{t:{T=!1,R&&(R=!1,I(z),z=-1),M=!0;var Y=y;try{e:{for(w(U),x=i(m);x!==null&&!(x.expirationTime>U&&C());){var yt=x.callback;if(typeof yt=="function"){x.callback=null,y=x.priorityLevel;var bt=yt(x.expirationTime<=U);if(U=o.unstable_now(),typeof bt=="function"){x.callback=bt,w(U),X=!0;break e}x===i(m)&&s(m),w(U)}else s(m);x=i(m)}if(x!==null)X=!0;else{var N=i(p);N!==null&&et(Q,N.startTime-U),X=!1}}break t}finally{x=null,y=Y,M=!1}X=void 0}}finally{X?ut():H=!1}}}var ut;if(typeof O=="function")ut=function(){O(V)};else if(typeof MessageChannel<"u"){var ot=new MessageChannel,_t=ot.port2;ot.port1.onmessage=V,ut=function(){_t.postMessage(null)}}else ut=function(){v(V,0)};function et(U,X){z=v(function(){U(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(U){U.callback=null},o.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):K=0<U?Math.floor(1e3/U):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(U){switch(y){case 1:case 2:case 3:var X=3;break;default:X=y}var Y=y;y=X;try{return U()}finally{y=Y}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(U,X){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var Y=y;y=U;try{return X()}finally{y=Y}},o.unstable_scheduleCallback=function(U,X,Y){var yt=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?yt+Y:yt):Y=yt,U){case 1:var bt=-1;break;case 2:bt=250;break;case 5:bt=1073741823;break;case 4:bt=1e4;break;default:bt=5e3}return bt=Y+bt,U={id:g++,callback:X,priorityLevel:U,startTime:Y,expirationTime:bt,sortIndex:-1},Y>yt?(U.sortIndex=Y,t(p,U),i(m)===null&&U===i(p)&&(R?(I(z),z=-1):R=!0,et(Q,Y-yt))):(U.sortIndex=bt,t(m,U),T||M||(T=!0,H||(H=!0,ut()))),U},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(U){var X=y;return function(){var Y=y;y=X;try{return U.apply(this,arguments)}finally{y=Y}}}}(fd)),fd}var V0;function Ky(){return V0||(V0=1,ud.exports=Zy()),ud.exports}var dd={exports:{}},wn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k0;function Qy(){if(k0)return wn;k0=1;var o=Hh();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,p,g){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:""+x,children:m,containerInfo:p,implementation:g}}var d=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.createPortal=function(m,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,g)},wn.flushSync=function(m){var p=d.T,g=s.p;try{if(d.T=null,s.p=2,m)return m()}finally{d.T=p,s.p=g,s.d.f()}},wn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},wn.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},wn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var g=p.as,x=h(g,p.crossOrigin),y=typeof p.integrity=="string"?p.integrity:void 0,M=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:x,integrity:y,fetchPriority:M}):g==="script"&&s.d.X(m,{crossOrigin:x,integrity:y,fetchPriority:M,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},wn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=h(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},wn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,x=h(g,p.crossOrigin);s.d.L(m,g,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},wn.preloadModule=function(m,p){if(typeof m=="string")if(p){var g=h(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},wn.requestFormReset=function(m){s.d.r(m)},wn.unstable_batchedUpdates=function(m,p){return m(p)},wn.useFormState=function(m,p,g){return d.H.useFormState(m,p,g)},wn.useFormStatus=function(){return d.H.useHostTransitionStatus()},wn.version="19.2.8",wn}var X0;function Jy(){if(X0)return dd.exports;X0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),dd.exports=Qy(),dd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var W0;function $y(){if(W0)return Bo;W0=1;var o=Ky(),t=Hh(),i=Jy();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(s(188))}function p(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),e;if(f===r)return m(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,E=u.child;E;){if(E===a){_=!0,a=u,r=f;break}if(E===r){_=!0,r=u,a=f;break}E=E.sibling}if(!_){for(E=f.child;E;){if(E===a){_=!0,a=f,r=u;break}if(E===r){_=!0,r=f,a=u;break}E=E.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var x=Object.assign,y=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),I=Symbol.for("react.consumer"),O=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),z=Symbol.for("react.memo"),K=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),C=Symbol.for("react.memo_cache_sentinel"),V=Symbol.iterator;function ut(e){return e===null||typeof e!="object"?null:(e=V&&e[V]||e["@@iterator"],typeof e=="function"?e:null)}var ot=Symbol.for("react.client.reference");function _t(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ot?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case R:return"Fragment";case v:return"Profiler";case S:return"StrictMode";case Q:return"Suspense";case H:return"SuspenseList";case D:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case T:return"Portal";case O:return e.displayName||"Context";case I:return(e._context.displayName||"Context")+".Consumer";case w:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case z:return n=e.displayName||null,n!==null?n:_t(e.type)||"Memo";case K:n=e._payload,e=e._init;try{return _t(e(n))}catch{}}return null}var et=Array.isArray,U=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y={pending:!1,data:null,method:null,action:null},yt=[],bt=-1;function N(e){return{current:e}}function nt(e){0>bt||(e.current=yt[bt],yt[bt]=null,bt--)}function St(e,n){bt++,yt[bt]=e.current,e.current=n}var q=N(null),dt=N(null),Mt=N(null),xt=N(null);function zt(e,n){switch(St(Mt,n),St(dt,e),St(q,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?r0(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=r0(n),e=o0(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}nt(q),St(q,e)}function Xt(){nt(q),nt(dt),nt(Mt)}function Kt(e){e.memoizedState!==null&&St(xt,e);var n=q.current,a=o0(n,e.type);n!==a&&(St(dt,e),St(q,a))}function Xe(e){dt.current===e&&(nt(q),nt(dt)),xt.current===e&&(nt(xt),No._currentValue=Y)}var Ve,de;function F(e){if(Ve===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ve=n&&n[1]||"",de=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ve+e+de}var Rn=!1;function ce(e,n){if(!e||Rn)return"";Rn=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(lt){var it=lt}Reflect.construct(e,[],gt)}else{try{gt.call()}catch(lt){it=lt}e.call(gt.prototype)}}else{try{throw Error()}catch(lt){it=lt}(gt=e())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(lt){if(lt&&it&&typeof lt.stack=="string")return[lt.stack,it.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],E=f[1];if(_&&E){var P=_.split(`
`),tt=E.split(`
`);for(u=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;u<tt.length&&!tt[u].includes("DetermineComponentFrameRoot");)u++;if(r===P.length||u===tt.length)for(r=P.length-1,u=tt.length-1;1<=r&&0<=u&&P[r]!==tt[u];)u--;for(;1<=r&&0<=u;r--,u--)if(P[r]!==tt[u]){if(r!==1||u!==1)do if(r--,u--,0>u||P[r]!==tt[u]){var ft=`
`+P[r].replace(" at new "," at ");return e.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",e.displayName)),ft}while(1<=r&&0<=u);break}}}finally{Rn=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?F(a):""}function me(e,n){switch(e.tag){case 26:case 27:case 5:return F(e.type);case 16:return F("Lazy");case 13:return e.child!==n&&n!==null?F("Suspense Fallback"):F("Suspense");case 19:return F("SuspenseList");case 0:case 15:return ce(e.type,!1);case 11:return ce(e.type.render,!1);case 1:return ce(e.type,!0);case 31:return F("Activity");default:return""}}function Wt(e){try{var n="",a=null;do n+=me(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Le=Object.prototype.hasOwnProperty,kt=o.unstable_scheduleCallback,L=o.unstable_cancelCallback,b=o.unstable_shouldYield,at=o.unstable_requestPaint,ht=o.unstable_now,Et=o.unstable_getCurrentPriorityLevel,mt=o.unstable_ImmediatePriority,Gt=o.unstable_UserBlockingPriority,wt=o.unstable_NormalPriority,It=o.unstable_LowPriority,ge=o.unstable_IdlePriority,At=o.log,Bt=o.unstable_setDisableYieldValue,Zt=null,Vt=null;function Ot(e){if(typeof At=="function"&&Bt(e),Vt&&typeof Vt.setStrictMode=="function")try{Vt.setStrictMode(Zt,e)}catch{}}var Jt=Math.clz32?Math.clz32:W,ae=Math.log,ze=Math.LN2;function W(e){return e>>>=0,e===0?32:31-(ae(e)/ze|0)|0}var Rt=256,ct=262144,vt=4194304;function Ct(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Dt(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,f=e.suspendedLanes,_=e.pingedLanes;e=e.warmLanes;var E=r&134217727;return E!==0?(r=E&~f,r!==0?u=Ct(r):(_&=E,_!==0?u=Ct(_):a||(a=E&~e,a!==0&&(u=Ct(a))))):(E=r&~f,E!==0?u=Ct(E):_!==0?u=Ct(_):a||(a=r&~e,a!==0&&(u=Ct(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function $t(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Ze(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dn(){var e=vt;return vt<<=1,(vt&62914560)===0&&(vt=4194304),e}function be(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function yn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function _i(e,n,a,r,u,f){var _=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var E=e.entanglements,P=e.expirationTimes,tt=e.hiddenUpdates;for(a=_&~a;0<a;){var ft=31-Jt(a),gt=1<<ft;E[ft]=0,P[ft]=-1;var it=tt[ft];if(it!==null)for(tt[ft]=null,ft=0;ft<it.length;ft++){var lt=it[ft];lt!==null&&(lt.lane&=-536870913)}a&=~gt}r!==0&&Xr(e,r,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(_&~n))}function Xr(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-Jt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Wr(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-Jt(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function Di(e,n){var a=n&-n;return a=(a&42)!==0?1:Ka(a),(a&(e.suspendedLanes|n))!==0?0:a}function Ka(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ls(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function jr(){var e=X.p;return e!==0?e:(e=window.event,e===void 0?32:D0(e.type))}function Qa(e,n){var a=X.p;try{return X.p=e,n()}finally{X.p=a}}var vi=Math.random().toString(36).slice(2),Je="__reactFiber$"+vi,Sn="__reactProps$"+vi,Hi="__reactContainer$"+vi,qr="__reactEvents$"+vi,tu="__reactListeners$"+vi,eu="__reactHandles$"+vi,el="__reactResources$"+vi,Ja="__reactMarker$"+vi;function Yr(e){delete e[Je],delete e[Sn],delete e[qr],delete e[tu],delete e[eu]}function A(e){var n=e[Je];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Hi]||a[Je]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=p0(e);e!==null;){if(a=e[Je])return a;e=p0(e)}return n}e=a,a=e.parentNode}return null}function j(e){if(e=e[Je]||e[Hi]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function st(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function rt(e){var n=e[el];return n||(n=e[el]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function k(e){e[Ja]=!0}var Tt=new Set,Ut={};function Nt(e,n){Pt(e,n),Pt(e+"Capture",n)}function Pt(e,n){for(Ut[e]=n,e=0;e<n.length;e++)Tt.add(n[e])}var te=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ee={},jt={};function xe(e){return Le.call(jt,e)?!0:Le.call(ee,e)?!1:te.test(e)?jt[e]=!0:(ee[e]=!0,!1)}function ye(e,n,a){if(xe(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function We(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function Ae(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+r)}}function ne(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Yt(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function hn(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ee(e){if(!e._valueTracker){var n=Yt(e)?"checked":"value";e._valueTracker=hn(e,n,""+e[n])}}function Fn(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=Yt(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}function xi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Ln=/[\n"\\]/g;function _n(e){return e.replace(Ln,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Pe(e,n,a,r,u,f,_,E){e.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?e.type=_:e.removeAttribute("type"),n!=null?_==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ne(n)):e.value!==""+ne(n)&&(e.value=""+ne(n)):_!=="submit"&&_!=="reset"||e.removeAttribute("value"),n!=null?Cn(e,_,ne(n)):a!=null?Cn(e,_,ne(a)):r!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?e.name=""+ne(E):e.removeAttribute("name")}function Nn(e,n,a,r,u,f,_,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Ee(e);return}a=a!=null?""+ne(a):"",n=n!=null?""+ne(n):a,E||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=E?e.checked:!!r,e.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(e.name=_),Ee(e)}function Cn(e,n,a){n==="number"&&xi(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function $e(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+ne(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Mn(e,n,a){if(n!=null&&(n=""+ne(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ne(a):""}function Ns(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(et(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ne(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),Ee(e)}function Hn(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Bv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ip(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||Bv.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function ap(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&ip(e,u,r)}else for(var f in n)n.hasOwnProperty(f)&&ip(e,f,n[f])}function nu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Hv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function nl(e){return Hv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Gi(){}var iu=null;function au(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Os=null,zs=null;function sp(e){var n=j(e);if(n&&(e=n.stateNode)){var a=e[Sn]||null;t:switch(e=n.stateNode,n.type){case"input":if(Pe(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_n(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[Sn]||null;if(!u)throw Error(s(90));Pe(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&Fn(r)}break t;case"textarea":Mn(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&$e(e,!!a.multiple,n,!1)}}}var su=!1;function rp(e,n,a){if(su)return e(n,a);su=!0;try{var r=e(n);return r}finally{if(su=!1,(Os!==null||zs!==null)&&(kl(),Os&&(n=Os,e=zs,zs=Os=null,sp(n),e)))for(n=0;n<e.length;n++)sp(e[n])}}function Zr(e,n){var a=e.stateNode;if(a===null)return null;var r=a[Sn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Vi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ru=!1;if(Vi)try{var Kr={};Object.defineProperty(Kr,"passive",{get:function(){ru=!0}}),window.addEventListener("test",Kr,Kr),window.removeEventListener("test",Kr,Kr)}catch{ru=!1}var pa=null,ou=null,il=null;function op(){if(il)return il;var e,n=ou,a=n.length,r,u="value"in pa?pa.value:pa.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var _=a-e;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return il=u.slice(e,1<r?1-r:void 0)}function al(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function sl(){return!0}function lp(){return!1}function Gn(e){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var E in e)e.hasOwnProperty(E)&&(a=e[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?sl:lp,this.isPropagationStopped=lp,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=sl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=sl)},persist:function(){},isPersistent:sl}),n}var $a={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rl=Gn($a),Qr=x({},$a,{view:0,detail:0}),Gv=Gn(Qr),lu,cu,Jr,ol=x({},Qr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Jr&&(Jr&&e.type==="mousemove"?(lu=e.screenX-Jr.screenX,cu=e.screenY-Jr.screenY):cu=lu=0,Jr=e),lu)},movementY:function(e){return"movementY"in e?e.movementY:cu}}),cp=Gn(ol),Vv=x({},ol,{dataTransfer:0}),kv=Gn(Vv),Xv=x({},Qr,{relatedTarget:0}),uu=Gn(Xv),Wv=x({},$a,{animationName:0,elapsedTime:0,pseudoElement:0}),jv=Gn(Wv),qv=x({},$a,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Yv=Gn(qv),Zv=x({},$a,{data:0}),up=Gn(Zv),Kv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $v(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Jv[e])?!!n[e]:!1}function fu(){return $v}var tx=x({},Qr,{key:function(e){if(e.key){var n=Kv[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=al(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Qv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fu,charCode:function(e){return e.type==="keypress"?al(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?al(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ex=Gn(tx),nx=x({},ol,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),fp=Gn(nx),ix=x({},Qr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fu}),ax=Gn(ix),sx=x({},$a,{propertyName:0,elapsedTime:0,pseudoElement:0}),rx=Gn(sx),ox=x({},ol,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),lx=Gn(ox),cx=x({},$a,{newState:0,oldState:0}),ux=Gn(cx),fx=[9,13,27,32],du=Vi&&"CompositionEvent"in window,$r=null;Vi&&"documentMode"in document&&($r=document.documentMode);var dx=Vi&&"TextEvent"in window&&!$r,dp=Vi&&(!du||$r&&8<$r&&11>=$r),hp=" ",pp=!1;function mp(e,n){switch(e){case"keyup":return fx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ps=!1;function hx(e,n){switch(e){case"compositionend":return gp(n);case"keypress":return n.which!==32?null:(pp=!0,hp);case"textInput":return e=n.data,e===hp&&pp?null:e;default:return null}}function px(e,n){if(Ps)return e==="compositionend"||!du&&mp(e,n)?(e=op(),il=ou=pa=null,Ps=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return dp&&n.locale!=="ko"?null:n.data;default:return null}}var mx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _p(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!mx[e.type]:n==="textarea"}function vp(e,n,a,r){Os?zs?zs.push(r):zs=[r]:Os=r,n=Kl(n,"onChange"),0<n.length&&(a=new rl("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var to=null,eo=null;function gx(e){t0(e,0)}function ll(e){var n=st(e);if(Fn(n))return e}function xp(e,n){if(e==="change")return n}var yp=!1;if(Vi){var hu;if(Vi){var pu="oninput"in document;if(!pu){var Sp=document.createElement("div");Sp.setAttribute("oninput","return;"),pu=typeof Sp.oninput=="function"}hu=pu}else hu=!1;yp=hu&&(!document.documentMode||9<document.documentMode)}function Mp(){to&&(to.detachEvent("onpropertychange",Ep),eo=to=null)}function Ep(e){if(e.propertyName==="value"&&ll(eo)){var n=[];vp(n,eo,e,au(e)),rp(gx,n)}}function _x(e,n,a){e==="focusin"?(Mp(),to=n,eo=a,to.attachEvent("onpropertychange",Ep)):e==="focusout"&&Mp()}function vx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ll(eo)}function xx(e,n){if(e==="click")return ll(n)}function yx(e,n){if(e==="input"||e==="change")return ll(n)}function Sx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Yn=typeof Object.is=="function"?Object.is:Sx;function no(e,n){if(Yn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Le.call(n,u)||!Yn(e[u],n[u]))return!1}return!0}function bp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Tp(e,n){var a=bp(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=bp(a)}}function Ap(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Ap(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Rp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=xi(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=xi(e.document)}return n}function mu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Mx=Vi&&"documentMode"in document&&11>=document.documentMode,Is=null,gu=null,io=null,_u=!1;function Cp(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;_u||Is==null||Is!==xi(r)||(r=Is,"selectionStart"in r&&mu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),io&&no(io,r)||(io=r,r=Kl(gu,"onSelect"),0<r.length&&(n=new rl("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=Is)))}function ts(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Bs={animationend:ts("Animation","AnimationEnd"),animationiteration:ts("Animation","AnimationIteration"),animationstart:ts("Animation","AnimationStart"),transitionrun:ts("Transition","TransitionRun"),transitionstart:ts("Transition","TransitionStart"),transitioncancel:ts("Transition","TransitionCancel"),transitionend:ts("Transition","TransitionEnd")},vu={},wp={};Vi&&(wp=document.createElement("div").style,"AnimationEvent"in window||(delete Bs.animationend.animation,delete Bs.animationiteration.animation,delete Bs.animationstart.animation),"TransitionEvent"in window||delete Bs.transitionend.transition);function es(e){if(vu[e])return vu[e];if(!Bs[e])return e;var n=Bs[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in wp)return vu[e]=n[a];return e}var Dp=es("animationend"),Up=es("animationiteration"),Lp=es("animationstart"),Ex=es("transitionrun"),bx=es("transitionstart"),Tx=es("transitioncancel"),Np=es("transitionend"),Op=new Map,xu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");xu.push("scrollEnd");function yi(e,n){Op.set(e,n),Nt(n,[e])}var cl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ai=[],Fs=0,yu=0;function ul(){for(var e=Fs,n=yu=Fs=0;n<e;){var a=ai[n];ai[n++]=null;var r=ai[n];ai[n++]=null;var u=ai[n];ai[n++]=null;var f=ai[n];if(ai[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&zp(a,u,f)}}function fl(e,n,a,r){ai[Fs++]=e,ai[Fs++]=n,ai[Fs++]=a,ai[Fs++]=r,yu|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Su(e,n,a,r){return fl(e,n,a,r),dl(e)}function ns(e,n){return fl(e,null,null,n),dl(e)}function zp(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Jt(a),e=f.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function dl(e){if(50<Ao)throw Ao=0,Uf=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Hs={};function Ax(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(e,n,a,r){return new Ax(e,n,a,r)}function Mu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ki(e,n){var a=e.alternate;return a===null?(a=Zn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Pp(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function hl(e,n,a,r,u,f){var _=0;if(r=e,typeof e=="function")Mu(e)&&(_=1);else if(typeof e=="string")_=Uy(e,a,q.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case D:return e=Zn(31,a,n,u),e.elementType=D,e.lanes=f,e;case R:return is(a.children,u,f,n);case S:_=8,u|=24;break;case v:return e=Zn(12,a,n,u|2),e.elementType=v,e.lanes=f,e;case Q:return e=Zn(13,a,n,u),e.elementType=Q,e.lanes=f,e;case H:return e=Zn(19,a,n,u),e.elementType=H,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case O:_=10;break t;case I:_=9;break t;case w:_=11;break t;case z:_=14;break t;case K:_=16,r=null;break t}_=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=Zn(_,a,n,u),n.elementType=e,n.type=r,n.lanes=f,n}function is(e,n,a,r){return e=Zn(7,e,r,n),e.lanes=a,e}function Eu(e,n,a){return e=Zn(6,e,null,n),e.lanes=a,e}function Ip(e){var n=Zn(18,null,null,0);return n.stateNode=e,n}function bu(e,n,a){return n=Zn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Bp=new WeakMap;function si(e,n){if(typeof e=="object"&&e!==null){var a=Bp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Wt(n)},Bp.set(e,n),n)}return{value:e,source:n,stack:Wt(n)}}var Gs=[],Vs=0,pl=null,ao=0,ri=[],oi=0,ma=null,Ui=1,Li="";function Xi(e,n){Gs[Vs++]=ao,Gs[Vs++]=pl,pl=e,ao=n}function Fp(e,n,a){ri[oi++]=Ui,ri[oi++]=Li,ri[oi++]=ma,ma=e;var r=Ui;e=Li;var u=32-Jt(r)-1;r&=~(1<<u),a+=1;var f=32-Jt(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Ui=1<<32-Jt(n)+u|a<<u|r,Li=f+e}else Ui=1<<f|a<<u|r,Li=e}function Tu(e){e.return!==null&&(Xi(e,1),Fp(e,1,0))}function Au(e){for(;e===pl;)pl=Gs[--Vs],Gs[Vs]=null,ao=Gs[--Vs],Gs[Vs]=null;for(;e===ma;)ma=ri[--oi],ri[oi]=null,Li=ri[--oi],ri[oi]=null,Ui=ri[--oi],ri[oi]=null}function Hp(e,n){ri[oi++]=Ui,ri[oi++]=Li,ri[oi++]=ma,Ui=n.id,Li=n.overflow,ma=e}var En=null,je=null,Se=!1,ga=null,li=!1,Ru=Error(s(519));function _a(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw so(si(n,e)),Ru}function Gp(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Je]=e,n[Sn]=r,a){case"dialog":pe("cancel",n),pe("close",n);break;case"iframe":case"object":case"embed":pe("load",n);break;case"video":case"audio":for(a=0;a<Co.length;a++)pe(Co[a],n);break;case"source":pe("error",n);break;case"img":case"image":case"link":pe("error",n),pe("load",n);break;case"details":pe("toggle",n);break;case"input":pe("invalid",n),Nn(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":pe("invalid",n);break;case"textarea":pe("invalid",n),Ns(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||a0(n.textContent,a)?(r.popover!=null&&(pe("beforetoggle",n),pe("toggle",n)),r.onScroll!=null&&pe("scroll",n),r.onScrollEnd!=null&&pe("scrollend",n),r.onClick!=null&&(n.onclick=Gi),n=!0):n=!1,n||_a(e,!0)}function Vp(e){for(En=e.return;En;)switch(En.tag){case 5:case 31:case 13:li=!1;return;case 27:case 3:li=!0;return;default:En=En.return}}function ks(e){if(e!==En)return!1;if(!Se)return Vp(e),Se=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||jf(e.type,e.memoizedProps)),a=!a),a&&je&&_a(e),Vp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));je=h0(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));je=h0(e)}else n===27?(n=je,Ua(e.type)?(e=Qf,Qf=null,je=e):je=n):je=En?ui(e.stateNode.nextSibling):null;return!0}function as(){je=En=null,Se=!1}function Cu(){var e=ga;return e!==null&&(Wn===null?Wn=e:Wn.push.apply(Wn,e),ga=null),e}function so(e){ga===null?ga=[e]:ga.push(e)}var wu=N(null),ss=null,Wi=null;function va(e,n,a){St(wu,n._currentValue),n._currentValue=a}function ji(e){e._currentValue=wu.current,nt(wu)}function Du(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Uu(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var E=f;f=u;for(var P=0;P<n.length;P++)if(E.context===n[P]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),Du(f.return,a,e),r||(_=null);break t}f=E.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),Du(_,a,e),_=null}else _=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===e){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Xs(e,n,a,r){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var E=u.type;Yn(u.pendingProps.value,_.value)||(e!==null?e.push(E):e=[E])}}else if(u===xt.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(No):e=[No])}u=u.return}e!==null&&Uu(n,e,a,r),n.flags|=262144}function ml(e){for(e=e.firstContext;e!==null;){if(!Yn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function rs(e){ss=e,Wi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function bn(e){return kp(ss,e)}function gl(e,n){return ss===null&&rs(e),kp(e,n)}function kp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Wi===null){if(e===null)throw Error(s(308));Wi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Wi=Wi.next=n;return a}var Rx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},Cx=o.unstable_scheduleCallback,wx=o.unstable_NormalPriority,rn={$$typeof:O,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Lu(){return{controller:new Rx,data:new Map,refCount:0}}function ro(e){e.refCount--,e.refCount===0&&Cx(wx,function(){e.controller.abort()})}var oo=null,Nu=0,Ws=0,js=null;function Dx(e,n){if(oo===null){var a=oo=[];Nu=0,Ws=If(),js={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Nu++,n.then(Xp,Xp),n}function Xp(){if(--Nu===0&&oo!==null){js!==null&&(js.status="fulfilled");var e=oo;oo=null,Ws=0,js=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Ux(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Wp=U.S;U.S=function(e,n){Cg=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Dx(e,n),Wp!==null&&Wp(e,n)};var os=N(null);function Ou(){var e=os.current;return e!==null?e:ke.pooledCache}function _l(e,n){n===null?St(os,os.current):St(os,n.pool)}function jp(){var e=Ou();return e===null?null:{parent:rn._currentValue,pool:e}}var qs=Error(s(460)),zu=Error(s(474)),vl=Error(s(542)),xl={then:function(){}};function qp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Yp(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Gi,Gi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Kp(e),e;default:if(typeof n.status=="string")n.then(Gi,Gi);else{if(e=ke,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Kp(e),e}throw cs=n,qs}}function ls(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(cs=a,qs):a}}var cs=null;function Zp(){if(cs===null)throw Error(s(459));var e=cs;return cs=null,e}function Kp(e){if(e===qs||e===vl)throw Error(s(483))}var Ys=null,lo=0;function yl(e){var n=lo;return lo+=1,Ys===null&&(Ys=[]),Yp(Ys,e,n)}function co(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Sl(e,n){throw n.$$typeof===y?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Qp(e){function n(Z,G){if(e){var $=Z.deletions;$===null?(Z.deletions=[G],Z.flags|=16):$.push(G)}}function a(Z,G){if(!e)return null;for(;G!==null;)n(Z,G),G=G.sibling;return null}function r(Z){for(var G=new Map;Z!==null;)Z.key!==null?G.set(Z.key,Z):G.set(Z.index,Z),Z=Z.sibling;return G}function u(Z,G){return Z=ki(Z,G),Z.index=0,Z.sibling=null,Z}function f(Z,G,$){return Z.index=$,e?($=Z.alternate,$!==null?($=$.index,$<G?(Z.flags|=67108866,G):$):(Z.flags|=67108866,G)):(Z.flags|=1048576,G)}function _(Z){return e&&Z.alternate===null&&(Z.flags|=67108866),Z}function E(Z,G,$,pt){return G===null||G.tag!==6?(G=Eu($,Z.mode,pt),G.return=Z,G):(G=u(G,$),G.return=Z,G)}function P(Z,G,$,pt){var qt=$.type;return qt===R?ft(Z,G,$.props.children,pt,$.key):G!==null&&(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===K&&ls(qt)===G.type)?(G=u(G,$.props),co(G,$),G.return=Z,G):(G=hl($.type,$.key,$.props,null,Z.mode,pt),co(G,$),G.return=Z,G)}function tt(Z,G,$,pt){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=bu($,Z.mode,pt),G.return=Z,G):(G=u(G,$.children||[]),G.return=Z,G)}function ft(Z,G,$,pt,qt){return G===null||G.tag!==7?(G=is($,Z.mode,pt,qt),G.return=Z,G):(G=u(G,$),G.return=Z,G)}function gt(Z,G,$){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=Eu(""+G,Z.mode,$),G.return=Z,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case M:return $=hl(G.type,G.key,G.props,null,Z.mode,$),co($,G),$.return=Z,$;case T:return G=bu(G,Z.mode,$),G.return=Z,G;case K:return G=ls(G),gt(Z,G,$)}if(et(G)||ut(G))return G=is(G,Z.mode,$,null),G.return=Z,G;if(typeof G.then=="function")return gt(Z,yl(G),$);if(G.$$typeof===O)return gt(Z,gl(Z,G),$);Sl(Z,G)}return null}function it(Z,G,$,pt){var qt=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return qt!==null?null:E(Z,G,""+$,pt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case M:return $.key===qt?P(Z,G,$,pt):null;case T:return $.key===qt?tt(Z,G,$,pt):null;case K:return $=ls($),it(Z,G,$,pt)}if(et($)||ut($))return qt!==null?null:ft(Z,G,$,pt,null);if(typeof $.then=="function")return it(Z,G,yl($),pt);if($.$$typeof===O)return it(Z,G,gl(Z,$),pt);Sl(Z,$)}return null}function lt(Z,G,$,pt,qt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Z=Z.get($)||null,E(G,Z,""+pt,qt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case M:return Z=Z.get(pt.key===null?$:pt.key)||null,P(G,Z,pt,qt);case T:return Z=Z.get(pt.key===null?$:pt.key)||null,tt(G,Z,pt,qt);case K:return pt=ls(pt),lt(Z,G,$,pt,qt)}if(et(pt)||ut(pt))return Z=Z.get($)||null,ft(G,Z,pt,qt,null);if(typeof pt.then=="function")return lt(Z,G,$,yl(pt),qt);if(pt.$$typeof===O)return lt(Z,G,$,gl(G,pt),qt);Sl(G,pt)}return null}function Ft(Z,G,$,pt){for(var qt=null,Re=null,Ht=G,re=G=0,ve=null;Ht!==null&&re<$.length;re++){Ht.index>re?(ve=Ht,Ht=null):ve=Ht.sibling;var Ce=it(Z,Ht,$[re],pt);if(Ce===null){Ht===null&&(Ht=ve);break}e&&Ht&&Ce.alternate===null&&n(Z,Ht),G=f(Ce,G,re),Re===null?qt=Ce:Re.sibling=Ce,Re=Ce,Ht=ve}if(re===$.length)return a(Z,Ht),Se&&Xi(Z,re),qt;if(Ht===null){for(;re<$.length;re++)Ht=gt(Z,$[re],pt),Ht!==null&&(G=f(Ht,G,re),Re===null?qt=Ht:Re.sibling=Ht,Re=Ht);return Se&&Xi(Z,re),qt}for(Ht=r(Ht);re<$.length;re++)ve=lt(Ht,Z,re,$[re],pt),ve!==null&&(e&&ve.alternate!==null&&Ht.delete(ve.key===null?re:ve.key),G=f(ve,G,re),Re===null?qt=ve:Re.sibling=ve,Re=ve);return e&&Ht.forEach(function(Pa){return n(Z,Pa)}),Se&&Xi(Z,re),qt}function Qt(Z,G,$,pt){if($==null)throw Error(s(151));for(var qt=null,Re=null,Ht=G,re=G=0,ve=null,Ce=$.next();Ht!==null&&!Ce.done;re++,Ce=$.next()){Ht.index>re?(ve=Ht,Ht=null):ve=Ht.sibling;var Pa=it(Z,Ht,Ce.value,pt);if(Pa===null){Ht===null&&(Ht=ve);break}e&&Ht&&Pa.alternate===null&&n(Z,Ht),G=f(Pa,G,re),Re===null?qt=Pa:Re.sibling=Pa,Re=Pa,Ht=ve}if(Ce.done)return a(Z,Ht),Se&&Xi(Z,re),qt;if(Ht===null){for(;!Ce.done;re++,Ce=$.next())Ce=gt(Z,Ce.value,pt),Ce!==null&&(G=f(Ce,G,re),Re===null?qt=Ce:Re.sibling=Ce,Re=Ce);return Se&&Xi(Z,re),qt}for(Ht=r(Ht);!Ce.done;re++,Ce=$.next())Ce=lt(Ht,Z,re,Ce.value,pt),Ce!==null&&(e&&Ce.alternate!==null&&Ht.delete(Ce.key===null?re:Ce.key),G=f(Ce,G,re),Re===null?qt=Ce:Re.sibling=Ce,Re=Ce);return e&&Ht.forEach(function(Vy){return n(Z,Vy)}),Se&&Xi(Z,re),qt}function Fe(Z,G,$,pt){if(typeof $=="object"&&$!==null&&$.type===R&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case M:t:{for(var qt=$.key;G!==null;){if(G.key===qt){if(qt=$.type,qt===R){if(G.tag===7){a(Z,G.sibling),pt=u(G,$.props.children),pt.return=Z,Z=pt;break t}}else if(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===K&&ls(qt)===G.type){a(Z,G.sibling),pt=u(G,$.props),co(pt,$),pt.return=Z,Z=pt;break t}a(Z,G);break}else n(Z,G);G=G.sibling}$.type===R?(pt=is($.props.children,Z.mode,pt,$.key),pt.return=Z,Z=pt):(pt=hl($.type,$.key,$.props,null,Z.mode,pt),co(pt,$),pt.return=Z,Z=pt)}return _(Z);case T:t:{for(qt=$.key;G!==null;){if(G.key===qt)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){a(Z,G.sibling),pt=u(G,$.children||[]),pt.return=Z,Z=pt;break t}else{a(Z,G);break}else n(Z,G);G=G.sibling}pt=bu($,Z.mode,pt),pt.return=Z,Z=pt}return _(Z);case K:return $=ls($),Fe(Z,G,$,pt)}if(et($))return Ft(Z,G,$,pt);if(ut($)){if(qt=ut($),typeof qt!="function")throw Error(s(150));return $=qt.call($),Qt(Z,G,$,pt)}if(typeof $.then=="function")return Fe(Z,G,yl($),pt);if($.$$typeof===O)return Fe(Z,G,gl(Z,$),pt);Sl(Z,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,G!==null&&G.tag===6?(a(Z,G.sibling),pt=u(G,$),pt.return=Z,Z=pt):(a(Z,G),pt=Eu($,Z.mode,pt),pt.return=Z,Z=pt),_(Z)):a(Z,G)}return function(Z,G,$,pt){try{lo=0;var qt=Fe(Z,G,$,pt);return Ys=null,qt}catch(Ht){if(Ht===qs||Ht===vl)throw Ht;var Re=Zn(29,Ht,null,Z.mode);return Re.lanes=pt,Re.return=Z,Re}finally{}}}var us=Qp(!0),Jp=Qp(!1),xa=!1;function Pu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Iu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Sa(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(De&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=dl(e),zp(e,null,a),n}return fl(e,r,n,a),dl(e)}function uo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Wr(e,a)}}function Bu(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Fu=!1;function fo(){if(Fu){var e=js;if(e!==null)throw e}}function ho(e,n,a,r){Fu=!1;var u=e.updateQueue;xa=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var P=E,tt=P.next;P.next=null,_===null?f=tt:_.next=tt,_=P;var ft=e.alternate;ft!==null&&(ft=ft.updateQueue,E=ft.lastBaseUpdate,E!==_&&(E===null?ft.firstBaseUpdate=tt:E.next=tt,ft.lastBaseUpdate=P))}if(f!==null){var gt=u.baseState;_=0,ft=tt=P=null,E=f;do{var it=E.lane&-536870913,lt=it!==E.lane;if(lt?(_e&it)===it:(r&it)===it){it!==0&&it===Ws&&(Fu=!0),ft!==null&&(ft=ft.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ft=e,Qt=E;it=n;var Fe=a;switch(Qt.tag){case 1:if(Ft=Qt.payload,typeof Ft=="function"){gt=Ft.call(Fe,gt,it);break t}gt=Ft;break t;case 3:Ft.flags=Ft.flags&-65537|128;case 0:if(Ft=Qt.payload,it=typeof Ft=="function"?Ft.call(Fe,gt,it):Ft,it==null)break t;gt=x({},gt,it);break t;case 2:xa=!0}}it=E.callback,it!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[it]:lt.push(it))}else lt={lane:it,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ft===null?(tt=ft=lt,P=gt):ft=ft.next=lt,_|=it;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;lt=E,E=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);ft===null&&(P=gt),u.baseState=P,u.firstBaseUpdate=tt,u.lastBaseUpdate=ft,f===null&&(u.shared.lanes=0),Aa|=_,e.lanes=_,e.memoizedState=gt}}function $p(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function tm(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)$p(a[e],n)}var Zs=N(null),Ml=N(0);function em(e,n){e=ea,St(Ml,e),St(Zs,n),ea=e|n.baseLanes}function Hu(){St(Ml,ea),St(Zs,Zs.current)}function Gu(){ea=Ml.current,nt(Zs),nt(Ml)}var Kn=N(null),ci=null;function Ma(e){var n=e.alternate;St(an,an.current&1),St(Kn,e),ci===null&&(n===null||Zs.current!==null||n.memoizedState!==null)&&(ci=e)}function Vu(e){St(an,an.current),St(Kn,e),ci===null&&(ci=e)}function nm(e){e.tag===22?(St(an,an.current),St(Kn,e),ci===null&&(ci=e)):Ea()}function Ea(){St(an,an.current),St(Kn,Kn.current)}function Qn(e){nt(Kn),ci===e&&(ci=null),nt(an)}var an=N(0);function El(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Zf(a)||Kf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var qi=0,se=null,Ie=null,on=null,bl=!1,Ks=!1,fs=!1,Tl=0,po=0,Qs=null,Lx=0;function tn(){throw Error(s(321))}function ku(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Yn(e[a],n[a]))return!1;return!0}function Xu(e,n,a,r,u,f){return qi=f,se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,U.H=e===null||e.memoizedState===null?Fm:rf,fs=!1,f=a(r,u),fs=!1,Ks&&(f=am(n,a,r,u)),im(e),f}function im(e){U.H=_o;var n=Ie!==null&&Ie.next!==null;if(qi=0,on=Ie=se=null,bl=!1,po=0,Qs=null,n)throw Error(s(300));e===null||ln||(e=e.dependencies,e!==null&&ml(e)&&(ln=!0))}function am(e,n,a,r){se=e;var u=0;do{if(Ks&&(Qs=null),po=0,Ks=!1,25<=u)throw Error(s(301));if(u+=1,on=Ie=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}U.H=Hm,f=n(a,r)}while(Ks);return f}function Nx(){var e=U.H,n=e.useState()[0];return n=typeof n.then=="function"?mo(n):n,e=e.useState()[0],(Ie!==null?Ie.memoizedState:null)!==e&&(se.flags|=1024),n}function Wu(){var e=Tl!==0;return Tl=0,e}function ju(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function qu(e){if(bl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}bl=!1}qi=0,on=Ie=se=null,Ks=!1,po=Tl=0,Qs=null}function On(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?se.memoizedState=on=e:on=on.next=e,on}function sn(){if(Ie===null){var e=se.alternate;e=e!==null?e.memoizedState:null}else e=Ie.next;var n=on===null?se.memoizedState:on.next;if(n!==null)on=n,Ie=e;else{if(e===null)throw se.alternate===null?Error(s(467)):Error(s(310));Ie=e,e={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},on===null?se.memoizedState=on=e:on=on.next=e}return on}function Al(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mo(e){var n=po;return po+=1,Qs===null&&(Qs=[]),e=Yp(Qs,e,n),n=se,(on===null?n.memoizedState:on.next)===null&&(n=n.alternate,U.H=n===null||n.memoizedState===null?Fm:rf),e}function Rl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return mo(e);if(e.$$typeof===O)return bn(e)}throw Error(s(438,String(e)))}function Yu(e){var n=null,a=se.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=se.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Al(),se.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=C;return n.index++,a}function Yi(e,n){return typeof n=="function"?n(e):n}function Cl(e){var n=sn();return Zu(n,Ie,e)}function Zu(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var E=_=null,P=null,tt=n,ft=!1;do{var gt=tt.lane&-536870913;if(gt!==tt.lane?(_e&gt)===gt:(qi&gt)===gt){var it=tt.revertLane;if(it===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),gt===Ws&&(ft=!0);else if((qi&it)===it){tt=tt.next,it===Ws&&(ft=!0);continue}else gt={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},P===null?(E=P=gt,_=f):P=P.next=gt,se.lanes|=it,Aa|=it;gt=tt.action,fs&&a(f,gt),f=tt.hasEagerState?tt.eagerState:a(f,gt)}else it={lane:gt,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},P===null?(E=P=it,_=f):P=P.next=it,se.lanes|=gt,Aa|=gt;tt=tt.next}while(tt!==null&&tt!==n);if(P===null?_=f:P.next=E,!Yn(f,e.memoizedState)&&(ln=!0,ft&&(a=js,a!==null)))throw a;e.memoizedState=f,e.baseState=_,e.baseQueue=P,r.lastRenderedState=f}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Ku(e){var n=sn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=e(f,_.action),_=_.next;while(_!==u);Yn(f,n.memoizedState)||(ln=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function sm(e,n,a){var r=se,u=sn(),f=Se;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!Yn((Ie||u).memoizedState,a);if(_&&(u.memoizedState=a,ln=!0),u=u.queue,$u(lm.bind(null,r,u,e),[e]),u.getSnapshot!==n||_||on!==null&&on.memoizedState.tag&1){if(r.flags|=2048,Js(9,{destroy:void 0},om.bind(null,r,u,a,n),null),ke===null)throw Error(s(349));f||(qi&127)!==0||rm(r,n,a)}return a}function rm(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=se.updateQueue,n===null?(n=Al(),se.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function om(e,n,a,r){n.value=a,n.getSnapshot=r,cm(n)&&um(e)}function lm(e,n,a){return a(function(){cm(n)&&um(e)})}function cm(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Yn(e,a)}catch{return!0}}function um(e){var n=ns(e,2);n!==null&&jn(n,e,2)}function Qu(e){var n=On();if(typeof e=="function"){var a=e;if(e=a(),fs){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:e},n}function fm(e,n,a,r){return e.baseState=a,Zu(e,Ie,typeof r=="function"?r:Yi)}function Ox(e,n,a,r,u){if(Ul(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};U.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,dm(n,f)):(f.next=a.next,n.pending=a.next=f)}}function dm(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var f=U.T,_={};U.T=_;try{var E=a(u,r),P=U.S;P!==null&&P(_,E),hm(e,n,E)}catch(tt){Ju(e,n,tt)}finally{f!==null&&_.types!==null&&(f.types=_.types),U.T=f}}else try{f=a(u,r),hm(e,n,f)}catch(tt){Ju(e,n,tt)}}function hm(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){pm(e,n,r)},function(r){return Ju(e,n,r)}):pm(e,n,a)}function pm(e,n,a){n.status="fulfilled",n.value=a,mm(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,dm(e,a)))}function Ju(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,mm(n),n=n.next;while(n!==r)}e.action=null}function mm(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function gm(e,n){return n}function _m(e,n){if(Se){var a=ke.formState;if(a!==null){t:{var r=se;if(Se){if(je){e:{for(var u=je,f=li;u.nodeType!==8;){if(!f){u=null;break e}if(u=ui(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){je=ui(u.nextSibling),r=u.data==="F!";break t}}_a(r)}r=!1}r&&(n=a[0])}}return a=On(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gm,lastRenderedState:n},a.queue=r,a=Pm.bind(null,se,r),r.dispatch=a,r=Qu(!1),f=sf.bind(null,se,!1,r.queue),r=On(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=Ox.bind(null,se,u,f,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function vm(e){var n=sn();return xm(n,Ie,e)}function xm(e,n,a){if(n=Zu(e,n,gm)[0],e=Cl(Yi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=mo(n)}catch(_){throw _===qs?vl:_}else r=n;n=sn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(se.flags|=2048,Js(9,{destroy:void 0},zx.bind(null,u,a),null)),[r,f,e]}function zx(e,n){e.action=n}function ym(e){var n=sn(),a=Ie;if(a!==null)return xm(n,a,e);sn(),n=n.memoizedState,a=sn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Js(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=se.updateQueue,n===null&&(n=Al(),se.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function Sm(){return sn().memoizedState}function wl(e,n,a,r){var u=On();se.flags|=e,u.memoizedState=Js(1|n,{destroy:void 0},a,r===void 0?null:r)}function Dl(e,n,a,r){var u=sn();r=r===void 0?null:r;var f=u.memoizedState.inst;Ie!==null&&r!==null&&ku(r,Ie.memoizedState.deps)?u.memoizedState=Js(n,f,a,r):(se.flags|=e,u.memoizedState=Js(1|n,f,a,r))}function Mm(e,n){wl(8390656,8,e,n)}function $u(e,n){Dl(2048,8,e,n)}function Px(e){se.flags|=4;var n=se.updateQueue;if(n===null)n=Al(),se.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Em(e){var n=sn().memoizedState;return Px({ref:n,nextImpl:e}),function(){if((De&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function bm(e,n){return Dl(4,2,e,n)}function Tm(e,n){return Dl(4,4,e,n)}function Am(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Rm(e,n,a){a=a!=null?a.concat([e]):null,Dl(4,4,Am.bind(null,n,e),a)}function tf(){}function Cm(e,n){var a=sn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&ku(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function wm(e,n){var a=sn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&ku(n,r[1]))return r[0];if(r=e(),fs){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[r,n],r}function ef(e,n,a){return a===void 0||(qi&1073741824)!==0&&(_e&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Dg(),se.lanes|=e,Aa|=e,a)}function Dm(e,n,a,r){return Yn(a,n)?a:Zs.current!==null?(e=ef(e,a,r),Yn(e,n)||(ln=!0),e):(qi&42)===0||(qi&1073741824)!==0&&(_e&261930)===0?(ln=!0,e.memoizedState=a):(e=Dg(),se.lanes|=e,Aa|=e,n)}function Um(e,n,a,r,u){var f=X.p;X.p=f!==0&&8>f?f:8;var _=U.T,E={};U.T=E,sf(e,!1,n,a);try{var P=u(),tt=U.S;if(tt!==null&&tt(E,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var ft=Ux(P,r);go(e,n,ft,ti(e))}else go(e,n,r,ti(e))}catch(gt){go(e,n,{then:function(){},status:"rejected",reason:gt},ti())}finally{X.p=f,_!==null&&E.types!==null&&(_.types=E.types),U.T=_}}function Ix(){}function nf(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=Lm(e).queue;Um(e,u,n,Y,a===null?Ix:function(){return Nm(e),a(r)})}function Lm(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Y,baseState:Y,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:Y},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yi,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Nm(e){var n=Lm(e);n.next===null&&(n=e.alternate.memoizedState),go(e,n.next.queue,{},ti())}function af(){return bn(No)}function Om(){return sn().memoizedState}function zm(){return sn().memoizedState}function Bx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=ti();e=ya(a);var r=Sa(n,e,a);r!==null&&(jn(r,n,a),uo(r,n,a)),n={cache:Lu()},e.payload=n;return}n=n.return}}function Fx(e,n,a){var r=ti();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ul(e)?Im(n,a):(a=Su(e,n,a,r),a!==null&&(jn(a,e,r),Bm(a,n,r)))}function Pm(e,n,a){var r=ti();go(e,n,a,r)}function go(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ul(e))Im(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,E=f(_,a);if(u.hasEagerState=!0,u.eagerState=E,Yn(E,_))return fl(e,n,u,0),ke===null&&ul(),!1}catch{}finally{}if(a=Su(e,n,u,r),a!==null)return jn(a,e,r),Bm(a,n,r),!0}return!1}function sf(e,n,a,r){if(r={lane:2,revertLane:If(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ul(e)){if(n)throw Error(s(479))}else n=Su(e,a,r,2),n!==null&&jn(n,e,2)}function Ul(e){var n=e.alternate;return e===se||n!==null&&n===se}function Im(e,n){Ks=bl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Bm(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Wr(e,a)}}var _o={readContext:bn,use:Rl,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn};_o.useEffectEvent=tn;var Fm={readContext:bn,use:Rl,useCallback:function(e,n){return On().memoizedState=[e,n===void 0?null:n],e},useContext:bn,useEffect:Mm,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,wl(4194308,4,Am.bind(null,n,e),a)},useLayoutEffect:function(e,n){return wl(4194308,4,e,n)},useInsertionEffect:function(e,n){wl(4,2,e,n)},useMemo:function(e,n){var a=On();n=n===void 0?null:n;var r=e();if(fs){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=On();if(a!==void 0){var u=a(n);if(fs){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=Fx.bind(null,se,e),[r.memoizedState,e]},useRef:function(e){var n=On();return e={current:e},n.memoizedState=e},useState:function(e){e=Qu(e);var n=e.queue,a=Pm.bind(null,se,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:tf,useDeferredValue:function(e,n){var a=On();return ef(a,e,n)},useTransition:function(){var e=Qu(!1);return e=Um.bind(null,se,e.queue,!0,!1),On().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=se,u=On();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ke===null)throw Error(s(349));(_e&127)!==0||rm(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Mm(lm.bind(null,r,f,e),[e]),r.flags|=2048,Js(9,{destroy:void 0},om.bind(null,r,f,a,n),null),a},useId:function(){var e=On(),n=ke.identifierPrefix;if(Se){var a=Li,r=Ui;a=(r&~(1<<32-Jt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Tl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Lx++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:af,useFormState:_m,useActionState:_m,useOptimistic:function(e){var n=On();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=sf.bind(null,se,!0,a),a.dispatch=n,[e,n]},useMemoCache:Yu,useCacheRefresh:function(){return On().memoizedState=Bx.bind(null,se)},useEffectEvent:function(e){var n=On(),a={impl:e};return n.memoizedState=a,function(){if((De&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},rf={readContext:bn,use:Rl,useCallback:Cm,useContext:bn,useEffect:$u,useImperativeHandle:Rm,useInsertionEffect:bm,useLayoutEffect:Tm,useMemo:wm,useReducer:Cl,useRef:Sm,useState:function(){return Cl(Yi)},useDebugValue:tf,useDeferredValue:function(e,n){var a=sn();return Dm(a,Ie.memoizedState,e,n)},useTransition:function(){var e=Cl(Yi)[0],n=sn().memoizedState;return[typeof e=="boolean"?e:mo(e),n]},useSyncExternalStore:sm,useId:Om,useHostTransitionStatus:af,useFormState:vm,useActionState:vm,useOptimistic:function(e,n){var a=sn();return fm(a,Ie,e,n)},useMemoCache:Yu,useCacheRefresh:zm};rf.useEffectEvent=Em;var Hm={readContext:bn,use:Rl,useCallback:Cm,useContext:bn,useEffect:$u,useImperativeHandle:Rm,useInsertionEffect:bm,useLayoutEffect:Tm,useMemo:wm,useReducer:Ku,useRef:Sm,useState:function(){return Ku(Yi)},useDebugValue:tf,useDeferredValue:function(e,n){var a=sn();return Ie===null?ef(a,e,n):Dm(a,Ie.memoizedState,e,n)},useTransition:function(){var e=Ku(Yi)[0],n=sn().memoizedState;return[typeof e=="boolean"?e:mo(e),n]},useSyncExternalStore:sm,useId:Om,useHostTransitionStatus:af,useFormState:ym,useActionState:ym,useOptimistic:function(e,n){var a=sn();return Ie!==null?fm(a,Ie,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Yu,useCacheRefresh:zm};Hm.useEffectEvent=Em;function of(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:x({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var lf={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=ti(),u=ya(r);u.payload=n,a!=null&&(u.callback=a),n=Sa(e,u,r),n!==null&&(jn(n,e,r),uo(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=ti(),u=ya(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Sa(e,u,r),n!==null&&(jn(n,e,r),uo(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=ti(),r=ya(a);r.tag=2,n!=null&&(r.callback=n),n=Sa(e,r,a),n!==null&&(jn(n,e,a),uo(n,e,a))}};function Gm(e,n,a,r,u,f,_){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!no(a,r)||!no(u,f):!0}function Vm(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&lf.enqueueReplaceState(n,n.state,null)}function ds(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=x({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function km(e){cl(e)}function Xm(e){console.error(e)}function Wm(e){cl(e)}function Ll(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function jm(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function cf(e,n,a){return a=ya(a),a.tag=3,a.payload={element:null},a.callback=function(){Ll(e,n)},a}function qm(e){return e=ya(e),e.tag=3,e}function Ym(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;e.payload=function(){return u(f)},e.callback=function(){jm(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(e.callback=function(){jm(n,a,r),typeof u!="function"&&(Ra===null?Ra=new Set([this]):Ra.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function Hx(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Xs(n,a,u,!0),a=Kn.current,a!==null){switch(a.tag){case 31:case 13:return ci===null?Xl():a.alternate===null&&en===0&&(en=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===xl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Of(e,r,u)),!1;case 22:return a.flags|=65536,r===xl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Of(e,r,u)),!1}throw Error(s(435,a.tag))}return Of(e,r,u),Xl(),!1}if(Se)return n=Kn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Ru&&(e=Error(s(422),{cause:r}),so(si(e,a)))):(r!==Ru&&(n=Error(s(423),{cause:r}),so(si(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=si(r,a),u=cf(e.stateNode,r,u),Bu(e,u),en!==4&&(en=2)),!1;var f=Error(s(520),{cause:r});if(f=si(f,a),To===null?To=[f]:To.push(f),en!==4&&(en=2),n===null)return!0;r=si(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=cf(a.stateNode,r,e),Bu(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ra===null||!Ra.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=qm(u),Ym(u,e,a,r),Bu(a,u),!1}a=a.return}while(a!==null);return!1}var uf=Error(s(461)),ln=!1;function Tn(e,n,a,r){n.child=e===null?Jp(n,null,a,r):us(n,e.child,a,r)}function Zm(e,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var E in r)E!=="ref"&&(_[E]=r[E])}else _=r;return rs(n),r=Xu(e,n,a,_,f,u),E=Wu(),e!==null&&!ln?(ju(e,n,u),Zi(e,n,u)):(Se&&E&&Tu(n),n.flags|=1,Tn(e,n,r,u),n.child)}function Km(e,n,a,r,u){if(e===null){var f=a.type;return typeof f=="function"&&!Mu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Qm(e,n,f,r,u)):(e=hl(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!vf(e,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:no,a(_,r)&&e.ref===n.ref)return Zi(e,n,u)}return n.flags|=1,e=ki(f,r),e.ref=n.ref,e.return=n,n.child=e}function Qm(e,n,a,r,u){if(e!==null){var f=e.memoizedProps;if(no(f,r)&&e.ref===n.ref)if(ln=!1,n.pendingProps=r=f,vf(e,u))(e.flags&131072)!==0&&(ln=!0);else return n.lanes=e.lanes,Zi(e,n,u)}return ff(e,n,a,r,u)}function Jm(e,n,a,r){var u=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return $m(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&_l(n,f!==null?f.cachePool:null),f!==null?em(n,f):Hu(),nm(n);else return r=n.lanes=536870912,$m(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(_l(n,f.cachePool),em(n,f),Ea(),n.memoizedState=null):(e!==null&&_l(n,null),Hu(),Ea());return Tn(e,n,u,a),n.child}function vo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function $m(e,n,a,r,u){var f=Ou();return f=f===null?null:{parent:rn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&_l(n,null),Hu(),nm(n),e!==null&&Xs(e,n,r,!0),n.childLanes=u,null}function Nl(e,n){return n=zl({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function tg(e,n,a){return us(n,e.child,null,a),e=Nl(n,n.pendingProps),e.flags|=2,Qn(n),n.memoizedState=null,e}function Gx(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Se){if(r.mode==="hidden")return e=Nl(n,r),n.lanes=536870912,vo(null,e);if(Vu(n),(e=je)?(e=d0(e,li),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ma!==null?{id:Ui,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},a=Ip(e),a.return=n,n.child=a,En=n,je=null)):e=null,e===null)throw _a(n);return n.lanes=536870912,null}return Nl(n,r)}var f=e.memoizedState;if(f!==null){var _=f.dehydrated;if(Vu(n),u)if(n.flags&256)n.flags&=-257,n=tg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(ln||Xs(e,n,a,!1),u=(a&e.childLanes)!==0,ln||u){if(r=ke,r!==null&&(_=Di(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,ns(e,_),jn(r,e,_),uf;Xl(),n=tg(e,n,a)}else e=f.treeContext,je=ui(_.nextSibling),En=n,Se=!0,ga=null,li=!1,e!==null&&Hp(n,e),n=Nl(n,r),n.flags|=4096;return n}return e=ki(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ol(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function ff(e,n,a,r,u){return rs(n),a=Xu(e,n,a,r,void 0,u),r=Wu(),e!==null&&!ln?(ju(e,n,u),Zi(e,n,u)):(Se&&r&&Tu(n),n.flags|=1,Tn(e,n,a,u),n.child)}function eg(e,n,a,r,u,f){return rs(n),n.updateQueue=null,a=am(n,r,a,u),im(e),r=Wu(),e!==null&&!ln?(ju(e,n,f),Zi(e,n,f)):(Se&&r&&Tu(n),n.flags|=1,Tn(e,n,a,f),n.child)}function ng(e,n,a,r,u){if(rs(n),n.stateNode===null){var f=Hs,_=a.contextType;typeof _=="object"&&_!==null&&(f=bn(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=lf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Pu(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?bn(_):Hs,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(of(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&lf.enqueueReplaceState(f,f.state,null),ho(n,r,f,u),fo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var E=n.memoizedProps,P=ds(a,E);f.props=P;var tt=f.context,ft=a.contextType;_=Hs,typeof ft=="object"&&ft!==null&&(_=bn(ft));var gt=a.getDerivedStateFromProps;ft=typeof gt=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ft||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||tt!==_)&&Vm(n,f,r,_),xa=!1;var it=n.memoizedState;f.state=it,ho(n,r,f,u),fo(),tt=n.memoizedState,E||it!==tt||xa?(typeof gt=="function"&&(of(n,a,gt,r),tt=n.memoizedState),(P=xa||Gm(n,a,P,r,it,tt,_))?(ft||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=tt),f.props=r,f.state=tt,f.context=_,r=P):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Iu(e,n),_=n.memoizedProps,ft=ds(a,_),f.props=ft,gt=n.pendingProps,it=f.context,tt=a.contextType,P=Hs,typeof tt=="object"&&tt!==null&&(P=bn(tt)),E=a.getDerivedStateFromProps,(tt=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==gt||it!==P)&&Vm(n,f,r,P),xa=!1,it=n.memoizedState,f.state=it,ho(n,r,f,u),fo();var lt=n.memoizedState;_!==gt||it!==lt||xa||e!==null&&e.dependencies!==null&&ml(e.dependencies)?(typeof E=="function"&&(of(n,a,E,r),lt=n.memoizedState),(ft=xa||Gm(n,a,ft,r,it,lt,P)||e!==null&&e.dependencies!==null&&ml(e.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,lt,P),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,lt,P)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&it===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&it===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=lt),f.props=r,f.state=lt,f.context=P,r=ft):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&it===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&it===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,Ol(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=us(n,e.child,null,u),n.child=us(n,null,a,u)):Tn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Zi(e,n,u),e}function ig(e,n,a,r){return as(),n.flags|=256,Tn(e,n,a,r),n.child}var df={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hf(e){return{baseLanes:e,cachePool:jp()}}function pf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=$n),e}function ag(e,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=e!==null&&e.memoizedState===null?!1:(an.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,e===null){if(Se){if(u?Ma(n):Ea(),(e=je)?(e=d0(e,li),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ma!==null?{id:Ui,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},a=Ip(e),a.return=n,n.child=a,En=n,je=null)):e=null,e===null)throw _a(n);return Kf(e)?n.lanes=32:n.lanes=536870912,null}var E=r.children;return r=r.fallback,u?(Ea(),u=n.mode,E=zl({mode:"hidden",children:E},u),r=is(r,u,a,null),E.return=n,r.return=n,E.sibling=r,n.child=E,r=n.child,r.memoizedState=hf(a),r.childLanes=pf(e,_,a),n.memoizedState=df,vo(null,r)):(Ma(n),mf(n,E))}var P=e.memoizedState;if(P!==null&&(E=P.dehydrated,E!==null)){if(f)n.flags&256?(Ma(n),n.flags&=-257,n=gf(e,n,a)):n.memoizedState!==null?(Ea(),n.child=e.child,n.flags|=128,n=null):(Ea(),E=r.fallback,u=n.mode,r=zl({mode:"visible",children:r.children},u),E=is(E,u,a,null),E.flags|=2,r.return=n,E.return=n,r.sibling=E,n.child=r,us(n,e.child,null,a),r=n.child,r.memoizedState=hf(a),r.childLanes=pf(e,_,a),n.memoizedState=df,n=vo(null,r));else if(Ma(n),Kf(E)){if(_=E.nextSibling&&E.nextSibling.dataset,_)var tt=_.dgst;_=tt,r=Error(s(419)),r.stack="",r.digest=_,so({value:r,source:null,stack:null}),n=gf(e,n,a)}else if(ln||Xs(e,n,a,!1),_=(a&e.childLanes)!==0,ln||_){if(_=ke,_!==null&&(r=Di(_,a),r!==0&&r!==P.retryLane))throw P.retryLane=r,ns(e,r),jn(_,e,r),uf;Zf(E)||Xl(),n=gf(e,n,a)}else Zf(E)?(n.flags|=192,n.child=e.child,n=null):(e=P.treeContext,je=ui(E.nextSibling),En=n,Se=!0,ga=null,li=!1,e!==null&&Hp(n,e),n=mf(n,r.children),n.flags|=4096);return n}return u?(Ea(),E=r.fallback,u=n.mode,P=e.child,tt=P.sibling,r=ki(P,{mode:"hidden",children:r.children}),r.subtreeFlags=P.subtreeFlags&65011712,tt!==null?E=ki(tt,E):(E=is(E,u,a,null),E.flags|=2),E.return=n,r.return=n,r.sibling=E,n.child=r,vo(null,r),r=n.child,E=e.child.memoizedState,E===null?E=hf(a):(u=E.cachePool,u!==null?(P=rn._currentValue,u=u.parent!==P?{parent:P,pool:P}:u):u=jp(),E={baseLanes:E.baseLanes|a,cachePool:u}),r.memoizedState=E,r.childLanes=pf(e,_,a),n.memoizedState=df,vo(e.child,r)):(Ma(n),a=e.child,e=a.sibling,a=ki(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(_=n.deletions,_===null?(n.deletions=[e],n.flags|=16):_.push(e)),n.child=a,n.memoizedState=null,a)}function mf(e,n){return n=zl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function zl(e,n){return e=Zn(22,e,null,n),e.lanes=0,e}function gf(e,n,a){return us(n,e.child,null,a),e=mf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function sg(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Du(e.return,n,a)}function _f(e,n,a,r,u,f){var _=e.memoizedState;_===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function rg(e,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=an.current,E=(_&2)!==0;if(E?(_=_&1|2,n.flags|=128):_&=1,St(an,_),Tn(e,n,r,a),r=Se?ao:0,!E&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&sg(e,a,n);else if(e.tag===19)sg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&El(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),_f(n,!1,u,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&El(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}_f(n,!0,a,null,f,r);break;case"together":_f(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function Zi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Aa|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Xs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=ki(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=ki(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function vf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&ml(e)))}function Vx(e,n,a){switch(n.tag){case 3:zt(n,n.stateNode.containerInfo),va(n,rn,e.memoizedState.cache),as();break;case 27:case 5:Kt(n);break;case 4:zt(n,n.stateNode.containerInfo);break;case 10:va(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Vu(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(Ma(n),n.flags|=128,null):(a&n.child.childLanes)!==0?ag(e,n,a):(Ma(n),e=Zi(e,n,a),e!==null?e.sibling:null);Ma(n);break;case 19:var u=(e.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||(Xs(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return rg(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),St(an,an.current),r)break;return null;case 22:return n.lanes=0,Jm(e,n,a,n.pendingProps);case 24:va(n,rn,e.memoizedState.cache)}return Zi(e,n,a)}function og(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)ln=!0;else{if(!vf(e,a)&&(n.flags&128)===0)return ln=!1,Vx(e,n,a);ln=(e.flags&131072)!==0}else ln=!1,Se&&(n.flags&1048576)!==0&&Fp(n,ao,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=ls(n.elementType),n.type=e,typeof e=="function")Mu(e)?(r=ds(e,r),n.tag=1,n=ng(null,n,e,r,a)):(n.tag=0,n=ff(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===w){n.tag=11,n=Zm(null,n,e,r,a);break t}else if(u===z){n.tag=14,n=Km(null,n,e,r,a);break t}}throw n=_t(e)||e,Error(s(306,n,""))}}return n;case 0:return ff(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=ds(r,n.pendingProps),ng(e,n,r,u,a);case 3:t:{if(zt(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Iu(e,n),ho(n,r,null,a);var _=n.memoizedState;if(r=_.cache,va(n,rn,r),r!==f.cache&&Uu(n,[rn],a,!0),fo(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=ig(e,n,r,a);break t}else if(r!==u){u=si(Error(s(424)),n),so(u),n=ig(e,n,r,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(je=ui(e.firstChild),En=n,Se=!0,ga=null,li=!0,a=Jp(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(as(),r===u){n=Zi(e,n,a);break t}Tn(e,n,r,a)}n=n.child}return n;case 26:return Ol(e,n),e===null?(a=v0(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(a=n.type,e=n.pendingProps,r=Ql(Mt.current).createElement(a),r[Je]=n,r[Sn]=e,An(r,a,e),k(r),n.stateNode=r):n.memoizedState=v0(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Kt(n),e===null&&Se&&(r=n.stateNode=m0(n.type,n.pendingProps,Mt.current),En=n,li=!0,u=je,Ua(n.type)?(Qf=u,je=ui(r.firstChild)):je=u),Tn(e,n,n.pendingProps.children,a),Ol(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Se&&((u=r=je)&&(r=vy(r,n.type,n.pendingProps,li),r!==null?(n.stateNode=r,En=n,je=ui(r.firstChild),li=!1,u=!0):u=!1),u||_a(n)),Kt(n),u=n.type,f=n.pendingProps,_=e!==null?e.memoizedProps:null,r=f.children,jf(u,f)?r=null:_!==null&&jf(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Xu(e,n,Nx,null,null,a),No._currentValue=u),Ol(e,n),Tn(e,n,r,a),n.child;case 6:return e===null&&Se&&((e=a=je)&&(a=xy(a,n.pendingProps,li),a!==null?(n.stateNode=a,En=n,je=null,e=!0):e=!1),e||_a(n)),null;case 13:return ag(e,n,a);case 4:return zt(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=us(n,null,r,a):Tn(e,n,r,a),n.child;case 11:return Zm(e,n,n.type,n.pendingProps,a);case 7:return Tn(e,n,n.pendingProps,a),n.child;case 8:return Tn(e,n,n.pendingProps.children,a),n.child;case 12:return Tn(e,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,va(n,n.type,r.value),Tn(e,n,r.children,a),n.child;case 9:return u=n.type._context,r=n.pendingProps.children,rs(n),u=bn(u),r=r(u),n.flags|=1,Tn(e,n,r,a),n.child;case 14:return Km(e,n,n.type,n.pendingProps,a);case 15:return Qm(e,n,n.type,n.pendingProps,a);case 19:return rg(e,n,a);case 31:return Gx(e,n,a);case 22:return Jm(e,n,a,n.pendingProps);case 24:return rs(n),r=bn(rn),e===null?(u=Ou(),u===null&&(u=ke,f=Lu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Pu(n),va(n,rn,u)):((e.lanes&a)!==0&&(Iu(e,n),ho(n,null,null,a),fo()),u=e.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),va(n,rn,r)):(r=f.cache,va(n,rn,r),r!==u.cache&&Uu(n,[rn],a,!0))),Tn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ki(e){e.flags|=4}function xf(e,n,a,r,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Og())e.flags|=8192;else throw cs=xl,zu}else e.flags&=-16777217}function lg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!E0(n))if(Og())e.flags|=8192;else throw cs=xl,zu}function Pl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?dn():536870912,e.lanes|=n,nr|=n)}function xo(e,n){if(!Se)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function qe(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&65011712,r|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function kx(e,n,a){var r=n.pendingProps;switch(Au(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ji(rn),Xt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ks(n)?Ki(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Cu())),qe(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Ki(n),f!==null?(qe(n),lg(n,f)):(qe(n),xf(n,u,null,r,a))):f?f!==e.memoizedState?(Ki(n),qe(n),lg(n,f)):(qe(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Ki(n),qe(n),xf(n,u,e,r,a)),null;case 27:if(Xe(n),a=Mt.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),null}e=q.current,ks(n)?Gp(n):(e=m0(u,r,a),n.stateNode=e,Ki(n))}return qe(n),null;case 5:if(Xe(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),null}if(f=q.current,ks(n))Gp(n);else{var _=Ql(Mt.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[Je]=n,f[Sn]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(An(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ki(n)}}return qe(n),xf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Ki(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=Mt.current,ks(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=En,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[Je]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||a0(e.nodeValue,a)),e||_a(n,!0)}else e=Ql(e).createTextNode(r),e[Je]=n,n.stateNode=e}return qe(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=ks(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Je]=n}else as(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),e=!1}else a=Cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Qn(n),n):(Qn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return qe(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=ks(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Je]=n}else as(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),u=!1}else u=Cu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Qn(n),n):(Qn(n),null)}return Qn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Pl(n,n.updateQueue),qe(n),null);case 4:return Xt(),e===null&&Gf(n.stateNode.containerInfo),qe(n),null;case 10:return ji(n.type),qe(n),null;case 19:if(nt(an),r=n.memoizedState,r===null)return qe(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)xo(r,!1);else{if(en!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=El(e),f!==null){for(n.flags|=128,xo(r,!1),e=f.updateQueue,n.updateQueue=e,Pl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Pp(a,e),a=a.sibling;return St(an,an.current&1|2),Se&&Xi(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&ht()>Gl&&(n.flags|=128,u=!0,xo(r,!1),n.lanes=4194304)}else{if(!u)if(e=El(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Pl(n,e),xo(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!Se)return qe(n),null}else 2*ht()-r.renderingStartTime>Gl&&a!==536870912&&(n.flags|=128,u=!0,xo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ht(),e.sibling=null,a=an.current,St(an,u?a&1|2:a&1),Se&&Xi(n,r.treeForkCount),e):(qe(n),null);case 22:case 23:return Qn(n),Gu(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),a=n.updateQueue,a!==null&&Pl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&nt(os),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ji(rn),qe(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Xx(e,n){switch(Au(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ji(rn),Xt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Xe(n),null;case 31:if(n.memoizedState!==null){if(Qn(n),n.alternate===null)throw Error(s(340));as()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Qn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));as()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return nt(an),null;case 4:return Xt(),null;case 10:return ji(n.type),null;case 22:case 23:return Qn(n),Gu(),e!==null&&nt(os),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ji(rn),null;case 25:return null;default:return null}}function cg(e,n){switch(Au(n),n.tag){case 3:ji(rn),Xt();break;case 26:case 27:case 5:Xe(n);break;case 4:Xt();break;case 31:n.memoizedState!==null&&Qn(n);break;case 13:Qn(n);break;case 19:nt(an);break;case 10:ji(n.type);break;case 22:case 23:Qn(n),Gu(),e!==null&&nt(os);break;case 24:ji(rn)}}function yo(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(E){Oe(n,n.return,E)}}function ba(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&e)===e){var _=r.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,u=n;var P=a,tt=E;try{tt()}catch(ft){Oe(u,P,ft)}}}r=r.next}while(r!==f)}}catch(ft){Oe(n,n.return,ft)}}function ug(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{tm(n,a)}catch(r){Oe(e,e.return,r)}}}function fg(e,n,a){a.props=ds(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Oe(e,n,r)}}function So(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(u){Oe(e,n,u)}}function Ni(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Oe(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Oe(e,n,u)}else a.current=null}function dg(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Oe(e,e.return,u)}}function yf(e,n,a){try{var r=e.stateNode;dy(r,e.type,a,n),r[Sn]=n}catch(u){Oe(e,e.return,u)}}function hg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ua(e.type)||e.tag===4}function Sf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||hg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ua(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Mf(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Gi));else if(r!==4&&(r===27&&Ua(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(Mf(e,n,a),e=e.sibling;e!==null;)Mf(e,n,a),e=e.sibling}function Il(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(r!==4&&(r===27&&Ua(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Il(e,n,a),e=e.sibling;e!==null;)Il(e,n,a),e=e.sibling}function pg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);An(n,r,a),n[Je]=e,n[Sn]=a}catch(f){Oe(e,e.return,f)}}var Qi=!1,cn=!1,Ef=!1,mg=typeof WeakSet=="function"?WeakSet:Set,vn=null;function Wx(e,n){if(e=e.containerInfo,Xf=ac,e=Rp(e),mu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var u=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var _=0,E=-1,P=-1,tt=0,ft=0,gt=e,it=null;e:for(;;){for(var lt;gt!==a||u!==0&&gt.nodeType!==3||(E=_+u),gt!==f||r!==0&&gt.nodeType!==3||(P=_+r),gt.nodeType===3&&(_+=gt.nodeValue.length),(lt=gt.firstChild)!==null;)it=gt,gt=lt;for(;;){if(gt===e)break e;if(it===a&&++tt===u&&(E=_),it===f&&++ft===r&&(P=_),(lt=gt.nextSibling)!==null)break;gt=it,it=gt.parentNode}gt=lt}a=E===-1||P===-1?null:{start:E,end:P}}else a=null}a=a||{start:0,end:0}}else a=null;for(Wf={focusedElem:e,selectionRange:a},ac=!1,vn=n;vn!==null;)if(n=vn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,vn=e;else for(;vn!==null;){switch(n=vn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var Ft=ds(a.type,u);e=r.getSnapshotBeforeUpdate(Ft,f),r.__reactInternalSnapshotBeforeUpdate=e}catch(Qt){Oe(a,a.return,Qt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Yf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Yf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,vn=e;break}vn=n.return}}function gg(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:$i(e,a),r&4&&yo(5,a);break;case 1:if($i(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(_){Oe(a,a.return,_)}else{var u=ds(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(_){Oe(a,a.return,_)}}r&64&&ug(a),r&512&&So(a,a.return);break;case 3:if($i(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{tm(e,n)}catch(_){Oe(a,a.return,_)}}break;case 27:n===null&&r&4&&pg(a);case 26:case 5:$i(e,a),n===null&&r&4&&dg(a),r&512&&So(a,a.return);break;case 12:$i(e,a);break;case 31:$i(e,a),r&4&&xg(e,a);break;case 13:$i(e,a),r&4&&yg(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=ty.bind(null,a),yy(e,a))));break;case 22:if(r=a.memoizedState!==null||Qi,!r){n=n!==null&&n.memoizedState!==null||cn,u=Qi;var f=cn;Qi=r,(cn=n)&&!f?ta(e,a,(a.subtreeFlags&8772)!==0):$i(e,a),Qi=u,cn=f}break;case 30:break;default:$i(e,a)}}function _g(e){var n=e.alternate;n!==null&&(e.alternate=null,_g(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Yr(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ke=null,Vn=!1;function Ji(e,n,a){for(a=a.child;a!==null;)vg(e,n,a),a=a.sibling}function vg(e,n,a){if(Vt&&typeof Vt.onCommitFiberUnmount=="function")try{Vt.onCommitFiberUnmount(Zt,a)}catch{}switch(a.tag){case 26:cn||Ni(a,n),Ji(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:cn||Ni(a,n);var r=Ke,u=Vn;Ua(a.type)&&(Ke=a.stateNode,Vn=!1),Ji(e,n,a),Do(a.stateNode),Ke=r,Vn=u;break;case 5:cn||Ni(a,n);case 6:if(r=Ke,u=Vn,Ke=null,Ji(e,n,a),Ke=r,Vn=u,Ke!==null)if(Vn)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(a.stateNode)}catch(f){Oe(a,n,f)}else try{Ke.removeChild(a.stateNode)}catch(f){Oe(a,n,f)}break;case 18:Ke!==null&&(Vn?(e=Ke,u0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),ur(e)):u0(Ke,a.stateNode));break;case 4:r=Ke,u=Vn,Ke=a.stateNode.containerInfo,Vn=!0,Ji(e,n,a),Ke=r,Vn=u;break;case 0:case 11:case 14:case 15:ba(2,a,n),cn||ba(4,a,n),Ji(e,n,a);break;case 1:cn||(Ni(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&fg(a,n,r)),Ji(e,n,a);break;case 21:Ji(e,n,a);break;case 22:cn=(r=cn)||a.memoizedState!==null,Ji(e,n,a),cn=r;break;default:Ji(e,n,a)}}function xg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ur(e)}catch(a){Oe(n,n.return,a)}}}function yg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ur(e)}catch(a){Oe(n,n.return,a)}}function jx(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new mg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new mg),n;default:throw Error(s(435,e.tag))}}function Bl(e,n){var a=jx(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=ey.bind(null,e,r);r.then(u,u)}})}function kn(e,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r],f=e,_=n,E=_;t:for(;E!==null;){switch(E.tag){case 27:if(Ua(E.type)){Ke=E.stateNode,Vn=!1;break t}break;case 5:Ke=E.stateNode,Vn=!1;break t;case 3:case 4:Ke=E.stateNode.containerInfo,Vn=!0;break t}E=E.return}if(Ke===null)throw Error(s(160));vg(f,_,u),Ke=null,Vn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Sg(n,e),n=n.sibling}var Si=null;function Sg(e,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:kn(n,e),Xn(e),r&4&&(ba(3,e,e.return),yo(3,e),ba(5,e,e.return));break;case 1:kn(n,e),Xn(e),r&512&&(cn||a===null||Ni(a,a.return)),r&64&&Qi&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var u=Si;if(kn(n,e),Xn(e),r&512&&(cn||a===null||Ni(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=e.memoizedState,a===null)if(r===null)if(e.stateNode===null){t:{r=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(r){case"title":f=u.getElementsByTagName("title")[0],(!f||f[Ja]||f[Je]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(r),u.head.insertBefore(f,u.querySelector("head > title"))),An(f,r,a),f[Je]=e,k(f),r=f;break t;case"link":var _=S0("link","href",u).get(r+(a.href||""));if(_){for(var E=0;E<_.length;E++)if(f=_[E],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){_.splice(E,1);break e}}f=u.createElement(r),An(f,r,a),u.head.appendChild(f);break;case"meta":if(_=S0("meta","content",u).get(r+(a.content||""))){for(E=0;E<_.length;E++)if(f=_[E],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){_.splice(E,1);break e}}f=u.createElement(r),An(f,r,a),u.head.appendChild(f);break;default:throw Error(s(468,r))}f[Je]=e,k(f),r=f}e.stateNode=r}else M0(u,e.type,e.stateNode);else e.stateNode=y0(u,r,e.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?M0(u,e.type,e.stateNode):y0(u,r,e.memoizedProps)):r===null&&e.stateNode!==null&&yf(e,e.memoizedProps,a.memoizedProps)}break;case 27:kn(n,e),Xn(e),r&512&&(cn||a===null||Ni(a,a.return)),a!==null&&r&4&&yf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(kn(n,e),Xn(e),r&512&&(cn||a===null||Ni(a,a.return)),e.flags&32){u=e.stateNode;try{Hn(u,"")}catch(Ft){Oe(e,e.return,Ft)}}r&4&&e.stateNode!=null&&(u=e.memoizedProps,yf(e,u,a!==null?a.memoizedProps:u)),r&1024&&(Ef=!0);break;case 6:if(kn(n,e),Xn(e),r&4){if(e.stateNode===null)throw Error(s(162));r=e.memoizedProps,a=e.stateNode;try{a.nodeValue=r}catch(Ft){Oe(e,e.return,Ft)}}break;case 3:if(tc=null,u=Si,Si=Jl(n.containerInfo),kn(n,e),Si=u,Xn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{ur(n.containerInfo)}catch(Ft){Oe(e,e.return,Ft)}Ef&&(Ef=!1,Mg(e));break;case 4:r=Si,Si=Jl(e.stateNode.containerInfo),kn(n,e),Xn(e),Si=r;break;case 12:kn(n,e),Xn(e);break;case 31:kn(n,e),Xn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Bl(e,r)));break;case 13:kn(n,e),Xn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Hl=ht()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Bl(e,r)));break;case 22:u=e.memoizedState!==null;var P=a!==null&&a.memoizedState!==null,tt=Qi,ft=cn;if(Qi=tt||u,cn=ft||P,kn(n,e),cn=ft,Qi=tt,Xn(e),r&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||P||Qi||cn||hs(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){P=a=n;try{if(f=P.stateNode,u)_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{E=P.stateNode;var gt=P.memoizedProps.style,it=gt!=null&&gt.hasOwnProperty("display")?gt.display:null;E.style.display=it==null||typeof it=="boolean"?"":(""+it).trim()}}catch(Ft){Oe(P,P.return,Ft)}}}else if(n.tag===6){if(a===null){P=n;try{P.stateNode.nodeValue=u?"":P.memoizedProps}catch(Ft){Oe(P,P.return,Ft)}}}else if(n.tag===18){if(a===null){P=n;try{var lt=P.stateNode;u?f0(lt,!0):f0(P.stateNode,!1)}catch(Ft){Oe(P,P.return,Ft)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=e.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,Bl(e,a))));break;case 19:kn(n,e),Xn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Bl(e,r)));break;case 30:break;case 21:break;default:kn(n,e),Xn(e)}}function Xn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(hg(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=Sf(e);Il(e,f,u);break;case 5:var _=a.stateNode;a.flags&32&&(Hn(_,""),a.flags&=-33);var E=Sf(e);Il(e,E,_);break;case 3:case 4:var P=a.stateNode.containerInfo,tt=Sf(e);Mf(e,tt,P);break;default:throw Error(s(161))}}catch(ft){Oe(e,e.return,ft)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Mg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Mg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function $i(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)gg(e,n.alternate,n),n=n.sibling}function hs(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:ba(4,n,n.return),hs(n);break;case 1:Ni(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&fg(n,n.return,a),hs(n);break;case 27:Do(n.stateNode);case 26:case 5:Ni(n,n.return),hs(n);break;case 22:n.memoizedState===null&&hs(n);break;case 30:hs(n);break;default:hs(n)}e=e.sibling}}function ta(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,u=e,f=n,_=f.flags;switch(f.tag){case 0:case 11:case 15:ta(u,f,a),yo(4,f);break;case 1:if(ta(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(tt){Oe(r,r.return,tt)}if(r=f,u=r.updateQueue,u!==null){var E=r.stateNode;try{var P=u.shared.hiddenCallbacks;if(P!==null)for(u.shared.hiddenCallbacks=null,u=0;u<P.length;u++)$p(P[u],E)}catch(tt){Oe(r,r.return,tt)}}a&&_&64&&ug(f),So(f,f.return);break;case 27:pg(f);case 26:case 5:ta(u,f,a),a&&r===null&&_&4&&dg(f),So(f,f.return);break;case 12:ta(u,f,a);break;case 31:ta(u,f,a),a&&_&4&&xg(u,f);break;case 13:ta(u,f,a),a&&_&4&&yg(u,f);break;case 22:f.memoizedState===null&&ta(u,f,a),So(f,f.return);break;case 30:break;default:ta(u,f,a)}n=n.sibling}}function bf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&ro(a))}function Tf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&ro(e))}function Mi(e,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Eg(e,n,a,r),n=n.sibling}function Eg(e,n,a,r){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Mi(e,n,a,r),u&2048&&yo(9,n);break;case 1:Mi(e,n,a,r);break;case 3:Mi(e,n,a,r),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&ro(e)));break;case 12:if(u&2048){Mi(e,n,a,r),e=n.stateNode;try{var f=n.memoizedProps,_=f.id,E=f.onPostCommit;typeof E=="function"&&E(_,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(P){Oe(n,n.return,P)}}else Mi(e,n,a,r);break;case 31:Mi(e,n,a,r);break;case 13:Mi(e,n,a,r);break;case 23:break;case 22:f=n.stateNode,_=n.alternate,n.memoizedState!==null?f._visibility&2?Mi(e,n,a,r):Mo(e,n):f._visibility&2?Mi(e,n,a,r):(f._visibility|=2,$s(e,n,a,r,(n.subtreeFlags&10256)!==0||!1)),u&2048&&bf(_,n);break;case 24:Mi(e,n,a,r),u&2048&&Tf(n.alternate,n);break;default:Mi(e,n,a,r)}}function $s(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,_=n,E=a,P=r,tt=_.flags;switch(_.tag){case 0:case 11:case 15:$s(f,_,E,P,u),yo(8,_);break;case 23:break;case 22:var ft=_.stateNode;_.memoizedState!==null?ft._visibility&2?$s(f,_,E,P,u):Mo(f,_):(ft._visibility|=2,$s(f,_,E,P,u)),u&&tt&2048&&bf(_.alternate,_);break;case 24:$s(f,_,E,P,u),u&&tt&2048&&Tf(_.alternate,_);break;default:$s(f,_,E,P,u)}n=n.sibling}}function Mo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:Mo(a,r),u&2048&&bf(r.alternate,r);break;case 24:Mo(a,r),u&2048&&Tf(r.alternate,r);break;default:Mo(a,r)}n=n.sibling}}var Eo=8192;function tr(e,n,a){if(e.subtreeFlags&Eo)for(e=e.child;e!==null;)bg(e,n,a),e=e.sibling}function bg(e,n,a){switch(e.tag){case 26:tr(e,n,a),e.flags&Eo&&e.memoizedState!==null&&Ly(a,Si,e.memoizedState,e.memoizedProps);break;case 5:tr(e,n,a);break;case 3:case 4:var r=Si;Si=Jl(e.stateNode.containerInfo),tr(e,n,a),Si=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Eo,Eo=16777216,tr(e,n,a),Eo=r):tr(e,n,a));break;default:tr(e,n,a)}}function Tg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function bo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];vn=r,Rg(r,e)}Tg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ag(e),e=e.sibling}function Ag(e){switch(e.tag){case 0:case 11:case 15:bo(e),e.flags&2048&&ba(9,e,e.return);break;case 3:bo(e);break;case 12:bo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Fl(e)):bo(e);break;default:bo(e)}}function Fl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];vn=r,Rg(r,e)}Tg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ba(8,n,n.return),Fl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Fl(n));break;default:Fl(n)}e=e.sibling}}function Rg(e,n){for(;vn!==null;){var a=vn;switch(a.tag){case 0:case 11:case 15:ba(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ro(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,vn=r;else t:for(a=e;vn!==null;){r=vn;var u=r.sibling,f=r.return;if(_g(r),r===a){vn=null;break t}if(u!==null){u.return=f,vn=u;break t}vn=f}}}var qx={getCacheForType:function(e){var n=bn(rn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return bn(rn).controller.signal}},Yx=typeof WeakMap=="function"?WeakMap:Map,De=0,ke=null,he=null,_e=0,Ne=0,Jn=null,Ta=!1,er=!1,Af=!1,ea=0,en=0,Aa=0,ps=0,Rf=0,$n=0,nr=0,To=null,Wn=null,Cf=!1,Hl=0,Cg=0,Gl=1/0,Vl=null,Ra=null,pn=0,Ca=null,ir=null,na=0,wf=0,Df=null,wg=null,Ao=0,Uf=null;function ti(){return(De&2)!==0&&_e!==0?_e&-_e:U.T!==null?If():jr()}function Dg(){if($n===0)if((_e&536870912)===0||Se){var e=ct;ct<<=1,(ct&3932160)===0&&(ct=262144),$n=e}else $n=536870912;return e=Kn.current,e!==null&&(e.flags|=32),$n}function jn(e,n,a){(e===ke&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)&&(ar(e,0),wa(e,_e,$n,!1)),yn(e,a),((De&2)===0||e!==ke)&&(e===ke&&((De&2)===0&&(ps|=a),en===4&&wa(e,_e,$n,!1)),Oi(e))}function Ug(e,n,a){if((De&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||$t(e,n),u=r?Qx(e,n):Nf(e,n,!0),f=r;do{if(u===0){er&&!r&&wa(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Zx(a)){u=Nf(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var _=0;else _=e.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var E=e;u=To;var P=E.current.memoizedState.isDehydrated;if(P&&(ar(E,_).flags|=256),_=Nf(E,_,!1),_!==2){if(Af&&!P){E.errorRecoveryDisabledLanes|=f,ps|=f,u=4;break t}f=Wn,Wn=u,f!==null&&(Wn===null?Wn=f:Wn.push.apply(Wn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){ar(e,0),wa(e,n,0,!0);break}t:{switch(r=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:wa(r,n,$n,!Ta);break t;case 2:Wn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Hl+300-ht(),10<u)){if(wa(r,n,$n,!Ta),Dt(r,0,!0)!==0)break t;na=n,r.timeoutHandle=l0(Lg.bind(null,r,a,Wn,Vl,Cf,n,$n,ps,nr,Ta,f,"Throttled",-0,0),u);break t}Lg(r,a,Wn,Vl,Cf,n,$n,ps,nr,Ta,f,null,-0,0)}}break}while(!0);Oi(e)}function Lg(e,n,a,r,u,f,_,E,P,tt,ft,gt,it,lt){if(e.timeoutHandle=-1,gt=n.subtreeFlags,gt&8192||(gt&16785408)===16785408){gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Gi},bg(n,f,gt);var Ft=(f&62914560)===f?Hl-ht():(f&4194048)===f?Cg-ht():0;if(Ft=Ny(gt,Ft),Ft!==null){na=f,e.cancelPendingCommit=Ft(Hg.bind(null,e,n,f,a,r,u,_,E,P,ft,gt,null,it,lt)),wa(e,f,_,!tt);return}}Hg(e,n,f,a,r,u,_,E,P)}function Zx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!Yn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function wa(e,n,a,r){n&=~Rf,n&=~ps,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var f=31-Jt(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&Xr(e,a,n)}function kl(){return(De&6)===0?(Ro(0),!1):!0}function Lf(){if(he!==null){if(Ne===0)var e=he.return;else e=he,Wi=ss=null,qu(e),Ys=null,lo=0,e=he;for(;e!==null;)cg(e.alternate,e),e=e.return;he=null}}function ar(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,my(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),na=0,Lf(),ke=e,he=a=ki(e.current,null),_e=n,Ne=0,Jn=null,Ta=!1,er=$t(e,n),Af=!1,nr=$n=Rf=ps=Aa=en=0,Wn=To=null,Cf=!1,(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var u=31-Jt(r),f=1<<u;n|=e[u],r&=~f}return ea=n,ul(),a}function Ng(e,n){se=null,U.H=_o,n===qs||n===vl?(n=Zp(),Ne=3):n===zu?(n=Zp(),Ne=4):Ne=n===uf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Jn=n,he===null&&(en=1,Ll(e,si(n,e.current)))}function Og(){var e=Kn.current;return e===null?!0:(_e&4194048)===_e?ci===null:(_e&62914560)===_e||(_e&536870912)!==0?e===ci:!1}function zg(){var e=U.H;return U.H=_o,e===null?_o:e}function Pg(){var e=U.A;return U.A=qx,e}function Xl(){en=4,Ta||(_e&4194048)!==_e&&Kn.current!==null||(er=!0),(Aa&134217727)===0&&(ps&134217727)===0||ke===null||wa(ke,_e,$n,!1)}function Nf(e,n,a){var r=De;De|=2;var u=zg(),f=Pg();(ke!==e||_e!==n)&&(Vl=null,ar(e,n)),n=!1;var _=en;t:do try{if(Ne!==0&&he!==null){var E=he,P=Jn;switch(Ne){case 8:Lf(),_=6;break t;case 3:case 2:case 9:case 6:Kn.current===null&&(n=!0);var tt=Ne;if(Ne=0,Jn=null,sr(e,E,P,tt),a&&er){_=0;break t}break;default:tt=Ne,Ne=0,Jn=null,sr(e,E,P,tt)}}Kx(),_=en;break}catch(ft){Ng(e,ft)}while(!0);return n&&e.shellSuspendCounter++,Wi=ss=null,De=r,U.H=u,U.A=f,he===null&&(ke=null,_e=0,ul()),_}function Kx(){for(;he!==null;)Ig(he)}function Qx(e,n){var a=De;De|=2;var r=zg(),u=Pg();ke!==e||_e!==n?(Vl=null,Gl=ht()+500,ar(e,n)):er=$t(e,n);t:do try{if(Ne!==0&&he!==null){n=he;var f=Jn;e:switch(Ne){case 1:Ne=0,Jn=null,sr(e,n,f,1);break;case 2:case 9:if(qp(f)){Ne=0,Jn=null,Bg(n);break}n=function(){Ne!==2&&Ne!==9||ke!==e||(Ne=7),Oi(e)},f.then(n,n);break t;case 3:Ne=7;break t;case 4:Ne=5;break t;case 7:qp(f)?(Ne=0,Jn=null,Bg(n)):(Ne=0,Jn=null,sr(e,n,f,7));break;case 5:var _=null;switch(he.tag){case 26:_=he.memoizedState;case 5:case 27:var E=he;if(_?E0(_):E.stateNode.complete){Ne=0,Jn=null;var P=E.sibling;if(P!==null)he=P;else{var tt=E.return;tt!==null?(he=tt,Wl(tt)):he=null}break e}}Ne=0,Jn=null,sr(e,n,f,5);break;case 6:Ne=0,Jn=null,sr(e,n,f,6);break;case 8:Lf(),en=6;break t;default:throw Error(s(462))}}Jx();break}catch(ft){Ng(e,ft)}while(!0);return Wi=ss=null,U.H=r,U.A=u,De=a,he!==null?0:(ke=null,_e=0,ul(),en)}function Jx(){for(;he!==null&&!b();)Ig(he)}function Ig(e){var n=og(e.alternate,e,ea);e.memoizedProps=e.pendingProps,n===null?Wl(e):he=n}function Bg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=eg(a,n,n.pendingProps,n.type,void 0,_e);break;case 11:n=eg(a,n,n.pendingProps,n.type.render,n.ref,_e);break;case 5:qu(n);default:cg(a,n),n=he=Pp(n,ea),n=og(a,n,ea)}e.memoizedProps=e.pendingProps,n===null?Wl(e):he=n}function sr(e,n,a,r){Wi=ss=null,qu(n),Ys=null,lo=0;var u=n.return;try{if(Hx(e,u,n,a,_e)){en=1,Ll(e,si(a,e.current)),he=null;return}}catch(f){if(u!==null)throw he=u,f;en=1,Ll(e,si(a,e.current)),he=null;return}n.flags&32768?(Se||r===1?e=!0:er||(_e&536870912)!==0?e=!1:(Ta=e=!0,(r===2||r===9||r===3||r===6)&&(r=Kn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Fg(n,e)):Wl(n)}function Wl(e){var n=e;do{if((n.flags&32768)!==0){Fg(n,Ta);return}e=n.return;var a=kx(n.alternate,n,ea);if(a!==null){he=a;return}if(n=n.sibling,n!==null){he=n;return}he=n=e}while(n!==null);en===0&&(en=5)}function Fg(e,n){do{var a=Xx(e.alternate,e);if(a!==null){a.flags&=32767,he=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){he=e;return}he=e=a}while(e!==null);en=6,he=null}function Hg(e,n,a,r,u,f,_,E,P){e.cancelPendingCommit=null;do jl();while(pn!==0);if((De&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=yu,_i(e,a,f,_,E,P),e===ke&&(he=ke=null,_e=0),ir=n,Ca=e,na=a,wf=f,Df=u,wg=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,ny(wt,function(){return Wg(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=U.T,U.T=null,u=X.p,X.p=2,_=De,De|=4;try{Wx(e,n,a)}finally{De=_,X.p=u,U.T=r}}pn=1,Gg(),Vg(),kg()}}function Gg(){if(pn===1){pn=0;var e=Ca,n=ir,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=U.T,U.T=null;var r=X.p;X.p=2;var u=De;De|=4;try{Sg(n,e);var f=Wf,_=Rp(e.containerInfo),E=f.focusedElem,P=f.selectionRange;if(_!==E&&E&&E.ownerDocument&&Ap(E.ownerDocument.documentElement,E)){if(P!==null&&mu(E)){var tt=P.start,ft=P.end;if(ft===void 0&&(ft=tt),"selectionStart"in E)E.selectionStart=tt,E.selectionEnd=Math.min(ft,E.value.length);else{var gt=E.ownerDocument||document,it=gt&&gt.defaultView||window;if(it.getSelection){var lt=it.getSelection(),Ft=E.textContent.length,Qt=Math.min(P.start,Ft),Fe=P.end===void 0?Qt:Math.min(P.end,Ft);!lt.extend&&Qt>Fe&&(_=Fe,Fe=Qt,Qt=_);var Z=Tp(E,Qt),G=Tp(E,Fe);if(Z&&G&&(lt.rangeCount!==1||lt.anchorNode!==Z.node||lt.anchorOffset!==Z.offset||lt.focusNode!==G.node||lt.focusOffset!==G.offset)){var $=gt.createRange();$.setStart(Z.node,Z.offset),lt.removeAllRanges(),Qt>Fe?(lt.addRange($),lt.extend(G.node,G.offset)):($.setEnd(G.node,G.offset),lt.addRange($))}}}}for(gt=[],lt=E;lt=lt.parentNode;)lt.nodeType===1&&gt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<gt.length;E++){var pt=gt[E];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}ac=!!Xf,Wf=Xf=null}finally{De=u,X.p=r,U.T=a}}e.current=n,pn=2}}function Vg(){if(pn===2){pn=0;var e=Ca,n=ir,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=U.T,U.T=null;var r=X.p;X.p=2;var u=De;De|=4;try{gg(e,n.alternate,n)}finally{De=u,X.p=r,U.T=a}}pn=3}}function kg(){if(pn===4||pn===3){pn=0,at();var e=Ca,n=ir,a=na,r=wg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?pn=5:(pn=0,ir=Ca=null,Xg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Ra=null),Ls(a),n=n.stateNode,Vt&&typeof Vt.onCommitFiberRoot=="function")try{Vt.onCommitFiberRoot(Zt,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=U.T,u=X.p,X.p=2,U.T=null;try{for(var f=e.onRecoverableError,_=0;_<r.length;_++){var E=r[_];f(E.value,{componentStack:E.stack})}}finally{U.T=n,X.p=u}}(na&3)!==0&&jl(),Oi(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===Uf?Ao++:(Ao=0,Uf=e):Ao=0,Ro(0)}}function Xg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,ro(n)))}function jl(){return Gg(),Vg(),kg(),Wg()}function Wg(){if(pn!==5)return!1;var e=Ca,n=wf;wf=0;var a=Ls(na),r=U.T,u=X.p;try{X.p=32>a?32:a,U.T=null,a=Df,Df=null;var f=Ca,_=na;if(pn=0,ir=Ca=null,na=0,(De&6)!==0)throw Error(s(331));var E=De;if(De|=4,Ag(f.current),Eg(f,f.current,_,a),De=E,Ro(0,!1),Vt&&typeof Vt.onPostCommitFiberRoot=="function")try{Vt.onPostCommitFiberRoot(Zt,f)}catch{}return!0}finally{X.p=u,U.T=r,Xg(e,n)}}function jg(e,n,a){n=si(a,n),n=cf(e.stateNode,n,2),e=Sa(e,n,2),e!==null&&(yn(e,2),Oi(e))}function Oe(e,n,a){if(e.tag===3)jg(e,e,a);else for(;n!==null;){if(n.tag===3){jg(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ra===null||!Ra.has(r))){e=si(a,e),a=qm(2),r=Sa(n,a,2),r!==null&&(Ym(a,r,n,e),yn(r,2),Oi(r));break}}n=n.return}}function Of(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new Yx;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Af=!0,u.add(a),e=$x.bind(null,e,n,a),n.then(e,e))}function $x(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ke===e&&(_e&a)===a&&(en===4||en===3&&(_e&62914560)===_e&&300>ht()-Hl?(De&2)===0&&ar(e,0):Rf|=a,nr===_e&&(nr=0)),Oi(e)}function qg(e,n){n===0&&(n=dn()),e=ns(e,n),e!==null&&(yn(e,n),Oi(e))}function ty(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),qg(e,a)}function ey(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),qg(e,a)}function ny(e,n){return kt(e,n)}var ql=null,rr=null,zf=!1,Yl=!1,Pf=!1,Da=0;function Oi(e){e!==rr&&e.next===null&&(rr===null?ql=rr=e:rr=rr.next=e),Yl=!0,zf||(zf=!0,ay())}function Ro(e,n){if(!Pf&&Yl){Pf=!0;do for(var a=!1,r=ql;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,E=r.pingedLanes;f=(1<<31-Jt(42|e)+1)-1,f&=u&~(_&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Qg(r,f))}else f=_e,f=Dt(r,r===ke?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||$t(r,f)||(a=!0,Qg(r,f));r=r.next}while(a);Pf=!1}}function iy(){Yg()}function Yg(){Yl=zf=!1;var e=0;Da!==0&&py()&&(e=Da);for(var n=ht(),a=null,r=ql;r!==null;){var u=r.next,f=Zg(r,n);f===0?(r.next=null,a===null?ql=u:a.next=u,u===null&&(rr=a)):(a=r,(e!==0||(f&3)!==0)&&(Yl=!0)),r=u}pn!==0&&pn!==5||Ro(e),Da!==0&&(Da=0)}function Zg(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var _=31-Jt(f),E=1<<_,P=u[_];P===-1?((E&a)===0||(E&r)!==0)&&(u[_]=Ze(E,n)):P<=n&&(e.expiredLanes|=E),f&=~E}if(n=ke,a=_e,a=Dt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&L(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$t(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&L(r),Ls(a)){case 2:case 8:a=Gt;break;case 32:a=wt;break;case 268435456:a=ge;break;default:a=wt}return r=Kg.bind(null,e),a=kt(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&L(r),e.callbackPriority=2,e.callbackNode=null,2}function Kg(e,n){if(pn!==0&&pn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(jl()&&e.callbackNode!==a)return null;var r=_e;return r=Dt(e,e===ke?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Ug(e,r,n),Zg(e,ht()),e.callbackNode!=null&&e.callbackNode===a?Kg.bind(null,e):null)}function Qg(e,n){if(jl())return null;Ug(e,n,!0)}function ay(){gy(function(){(De&6)!==0?kt(mt,iy):Yg()})}function If(){if(Da===0){var e=Ws;e===0&&(e=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Da=e}return Da}function Jg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:nl(""+e)}function $g(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function sy(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=Jg((u[Sn]||null).action),_=r.submitter;_&&(n=(n=_[Sn]||null)?Jg(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var E=new rl("action","action",null,r,u);e.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Da!==0){var P=_?$g(u,_):new FormData(u);nf(a,{pending:!0,data:P,method:u.method,action:f},null,P)}}else typeof f=="function"&&(E.preventDefault(),P=_?$g(u,_):new FormData(u),nf(a,{pending:!0,data:P,method:u.method,action:f},f,P))},currentTarget:u}]})}}for(var Bf=0;Bf<xu.length;Bf++){var Ff=xu[Bf],ry=Ff.toLowerCase(),oy=Ff[0].toUpperCase()+Ff.slice(1);yi(ry,"on"+oy)}yi(Dp,"onAnimationEnd"),yi(Up,"onAnimationIteration"),yi(Lp,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(Ex,"onTransitionRun"),yi(bx,"onTransitionStart"),yi(Tx,"onTransitionCancel"),yi(Np,"onTransitionEnd"),Pt("onMouseEnter",["mouseout","mouseover"]),Pt("onMouseLeave",["mouseout","mouseover"]),Pt("onPointerEnter",["pointerout","pointerover"]),Pt("onPointerLeave",["pointerout","pointerover"]),Nt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Nt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Nt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Nt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Nt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Nt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ly=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Co));function t0(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var E=r[_],P=E.instance,tt=E.currentTarget;if(E=E.listener,P!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=tt;try{f(u)}catch(ft){cl(ft)}u.currentTarget=null,f=P}else for(_=0;_<r.length;_++){if(E=r[_],P=E.instance,tt=E.currentTarget,E=E.listener,P!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=tt;try{f(u)}catch(ft){cl(ft)}u.currentTarget=null,f=P}}}}function pe(e,n){var a=n[qr];a===void 0&&(a=n[qr]=new Set);var r=e+"__bubble";a.has(r)||(e0(n,e,2,!1),a.add(r))}function Hf(e,n,a){var r=0;n&&(r|=4),e0(a,e,r,n)}var Zl="_reactListening"+Math.random().toString(36).slice(2);function Gf(e){if(!e[Zl]){e[Zl]=!0,Tt.forEach(function(a){a!=="selectionchange"&&(ly.has(a)||Hf(a,!1,e),Hf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Zl]||(n[Zl]=!0,Hf("selectionchange",!1,n))}}function e0(e,n,a,r){switch(D0(n)){case 2:var u=Py;break;case 8:u=Iy;break;default:u=nd}a=u.bind(null,n,a,e),u=void 0,!ru||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Vf(e,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var E=r.stateNode.containerInfo;if(E===u)break;if(_===4)for(_=r.return;_!==null;){var P=_.tag;if((P===3||P===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;E!==null;){if(_=A(E),_===null)return;if(P=_.tag,P===5||P===6||P===26||P===27){r=f=_;continue t}E=E.parentNode}}r=r.return}rp(function(){var tt=f,ft=au(a),gt=[];t:{var it=Op.get(e);if(it!==void 0){var lt=rl,Ft=e;switch(e){case"keypress":if(al(a)===0)break t;case"keydown":case"keyup":lt=ex;break;case"focusin":Ft="focus",lt=uu;break;case"focusout":Ft="blur",lt=uu;break;case"beforeblur":case"afterblur":lt=uu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=cp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=kv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=ax;break;case Dp:case Up:case Lp:lt=jv;break;case Np:lt=rx;break;case"scroll":case"scrollend":lt=Gv;break;case"wheel":lt=lx;break;case"copy":case"cut":case"paste":lt=Yv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=fp;break;case"toggle":case"beforetoggle":lt=ux}var Qt=(n&4)!==0,Fe=!Qt&&(e==="scroll"||e==="scrollend"),Z=Qt?it!==null?it+"Capture":null:it;Qt=[];for(var G=tt,$;G!==null;){var pt=G;if($=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||$===null||Z===null||(pt=Zr(G,Z),pt!=null&&Qt.push(wo(G,pt,$))),Fe)break;G=G.return}0<Qt.length&&(it=new lt(it,Ft,null,a,ft),gt.push({event:it,listeners:Qt}))}}if((n&7)===0){t:{if(it=e==="mouseover"||e==="pointerover",lt=e==="mouseout"||e==="pointerout",it&&a!==iu&&(Ft=a.relatedTarget||a.fromElement)&&(A(Ft)||Ft[Hi]))break t;if((lt||it)&&(it=ft.window===ft?ft:(it=ft.ownerDocument)?it.defaultView||it.parentWindow:window,lt?(Ft=a.relatedTarget||a.toElement,lt=tt,Ft=Ft?A(Ft):null,Ft!==null&&(Fe=c(Ft),Qt=Ft.tag,Ft!==Fe||Qt!==5&&Qt!==27&&Qt!==6)&&(Ft=null)):(lt=null,Ft=tt),lt!==Ft)){if(Qt=cp,pt="onMouseLeave",Z="onMouseEnter",G="mouse",(e==="pointerout"||e==="pointerover")&&(Qt=fp,pt="onPointerLeave",Z="onPointerEnter",G="pointer"),Fe=lt==null?it:st(lt),$=Ft==null?it:st(Ft),it=new Qt(pt,G+"leave",lt,a,ft),it.target=Fe,it.relatedTarget=$,pt=null,A(ft)===tt&&(Qt=new Qt(Z,G+"enter",Ft,a,ft),Qt.target=$,Qt.relatedTarget=Fe,pt=Qt),Fe=pt,lt&&Ft)e:{for(Qt=cy,Z=lt,G=Ft,$=0,pt=Z;pt;pt=Qt(pt))$++;pt=0;for(var qt=G;qt;qt=Qt(qt))pt++;for(;0<$-pt;)Z=Qt(Z),$--;for(;0<pt-$;)G=Qt(G),pt--;for(;$--;){if(Z===G||G!==null&&Z===G.alternate){Qt=Z;break e}Z=Qt(Z),G=Qt(G)}Qt=null}else Qt=null;lt!==null&&n0(gt,it,lt,Qt,!1),Ft!==null&&Fe!==null&&n0(gt,Fe,Ft,Qt,!0)}}t:{if(it=tt?st(tt):window,lt=it.nodeName&&it.nodeName.toLowerCase(),lt==="select"||lt==="input"&&it.type==="file")var Re=xp;else if(_p(it))if(yp)Re=yx;else{Re=vx;var Ht=_x}else lt=it.nodeName,!lt||lt.toLowerCase()!=="input"||it.type!=="checkbox"&&it.type!=="radio"?tt&&nu(tt.elementType)&&(Re=xp):Re=xx;if(Re&&(Re=Re(e,tt))){vp(gt,Re,a,ft);break t}Ht&&Ht(e,it,tt),e==="focusout"&&tt&&it.type==="number"&&tt.memoizedProps.value!=null&&Cn(it,"number",it.value)}switch(Ht=tt?st(tt):window,e){case"focusin":(_p(Ht)||Ht.contentEditable==="true")&&(Is=Ht,gu=tt,io=null);break;case"focusout":io=gu=Is=null;break;case"mousedown":_u=!0;break;case"contextmenu":case"mouseup":case"dragend":_u=!1,Cp(gt,a,ft);break;case"selectionchange":if(Mx)break;case"keydown":case"keyup":Cp(gt,a,ft)}var re;if(du)t:{switch(e){case"compositionstart":var ve="onCompositionStart";break t;case"compositionend":ve="onCompositionEnd";break t;case"compositionupdate":ve="onCompositionUpdate";break t}ve=void 0}else Ps?mp(e,a)&&(ve="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ve="onCompositionStart");ve&&(dp&&a.locale!=="ko"&&(Ps||ve!=="onCompositionStart"?ve==="onCompositionEnd"&&Ps&&(re=op()):(pa=ft,ou="value"in pa?pa.value:pa.textContent,Ps=!0)),Ht=Kl(tt,ve),0<Ht.length&&(ve=new up(ve,e,null,a,ft),gt.push({event:ve,listeners:Ht}),re?ve.data=re:(re=gp(a),re!==null&&(ve.data=re)))),(re=dx?hx(e,a):px(e,a))&&(ve=Kl(tt,"onBeforeInput"),0<ve.length&&(Ht=new up("onBeforeInput","beforeinput",null,a,ft),gt.push({event:Ht,listeners:ve}),Ht.data=re)),sy(gt,e,tt,a,ft)}t0(gt,n)})}function wo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Kl(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Zr(e,a),u!=null&&r.unshift(wo(e,u,f)),u=Zr(e,n),u!=null&&r.push(wo(e,u,f))),e.tag===3)return r;e=e.return}return[]}function cy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function n0(e,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var E=a,P=E.alternate,tt=E.stateNode;if(E=E.tag,P!==null&&P===r)break;E!==5&&E!==26&&E!==27||tt===null||(P=tt,u?(tt=Zr(a,f),tt!=null&&_.unshift(wo(a,tt,P))):u||(tt=Zr(a,f),tt!=null&&_.push(wo(a,tt,P)))),a=a.return}_.length!==0&&e.push({event:n,listeners:_})}var uy=/\r\n?/g,fy=/\u0000|\uFFFD/g;function i0(e){return(typeof e=="string"?e:""+e).replace(uy,`
`).replace(fy,"")}function a0(e,n){return n=i0(n),i0(e)===n}function Be(e,n,a,r,u,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||Hn(e,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&Hn(e,""+r);break;case"className":We(e,"class",r);break;case"tabIndex":We(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":We(e,a,r);break;case"style":ap(e,r,f);break;case"data":if(n!=="object"){We(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=nl(""+r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Be(e,n,"name",u.name,u,null),Be(e,n,"formEncType",u.formEncType,u,null),Be(e,n,"formMethod",u.formMethod,u,null),Be(e,n,"formTarget",u.formTarget,u,null)):(Be(e,n,"encType",u.encType,u,null),Be(e,n,"method",u.method,u,null),Be(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=nl(""+r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Gi);break;case"onScroll":r!=null&&pe("scroll",e);break;case"onScrollEnd":r!=null&&pe("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=nl(""+r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""+r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":pe("beforetoggle",e),pe("toggle",e),ye(e,"popover",r);break;case"xlinkActuate":Ae(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ae(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ae(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ae(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ae(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ae(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ae(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ae(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ae(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ye(e,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Fv.get(a)||a,ye(e,a,r))}}function kf(e,n,a,r,u,f){switch(a){case"style":ap(e,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof r=="string"?Hn(e,r):(typeof r=="number"||typeof r=="bigint")&&Hn(e,""+r);break;case"onScroll":r!=null&&pe("scroll",e);break;case"onScrollEnd":r!=null&&pe("scrollend",e);break;case"onClick":r!=null&&(e.onclick=Gi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Ut.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[Sn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof r=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,r,u);break t}a in e?e[a]=r:r===!0?e.setAttribute(a,""):ye(e,a,r)}}}function An(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pe("error",e),pe("load",e);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(e,n,f,_,a,null)}}u&&Be(e,n,"srcSet",a.srcSet,a,null),r&&Be(e,n,"src",a.src,a,null);return;case"input":pe("invalid",e);var E=f=_=u=null,P=null,tt=null;for(r in a)if(a.hasOwnProperty(r)){var ft=a[r];if(ft!=null)switch(r){case"name":u=ft;break;case"type":_=ft;break;case"checked":P=ft;break;case"defaultChecked":tt=ft;break;case"value":f=ft;break;case"defaultValue":E=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(s(137,n));break;default:Be(e,n,r,ft,a,null)}}Nn(e,f,E,P,tt,_,u,!1);return;case"select":pe("invalid",e),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":f=E;break;case"defaultValue":_=E;break;case"multiple":r=E;default:Be(e,n,u,E,a,null)}n=f,a=_,e.multiple=!!r,n!=null?$e(e,!!r,n,!1):a!=null&&$e(e,!!r,a,!0);return;case"textarea":pe("invalid",e),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(E=a[_],E!=null))switch(_){case"value":r=E;break;case"defaultValue":u=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Be(e,n,_,E,a,null)}Ns(e,r,u,f);return;case"option":for(P in a)if(a.hasOwnProperty(P)&&(r=a[P],r!=null))switch(P){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Be(e,n,P,r,a,null)}return;case"dialog":pe("beforetoggle",e),pe("toggle",e),pe("cancel",e),pe("close",e);break;case"iframe":case"object":pe("load",e);break;case"video":case"audio":for(r=0;r<Co.length;r++)pe(Co[r],e);break;case"image":pe("error",e),pe("load",e);break;case"details":pe("toggle",e);break;case"embed":case"source":case"link":pe("error",e),pe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(r=a[tt],r!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(e,n,tt,r,a,null)}return;default:if(nu(n)){for(ft in a)a.hasOwnProperty(ft)&&(r=a[ft],r!==void 0&&kf(e,n,ft,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&Be(e,n,E,r,a,null))}function dy(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,E=null,P=null,tt=null,ft=null;for(lt in a){var gt=a[lt];if(a.hasOwnProperty(lt)&&gt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":P=gt;default:r.hasOwnProperty(lt)||Be(e,n,lt,null,r,gt)}}for(var it in r){var lt=r[it];if(gt=a[it],r.hasOwnProperty(it)&&(lt!=null||gt!=null))switch(it){case"type":f=lt;break;case"name":u=lt;break;case"checked":tt=lt;break;case"defaultChecked":ft=lt;break;case"value":_=lt;break;case"defaultValue":E=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==gt&&Be(e,n,it,lt,r,gt)}}Pe(e,_,E,P,tt,ft,f,u);return;case"select":lt=_=E=it=null;for(f in a)if(P=a[f],a.hasOwnProperty(f)&&P!=null)switch(f){case"value":break;case"multiple":lt=P;default:r.hasOwnProperty(f)||Be(e,n,f,null,r,P)}for(u in r)if(f=r[u],P=a[u],r.hasOwnProperty(u)&&(f!=null||P!=null))switch(u){case"value":it=f;break;case"defaultValue":E=f;break;case"multiple":_=f;default:f!==P&&Be(e,n,u,f,r,P)}n=E,a=_,r=lt,it!=null?$e(e,!!a,it,!1):!!r!=!!a&&(n!=null?$e(e,!!a,n,!0):$e(e,!!a,a?[]:"",!1));return;case"textarea":lt=it=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Be(e,n,E,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":it=u;break;case"defaultValue":lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Be(e,n,_,u,r,f)}Mn(e,it,lt);return;case"option":for(var Ft in a)if(it=a[Ft],a.hasOwnProperty(Ft)&&it!=null&&!r.hasOwnProperty(Ft))switch(Ft){case"selected":e.selected=!1;break;default:Be(e,n,Ft,null,r,it)}for(P in r)if(it=r[P],lt=a[P],r.hasOwnProperty(P)&&it!==lt&&(it!=null||lt!=null))switch(P){case"selected":e.selected=it&&typeof it!="function"&&typeof it!="symbol";break;default:Be(e,n,P,it,r,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in a)it=a[Qt],a.hasOwnProperty(Qt)&&it!=null&&!r.hasOwnProperty(Qt)&&Be(e,n,Qt,null,r,it);for(tt in r)if(it=r[tt],lt=a[tt],r.hasOwnProperty(tt)&&it!==lt&&(it!=null||lt!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:Be(e,n,tt,it,r,lt)}return;default:if(nu(n)){for(var Fe in a)it=a[Fe],a.hasOwnProperty(Fe)&&it!==void 0&&!r.hasOwnProperty(Fe)&&kf(e,n,Fe,void 0,r,it);for(ft in r)it=r[ft],lt=a[ft],!r.hasOwnProperty(ft)||it===lt||it===void 0&&lt===void 0||kf(e,n,ft,it,r,lt);return}}for(var Z in a)it=a[Z],a.hasOwnProperty(Z)&&it!=null&&!r.hasOwnProperty(Z)&&Be(e,n,Z,null,r,it);for(gt in r)it=r[gt],lt=a[gt],!r.hasOwnProperty(gt)||it===lt||it==null&&lt==null||Be(e,n,gt,it,r,lt)}function s0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,E=u.duration;if(f&&E&&s0(_)){for(_=0,E=u.responseEnd,r+=1;r<a.length;r++){var P=a[r],tt=P.startTime;if(tt>E)break;var ft=P.transferSize,gt=P.initiatorType;ft&&s0(gt)&&(P=P.responseEnd,_+=ft*(P<E?1:(E-tt)/(P-tt)))}if(--r,n+=8*(f+_)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Xf=null,Wf=null;function Ql(e){return e.nodeType===9?e:e.ownerDocument}function r0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function o0(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function jf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var qf=null;function py(){var e=window.event;return e&&e.type==="popstate"?e===qf?!1:(qf=e,!0):(qf=null,!1)}var l0=typeof setTimeout=="function"?setTimeout:void 0,my=typeof clearTimeout=="function"?clearTimeout:void 0,c0=typeof Promise=="function"?Promise:void 0,gy=typeof queueMicrotask=="function"?queueMicrotask:typeof c0<"u"?function(e){return c0.resolve(null).then(e).catch(_y)}:l0;function _y(e){setTimeout(function(){throw e})}function Ua(e){return e==="head"}function u0(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),ur(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Do(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Do(a);for(var f=a.firstChild;f;){var _=f.nextSibling,E=f.nodeName;f[Ja]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&Do(e.ownerDocument.body);a=u}while(a);ur(n)}function f0(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function Yf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Yf(a),Yr(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function vy(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Ja])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=ui(e.nextSibling),e===null)break}return null}function xy(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ui(e.nextSibling),e===null))return null;return e}function d0(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ui(e.nextSibling),e===null))return null;return e}function Zf(e){return e.data==="$?"||e.data==="$~"}function Kf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function yy(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function ui(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Qf=null;function h0(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return ui(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function p0(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function m0(e,n,a){switch(n=Ql(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Do(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Yr(e)}var fi=new Map,g0=new Set;function Jl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ia=X.d;X.d={f:Sy,r:My,D:Ey,C:by,L:Ty,m:Ay,X:Cy,S:Ry,M:wy};function Sy(){var e=ia.f(),n=kl();return e||n}function My(e){var n=j(e);n!==null&&n.tag===5&&n.type==="form"?Nm(n):ia.r(e)}var or=typeof document>"u"?null:document;function _0(e,n,a){var r=or;if(r&&typeof n=="string"&&n){var u=_n(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),g0.has(u)||(g0.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),An(n,"link",e),k(n),r.head.appendChild(n)))}}function Ey(e){ia.D(e),_0("dns-prefetch",e,null)}function by(e,n){ia.C(e,n),_0("preconnect",e,n)}function Ty(e,n,a){ia.L(e,n,a);var r=or;if(r&&e&&n){var u='link[rel="preload"][as="'+_n(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+_n(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+_n(a.imageSizes)+'"]')):u+='[href="'+_n(e)+'"]';var f=u;switch(n){case"style":f=lr(e);break;case"script":f=cr(e)}fi.has(f)||(e=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),fi.set(f,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(Uo(f))||n==="script"&&r.querySelector(Lo(f))||(n=r.createElement("link"),An(n,"link",e),k(n),r.head.appendChild(n)))}}function Ay(e,n){ia.m(e,n);var a=or;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+_n(r)+'"][href="'+_n(e)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=cr(e)}if(!fi.has(f)&&(e=x({rel:"modulepreload",href:e},n),fi.set(f,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Lo(f)))return}r=a.createElement("link"),An(r,"link",e),k(r),a.head.appendChild(r)}}}function Ry(e,n,a){ia.S(e,n,a);var r=or;if(r&&e){var u=rt(r).hoistableStyles,f=lr(e);n=n||"default";var _=u.get(f);if(!_){var E={loading:0,preload:null};if(_=r.querySelector(Uo(f)))E.loading=5;else{e=x({rel:"stylesheet",href:e,"data-precedence":n},a),(a=fi.get(f))&&Jf(e,a);var P=_=r.createElement("link");k(P),An(P,"link",e),P._p=new Promise(function(tt,ft){P.onload=tt,P.onerror=ft}),P.addEventListener("load",function(){E.loading|=1}),P.addEventListener("error",function(){E.loading|=2}),E.loading|=4,$l(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:E},u.set(f,_)}}}function Cy(e,n){ia.X(e,n);var a=or;if(a&&e){var r=rt(a).hoistableScripts,u=cr(e),f=r.get(u);f||(f=a.querySelector(Lo(u)),f||(e=x({src:e,async:!0},n),(n=fi.get(u))&&$f(e,n),f=a.createElement("script"),k(f),An(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function wy(e,n){ia.M(e,n);var a=or;if(a&&e){var r=rt(a).hoistableScripts,u=cr(e),f=r.get(u);f||(f=a.querySelector(Lo(u)),f||(e=x({src:e,async:!0,type:"module"},n),(n=fi.get(u))&&$f(e,n),f=a.createElement("script"),k(f),An(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function v0(e,n,a,r){var u=(u=Mt.current)?Jl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=lr(a.href),a=rt(u).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=lr(a.href);var f=rt(u).hoistableStyles,_=f.get(e);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,_),(f=u.querySelector(Uo(e)))&&!f._p&&(_.instance=f,_.state.loading=5),fi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},fi.set(e,a),f||Dy(u,e,a,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=cr(a),a=rt(u).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function lr(e){return'href="'+_n(e)+'"'}function Uo(e){return'link[rel="stylesheet"]['+e+"]"}function x0(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function Dy(e,n,a,r){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=e.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),An(n,"link",a),k(n),e.head.appendChild(n))}function cr(e){return'[src="'+_n(e)+'"]'}function Lo(e){return"script[async]"+e}function y0(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+_n(a.href)+'"]');if(r)return n.instance=r,k(r),r;var u=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),k(r),An(r,"style",u),$l(r,a.precedence,e),n.instance=r;case"stylesheet":u=lr(a.href);var f=e.querySelector(Uo(u));if(f)return n.state.loading|=4,n.instance=f,k(f),f;r=x0(a),(u=fi.get(u))&&Jf(r,u),f=(e.ownerDocument||e).createElement("link"),k(f);var _=f;return _._p=new Promise(function(E,P){_.onload=E,_.onerror=P}),An(f,"link",r),n.state.loading|=4,$l(f,a.precedence,e),n.instance=f;case"script":return f=cr(a.src),(u=e.querySelector(Lo(f)))?(n.instance=u,k(u),u):(r=a,(u=fi.get(f))&&(r=x({},a),$f(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),k(u),An(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,$l(r,a.precedence,e));return n.instance}function $l(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var E=r[_];if(E.dataset.precedence===n)f=E;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Jf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function $f(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var tc=null;function S0(e,n,a){if(tc===null){var r=new Map,u=tc=new Map;u.set(a,r)}else u=tc,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Ja]||f[Je]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=e+_;var E=r.get(_);E?E.push(f):r.set(_,[f])}}return r}function M0(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function Uy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function E0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Ly(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=lr(r.href),f=n.querySelector(Uo(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ec.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,k(f);return}f=n.ownerDocument||n,r=x0(r),(u=fi.get(u))&&Jf(r,u),f=f.createElement("link"),k(f);var _=f;_._p=new Promise(function(E,P){_.onload=E,_.onerror=P}),An(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=ec.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var td=0;function Ny(e,n){return e.stylesheets&&e.count===0&&ic(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&ic(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&td===0&&(td=62500*hy());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ic(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>td?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function ec(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ic(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var nc=null;function ic(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,nc=new Map,n.forEach(Oy,e),nc=null,ec.call(e))}function Oy(e,n){if(!(n.state.loading&4)){var a=nc.get(e);if(a)var r=a.get(null);else{a=new Map,nc.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=ec.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var No={$$typeof:O,Provider:null,Consumer:null,_currentValue:Y,_currentValue2:Y,_threadCount:0};function zy(e,n,a,r,u,f,_,E,P){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=be(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=be(0),this.hiddenUpdates=be(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.incompleteTransitions=new Map}function b0(e,n,a,r,u,f,_,E,P,tt,ft,gt){return e=new zy(e,n,a,_,P,tt,ft,gt,E),n=1,f===!0&&(n|=24),f=Zn(3,null,null,n),e.current=f,f.stateNode=e,n=Lu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Pu(f),e}function T0(e){return e?(e=Hs,e):Hs}function A0(e,n,a,r,u,f){u=T0(u),r.context===null?r.context=u:r.pendingContext=u,r=ya(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Sa(e,r,n),a!==null&&(jn(a,e,n),uo(a,e,n))}function R0(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function ed(e,n){R0(e,n),(e=e.alternate)&&R0(e,n)}function C0(e){if(e.tag===13||e.tag===31){var n=ns(e,67108864);n!==null&&jn(n,e,67108864),ed(e,67108864)}}function w0(e){if(e.tag===13||e.tag===31){var n=ti();n=Ka(n);var a=ns(e,n);a!==null&&jn(a,e,n),ed(e,n)}}var ac=!0;function Py(e,n,a,r){var u=U.T;U.T=null;var f=X.p;try{X.p=2,nd(e,n,a,r)}finally{X.p=f,U.T=u}}function Iy(e,n,a,r){var u=U.T;U.T=null;var f=X.p;try{X.p=8,nd(e,n,a,r)}finally{X.p=f,U.T=u}}function nd(e,n,a,r){if(ac){var u=id(r);if(u===null)Vf(e,n,r,sc,a),U0(e,r);else if(Fy(u,e,n,a,r))r.stopPropagation();else if(U0(e,r),n&4&&-1<By.indexOf(e)){for(;u!==null;){var f=j(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Ct(f.pendingLanes);if(_!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var P=1<<31-Jt(_);E.entanglements[1]|=P,_&=~P}Oi(f),(De&6)===0&&(Gl=ht()+500,Ro(0))}}break;case 31:case 13:E=ns(f,2),E!==null&&jn(E,f,2),kl(),ed(f,2)}if(f=id(r),f===null&&Vf(e,n,r,sc,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Vf(e,n,r,null,a)}}function id(e){return e=au(e),ad(e)}var sc=null;function ad(e){if(sc=null,e=A(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return sc=e,null}function D0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Et()){case mt:return 2;case Gt:return 8;case wt:case It:return 32;case ge:return 268435456;default:return 32}default:return 32}}var sd=!1,La=null,Na=null,Oa=null,Oo=new Map,zo=new Map,za=[],By="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function U0(e,n){switch(e){case"focusin":case"focusout":La=null;break;case"dragenter":case"dragleave":Na=null;break;case"mouseover":case"mouseout":Oa=null;break;case"pointerover":case"pointerout":Oo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":zo.delete(n.pointerId)}}function Po(e,n,a,r,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=j(n),n!==null&&C0(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function Fy(e,n,a,r,u){switch(n){case"focusin":return La=Po(La,e,n,a,r,u),!0;case"dragenter":return Na=Po(Na,e,n,a,r,u),!0;case"mouseover":return Oa=Po(Oa,e,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return Oo.set(f,Po(Oo.get(f)||null,e,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,zo.set(f,Po(zo.get(f)||null,e,n,a,r,u)),!0}return!1}function L0(e){var n=A(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Qa(e.priority,function(){w0(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Qa(e.priority,function(){w0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function rc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=id(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);iu=r,a.target.dispatchEvent(r),iu=null}else return n=j(a),n!==null&&C0(n),e.blockedOn=a,!1;n.shift()}return!0}function N0(e,n,a){rc(e)&&a.delete(n)}function Hy(){sd=!1,La!==null&&rc(La)&&(La=null),Na!==null&&rc(Na)&&(Na=null),Oa!==null&&rc(Oa)&&(Oa=null),Oo.forEach(N0),zo.forEach(N0)}function oc(e,n){e.blockedOn===n&&(e.blockedOn=null,sd||(sd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Hy)))}var lc=null;function O0(e){lc!==e&&(lc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){lc===e&&(lc=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(ad(r||a)===null)continue;break}var f=j(a);f!==null&&(e.splice(n,3),n-=3,nf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function ur(e){function n(P){return oc(P,e)}La!==null&&oc(La,e),Na!==null&&oc(Na,e),Oa!==null&&oc(Oa,e),Oo.forEach(n),zo.forEach(n);for(var a=0;a<za.length;a++){var r=za[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<za.length&&(a=za[0],a.blockedOn===null);)L0(a),a.blockedOn===null&&za.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[Sn]||null;if(typeof f=="function")_||O0(a);else if(_){var E=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[Sn]||null)E=_.formAction;else if(ad(u)!==null)continue}else E=_.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),O0(a)}}}function z0(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function rd(e){this._internalRoot=e}cc.prototype.render=rd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ti();A0(a,r,e,n,null,null)},cc.prototype.unmount=rd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;A0(e.current,2,null,e,null,null),kl(),n[Hi]=null}};function cc(e){this._internalRoot=e}cc.prototype.unstable_scheduleHydration=function(e){if(e){var n=jr();e={blockedOn:null,target:e,priority:n};for(var a=0;a<za.length&&n!==0&&n<za[a].priority;a++);za.splice(a,0,e),a===0&&L0(e)}};var P0=t.version;if(P0!=="19.2.8")throw Error(s(527,P0,"19.2.8"));X.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var Gy={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:U,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{Zt=uc.inject(Gy),Vt=uc}catch{}}return Bo.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=km,f=Xm,_=Wm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=b0(e,1,!1,null,null,a,r,null,u,f,_,z0),e[Hi]=n.current,Gf(e),new rd(n)},Bo.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",f=km,_=Xm,E=Wm,P=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=b0(e,1,!0,n,a??null,r,u,P,f,_,E,z0),n.context=T0(null),a=n.current,r=ti(),r=Ka(r),u=ya(r),u.callback=null,Sa(a,u,r),a=r,n.current.lanes=a,yn(n,a),Oi(n),e[Hi]=n.current,Gf(e),new cc(n)},Bo.version="19.2.8",Bo}var j0;function tS(){if(j0)return cd.exports;j0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),cd.exports=$y(),cd.exports}var eS=tS();const nS=ev(eS),zi="/api";class ms{static async getHealth(){const t=await fetch(`${zi}/health`);if(!t.ok)throw new Error(`Health check failed (${t.status})`);return t.json()}static async getDatasets(){const t=await fetch(`${zi}/datasets`);if(!t.ok)throw new Error(`Failed to load datasets (${t.status})`);return(await t.json()).data}static async getVariables(){const t=await fetch(`${zi}/variables`);if(!t.ok)throw new Error(`Failed to load variables (${t.status})`);return(await t.json()).data}static async getDepths(){const t=await fetch(`${zi}/depths`);if(!t.ok)throw new Error(`Failed to load depths (${t.status})`);return(await t.json()).data}static async getTimes(){const t=await fetch(`${zi}/times`);if(!t.ok)throw new Error(`Failed to load timesteps (${t.status})`);return(await t.json()).data}static async getSlice(t){const i=new URLSearchParams({variable:t.variable,depth:String(t.depthMeters),time:t.timeIso,...t.datasetId?{datasetId:t.datasetId}:{}}),s=await fetch(`${zi}/slice?${i.toString()}`);if(!s.ok){const c=await s.json().catch(()=>({error:"Unknown slice fetch error"}));throw new Error(c.error||`Failed to load slice (${s.status})`)}return(await s.json()).data}static async getObservations(){const t=await fetch(`${zi}/observations`);if(!t.ok)throw new Error(`Failed to load observations (${t.status})`);return(await t.json()).data}static async getProfile(t){const i=await fetch(`${zi}/profiles/${encodeURIComponent(t)}`);if(!i.ok)throw new Error(`Failed to load profile for ${t} (${i.status})`);return(await i.json()).data}static async getTrack(t){const i=await fetch(`${zi}/tracks/${encodeURIComponent(t)}`);if(!i.ok)throw new Error(`Failed to load track for ${t} (${i.status})`);return(await i.json()).data}static async getMetadata(){const t=await fetch(`${zi}/metadata`);if(!t.ok)throw new Error(`Failed to load metadata (${t.status})`);return(await t.json()).data}}const iS={position:[0,45,60],target:[0,0,0],zoom:1,preset:"INDIAN_OCEAN_OVERVIEW"},aS={selectedDatasetId:"incois-demo-hindcast-01",selectedVariable:"temperature",selectedDepthIndex:0,selectedTimeIndex:0,probedLocation:null,selectedObservationId:null,selectedProfileId:null,camera:iS,layers:{surfaceRaster:{id:"surfaceRaster",label:"Sea Surface Grid",visible:!0,opacity:.95,type:"HEATMAP"},subsurfaceSlice:{id:"subsurfaceSlice",label:"Depth Slice",visible:!0,opacity:.85,type:"HEATMAP"},velocityVectors:{id:"velocityVectors",label:"Current Flow Vectors",visible:!0,opacity:.75,type:"VECTOR_FLOW"},bathymetryMesh:{id:"bathymetryMesh",label:"3D Bathymetry Floor",visible:!0,opacity:.9,type:"BATHYMETRY"},argoFloats:{id:"argoFloats",label:"Argo Floats & Buoys",visible:!0,opacity:1,type:"ARGO_PINS"},vesselTracks:{id:"vesselTracks",label:"Research Tracks",visible:!1,opacity:.8,type:"VESSEL_TRACK"}},isPlayingTime:!1,playbackFps:1,activePanel:"CONTROLS",isInspectMode:!0},Or={temperature:{id:"temperature",name:"Sea Water Temperature",standardName:"sea_water_temperature",units:"°C",minVal:4,maxVal:32,colorPalette:"thermal",description:"Potential temperature of seawater at specified depth level.",isAvailable:!0,provenance:"DEMONSTRATION_DATA"},salinity:{id:"salinity",name:"Practical Salinity",standardName:"sea_water_practical_salinity",units:"PSU",minVal:32,maxVal:37,colorPalette:"haline",description:"Practical salinity measured on the PSS-78 scale across Arabian Sea and Bay of Bengal.",isAvailable:!0,provenance:"DEMONSTRATION_DATA"},current_u:{id:"current_u",name:"Zonal Velocity (Eastward)",standardName:"eastward_sea_water_velocity",units:"m/s",minVal:-1.5,maxVal:1.5,colorPalette:"diverging_velocity",description:"East-West zonal horizontal current velocity component.",isAvailable:!0,provenance:"DEMONSTRATION_DATA"},current_v:{id:"current_v",name:"Meridional Velocity (Northward)",standardName:"northward_sea_water_velocity",units:"m/s",minVal:-1.5,maxVal:1.5,colorPalette:"diverging_velocity",description:"North-South meridional horizontal current velocity component.",isAvailable:!0,provenance:"DEMONSTRATION_DATA"},chlorophyll:{id:"chlorophyll",name:"Chlorophyll-a Concentration",standardName:"mass_concentration_of_chlorophyll_a_in_sea_water",units:"mg/m³",minVal:.01,maxVal:10,colorPalette:"algae_chlorophyll",description:"Upper euphotic zone phytoplankton proxy from bio-optical sensors.",isAvailable:!1,provenance:"DEMONSTRATION_DATA"},oxygen:{id:"oxygen",name:"Dissolved Oxygen",standardName:"volume_fraction_of_oxygen_in_sea_water",units:"μmol/kg",minVal:10,maxVal:260,colorPalette:"oxygen_gradient",description:"Dissolved oxygen highlighting Oxygen Minimum Zones (OMZ) in the northern Indian Ocean.",isAvailable:!1,provenance:"DEMONSTRATION_DATA"}};Object.keys(Or).filter(o=>Or[o].isAvailable);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,s)=>s?s.toUpperCase():i.toLowerCase());/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0=o=>{const t=rS(o);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hd={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=o=>{for(const t in o)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},lS=Te.createContext({}),cS=()=>Te.useContext(lS),uS=Te.forwardRef(({color:o,size:t,strokeWidth:i,absoluteStrokeWidth:s,className:l="",children:c,iconNode:d,...h},m)=>{const{size:p=24,strokeWidth:g=2,absoluteStrokeWidth:x=!1,color:y="currentColor",className:M=""}=cS()??{},T=s??x?Number(i??g)*24/Number(t??p):i??g;return Te.createElement("svg",{ref:m,...hd,width:t??p??hd.width,height:t??p??hd.height,stroke:o??y,strokeWidth:T,className:nv("lucide",M,l),...!c&&!oS(h)&&{"aria-hidden":"true"},...h},[...d.map(([R,S])=>Te.createElement(R,S)),...Array.isArray(c)?c:[c]])});/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ue=(o,t)=>{const i=Te.forwardRef(({className:s,...l},c)=>Te.createElement(uS,{ref:c,iconNode:t,className:nv(`lucide-${sS(q0(o))}`,`lucide-${o}`,s),...l}));return i.displayName=q0(o),i};/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],iv=Ue("activity",fS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],hS=Ue("arrow-down",dS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}]],mS=Ue("calendar",pS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Y0=Ue("chevron-left",gS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Z0=Ue("chevron-right",_S);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],xS=Ue("circle-alert",vS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],SS=Ue("circle-check",yS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]],ES=Ue("clock",MS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]],TS=Ue("compass",bS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],K0=Ue("database",AS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]],CS=Ue("droplets",RS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],DS=Ue("eye-off",wS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],LS=Ue("eye",US);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],OS=Ue("flame",NS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],PS=Ue("layers",zS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],BS=Ue("leaf",IS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Zd=Ue("map-pin",FS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],GS=Ue("navigation",HS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],kS=Ue("pause",VS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],WS=Ue("play",XS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],qS=Ue("radio",jS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],ZS=Ue("refresh-cw",YS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],QS=Ue("rotate-ccw",KS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],$S=Ue("shield-alert",JS);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tM=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"15892j"}],["path",{d:"M3 20V4",key:"1ptbpl"}]],eM=Ue("skip-back",tM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nM=[["path",{d:"M21 4v16",key:"7j8fe9"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",key:"zs4d6"}]],iM=Ue("skip-forward",nM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aM=[["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M12 21v-9",key:"17s77i"}],["path",{d:"M12 8V3",key:"13r4qs"}],["path",{d:"M17 16h4",key:"h1uq16"}],["path",{d:"M19 12V3",key:"o1uvq1"}],["path",{d:"M19 21v-5",key:"qua636"}],["path",{d:"M3 14h4",key:"bcjad9"}],["path",{d:"M5 10V3",key:"cb8scm"}],["path",{d:"M5 21v-7",key:"1w1uti"}]],sM=Ue("sliders-vertical",aM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rM=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],oM=Ue("triangle-alert",rM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lM=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0",key:"8ddzzs"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0",key:"1wj4st"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0",key:"69x50u"}]],cM=Ue("waves-horizontal",lM);/**
 * @license lucide-react v1.34.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uM=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]],fM=Ue("wind",uM),dM=({engineStatus:o,datasetName:t,isLive:i,isLoading:s,onRefresh:l})=>B.jsxs("header",{className:"glass-panel",style:{margin:"10px 14px 0 14px",padding:"10px 18px",display:"flex",justifyContent:"space-between",alignItems:"center",zIndex:20},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[B.jsx("div",{style:{width:32,height:32,borderRadius:"8px",background:"linear-gradient(135deg, #0284c7 0%, #06b6d4 100%)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 15px rgba(6, 182, 212, 0.4)"},children:B.jsx(cM,{size:18,color:"#ffffff"})}),B.jsxs("div",{children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[B.jsx("h1",{style:{fontSize:"16px",fontWeight:700,letterSpacing:"-0.02em",margin:0},children:"OceanXplorer"}),B.jsx("span",{style:{fontSize:"10px",background:"rgba(2, 132, 199, 0.25)",color:"#38bdf8",padding:"1px 6px",borderRadius:"4px",fontWeight:600},children:"v0.1.0-MVP"}),B.jsxs("span",{className:"mono",style:{fontSize:"10px",color:"var(--text-dim)"},children:["[",t,"]"]})]}),B.jsx("p",{style:{fontSize:"11px",color:"var(--text-muted)",margin:0},children:"INCOIS Ocean Digital Twin — Indian Ocean Command & Telemetry"})]})]}),B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[B.jsxs("span",{className:i?"badge-live":"badge-demo",children:[B.jsx($S,{size:12}),i?"INCOIS LIVE TELEMETRY":"DEMONSTRATION DATA"]}),B.jsxs("div",{className:"glass-panel",style:{padding:"4px 10px",fontSize:"11px",display:"flex",alignItems:"center",gap:"6px"},children:[B.jsx(iv,{size:13,color:o==="HEALTHY"?"#10b981":"#f59e0b"}),B.jsx("span",{className:"mono",style:{color:"var(--text-muted)"},children:"DATA ENGINE:"}),B.jsx("span",{className:"mono",style:{fontWeight:600,color:o==="HEALTHY"?"#34d399":"#fbbf24"},children:o})]}),B.jsxs("button",{onClick:l,disabled:s,title:"Reload active slice and probe data",style:{background:"rgba(255, 255, 255, 0.05)",border:"1px solid var(--border-subtle)",color:"var(--text-main)",borderRadius:"6px",padding:"6px 10px",cursor:s?"not-allowed":"pointer",display:"flex",alignItems:"center",gap:"6px",fontSize:"11px",fontWeight:500},children:[B.jsx(ZS,{size:12,className:s?"animate-spin":""}),B.jsx("span",{children:s?"Syncing...":"Sync"})]})]})]}),hM=({selectedVariable:o,onSelect:t})=>{const i=s=>{switch(s){case"temperature":return B.jsx(OS,{size:14,color:"#f97316"});case"salinity":return B.jsx(CS,{size:14,color:"#06b6d4"});case"current_u":case"current_v":return B.jsx(fM,{size:14,color:"#38bdf8"});case"chlorophyll":return B.jsx(BS,{size:14,color:"#10b981"});case"oxygen":return B.jsx(iv,{size:14,color:"#a855f7"});default:return B.jsx(K0,{size:14})}};return B.jsxs("section",{"aria-label":"Scientific Variable Selector",style:{display:"flex",flexDirection:"column",gap:"8px"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"6px"},children:[B.jsx(K0,{size:14,color:"#38bdf8"}),B.jsx("h2",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",margin:0},children:"Ocean Variables"})]}),B.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"6px"},children:Object.values(Or).map(s=>{const l=o===s.id;return B.jsxs("button",{onClick:()=>s.isAvailable&&t(s.id),disabled:!s.isAvailable,"aria-pressed":l,style:{display:"flex",flexDirection:"column",textAlign:"left",padding:"8px 10px",borderRadius:"6px",cursor:s.isAvailable?"pointer":"not-allowed",background:l?"rgba(2, 132, 199, 0.28)":"rgba(255, 255, 255, 0.02)",border:l?"1px solid var(--color-cyan)":"1px solid var(--border-subtle)",opacity:s.isAvailable?1:.45,color:"var(--text-main)",transition:"all 0.15s ease"},children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",width:"100%"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[i(s.id),B.jsx("span",{style:{fontSize:"12px",fontWeight:l?700:500},children:s.name})]}),B.jsxs("span",{className:"mono",style:{fontSize:"11px",color:l?"#38bdf8":"var(--text-dim)",fontWeight:700},children:["[",s.units,"]"]})]}),B.jsx("p",{style:{fontSize:"10px",color:"var(--text-muted)",margin:"4px 0 0 0",lineHeight:1.3},children:s.description}),!s.isAvailable&&B.jsx("div",{style:{fontSize:"9px",color:"var(--color-amber)",fontStyle:"italic",marginTop:"3px"},children:"* Sensor integration pending"})]},s.id)})})]})},pM=({depths:o,selectedIndex:t,onSelectIndex:i})=>{const s=o[t]||o[0],l=c=>{switch(c){case"EPIPELAGIC":return"#38bdf8";case"MESOPELAGIC":return"#818cf8";case"BATHYPELAGIC":return"#c084fc";case"ABYSSOPELAGIC":return"#94a3b8"}};return B.jsxs("section",{"aria-label":"Vertical Depth Controls",style:{display:"flex",flexDirection:"column",gap:"8px"},children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"6px"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[B.jsx(hS,{size:14,color:"#06b6d4"}),B.jsx("h2",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",margin:0},children:"Vertical Depth Level"})]}),B.jsx("span",{className:"mono",style:{fontSize:"11px",color:"#06b6d4",fontWeight:700},children:s?`${s.depthMeters} m`:"0 m"})]}),B.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[B.jsx("span",{style:{fontSize:"10px",color:"var(--text-dim)"},children:"0m"}),B.jsx("input",{type:"range",min:0,max:Math.max(0,o.length-1),step:1,value:t,onChange:c=>i(Number(c.target.value)),"aria-label":"Depth level slider",style:{flex:1,accentColor:"var(--color-cyan)",cursor:"pointer"}}),B.jsx("span",{style:{fontSize:"10px",color:"var(--text-dim)"},children:"2000m"})]}),B.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"4px"},children:o.map((c,d)=>{const h=t===d;return B.jsxs("button",{onClick:()=>i(d),"aria-pressed":h,style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"5px 8px",borderRadius:"4px",border:h?"1px solid #06b6d4":"1px solid var(--border-subtle)",background:h?"rgba(6, 182, 212, 0.2)":"rgba(255, 255, 255, 0.02)",color:"var(--text-main)",cursor:"pointer",fontSize:"11px",transition:"all 0.12s ease"},children:[B.jsx("span",{className:"mono",style:{fontWeight:h?700:500},children:c.depthMeters===0?"Surface":`${c.depthMeters}m`}),B.jsx("span",{style:{fontSize:"8px",padding:"1px 4px",borderRadius:"3px",background:`${l(c.zone)}22`,color:l(c.zone),fontWeight:700},children:c.zone.slice(0,4)})]},c.id)})})]})]})},mM=({times:o,selectedIndex:t,isPlaying:i,playbackFps:s,onSelectIndex:l,onTogglePlay:c,onSetFps:d})=>{const h=o[t]||o[0];Te.useEffect(()=>{if(!i||o.length<=1)return;const g=setInterval(()=>{l((t+1)%o.length)},1e3/s);return()=>clearInterval(g)},[i,t,o.length,s,l]);const m=()=>{l((t-1+o.length)%o.length)},p=()=>{l((t+1)%o.length)};return B.jsxs("section",{"aria-label":"Simulation Time Controls",style:{display:"flex",flexDirection:"column",gap:"8px"},children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"6px"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[B.jsx(ES,{size:14,color:"#38bdf8"}),B.jsx("h2",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",margin:0},children:"Temporal Horizon"})]}),B.jsx("span",{className:"mono",style:{fontSize:"10px",color:"#38bdf8",fontWeight:600},children:(h==null?void 0:h.label)||"STATIC"})]}),B.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"8px"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[B.jsx("button",{onClick:m,title:"Previous Timestep","aria-label":"Previous Timestep",style:{padding:"6px",borderRadius:"4px",border:"1px solid var(--border-subtle)",background:"rgba(255,255,255,0.04)",color:"var(--text-main)",cursor:"pointer"},children:B.jsx(eM,{size:13})}),B.jsxs("button",{onClick:c,title:i?"Pause Animation":"Play Time Animation","aria-label":i?"Pause Time Animation":"Play Time Animation",style:{padding:"6px 12px",borderRadius:"4px",border:i?"1px solid #f59e0b":"1px solid #0284c7",background:i?"rgba(245, 158, 11, 0.2)":"rgba(2, 132, 199, 0.25)",color:"#ffffff",cursor:"pointer",display:"flex",alignItems:"center",gap:"6px",fontSize:"11px",fontWeight:600},children:[i?B.jsx(kS,{size:13,color:"#fbbf24"}):B.jsx(WS,{size:13,color:"#38bdf8"}),B.jsx("span",{children:i?"PAUSE":"PLAY"})]}),B.jsx("button",{onClick:p,title:"Next Timestep","aria-label":"Next Timestep",style:{padding:"6px",borderRadius:"4px",border:"1px solid var(--border-subtle)",background:"rgba(255,255,255,0.04)",color:"var(--text-main)",cursor:"pointer"},children:B.jsx(iM,{size:13})})]}),B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"4px",fontSize:"10px"},children:[B.jsx("span",{style:{color:"var(--text-dim)"},children:"SPEED:"}),[.5,1,2].map(g=>B.jsxs("button",{onClick:()=>d(g),style:{padding:"2px 5px",borderRadius:"3px",border:s===g?"1px solid #06b6d4":"1px solid var(--border-subtle)",background:s===g?"rgba(6, 182, 212, 0.2)":"transparent",color:s===g?"#38bdf8":"var(--text-muted)",cursor:"pointer",fontSize:"10px",fontWeight:600},children:[g,"x"]},g))]})]}),B.jsx("input",{type:"range",min:0,max:Math.max(0,o.length-1),step:1,value:t,onChange:g=>l(Number(g.target.value)),"aria-label":"Time horizon timeline slider",style:{width:"100%",accentColor:"var(--color-primary)",cursor:"pointer"}})]})},gM=({layers:o,onToggleLayer:t,onChangeOpacity:i})=>B.jsxs("section",{"aria-label":"Visual Layer Manager",style:{display:"flex",flexDirection:"column",gap:"8px"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"6px"},children:[B.jsx(PS,{size:14,color:"#38bdf8"}),B.jsx("h2",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",margin:0},children:"Visual Layers"})]}),B.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"6px"},children:Object.values(o).map(s=>B.jsxs("div",{style:{padding:"6px 10px",borderRadius:"6px",background:"rgba(255, 255, 255, 0.02)",border:"1px solid var(--border-subtle)",display:"flex",flexDirection:"column",gap:"6px"},children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[B.jsx("span",{style:{fontSize:"11px",fontWeight:600,color:s.visible?"var(--text-main)":"var(--text-dim)"},children:s.label}),B.jsx("button",{onClick:()=>t(s.id),title:s.visible?`Hide ${s.label}`:`Show ${s.label}`,"aria-label":`Toggle visibility for ${s.label}`,style:{background:"transparent",border:"none",color:s.visible?"#38bdf8":"var(--text-dim)",cursor:"pointer",padding:"2px",display:"flex",alignItems:"center"},children:s.visible?B.jsx(LS,{size:14}):B.jsx(DS,{size:14})})]}),s.visible&&B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[B.jsx("span",{style:{fontSize:"9px",color:"var(--text-dim)"},children:"OPACITY"}),B.jsx("input",{type:"range",min:.1,max:1,step:.05,value:s.opacity,onChange:l=>i(s.id,Number(l.target.value)),"aria-label":`${s.label} opacity`,style:{flex:1,accentColor:"#38bdf8",cursor:"pointer"}}),B.jsxs("span",{className:"mono",style:{fontSize:"9px",color:"var(--text-muted)"},children:[Math.round(s.opacity*100),"%"]})]})]},s.id))})]}),_M=({selectedLocation:o,datasetId:t,datasetName:i,observations:s,selectedFloatId:l,activeProfile:c,onSelectFloat:d,onProbeCoordinate:h})=>{const m=o?Or[o.variable]:null;return B.jsxs("aside",{"aria-label":"Scientific Telemetry & Point Inspector",className:"glass-panel",style:{padding:"14px",display:"flex",flexDirection:"column",gap:"14px",overflowY:"auto",height:"100%"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"6px"},children:[B.jsx(TS,{size:14,color:"#38bdf8"}),B.jsx("h2",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",margin:0},children:"Telemetry & Point Inspector"})]}),o?B.jsxs("div",{style:{padding:"12px",background:"rgba(2, 132, 199, 0.1)",border:"1px solid rgba(56, 189, 248, 0.25)",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"8px"},children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[B.jsx(Zd,{size:13,color:"#06b6d4"}),B.jsx("span",{style:{fontSize:"11px",fontWeight:700},children:"COORDINATE PROBE"})]}),B.jsx("span",{className:"badge-demo",style:{fontSize:"9px",padding:"1px 5px"},children:"SIMULATED"})]}),B.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6px",fontSize:"11px"},children:[B.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:"6px",borderRadius:"4px"},children:[B.jsx("div",{style:{color:"var(--text-dim)",fontSize:"9px"},children:"LATITUDE"}),B.jsx("div",{className:"mono",style:{fontWeight:700,color:"#38bdf8"},children:o.lat>=0?`${o.lat.toFixed(2)}° N`:`${Math.abs(o.lat).toFixed(2)}° S`})]}),B.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:"6px",borderRadius:"4px"},children:[B.jsx("div",{style:{color:"var(--text-dim)",fontSize:"9px"},children:"LONGITUDE"}),B.jsx("div",{className:"mono",style:{fontWeight:700,color:"#38bdf8"},children:`${o.lon.toFixed(2)}° E`})]}),B.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:"6px",borderRadius:"4px"},children:[B.jsx("div",{style:{color:"var(--text-dim)",fontSize:"9px"},children:"DEPTH STRATUM"}),B.jsxs("div",{className:"mono",style:{fontWeight:700},children:[o.depthMeters," m"]})]}),B.jsxs("div",{style:{background:"rgba(0,0,0,0.2)",padding:"6px",borderRadius:"4px"},children:[B.jsx("div",{style:{color:"var(--text-dim)",fontSize:"9px"},children:"QUALITY FLAG"}),B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"4px"},children:[o.quality==="GOOD"?B.jsx(SS,{size:11,color:"#10b981"}):B.jsx(oM,{size:11,color:"#f59e0b"}),B.jsx("span",{className:"mono",style:{fontWeight:700,color:o.quality==="GOOD"?"#34d399":"#fbbf24"},children:o.quality})]})]})]}),B.jsxs("div",{style:{marginTop:"4px",padding:"8px 10px",background:"rgba(0,0,0,0.3)",borderRadius:"6px",border:"1px solid rgba(255,255,255,0.05)",display:"flex",justifyContent:"space-between",alignItems:"baseline"},children:[B.jsxs("div",{children:[B.jsx("div",{style:{fontSize:"10px",color:"var(--text-muted)"},children:(m==null?void 0:m.name)||o.variable}),B.jsx("div",{style:{fontSize:"9px",color:"var(--text-dim)"},children:o.timestamp})]}),B.jsx("div",{style:{textAlign:"right"},children:o.value!==null?B.jsxs("span",{className:"mono",style:{fontSize:"18px",fontWeight:700,color:"#38bdf8"},children:[o.value," ",B.jsx("span",{style:{fontSize:"12px",color:"var(--text-dim)"},children:o.units})]}):B.jsx("span",{className:"mono",style:{fontSize:"13px",color:"#f43f5e",fontWeight:600},children:"LAND / MASKED"})})]})]}):B.jsxs("div",{style:{padding:"16px",textAlign:"center",borderRadius:"8px",background:"rgba(255,255,255,0.02)",border:"1px dashed var(--border-subtle)",color:"var(--text-muted)",fontSize:"11px"},children:[B.jsx(Zd,{size:20,color:"var(--text-dim)",style:{margin:"0 auto 6px auto",display:"block"}}),"Click anywhere in the ocean viewport to inspect localized physical coordinates and values."]}),B.jsxs("div",{style:{padding:"10px 12px",borderRadius:"6px",background:"rgba(255, 255, 255, 0.02)",border:"1px solid var(--border-subtle)",display:"flex",flexDirection:"column",gap:"6px",fontSize:"11px"},children:[B.jsx("div",{style:{color:"var(--text-dim)",fontSize:"9px",textTransform:"uppercase",letterSpacing:"0.05em"},children:"DATASET PROVENANCE"}),B.jsx("div",{style:{fontWeight:600,color:"var(--text-main)"},children:i}),B.jsxs("div",{className:"mono",style:{fontSize:"10px",color:"var(--text-dim)"},children:["ID: ",t]}),B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginTop:"2px",borderTop:"1px solid var(--border-subtle)",paddingTop:"4px"},children:[B.jsx("span",{style:{color:"var(--text-dim)",fontSize:"10px"},children:"GRID RESOLUTION:"}),B.jsx("span",{className:"mono",style:{fontSize:"10px"},children:"1.0° × 1.0° (Geographic)"})]}),B.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[B.jsx("span",{style:{color:"var(--text-dim)",fontSize:"10px"},children:"SPATIAL DOMAIN:"}),B.jsx("span",{className:"mono",style:{fontSize:"10px"},children:"15°S-25°N, 45°E-100°E"})]})]}),B.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"6px"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"4px"},children:[B.jsx(qS,{size:13,color:"#06b6d4"}),B.jsx("h3",{style:{fontSize:"11px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"In-Situ Argo Floats & Buoys"})]}),B.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"4px",maxHeight:"180px",overflowY:"auto"},children:s.map(p=>{const g=l===p.id;return B.jsxs("button",{onClick:()=>{d(p.id),h(p.lat,p.lon)},style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 8px",borderRadius:"4px",border:g?"1px solid #06b6d4":"1px solid var(--border-subtle)",background:g?"rgba(6, 182, 212, 0.18)":"rgba(255,255,255,0.02)",color:"var(--text-main)",cursor:"pointer",fontSize:"11px",textAlign:"left"},children:[B.jsxs("div",{children:[B.jsx("div",{style:{fontWeight:600,fontSize:"11px"},children:p.id}),B.jsxs("div",{className:"mono",style:{fontSize:"9px",color:"var(--text-dim)"},children:[p.lat,"°N, ",p.lon,"°E | ",p.platform]})]}),B.jsx("div",{className:"mono",style:{fontSize:"11px",fontWeight:700,color:"#38bdf8"},children:p.measurements.temperature?`${p.measurements.temperature}°C`:""})]},p.id)})})]}),c&&B.jsxs("div",{style:{padding:"8px 10px",background:"rgba(0,0,0,0.25)",borderRadius:"6px",border:"1px solid var(--border-subtle)",fontSize:"10px"},children:[B.jsxs("div",{style:{fontWeight:700,color:"#38bdf8",marginBottom:"4px"},children:["PROFILE STRATIFICATION: ",c.platformId]}),B.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"4px",color:"var(--text-dim)",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"2px"},children:[B.jsx("span",{children:"DEPTH"}),B.jsx("span",{children:"TEMP"}),B.jsx("span",{children:"SALINITY"})]}),B.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"2px",maxHeight:"110px",overflowY:"auto",marginTop:"4px"},children:c.levels.slice(0,6).map(p=>B.jsxs("div",{className:"mono",style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"4px"},children:[B.jsxs("span",{children:[p.depthMeters,"m"]}),B.jsxs("span",{style:{color:"#f97316"},children:[p.temperature,"°C"]}),B.jsx("span",{style:{color:"#06b6d4"},children:p.salinity})]},p.depthMeters))})]})]})},vM=({variable:o,minObserved:t,maxObserved:i,probedValue:s})=>{const l=Or[o];if(!l)return null;const c=t!==void 0?t:l.minVal,d=i!==void 0?i:l.maxVal,h=p=>{switch(p){case"thermal":return"linear-gradient(to right, #1e3a8a, #0284c7, #10b981, #facc15, #f97316, #dc2626)";case"haline":return"linear-gradient(to right, #06b6d4, #3b82f6, #6366f1, #a855f7, #ec4899)";case"diverging_velocity":return"linear-gradient(to right, #2563eb, #93c5fd, #f8fafc, #fed7aa, #ea580c)";case"algae_chlorophyll":return"linear-gradient(to right, #022c22, #047857, #34d399, #a7f3d0)";case"oxygen_gradient":return"linear-gradient(to right, #7f1d1d, #b45309, #059669, #0284c7)";default:return"linear-gradient(to right, #0284c7, #38bdf8)"}};let m=null;return s!=null&&d>c&&(m=Math.min(100,Math.max(0,(s-c)/(d-c)*100))),B.jsxs("div",{"aria-label":"Scientific colormap legend",className:"glass-panel",style:{padding:"8px 14px",display:"flex",flexDirection:"column",gap:"4px",minWidth:"280px",maxWidth:"380px"},children:[B.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"10px"},children:[B.jsx("span",{style:{fontWeight:700,color:"var(--text-main)"},children:l.name}),B.jsx("span",{className:"mono",style:{color:"#38bdf8",fontWeight:600},children:l.units})]}),B.jsxs("div",{style:{position:"relative",width:"100%",height:"12px",borderRadius:"3px",overflow:"hidden"},children:[B.jsx("div",{style:{width:"100%",height:"100%",background:h(l.colorPalette)}}),m!==null&&B.jsx("div",{style:{position:"absolute",top:0,bottom:0,left:`${m}%`,width:"2px",background:"#ffffff",boxShadow:"0 0 4px #000000",zIndex:2}})]}),B.jsxs("div",{className:"mono",style:{display:"flex",justifyContent:"space-between",fontSize:"9px",color:"var(--text-dim)"},children:[B.jsx("span",{children:c.toFixed(1)}),B.jsx("span",{children:((c+d)/2).toFixed(1)}),B.jsxs("span",{children:[d.toFixed(1)," ",l.units]})]})]})},xM=({times:o,selectedIndex:t,onSelectIndex:i})=>B.jsxs("div",{"aria-label":"Simulation Time Horizon Overlay",className:"glass-panel",style:{padding:"6px 14px",display:"flex",alignItems:"center",gap:"12px"},children:[B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px",fontSize:"11px",color:"var(--text-muted)"},children:[B.jsx(mS,{size:13,color:"#38bdf8"}),B.jsx("span",{style:{fontWeight:600},children:"TIME STEPS:"})]}),B.jsx("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:o.map((s,l)=>{const c=t===l,d=s.label.split(" ")[0].slice(5);return B.jsx("button",{onClick:()=>i(l),style:{padding:"4px 8px",borderRadius:"4px",border:c?"1px solid #0284c7":"1px solid var(--border-subtle)",background:c?"rgba(2, 132, 199, 0.3)":"rgba(255,255,255,0.02)",color:c?"#38bdf8":"var(--text-dim)",cursor:"pointer",fontSize:"10px",fontWeight:c?700:500},children:d},s.isoString)})})]});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gh="174",yM=0,Q0=1,SM=2,av=1,MM=2,ca=3,qa=0,qn=1,Ii=2,Xa=0,Ur=1,J0=2,$0=3,t_=4,EM=5,As=100,bM=101,TM=102,AM=103,RM=104,CM=200,wM=201,DM=202,UM=203,Kd=204,Qd=205,LM=206,NM=207,OM=208,zM=209,PM=210,IM=211,BM=212,FM=213,HM=214,Jd=0,$d=1,th=2,zr=3,eh=4,nh=5,ih=6,ah=7,Vh=0,GM=1,VM=2,Wa=0,kM=1,XM=2,WM=3,sv=4,jM=5,qM=6,YM=7,rv=300,Pr=301,Ir=302,sh=303,rh=304,Jc=306,oh=1e3,Cs=1001,lh=1002,Ci=1003,ZM=1004,fc=1005,Ai=1006,pd=1007,ws=1008,ha=1009,ov=1010,lv=1011,Yo=1012,kh=1013,Ds=1014,ua=1015,Zo=1016,Xh=1017,Wh=1018,Br=1020,cv=35902,uv=1021,fv=1022,Ri=1023,dv=1024,hv=1025,Lr=1026,Fr=1027,pv=1028,jh=1029,mv=1030,qh=1031,Yh=1033,Fc=33776,Hc=33777,Gc=33778,Vc=33779,ch=35840,uh=35841,fh=35842,dh=35843,hh=36196,ph=37492,mh=37496,gh=37808,_h=37809,vh=37810,xh=37811,yh=37812,Sh=37813,Mh=37814,Eh=37815,bh=37816,Th=37817,Ah=37818,Rh=37819,Ch=37820,wh=37821,kc=36492,Dh=36494,Uh=36495,gv=36283,Lh=36284,Nh=36285,Oh=36286,KM=3200,QM=3201,_v=0,JM=1,ka="",hi="srgb",Hr="srgb-linear",jc="linear",He="srgb",fr=7680,e_=519,$M=512,t1=513,e1=514,vv=515,n1=516,i1=517,a1=518,s1=519,zh=35044,n_="300 es",fa=2e3,qc=2001;class Vr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,t);t.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],md=Math.PI/180,Ph=180/Math.PI;function ja(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Dn[o&255]+Dn[o>>8&255]+Dn[o>>16&255]+Dn[o>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[i&63|128]+Dn[i>>8&255]+"-"+Dn[i>>16&255]+Dn[i>>24&255]+Dn[s&255]+Dn[s>>8&255]+Dn[s>>16&255]+Dn[s>>24&255]).toLowerCase()}function Me(o,t,i){return Math.max(t,Math.min(i,o))}function r1(o,t){return(o%t+t)%t}function gd(o,t,i){return(1-i)*o+i*t}function Bi(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ge(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class fe{constructor(t=0,i=0){fe.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Me(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,d=this.y-t.y;return this.x=c*s-d*l+t.x,this.y=c*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(t,i,s,l,c,d,h,m,p){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,d,h,m,p)}set(t,i,s,l,c,d,h,m,p){const g=this.elements;return g[0]=t,g[1]=l,g[2]=h,g[3]=i,g[4]=c,g[5]=m,g[6]=s,g[7]=d,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,d=s[0],h=s[3],m=s[6],p=s[1],g=s[4],x=s[7],y=s[2],M=s[5],T=s[8],R=l[0],S=l[3],v=l[6],I=l[1],O=l[4],w=l[7],Q=l[2],H=l[5],z=l[8];return c[0]=d*R+h*I+m*Q,c[3]=d*S+h*O+m*H,c[6]=d*v+h*w+m*z,c[1]=p*R+g*I+x*Q,c[4]=p*S+g*O+x*H,c[7]=p*v+g*w+x*z,c[2]=y*R+M*I+T*Q,c[5]=y*S+M*O+T*H,c[8]=y*v+M*w+T*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],m=t[6],p=t[7],g=t[8];return i*d*g-i*h*p-s*c*g+s*h*m+l*c*p-l*d*m}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],m=t[6],p=t[7],g=t[8],x=g*d-h*p,y=h*m-g*c,M=p*c-d*m,T=i*x+s*y+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=x*R,t[1]=(l*p-g*s)*R,t[2]=(h*s-l*d)*R,t[3]=y*R,t[4]=(g*i-l*m)*R,t[5]=(l*c-h*i)*R,t[6]=M*R,t[7]=(s*m-p*i)*R,t[8]=(d*i-s*c)*R,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,d,h){const m=Math.cos(c),p=Math.sin(c);return this.set(s*m,s*p,-s*(m*d+p*h)+d+t,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(t,i){return this.premultiply(_d.makeScale(t,i)),this}rotate(t){return this.premultiply(_d.makeRotation(-t)),this}translate(t,i){return this.premultiply(_d.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _d=new oe;function xv(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Yc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function o1(){const o=Yc("canvas");return o.style.display="block",o}const i_={};function Es(o){o in i_||(i_[o]=!0,console.warn(o))}function l1(o,t,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function c1(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function u1(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const a_=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),s_=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f1(){const o={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===He&&(l.r=da(l.r),l.g=da(l.g),l.b=da(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===He&&(l.r=Nr(l.r),l.g=Nr(l.g),l.b=Nr(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ka?jc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Hr]:{primaries:t,whitePoint:s,transfer:jc,toXYZ:a_,fromXYZ:s_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:s,transfer:He,toXYZ:a_,fromXYZ:s_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),o}const we=f1();function da(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Nr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let dr;class d1{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{dr===void 0&&(dr=Yc("canvas")),dr.width=t.width,dr.height=t.height;const s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=dr}return i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Yc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=da(c[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(da(i[s]/255)*255):i[s]=da(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let h1=0;class Zh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=ja(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(vd(l[d].image)):c.push(vd(l[d]))}else c=vd(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function vd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?d1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let p1=0;class Bn extends Vr{constructor(t=Bn.DEFAULT_IMAGE,i=Bn.DEFAULT_MAPPING,s=Cs,l=Cs,c=Ai,d=ws,h=Ri,m=ha,p=Bn.DEFAULT_ANISOTROPY,g=ka){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=ja(),this.name="",this.source=new Zh(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oh:t.x=t.x-Math.floor(t.x);break;case Cs:t.x=t.x<0?0:1;break;case lh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oh:t.y=t.y-Math.floor(t.y);break;case Cs:t.y=t.y<0?0:1;break;case lh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=rv;Bn.DEFAULT_ANISOTROPY=1;class nn{constructor(t=0,i=0,s=0,l=1){nn.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const m=t.elements,p=m[0],g=m[4],x=m[8],y=m[1],M=m[5],T=m[9],R=m[2],S=m[6],v=m[10];if(Math.abs(g-y)<.01&&Math.abs(x-R)<.01&&Math.abs(T-S)<.01){if(Math.abs(g+y)<.1&&Math.abs(x+R)<.1&&Math.abs(T+S)<.1&&Math.abs(p+M+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(p+1)/2,w=(M+1)/2,Q=(v+1)/2,H=(g+y)/4,z=(x+R)/4,K=(T+S)/4;return O>w&&O>Q?O<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(O),l=H/s,c=z/s):w>Q?w<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),s=H/l,c=K/l):Q<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(Q),s=z/c,l=K/c),this.set(s,l,c,i),this}let I=Math.sqrt((S-T)*(S-T)+(x-R)*(x-R)+(y-g)*(y-g));return Math.abs(I)<.001&&(I=1),this.x=(S-T)/I,this.y=(x-R)/I,this.z=(y-g)/I,this.w=Math.acos((p+M+v-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this.z=Me(this.z,t.z,i.z),this.w=Me(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this.z=Me(this.z,t,i),this.w=Me(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class m1 extends Vr{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new nn(0,0,t,i),this.scissorTest=!1,this.viewport=new nn(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Bn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Zh(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends m1{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class yv extends Bn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class g1 extends Bn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ko{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,d,h){let m=s[l+0],p=s[l+1],g=s[l+2],x=s[l+3];const y=c[d+0],M=c[d+1],T=c[d+2],R=c[d+3];if(h===0){t[i+0]=m,t[i+1]=p,t[i+2]=g,t[i+3]=x;return}if(h===1){t[i+0]=y,t[i+1]=M,t[i+2]=T,t[i+3]=R;return}if(x!==R||m!==y||p!==M||g!==T){let S=1-h;const v=m*y+p*M+g*T+x*R,I=v>=0?1:-1,O=1-v*v;if(O>Number.EPSILON){const Q=Math.sqrt(O),H=Math.atan2(Q,v*I);S=Math.sin(S*H)/Q,h=Math.sin(h*H)/Q}const w=h*I;if(m=m*S+y*w,p=p*S+M*w,g=g*S+T*w,x=x*S+R*w,S===1-h){const Q=1/Math.sqrt(m*m+p*p+g*g+x*x);m*=Q,p*=Q,g*=Q,x*=Q}}t[i]=m,t[i+1]=p,t[i+2]=g,t[i+3]=x}static multiplyQuaternionsFlat(t,i,s,l,c,d){const h=s[l],m=s[l+1],p=s[l+2],g=s[l+3],x=c[d],y=c[d+1],M=c[d+2],T=c[d+3];return t[i]=h*T+g*x+m*M-p*y,t[i+1]=m*T+g*y+p*x-h*M,t[i+2]=p*T+g*M+h*y-m*x,t[i+3]=g*T-h*x-m*y-p*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,d=t._order,h=Math.cos,m=Math.sin,p=h(s/2),g=h(l/2),x=h(c/2),y=m(s/2),M=m(l/2),T=m(c/2);switch(d){case"XYZ":this._x=y*g*x+p*M*T,this._y=p*M*x-y*g*T,this._z=p*g*T+y*M*x,this._w=p*g*x-y*M*T;break;case"YXZ":this._x=y*g*x+p*M*T,this._y=p*M*x-y*g*T,this._z=p*g*T-y*M*x,this._w=p*g*x+y*M*T;break;case"ZXY":this._x=y*g*x-p*M*T,this._y=p*M*x+y*g*T,this._z=p*g*T+y*M*x,this._w=p*g*x-y*M*T;break;case"ZYX":this._x=y*g*x-p*M*T,this._y=p*M*x+y*g*T,this._z=p*g*T-y*M*x,this._w=p*g*x+y*M*T;break;case"YZX":this._x=y*g*x+p*M*T,this._y=p*M*x+y*g*T,this._z=p*g*T-y*M*x,this._w=p*g*x-y*M*T;break;case"XZY":this._x=y*g*x-p*M*T,this._y=p*M*x-y*g*T,this._z=p*g*T+y*M*x,this._w=p*g*x+y*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],d=i[1],h=i[5],m=i[9],p=i[2],g=i[6],x=i[10],y=s+h+x;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(g-m)*M,this._y=(c-p)*M,this._z=(d-l)*M}else if(s>h&&s>x){const M=2*Math.sqrt(1+s-h-x);this._w=(g-m)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(c+p)/M}else if(h>x){const M=2*Math.sqrt(1+h-s-x);this._w=(c-p)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(m+g)/M}else{const M=2*Math.sqrt(1+x-s-h);this._w=(d-l)/M,this._x=(c+p)/M,this._y=(m+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,d=t._w,h=i._x,m=i._y,p=i._z,g=i._w;return this._x=s*g+d*h+l*p-c*m,this._y=l*g+d*m+c*h-s*p,this._z=c*g+d*p+s*m-l*h,this._w=d*g-s*h-l*m-c*p,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,d=this._w;let h=d*t._w+s*t._x+l*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=d,this._x=s,this._y=l,this._z=c,this;const m=1-h*h;if(m<=Number.EPSILON){const M=1-i;return this._w=M*d+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),g=Math.atan2(p,h),x=Math.sin((1-i)*g)/p,y=Math.sin(i*g)/p;return this._w=d*x+this._w*y,this._x=s*x+this._x*y,this._y=l*x+this._y*y,this._z=c*x+this._z*y,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(t=0,i=0,s=0){J.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(r_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(r_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,d=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,d=t.y,h=t.z,m=t.w,p=2*(d*l-h*s),g=2*(h*i-c*l),x=2*(c*s-d*i);return this.x=i+m*p+d*x-h*g,this.y=s+m*g+h*p-c*x,this.z=l+m*x+c*g-d*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this.z=Me(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this.z=Me(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-c*h,this.y=c*d-s*m,this.z=s*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return xd.copy(this).projectOnVector(t),this.sub(xd)}reflect(t){return this.sub(xd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Me(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xd=new J,r_=new Ko;class Qo{constructor(t=new J(1/0,1/0,1/0),i=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Ei.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Ei.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Ei.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,Ei):Ei.fromBufferAttribute(c,d),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),dc.copy(s.boundingBox)),dc.applyMatrix4(t.matrixWorld),this.union(dc)}const l=t.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fo),hc.subVectors(this.max,Fo),hr.subVectors(t.a,Fo),pr.subVectors(t.b,Fo),mr.subVectors(t.c,Fo),Ia.subVectors(pr,hr),Ba.subVectors(mr,pr),gs.subVectors(hr,mr);let i=[0,-Ia.z,Ia.y,0,-Ba.z,Ba.y,0,-gs.z,gs.y,Ia.z,0,-Ia.x,Ba.z,0,-Ba.x,gs.z,0,-gs.x,-Ia.y,Ia.x,0,-Ba.y,Ba.x,0,-gs.y,gs.x,0];return!yd(i,hr,pr,mr,hc)||(i=[1,0,0,0,1,0,0,0,1],!yd(i,hr,pr,mr,hc))?!1:(pc.crossVectors(Ia,Ba),i=[pc.x,pc.y,pc.z],yd(i,hr,pr,mr,hc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(aa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const aa=[new J,new J,new J,new J,new J,new J,new J,new J],Ei=new J,dc=new Qo,hr=new J,pr=new J,mr=new J,Ia=new J,Ba=new J,gs=new J,Fo=new J,hc=new J,pc=new J,_s=new J;function yd(o,t,i,s,l){for(let c=0,d=o.length-3;c<=d;c+=3){_s.fromArray(o,c);const h=l.x*Math.abs(_s.x)+l.y*Math.abs(_s.y)+l.z*Math.abs(_s.z),m=t.dot(_s),p=i.dot(_s),g=s.dot(_s);if(Math.max(-Math.max(m,p,g),Math.min(m,p,g))>h)return!1}return!0}const _1=new Qo,Ho=new J,Sd=new J;class Jo{constructor(t=new J,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):_1.setFromPoints(t).getCenter(s);let l=0;for(let c=0,d=t.length;c<d;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ho.subVectors(t,this.center);const i=Ho.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ho,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ho.copy(t.center).add(Sd)),this.expandByPoint(Ho.copy(t.center).sub(Sd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const sa=new J,Md=new J,mc=new J,Fa=new J,Ed=new J,gc=new J,bd=new J;class Kh{constructor(t=new J,i=new J(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sa)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=sa.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(sa.copy(this.origin).addScaledVector(this.direction,i),sa.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Md.copy(t).add(i).multiplyScalar(.5),mc.copy(i).sub(t).normalize(),Fa.copy(this.origin).sub(Md);const c=t.distanceTo(i)*.5,d=-this.direction.dot(mc),h=Fa.dot(this.direction),m=-Fa.dot(mc),p=Fa.lengthSq(),g=Math.abs(1-d*d);let x,y,M,T;if(g>0)if(x=d*m-h,y=d*h-m,T=c*g,x>=0)if(y>=-T)if(y<=T){const R=1/g;x*=R,y*=R,M=x*(x+d*y+2*h)+y*(d*x+y+2*m)+p}else y=c,x=Math.max(0,-(d*y+h)),M=-x*x+y*(y+2*m)+p;else y=-c,x=Math.max(0,-(d*y+h)),M=-x*x+y*(y+2*m)+p;else y<=-T?(x=Math.max(0,-(-d*c+h)),y=x>0?-c:Math.min(Math.max(-c,-m),c),M=-x*x+y*(y+2*m)+p):y<=T?(x=0,y=Math.min(Math.max(-c,-m),c),M=y*(y+2*m)+p):(x=Math.max(0,-(d*c+h)),y=x>0?c:Math.min(Math.max(-c,-m),c),M=-x*x+y*(y+2*m)+p);else y=d>0?-c:c,x=Math.max(0,-(d*y+h)),M=-x*x+y*(y+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,x),l&&l.copy(Md).addScaledVector(mc,y),M}intersectSphere(t,i){sa.subVectors(t.center,this.origin);const s=sa.dot(this.direction),l=sa.dot(sa)-s*s,c=t.radius*t.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,d,h,m;const p=1/this.direction.x,g=1/this.direction.y,x=1/this.direction.z,y=this.origin;return p>=0?(s=(t.min.x-y.x)*p,l=(t.max.x-y.x)*p):(s=(t.max.x-y.x)*p,l=(t.min.x-y.x)*p),g>=0?(c=(t.min.y-y.y)*g,d=(t.max.y-y.y)*g):(c=(t.max.y-y.y)*g,d=(t.min.y-y.y)*g),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),x>=0?(h=(t.min.z-y.z)*x,m=(t.max.z-y.z)*x):(h=(t.max.z-y.z)*x,m=(t.min.z-y.z)*x),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,sa)!==null}intersectTriangle(t,i,s,l,c){Ed.subVectors(i,t),gc.subVectors(s,t),bd.crossVectors(Ed,gc);let d=this.direction.dot(bd),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Fa.subVectors(this.origin,t);const m=h*this.direction.dot(gc.crossVectors(Fa,gc));if(m<0)return null;const p=h*this.direction.dot(Ed.cross(Fa));if(p<0||m+p>d)return null;const g=-h*Fa.dot(bd);return g<0?null:this.at(g/d,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(t,i,s,l,c,d,h,m,p,g,x,y,M,T,R,S){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,d,h,m,p,g,x,y,M,T,R,S)}set(t,i,s,l,c,d,h,m,p,g,x,y,M,T,R,S){const v=this.elements;return v[0]=t,v[4]=i,v[8]=s,v[12]=l,v[1]=c,v[5]=d,v[9]=h,v[13]=m,v[2]=p,v[6]=g,v[10]=x,v[14]=y,v[3]=M,v[7]=T,v[11]=R,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/gr.setFromMatrixColumn(t,0).length(),c=1/gr.setFromMatrixColumn(t,1).length(),d=1/gr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),p=Math.sin(l),g=Math.cos(c),x=Math.sin(c);if(t.order==="XYZ"){const y=d*g,M=d*x,T=h*g,R=h*x;i[0]=m*g,i[4]=-m*x,i[8]=p,i[1]=M+T*p,i[5]=y-R*p,i[9]=-h*m,i[2]=R-y*p,i[6]=T+M*p,i[10]=d*m}else if(t.order==="YXZ"){const y=m*g,M=m*x,T=p*g,R=p*x;i[0]=y+R*h,i[4]=T*h-M,i[8]=d*p,i[1]=d*x,i[5]=d*g,i[9]=-h,i[2]=M*h-T,i[6]=R+y*h,i[10]=d*m}else if(t.order==="ZXY"){const y=m*g,M=m*x,T=p*g,R=p*x;i[0]=y-R*h,i[4]=-d*x,i[8]=T+M*h,i[1]=M+T*h,i[5]=d*g,i[9]=R-y*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(t.order==="ZYX"){const y=d*g,M=d*x,T=h*g,R=h*x;i[0]=m*g,i[4]=T*p-M,i[8]=y*p+R,i[1]=m*x,i[5]=R*p+y,i[9]=M*p-T,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(t.order==="YZX"){const y=d*m,M=d*p,T=h*m,R=h*p;i[0]=m*g,i[4]=R-y*x,i[8]=T*x+M,i[1]=x,i[5]=d*g,i[9]=-h*g,i[2]=-p*g,i[6]=M*x+T,i[10]=y-R*x}else if(t.order==="XZY"){const y=d*m,M=d*p,T=h*m,R=h*p;i[0]=m*g,i[4]=-x,i[8]=p*g,i[1]=y*x+R,i[5]=d*g,i[9]=M*x-T,i[2]=T*x-M,i[6]=h*g,i[10]=R*x+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v1,t,x1)}lookAt(t,i,s){const l=this.elements;return ei.subVectors(t,i),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ha.crossVectors(s,ei),Ha.lengthSq()===0&&(Math.abs(s.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ha.crossVectors(s,ei)),Ha.normalize(),_c.crossVectors(ei,Ha),l[0]=Ha.x,l[4]=_c.x,l[8]=ei.x,l[1]=Ha.y,l[5]=_c.y,l[9]=ei.y,l[2]=Ha.z,l[6]=_c.z,l[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,d=s[0],h=s[4],m=s[8],p=s[12],g=s[1],x=s[5],y=s[9],M=s[13],T=s[2],R=s[6],S=s[10],v=s[14],I=s[3],O=s[7],w=s[11],Q=s[15],H=l[0],z=l[4],K=l[8],D=l[12],C=l[1],V=l[5],ut=l[9],ot=l[13],_t=l[2],et=l[6],U=l[10],X=l[14],Y=l[3],yt=l[7],bt=l[11],N=l[15];return c[0]=d*H+h*C+m*_t+p*Y,c[4]=d*z+h*V+m*et+p*yt,c[8]=d*K+h*ut+m*U+p*bt,c[12]=d*D+h*ot+m*X+p*N,c[1]=g*H+x*C+y*_t+M*Y,c[5]=g*z+x*V+y*et+M*yt,c[9]=g*K+x*ut+y*U+M*bt,c[13]=g*D+x*ot+y*X+M*N,c[2]=T*H+R*C+S*_t+v*Y,c[6]=T*z+R*V+S*et+v*yt,c[10]=T*K+R*ut+S*U+v*bt,c[14]=T*D+R*ot+S*X+v*N,c[3]=I*H+O*C+w*_t+Q*Y,c[7]=I*z+O*V+w*et+Q*yt,c[11]=I*K+O*ut+w*U+Q*bt,c[15]=I*D+O*ot+w*X+Q*N,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],d=t[1],h=t[5],m=t[9],p=t[13],g=t[2],x=t[6],y=t[10],M=t[14],T=t[3],R=t[7],S=t[11],v=t[15];return T*(+c*m*x-l*p*x-c*h*y+s*p*y+l*h*M-s*m*M)+R*(+i*m*M-i*p*y+c*d*y-l*d*M+l*p*g-c*m*g)+S*(+i*p*x-i*h*M-c*d*x+s*d*M+c*h*g-s*p*g)+v*(-l*h*g-i*m*x+i*h*y+l*d*x-s*d*y+s*m*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],d=t[4],h=t[5],m=t[6],p=t[7],g=t[8],x=t[9],y=t[10],M=t[11],T=t[12],R=t[13],S=t[14],v=t[15],I=x*S*p-R*y*p+R*m*M-h*S*M-x*m*v+h*y*v,O=T*y*p-g*S*p-T*m*M+d*S*M+g*m*v-d*y*v,w=g*R*p-T*x*p+T*h*M-d*R*M-g*h*v+d*x*v,Q=T*x*m-g*R*m-T*h*y+d*R*y+g*h*S-d*x*S,H=i*I+s*O+l*w+c*Q;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/H;return t[0]=I*z,t[1]=(R*y*c-x*S*c-R*l*M+s*S*M+x*l*v-s*y*v)*z,t[2]=(h*S*c-R*m*c+R*l*p-s*S*p-h*l*v+s*m*v)*z,t[3]=(x*m*c-h*y*c-x*l*p+s*y*p+h*l*M-s*m*M)*z,t[4]=O*z,t[5]=(g*S*c-T*y*c+T*l*M-i*S*M-g*l*v+i*y*v)*z,t[6]=(T*m*c-d*S*c-T*l*p+i*S*p+d*l*v-i*m*v)*z,t[7]=(d*y*c-g*m*c+g*l*p-i*y*p-d*l*M+i*m*M)*z,t[8]=w*z,t[9]=(T*x*c-g*R*c-T*s*M+i*R*M+g*s*v-i*x*v)*z,t[10]=(d*R*c-T*h*c+T*s*p-i*R*p-d*s*v+i*h*v)*z,t[11]=(g*h*c-d*x*c-g*s*p+i*x*p+d*s*M-i*h*M)*z,t[12]=Q*z,t[13]=(g*R*l-T*x*l+T*s*y-i*R*y-g*s*S+i*x*S)*z,t[14]=(T*h*l-d*R*l-T*s*m+i*R*m+d*s*S-i*h*S)*z,t[15]=(d*x*l-g*h*l+g*s*m-i*x*m-d*s*y+i*h*y)*z,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,d=t.x,h=t.y,m=t.z,p=c*d,g=c*h;return this.set(p*d+s,p*h-l*m,p*m+l*h,0,p*h+l*m,g*h+s,g*m-l*d,0,p*m-l*h,g*m+l*d,c*m*m+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,d){return this.set(1,s,c,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,d=i._y,h=i._z,m=i._w,p=c+c,g=d+d,x=h+h,y=c*p,M=c*g,T=c*x,R=d*g,S=d*x,v=h*x,I=m*p,O=m*g,w=m*x,Q=s.x,H=s.y,z=s.z;return l[0]=(1-(R+v))*Q,l[1]=(M+w)*Q,l[2]=(T-O)*Q,l[3]=0,l[4]=(M-w)*H,l[5]=(1-(y+v))*H,l[6]=(S+I)*H,l[7]=0,l[8]=(T+O)*z,l[9]=(S-I)*z,l[10]=(1-(y+R))*z,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=gr.set(l[0],l[1],l[2]).length();const d=gr.set(l[4],l[5],l[6]).length(),h=gr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],bi.copy(this);const p=1/c,g=1/d,x=1/h;return bi.elements[0]*=p,bi.elements[1]*=p,bi.elements[2]*=p,bi.elements[4]*=g,bi.elements[5]*=g,bi.elements[6]*=g,bi.elements[8]*=x,bi.elements[9]*=x,bi.elements[10]*=x,i.setFromRotationMatrix(bi),s.x=c,s.y=d,s.z=h,this}makePerspective(t,i,s,l,c,d,h=fa){const m=this.elements,p=2*c/(i-t),g=2*c/(s-l),x=(i+t)/(i-t),y=(s+l)/(s-l);let M,T;if(h===fa)M=-(d+c)/(d-c),T=-2*d*c/(d-c);else if(h===qc)M=-d/(d-c),T=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=p,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=g,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=T,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,c,d,h=fa){const m=this.elements,p=1/(i-t),g=1/(s-l),x=1/(d-c),y=(i+t)*p,M=(s+l)*g;let T,R;if(h===fa)T=(d+c)*x,R=-2*x;else if(h===qc)T=c*x,R=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-y,m[1]=0,m[5]=2*g,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=R,m[14]=-T,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const gr=new J,bi=new Ye,v1=new J(0,0,0),x1=new J(1,1,1),Ha=new J,_c=new J,ei=new J,o_=new Ye,l_=new Ko;class Fi{constructor(t=0,i=0,s=0,l=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],d=l[4],h=l[8],m=l[1],p=l[5],g=l[9],x=l[2],y=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-x,c),this._z=0);break;case"ZXY":this._x=Math.asin(Me(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-x,M),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Me(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Me(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-x,c)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return o_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(o_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return l_.setFromEuler(this),this.setFromQuaternion(l_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class Sv{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let y1=0;const c_=new J,_r=new Ko,ra=new Ye,vc=new J,Go=new J,S1=new J,M1=new Ko,u_=new J(1,0,0),f_=new J(0,1,0),d_=new J(0,0,1),h_={type:"added"},E1={type:"removed"},vr={type:"childadded",child:null},Td={type:"childremoved",child:null};class fn extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const t=new J,i=new Fi,s=new Ko,l=new J(1,1,1);function c(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ye},normalMatrix:{value:new oe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return _r.setFromAxisAngle(t,i),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,i){return _r.setFromAxisAngle(t,i),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(u_,t)}rotateY(t){return this.rotateOnAxis(f_,t)}rotateZ(t){return this.rotateOnAxis(d_,t)}translateOnAxis(t,i){return c_.copy(t).applyQuaternion(this.quaternion),this.position.add(c_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(u_,t)}translateY(t){return this.translateOnAxis(f_,t)}translateZ(t){return this.translateOnAxis(d_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ra.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?vc.copy(t):vc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ra.lookAt(Go,vc,this.up):ra.lookAt(vc,Go,this.up),this.quaternion.setFromRotationMatrix(ra),l&&(ra.extractRotation(l.matrixWorld),_r.setFromRotationMatrix(ra),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(h_),vr.child=t,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(E1),Td.child=t,this.dispatchEvent(Td),Td.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ra.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ra.multiply(t.parent.matrixWorld)),t.applyMatrix4(ra),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(h_),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,t,S1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,M1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,g=m.length;p<g;p++){const x=m[p];c(t.shapes,x)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(t.materials,this.material[m]));l.material=h}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(c(t.animations,m))}}if(i){const h=d(t.geometries),m=d(t.materials),p=d(t.textures),g=d(t.images),x=d(t.shapes),y=d(t.skeletons),M=d(t.animations),T=d(t.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),g.length>0&&(s.images=g),x.length>0&&(s.shapes=x),y.length>0&&(s.skeletons=y),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=l,s;function d(h){const m=[];for(const p in h){const g=h[p];delete g.metadata,m.push(g)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}fn.DEFAULT_UP=new J(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ti=new J,oa=new J,Ad=new J,la=new J,xr=new J,yr=new J,p_=new J,Rd=new J,Cd=new J,wd=new J,Dd=new nn,Ud=new nn,Ld=new nn;class mi{constructor(t=new J,i=new J,s=new J){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Ti.subVectors(t,i),l.cross(Ti);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Ti.subVectors(l,i),oa.subVectors(s,i),Ad.subVectors(t,i);const d=Ti.dot(Ti),h=Ti.dot(oa),m=Ti.dot(Ad),p=oa.dot(oa),g=oa.dot(Ad),x=d*p-h*h;if(x===0)return c.set(0,0,0),null;const y=1/x,M=(p*m-h*g)*y,T=(d*g-h*m)*y;return c.set(1-M-T,T,M)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,la)===null?!1:la.x>=0&&la.y>=0&&la.x+la.y<=1}static getInterpolation(t,i,s,l,c,d,h,m){return this.getBarycoord(t,i,s,l,la)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,la.x),m.addScaledVector(d,la.y),m.addScaledVector(h,la.z),m)}static getInterpolatedAttribute(t,i,s,l,c,d){return Dd.setScalar(0),Ud.setScalar(0),Ld.setScalar(0),Dd.fromBufferAttribute(t,i),Ud.fromBufferAttribute(t,s),Ld.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(Dd,c.x),d.addScaledVector(Ud,c.y),d.addScaledVector(Ld,c.z),d}static isFrontFacing(t,i,s,l){return Ti.subVectors(s,i),oa.subVectors(t,i),Ti.cross(oa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),oa.subVectors(this.a,this.b),Ti.cross(oa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return mi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return mi.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let d,h;xr.subVectors(l,s),yr.subVectors(c,s),Rd.subVectors(t,s);const m=xr.dot(Rd),p=yr.dot(Rd);if(m<=0&&p<=0)return i.copy(s);Cd.subVectors(t,l);const g=xr.dot(Cd),x=yr.dot(Cd);if(g>=0&&x<=g)return i.copy(l);const y=m*x-g*p;if(y<=0&&m>=0&&g<=0)return d=m/(m-g),i.copy(s).addScaledVector(xr,d);wd.subVectors(t,c);const M=xr.dot(wd),T=yr.dot(wd);if(T>=0&&M<=T)return i.copy(c);const R=M*p-m*T;if(R<=0&&p>=0&&T<=0)return h=p/(p-T),i.copy(s).addScaledVector(yr,h);const S=g*T-M*x;if(S<=0&&x-g>=0&&M-T>=0)return p_.subVectors(c,l),h=(x-g)/(x-g+(M-T)),i.copy(l).addScaledVector(p_,h);const v=1/(S+R+y);return d=R*v,h=y*v,i.copy(s).addScaledVector(xr,d).addScaledVector(yr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Mv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ga={h:0,s:0,l:0},xc={h:0,s:0,l:0};function Nd(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class ue{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=we.workingColorSpace){return this.r=t,this.g=i,this.b=s,we.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=we.workingColorSpace){if(t=r1(t,1),i=Me(i,0,1),s=Me(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,d=2*s-c;this.r=Nd(d,c,t+1/3),this.g=Nd(d,c,t),this.b=Nd(d,c,t-1/3)}return we.toWorkingColorSpace(this,l),this}setStyle(t,i=hi){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=hi){const s=Mv[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=da(t.r),this.g=da(t.g),this.b=da(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return we.fromWorkingColorSpace(Un.copy(this),t),Math.round(Me(Un.r*255,0,255))*65536+Math.round(Me(Un.g*255,0,255))*256+Math.round(Me(Un.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=we.workingColorSpace){we.fromWorkingColorSpace(Un.copy(this),i);const s=Un.r,l=Un.g,c=Un.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let m,p;const g=(h+d)/2;if(h===d)m=0,p=0;else{const x=d-h;switch(p=g<=.5?x/(d+h):x/(2-d-h),d){case s:m=(l-c)/x+(l<c?6:0);break;case l:m=(c-s)/x+2;break;case c:m=(s-l)/x+4;break}m/=6}return t.h=m,t.s=p,t.l=g,t}getRGB(t,i=we.workingColorSpace){return we.fromWorkingColorSpace(Un.copy(this),i),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=hi){we.fromWorkingColorSpace(Un.copy(this),t);const i=Un.r,s=Un.g,l=Un.b;return t!==hi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Ga),this.setHSL(Ga.h+t,Ga.s+i,Ga.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Ga),t.getHSL(xc);const s=gd(Ga.h,xc.h,i),l=gd(Ga.s,xc.s,i),c=gd(Ga.l,xc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new ue;ue.NAMES=Mv;let b1=0;class Za extends Vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=ja(),this.name="",this.type="Material",this.blending=Ur,this.side=qa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kd,this.blendDst=Qd,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(s.blending=this.blending),this.side!==qa&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Kd&&(s.blendSrc=this.blendSrc),this.blendDst!==Qd&&(s.blendDst=this.blendDst),this.blendEquation!==As&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==e_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const m=c[h];delete m.metadata,d.push(m)}return d}if(i){const c=l(t.textures),d=l(t.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qh extends Za{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const un=new J,yc=new fe;let T1=0;class ii{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T1++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=zh,this.updateRanges=[],this.gpuType=ua,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)yc.fromBufferAttribute(this,i),yc.applyMatrix3(t),this.setXY(i,yc.x,yc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.applyMatrix3(t),this.setXYZ(i,un.x,un.y,un.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.applyMatrix4(t),this.setXYZ(i,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.applyNormalMatrix(t),this.setXYZ(i,un.x,un.y,un.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)un.fromBufferAttribute(this,i),un.transformDirection(t),this.setXYZ(i,un.x,un.y,un.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Bi(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Ge(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Bi(i,this.array)),i}setX(t,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Bi(i,this.array)),i}setY(t,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Bi(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Bi(i,this.array)),i}setW(t,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array),c=Ge(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zh&&(t.usage=this.usage),t}}class Ev extends ii{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class bv extends ii{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class wi extends ii{constructor(t,i,s){super(new Float32Array(t),i,s)}}let A1=0;const di=new Ye,Od=new fn,Sr=new J,ni=new Qo,Vo=new Qo,xn=new J;class In extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xv(t)?bv:Ev)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new oe().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,i,s){return di.makeTranslation(t,i,s),this.applyMatrix4(di),this}scale(t,i,s){return di.makeScale(t,i,s),this.applyMatrix4(di),this}lookAt(t){return Od.lookAt(t),Od.updateMatrix(),this.applyMatrix4(Od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new wi(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];ni.setFromBufferAttribute(c),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){const s=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),i)for(let c=0,d=i.length;c<d;c++){const h=i[c];Vo.setFromBufferAttribute(h),this.morphTargetsRelative?(xn.addVectors(ni.min,Vo.min),ni.expandByPoint(xn),xn.addVectors(ni.max,Vo.max),ni.expandByPoint(xn)):(ni.expandByPoint(Vo.min),ni.expandByPoint(Vo.max))}ni.getCenter(s);let l=0;for(let c=0,d=t.count;c<d;c++)xn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(xn));if(i)for(let c=0,d=i.length;c<d;c++){const h=i[c],m=this.morphTargetsRelative;for(let p=0,g=h.count;p<g;p++)xn.fromBufferAttribute(h,p),m&&(Sr.fromBufferAttribute(t,p),xn.add(Sr)),l=Math.max(l,s.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],m=[];for(let K=0;K<s.count;K++)h[K]=new J,m[K]=new J;const p=new J,g=new J,x=new J,y=new fe,M=new fe,T=new fe,R=new J,S=new J;function v(K,D,C){p.fromBufferAttribute(s,K),g.fromBufferAttribute(s,D),x.fromBufferAttribute(s,C),y.fromBufferAttribute(c,K),M.fromBufferAttribute(c,D),T.fromBufferAttribute(c,C),g.sub(p),x.sub(p),M.sub(y),T.sub(y);const V=1/(M.x*T.y-T.x*M.y);isFinite(V)&&(R.copy(g).multiplyScalar(T.y).addScaledVector(x,-M.y).multiplyScalar(V),S.copy(x).multiplyScalar(M.x).addScaledVector(g,-T.x).multiplyScalar(V),h[K].add(R),h[D].add(R),h[C].add(R),m[K].add(S),m[D].add(S),m[C].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let K=0,D=I.length;K<D;++K){const C=I[K],V=C.start,ut=C.count;for(let ot=V,_t=V+ut;ot<_t;ot+=3)v(t.getX(ot+0),t.getX(ot+1),t.getX(ot+2))}const O=new J,w=new J,Q=new J,H=new J;function z(K){Q.fromBufferAttribute(l,K),H.copy(Q);const D=h[K];O.copy(D),O.sub(Q.multiplyScalar(Q.dot(D))).normalize(),w.crossVectors(H,D);const V=w.dot(m[K])<0?-1:1;d.setXYZW(K,O.x,O.y,O.z,V)}for(let K=0,D=I.length;K<D;++K){const C=I[K],V=C.start,ut=C.count;for(let ot=V,_t=V+ut;ot<_t;ot+=3)z(t.getX(ot+0)),z(t.getX(ot+1)),z(t.getX(ot+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ii(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,M=s.count;y<M;y++)s.setXYZ(y,0,0,0);const l=new J,c=new J,d=new J,h=new J,m=new J,p=new J,g=new J,x=new J;if(t)for(let y=0,M=t.count;y<M;y+=3){const T=t.getX(y+0),R=t.getX(y+1),S=t.getX(y+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,R),d.fromBufferAttribute(i,S),g.subVectors(d,c),x.subVectors(l,c),g.cross(x),h.fromBufferAttribute(s,T),m.fromBufferAttribute(s,R),p.fromBufferAttribute(s,S),h.add(g),m.add(g),p.add(g),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(R,m.x,m.y,m.z),s.setXYZ(S,p.x,p.y,p.z)}else for(let y=0,M=i.count;y<M;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),g.subVectors(d,c),x.subVectors(l,c),g.cross(x),s.setXYZ(y+0,g.x,g.y,g.z),s.setXYZ(y+1,g.x,g.y,g.z),s.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)xn.fromBufferAttribute(t,i),xn.normalize(),t.setXYZ(i,xn.x,xn.y,xn.z)}toNonIndexed(){function t(h,m){const p=h.array,g=h.itemSize,x=h.normalized,y=new p.constructor(m.length*g);let M=0,T=0;for(let R=0,S=m.length;R<S;R++){h.isInterleavedBufferAttribute?M=m[R]*h.data.stride+h.offset:M=m[R]*g;for(let v=0;v<g;v++)y[T++]=p[M++]}return new ii(y,g,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new In,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=t(m,s);i.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let g=0,x=p.length;g<x;g++){const y=p[g],M=t(y,s);m.push(M)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],g=[];for(let x=0,y=p.length;x<y;x++){const M=p[x];g.push(M.toJSON(t.data))}g.length>0&&(l[m]=g,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const p in l){const g=l[p];this.setAttribute(p,g.clone(i))}const c=t.morphAttributes;for(const p in c){const g=[],x=c[p];for(let y=0,M=x.length;y<M;y++)g.push(x[y].clone(i));this.morphAttributes[p]=g}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let p=0,g=d.length;p<g;p++){const x=d[p];this.addGroup(x.start,x.count,x.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const m_=new Ye,vs=new Kh,Sc=new Jo,g_=new J,Mc=new J,Ec=new J,bc=new J,zd=new J,Tc=new J,__=new J,Ac=new J;class gi extends fn{constructor(t=new In,i=new Qh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(c&&h){Tc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const g=h[m],x=c[m];g!==0&&(zd.fromBufferAttribute(x,t),d?Tc.addScaledVector(zd,g):Tc.addScaledVector(zd.sub(i),g))}i.add(Tc)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Sc.copy(s.boundingSphere),Sc.applyMatrix4(c),vs.copy(t.ray).recast(t.near),!(Sc.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Sc,g_)===null||vs.origin.distanceToSquared(g_)>(t.far-t.near)**2))&&(m_.copy(c).invert(),vs.copy(t.ray).applyMatrix4(m_),!(s.boundingBox!==null&&vs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,vs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,d=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,g=c.attributes.uv1,x=c.attributes.normal,y=c.groups,M=c.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,R=y.length;T<R;T++){const S=y[T],v=d[S.materialIndex],I=Math.max(S.start,M.start),O=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let w=I,Q=O;w<Q;w+=3){const H=h.getX(w),z=h.getX(w+1),K=h.getX(w+2);l=Rc(this,v,t,s,p,g,x,H,z,K),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),R=Math.min(h.count,M.start+M.count);for(let S=T,v=R;S<v;S+=3){const I=h.getX(S),O=h.getX(S+1),w=h.getX(S+2);l=Rc(this,d,t,s,p,g,x,I,O,w),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let T=0,R=y.length;T<R;T++){const S=y[T],v=d[S.materialIndex],I=Math.max(S.start,M.start),O=Math.min(m.count,Math.min(S.start+S.count,M.start+M.count));for(let w=I,Q=O;w<Q;w+=3){const H=w,z=w+1,K=w+2;l=Rc(this,v,t,s,p,g,x,H,z,K),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),R=Math.min(m.count,M.start+M.count);for(let S=T,v=R;S<v;S+=3){const I=S,O=S+1,w=S+2;l=Rc(this,d,t,s,p,g,x,I,O,w),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function R1(o,t,i,s,l,c,d,h){let m;if(t.side===qn?m=s.intersectTriangle(d,c,l,!0,h):m=s.intersectTriangle(l,c,d,t.side===qa,h),m===null)return null;Ac.copy(h),Ac.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Ac);return p<i.near||p>i.far?null:{distance:p,point:Ac.clone(),object:o}}function Rc(o,t,i,s,l,c,d,h,m,p){o.getVertexPosition(h,Mc),o.getVertexPosition(m,Ec),o.getVertexPosition(p,bc);const g=R1(o,t,i,s,Mc,Ec,bc,__);if(g){const x=new J;mi.getBarycoord(__,Mc,Ec,bc,x),l&&(g.uv=mi.getInterpolatedAttribute(l,h,m,p,x,new fe)),c&&(g.uv1=mi.getInterpolatedAttribute(c,h,m,p,x,new fe)),d&&(g.normal=mi.getInterpolatedAttribute(d,h,m,p,x,new J),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const y={a:h,b:m,c:p,normal:new J,materialIndex:0};mi.getNormal(Mc,Ec,bc,y.normal),g.face=y,g.barycoord=x}return g}class $o extends In{constructor(t=1,i=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const m=[],p=[],g=[],x=[];let y=0,M=0;T("z","y","x",-1,-1,s,i,t,d,c,0),T("z","y","x",1,-1,s,i,-t,d,c,1),T("x","z","y",1,1,t,s,i,l,d,2),T("x","z","y",1,-1,t,s,-i,l,d,3),T("x","y","z",1,-1,t,i,s,l,c,4),T("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(m),this.setAttribute("position",new wi(p,3)),this.setAttribute("normal",new wi(g,3)),this.setAttribute("uv",new wi(x,2));function T(R,S,v,I,O,w,Q,H,z,K,D){const C=w/z,V=Q/K,ut=w/2,ot=Q/2,_t=H/2,et=z+1,U=K+1;let X=0,Y=0;const yt=new J;for(let bt=0;bt<U;bt++){const N=bt*V-ot;for(let nt=0;nt<et;nt++){const St=nt*C-ut;yt[R]=St*I,yt[S]=N*O,yt[v]=_t,p.push(yt.x,yt.y,yt.z),yt[R]=0,yt[S]=0,yt[v]=H>0?1:-1,g.push(yt.x,yt.y,yt.z),x.push(nt/z),x.push(1-bt/K),X+=1}}for(let bt=0;bt<K;bt++)for(let N=0;N<z;N++){const nt=y+N+et*bt,St=y+N+et*(bt+1),q=y+(N+1)+et*(bt+1),dt=y+(N+1)+et*bt;m.push(nt,St,dt),m.push(St,q,dt),Y+=6}h.addGroup(M,Y,D),M+=Y,y+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gr(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function Pn(o){const t={};for(let i=0;i<o.length;i++){const s=Gr(o[i]);for(const l in s)t[l]=s[l]}return t}function C1(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function Tv(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const w1={clone:Gr,merge:Pn};var D1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ya extends Za{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D1,this.fragmentShader=U1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=C1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Av extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=fa}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Va=new J,v_=new fe,x_=new fe;class pi extends Av{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Ph*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(md*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ph*2*Math.atan(Math.tan(md*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Va.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Va.x,Va.y).multiplyScalar(-t/Va.z),Va.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Va.x,Va.y).multiplyScalar(-t/Va.z)}getViewSize(t,i){return this.getViewBounds(t,v_,x_),i.subVectors(x_,v_)}setViewOffset(t,i,s,l,c,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(md*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;c+=d.offsetX*l/m,i-=d.offsetY*s/p,l*=d.width/m,s*=d.height/p}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Mr=-90,Er=1;class L1 extends fn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new pi(Mr,Er,t,i);l.layers=this.layers,this.add(l);const c=new pi(Mr,Er,t,i);c.layers=this.layers,this.add(c);const d=new pi(Mr,Er,t,i);d.layers=this.layers,this.add(d);const h=new pi(Mr,Er,t,i);h.layers=this.layers,this.add(h);const m=new pi(Mr,Er,t,i);m.layers=this.layers,this.add(m);const p=new pi(Mr,Er,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,d,h,m]=i;for(const p of i)this.remove(p);if(t===fa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===qc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,m,p,g]=this.children,x=t.getRenderTarget(),y=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,d),t.setRenderTarget(s,2,l),t.render(i,h),t.setRenderTarget(s,3,l),t.render(i,m),t.setRenderTarget(s,4,l),t.render(i,p),s.texture.generateMipmaps=R,t.setRenderTarget(s,5,l),t.render(i,g),t.setRenderTarget(x,y,M),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Rv extends Bn{constructor(t,i,s,l,c,d,h,m,p,g){t=t!==void 0?t:[],i=i!==void 0?i:Pr,super(t,i,s,l,c,d,h,m,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class N1 extends Us{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new Rv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ai}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new $o(5,5,5),c=new Ya({name:"CubemapFromEquirect",uniforms:Gr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:qn,blending:Xa});c.uniforms.tEquirect.value=i;const d=new gi(l,c),h=i.minFilter;return i.minFilter===ws&&(i.minFilter=Ai),new L1(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i,s,l){const c=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(c)}}class wr extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const O1={type:"move"};class Pd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){d=!0;for(const R of t.hand.values()){const S=i.getJointPose(R,s),v=this._getHandJoint(p,R);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}const g=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],y=g.position.distanceTo(x.position),M=.02,T=.005;p.inputState.pinching&&y>M+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&y<=M-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(O1)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new wr;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}class Jh{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(t),this.density=i}clone(){return new Jh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class z1 extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class P1{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=zh,this.updateRanges=[],this.version=0,this.uuid=ja()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[t+l]=i.array[s+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ja()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ja()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const zn=new J;class Zc{constructor(t,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)zn.fromBufferAttribute(this,i),zn.applyMatrix4(t),this.setXYZ(i,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)zn.fromBufferAttribute(this,i),zn.applyNormalMatrix(t),this.setXYZ(i,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)zn.fromBufferAttribute(this,i),zn.transformDirection(t),this.setXYZ(i,zn.x,zn.y,zn.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=Bi(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Ge(s,this.array)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Bi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Bi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Bi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Bi(i,this.array)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array),c=Ge(c,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this.data.array[t+3]=c,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new ii(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Zc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Cv extends Za{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let br;const ko=new J,Tr=new J,Ar=new J,Rr=new fe,Xo=new fe,wv=new Ye,Cc=new J,Wo=new J,wc=new J,y_=new fe,Id=new fe,S_=new fe;class M_ extends fn{constructor(t=new Cv){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new In;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new P1(i,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new Zc(s,3,0,!1)),br.setAttribute("uv",new Zc(s,2,3,!1))}this.geometry=br,this.material=t,this.center=new fe(.5,.5)}raycast(t,i){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),wv.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Ar.z);const s=this.material.rotation;let l,c;s!==0&&(c=Math.cos(s),l=Math.sin(s));const d=this.center;Dc(Cc.set(-.5,-.5,0),Ar,d,Tr,l,c),Dc(Wo.set(.5,-.5,0),Ar,d,Tr,l,c),Dc(wc.set(.5,.5,0),Ar,d,Tr,l,c),y_.set(0,0),Id.set(1,0),S_.set(1,1);let h=t.ray.intersectTriangle(Cc,Wo,wc,!1,ko);if(h===null&&(Dc(Wo.set(-.5,.5,0),Ar,d,Tr,l,c),Id.set(0,1),h=t.ray.intersectTriangle(Cc,wc,Wo,!1,ko),h===null))return;const m=t.ray.origin.distanceTo(ko);m<t.near||m>t.far||i.push({distance:m,point:ko.clone(),uv:mi.getInterpolation(ko,Cc,Wo,wc,y_,Id,S_,new fe),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Dc(o,t,i,s,l,c){Rr.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(Xo.x=c*Rr.x-l*Rr.y,Xo.y=l*Rr.x+c*Rr.y):Xo.copy(Rr),o.copy(t),o.x+=Xo.x,o.y+=Xo.y,o.applyMatrix4(wv)}const Bd=new J,I1=new J,B1=new oe;class bs{constructor(t=new J(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Bd.subVectors(s,i).cross(I1.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(Bd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||B1.getNormalMatrix(t),l=this.coplanarPoint(Bd).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xs=new Jo,Uc=new J;class $h{constructor(t=new bs,i=new bs,s=new bs,l=new bs,c=new bs,d=new bs){this.planes=[t,i,s,l,c,d]}set(t,i,s,l,c,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=fa){const s=this.planes,l=t.elements,c=l[0],d=l[1],h=l[2],m=l[3],p=l[4],g=l[5],x=l[6],y=l[7],M=l[8],T=l[9],R=l[10],S=l[11],v=l[12],I=l[13],O=l[14],w=l[15];if(s[0].setComponents(m-c,y-p,S-M,w-v).normalize(),s[1].setComponents(m+c,y+p,S+M,w+v).normalize(),s[2].setComponents(m+d,y+g,S+T,w+I).normalize(),s[3].setComponents(m-d,y-g,S-T,w-I).normalize(),s[4].setComponents(m-h,y-x,S-R,w-O).normalize(),i===fa)s[5].setComponents(m+h,y+x,S+R,w+O).normalize();else if(i===qc)s[5].setComponents(h,x,R,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),xs.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){return xs.center.set(0,0,0),xs.radius=.7071067811865476,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Uc.x=l.normal.x>0?t.max.x:t.min.x,Uc.y=l.normal.y>0?t.max.y:t.min.y,Uc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dv extends Za{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Kc=new J,Qc=new J,E_=new Ye,jo=new Kh,Lc=new Jo,Fd=new J,b_=new J;class Hd extends fn{constructor(t=new In,i=new Dv){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Kc.fromBufferAttribute(i,l-1),Qc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Kc.distanceTo(Qc);t.setAttribute("lineDistance",new wi(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Lc.copy(s.boundingSphere),Lc.applyMatrix4(l),Lc.radius+=c,t.ray.intersectsSphere(Lc)===!1)return;E_.copy(l).invert(),jo.copy(t.ray).applyMatrix4(E_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=this.isLineSegments?2:1,g=s.index,y=s.attributes.position;if(g!==null){const M=Math.max(0,d.start),T=Math.min(g.count,d.start+d.count);for(let R=M,S=T-1;R<S;R+=p){const v=g.getX(R),I=g.getX(R+1),O=Nc(this,t,jo,m,v,I,R);O&&i.push(O)}if(this.isLineLoop){const R=g.getX(T-1),S=g.getX(M),v=Nc(this,t,jo,m,R,S,T-1);v&&i.push(v)}}else{const M=Math.max(0,d.start),T=Math.min(y.count,d.start+d.count);for(let R=M,S=T-1;R<S;R+=p){const v=Nc(this,t,jo,m,R,R+1,R);v&&i.push(v)}if(this.isLineLoop){const R=Nc(this,t,jo,m,T-1,M,T-1);R&&i.push(R)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Nc(o,t,i,s,l,c,d){const h=o.geometry.attributes.position;if(Kc.fromBufferAttribute(h,l),Qc.fromBufferAttribute(h,c),i.distanceSqToSegment(Kc,Qc,Fd,b_)>s)return;Fd.applyMatrix4(o.matrixWorld);const p=t.ray.origin.distanceTo(Fd);if(!(p<t.near||p>t.far))return{distance:p,point:b_.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}class Ih extends Za{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const T_=new Ye,Bh=new Kh,Oc=new Jo,zc=new J;class Gd extends fn{constructor(t=new In,i=new Ih){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Oc.copy(s.boundingSphere),Oc.applyMatrix4(l),Oc.radius+=c,t.ray.intersectsSphere(Oc)===!1)return;T_.copy(l).invert(),Bh.copy(t.ray).applyMatrix4(T_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=s.index,x=s.attributes.position;if(p!==null){const y=Math.max(0,d.start),M=Math.min(p.count,d.start+d.count);for(let T=y,R=M;T<R;T++){const S=p.getX(T);zc.fromBufferAttribute(x,S),A_(zc,S,m,l,t,i,this)}}else{const y=Math.max(0,d.start),M=Math.min(x.count,d.start+d.count);for(let T=y,R=M;T<R;T++)zc.fromBufferAttribute(x,T),A_(zc,T,m,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function A_(o,t,i,s,l,c,d){const h=Bh.distanceSqToPoint(o);if(h<i){const m=new J;Bh.closestPointToPoint(o,m),m.applyMatrix4(s);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(h),point:m,index:t,face:null,faceIndex:null,barycoord:null,object:d})}}class F1 extends Bn{constructor(t,i,s,l,c,d,h,m,p){super(t,i,s,l,c,d,h,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Uv extends Bn{constructor(t,i,s,l,c,d,h,m,p,g=Lr){if(g!==Lr&&g!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===Lr&&(s=Ds),s===void 0&&g===Fr&&(s=Br),super(null,l,c,d,h,m,g,s,p),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=h!==void 0?h:Ci,this.minFilter=m!==void 0?m:Ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class tl extends In{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,d=i/2,h=Math.floor(s),m=Math.floor(l),p=h+1,g=m+1,x=t/h,y=i/m,M=[],T=[],R=[],S=[];for(let v=0;v<g;v++){const I=v*y-d;for(let O=0;O<p;O++){const w=O*x-c;T.push(w,-I,0),R.push(0,0,1),S.push(O/h),S.push(1-v/m)}}for(let v=0;v<m;v++)for(let I=0;I<h;I++){const O=I+p*v,w=I+p*(v+1),Q=I+1+p*(v+1),H=I+1+p*v;M.push(O,w,H),M.push(w,Q,H)}this.setIndex(M),this.setAttribute("position",new wi(T,3)),this.setAttribute("normal",new wi(R,3)),this.setAttribute("uv",new wi(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.width,t.height,t.widthSegments,t.heightSegments)}}class tp extends In{constructor(t=.5,i=1,s=32,l=1,c=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:d},s=Math.max(3,s),l=Math.max(1,l);const h=[],m=[],p=[],g=[];let x=t;const y=(i-t)/l,M=new J,T=new fe;for(let R=0;R<=l;R++){for(let S=0;S<=s;S++){const v=c+S/s*d;M.x=x*Math.cos(v),M.y=x*Math.sin(v),m.push(M.x,M.y,M.z),p.push(0,0,1),T.x=(M.x/i+1)/2,T.y=(M.y/i+1)/2,g.push(T.x,T.y)}x+=y}for(let R=0;R<l;R++){const S=R*(s+1);for(let v=0;v<s;v++){const I=v+S,O=I,w=I+s+1,Q=I+s+2,H=I+1;h.push(O,w,H),h.push(w,Q,H)}}this.setIndex(h),this.setAttribute("position",new wi(m,3)),this.setAttribute("normal",new wi(p,3)),this.setAttribute("uv",new wi(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tp(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class H1 extends Za{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ue(16777215),this.specular=new ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_v,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class G1 extends Za{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=KM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class V1 extends Za{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ep extends fn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class k1 extends ep{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}const Vd=new Ye,R_=new J,C_=new J;class X1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $h,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;R_.setFromMatrixPosition(t.matrixWorld),i.position.copy(R_),C_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(C_),i.updateMatrixWorld(),Vd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Vd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Lv extends Av{constructor(t=-1,i=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,d=s+t,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,d=c+p*this.view.width,h-=g*this.view.offsetY,m=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class W1 extends X1{constructor(){super(new Lv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class j1 extends ep{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new W1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class q1 extends ep{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class Y1 extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Z1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=w_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=w_();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function w_(){return performance.now()}function D_(o,t,i,s){const l=K1(s);switch(i){case uv:return o*t;case dv:return o*t;case hv:return o*t*2;case pv:return o*t/l.components*l.byteLength;case jh:return o*t/l.components*l.byteLength;case mv:return o*t*2/l.components*l.byteLength;case qh:return o*t*2/l.components*l.byteLength;case fv:return o*t*3/l.components*l.byteLength;case Ri:return o*t*4/l.components*l.byteLength;case Yh:return o*t*4/l.components*l.byteLength;case Fc:case Hc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Gc:case Vc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case uh:case dh:return Math.max(o,16)*Math.max(t,8)/4;case ch:case fh:return Math.max(o,8)*Math.max(t,8)/2;case hh:case ph:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case mh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case vh:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case xh:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case bh:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Th:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Rh:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case wh:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case kc:case Dh:case Uh:return Math.ceil(o/4)*Math.ceil(t/4)*16;case gv:case Lh:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Nh:case Oh:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function K1(o){switch(o){case ha:case ov:return{byteLength:1,components:1};case Yo:case lv:case Zo:return{byteLength:2,components:1};case Xh:case Wh:return{byteLength:2,components:4};case Ds:case kh:case ua:return{byteLength:4,components:1};case cv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nv(){let o=null,t=!1,i=null,s=null;function l(c,d){i(c,d),s=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function Q1(o){const t=new WeakMap;function i(h,m){const p=h.array,g=h.usage,x=p.byteLength,y=o.createBuffer();o.bindBuffer(m,y),o.bufferData(m,p,g),h.onUploadCallback();let M;if(p instanceof Float32Array)M=o.FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=o.SHORT;else if(p instanceof Uint32Array)M=o.UNSIGNED_INT;else if(p instanceof Int32Array)M=o.INT;else if(p instanceof Int8Array)M=o.BYTE;else if(p instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:x}}function s(h,m,p){const g=m.array,x=m.updateRanges;if(o.bindBuffer(p,h),x.length===0)o.bufferSubData(p,0,g);else{x.sort((M,T)=>M.start-T.start);let y=0;for(let M=1;M<x.length;M++){const T=x[y],R=x[M];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++y,x[y]=R)}x.length=y+1;for(let M=0,T=x.length;M<T;M++){const R=x[M];o.bufferSubData(p,R.start*g.BYTES_PER_ELEMENT,g,R.start,R.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(o.deleteBuffer(m.buffer),t.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=t.get(h);if(p===void 0)t.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,h,m),p.version=h.version}}return{get:l,remove:c,update:d}}var J1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$1=`#ifdef USE_ALPHAHASH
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
#endif`,tE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aE=`#ifdef USE_AOMAP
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
#endif`,sE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rE=`#ifdef USE_BATCHING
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
#endif`,oE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fE=`#ifdef USE_IRIDESCENCE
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
#endif`,dE=`#ifdef USE_BUMPMAP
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
#endif`,hE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_E=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,SE=`#define PI 3.141592653589793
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
} // validated`,ME=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,EE=`vec3 transformedNormal = objectNormal;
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
#endif`,bE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,AE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CE="gl_FragColor = linearToOutputTexel( gl_FragColor );",wE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,DE=`#ifdef USE_ENVMAP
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
#endif`,UE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,LE=`#ifdef USE_ENVMAP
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
#endif`,NE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,OE=`#ifdef USE_ENVMAP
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
#endif`,zE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,IE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,FE=`#ifdef USE_GRADIENTMAP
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
}`,HE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kE=`uniform bool receiveShadow;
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
#endif`,XE=`#ifdef USE_ENVMAP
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
#endif`,WE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZE=`PhysicalMaterial material;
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
#endif`,KE=`struct PhysicalMaterial {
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
}`,QE=`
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
#endif`,JE=`#if defined( RE_IndirectDiffuse )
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
#endif`,$E=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ib=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ab=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ob=`#if defined( USE_POINTS_UV )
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
#endif`,lb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ub=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hb=`#ifdef USE_MORPHTARGETS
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
#endif`,pb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yb=`#ifdef USE_NORMALMAP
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
#endif`,Sb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ab=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Db=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ub=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pb=`float getShadowMask() {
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
}`,Ib=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bb=`#ifdef USE_SKINNING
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
#endif`,Fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hb=`#ifdef USE_SKINNING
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
#endif`,Gb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wb=`#ifdef USE_TRANSMISSION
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
#endif`,jb=`#ifdef USE_TRANSMISSION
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
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jb=`uniform sampler2D t2D;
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
}`,$b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iT=`#include <common>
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
}`,aT=`#if DEPTH_PACKING == 3200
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
}`,sT=`#define DISTANCE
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
}`,rT=`#define DISTANCE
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
}`,oT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cT=`uniform float scale;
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
}`,uT=`uniform vec3 diffuse;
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
}`,fT=`#include <common>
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
}`,dT=`uniform vec3 diffuse;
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
}`,hT=`#define LAMBERT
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
}`,pT=`#define LAMBERT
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
}`,mT=`#define MATCAP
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
}`,gT=`#define MATCAP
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
}`,_T=`#define NORMAL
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
}`,vT=`#define NORMAL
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
}`,xT=`#define PHONG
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
}`,yT=`#define PHONG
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
}`,ST=`#define STANDARD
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
}`,MT=`#define STANDARD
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
}`,ET=`#define TOON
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
}`,bT=`#define TOON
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
}`,TT=`uniform float size;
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
}`,AT=`uniform vec3 diffuse;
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
}`,RT=`#include <common>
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
}`,CT=`uniform vec3 color;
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
}`,wT=`uniform float rotation;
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
}`,DT=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:J1,alphahash_pars_fragment:$1,alphamap_fragment:tE,alphamap_pars_fragment:eE,alphatest_fragment:nE,alphatest_pars_fragment:iE,aomap_fragment:aE,aomap_pars_fragment:sE,batching_pars_vertex:rE,batching_vertex:oE,begin_vertex:lE,beginnormal_vertex:cE,bsdfs:uE,iridescence_fragment:fE,bumpmap_pars_fragment:dE,clipping_planes_fragment:hE,clipping_planes_pars_fragment:pE,clipping_planes_pars_vertex:mE,clipping_planes_vertex:gE,color_fragment:_E,color_pars_fragment:vE,color_pars_vertex:xE,color_vertex:yE,common:SE,cube_uv_reflection_fragment:ME,defaultnormal_vertex:EE,displacementmap_pars_vertex:bE,displacementmap_vertex:TE,emissivemap_fragment:AE,emissivemap_pars_fragment:RE,colorspace_fragment:CE,colorspace_pars_fragment:wE,envmap_fragment:DE,envmap_common_pars_fragment:UE,envmap_pars_fragment:LE,envmap_pars_vertex:NE,envmap_physical_pars_fragment:XE,envmap_vertex:OE,fog_vertex:zE,fog_pars_vertex:PE,fog_fragment:IE,fog_pars_fragment:BE,gradientmap_pars_fragment:FE,lightmap_pars_fragment:HE,lights_lambert_fragment:GE,lights_lambert_pars_fragment:VE,lights_pars_begin:kE,lights_toon_fragment:WE,lights_toon_pars_fragment:jE,lights_phong_fragment:qE,lights_phong_pars_fragment:YE,lights_physical_fragment:ZE,lights_physical_pars_fragment:KE,lights_fragment_begin:QE,lights_fragment_maps:JE,lights_fragment_end:$E,logdepthbuf_fragment:tb,logdepthbuf_pars_fragment:eb,logdepthbuf_pars_vertex:nb,logdepthbuf_vertex:ib,map_fragment:ab,map_pars_fragment:sb,map_particle_fragment:rb,map_particle_pars_fragment:ob,metalnessmap_fragment:lb,metalnessmap_pars_fragment:cb,morphinstance_vertex:ub,morphcolor_vertex:fb,morphnormal_vertex:db,morphtarget_pars_vertex:hb,morphtarget_vertex:pb,normal_fragment_begin:mb,normal_fragment_maps:gb,normal_pars_fragment:_b,normal_pars_vertex:vb,normal_vertex:xb,normalmap_pars_fragment:yb,clearcoat_normal_fragment_begin:Sb,clearcoat_normal_fragment_maps:Mb,clearcoat_pars_fragment:Eb,iridescence_pars_fragment:bb,opaque_fragment:Tb,packing:Ab,premultiplied_alpha_fragment:Rb,project_vertex:Cb,dithering_fragment:wb,dithering_pars_fragment:Db,roughnessmap_fragment:Ub,roughnessmap_pars_fragment:Lb,shadowmap_pars_fragment:Nb,shadowmap_pars_vertex:Ob,shadowmap_vertex:zb,shadowmask_pars_fragment:Pb,skinbase_vertex:Ib,skinning_pars_vertex:Bb,skinning_vertex:Fb,skinnormal_vertex:Hb,specularmap_fragment:Gb,specularmap_pars_fragment:Vb,tonemapping_fragment:kb,tonemapping_pars_fragment:Xb,transmission_fragment:Wb,transmission_pars_fragment:jb,uv_pars_fragment:qb,uv_pars_vertex:Yb,uv_vertex:Zb,worldpos_vertex:Kb,background_vert:Qb,background_frag:Jb,backgroundCube_vert:$b,backgroundCube_frag:tT,cube_vert:eT,cube_frag:nT,depth_vert:iT,depth_frag:aT,distanceRGBA_vert:sT,distanceRGBA_frag:rT,equirect_vert:oT,equirect_frag:lT,linedashed_vert:cT,linedashed_frag:uT,meshbasic_vert:fT,meshbasic_frag:dT,meshlambert_vert:hT,meshlambert_frag:pT,meshmatcap_vert:mT,meshmatcap_frag:gT,meshnormal_vert:_T,meshnormal_frag:vT,meshphong_vert:xT,meshphong_frag:yT,meshphysical_vert:ST,meshphysical_frag:MT,meshtoon_vert:ET,meshtoon_frag:bT,points_vert:TT,points_frag:AT,shadow_vert:RT,shadow_frag:CT,sprite_vert:wT,sprite_frag:DT},Lt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Pi={basic:{uniforms:Pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Pn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Pn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ue(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Pn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Pn([Lt.points,Lt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Pn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Pn([Lt.common,Lt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Pn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Pn([Lt.sprite,Lt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Pn([Lt.common,Lt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Pn([Lt.lights,Lt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Pi.physical={uniforms:Pn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const Pc={r:0,b:0,g:0},ys=new Fi,UT=new Ye;function LT(o,t,i,s,l,c,d){const h=new ue(0);let m=c===!0?0:1,p,g,x=null,y=0,M=null;function T(O){let w=O.isScene===!0?O.background:null;return w&&w.isTexture&&(w=(O.backgroundBlurriness>0?i:t).get(w)),w}function R(O){let w=!1;const Q=T(O);Q===null?v(h,m):Q&&Q.isColor&&(v(Q,1),w=!0);const H=o.xr.getEnvironmentBlendMode();H==="additive"?s.buffers.color.setClear(0,0,0,1,d):H==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(O,w){const Q=T(w);Q&&(Q.isCubeTexture||Q.mapping===Jc)?(g===void 0&&(g=new gi(new $o(1,1,1),new Ya({name:"BackgroundCubeMaterial",uniforms:Gr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(H,z,K){this.matrixWorld.copyPosition(K.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),ys.copy(w.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,Q.isCubeTexture&&Q.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),g.material.uniforms.envMap.value=Q,g.material.uniforms.flipEnvMap.value=Q.isCubeTexture&&Q.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(UT.makeRotationFromEuler(ys)),g.material.toneMapped=we.getTransfer(Q.colorSpace)!==He,(x!==Q||y!==Q.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,x=Q,y=Q.version,M=o.toneMapping),g.layers.enableAll(),O.unshift(g,g.geometry,g.material,0,0,null)):Q&&Q.isTexture&&(p===void 0&&(p=new gi(new tl(2,2),new Ya({name:"BackgroundMaterial",uniforms:Gr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:qa,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=Q,p.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,p.material.toneMapped=we.getTransfer(Q.colorSpace)!==He,Q.matrixAutoUpdate===!0&&Q.updateMatrix(),p.material.uniforms.uvTransform.value.copy(Q.matrix),(x!==Q||y!==Q.version||M!==o.toneMapping)&&(p.material.needsUpdate=!0,x=Q,y=Q.version,M=o.toneMapping),p.layers.enableAll(),O.unshift(p,p.geometry,p.material,0,0,null))}function v(O,w){O.getRGB(Pc,Tv(o)),s.buffers.color.setClear(Pc.r,Pc.g,Pc.b,w,d)}function I(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(O,w=1){h.set(O),m=w,v(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(O){m=O,v(h,m)},render:R,addToRenderList:S,dispose:I}}function NT(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,d=!1;function h(C,V,ut,ot,_t){let et=!1;const U=x(ot,ut,V);c!==U&&(c=U,p(c.object)),et=M(C,ot,ut,_t),et&&T(C,ot,ut,_t),_t!==null&&t.update(_t,o.ELEMENT_ARRAY_BUFFER),(et||d)&&(d=!1,w(C,V,ut,ot),_t!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(_t).buffer))}function m(){return o.createVertexArray()}function p(C){return o.bindVertexArray(C)}function g(C){return o.deleteVertexArray(C)}function x(C,V,ut){const ot=ut.wireframe===!0;let _t=s[C.id];_t===void 0&&(_t={},s[C.id]=_t);let et=_t[V.id];et===void 0&&(et={},_t[V.id]=et);let U=et[ot];return U===void 0&&(U=y(m()),et[ot]=U),U}function y(C){const V=[],ut=[],ot=[];for(let _t=0;_t<i;_t++)V[_t]=0,ut[_t]=0,ot[_t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:ut,attributeDivisors:ot,object:C,attributes:{},index:null}}function M(C,V,ut,ot){const _t=c.attributes,et=V.attributes;let U=0;const X=ut.getAttributes();for(const Y in X)if(X[Y].location>=0){const bt=_t[Y];let N=et[Y];if(N===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(N=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(N=C.instanceColor)),bt===void 0||bt.attribute!==N||N&&bt.data!==N.data)return!0;U++}return c.attributesNum!==U||c.index!==ot}function T(C,V,ut,ot){const _t={},et=V.attributes;let U=0;const X=ut.getAttributes();for(const Y in X)if(X[Y].location>=0){let bt=et[Y];bt===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(bt=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(bt=C.instanceColor));const N={};N.attribute=bt,bt&&bt.data&&(N.data=bt.data),_t[Y]=N,U++}c.attributes=_t,c.attributesNum=U,c.index=ot}function R(){const C=c.newAttributes;for(let V=0,ut=C.length;V<ut;V++)C[V]=0}function S(C){v(C,0)}function v(C,V){const ut=c.newAttributes,ot=c.enabledAttributes,_t=c.attributeDivisors;ut[C]=1,ot[C]===0&&(o.enableVertexAttribArray(C),ot[C]=1),_t[C]!==V&&(o.vertexAttribDivisor(C,V),_t[C]=V)}function I(){const C=c.newAttributes,V=c.enabledAttributes;for(let ut=0,ot=V.length;ut<ot;ut++)V[ut]!==C[ut]&&(o.disableVertexAttribArray(ut),V[ut]=0)}function O(C,V,ut,ot,_t,et,U){U===!0?o.vertexAttribIPointer(C,V,ut,_t,et):o.vertexAttribPointer(C,V,ut,ot,_t,et)}function w(C,V,ut,ot){R();const _t=ot.attributes,et=ut.getAttributes(),U=V.defaultAttributeValues;for(const X in et){const Y=et[X];if(Y.location>=0){let yt=_t[X];if(yt===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor)),yt!==void 0){const bt=yt.normalized,N=yt.itemSize,nt=t.get(yt);if(nt===void 0)continue;const St=nt.buffer,q=nt.type,dt=nt.bytesPerElement,Mt=q===o.INT||q===o.UNSIGNED_INT||yt.gpuType===kh;if(yt.isInterleavedBufferAttribute){const xt=yt.data,zt=xt.stride,Xt=yt.offset;if(xt.isInstancedInterleavedBuffer){for(let Kt=0;Kt<Y.locationSize;Kt++)v(Y.location+Kt,xt.meshPerAttribute);C.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Kt=0;Kt<Y.locationSize;Kt++)S(Y.location+Kt);o.bindBuffer(o.ARRAY_BUFFER,St);for(let Kt=0;Kt<Y.locationSize;Kt++)O(Y.location+Kt,N/Y.locationSize,q,bt,zt*dt,(Xt+N/Y.locationSize*Kt)*dt,Mt)}else{if(yt.isInstancedBufferAttribute){for(let xt=0;xt<Y.locationSize;xt++)v(Y.location+xt,yt.meshPerAttribute);C.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let xt=0;xt<Y.locationSize;xt++)S(Y.location+xt);o.bindBuffer(o.ARRAY_BUFFER,St);for(let xt=0;xt<Y.locationSize;xt++)O(Y.location+xt,N/Y.locationSize,q,bt,N*dt,N/Y.locationSize*xt*dt,Mt)}}else if(U!==void 0){const bt=U[X];if(bt!==void 0)switch(bt.length){case 2:o.vertexAttrib2fv(Y.location,bt);break;case 3:o.vertexAttrib3fv(Y.location,bt);break;case 4:o.vertexAttrib4fv(Y.location,bt);break;default:o.vertexAttrib1fv(Y.location,bt)}}}}I()}function Q(){K();for(const C in s){const V=s[C];for(const ut in V){const ot=V[ut];for(const _t in ot)g(ot[_t].object),delete ot[_t];delete V[ut]}delete s[C]}}function H(C){if(s[C.id]===void 0)return;const V=s[C.id];for(const ut in V){const ot=V[ut];for(const _t in ot)g(ot[_t].object),delete ot[_t];delete V[ut]}delete s[C.id]}function z(C){for(const V in s){const ut=s[V];if(ut[C.id]===void 0)continue;const ot=ut[C.id];for(const _t in ot)g(ot[_t].object),delete ot[_t];delete ut[C.id]}}function K(){D(),d=!0,c!==l&&(c=l,p(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:K,resetDefaultState:D,dispose:Q,releaseStatesOfGeometry:H,releaseStatesOfProgram:z,initAttributes:R,enableAttribute:S,disableUnusedAttributes:I}}function OT(o,t,i){let s;function l(p){s=p}function c(p,g){o.drawArrays(s,p,g),i.update(g,s,1)}function d(p,g,x){x!==0&&(o.drawArraysInstanced(s,p,g,x),i.update(g,s,x))}function h(p,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,x);let M=0;for(let T=0;T<x;T++)M+=g[T];i.update(M,s,1)}function m(p,g,x,y){if(x===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<p.length;T++)d(p[T],g[T],y[T]);else{M.multiDrawArraysInstancedWEBGL(s,p,0,g,0,y,0,x);let T=0;for(let R=0;R<x;R++)T+=g[R]*y[R];i.update(T,s,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function zT(o,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(z){return!(z!==Ri&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const K=z===Zo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==ha&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ua&&!K)}function m(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const g=m(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const x=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),I=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),Q=T>0,H=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:x,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:I,maxVaryings:O,maxFragmentUniforms:w,vertexTextures:Q,maxSamples:H}}function PT(o){const t=this;let i=null,s=0,l=!1,c=!1;const d=new bs,h=new oe,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(x,y){const M=x.length!==0||y||s!==0||l;return l=y,s=x.length,M},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(x,y){i=g(x,y,0)},this.setState=function(x,y,M){const T=x.clippingPlanes,R=x.clipIntersection,S=x.clipShadows,v=o.get(x);if(!l||T===null||T.length===0||c&&!S)c?g(null):p();else{const I=c?0:s,O=I*4;let w=v.clippingState||null;m.value=w,w=g(T,y,O,M);for(let Q=0;Q!==O;++Q)w[Q]=i[Q];v.clippingState=w,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=I}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function g(x,y,M,T){const R=x!==null?x.length:0;let S=null;if(R!==0){if(S=m.value,T!==!0||S===null){const v=M+R*4,I=y.matrixWorldInverse;h.getNormalMatrix(I),(S===null||S.length<v)&&(S=new Float32Array(v));for(let O=0,w=M;O!==R;++O,w+=4)d.copy(x[O]).applyMatrix4(I,h),d.normal.toArray(S,w),S[w+3]=d.constant}m.value=S,m.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,S}}function IT(o){let t=new WeakMap;function i(d,h){return h===sh?d.mapping=Pr:h===rh&&(d.mapping=Ir),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===sh||h===rh)if(t.has(d)){const m=t.get(d).texture;return i(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const p=new N1(m.height);return p.fromEquirectangularTexture(o,d),t.set(d,p),d.addEventListener("dispose",l),i(p.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}const Dr=4,U_=[.125,.215,.35,.446,.526,.582],Rs=20,kd=new Lv,L_=new ue;let Xd=null,Wd=0,jd=0,qd=!1;const Ts=(1+Math.sqrt(5))/2,Cr=1/Ts,N_=[new J(-Ts,Cr,0),new J(Ts,Cr,0),new J(-Cr,0,Ts),new J(Cr,0,Ts),new J(0,Ts,-Cr),new J(0,Ts,Cr),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],BT=new J;class O_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100,c={}){const{size:d=256,position:h=BT}=c;Xd=this._renderer.getRenderTarget(),Wd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,s,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xd,Wd,jd),this._renderer.xr.enabled=qd,t.scissorTest=!1,Ic(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Pr||t.mapping===Ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xd=this._renderer.getRenderTarget(),Wd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:Zo,format:Ri,colorSpace:Hr,depthBuffer:!1},l=z_(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=z_(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=FT(c)),this._blurMaterial=HT(c,t,i)}return l}_compileMaterial(t){const i=new gi(this._lodPlanes[0],t);this._renderer.compile(i,kd)}_sceneToCubeUV(t,i,s,l,c){const m=new pi(90,1,i,s),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],x=this._renderer,y=x.autoClear,M=x.toneMapping;x.getClearColor(L_),x.toneMapping=Wa,x.autoClear=!1;const T=new Qh({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),R=new gi(new $o,T);let S=!1;const v=t.background;v?v.isColor&&(T.color.copy(v),t.background=null,S=!0):(T.color.copy(L_),S=!0);for(let I=0;I<6;I++){const O=I%3;O===0?(m.up.set(0,p[I],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+g[I],c.y,c.z)):O===1?(m.up.set(0,0,p[I]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+g[I],c.z)):(m.up.set(0,p[I],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+g[I]));const w=this._cubeSize;Ic(l,O*w,I>2?w:0,w,w),x.setRenderTarget(l),S&&x.render(R,m),x.render(t,m)}R.geometry.dispose(),R.material.dispose(),x.toneMapping=M,x.autoClear=y,t.background=v}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===Pr||t.mapping===Ir;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=I_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=P_());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new gi(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const m=this._cubeSize;Ic(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(d,kd)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=N_[(l-c-1)%N_.length];this._blur(t,c-1,c,d,h)}i.autoClear=s}_blur(t,i,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(t,d,i,s,l,"latitudinal",c),this._halfBlur(d,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,d,h){const m=this._renderer,p=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,x=new gi(this._lodPlanes[l],p),y=p.uniforms,M=this._sizeLods[s]-1,T=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Rs-1),R=c/T,S=isFinite(c)?1+Math.floor(g*R):Rs;S>Rs&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Rs}`);const v=[];let I=0;for(let z=0;z<Rs;++z){const K=z/R,D=Math.exp(-K*K/2);v.push(D),z===0?I+=D:z<S&&(I+=2*D)}for(let z=0;z<v.length;z++)v[z]=v[z]/I;y.envMap.value=t.texture,y.samples.value=S,y.weights.value=v,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:O}=this;y.dTheta.value=T,y.mipInt.value=O-s;const w=this._sizeLods[l],Q=3*w*(l>O-Dr?l-O+Dr:0),H=4*(this._cubeSize-w);Ic(i,Q,H,3*w,2*w),m.setRenderTarget(i),m.render(x,kd)}}function FT(o){const t=[],i=[],s=[];let l=o;const c=o-Dr+1+U_.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);i.push(h);let m=1/h;d>o-Dr?m=U_[d-o+Dr-1]:d===0&&(m=0),s.push(m);const p=1/(h-2),g=-p,x=1+p,y=[g,g,x,g,x,x,g,g,x,x,g,x],M=6,T=6,R=3,S=2,v=1,I=new Float32Array(R*T*M),O=new Float32Array(S*T*M),w=new Float32Array(v*T*M);for(let H=0;H<M;H++){const z=H%3*2/3-1,K=H>2?0:-1,D=[z,K,0,z+2/3,K,0,z+2/3,K+1,0,z,K,0,z+2/3,K+1,0,z,K+1,0];I.set(D,R*T*H),O.set(y,S*T*H);const C=[H,H,H,H,H,H];w.set(C,v*T*H)}const Q=new In;Q.setAttribute("position",new ii(I,R)),Q.setAttribute("uv",new ii(O,S)),Q.setAttribute("faceIndex",new ii(w,v)),t.push(Q),l>Dr&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function z_(o,t,i){const s=new Us(o,t,i);return s.texture.mapping=Jc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Ic(o,t,i,s,l){o.viewport.set(t,i,s,l),o.scissor.set(t,i,s,l)}function HT(o,t,i){const s=new Float32Array(Rs),l=new J(0,1,0);return new Ya({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:np(),fragmentShader:`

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
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function P_(){return new Ya({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:np(),fragmentShader:`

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
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function I_(){return new Ya({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:np(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function np(){return`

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
	`}function GT(o){let t=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const m=h.mapping,p=m===sh||m===rh,g=m===Pr||m===Ir;if(p||g){let x=t.get(h);const y=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new O_(o)),x=p?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{const M=h.image;return p&&M&&M.height>0||g&&M&&l(M)?(i===null&&(i=new O_(o)),x=p?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",c),x.texture):null}}}return h}function l(h){let m=0;const p=6;for(let g=0;g<p;g++)h[g]!==void 0&&m++;return m===p}function c(h){const m=h.target;m.removeEventListener("dispose",c);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function d(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function VT(o){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Es("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function kT(o,t,i,s){const l={},c=new WeakMap;function d(x){const y=x.target;y.index!==null&&t.remove(y.index);for(const T in y.attributes)t.remove(y.attributes[T]);y.removeEventListener("dispose",d),delete l[y.id];const M=c.get(y);M&&(t.remove(M),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(x,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function m(x){const y=x.attributes;for(const M in y)t.update(y[M],o.ARRAY_BUFFER)}function p(x){const y=[],M=x.index,T=x.attributes.position;let R=0;if(M!==null){const I=M.array;R=M.version;for(let O=0,w=I.length;O<w;O+=3){const Q=I[O+0],H=I[O+1],z=I[O+2];y.push(Q,H,H,z,z,Q)}}else if(T!==void 0){const I=T.array;R=T.version;for(let O=0,w=I.length/3-1;O<w;O+=3){const Q=O+0,H=O+1,z=O+2;y.push(Q,H,H,z,z,Q)}}else return;const S=new(xv(y)?bv:Ev)(y,1);S.version=R;const v=c.get(x);v&&t.remove(v),c.set(x,S)}function g(x){const y=c.get(x);if(y){const M=x.index;M!==null&&y.version<M.version&&p(x)}else p(x);return c.get(x)}return{get:h,update:m,getWireframeAttribute:g}}function XT(o,t,i){let s;function l(y){s=y}let c,d;function h(y){c=y.type,d=y.bytesPerElement}function m(y,M){o.drawElements(s,M,c,y*d),i.update(M,s,1)}function p(y,M,T){T!==0&&(o.drawElementsInstanced(s,M,c,y*d,T),i.update(M,s,T))}function g(y,M,T){if(T===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,c,y,0,T);let S=0;for(let v=0;v<T;v++)S+=M[v];i.update(S,s,1)}function x(y,M,T,R){if(T===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let v=0;v<y.length;v++)p(y[v]/d,M[v],R[v]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,c,y,0,R,0,T);let v=0;for(let I=0;I<T;I++)v+=M[I]*R[I];i.update(v,s,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=x}function WT(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(c/3);break;case o.LINES:i.lines+=h*(c/2);break;case o.LINE_STRIP:i.lines+=h*(c-1);break;case o.LINE_LOOP:i.lines+=h*c;break;case o.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function jT(o,t,i){const s=new WeakMap,l=new nn;function c(d,h,m){const p=d.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0;let y=s.get(h);if(y===void 0||y.count!==x){let C=function(){K.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var M=C;y!==void 0&&y.texture.dispose();const T=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],I=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let w=0;T===!0&&(w=1),R===!0&&(w=2),S===!0&&(w=3);let Q=h.attributes.position.count*w,H=1;Q>t.maxTextureSize&&(H=Math.ceil(Q/t.maxTextureSize),Q=t.maxTextureSize);const z=new Float32Array(Q*H*4*x),K=new yv(z,Q,H,x);K.type=ua,K.needsUpdate=!0;const D=w*4;for(let V=0;V<x;V++){const ut=v[V],ot=I[V],_t=O[V],et=Q*H*4*V;for(let U=0;U<ut.count;U++){const X=U*D;T===!0&&(l.fromBufferAttribute(ut,U),z[et+X+0]=l.x,z[et+X+1]=l.y,z[et+X+2]=l.z,z[et+X+3]=0),R===!0&&(l.fromBufferAttribute(ot,U),z[et+X+4]=l.x,z[et+X+5]=l.y,z[et+X+6]=l.z,z[et+X+7]=0),S===!0&&(l.fromBufferAttribute(_t,U),z[et+X+8]=l.x,z[et+X+9]=l.y,z[et+X+10]=l.z,z[et+X+11]=_t.itemSize===4?l.w:1)}}y={count:x,texture:K,size:new fe(Q,H)},s.set(h,y),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let S=0;S<p.length;S++)T+=p[S];const R=h.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",R),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:c}}function qT(o,t,i,s){let l=new WeakMap;function c(m){const p=s.render.frame,g=m.geometry,x=t.get(m,g);if(l.get(x)!==p&&(t.update(x),l.set(x,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const y=m.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return x}function d(){l=new WeakMap}function h(m){const p=m.target;p.removeEventListener("dispose",h),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:d}}const Ov=new Bn,B_=new Uv(1,1),zv=new yv,Pv=new g1,Iv=new Rv,F_=[],H_=[],G_=new Float32Array(16),V_=new Float32Array(9),k_=new Float32Array(4);function kr(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=F_[l];if(c===void 0&&(c=new Float32Array(l),F_[l]=c),t!==0){s.toArray(c,0);for(let d=1,h=0;d!==t;++d)h+=i,o[d].toArray(c,h)}return c}function mn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function gn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function $c(o,t){let i=H_[t];i===void 0&&(i=new Int32Array(t),H_[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function YT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function ZT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(mn(i,t))return;o.uniform2fv(this.addr,t),gn(i,t)}}function KT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(mn(i,t))return;o.uniform3fv(this.addr,t),gn(i,t)}}function QT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(mn(i,t))return;o.uniform4fv(this.addr,t),gn(i,t)}}function JT(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(mn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),gn(i,t)}else{if(mn(i,s))return;k_.set(s),o.uniformMatrix2fv(this.addr,!1,k_),gn(i,s)}}function $T(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(mn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),gn(i,t)}else{if(mn(i,s))return;V_.set(s),o.uniformMatrix3fv(this.addr,!1,V_),gn(i,s)}}function tA(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(mn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),gn(i,t)}else{if(mn(i,s))return;G_.set(s),o.uniformMatrix4fv(this.addr,!1,G_),gn(i,s)}}function eA(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function nA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(mn(i,t))return;o.uniform2iv(this.addr,t),gn(i,t)}}function iA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(mn(i,t))return;o.uniform3iv(this.addr,t),gn(i,t)}}function aA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(mn(i,t))return;o.uniform4iv(this.addr,t),gn(i,t)}}function sA(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function rA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(mn(i,t))return;o.uniform2uiv(this.addr,t),gn(i,t)}}function oA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(mn(i,t))return;o.uniform3uiv(this.addr,t),gn(i,t)}}function lA(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(mn(i,t))return;o.uniform4uiv(this.addr,t),gn(i,t)}}function cA(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(B_.compareFunction=vv,c=B_):c=Ov,i.setTexture2D(t||c,l)}function uA(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||Pv,l)}function fA(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||Iv,l)}function dA(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||zv,l)}function hA(o){switch(o){case 5126:return YT;case 35664:return ZT;case 35665:return KT;case 35666:return QT;case 35674:return JT;case 35675:return $T;case 35676:return tA;case 5124:case 35670:return eA;case 35667:case 35671:return nA;case 35668:case 35672:return iA;case 35669:case 35673:return aA;case 5125:return sA;case 36294:return rA;case 36295:return oA;case 36296:return lA;case 35678:case 36198:case 36298:case 36306:case 35682:return cA;case 35679:case 36299:case 36307:return uA;case 35680:case 36300:case 36308:case 36293:return fA;case 36289:case 36303:case 36311:case 36292:return dA}}function pA(o,t){o.uniform1fv(this.addr,t)}function mA(o,t){const i=kr(t,this.size,2);o.uniform2fv(this.addr,i)}function gA(o,t){const i=kr(t,this.size,3);o.uniform3fv(this.addr,i)}function _A(o,t){const i=kr(t,this.size,4);o.uniform4fv(this.addr,i)}function vA(o,t){const i=kr(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function xA(o,t){const i=kr(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function yA(o,t){const i=kr(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function SA(o,t){o.uniform1iv(this.addr,t)}function MA(o,t){o.uniform2iv(this.addr,t)}function EA(o,t){o.uniform3iv(this.addr,t)}function bA(o,t){o.uniform4iv(this.addr,t)}function TA(o,t){o.uniform1uiv(this.addr,t)}function AA(o,t){o.uniform2uiv(this.addr,t)}function RA(o,t){o.uniform3uiv(this.addr,t)}function CA(o,t){o.uniform4uiv(this.addr,t)}function wA(o,t,i){const s=this.cache,l=t.length,c=$c(i,l);mn(s,c)||(o.uniform1iv(this.addr,c),gn(s,c));for(let d=0;d!==l;++d)i.setTexture2D(t[d]||Ov,c[d])}function DA(o,t,i){const s=this.cache,l=t.length,c=$c(i,l);mn(s,c)||(o.uniform1iv(this.addr,c),gn(s,c));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||Pv,c[d])}function UA(o,t,i){const s=this.cache,l=t.length,c=$c(i,l);mn(s,c)||(o.uniform1iv(this.addr,c),gn(s,c));for(let d=0;d!==l;++d)i.setTextureCube(t[d]||Iv,c[d])}function LA(o,t,i){const s=this.cache,l=t.length,c=$c(i,l);mn(s,c)||(o.uniform1iv(this.addr,c),gn(s,c));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||zv,c[d])}function NA(o){switch(o){case 5126:return pA;case 35664:return mA;case 35665:return gA;case 35666:return _A;case 35674:return vA;case 35675:return xA;case 35676:return yA;case 5124:case 35670:return SA;case 35667:case 35671:return MA;case 35668:case 35672:return EA;case 35669:case 35673:return bA;case 5125:return TA;case 36294:return AA;case 36295:return RA;case 36296:return CA;case 35678:case 36198:case 36298:case 36306:case 35682:return wA;case 35679:case 36299:case 36307:return DA;case 35680:case 36300:case 36308:case 36293:return UA;case 36289:case 36303:case 36311:case 36292:return LA}}class OA{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=hA(i.type)}}class zA{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=NA(i.type)}}class PA{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(t,i[h.id],s)}}}const Yd=/(\w+)(\])?(\[|\.)?/g;function X_(o,t){o.seq.push(t),o.map[t.id]=t}function IA(o,t,i){const s=o.name,l=s.length;for(Yd.lastIndex=0;;){const c=Yd.exec(s),d=Yd.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){X_(i,p===void 0?new OA(h,o,t):new zA(h,o,t));break}else{let x=i.map[h];x===void 0&&(x=new PA(h),X_(i,x)),i=x}}}class Xc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),d=t.getUniformLocation(i,c.name);IA(c,d,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,d=i.length;c!==d;++c){const h=i[c],m=s[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function W_(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const BA=37297;let FA=0;function HA(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const j_=new oe;function GA(o){we._getMatrix(j_,we.workingColorSpace,o);const t=`mat3( ${j_.elements.map(i=>i.toFixed(4))} )`;switch(we.getTransfer(o)){case jc:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function q_(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+HA(o.getShaderSource(t),d)}else return l}function VA(o,t){const i=GA(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function kA(o,t){let i;switch(t){case kM:i="Linear";break;case XM:i="Reinhard";break;case WM:i="Cineon";break;case sv:i="ACESFilmic";break;case qM:i="AgX";break;case YM:i="Neutral";break;case jM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Bc=new J;function XA(){we.getLuminanceCoefficients(Bc);const o=Bc.x.toFixed(4),t=Bc.y.toFixed(4),i=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function jA(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function qA(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),d=c.name;let h=1;c.type===o.FLOAT_MAT2&&(h=2),c.type===o.FLOAT_MAT3&&(h=3),c.type===o.FLOAT_MAT4&&(h=4),i[d]={type:c.type,location:o.getAttribLocation(t,d),locationSize:h}}return i}function qo(o){return o!==""}function Y_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Z_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const YA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(o){return o.replace(YA,KA)}const ZA=new Map;function KA(o,t){let i=le[t];if(i===void 0){const s=ZA.get(t);if(s!==void 0)i=le[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return Fh(i)}const QA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K_(o){return o.replace(QA,JA)}function JA(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Q_(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $A(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===av?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===MM?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ca&&(t="SHADOWMAP_TYPE_VSM"),t}function t2(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Pr:case Ir:t="ENVMAP_TYPE_CUBE";break;case Jc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e2(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ir:t="ENVMAP_MODE_REFRACTION";break}return t}function n2(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case GM:t="ENVMAP_BLENDING_MIX";break;case VM:t="ENVMAP_BLENDING_ADD";break}return t}function i2(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),7*16)),texelHeight:s,maxMip:i}}function a2(o,t,i,s){const l=o.getContext(),c=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=$A(i),p=t2(i),g=e2(i),x=n2(i),y=i2(i),M=WA(i),T=jA(c),R=l.createProgram();let S,v,I=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(qo).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(qo).join(`
`),v.length>0&&(v+=`
`)):(S=[Q_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),v=[Q_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+g:"",i.envMap?"#define "+x:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Wa?"#define TONE_MAPPING":"",i.toneMapping!==Wa?le.tonemapping_pars_fragment:"",i.toneMapping!==Wa?kA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,VA("linearToOutputTexel",i.outputColorSpace),XA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(qo).join(`
`)),d=Fh(d),d=Y_(d,i),d=Z_(d,i),h=Fh(h),h=Y_(h,i),h=Z_(h,i),d=K_(d),h=K_(h),i.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",i.glslVersion===n_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===n_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const O=I+S+d,w=I+v+h,Q=W_(l,l.VERTEX_SHADER,O),H=W_(l,l.FRAGMENT_SHADER,w);l.attachShader(R,Q),l.attachShader(R,H),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function z(V){if(o.debug.checkShaderErrors){const ut=l.getProgramInfoLog(R).trim(),ot=l.getShaderInfoLog(Q).trim(),_t=l.getShaderInfoLog(H).trim();let et=!0,U=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(et=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,Q,H);else{const X=q_(l,Q,"vertex"),Y=q_(l,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ut+`
`+X+`
`+Y)}else ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ut):(ot===""||_t==="")&&(U=!1);U&&(V.diagnostics={runnable:et,programLog:ut,vertexShader:{log:ot,prefix:S},fragmentShader:{log:_t,prefix:v}})}l.deleteShader(Q),l.deleteShader(H),K=new Xc(l,R),D=qA(l,R)}let K;this.getUniforms=function(){return K===void 0&&z(this),K};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(R,BA)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=FA++,this.cacheKey=t,this.usedTimes=1,this.program=R,this.vertexShader=Q,this.fragmentShader=H,this}let s2=0;class r2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(t);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new o2(t),i.set(t,s)),s}}class o2{constructor(t){this.id=s2++,this.code=t,this.usedTimes=0}}function l2(o,t,i,s,l,c,d){const h=new Sv,m=new r2,p=new Set,g=[],x=l.logarithmicDepthBuffer,y=l.vertexTextures;let M=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(D){return p.add(D),D===0?"uv":`uv${D}`}function S(D,C,V,ut,ot){const _t=ut.fog,et=ot.geometry,U=D.isMeshStandardMaterial?ut.environment:null,X=(D.isMeshStandardMaterial?i:t).get(D.envMap||U),Y=X&&X.mapping===Jc?X.image.height:null,yt=T[D.type];D.precision!==null&&(M=l.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const bt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,N=bt!==void 0?bt.length:0;let nt=0;et.morphAttributes.position!==void 0&&(nt=1),et.morphAttributes.normal!==void 0&&(nt=2),et.morphAttributes.color!==void 0&&(nt=3);let St,q,dt,Mt;if(yt){const be=Pi[yt];St=be.vertexShader,q=be.fragmentShader}else St=D.vertexShader,q=D.fragmentShader,m.update(D),dt=m.getVertexShaderID(D),Mt=m.getFragmentShaderID(D);const xt=o.getRenderTarget(),zt=o.state.buffers.depth.getReversed(),Xt=ot.isInstancedMesh===!0,Kt=ot.isBatchedMesh===!0,Xe=!!D.map,Ve=!!D.matcap,de=!!X,F=!!D.aoMap,Rn=!!D.lightMap,ce=!!D.bumpMap,me=!!D.normalMap,Wt=!!D.displacementMap,Le=!!D.emissiveMap,kt=!!D.metalnessMap,L=!!D.roughnessMap,b=D.anisotropy>0,at=D.clearcoat>0,ht=D.dispersion>0,Et=D.iridescence>0,mt=D.sheen>0,Gt=D.transmission>0,wt=b&&!!D.anisotropyMap,It=at&&!!D.clearcoatMap,ge=at&&!!D.clearcoatNormalMap,At=at&&!!D.clearcoatRoughnessMap,Bt=Et&&!!D.iridescenceMap,Zt=Et&&!!D.iridescenceThicknessMap,Vt=mt&&!!D.sheenColorMap,Ot=mt&&!!D.sheenRoughnessMap,Jt=!!D.specularMap,ae=!!D.specularColorMap,ze=!!D.specularIntensityMap,W=Gt&&!!D.transmissionMap,Rt=Gt&&!!D.thicknessMap,ct=!!D.gradientMap,vt=!!D.alphaMap,Ct=D.alphaTest>0,Dt=!!D.alphaHash,$t=!!D.extensions;let Ze=Wa;D.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Ze=o.toneMapping);const dn={shaderID:yt,shaderType:D.type,shaderName:D.name,vertexShader:St,fragmentShader:q,defines:D.defines,customVertexShaderID:dt,customFragmentShaderID:Mt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Kt,batchingColor:Kt&&ot._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&ot.instanceColor!==null,instancingMorph:Xt&&ot.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:xt===null?o.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Hr,alphaToCoverage:!!D.alphaToCoverage,map:Xe,matcap:Ve,envMap:de,envMapMode:de&&X.mapping,envMapCubeUVHeight:Y,aoMap:F,lightMap:Rn,bumpMap:ce,normalMap:me,displacementMap:y&&Wt,emissiveMap:Le,normalMapObjectSpace:me&&D.normalMapType===JM,normalMapTangentSpace:me&&D.normalMapType===_v,metalnessMap:kt,roughnessMap:L,anisotropy:b,anisotropyMap:wt,clearcoat:at,clearcoatMap:It,clearcoatNormalMap:ge,clearcoatRoughnessMap:At,dispersion:ht,iridescence:Et,iridescenceMap:Bt,iridescenceThicknessMap:Zt,sheen:mt,sheenColorMap:Vt,sheenRoughnessMap:Ot,specularMap:Jt,specularColorMap:ae,specularIntensityMap:ze,transmission:Gt,transmissionMap:W,thicknessMap:Rt,gradientMap:ct,opaque:D.transparent===!1&&D.blending===Ur&&D.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ct,alphaHash:Dt,combine:D.combine,mapUv:Xe&&R(D.map.channel),aoMapUv:F&&R(D.aoMap.channel),lightMapUv:Rn&&R(D.lightMap.channel),bumpMapUv:ce&&R(D.bumpMap.channel),normalMapUv:me&&R(D.normalMap.channel),displacementMapUv:Wt&&R(D.displacementMap.channel),emissiveMapUv:Le&&R(D.emissiveMap.channel),metalnessMapUv:kt&&R(D.metalnessMap.channel),roughnessMapUv:L&&R(D.roughnessMap.channel),anisotropyMapUv:wt&&R(D.anisotropyMap.channel),clearcoatMapUv:It&&R(D.clearcoatMap.channel),clearcoatNormalMapUv:ge&&R(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&R(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&R(D.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&R(D.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&R(D.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&R(D.sheenRoughnessMap.channel),specularMapUv:Jt&&R(D.specularMap.channel),specularColorMapUv:ae&&R(D.specularColorMap.channel),specularIntensityMapUv:ze&&R(D.specularIntensityMap.channel),transmissionMapUv:W&&R(D.transmissionMap.channel),thicknessMapUv:Rt&&R(D.thicknessMap.channel),alphaMapUv:vt&&R(D.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(me||b),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:ot.isPoints===!0&&!!et.attributes.uv&&(Xe||vt),fog:!!_t,useFog:D.fog===!0,fogExp2:!!_t&&_t.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:zt,skinning:ot.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:nt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Xe&&D.map.isVideoTexture===!0&&we.getTransfer(D.map.colorSpace)===He,decodeVideoTextureEmissive:Le&&D.emissiveMap.isVideoTexture===!0&&we.getTransfer(D.emissiveMap.colorSpace)===He,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ii,flipSided:D.side===qn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:$t&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&D.extensions.multiDraw===!0||Kt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return dn.vertexUv1s=p.has(1),dn.vertexUv2s=p.has(2),dn.vertexUv3s=p.has(3),p.clear(),dn}function v(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const V in D.defines)C.push(V),C.push(D.defines[V]);return D.isRawShaderMaterial===!1&&(I(C,D),O(C,D),C.push(o.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function I(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function O(D,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),D.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),D.push(h.mask)}function w(D){const C=T[D.type];let V;if(C){const ut=Pi[C];V=w1.clone(ut.uniforms)}else V=D.uniforms;return V}function Q(D,C){let V;for(let ut=0,ot=g.length;ut<ot;ut++){const _t=g[ut];if(_t.cacheKey===C){V=_t,++V.usedTimes;break}}return V===void 0&&(V=new a2(o,C,D,c),g.push(V)),V}function H(D){if(--D.usedTimes===0){const C=g.indexOf(D);g[C]=g[g.length-1],g.pop(),D.destroy()}}function z(D){m.remove(D)}function K(){m.dispose()}return{getParameters:S,getProgramCacheKey:v,getUniforms:w,acquireProgram:Q,releaseProgram:H,releaseShaderCache:z,programs:g,dispose:K}}function c2(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,m){o.get(d)[h]=m}function c(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function u2(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function J_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function $_(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function d(x,y,M,T,R,S){let v=o[t];return v===void 0?(v={id:x.id,object:x,geometry:y,material:M,groupOrder:T,renderOrder:x.renderOrder,z:R,group:S},o[t]=v):(v.id=x.id,v.object=x,v.geometry=y,v.material=M,v.groupOrder=T,v.renderOrder=x.renderOrder,v.z=R,v.group=S),t++,v}function h(x,y,M,T,R,S){const v=d(x,y,M,T,R,S);M.transmission>0?s.push(v):M.transparent===!0?l.push(v):i.push(v)}function m(x,y,M,T,R,S){const v=d(x,y,M,T,R,S);M.transmission>0?s.unshift(v):M.transparent===!0?l.unshift(v):i.unshift(v)}function p(x,y){i.length>1&&i.sort(x||u2),s.length>1&&s.sort(y||J_),l.length>1&&l.sort(y||J_)}function g(){for(let x=t,y=o.length;x<y;x++){const M=o[x];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:h,unshift:m,finish:g,sort:p}}function f2(){let o=new WeakMap;function t(s,l){const c=o.get(s);let d;return c===void 0?(d=new $_,o.set(s,[d])):l>=c.length?(d=new $_,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function d2(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new J,color:new ue};break;case"SpotLight":i={position:new J,direction:new J,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new J,color:new ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new J,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":i={color:new ue,position:new J,halfWidth:new J,halfHeight:new J};break}return o[t.id]=i,i}}}function h2(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let p2=0;function m2(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function g2(o){const t=new d2,i=h2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new J);const l=new J,c=new Ye,d=new Ye;function h(p){let g=0,x=0,y=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,T=0,R=0,S=0,v=0,I=0,O=0,w=0,Q=0,H=0,z=0;p.sort(m2);for(let D=0,C=p.length;D<C;D++){const V=p[D],ut=V.color,ot=V.intensity,_t=V.distance,et=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)g+=ut.r*ot,x+=ut.g*ot,y+=ut.b*ot;else if(V.isLightProbe){for(let U=0;U<9;U++)s.probe[U].addScaledVector(V.sh.coefficients[U],ot);z++}else if(V.isDirectionalLight){const U=t.get(V);if(U.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const X=V.shadow,Y=i.get(V);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,s.directionalShadow[M]=Y,s.directionalShadowMap[M]=et,s.directionalShadowMatrix[M]=V.shadow.matrix,I++}s.directional[M]=U,M++}else if(V.isSpotLight){const U=t.get(V);U.position.setFromMatrixPosition(V.matrixWorld),U.color.copy(ut).multiplyScalar(ot),U.distance=_t,U.coneCos=Math.cos(V.angle),U.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),U.decay=V.decay,s.spot[R]=U;const X=V.shadow;if(V.map&&(s.spotLightMap[Q]=V.map,Q++,X.updateMatrices(V),V.castShadow&&H++),s.spotLightMatrix[R]=X.matrix,V.castShadow){const Y=i.get(V);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,s.spotShadow[R]=Y,s.spotShadowMap[R]=et,w++}R++}else if(V.isRectAreaLight){const U=t.get(V);U.color.copy(ut).multiplyScalar(ot),U.halfWidth.set(V.width*.5,0,0),U.halfHeight.set(0,V.height*.5,0),s.rectArea[S]=U,S++}else if(V.isPointLight){const U=t.get(V);if(U.color.copy(V.color).multiplyScalar(V.intensity),U.distance=V.distance,U.decay=V.decay,V.castShadow){const X=V.shadow,Y=i.get(V);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,Y.shadowCameraNear=X.camera.near,Y.shadowCameraFar=X.camera.far,s.pointShadow[T]=Y,s.pointShadowMap[T]=et,s.pointShadowMatrix[T]=V.shadow.matrix,O++}s.point[T]=U,T++}else if(V.isHemisphereLight){const U=t.get(V);U.skyColor.copy(V.color).multiplyScalar(ot),U.groundColor.copy(V.groundColor).multiplyScalar(ot),s.hemi[v]=U,v++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=x,s.ambient[2]=y;const K=s.hash;(K.directionalLength!==M||K.pointLength!==T||K.spotLength!==R||K.rectAreaLength!==S||K.hemiLength!==v||K.numDirectionalShadows!==I||K.numPointShadows!==O||K.numSpotShadows!==w||K.numSpotMaps!==Q||K.numLightProbes!==z)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=S,s.point.length=T,s.hemi.length=v,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=w+Q-H,s.spotLightMap.length=Q,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=z,K.directionalLength=M,K.pointLength=T,K.spotLength=R,K.rectAreaLength=S,K.hemiLength=v,K.numDirectionalShadows=I,K.numPointShadows=O,K.numSpotShadows=w,K.numSpotMaps=Q,K.numLightProbes=z,s.version=p2++)}function m(p,g){let x=0,y=0,M=0,T=0,R=0;const S=g.matrixWorldInverse;for(let v=0,I=p.length;v<I;v++){const O=p[v];if(O.isDirectionalLight){const w=s.directional[x];w.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(S),x++}else if(O.isSpotLight){const w=s.spot[M];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(S),M++}else if(O.isRectAreaLight){const w=s.rectArea[T];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(S),d.identity(),c.copy(O.matrixWorld),c.premultiply(S),d.extractRotation(c),w.halfWidth.set(O.width*.5,0,0),w.halfHeight.set(0,O.height*.5,0),w.halfWidth.applyMatrix4(d),w.halfHeight.applyMatrix4(d),T++}else if(O.isPointLight){const w=s.point[y];w.position.setFromMatrixPosition(O.matrixWorld),w.position.applyMatrix4(S),y++}else if(O.isHemisphereLight){const w=s.hemi[R];w.direction.setFromMatrixPosition(O.matrixWorld),w.direction.transformDirection(S),R++}}}return{setup:h,setupView:m,state:s}}function tv(o){const t=new g2(o),i=[],s=[];function l(g){p.camera=g,i.length=0,s.length=0}function c(g){i.push(g)}function d(g){s.push(g)}function h(){t.setup(i)}function m(g){t.setupView(i,g)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:h,setupLightsView:m,pushLight:c,pushShadow:d}}function _2(o){let t=new WeakMap;function i(l,c=0){const d=t.get(l);let h;return d===void 0?(h=new tv(o),t.set(l,[h])):c>=d.length?(h=new tv(o),d.push(h)):h=d[c],h}function s(){t=new WeakMap}return{get:i,dispose:s}}const v2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x2=`uniform sampler2D shadow_pass;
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
}`;function y2(o,t,i){let s=new $h;const l=new fe,c=new fe,d=new nn,h=new G1({depthPacking:QM}),m=new V1,p={},g=i.maxTextureSize,x={[qa]:qn,[qn]:qa,[Ii]:Ii},y=new Ya({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:v2,fragmentShader:x2}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const T=new In;T.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new gi(T,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=av;let v=this.type;this.render=function(H,z,K){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||H.length===0)return;const D=o.getRenderTarget(),C=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),ut=o.state;ut.setBlending(Xa),ut.buffers.color.setClear(1,1,1,1),ut.buffers.depth.setTest(!0),ut.setScissorTest(!1);const ot=v!==ca&&this.type===ca,_t=v===ca&&this.type!==ca;for(let et=0,U=H.length;et<U;et++){const X=H[et],Y=X.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;l.copy(Y.mapSize);const yt=Y.getFrameExtents();if(l.multiply(yt),c.copy(Y.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/yt.x),l.x=c.x*yt.x,Y.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/yt.y),l.y=c.y*yt.y,Y.mapSize.y=c.y)),Y.map===null||ot===!0||_t===!0){const N=this.type!==ca?{minFilter:Ci,magFilter:Ci}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Us(l.x,l.y,N),Y.map.texture.name=X.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const bt=Y.getViewportCount();for(let N=0;N<bt;N++){const nt=Y.getViewport(N);d.set(c.x*nt.x,c.y*nt.y,c.x*nt.z,c.y*nt.w),ut.viewport(d),Y.updateMatrices(X,N),s=Y.getFrustum(),w(z,K,Y.camera,X,this.type)}Y.isPointLightShadow!==!0&&this.type===ca&&I(Y,K),Y.needsUpdate=!1}v=this.type,S.needsUpdate=!1,o.setRenderTarget(D,C,V)};function I(H,z){const K=t.update(R);y.defines.VSM_SAMPLES!==H.blurSamples&&(y.defines.VSM_SAMPLES=H.blurSamples,M.defines.VSM_SAMPLES=H.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new Us(l.x,l.y)),y.uniforms.shadow_pass.value=H.map.texture,y.uniforms.resolution.value=H.mapSize,y.uniforms.radius.value=H.radius,o.setRenderTarget(H.mapPass),o.clear(),o.renderBufferDirect(z,null,K,y,R,null),M.uniforms.shadow_pass.value=H.mapPass.texture,M.uniforms.resolution.value=H.mapSize,M.uniforms.radius.value=H.radius,o.setRenderTarget(H.map),o.clear(),o.renderBufferDirect(z,null,K,M,R,null)}function O(H,z,K,D){let C=null;const V=K.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(V!==void 0)C=V;else if(C=K.isPointLight===!0?m:h,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const ut=C.uuid,ot=z.uuid;let _t=p[ut];_t===void 0&&(_t={},p[ut]=_t);let et=_t[ot];et===void 0&&(et=C.clone(),_t[ot]=et,z.addEventListener("dispose",Q)),C=et}if(C.visible=z.visible,C.wireframe=z.wireframe,D===ca?C.side=z.shadowSide!==null?z.shadowSide:z.side:C.side=z.shadowSide!==null?z.shadowSide:x[z.side],C.alphaMap=z.alphaMap,C.alphaTest=z.alphaTest,C.map=z.map,C.clipShadows=z.clipShadows,C.clippingPlanes=z.clippingPlanes,C.clipIntersection=z.clipIntersection,C.displacementMap=z.displacementMap,C.displacementScale=z.displacementScale,C.displacementBias=z.displacementBias,C.wireframeLinewidth=z.wireframeLinewidth,C.linewidth=z.linewidth,K.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ut=o.properties.get(C);ut.light=K}return C}function w(H,z,K,D,C){if(H.visible===!1)return;if(H.layers.test(z.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&C===ca)&&(!H.frustumCulled||s.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,H.matrixWorld);const ot=t.update(H),_t=H.material;if(Array.isArray(_t)){const et=ot.groups;for(let U=0,X=et.length;U<X;U++){const Y=et[U],yt=_t[Y.materialIndex];if(yt&&yt.visible){const bt=O(H,yt,D,C);H.onBeforeShadow(o,H,z,K,ot,bt,Y),o.renderBufferDirect(K,null,ot,bt,H,Y),H.onAfterShadow(o,H,z,K,ot,bt,Y)}}}else if(_t.visible){const et=O(H,_t,D,C);H.onBeforeShadow(o,H,z,K,ot,et,null),o.renderBufferDirect(K,null,ot,et,H,null),H.onAfterShadow(o,H,z,K,ot,et,null)}}const ut=H.children;for(let ot=0,_t=ut.length;ot<_t;ot++)w(ut[ot],z,K,D,C)}function Q(H){H.target.removeEventListener("dispose",Q);for(const K in p){const D=p[K],C=H.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const S2={[Jd]:$d,[th]:ih,[eh]:ah,[zr]:nh,[$d]:Jd,[ih]:th,[ah]:eh,[nh]:zr};function M2(o,t){function i(){let W=!1;const Rt=new nn;let ct=null;const vt=new nn(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!W&&(o.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){W=Ct},setClear:function(Ct,Dt,$t,Ze,dn){dn===!0&&(Ct*=Ze,Dt*=Ze,$t*=Ze),Rt.set(Ct,Dt,$t,Ze),vt.equals(Rt)===!1&&(o.clearColor(Ct,Dt,$t,Ze),vt.copy(Rt))},reset:function(){W=!1,ct=null,vt.set(-1,0,0,0)}}}function s(){let W=!1,Rt=!1,ct=null,vt=null,Ct=null;return{setReversed:function(Dt){if(Rt!==Dt){const $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Ze=Ct;Ct=null,this.setClear(Ze)}Rt=Dt},getReversed:function(){return Rt},setTest:function(Dt){Dt?xt(o.DEPTH_TEST):zt(o.DEPTH_TEST)},setMask:function(Dt){ct!==Dt&&!W&&(o.depthMask(Dt),ct=Dt)},setFunc:function(Dt){if(Rt&&(Dt=S2[Dt]),vt!==Dt){switch(Dt){case Jd:o.depthFunc(o.NEVER);break;case $d:o.depthFunc(o.ALWAYS);break;case th:o.depthFunc(o.LESS);break;case zr:o.depthFunc(o.LEQUAL);break;case eh:o.depthFunc(o.EQUAL);break;case nh:o.depthFunc(o.GEQUAL);break;case ih:o.depthFunc(o.GREATER);break;case ah:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=Dt}},setLocked:function(Dt){W=Dt},setClear:function(Dt){Ct!==Dt&&(Rt&&(Dt=1-Dt),o.clearDepth(Dt),Ct=Dt)},reset:function(){W=!1,ct=null,vt=null,Ct=null,Rt=!1}}}function l(){let W=!1,Rt=null,ct=null,vt=null,Ct=null,Dt=null,$t=null,Ze=null,dn=null;return{setTest:function(be){W||(be?xt(o.STENCIL_TEST):zt(o.STENCIL_TEST))},setMask:function(be){Rt!==be&&!W&&(o.stencilMask(be),Rt=be)},setFunc:function(be,yn,_i){(ct!==be||vt!==yn||Ct!==_i)&&(o.stencilFunc(be,yn,_i),ct=be,vt=yn,Ct=_i)},setOp:function(be,yn,_i){(Dt!==be||$t!==yn||Ze!==_i)&&(o.stencilOp(be,yn,_i),Dt=be,$t=yn,Ze=_i)},setLocked:function(be){W=be},setClear:function(be){dn!==be&&(o.clearStencil(be),dn=be)},reset:function(){W=!1,Rt=null,ct=null,vt=null,Ct=null,Dt=null,$t=null,Ze=null,dn=null}}}const c=new i,d=new s,h=new l,m=new WeakMap,p=new WeakMap;let g={},x={},y=new WeakMap,M=[],T=null,R=!1,S=null,v=null,I=null,O=null,w=null,Q=null,H=null,z=new ue(0,0,0),K=0,D=!1,C=null,V=null,ut=null,ot=null,_t=null;const et=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,X=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),U=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),U=X>=2);let yt=null,bt={};const N=o.getParameter(o.SCISSOR_BOX),nt=o.getParameter(o.VIEWPORT),St=new nn().fromArray(N),q=new nn().fromArray(nt);function dt(W,Rt,ct,vt){const Ct=new Uint8Array(4),Dt=o.createTexture();o.bindTexture(W,Dt),o.texParameteri(W,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(W,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let $t=0;$t<ct;$t++)W===o.TEXTURE_3D||W===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(Rt+$t,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Dt}const Mt={};Mt[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),Mt[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Mt[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),xt(o.DEPTH_TEST),d.setFunc(zr),ce(!1),me(Q0),xt(o.CULL_FACE),F(Xa);function xt(W){g[W]!==!0&&(o.enable(W),g[W]=!0)}function zt(W){g[W]!==!1&&(o.disable(W),g[W]=!1)}function Xt(W,Rt){return x[W]!==Rt?(o.bindFramebuffer(W,Rt),x[W]=Rt,W===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=Rt),W===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Kt(W,Rt){let ct=M,vt=!1;if(W){ct=y.get(Rt),ct===void 0&&(ct=[],y.set(Rt,ct));const Ct=W.textures;if(ct.length!==Ct.length||ct[0]!==o.COLOR_ATTACHMENT0){for(let Dt=0,$t=Ct.length;Dt<$t;Dt++)ct[Dt]=o.COLOR_ATTACHMENT0+Dt;ct.length=Ct.length,vt=!0}}else ct[0]!==o.BACK&&(ct[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ct)}function Xe(W){return T!==W?(o.useProgram(W),T=W,!0):!1}const Ve={[As]:o.FUNC_ADD,[bM]:o.FUNC_SUBTRACT,[TM]:o.FUNC_REVERSE_SUBTRACT};Ve[AM]=o.MIN,Ve[RM]=o.MAX;const de={[CM]:o.ZERO,[wM]:o.ONE,[DM]:o.SRC_COLOR,[Kd]:o.SRC_ALPHA,[PM]:o.SRC_ALPHA_SATURATE,[OM]:o.DST_COLOR,[LM]:o.DST_ALPHA,[UM]:o.ONE_MINUS_SRC_COLOR,[Qd]:o.ONE_MINUS_SRC_ALPHA,[zM]:o.ONE_MINUS_DST_COLOR,[NM]:o.ONE_MINUS_DST_ALPHA,[IM]:o.CONSTANT_COLOR,[BM]:o.ONE_MINUS_CONSTANT_COLOR,[FM]:o.CONSTANT_ALPHA,[HM]:o.ONE_MINUS_CONSTANT_ALPHA};function F(W,Rt,ct,vt,Ct,Dt,$t,Ze,dn,be){if(W===Xa){R===!0&&(zt(o.BLEND),R=!1);return}if(R===!1&&(xt(o.BLEND),R=!0),W!==EM){if(W!==S||be!==D){if((v!==As||w!==As)&&(o.blendEquation(o.FUNC_ADD),v=As,w=As),be)switch(W){case Ur:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case J0:o.blendFunc(o.ONE,o.ONE);break;case $0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case t_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ur:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case J0:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case $0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case t_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}I=null,O=null,Q=null,H=null,z.set(0,0,0),K=0,S=W,D=be}return}Ct=Ct||Rt,Dt=Dt||ct,$t=$t||vt,(Rt!==v||Ct!==w)&&(o.blendEquationSeparate(Ve[Rt],Ve[Ct]),v=Rt,w=Ct),(ct!==I||vt!==O||Dt!==Q||$t!==H)&&(o.blendFuncSeparate(de[ct],de[vt],de[Dt],de[$t]),I=ct,O=vt,Q=Dt,H=$t),(Ze.equals(z)===!1||dn!==K)&&(o.blendColor(Ze.r,Ze.g,Ze.b,dn),z.copy(Ze),K=dn),S=W,D=!1}function Rn(W,Rt){W.side===Ii?zt(o.CULL_FACE):xt(o.CULL_FACE);let ct=W.side===qn;Rt&&(ct=!ct),ce(ct),W.blending===Ur&&W.transparent===!1?F(Xa):F(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),d.setFunc(W.depthFunc),d.setTest(W.depthTest),d.setMask(W.depthWrite),c.setMask(W.colorWrite);const vt=W.stencilWrite;h.setTest(vt),vt&&(h.setMask(W.stencilWriteMask),h.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),h.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Le(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?xt(o.SAMPLE_ALPHA_TO_COVERAGE):zt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ce(W){C!==W&&(W?o.frontFace(o.CW):o.frontFace(o.CCW),C=W)}function me(W){W!==yM?(xt(o.CULL_FACE),W!==V&&(W===Q0?o.cullFace(o.BACK):W===SM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):zt(o.CULL_FACE),V=W}function Wt(W){W!==ut&&(U&&o.lineWidth(W),ut=W)}function Le(W,Rt,ct){W?(xt(o.POLYGON_OFFSET_FILL),(ot!==Rt||_t!==ct)&&(o.polygonOffset(Rt,ct),ot=Rt,_t=ct)):zt(o.POLYGON_OFFSET_FILL)}function kt(W){W?xt(o.SCISSOR_TEST):zt(o.SCISSOR_TEST)}function L(W){W===void 0&&(W=o.TEXTURE0+et-1),yt!==W&&(o.activeTexture(W),yt=W)}function b(W,Rt,ct){ct===void 0&&(yt===null?ct=o.TEXTURE0+et-1:ct=yt);let vt=bt[ct];vt===void 0&&(vt={type:void 0,texture:void 0},bt[ct]=vt),(vt.type!==W||vt.texture!==Rt)&&(yt!==ct&&(o.activeTexture(ct),yt=ct),o.bindTexture(W,Rt||Mt[W]),vt.type=W,vt.texture=Rt)}function at(){const W=bt[yt];W!==void 0&&W.type!==void 0&&(o.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ht(){try{o.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(){try{o.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function mt(){try{o.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Gt(){try{o.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function wt(){try{o.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(){try{o.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{o.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function At(){try{o.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Bt(){try{o.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Zt(){try{o.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Vt(W){St.equals(W)===!1&&(o.scissor(W.x,W.y,W.z,W.w),St.copy(W))}function Ot(W){q.equals(W)===!1&&(o.viewport(W.x,W.y,W.z,W.w),q.copy(W))}function Jt(W,Rt){let ct=p.get(Rt);ct===void 0&&(ct=new WeakMap,p.set(Rt,ct));let vt=ct.get(W);vt===void 0&&(vt=o.getUniformBlockIndex(Rt,W.name),ct.set(W,vt))}function ae(W,Rt){const vt=p.get(Rt).get(W);m.get(Rt)!==vt&&(o.uniformBlockBinding(Rt,vt,W.__bindingPointIndex),m.set(Rt,vt))}function ze(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},yt=null,bt={},x={},y=new WeakMap,M=[],T=null,R=!1,S=null,v=null,I=null,O=null,w=null,Q=null,H=null,z=new ue(0,0,0),K=0,D=!1,C=null,V=null,ut=null,ot=null,_t=null,St.set(0,0,o.canvas.width,o.canvas.height),q.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:xt,disable:zt,bindFramebuffer:Xt,drawBuffers:Kt,useProgram:Xe,setBlending:F,setMaterial:Rn,setFlipSided:ce,setCullFace:me,setLineWidth:Wt,setPolygonOffset:Le,setScissorTest:kt,activeTexture:L,bindTexture:b,unbindTexture:at,compressedTexImage2D:ht,compressedTexImage3D:Et,texImage2D:Bt,texImage3D:Zt,updateUBOMapping:Jt,uniformBlockBinding:ae,texStorage2D:ge,texStorage3D:At,texSubImage2D:mt,texSubImage3D:Gt,compressedTexSubImage2D:wt,compressedTexSubImage3D:It,scissor:Vt,viewport:Ot,reset:ze}}function E2(o,t,i,s,l,c,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new fe,g=new WeakMap;let x;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(L,b){return M?new OffscreenCanvas(L,b):Yc("canvas")}function R(L,b,at){let ht=1;const Et=kt(L);if((Et.width>at||Et.height>at)&&(ht=at/Math.max(Et.width,Et.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const mt=Math.floor(ht*Et.width),Gt=Math.floor(ht*Et.height);x===void 0&&(x=T(mt,Gt));const wt=b?T(mt,Gt):x;return wt.width=mt,wt.height=Gt,wt.getContext("2d").drawImage(L,0,0,mt,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+mt+"x"+Gt+")."),wt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),L;return L}function S(L){return L.generateMipmaps}function v(L){o.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(L,b,at,ht,Et=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt=b;if(b===o.RED&&(at===o.FLOAT&&(mt=o.R32F),at===o.HALF_FLOAT&&(mt=o.R16F),at===o.UNSIGNED_BYTE&&(mt=o.R8)),b===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.R8UI),at===o.UNSIGNED_SHORT&&(mt=o.R16UI),at===o.UNSIGNED_INT&&(mt=o.R32UI),at===o.BYTE&&(mt=o.R8I),at===o.SHORT&&(mt=o.R16I),at===o.INT&&(mt=o.R32I)),b===o.RG&&(at===o.FLOAT&&(mt=o.RG32F),at===o.HALF_FLOAT&&(mt=o.RG16F),at===o.UNSIGNED_BYTE&&(mt=o.RG8)),b===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RG8UI),at===o.UNSIGNED_SHORT&&(mt=o.RG16UI),at===o.UNSIGNED_INT&&(mt=o.RG32UI),at===o.BYTE&&(mt=o.RG8I),at===o.SHORT&&(mt=o.RG16I),at===o.INT&&(mt=o.RG32I)),b===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),at===o.UNSIGNED_INT&&(mt=o.RGB32UI),at===o.BYTE&&(mt=o.RGB8I),at===o.SHORT&&(mt=o.RGB16I),at===o.INT&&(mt=o.RGB32I)),b===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),at===o.UNSIGNED_INT&&(mt=o.RGBA32UI),at===o.BYTE&&(mt=o.RGBA8I),at===o.SHORT&&(mt=o.RGBA16I),at===o.INT&&(mt=o.RGBA32I)),b===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),b===o.RGBA){const Gt=Et?jc:we.getTransfer(ht);at===o.FLOAT&&(mt=o.RGBA32F),at===o.HALF_FLOAT&&(mt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(mt=Gt===He?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function w(L,b){let at;return L?b===null||b===Ds||b===Br?at=o.DEPTH24_STENCIL8:b===ua?at=o.DEPTH32F_STENCIL8:b===Yo&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ds||b===Br?at=o.DEPTH_COMPONENT24:b===ua?at=o.DEPTH_COMPONENT32F:b===Yo&&(at=o.DEPTH_COMPONENT16),at}function Q(L,b){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ci&&L.minFilter!==Ai?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function H(L){const b=L.target;b.removeEventListener("dispose",H),K(b),b.isVideoTexture&&g.delete(b)}function z(L){const b=L.target;b.removeEventListener("dispose",z),C(b)}function K(L){const b=s.get(L);if(b.__webglInit===void 0)return;const at=L.source,ht=y.get(at);if(ht){const Et=ht[b.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&D(L),Object.keys(ht).length===0&&y.delete(at)}s.remove(L)}function D(L){const b=s.get(L);o.deleteTexture(b.__webglTexture);const at=L.source,ht=y.get(at);delete ht[b.__cacheKey],d.memory.textures--}function C(L){const b=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(b.__webglFramebuffer[ht]))for(let Et=0;Et<b.__webglFramebuffer[ht].length;Et++)o.deleteFramebuffer(b.__webglFramebuffer[ht][Et]);else o.deleteFramebuffer(b.__webglFramebuffer[ht]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[ht])}else{if(Array.isArray(b.__webglFramebuffer))for(let ht=0;ht<b.__webglFramebuffer.length;ht++)o.deleteFramebuffer(b.__webglFramebuffer[ht]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ht=0;ht<b.__webglColorRenderbuffer.length;ht++)b.__webglColorRenderbuffer[ht]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[ht]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const at=L.textures;for(let ht=0,Et=at.length;ht<Et;ht++){const mt=s.get(at[ht]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),d.memory.textures--),s.remove(at[ht])}s.remove(L)}let V=0;function ut(){V=0}function ot(){const L=V;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),V+=1,L}function _t(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function et(L,b){const at=s.get(L);if(L.isVideoTexture&&Wt(L),L.isRenderTargetTexture===!1&&L.version>0&&at.__version!==L.version){const ht=L.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(at,L,b);return}}i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+b)}function U(L,b){const at=s.get(L);if(L.version>0&&at.__version!==L.version){q(at,L,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+b)}function X(L,b){const at=s.get(L);if(L.version>0&&at.__version!==L.version){q(at,L,b);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+b)}function Y(L,b){const at=s.get(L);if(L.version>0&&at.__version!==L.version){dt(at,L,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+b)}const yt={[oh]:o.REPEAT,[Cs]:o.CLAMP_TO_EDGE,[lh]:o.MIRRORED_REPEAT},bt={[Ci]:o.NEAREST,[ZM]:o.NEAREST_MIPMAP_NEAREST,[fc]:o.NEAREST_MIPMAP_LINEAR,[Ai]:o.LINEAR,[pd]:o.LINEAR_MIPMAP_NEAREST,[ws]:o.LINEAR_MIPMAP_LINEAR},N={[$M]:o.NEVER,[s1]:o.ALWAYS,[t1]:o.LESS,[vv]:o.LEQUAL,[e1]:o.EQUAL,[a1]:o.GEQUAL,[n1]:o.GREATER,[i1]:o.NOTEQUAL};function nt(L,b){if(b.type===ua&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ai||b.magFilter===pd||b.magFilter===fc||b.magFilter===ws||b.minFilter===Ai||b.minFilter===pd||b.minFilter===fc||b.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,yt[b.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,yt[b.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,yt[b.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,bt[b.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,bt[b.minFilter]),b.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,N[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ci||b.minFilter!==fc&&b.minFilter!==ws||b.type===ua&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const at=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function St(L,b){let at=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",H));const ht=b.source;let Et=y.get(ht);Et===void 0&&(Et={},y.set(ht,Et));const mt=_t(b);if(mt!==L.__cacheKey){Et[mt]===void 0&&(Et[mt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,at=!0),Et[mt].usedTimes++;const Gt=Et[L.__cacheKey];Gt!==void 0&&(Et[L.__cacheKey].usedTimes--,Gt.usedTimes===0&&D(b)),L.__cacheKey=mt,L.__webglTexture=Et[mt].texture}return at}function q(L,b,at){let ht=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=o.TEXTURE_3D);const Et=St(L,b),mt=b.source;i.bindTexture(ht,L.__webglTexture,o.TEXTURE0+at);const Gt=s.get(mt);if(mt.version!==Gt.__version||Et===!0){i.activeTexture(o.TEXTURE0+at);const wt=we.getPrimaries(we.workingColorSpace),It=b.colorSpace===ka?null:we.getPrimaries(b.colorSpace),ge=b.colorSpace===ka||wt===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let At=R(b.image,!1,l.maxTextureSize);At=Le(b,At);const Bt=c.convert(b.format,b.colorSpace),Zt=c.convert(b.type);let Vt=O(b.internalFormat,Bt,Zt,b.colorSpace,b.isVideoTexture);nt(ht,b);let Ot;const Jt=b.mipmaps,ae=b.isVideoTexture!==!0,ze=Gt.__version===void 0||Et===!0,W=mt.dataReady,Rt=Q(b,At);if(b.isDepthTexture)Vt=w(b.format===Fr,b.type),ze&&(ae?i.texStorage2D(o.TEXTURE_2D,1,Vt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,Vt,At.width,At.height,0,Bt,Zt,null));else if(b.isDataTexture)if(Jt.length>0){ae&&ze&&i.texStorage2D(o.TEXTURE_2D,Rt,Vt,Jt[0].width,Jt[0].height);for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],ae?W&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Bt,Zt,Ot.data):i.texImage2D(o.TEXTURE_2D,ct,Vt,Ot.width,Ot.height,0,Bt,Zt,Ot.data);b.generateMipmaps=!1}else ae?(ze&&i.texStorage2D(o.TEXTURE_2D,Rt,Vt,At.width,At.height),W&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,Bt,Zt,At.data)):i.texImage2D(o.TEXTURE_2D,0,Vt,At.width,At.height,0,Bt,Zt,At.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ae&&ze&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Vt,Jt[0].width,Jt[0].height,At.depth);for(let ct=0,vt=Jt.length;ct<vt;ct++)if(Ot=Jt[ct],b.format!==Ri)if(Bt!==null)if(ae){if(W)if(b.layerUpdates.size>0){const Ct=D_(Ot.width,Ot.height,b.format,b.type);for(const Dt of b.layerUpdates){const $t=Ot.data.subarray(Dt*Ct/Ot.data.BYTES_PER_ELEMENT,(Dt+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,Dt,Ot.width,Ot.height,1,Bt,$t)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Bt,Ot.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ct,Vt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?W&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Bt,Zt,Ot.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ct,Vt,Ot.width,Ot.height,At.depth,0,Bt,Zt,Ot.data)}else{ae&&ze&&i.texStorage2D(o.TEXTURE_2D,Rt,Vt,Jt[0].width,Jt[0].height);for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],b.format!==Ri?Bt!==null?ae?W&&i.compressedTexSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Bt,Ot.data):i.compressedTexImage2D(o.TEXTURE_2D,ct,Vt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?W&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Bt,Zt,Ot.data):i.texImage2D(o.TEXTURE_2D,ct,Vt,Ot.width,Ot.height,0,Bt,Zt,Ot.data)}else if(b.isDataArrayTexture)if(ae){if(ze&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Vt,At.width,At.height,At.depth),W)if(b.layerUpdates.size>0){const ct=D_(At.width,At.height,b.format,b.type);for(const vt of b.layerUpdates){const Ct=At.data.subarray(vt*ct/At.data.BYTES_PER_ELEMENT,(vt+1)*ct/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,Bt,Zt,Ct)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Bt,Zt,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Vt,At.width,At.height,At.depth,0,Bt,Zt,At.data);else if(b.isData3DTexture)ae?(ze&&i.texStorage3D(o.TEXTURE_3D,Rt,Vt,At.width,At.height,At.depth),W&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Bt,Zt,At.data)):i.texImage3D(o.TEXTURE_3D,0,Vt,At.width,At.height,At.depth,0,Bt,Zt,At.data);else if(b.isFramebufferTexture){if(ze)if(ae)i.texStorage2D(o.TEXTURE_2D,Rt,Vt,At.width,At.height);else{let ct=At.width,vt=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(o.TEXTURE_2D,Ct,Vt,ct,vt,0,Bt,Zt,null),ct>>=1,vt>>=1}}else if(Jt.length>0){if(ae&&ze){const ct=kt(Jt[0]);i.texStorage2D(o.TEXTURE_2D,Rt,Vt,ct.width,ct.height)}for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],ae?W&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Bt,Zt,Ot):i.texImage2D(o.TEXTURE_2D,ct,Vt,Bt,Zt,Ot);b.generateMipmaps=!1}else if(ae){if(ze){const ct=kt(At);i.texStorage2D(o.TEXTURE_2D,Rt,Vt,ct.width,ct.height)}W&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Bt,Zt,At)}else i.texImage2D(o.TEXTURE_2D,0,Vt,Bt,Zt,At);S(b)&&v(ht),Gt.__version=mt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function dt(L,b,at){if(b.image.length!==6)return;const ht=St(L,b),Et=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+at);const mt=s.get(Et);if(Et.version!==mt.__version||ht===!0){i.activeTexture(o.TEXTURE0+at);const Gt=we.getPrimaries(we.workingColorSpace),wt=b.colorSpace===ka?null:we.getPrimaries(b.colorSpace),It=b.colorSpace===ka||Gt===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const ge=b.isCompressedTexture||b.image[0].isCompressedTexture,At=b.image[0]&&b.image[0].isDataTexture,Bt=[];for(let vt=0;vt<6;vt++)!ge&&!At?Bt[vt]=R(b.image[vt],!0,l.maxCubemapSize):Bt[vt]=At?b.image[vt].image:b.image[vt],Bt[vt]=Le(b,Bt[vt]);const Zt=Bt[0],Vt=c.convert(b.format,b.colorSpace),Ot=c.convert(b.type),Jt=O(b.internalFormat,Vt,Ot,b.colorSpace),ae=b.isVideoTexture!==!0,ze=mt.__version===void 0||ht===!0,W=Et.dataReady;let Rt=Q(b,Zt);nt(o.TEXTURE_CUBE_MAP,b);let ct;if(ge){ae&&ze&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,Zt.width,Zt.height);for(let vt=0;vt<6;vt++){ct=Bt[vt].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const Dt=ct[Ct];b.format!==Ri?Vt!==null?ae?W&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Dt.width,Dt.height,Vt,Dt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Dt.width,Dt.height,Vt,Ot,Dt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Dt.width,Dt.height,0,Vt,Ot,Dt.data)}}}else{if(ct=b.mipmaps,ae&&ze){ct.length>0&&Rt++;const vt=kt(Bt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,Jt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){ae?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Bt[vt].width,Bt[vt].height,Vt,Ot,Bt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,Bt[vt].width,Bt[vt].height,0,Vt,Ot,Bt[vt].data);for(let Ct=0;Ct<ct.length;Ct++){const $t=ct[Ct].image[vt].image;ae?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,$t.width,$t.height,Vt,Ot,$t.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,$t.width,$t.height,0,Vt,Ot,$t.data)}}else{ae?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Vt,Ot,Bt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,Vt,Ot,Bt[vt]);for(let Ct=0;Ct<ct.length;Ct++){const Dt=ct[Ct];ae?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,Vt,Ot,Dt.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,Vt,Ot,Dt.image[vt])}}}S(b)&&v(o.TEXTURE_CUBE_MAP),mt.__version=Et.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Mt(L,b,at,ht,Et,mt){const Gt=c.convert(at.format,at.colorSpace),wt=c.convert(at.type),It=O(at.internalFormat,Gt,wt,at.colorSpace),ge=s.get(b),At=s.get(at);if(At.__renderTarget=b,!ge.__hasExternalTextures){const Bt=Math.max(1,b.width>>mt),Zt=Math.max(1,b.height>>mt);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?i.texImage3D(Et,mt,It,Bt,Zt,b.depth,0,Gt,wt,null):i.texImage2D(Et,mt,It,Bt,Zt,0,Gt,wt,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),me(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,Et,At.__webglTexture,0,ce(b)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ht,Et,At.__webglTexture,mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function xt(L,b,at){if(o.bindRenderbuffer(o.RENDERBUFFER,L),b.depthBuffer){const ht=b.depthTexture,Et=ht&&ht.isDepthTexture?ht.type:null,mt=w(b.stencilBuffer,Et),Gt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=ce(b);me(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt,mt,b.width,b.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt,mt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,mt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Gt,o.RENDERBUFFER,L)}else{const ht=b.textures;for(let Et=0;Et<ht.length;Et++){const mt=ht[Et],Gt=c.convert(mt.format,mt.colorSpace),wt=c.convert(mt.type),It=O(mt.internalFormat,Gt,wt,mt.colorSpace),ge=ce(b);at&&me(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ge,It,b.width,b.height):me(b)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ge,It,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,It,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function zt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=s.get(b.depthTexture);ht.__renderTarget=b,(!ht.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),et(b.depthTexture,0);const Et=ht.__webglTexture,mt=ce(b);if(b.depthTexture.format===Lr)me(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(b.depthTexture.format===Fr)me(b)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function Xt(L){const b=s.get(L),at=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const ht=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){const Et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",Et)};ht.addEventListener("dispose",Et),b.__depthDisposeCallback=Et}b.__boundDepthTexture=ht}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");zt(b.__webglFramebuffer,L)}else if(at){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=o.createRenderbuffer(),xt(b.__webglDepthbuffer[ht],L,!1);else{const Et=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=b.__webglDepthbuffer[ht];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,mt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),xt(b.__webglDepthbuffer,L,!1);else{const ht=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Et),o.framebufferRenderbuffer(o.FRAMEBUFFER,ht,o.RENDERBUFFER,Et)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Kt(L,b,at){const ht=s.get(L);b!==void 0&&Mt(ht.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&Xt(L)}function Xe(L){const b=L.texture,at=s.get(L),ht=s.get(b);L.addEventListener("dispose",z);const Et=L.textures,mt=L.isWebGLCubeRenderTarget===!0,Gt=Et.length>1;if(Gt||(ht.__webglTexture===void 0&&(ht.__webglTexture=o.createTexture()),ht.__version=b.version,d.memory.textures++),mt){at.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0){at.__webglFramebuffer[wt]=[];for(let It=0;It<b.mipmaps.length;It++)at.__webglFramebuffer[wt][It]=o.createFramebuffer()}else at.__webglFramebuffer[wt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){at.__webglFramebuffer=[];for(let wt=0;wt<b.mipmaps.length;wt++)at.__webglFramebuffer[wt]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(Gt)for(let wt=0,It=Et.length;wt<It;wt++){const ge=s.get(Et[wt]);ge.__webglTexture===void 0&&(ge.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&me(L)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let wt=0;wt<Et.length;wt++){const It=Et[wt];at.__webglColorRenderbuffer[wt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[wt]);const ge=c.convert(It.format,It.colorSpace),At=c.convert(It.type),Bt=O(It.internalFormat,ge,At,It.colorSpace,L.isXRRenderTarget===!0),Zt=ce(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Zt,Bt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,at.__webglColorRenderbuffer[wt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),xt(at.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){i.bindTexture(o.TEXTURE_CUBE_MAP,ht.__webglTexture),nt(o.TEXTURE_CUBE_MAP,b);for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)Mt(at.__webglFramebuffer[wt][It],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,It);else Mt(at.__webglFramebuffer[wt],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);S(b)&&v(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Gt){for(let wt=0,It=Et.length;wt<It;wt++){const ge=Et[wt],At=s.get(ge);i.bindTexture(o.TEXTURE_2D,At.__webglTexture),nt(o.TEXTURE_2D,ge),Mt(at.__webglFramebuffer,L,ge,o.COLOR_ATTACHMENT0+wt,o.TEXTURE_2D,0),S(ge)&&v(o.TEXTURE_2D)}i.unbindTexture()}else{let wt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(wt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(wt,ht.__webglTexture),nt(wt,b),b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)Mt(at.__webglFramebuffer[It],L,b,o.COLOR_ATTACHMENT0,wt,It);else Mt(at.__webglFramebuffer,L,b,o.COLOR_ATTACHMENT0,wt,0);S(b)&&v(wt),i.unbindTexture()}L.depthBuffer&&Xt(L)}function Ve(L){const b=L.textures;for(let at=0,ht=b.length;at<ht;at++){const Et=b[at];if(S(Et)){const mt=I(L),Gt=s.get(Et).__webglTexture;i.bindTexture(mt,Gt),v(mt),i.unbindTexture()}}}const de=[],F=[];function Rn(L){if(L.samples>0){if(me(L)===!1){const b=L.textures,at=L.width,ht=L.height;let Et=o.COLOR_BUFFER_BIT;const mt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Gt=s.get(L),wt=b.length>1;if(wt)for(let It=0;It<b.length;It++)i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let It=0;It<b.length;It++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),wt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[It]);const ge=s.get(b[It]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ge,0)}o.blitFramebuffer(0,0,at,ht,0,0,at,ht,Et,o.NEAREST),m===!0&&(de.length=0,F.length=0,de.push(o.COLOR_ATTACHMENT0+It),L.depthBuffer&&L.resolveDepthBuffer===!1&&(de.push(mt),F.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,F)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,de))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),wt)for(let It=0;It<b.length;It++){i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[It]);const ge=s.get(b[It]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,ge,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&m){const b=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function ce(L){return Math.min(l.maxSamples,L.samples)}function me(L){const b=s.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Wt(L){const b=d.render.frame;g.get(L)!==b&&(g.set(L,b),L.update())}function Le(L,b){const at=L.colorSpace,ht=L.format,Et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||at!==Hr&&at!==ka&&(we.getTransfer(at)===He?(ht!==Ri||Et!==ha)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),b}function kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=ot,this.resetTextureUnits=ut,this.setTexture2D=et,this.setTexture2DArray=U,this.setTexture3D=X,this.setTextureCube=Y,this.rebindTextures=Kt,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Rn,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=me}function b2(o,t){function i(s,l=ka){let c;const d=we.getTransfer(l);if(s===ha)return o.UNSIGNED_BYTE;if(s===Xh)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Wh)return o.UNSIGNED_SHORT_5_5_5_1;if(s===cv)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===ov)return o.BYTE;if(s===lv)return o.SHORT;if(s===Yo)return o.UNSIGNED_SHORT;if(s===kh)return o.INT;if(s===Ds)return o.UNSIGNED_INT;if(s===ua)return o.FLOAT;if(s===Zo)return o.HALF_FLOAT;if(s===uv)return o.ALPHA;if(s===fv)return o.RGB;if(s===Ri)return o.RGBA;if(s===dv)return o.LUMINANCE;if(s===hv)return o.LUMINANCE_ALPHA;if(s===Lr)return o.DEPTH_COMPONENT;if(s===Fr)return o.DEPTH_STENCIL;if(s===pv)return o.RED;if(s===jh)return o.RED_INTEGER;if(s===mv)return o.RG;if(s===qh)return o.RG_INTEGER;if(s===Yh)return o.RGBA_INTEGER;if(s===Fc||s===Hc||s===Gc||s===Vc)if(d===He)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Fc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Hc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Gc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Vc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Fc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Hc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Gc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Vc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ch||s===uh||s===fh||s===dh)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===ch)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===uh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===fh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===dh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===hh||s===ph||s===mh)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===hh||s===ph)return d===He?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===mh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===gh||s===_h||s===vh||s===xh||s===yh||s===Sh||s===Mh||s===Eh||s===bh||s===Th||s===Ah||s===Rh||s===Ch||s===wh)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===gh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===_h)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===vh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===xh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===yh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Sh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Mh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Eh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===bh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Th)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ah)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Rh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ch)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===wh)return d===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===kc||s===Dh||s===Uh)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===kc)return d===He?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Dh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Uh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===gv||s===Lh||s===Nh||s===Oh)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===kc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Lh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Nh)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Oh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Br?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const T2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A2=`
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

}`;class R2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new Bn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Ya({vertexShader:T2,fragmentShader:A2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new gi(new tl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class C2 extends Vr{constructor(t,i){super();const s=this;let l=null,c=1,d=null,h="local-floor",m=1,p=null,g=null,x=null,y=null,M=null,T=null;const R=new R2,S=i.getContextAttributes();let v=null,I=null;const O=[],w=[],Q=new fe;let H=null;const z=new pi;z.viewport=new nn;const K=new pi;K.viewport=new nn;const D=[z,K],C=new Y1;let V=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let dt=O[q];return dt===void 0&&(dt=new Pd,O[q]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(q){let dt=O[q];return dt===void 0&&(dt=new Pd,O[q]=dt),dt.getGripSpace()},this.getHand=function(q){let dt=O[q];return dt===void 0&&(dt=new Pd,O[q]=dt),dt.getHandSpace()};function ot(q){const dt=w.indexOf(q.inputSource);if(dt===-1)return;const Mt=O[dt];Mt!==void 0&&(Mt.update(q.inputSource,q.frame,p||d),Mt.dispatchEvent({type:q.type,data:q.inputSource}))}function _t(){l.removeEventListener("select",ot),l.removeEventListener("selectstart",ot),l.removeEventListener("selectend",ot),l.removeEventListener("squeeze",ot),l.removeEventListener("squeezestart",ot),l.removeEventListener("squeezeend",ot),l.removeEventListener("end",_t),l.removeEventListener("inputsourceschange",et);for(let q=0;q<O.length;q++){const dt=w[q];dt!==null&&(w[q]=null,O[q].disconnect(dt))}V=null,ut=null,R.reset(),t.setRenderTarget(v),M=null,y=null,x=null,l=null,I=null,St.stop(),s.isPresenting=!1,t.setPixelRatio(H),t.setSize(Q.width,Q.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){c=q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){h=q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(q){p=q},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return x},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(q){if(l=q,l!==null){if(v=t.getRenderTarget(),l.addEventListener("select",ot),l.addEventListener("selectstart",ot),l.addEventListener("selectend",ot),l.addEventListener("squeeze",ot),l.addEventListener("squeezestart",ot),l.addEventListener("squeezeend",ot),l.addEventListener("end",_t),l.addEventListener("inputsourceschange",et),S.xrCompatible!==!0&&await i.makeXRCompatible(),H=t.getPixelRatio(),t.getSize(Q),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,xt=null,zt=null;S.depth&&(zt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=S.stencil?Fr:Lr,xt=S.stencil?Br:Ds);const Xt={colorFormat:i.RGBA8,depthFormat:zt,scaleFactor:c};x=new XRWebGLBinding(l,i),y=x.createProjectionLayer(Xt),l.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),I=new Us(y.textureWidth,y.textureHeight,{format:Ri,type:ha,depthTexture:new Uv(y.textureWidth,y.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Mt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,Mt),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),I=new Us(M.framebufferWidth,M.framebufferHeight,{format:Ri,type:ha,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),St.setContext(l),St.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function et(q){for(let dt=0;dt<q.removed.length;dt++){const Mt=q.removed[dt],xt=w.indexOf(Mt);xt>=0&&(w[xt]=null,O[xt].disconnect(Mt))}for(let dt=0;dt<q.added.length;dt++){const Mt=q.added[dt];let xt=w.indexOf(Mt);if(xt===-1){for(let Xt=0;Xt<O.length;Xt++)if(Xt>=w.length){w.push(Mt),xt=Xt;break}else if(w[Xt]===null){w[Xt]=Mt,xt=Xt;break}if(xt===-1)break}const zt=O[xt];zt&&zt.connect(Mt)}}const U=new J,X=new J;function Y(q,dt,Mt){U.setFromMatrixPosition(dt.matrixWorld),X.setFromMatrixPosition(Mt.matrixWorld);const xt=U.distanceTo(X),zt=dt.projectionMatrix.elements,Xt=Mt.projectionMatrix.elements,Kt=zt[14]/(zt[10]-1),Xe=zt[14]/(zt[10]+1),Ve=(zt[9]+1)/zt[5],de=(zt[9]-1)/zt[5],F=(zt[8]-1)/zt[0],Rn=(Xt[8]+1)/Xt[0],ce=Kt*F,me=Kt*Rn,Wt=xt/(-F+Rn),Le=Wt*-F;if(dt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Le),q.translateZ(Wt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),zt[10]===-1)q.projectionMatrix.copy(dt.projectionMatrix),q.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{const kt=Kt+Wt,L=Xe+Wt,b=ce-Le,at=me+(xt-Le),ht=Ve*Xe/L*kt,Et=de*Xe/L*kt;q.projectionMatrix.makePerspective(b,at,ht,Et,kt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function yt(q,dt){dt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(dt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(l===null)return;let dt=q.near,Mt=q.far;R.texture!==null&&(R.depthNear>0&&(dt=R.depthNear),R.depthFar>0&&(Mt=R.depthFar)),C.near=K.near=z.near=dt,C.far=K.far=z.far=Mt,(V!==C.near||ut!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),V=C.near,ut=C.far),z.layers.mask=q.layers.mask|2,K.layers.mask=q.layers.mask|4,C.layers.mask=z.layers.mask|K.layers.mask;const xt=q.parent,zt=C.cameras;yt(C,xt);for(let Xt=0;Xt<zt.length;Xt++)yt(zt[Xt],xt);zt.length===2?Y(C,z,K):C.projectionMatrix.copy(z.projectionMatrix),bt(q,C,xt)};function bt(q,dt,Mt){Mt===null?q.matrix.copy(dt.matrixWorld):(q.matrix.copy(Mt.matrixWorld),q.matrix.invert(),q.matrix.multiply(dt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(dt.projectionMatrix),q.projectionMatrixInverse.copy(dt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ph*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(y===null&&M===null))return m},this.setFoveation=function(q){m=q,y!==null&&(y.fixedFoveation=q),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=q)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(C)};let N=null;function nt(q,dt){if(g=dt.getViewerPose(p||d),T=dt,g!==null){const Mt=g.views;M!==null&&(t.setRenderTargetFramebuffer(I,M.framebuffer),t.setRenderTarget(I));let xt=!1;Mt.length!==C.cameras.length&&(C.cameras.length=0,xt=!0);for(let Kt=0;Kt<Mt.length;Kt++){const Xe=Mt[Kt];let Ve=null;if(M!==null)Ve=M.getViewport(Xe);else{const F=x.getViewSubImage(y,Xe);Ve=F.viewport,Kt===0&&(t.setRenderTargetTextures(I,F.colorTexture,y.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(I))}let de=D[Kt];de===void 0&&(de=new pi,de.layers.enable(Kt),de.viewport=new nn,D[Kt]=de),de.matrix.fromArray(Xe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Xe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Kt===0&&(C.matrix.copy(de.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xt===!0&&C.cameras.push(de)}const zt=l.enabledFeatures;if(zt&&zt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&x){const Kt=x.getDepthInformation(Mt[0]);Kt&&Kt.isValid&&Kt.texture&&R.init(t,Kt,l.renderState)}}for(let Mt=0;Mt<O.length;Mt++){const xt=w[Mt],zt=O[Mt];xt!==null&&zt!==void 0&&zt.update(xt,dt,p||d)}N&&N(q,dt),dt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:dt}),T=null}const St=new Nv;St.setAnimationLoop(nt),this.setAnimationLoop=function(q){N=q},this.dispose=function(){}}}const Ss=new Fi,w2=new Ye;function D2(o,t){function i(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function s(S,v){v.color.getRGB(S.fogColor.value,Tv(o)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function l(S,v,I,O,w){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(S,v):v.isMeshToonMaterial?(c(S,v),x(S,v)):v.isMeshPhongMaterial?(c(S,v),g(S,v)):v.isMeshStandardMaterial?(c(S,v),y(S,v),v.isMeshPhysicalMaterial&&M(S,v,w)):v.isMeshMatcapMaterial?(c(S,v),T(S,v)):v.isMeshDepthMaterial?c(S,v):v.isMeshDistanceMaterial?(c(S,v),R(S,v)):v.isMeshNormalMaterial?c(S,v):v.isLineBasicMaterial?(d(S,v),v.isLineDashedMaterial&&h(S,v)):v.isPointsMaterial?m(S,v,I,O):v.isSpriteMaterial?p(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,i(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,i(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===qn&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,i(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===qn&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,i(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,i(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);const I=t.get(v),O=I.envMap,w=I.envMapRotation;O&&(S.envMap.value=O,Ss.copy(w),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),S.envMapRotation.value.setFromMatrix4(w2.makeRotationFromEuler(Ss)),S.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,S.aoMapTransform))}function d(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,i(v.map,S.mapTransform))}function h(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function m(S,v,I,O){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*I,S.scale.value=O*.5,v.map&&(S.map.value=v.map,i(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function p(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,i(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,i(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function g(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function x(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function y(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function M(S,v,I){S.ior.value=v.ior,v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===qn&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,v){v.matcap&&(S.matcap.value=v.matcap)}function R(S,v){const I=t.get(v).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function U2(o,t,i,s){let l={},c={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(I,O){const w=O.program;s.uniformBlockBinding(I,w)}function p(I,O){let w=l[I.id];w===void 0&&(T(I),w=g(I),l[I.id]=w,I.addEventListener("dispose",S));const Q=O.program;s.updateUBOMapping(I,Q);const H=t.render.frame;c[I.id]!==H&&(y(I),c[I.id]=H)}function g(I){const O=x();I.__bindingPointIndex=O;const w=o.createBuffer(),Q=I.__size,H=I.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,Q,H),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,w),w}function x(){for(let I=0;I<h;I++)if(d.indexOf(I)===-1)return d.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(I){const O=l[I.id],w=I.uniforms,Q=I.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let H=0,z=w.length;H<z;H++){const K=Array.isArray(w[H])?w[H]:[w[H]];for(let D=0,C=K.length;D<C;D++){const V=K[D];if(M(V,H,D,Q)===!0){const ut=V.__offset,ot=Array.isArray(V.value)?V.value:[V.value];let _t=0;for(let et=0;et<ot.length;et++){const U=ot[et],X=R(U);typeof U=="number"||typeof U=="boolean"?(V.__data[0]=U,o.bufferSubData(o.UNIFORM_BUFFER,ut+_t,V.__data)):U.isMatrix3?(V.__data[0]=U.elements[0],V.__data[1]=U.elements[1],V.__data[2]=U.elements[2],V.__data[3]=0,V.__data[4]=U.elements[3],V.__data[5]=U.elements[4],V.__data[6]=U.elements[5],V.__data[7]=0,V.__data[8]=U.elements[6],V.__data[9]=U.elements[7],V.__data[10]=U.elements[8],V.__data[11]=0):(U.toArray(V.__data,_t),_t+=X.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ut,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(I,O,w,Q){const H=I.value,z=O+"_"+w;if(Q[z]===void 0)return typeof H=="number"||typeof H=="boolean"?Q[z]=H:Q[z]=H.clone(),!0;{const K=Q[z];if(typeof H=="number"||typeof H=="boolean"){if(K!==H)return Q[z]=H,!0}else if(K.equals(H)===!1)return K.copy(H),!0}return!1}function T(I){const O=I.uniforms;let w=0;const Q=16;for(let z=0,K=O.length;z<K;z++){const D=Array.isArray(O[z])?O[z]:[O[z]];for(let C=0,V=D.length;C<V;C++){const ut=D[C],ot=Array.isArray(ut.value)?ut.value:[ut.value];for(let _t=0,et=ot.length;_t<et;_t++){const U=ot[_t],X=R(U),Y=w%Q,yt=Y%X.boundary,bt=Y+yt;w+=yt,bt!==0&&Q-bt<X.storage&&(w+=Q-bt),ut.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),ut.__offset=w,w+=X.storage}}}const H=w%Q;return H>0&&(w+=Q-H),I.__size=w,I.__cache={},this}function R(I){const O={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(O.boundary=4,O.storage=4):I.isVector2?(O.boundary=8,O.storage=8):I.isVector3||I.isColor?(O.boundary=16,O.storage=12):I.isVector4?(O.boundary=16,O.storage=16):I.isMatrix3?(O.boundary=48,O.storage=48):I.isMatrix4?(O.boundary=64,O.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),O}function S(I){const O=I.target;O.removeEventListener("dispose",S);const w=d.indexOf(O.__bindingPointIndex);d.splice(w,1),o.deleteBuffer(l[O.id]),delete l[O.id],delete c[O.id]}function v(){for(const I in l)o.deleteBuffer(l[I]);d=[],l={},c={}}return{bind:m,update:p,dispose:v}}class L2{constructor(t={}){const{canvas:i=o1(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:y=!1}=t;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const T=new Uint32Array(4),R=new Int32Array(4);let S=null,v=null;const I=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=Wa,this.toneMappingExposure=1;const w=this;let Q=!1,H=0,z=0,K=null,D=-1,C=null;const V=new nn,ut=new nn;let ot=null;const _t=new ue(0);let et=0,U=i.width,X=i.height,Y=1,yt=null,bt=null;const N=new nn(0,0,U,X),nt=new nn(0,0,U,X);let St=!1;const q=new $h;let dt=!1,Mt=!1;this.transmissionResolutionScale=1;const xt=new Ye,zt=new Ye,Xt=new J,Kt=new nn,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function de(){return K===null?Y:1}let F=s;function Rn(A,j){return i.getContext(A,j)}try{const A={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:x};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Gh}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Dt,!1),F===null){const j="webgl2";if(F=Rn(j,A),F===null)throw Rn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ce,me,Wt,Le,kt,L,b,at,ht,Et,mt,Gt,wt,It,ge,At,Bt,Zt,Vt,Ot,Jt,ae,ze,W;function Rt(){ce=new VT(F),ce.init(),ae=new b2(F,ce),me=new zT(F,ce,t,ae),Wt=new M2(F,ce),me.reverseDepthBuffer&&y&&Wt.buffers.depth.setReversed(!0),Le=new WT(F),kt=new c2,L=new E2(F,ce,Wt,kt,me,ae,Le),b=new IT(w),at=new GT(w),ht=new Q1(F),ze=new NT(F,ht),Et=new kT(F,ht,Le,ze),mt=new qT(F,Et,ht,Le),Vt=new jT(F,me,L),At=new PT(kt),Gt=new l2(w,b,at,ce,me,ze,At),wt=new D2(w,kt),It=new f2,ge=new _2(ce),Zt=new LT(w,b,at,Wt,mt,M,m),Bt=new y2(w,mt,me),W=new U2(F,Le,me,Wt),Ot=new OT(F,ce,Le),Jt=new XT(F,ce,Le),Le.programs=Gt.programs,w.capabilities=me,w.extensions=ce,w.properties=kt,w.renderLists=It,w.shadowMap=Bt,w.state=Wt,w.info=Le}Rt();const ct=new C2(w,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(U,X,!1))},this.getSize=function(A){return A.set(U,X)},this.setSize=function(A,j,st=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,X=j,i.width=Math.floor(A*Y),i.height=Math.floor(j*Y),st===!0&&(i.style.width=A+"px",i.style.height=j+"px"),this.setViewport(0,0,A,j)},this.getDrawingBufferSize=function(A){return A.set(U*Y,X*Y).floor()},this.setDrawingBufferSize=function(A,j,st){U=A,X=j,Y=st,i.width=Math.floor(A*st),i.height=Math.floor(j*st),this.setViewport(0,0,A,j)},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(N)},this.setViewport=function(A,j,st,rt){A.isVector4?N.set(A.x,A.y,A.z,A.w):N.set(A,j,st,rt),Wt.viewport(V.copy(N).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,j,st,rt){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,j,st,rt),Wt.scissor(ut.copy(nt).multiplyScalar(Y).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(A){Wt.setScissorTest(St=A)},this.setOpaqueSort=function(A){yt=A},this.setTransparentSort=function(A){bt=A},this.getClearColor=function(A){return A.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(A=!0,j=!0,st=!0){let rt=0;if(A){let k=!1;if(K!==null){const Tt=K.texture.format;k=Tt===Yh||Tt===qh||Tt===jh}if(k){const Tt=K.texture.type,Ut=Tt===ha||Tt===Ds||Tt===Yo||Tt===Br||Tt===Xh||Tt===Wh,Nt=Zt.getClearColor(),Pt=Zt.getClearAlpha(),te=Nt.r,ee=Nt.g,jt=Nt.b;Ut?(T[0]=te,T[1]=ee,T[2]=jt,T[3]=Pt,F.clearBufferuiv(F.COLOR,0,T)):(R[0]=te,R[1]=ee,R[2]=jt,R[3]=Pt,F.clearBufferiv(F.COLOR,0,R))}else rt|=F.COLOR_BUFFER_BIT}j&&(rt|=F.DEPTH_BUFFER_BIT),st&&(rt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Dt,!1),Zt.dispose(),It.dispose(),ge.dispose(),kt.dispose(),b.dispose(),at.dispose(),mt.dispose(),ze.dispose(),W.dispose(),Gt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Xr),ct.removeEventListener("sessionend",Wr),Di.stop()};function vt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Q=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),Q=!1;const A=Le.autoReset,j=Bt.enabled,st=Bt.autoUpdate,rt=Bt.needsUpdate,k=Bt.type;Rt(),Le.autoReset=A,Bt.enabled=j,Bt.autoUpdate=st,Bt.needsUpdate=rt,Bt.type=k}function Dt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $t(A){const j=A.target;j.removeEventListener("dispose",$t),Ze(j)}function Ze(A){dn(A),kt.remove(A)}function dn(A){const j=kt.get(A).programs;j!==void 0&&(j.forEach(function(st){Gt.releaseProgram(st)}),A.isShaderMaterial&&Gt.releaseShaderCache(A))}this.renderBufferDirect=function(A,j,st,rt,k,Tt){j===null&&(j=Xe);const Ut=k.isMesh&&k.matrixWorld.determinant()<0,Nt=qr(A,j,st,rt,k);Wt.setMaterial(rt,Ut);let Pt=st.index,te=1;if(rt.wireframe===!0){if(Pt=Et.getWireframeAttribute(st),Pt===void 0)return;te=2}const ee=st.drawRange,jt=st.attributes.position;let xe=ee.start*te,ye=(ee.start+ee.count)*te;Tt!==null&&(xe=Math.max(xe,Tt.start*te),ye=Math.min(ye,(Tt.start+Tt.count)*te)),Pt!==null?(xe=Math.max(xe,0),ye=Math.min(ye,Pt.count)):jt!=null&&(xe=Math.max(xe,0),ye=Math.min(ye,jt.count));const We=ye-xe;if(We<0||We===1/0)return;ze.setup(k,rt,Nt,st,Pt);let Ae,ne=Ot;if(Pt!==null&&(Ae=ht.get(Pt),ne=Jt,ne.setIndex(Ae)),k.isMesh)rt.wireframe===!0?(Wt.setLineWidth(rt.wireframeLinewidth*de()),ne.setMode(F.LINES)):ne.setMode(F.TRIANGLES);else if(k.isLine){let Yt=rt.linewidth;Yt===void 0&&(Yt=1),Wt.setLineWidth(Yt*de()),k.isLineSegments?ne.setMode(F.LINES):k.isLineLoop?ne.setMode(F.LINE_LOOP):ne.setMode(F.LINE_STRIP)}else k.isPoints?ne.setMode(F.POINTS):k.isSprite&&ne.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))ne.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Yt=k._multiDrawStarts,hn=k._multiDrawCounts,Ee=k._multiDrawCount,Fn=Pt?ht.get(Pt).bytesPerElement:1,xi=kt.get(rt).currentProgram.getUniforms();for(let Ln=0;Ln<Ee;Ln++)xi.setValue(F,"_gl_DrawID",Ln),ne.render(Yt[Ln]/Fn,hn[Ln])}else if(k.isInstancedMesh)ne.renderInstances(xe,We,k.count);else if(st.isInstancedBufferGeometry){const Yt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,hn=Math.min(st.instanceCount,Yt);ne.renderInstances(xe,We,hn)}else ne.render(xe,We)};function be(A,j,st){A.transparent===!0&&A.side===Ii&&A.forceSinglePass===!1?(A.side=qn,A.needsUpdate=!0,Je(A,j,st),A.side=qa,A.needsUpdate=!0,Je(A,j,st),A.side=Ii):Je(A,j,st)}this.compile=function(A,j,st=null){st===null&&(st=A),v=ge.get(st),v.init(j),O.push(v),st.traverseVisible(function(k){k.isLight&&k.layers.test(j.layers)&&(v.pushLight(k),k.castShadow&&v.pushShadow(k))}),A!==st&&A.traverseVisible(function(k){k.isLight&&k.layers.test(j.layers)&&(v.pushLight(k),k.castShadow&&v.pushShadow(k))}),v.setupLights();const rt=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const Tt=k.material;if(Tt)if(Array.isArray(Tt))for(let Ut=0;Ut<Tt.length;Ut++){const Nt=Tt[Ut];be(Nt,st,k),rt.add(Nt)}else be(Tt,st,k),rt.add(Tt)}),v=O.pop(),rt},this.compileAsync=function(A,j,st=null){const rt=this.compile(A,j,st);return new Promise(k=>{function Tt(){if(rt.forEach(function(Ut){kt.get(Ut).currentProgram.isReady()&&rt.delete(Ut)}),rt.size===0){k(A);return}setTimeout(Tt,10)}ce.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let yn=null;function _i(A){yn&&yn(A)}function Xr(){Di.stop()}function Wr(){Di.start()}const Di=new Nv;Di.setAnimationLoop(_i),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(A){yn=A,ct.setAnimationLoop(A),A===null?Di.stop():Di.start()},ct.addEventListener("sessionstart",Xr),ct.addEventListener("sessionend",Wr),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(j),j=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,j,K),v=ge.get(A,O.length),v.init(j),O.push(v),zt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),q.setFromProjectionMatrix(zt),Mt=this.localClippingEnabled,dt=At.init(this.clippingPlanes,Mt),S=It.get(A,I.length),S.init(),I.push(S),ct.enabled===!0&&ct.isPresenting===!0){const Tt=w.xr.getDepthSensingMesh();Tt!==null&&Ka(Tt,j,-1/0,w.sortObjects)}Ka(A,j,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(yt,bt),Ve=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ve&&Zt.addToRenderList(S,A),this.info.render.frame++,dt===!0&&At.beginShadows();const st=v.state.shadowsArray;Bt.render(st,A,j),dt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=S.opaque,k=S.transmissive;if(v.setupLights(),j.isArrayCamera){const Tt=j.cameras;if(k.length>0)for(let Ut=0,Nt=Tt.length;Ut<Nt;Ut++){const Pt=Tt[Ut];jr(rt,k,A,Pt)}Ve&&Zt.render(A);for(let Ut=0,Nt=Tt.length;Ut<Nt;Ut++){const Pt=Tt[Ut];Ls(S,A,Pt,Pt.viewport)}}else k.length>0&&jr(rt,k,A,j),Ve&&Zt.render(A),Ls(S,A,j);K!==null&&z===0&&(L.updateMultisampleRenderTarget(K),L.updateRenderTargetMipmap(K)),A.isScene===!0&&A.onAfterRender(w,A,j),ze.resetDefaultState(),D=-1,C=null,O.pop(),O.length>0?(v=O[O.length-1],dt===!0&&At.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,I.pop(),I.length>0?S=I[I.length-1]:S=null};function Ka(A,j,st,rt){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)st=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){rt&&Kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(zt);const Ut=mt.update(A),Nt=A.material;Nt.visible&&S.push(A,Ut,Nt,st,Kt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){const Ut=mt.update(A),Nt=A.material;if(rt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Kt.copy(A.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Kt.copy(Ut.boundingSphere.center)),Kt.applyMatrix4(A.matrixWorld).applyMatrix4(zt)),Array.isArray(Nt)){const Pt=Ut.groups;for(let te=0,ee=Pt.length;te<ee;te++){const jt=Pt[te],xe=Nt[jt.materialIndex];xe&&xe.visible&&S.push(A,Ut,xe,st,Kt.z,jt)}}else Nt.visible&&S.push(A,Ut,Nt,st,Kt.z,null)}}const Tt=A.children;for(let Ut=0,Nt=Tt.length;Ut<Nt;Ut++)Ka(Tt[Ut],j,st,rt)}function Ls(A,j,st,rt){const k=A.opaque,Tt=A.transmissive,Ut=A.transparent;v.setupLightsView(st),dt===!0&&At.setGlobalState(w.clippingPlanes,st),rt&&Wt.viewport(V.copy(rt)),k.length>0&&Qa(k,j,st),Tt.length>0&&Qa(Tt,j,st),Ut.length>0&&Qa(Ut,j,st),Wt.buffers.depth.setTest(!0),Wt.buffers.depth.setMask(!0),Wt.buffers.color.setMask(!0),Wt.setPolygonOffset(!1)}function jr(A,j,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[rt.id]===void 0&&(v.state.transmissionRenderTarget[rt.id]=new Us(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Zo:ha,minFilter:ws,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const Tt=v.state.transmissionRenderTarget[rt.id],Ut=rt.viewport||V;Tt.setSize(Ut.z*w.transmissionResolutionScale,Ut.w*w.transmissionResolutionScale);const Nt=w.getRenderTarget();w.setRenderTarget(Tt),w.getClearColor(_t),et=w.getClearAlpha(),et<1&&w.setClearColor(16777215,.5),w.clear(),Ve&&Zt.render(st);const Pt=w.toneMapping;w.toneMapping=Wa;const te=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),v.setupLightsView(rt),dt===!0&&At.setGlobalState(w.clippingPlanes,rt),Qa(A,st,rt),L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let jt=0,xe=j.length;jt<xe;jt++){const ye=j[jt],We=ye.object,Ae=ye.geometry,ne=ye.material,Yt=ye.group;if(ne.side===Ii&&We.layers.test(rt.layers)){const hn=ne.side;ne.side=qn,ne.needsUpdate=!0,vi(We,st,rt,Ae,ne,Yt),ne.side=hn,ne.needsUpdate=!0,ee=!0}}ee===!0&&(L.updateMultisampleRenderTarget(Tt),L.updateRenderTargetMipmap(Tt))}w.setRenderTarget(Nt),w.setClearColor(_t,et),te!==void 0&&(rt.viewport=te),w.toneMapping=Pt}function Qa(A,j,st){const rt=j.isScene===!0?j.overrideMaterial:null;for(let k=0,Tt=A.length;k<Tt;k++){const Ut=A[k],Nt=Ut.object,Pt=Ut.geometry,te=rt===null?Ut.material:rt,ee=Ut.group;Nt.layers.test(st.layers)&&vi(Nt,j,st,Pt,te,ee)}}function vi(A,j,st,rt,k,Tt){A.onBeforeRender(w,j,st,rt,k,Tt),A.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(w,j,st,rt,A,Tt),k.transparent===!0&&k.side===Ii&&k.forceSinglePass===!1?(k.side=qn,k.needsUpdate=!0,w.renderBufferDirect(st,j,rt,k,A,Tt),k.side=qa,k.needsUpdate=!0,w.renderBufferDirect(st,j,rt,k,A,Tt),k.side=Ii):w.renderBufferDirect(st,j,rt,k,A,Tt),A.onAfterRender(w,j,st,rt,k,Tt)}function Je(A,j,st){j.isScene!==!0&&(j=Xe);const rt=kt.get(A),k=v.state.lights,Tt=v.state.shadowsArray,Ut=k.state.version,Nt=Gt.getParameters(A,k.state,Tt,j,st),Pt=Gt.getProgramCacheKey(Nt);let te=rt.programs;rt.environment=A.isMeshStandardMaterial?j.environment:null,rt.fog=j.fog,rt.envMap=(A.isMeshStandardMaterial?at:b).get(A.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,te===void 0&&(A.addEventListener("dispose",$t),te=new Map,rt.programs=te);let ee=te.get(Pt);if(ee!==void 0){if(rt.currentProgram===ee&&rt.lightsStateVersion===Ut)return Hi(A,Nt),ee}else Nt.uniforms=Gt.getUniforms(A),A.onBeforeCompile(Nt,w),ee=Gt.acquireProgram(Nt,Pt),te.set(Pt,ee),rt.uniforms=Nt.uniforms;const jt=rt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(jt.clippingPlanes=At.uniform),Hi(A,Nt),rt.needsLights=eu(A),rt.lightsStateVersion=Ut,rt.needsLights&&(jt.ambientLightColor.value=k.state.ambient,jt.lightProbe.value=k.state.probe,jt.directionalLights.value=k.state.directional,jt.directionalLightShadows.value=k.state.directionalShadow,jt.spotLights.value=k.state.spot,jt.spotLightShadows.value=k.state.spotShadow,jt.rectAreaLights.value=k.state.rectArea,jt.ltc_1.value=k.state.rectAreaLTC1,jt.ltc_2.value=k.state.rectAreaLTC2,jt.pointLights.value=k.state.point,jt.pointLightShadows.value=k.state.pointShadow,jt.hemisphereLights.value=k.state.hemi,jt.directionalShadowMap.value=k.state.directionalShadowMap,jt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,jt.spotShadowMap.value=k.state.spotShadowMap,jt.spotLightMatrix.value=k.state.spotLightMatrix,jt.spotLightMap.value=k.state.spotLightMap,jt.pointShadowMap.value=k.state.pointShadowMap,jt.pointShadowMatrix.value=k.state.pointShadowMatrix),rt.currentProgram=ee,rt.uniformsList=null,ee}function Sn(A){if(A.uniformsList===null){const j=A.currentProgram.getUniforms();A.uniformsList=Xc.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function Hi(A,j){const st=kt.get(A);st.outputColorSpace=j.outputColorSpace,st.batching=j.batching,st.batchingColor=j.batchingColor,st.instancing=j.instancing,st.instancingColor=j.instancingColor,st.instancingMorph=j.instancingMorph,st.skinning=j.skinning,st.morphTargets=j.morphTargets,st.morphNormals=j.morphNormals,st.morphColors=j.morphColors,st.morphTargetsCount=j.morphTargetsCount,st.numClippingPlanes=j.numClippingPlanes,st.numIntersection=j.numClipIntersection,st.vertexAlphas=j.vertexAlphas,st.vertexTangents=j.vertexTangents,st.toneMapping=j.toneMapping}function qr(A,j,st,rt,k){j.isScene!==!0&&(j=Xe),L.resetTextureUnits();const Tt=j.fog,Ut=rt.isMeshStandardMaterial?j.environment:null,Nt=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Hr,Pt=(rt.isMeshStandardMaterial?at:b).get(rt.envMap||Ut),te=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ee=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),jt=!!st.morphAttributes.position,xe=!!st.morphAttributes.normal,ye=!!st.morphAttributes.color;let We=Wa;rt.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(We=w.toneMapping);const Ae=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,ne=Ae!==void 0?Ae.length:0,Yt=kt.get(rt),hn=v.state.lights;if(dt===!0&&(Mt===!0||A!==C)){const $e=A===C&&rt.id===D;At.setState(rt,A,$e)}let Ee=!1;rt.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==hn.state.version||Yt.outputColorSpace!==Nt||k.isBatchedMesh&&Yt.batching===!1||!k.isBatchedMesh&&Yt.batching===!0||k.isBatchedMesh&&Yt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Yt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Yt.instancing===!1||!k.isInstancedMesh&&Yt.instancing===!0||k.isSkinnedMesh&&Yt.skinning===!1||!k.isSkinnedMesh&&Yt.skinning===!0||k.isInstancedMesh&&Yt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Yt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Yt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Yt.instancingMorph===!1&&k.morphTexture!==null||Yt.envMap!==Pt||rt.fog===!0&&Yt.fog!==Tt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==At.numPlanes||Yt.numIntersection!==At.numIntersection)||Yt.vertexAlphas!==te||Yt.vertexTangents!==ee||Yt.morphTargets!==jt||Yt.morphNormals!==xe||Yt.morphColors!==ye||Yt.toneMapping!==We||Yt.morphTargetsCount!==ne)&&(Ee=!0):(Ee=!0,Yt.__version=rt.version);let Fn=Yt.currentProgram;Ee===!0&&(Fn=Je(rt,j,k));let xi=!1,Ln=!1,_n=!1;const Pe=Fn.getUniforms(),Nn=Yt.uniforms;if(Wt.useProgram(Fn.program)&&(xi=!0,Ln=!0,_n=!0),rt.id!==D&&(D=rt.id,Ln=!0),xi||C!==A){Wt.buffers.depth.getReversed()?(xt.copy(A.projectionMatrix),c1(xt),u1(xt),Pe.setValue(F,"projectionMatrix",xt)):Pe.setValue(F,"projectionMatrix",A.projectionMatrix),Pe.setValue(F,"viewMatrix",A.matrixWorldInverse);const Mn=Pe.map.cameraPosition;Mn!==void 0&&Mn.setValue(F,Xt.setFromMatrixPosition(A.matrixWorld)),me.logarithmicDepthBuffer&&Pe.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Pe.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,Ln=!0,_n=!0)}if(k.isSkinnedMesh){Pe.setOptional(F,k,"bindMatrix"),Pe.setOptional(F,k,"bindMatrixInverse");const $e=k.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Pe.setValue(F,"boneTexture",$e.boneTexture,L))}k.isBatchedMesh&&(Pe.setOptional(F,k,"batchingTexture"),Pe.setValue(F,"batchingTexture",k._matricesTexture,L),Pe.setOptional(F,k,"batchingIdTexture"),Pe.setValue(F,"batchingIdTexture",k._indirectTexture,L),Pe.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&Pe.setValue(F,"batchingColorTexture",k._colorsTexture,L));const Cn=st.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&Vt.update(k,st,Fn),(Ln||Yt.receiveShadow!==k.receiveShadow)&&(Yt.receiveShadow=k.receiveShadow,Pe.setValue(F,"receiveShadow",k.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Nn.envMap.value=Pt,Nn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&j.environment!==null&&(Nn.envMapIntensity.value=j.environmentIntensity),Ln&&(Pe.setValue(F,"toneMappingExposure",w.toneMappingExposure),Yt.needsLights&&tu(Nn,_n),Tt&&rt.fog===!0&&wt.refreshFogUniforms(Nn,Tt),wt.refreshMaterialUniforms(Nn,rt,Y,X,v.state.transmissionRenderTarget[A.id]),Xc.upload(F,Sn(Yt),Nn,L)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Xc.upload(F,Sn(Yt),Nn,L),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Pe.setValue(F,"center",k.center),Pe.setValue(F,"modelViewMatrix",k.modelViewMatrix),Pe.setValue(F,"normalMatrix",k.normalMatrix),Pe.setValue(F,"modelMatrix",k.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const $e=rt.uniformsGroups;for(let Mn=0,Ns=$e.length;Mn<Ns;Mn++){const Hn=$e[Mn];W.update(Hn,Fn),W.bind(Hn,Fn)}}return Fn}function tu(A,j){A.ambientLightColor.needsUpdate=j,A.lightProbe.needsUpdate=j,A.directionalLights.needsUpdate=j,A.directionalLightShadows.needsUpdate=j,A.pointLights.needsUpdate=j,A.pointLightShadows.needsUpdate=j,A.spotLights.needsUpdate=j,A.spotLightShadows.needsUpdate=j,A.rectAreaLights.needsUpdate=j,A.hemisphereLights.needsUpdate=j}function eu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,j,st){kt.get(A.texture).__webglTexture=j,kt.get(A.depthTexture).__webglTexture=st;const rt=kt.get(A);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=st===void 0,rt.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,j){const st=kt.get(A);st.__webglFramebuffer=j,st.__useDefaultFramebuffer=j===void 0};const el=F.createFramebuffer();this.setRenderTarget=function(A,j=0,st=0){K=A,H=j,z=st;let rt=!0,k=null,Tt=!1,Ut=!1;if(A){const Pt=kt.get(A);if(Pt.__useDefaultFramebuffer!==void 0)Wt.bindFramebuffer(F.FRAMEBUFFER,null),rt=!1;else if(Pt.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Pt.__hasExternalTextures)L.rebindTextures(A,kt.get(A.texture).__webglTexture,kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const jt=A.depthTexture;if(Pt.__boundDepthTexture!==jt){if(jt!==null&&kt.has(jt)&&(A.width!==jt.image.width||A.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const te=A.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ut=!0);const ee=kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ee[j])?k=ee[j][st]:k=ee[j],Tt=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?k=kt.get(A).__webglMultisampledFramebuffer:Array.isArray(ee)?k=ee[st]:k=ee,V.copy(A.viewport),ut.copy(A.scissor),ot=A.scissorTest}else V.copy(N).multiplyScalar(Y).floor(),ut.copy(nt).multiplyScalar(Y).floor(),ot=St;if(st!==0&&(k=el),Wt.bindFramebuffer(F.FRAMEBUFFER,k)&&rt&&Wt.drawBuffers(A,k),Wt.viewport(V),Wt.scissor(ut),Wt.setScissorTest(ot),Tt){const Pt=kt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pt.__webglTexture,st)}else if(Ut){const Pt=kt.get(A.texture),te=j;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.__webglTexture,st,te)}else if(A!==null&&st!==0){const Pt=kt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pt.__webglTexture,st)}D=-1},this.readRenderTargetPixels=function(A,j,st,rt,k,Tt,Ut){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt){Wt.bindFramebuffer(F.FRAMEBUFFER,Nt);try{const Pt=A.texture,te=Pt.format,ee=Pt.type;if(!me.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=A.width-rt&&st>=0&&st<=A.height-k&&F.readPixels(j,st,rt,k,ae.convert(te),ae.convert(ee),Tt)}finally{const Pt=K!==null?kt.get(K).__webglFramebuffer:null;Wt.bindFramebuffer(F.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(A,j,st,rt,k,Tt,Ut){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt){const Pt=A.texture,te=Pt.format,ee=Pt.type;if(!me.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=A.width-rt&&st>=0&&st<=A.height-k){Wt.bindFramebuffer(F.FRAMEBUFFER,Nt);const jt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,jt),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),F.readPixels(j,st,rt,k,ae.convert(te),ae.convert(ee),0);const xe=K!==null?kt.get(K).__webglFramebuffer:null;Wt.bindFramebuffer(F.FRAMEBUFFER,xe);const ye=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await l1(F,ye,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,jt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.deleteBuffer(jt),F.deleteSync(ye),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,j=null,st=0){A.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1]);const rt=Math.pow(2,-st),k=Math.floor(A.image.width*rt),Tt=Math.floor(A.image.height*rt),Ut=j!==null?j.x:0,Nt=j!==null?j.y:0;L.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,st,0,0,Ut,Nt,k,Tt),Wt.unbindTexture()};const Ja=F.createFramebuffer(),Yr=F.createFramebuffer();this.copyTextureToTexture=function(A,j,st=null,rt=null,k=0,Tt=null){A.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,A=arguments[1],j=arguments[2],Tt=arguments[3]||0,st=null),Tt===null&&(k!==0?(Es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=k,k=0):Tt=0);let Ut,Nt,Pt,te,ee,jt,xe,ye,We;const Ae=A.isCompressedTexture?A.mipmaps[Tt]:A.image;if(st!==null)Ut=st.max.x-st.min.x,Nt=st.max.y-st.min.y,Pt=st.isBox3?st.max.z-st.min.z:1,te=st.min.x,ee=st.min.y,jt=st.isBox3?st.min.z:0;else{const Cn=Math.pow(2,-k);Ut=Math.floor(Ae.width*Cn),Nt=Math.floor(Ae.height*Cn),A.isDataArrayTexture?Pt=Ae.depth:A.isData3DTexture?Pt=Math.floor(Ae.depth*Cn):Pt=1,te=0,ee=0,jt=0}rt!==null?(xe=rt.x,ye=rt.y,We=rt.z):(xe=0,ye=0,We=0);const ne=ae.convert(j.format),Yt=ae.convert(j.type);let hn;j.isData3DTexture?(L.setTexture3D(j,0),hn=F.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(L.setTexture2DArray(j,0),hn=F.TEXTURE_2D_ARRAY):(L.setTexture2D(j,0),hn=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,j.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,j.unpackAlignment);const Ee=F.getParameter(F.UNPACK_ROW_LENGTH),Fn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),xi=F.getParameter(F.UNPACK_SKIP_PIXELS),Ln=F.getParameter(F.UNPACK_SKIP_ROWS),_n=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ae.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,te),F.pixelStorei(F.UNPACK_SKIP_ROWS,ee),F.pixelStorei(F.UNPACK_SKIP_IMAGES,jt);const Pe=A.isDataArrayTexture||A.isData3DTexture,Nn=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){const Cn=kt.get(A),$e=kt.get(j),Mn=kt.get(Cn.__renderTarget),Ns=kt.get($e.__renderTarget);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ns.__webglFramebuffer);for(let Hn=0;Hn<Pt;Hn++)Pe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(A).__webglTexture,k,jt+Hn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(j).__webglTexture,Tt,We+Hn)),F.blitFramebuffer(te,ee,Ut,Nt,xe,ye,Ut,Nt,F.DEPTH_BUFFER_BIT,F.NEAREST);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||kt.has(A)){const Cn=kt.get(A),$e=kt.get(j);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,Ja),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Yr);for(let Mn=0;Mn<Pt;Mn++)Pe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Cn.__webglTexture,k,jt+Mn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Cn.__webglTexture,k),Nn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,Tt,We+Mn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,Tt),k!==0?F.blitFramebuffer(te,ee,Ut,Nt,xe,ye,Ut,Nt,F.COLOR_BUFFER_BIT,F.NEAREST):Nn?F.copyTexSubImage3D(hn,Tt,xe,ye,We+Mn,te,ee,Ut,Nt):F.copyTexSubImage2D(hn,Tt,xe,ye,te,ee,Ut,Nt);Wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Nn?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(hn,Tt,xe,ye,We,Ut,Nt,Pt,ne,Yt,Ae.data):j.isCompressedArrayTexture?F.compressedTexSubImage3D(hn,Tt,xe,ye,We,Ut,Nt,Pt,ne,Ae.data):F.texSubImage3D(hn,Tt,xe,ye,We,Ut,Nt,Pt,ne,Yt,Ae):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Tt,xe,ye,Ut,Nt,ne,Yt,Ae.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Tt,xe,ye,Ae.width,Ae.height,ne,Ae.data):F.texSubImage2D(F.TEXTURE_2D,Tt,xe,ye,Ut,Nt,ne,Yt,Ae);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ee),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,xi),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ln),F.pixelStorei(F.UNPACK_SKIP_IMAGES,_n),Tt===0&&j.generateMipmaps&&F.generateMipmap(hn),Wt.unbindTexture()},this.copyTextureToTexture3D=function(A,j,st=null,rt=null,k=0){return A.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,rt=arguments[1]||null,A=arguments[2],j=arguments[3],k=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,j,st,rt,k)},this.initRenderTarget=function(A){kt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Wt.unbindTexture()},this.resetState=function(){H=0,z=0,K=null,Wt.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),i.unpackColorSpace=we._getUnpackColorSpace()}}const N2=3718648,O2=1981023,Wc={INDIAN_OCEAN_OVERVIEW:{name:"Indian Ocean Overview",position:[0,25,45],target:[0,0,0]},ARABIAN_SEA:{name:"Arabian Sea",position:[-12,18,35],target:[-8,0,5]},BAY_OF_BENGAL:{name:"Bay of Bengal",position:[12,18,35],target:[8,0,5]},EQUATORIAL_PROFILE:{name:"Equatorial Cross-Section",position:[0,8,50],target:[0,-5,0]},UNDERWATER_EXPLORE:{name:"Underwater Exploration",position:[0,-5,30],target:[0,-8,0]}};function Ms(o,t){return o>=8.2&&o<=25&&(o<16&&t>=74+(o-8)*.3&&t<=80.5-(o-8)*.1||o>=16&&o<=24&&t>=69.5&&t<=87.5||o>=20&&o<=25&&t>=68&&t<=74)||o>=5.9&&o<=9.8&&t>=79.5&&t<=81.9||o>=12&&o<=25&&t>=45&&t<=58&&t<58-(o-12)*.4||o<=12&&t<=51&&(o>=-5&&t<45+(12-o)*.6||o<-5&&t<42)||o>=10&&o<=25&&t>=94||o>=-5&&o<10&&t>=95+(o+5)*.4}class z2{constructor(t){Qe(this,"renderer");Qe(this,"scene");Qe(this,"camera");Qe(this,"container");Qe(this,"animationId",null);Qe(this,"clock");Qe(this,"oceanMesh",null);Qe(this,"landGroup");Qe(this,"atmosphereMesh",null);Qe(this,"gridLines");Qe(this,"ambientLight");Qe(this,"directionalLight");Qe(this,"hemisphereLight");Qe(this,"isDragging",!1);Qe(this,"isPanning",!1);Qe(this,"lastMouse",{x:0,y:0});Qe(this,"spherical",{radius:50,theta:Math.PI/4,phi:Math.PI/3});Qe(this,"panOffset",new J(0,0,0));Qe(this,"target",new J(0,0,0));Qe(this,"_disposed",!1);Qe(this,"resizeObserver",null);Qe(this,"animate",()=>{if(this._disposed)return;this.animationId=requestAnimationFrame(this.animate);const t=this.clock.getElapsedTime();if(this.oceanMesh){const d=this.oceanMesh.geometry.attributes.position;for(let h=0;h<d.count;h++){const m=d.getX(h),p=d.getZ(h),g=45+(m+27.5)/55*55,x=-15+(p+20)/40*40;if(!Ms(x,g)){const y=Math.sin(m*.4+t*.6)*Math.cos(p*.3+t*.4)*.1;d.setY(h,y)}}d.needsUpdate=!0}const i=Math.sin(this.spherical.phi),s=Math.cos(this.spherical.phi),l=Math.sin(this.spherical.theta),c=Math.cos(this.spherical.theta);this.camera.position.set(this.target.x+this.spherical.radius*i*l,this.target.y+this.spherical.radius*s,this.target.z+this.spherical.radius*i*c),this.camera.lookAt(this.target),this.renderer.render(this.scene,this.camera)});this.container=t,this.clock=new Z1,this.renderer=new L2({antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.setClearColor(133136,1),this.renderer.toneMapping=sv,this.renderer.toneMappingExposure=1.2,t.appendChild(this.renderer.domElement),this.camera=new pi(45,t.clientWidth/t.clientHeight,.1,500),this.scene=new z1,this.scene.fog=new Jh(133136,.008),this.ambientLight=new q1(4491468,.5),this.scene.add(this.ambientLight),this.directionalLight=new j1(16777215,1.2),this.directionalLight.position.set(30,40,20),this.scene.add(this.directionalLight),this.hemisphereLight=new k1(8965375,8772,.4),this.scene.add(this.hemisphereLight),this.landGroup=new wr,this.gridLines=new wr,this.scene.add(this.landGroup),this.scene.add(this.gridLines),this.buildOceanSurface(),this.buildLandMasses(),this.buildAtmosphere(),this.buildLatLonGrid(),this.buildStarfield(),this.flyTo("INDIAN_OCEAN_OVERVIEW",!1),this.setupControls(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(t),this.animate()}buildOceanSurface(){const t=new tl(55,40,55,40);t.rotateX(-Math.PI/2);const i=new Float32Array(t.attributes.position.count*3),s=t.attributes.position;for(let c=0;c<s.count;c++){const d=s.getX(c),h=s.getZ(c),m=45+(d+27.5)/55*55,p=-15+(h+20)/40*40;if(Ms(p,m))i[c*3]=.08+Math.random()*.04,i[c*3+1]=.18+Math.random()*.06,i[c*3+2]=.1+Math.random()*.03,s.setY(c,.3+Math.random()*.2);else{const g=.02+Math.abs(Math.sin(d*.3+h*.2))*.06;i[c*3]=g*.4,i[c*3+1]=g*.6+.03,i[c*3+2]=g+.08;const x=Math.sin(d*.5)*Math.cos(h*.4)*.08;s.setY(c,x)}}t.setAttribute("color",new ii(i,3)),t.computeVertexNormals();const l=new H1({vertexColors:!0,flatShading:!1,shininess:60,specular:new ue(1718879),transparent:!0,opacity:.95});this.oceanMesh=new gi(t,l),this.oceanMesh.position.set(0,0,0),this.scene.add(this.oceanMesh)}buildLandMasses(){const t=[];for(let s=-15;s<=25;s+=.8)for(let l=45;l<=100;l+=.8){const c=Ms(s,l),h=[Ms(s+.8,l),Ms(s-.8,l),Ms(s,l+.8),Ms(s,l-.8)].some(m=>!m);if(c&&h){const m=(l-45)/55*55-27.5,p=(s- -15)/40*40-20;t.push(new J(m,.5,p))}}if(t.length>0){const s=new In().setFromPoints(t),l=new Ih({color:3718648,size:.18,transparent:!0,opacity:.7,sizeAttenuation:!0}),c=new Gd(s,l);this.landGroup.add(c)}}buildAtmosphere(){const t=new tp(30,35,64);t.rotateX(-Math.PI/2);const i=new Qh({color:N2,transparent:!0,opacity:.04,side:Ii});this.atmosphereMesh=new gi(t,i),this.atmosphereMesh.position.set(0,-.5,0),this.scene.add(this.atmosphereMesh)}buildLatLonGrid(){const t=new Dv({color:O2,transparent:!0,opacity:.25});for(let s=-10;s<=20;s+=10){const l=(s- -15)/40*40-20,c=[new J(-27.5,.02,l),new J(27.5,.02,l)],d=new In().setFromPoints(c);this.gridLines.add(new Hd(d,t))}for(let s=50;s<=100;s+=10){const l=(s-45)/55*55-27.5,c=[new J(l,.02,-20),new J(l,.02,20)],d=new In().setFromPoints(c);this.gridLines.add(new Hd(d,t))}const i=[{text:"10°S",x:-28.5,z:5/40*40-20},{text:"EQ",x:-28.5,z:15/40*40-20},{text:"10°N",x:-28.5,z:25/40*40-20},{text:"20°N",x:-28.5,z:35/40*40-20},{text:"60°E",x:15/55*55-27.5,z:-21.5},{text:"80°E",x:35/55*55-27.5,z:-21.5}];for(const s of i){const l=this.makeTextSprite(s.text);l.position.set(s.x,.5,s.z),l.scale.set(3,1.5,1),this.gridLines.add(l)}}makeTextSprite(t){const i=document.createElement("canvas");i.width=128,i.height=64;const s=i.getContext("2d");s.fillStyle="transparent",s.fillRect(0,0,128,64),s.font="600 20px JetBrains Mono, monospace",s.fillStyle="#4488aa",s.textAlign="center",s.textBaseline="middle",s.fillText(t,64,32);const l=new F1(i);l.minFilter=Ai;const c=new Cv({map:l,transparent:!0,depthWrite:!1});return new M_(c)}buildStarfield(){const i=new Float32Array(2400);for(let c=0;c<800;c++)i[c*3]=(Math.random()-.5)*300,i[c*3+1]=Math.random()*120+30,i[c*3+2]=(Math.random()-.5)*300;const s=new In;s.setAttribute("position",new ii(i,3));const l=new Ih({color:13426158,size:.15,transparent:!0,opacity:.5,sizeAttenuation:!0});this.scene.add(new Gd(s,l))}setupControls(){const t=this.renderer.domElement;t.addEventListener("pointerdown",i=>{i.button===0?(this.isDragging=!0,this.isPanning=i.shiftKey):i.button===2&&(this.isDragging=!0,this.isPanning=!0),this.lastMouse={x:i.clientX,y:i.clientY},t.setPointerCapture(i.pointerId)}),t.addEventListener("pointermove",i=>{if(!this.isDragging)return;const s=i.clientX-this.lastMouse.x,l=i.clientY-this.lastMouse.y;if(this.lastMouse={x:i.clientX,y:i.clientY},this.isPanning){const d=new J,h=new J;this.camera.getWorldDirection(new J),d.setFromMatrixColumn(this.camera.matrixWorld,0),h.setFromMatrixColumn(this.camera.matrixWorld,1),this.panOffset.add(d.multiplyScalar(-s*.05)),this.panOffset.add(h.multiplyScalar(l*.05)),this.target.add(this.panOffset.clone()),this.panOffset.set(0,0,0)}else this.spherical.theta-=s*.005,this.spherical.phi=Math.max(.15,Math.min(Math.PI-.15,this.spherical.phi-l*.005))}),t.addEventListener("pointerup",i=>{this.isDragging=!1,this.isPanning=!1,t.releasePointerCapture(i.pointerId)}),t.addEventListener("wheel",i=>{i.preventDefault();const s=1.08;i.deltaY>0?this.spherical.radius=Math.min(120,this.spherical.radius*s):this.spherical.radius=Math.max(8,this.spherical.radius/s)},{passive:!1}),t.addEventListener("contextmenu",i=>i.preventDefault())}flyTo(t,i=!0){const s=Wc[t];if(!s)return;const l=new J(...s.position),c=new J(...s.target);if(i){const d=this.target.clone(),h=this.spherical.radius,m=this.spherical.phi,p=this.spherical.theta,g=l.clone().sub(c),x=g.length(),y=Math.acos(Math.max(-1,Math.min(1,g.y/x))),M=Math.atan2(g.x,g.z),T=1200,R=performance.now(),S=()=>{const v=performance.now(),I=Math.min(1,(v-R)/T),O=I<.5?2*I*I:1-Math.pow(-2*I+2,2)/2;this.target.lerpVectors(d,c,O),this.spherical.radius=h+(x-h)*O,this.spherical.phi=m+(y-m)*O,this.spherical.theta=p+(M-p)*O,I<1&&requestAnimationFrame(S)};requestAnimationFrame(S)}else{this.target.copy(c);const d=l.clone().sub(c);this.spherical.radius=d.length(),this.spherical.phi=Math.acos(Math.max(-1,Math.min(1,d.y/this.spherical.radius))),this.spherical.theta=Math.atan2(d.x,d.z)}}resetCamera(){this.flyTo("INDIAN_OCEAN_OVERVIEW",!0)}setGridVisible(t){this.gridLines.visible=t}getPresetKeys(){return Object.keys(Wc)}getPresets(){return{...Wc}}handleResize(){if(this._disposed)return;const t=this.container.clientWidth,i=this.container.clientHeight;t===0||i===0||(this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,i))}dispose(){this._disposed=!0,this.animationId!==null&&cancelAnimationFrame(this.animationId),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.scene.traverse(t=>{var i,s;(t instanceof gi||t instanceof Hd||t instanceof Gd)&&((i=t.geometry)==null||i.dispose(),Array.isArray(t.material)?t.material.forEach(l=>l.dispose()):t.material&&t.material.dispose()),t instanceof M_&&((s=t.material.map)==null||s.dispose(),t.material.dispose())}),this.renderer.dispose(),this.renderer.domElement.parentElement&&this.renderer.domElement.parentElement.removeChild(this.renderer.domElement)}}const P2=Te.forwardRef(function(t,i){const s=Te.useRef(null),l=Te.useRef(null);Te.useEffect(()=>{if(!s.current)return;const m=new z2(s.current);return l.current=m,()=>{m.dispose(),l.current=null}},[]),Te.useImperativeHandle(i,()=>({flyTo:m=>{var p;return(p=l.current)==null?void 0:p.flyTo(m)},resetCamera:()=>{var m;return(m=l.current)==null?void 0:m.resetCamera()},setGridVisible:m=>{var p;return(p=l.current)==null?void 0:p.setGridVisible(m)}}),[]);const c=Te.useCallback(()=>{var m;(m=l.current)==null||m.resetCamera()},[]),d=Te.useCallback(m=>{var p;(p=l.current)==null||p.flyTo(m)},[]),h=Te.useCallback(m=>{if(!s.current||!t.onProbeCoordinate)return;const p=s.current.getBoundingClientRect(),g=(m.clientX-p.left)/p.width,x=(m.clientY-p.top)/p.height,y=45+g*55,M=25-x*40;t.onProbeCoordinate(Math.round(M*10)/10,Math.round(y*10)/10)},[t.onProbeCoordinate]);return B.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",overflow:"hidden"},"aria-label":"3D Ocean Visualization Viewport",children:[B.jsx("div",{ref:s,onClick:h,style:{position:"absolute",inset:0,cursor:"grab"}}),B.jsxs("div",{style:{position:"absolute",top:"14px",right:"14px",display:"flex",flexDirection:"column",gap:"6px",zIndex:10},children:[B.jsx("button",{onClick:c,title:"Reset to Indian Ocean Overview","aria-label":"Reset camera to Indian Ocean Overview",style:{padding:"8px",borderRadius:"6px",background:"rgba(15, 23, 42, 0.8)",backdropFilter:"blur(8px)",border:"1px solid rgba(56, 189, 248, 0.25)",color:"#38bdf8",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"},children:B.jsx(QS,{size:16})}),Object.entries(Wc).map(([m,p])=>B.jsxs("button",{onClick:()=>d(m),title:`Fly to ${p.name}`,"aria-label":`Fly camera to ${p.name}`,style:{padding:"6px 10px",borderRadius:"5px",background:"rgba(15, 23, 42, 0.8)",backdropFilter:"blur(8px)",border:"1px solid rgba(255, 255, 255, 0.08)",color:"var(--text-muted)",cursor:"pointer",fontSize:"10px",fontWeight:600,display:"flex",alignItems:"center",gap:"6px",whiteSpace:"nowrap"},children:[B.jsx(GS,{size:10}),p.name]},m))]}),B.jsxs("div",{style:{position:"absolute",top:"14px",left:"14px",display:"flex",alignItems:"center",gap:"8px",background:"rgba(15, 23, 42, 0.8)",backdropFilter:"blur(8px)",padding:"6px 12px",borderRadius:"6px",border:"1px solid rgba(255, 255, 255, 0.08)",fontSize:"11px",zIndex:10},children:[B.jsx(Zd,{size:13,color:"#06b6d4"}),B.jsx("span",{className:"mono",style:{color:"var(--text-muted)"},children:"INDIAN OCEAN"}),B.jsx("span",{className:"mono",style:{color:"#06b6d4",fontWeight:700},children:"15°S–25°N, 45°E–100°E"})]}),B.jsxs("div",{style:{position:"absolute",bottom:"14px",right:"14px",background:"rgba(15, 23, 42, 0.7)",backdropFilter:"blur(8px)",padding:"5px 10px",borderRadius:"5px",border:"1px solid rgba(255, 255, 255, 0.06)",fontSize:"10px",color:"var(--text-dim)",zIndex:10,display:"flex",gap:"12px"},children:[B.jsx("span",{children:"🖱️ Drag: Orbit"}),B.jsx("span",{children:"⇧+Drag: Pan"}),B.jsx("span",{children:"Scroll: Zoom"})]})]})}),I2=()=>{var _t;const[o,t]=Te.useState(aS),[i,s]=Te.useState([]),[l,c]=Te.useState([]),[d,h]=Te.useState([]),[m,p]=Te.useState([]),[g,x]=Te.useState(null),[y,M]=Te.useState(null),[T,R]=Te.useState("CHECKING..."),[S,v]=Te.useState(!0),[I,O]=Te.useState(null),[w,Q]=Te.useState(!0),[H,z]=Te.useState(!0);Te.useEffect(()=>{let et=!0;async function U(){var X;try{v(!0);const[Y,yt,bt,N,nt]=await Promise.all([ms.getHealth().catch(()=>({status:"STANDALONE"})),ms.getDatasets().catch(()=>[]),ms.getDepths().catch(()=>[]),ms.getTimes().catch(()=>[]),ms.getObservations().catch(()=>[])]);if(!et)return;R(Y.status||"ONLINE"),s(yt),c(bt),h(N),p(nt),D(12.5,66.2,0,"temperature",((X=N[0])==null?void 0:X.isoString)||"2026-08-20T00:00:00Z")}catch(Y){et&&O(Y.message||"Failed to initialize scientific workspace")}finally{et&&v(!1)}}return U(),()=>{et=!1}},[]);const K=Te.useCallback(async()=>{if(l.length===0||d.length===0)return;const et=l[o.selectedDepthIndex]||l[0],U=d[o.selectedTimeIndex]||d[0];try{v(!0);const X=await ms.getSlice({variable:o.selectedVariable,depthMeters:et.depthMeters,timeIso:U.isoString,datasetId:o.selectedDatasetId});x(X),O(null)}catch(X){O(X.message||"Failed to fetch scientific slice")}finally{v(!1)}},[o.selectedVariable,o.selectedDepthIndex,o.selectedTimeIndex,o.selectedDatasetId,l,d]);Te.useEffect(()=>{K()},[K]);const D=Te.useCallback((et,U,X,Y,yt)=>{var Mt,xt;const bt=X!==void 0?X:((Mt=l[o.selectedDepthIndex])==null?void 0:Mt.depthMeters)||0,N=Y||o.selectedVariable,nt=yt||((xt=d[o.selectedTimeIndex])==null?void 0:xt.isoString)||"2026-08-20T00:00:00Z",St=Or[N];let q=null,dt="GOOD";if(g&&g.values){const zt=Math.round((25-et)/1),Xt=Math.round((U-45)/1);zt>=0&&zt<g.values.length&&Xt>=0&&Xt<g.values[0].length&&(q=g.values[zt][Xt])}q===null&&(et>=8&&et<=25&&U>=70&&U<=86||et>=12&&U<=55?(dt="LAND",q=null):(q=N==="temperature"?28.5-bt/200*12:35.2,q=Math.round(q*100)/100)),t(zt=>({...zt,probedLocation:{lat:et,lon:U,depthMeters:bt,value:q,variable:N,units:St?St.units:"",timestamp:nt.replace("T"," ").replace("Z"," UTC"),quality:dt}}))},[g,l,o.selectedDepthIndex,o.selectedVariable,o.selectedTimeIndex,d]),C=async et=>{t(U=>({...U,selectedObservationId:et}));try{const U=await ms.getProfile(et);M(U)}catch{M(null)}},V=l[o.selectedDepthIndex]||{depthMeters:0},ut=d[o.selectedTimeIndex]||{isoString:"2026-08-20T00:00:00Z"},ot=i.find(et=>et.id===o.selectedDatasetId)||{title:"INCOIS Indian Ocean Numerical Reanalysis"};return B.jsxs("div",{style:{display:"flex",flexDirection:"column",height:"100vh",width:"100vw",background:"var(--bg-deep)",overflow:"hidden"},children:[B.jsx(dM,{engineStatus:T,datasetName:ot.title,isLive:!1,isLoading:S,onRefresh:K}),I&&B.jsxs("div",{style:{margin:"8px 14px 0 14px",padding:"8px 14px",background:"rgba(239, 68, 68, 0.2)",border:"1px solid rgba(239, 68, 68, 0.4)",borderRadius:"6px",display:"flex",alignItems:"center",gap:"8px",fontSize:"12px",color:"#fca5a5",zIndex:30},children:[B.jsx(xS,{size:15,color:"#ef4444"}),B.jsx("span",{children:I}),B.jsx("button",{onClick:()=>O(null),style:{marginLeft:"auto",background:"transparent",border:"none",color:"#fca5a5",cursor:"pointer",fontWeight:700},children:"✕"})]}),B.jsxs("main",{style:{flex:1,display:"grid",gridTemplateColumns:`${w?"320px":"48px"} 1fr ${H?"340px":"48px"}`,gap:"12px",padding:"10px 14px 14px 14px",overflow:"hidden",transition:"grid-template-columns 0.2s ease"},children:[B.jsxs("aside",{className:"glass-panel",style:{padding:w?"14px":"10px 6px",display:"flex",flexDirection:"column",gap:"14px",overflowY:w?"auto":"hidden",overflowX:"hidden"},children:[B.jsxs("div",{style:{display:"flex",justifyContent:w?"space-between":"center",alignItems:"center"},children:[w&&B.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[B.jsx(sM,{size:14,color:"#38bdf8"}),B.jsx("span",{style:{fontSize:"12px",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em"},children:"Control Room"})]}),B.jsx("button",{onClick:()=>Q(!w),title:w?"Collapse Controls":"Expand Controls",style:{background:"rgba(255,255,255,0.05)",border:"1px solid var(--border-subtle)",color:"var(--text-muted)",borderRadius:"4px",padding:"4px",cursor:"pointer",display:"flex",alignItems:"center"},children:w?B.jsx(Y0,{size:14}):B.jsx(Z0,{size:14})})]}),w&&B.jsxs(B.Fragment,{children:[B.jsx(hM,{selectedVariable:o.selectedVariable,onSelect:et=>t(U=>({...U,selectedVariable:et}))}),B.jsx(pM,{depths:l,selectedIndex:o.selectedDepthIndex,onSelectIndex:et=>t(U=>({...U,selectedDepthIndex:et}))}),B.jsx(mM,{times:d,selectedIndex:o.selectedTimeIndex,isPlaying:o.isPlayingTime,playbackFps:o.playbackFps,onSelectIndex:et=>t(U=>({...U,selectedTimeIndex:et})),onTogglePlay:()=>t(et=>({...et,isPlayingTime:!et.isPlayingTime})),onSetFps:et=>t(U=>({...U,playbackFps:et}))}),B.jsx(gM,{layers:o.layers,onToggleLayer:et=>t(U=>({...U,layers:{...U.layers,[et]:{...U.layers[et],visible:!U.layers[et].visible}}})),onChangeOpacity:(et,U)=>t(X=>({...X,layers:{...X.layers,[et]:{...X.layers[et],opacity:U}}}))})]})]}),B.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",display:"flex",flexDirection:"column",overflow:"hidden"},children:[B.jsx(P2,{dataset:o.selectedDatasetId,variable:o.selectedVariable,depth:V.depthMeters,time:ut.isoString,showCurrents:o.layers.velocityVectors.visible,showArgo:o.layers.argoFloats.visible,onProbeCoordinate:(et,U)=>D(et,U)}),B.jsxs("div",{style:{position:"absolute",bottom:"16px",left:"16px",right:"16px",display:"flex",justifyContent:"space-between",alignItems:"flex-end",gap:"16px",pointerEvents:"none",zIndex:10},children:[B.jsx("div",{style:{pointerEvents:"auto"},children:B.jsx(vM,{variable:o.selectedVariable,minObserved:g==null?void 0:g.minObserved,maxObserved:g==null?void 0:g.maxObserved,probedValue:(_t=o.probedLocation)==null?void 0:_t.value})}),B.jsx("div",{style:{pointerEvents:"auto"},children:B.jsx(xM,{times:d,selectedIndex:o.selectedTimeIndex,onSelectIndex:et=>t(U=>({...U,selectedTimeIndex:et}))})})]})]}),B.jsxs("aside",{className:"glass-panel",style:{padding:H?"14px":"10px 6px",display:"flex",flexDirection:"column",gap:"14px",overflowY:H?"auto":"hidden",overflowX:"hidden"},children:[B.jsxs("div",{style:{display:"flex",justifyContent:H?"space-between":"center",alignItems:"center"},children:[B.jsx("button",{onClick:()=>z(!H),title:H?"Collapse Inspector":"Expand Inspector",style:{background:"rgba(255,255,255,0.05)",border:"1px solid var(--border-subtle)",color:"var(--text-muted)",borderRadius:"4px",padding:"4px",cursor:"pointer",display:"flex",alignItems:"center"},children:H?B.jsx(Z0,{size:14}):B.jsx(Y0,{size:14})}),H&&B.jsx("span",{style:{fontSize:"11px",color:"var(--text-dim)",fontWeight:600},children:"TELEMETRY INSPECTION"})]}),H&&B.jsx(_M,{selectedLocation:o.probedLocation,datasetId:o.selectedDatasetId,datasetName:ot.title,observations:m,selectedFloatId:o.selectedObservationId,activeProfile:y,onSelectFloat:C,onProbeCoordinate:(et,U)=>D(et,U)})]})]})]})};nS.createRoot(document.getElementById("root")).render(B.jsx(Yy.StrictMode,{children:B.jsx(I2,{})}));

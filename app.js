(()=>{var WM=Object.defineProperty;var _t=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var XM=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},qM=(i,e)=>{for(var t in e)WM(i,t,{get:e[t],enumerable:!0})};function Yr(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function A0(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}var Mi,Sl,jd,Nn,Kt,qi,kt,Xd,YM,ZM,C0,$M,JM,Tn,on,$r,Au,wr,yi,ep,gu,R0,Gn,KM,QM,v0,tp,co,Bd,np,jM,eS,jt,br,qd,ip,Ai,yu,P0,I0,Cu,bl,L0,Tl,tS,_u,nS,rp,Ss,Yd,D0,xi,kd,y0,xu,sp,op,bs,ap,si,an,Qt,uo,iS,Mu,lp,N0,O0,U0,Ci,rS,ea,M0,Su,vl,sS,F0,Ru,Ts,oo,oS,Zd,aS,S0,ta,bu,Pu,Iu,B0,Tr,k0,z0,lS,Tu,cS,uS,na,b0,hS,Xi,yl,ws,Cl,On,fS,$d,V0,dS,Yi,Jd,G0,H0,Kd,W0,X0,pS,mS,gS,q0,_S,xS,ra,Y0,vS,T0,Ei,_l,jo,Z0,$0,Gt,xl,zd,J0,K0,w0,Zr,yS,cp,wl,vi,ia,At,MS,SS,bS,TS,wS,ES,ao,ho,Q0,Vd,Gd,up,El,Vn,AS,hp,CS,fp,Ms,Qd,dp,RS,PS,IS,Ml,wu,j0,un,pp,e_,LS,DS,Lu,t_,NS,mp,gp,OS,US,FS,_p,oi,lo,vu,BS,E0,kS,Hd,Al,n_,zS,Eu,VS,GS,Wd,Hn,HS,WS,XS,qS,YS,ZS,$S,JS,KS,QS,jS,e1,t1,n1,i1,r1,s1,o1,xp=_t(()=>{Mi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Sl={duration:.5,overwrite:!1,delay:0},qi=1e8,kt=1/qi,Xd=Math.PI*2,YM=Xd/4,ZM=0,C0=Math.sqrt,$M=Math.cos,JM=Math.sin,Tn=function(e){return typeof e=="string"},on=function(e){return typeof e=="function"},$r=function(e){return typeof e=="number"},Au=function(e){return typeof e>"u"},wr=function(e){return typeof e=="object"},yi=function(e){return e!==!1},ep=function(){return typeof window<"u"},gu=function(e){return on(e)||Tn(e)},R0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Gn=Array.isArray,KM=/random\([^)]+\)/g,QM=/,\s*/g,v0=/(?:-?\.?\d|\.)+/gi,tp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,co=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Bd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,np=/[+-]=-?[.\d]+/,jM=/[^,'"\[\]\s]+/gi,eS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ai={},yu={},I0=function(e){return(yu=ea(e,Ai))&&Hn},Cu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},bl=function(e,t){return!t&&console.warn(e)},L0=function(e,t){return e&&(Ai[e]=t)&&yu&&(yu[e]=t)||Ai},Tl=function(){return 0},tS={suppressEvents:!0,isStart:!0,kill:!1},_u={suppressEvents:!0,kill:!1},nS={suppressEvents:!0},rp={},Ss=[],Yd={},xi={},kd={},y0=30,xu=[],sp="",op=function(e){var t=e[0],n,r;if(wr(t)||on(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=xu.length;r--&&!xu[r].targetTest(t););n=xu[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new up(e[r],n)))||e.splice(r,1);return e},bs=function(e){return e._gsap||op(Yi(e))[0]._gsap},ap=function(e,t,n){return(n=e[t])&&on(n)?e[t]():Au(n)&&e.getAttribute&&e.getAttribute(t)||n},si=function(e,t){return(e=e.split(",")).forEach(t)||e},an=function(e){return Math.round(e*1e5)/1e5||0},Qt=function(e){return Math.round(e*1e7)/1e7||0},uo=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},iS=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Mu=function(){var e=Ss.length,t=Ss.slice(0),n,r;for(Yd={},Ss.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},lp=function(e){return!!(e._initted||e._startAt||e.add)},N0=function(e,t,n,r){Ss.length&&!Nn&&Mu(),e.render(t,n,r||!!(Nn&&t<0&&lp(e))),Ss.length&&!Nn&&Mu()},O0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(jM).length<2?t:Tn(e)?e.trim():e},U0=function(e){return e},Ci=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},rS=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},ea=function(e,t){for(var n in t)e[n]=t[n];return e},M0=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=wr(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},Su=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},vl=function(e){var t=e.parent||jt,n=e.keyframes?rS(Gn(e.keyframes)):Ci;if(yi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},sS=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},F0=function(e,t,n,r,s){n===void 0&&(n="_first"),r===void 0&&(r="_last");var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Ru=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Ts=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},oo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},oS=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Zd=function(e,t,n,r){return e._startAt&&(Nn?e._startAt.revert(_u):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},aS=function i(e){return!e||e._ts&&i(e.parent)},S0=function(e){return e._repeat?ta(e._tTime,e=e.duration()+e._rDelay)*e:0},ta=function(e,t){var n=Math.floor(e=Qt(e/t));return e&&n===e?n-1:n},bu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Pu=function(e){return e._end=Qt(e._start+(e._tDur/Math.abs(e._ts||e._rts||kt)||0))},Iu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Qt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Pu(e),n._dirty||oo(n,e)),e},B0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=bu(e.rawTime(),t),(!t._dur||Cl(0,t.totalDuration(),n)-t._tTime>kt)&&t.render(n,!0)),oo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-kt}},Tr=function(e,t,n,r){return t.parent&&Ts(t),t._start=Qt(($r(n)?n:!n&&Tu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==jt?Xi(e,n,t):e._time)+t._delay),t._end=Qt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),F0(e,t,"_first","_last",e._sort?"_start":0),Tu(t)||(e._recent=t),r||B0(e,t),e._ts<0&&Iu(e,e._tTime),e},k0=function(e,t){return(Ai.ScrollTrigger||Cu("scrollTrigger",t))&&Ai.ScrollTrigger.create(t,e)},z0=function(e,t,n,r,s){if(dp(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Nn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&D0!==vi.frame)return Ss.push(e),e._lazy=[s,r],1},lS=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},Tu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},cS=function(e,t,n,r){var s=e.ratio,o=t<0||!t&&(!e._start&&lS(e)&&!(!e._initted&&Tu(e))||(e._ts<0||e._dp._ts<0)&&!Tu(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=Cl(0,e._tDur,t),u=ta(l,a),e._yoyo&&u&1&&(o=1-o),u!==ta(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Nn||r||e._zTime===kt||!t&&e._zTime){if(!e._initted&&z0(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?kt:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Zd(e,t,n,!0),e._onUpdate&&!n&&Ei(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Ei(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Ts(e,1),!n&&!Nn&&(Ei(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},uS=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},na=function(e,t,n,r){var s=e._repeat,o=Qt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Qt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&Iu(e,e._tTime=e._tDur*a),e.parent&&Pu(e),n||oo(e.parent,e),e},b0=function(e){return e instanceof Vn?oo(e):na(e,e._dur)},hS={_start:0,endTime:Tl,totalDuration:Tl},Xi=function i(e,t,n){var r=e.labels,s=e._recent||hS,o=e.duration()>=qi?s.endTime(!1):e._dur,a,l,c;return Tn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Gn(n)?n[0]:n).totalDuration()),a>1?i(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},yl=function(e,t,n){var r=$r(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=yi(l.vars.inherit)&&l.parent;o.immediateRender=yi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new un(t[0],o,t[s+1])},ws=function(e,t){return e||e===0?t(e):t},Cl=function(e,t,n){return n<e?e:n>t?t:n},On=function(e,t){return!Tn(e)||!(t=eS.exec(e))?"":t[1]},fS=function(e,t,n){return ws(n,function(r){return Cl(e,t,r)})},$d=[].slice,V0=function(e,t){return e&&wr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&wr(e[0]))&&!e.nodeType&&e!==br},dS=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return Tn(r)&&!t||V0(r,1)?(s=n).push.apply(s,Yi(r)):n.push(r)})||n},Yi=function(e,t,n){return Kt&&!t&&Kt.selector?Kt.selector(e):Tn(e)&&!n&&(qd||!ia())?$d.call((t||ip).querySelectorAll(e),0):Gn(e)?dS(e,n):V0(e)?$d.call(e,0):e?[e]:[]},Jd=function(e){return e=Yi(e)[0]||bl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Yi(t,n.querySelectorAll?n:n===e?bl("Invalid scope")||ip.createElement("div"):e)}},G0=function(e){return e.sort(function(){return .5-Math.random()})},H0=function(e){if(on(e))return e;var t=wr(e)?e:{each:e},n=ao(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,f=r;return Tn(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],f=r[1]),function(d,h,m){var x=(m||t).length,p=o[x],g,v,T,y,w,S,_,b,P;if(!p){if(P=t.grid==="auto"?0:(t.grid||[1,qi])[1],!P){for(_=-qi;_<(_=m[P++].getBoundingClientRect().left)&&P<x;);P<x&&P--}for(p=o[x]=[],g=l?Math.min(P,x)*u-.5:r%P,v=P===qi?0:l?x*f/P-.5:r/P|0,_=0,b=qi,S=0;S<x;S++)T=S%P-g,y=v-(S/P|0),p[S]=w=c?Math.abs(c==="y"?y:T):C0(T*T+y*y),w>_&&(_=w),w<b&&(b=w);r==="random"&&G0(p),p.max=_-b,p.min=b,p.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(P>x?x-1:c?c==="y"?x/P:P:Math.max(P,x/P))||0)*(r==="edges"?-1:1),p.b=x<0?s-x:s,p.u=On(t.amount||t.each)||0,n=n&&x<0?ES(n):n}return x=(p[d]-p.min)/p.max||0,Qt(p.b+(n?n(x):x)*p.v)+p.u}},Kd=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=Qt(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+($r(n)?0:On(n))}},W0=function(e,t){var n=Gn(e),r,s;return!n&&wr(e)&&(r=n=e.radius||qi,e.values?(e=Yi(e.values),(s=!$r(e[0]))&&(r*=r)):e=Kd(e.increment)),ws(t,n?on(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=qi,u=0,f=e.length,d,h;f--;)s?(d=e[f].x-a,h=e[f].y-l,d=d*d+h*h):d=Math.abs(e[f]-a),d<c&&(c=d,u=f);return u=!r||c<=r?e[u]:o,s||u===o||$r(o)?u:u+On(o)}:Kd(e))},X0=function(e,t,n,r){return ws(Gn(e)?!t:n===!0?!!(n=0):!r,function(){return Gn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},pS=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,o){return o(s)},r)}},mS=function(e,t){return function(n){return e(parseFloat(n))+(t||On(n))}},gS=function(e,t,n){return Y0(e,t,0,1,n)},q0=function(e,t,n){return ws(n,function(r){return e[~~t(r)]})},_S=function i(e,t,n){var r=t-e;return Gn(e)?q0(e,i(0,e.length),t):ws(n,function(s){return(r+(s-e)%r)%r+e})},xS=function i(e,t,n){var r=t-e,s=r*2;return Gn(e)?q0(e,i(0,e.length-1),t):ws(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},ra=function(e){return e.replace(KM,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(QM);return X0(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},Y0=function(e,t,n,r,s){var o=t-e,a=r-n;return ws(s,function(l){return n+((l-e)/o*a||0)})},vS=function i(e,t,n,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var o=Tn(e),a={},l,c,u,f,d;if(n===!0&&(r=1)&&(n=null),o)e={p:e},t={p:t};else if(Gn(e)&&!Gn(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(i(e[c-1],e[c]));f--,s=function(m){m*=f;var x=Math.min(d,~~m);return u[x](m-x)},n=t}else r||(e=ea(Gn(e)?[]:{},e));if(!u){for(l in t)hp.call(a,e,l,"get",t[l]);s=function(m){return gp(m,a)||(o?e.p:e)}}}return ws(n,s)},T0=function(e,t,n){var r=e.labels,s=qi,o,a,l;for(o in r)a=r[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Ei=function(e,t,n){var r=e.vars,s=r[t],o=Kt,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&Ss.length&&Mu(),a&&(Kt=a),u=l?s.apply(c,l):s.call(c),Kt=o,u},_l=function(e){return Ts(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Nn),e.progress()<1&&Ei(e,"onInterrupt"),e},Z0=[],$0=function(e){if(e)if(e=!e.name&&e.default||e,ep()||e.headless){var t=e.name,n=on(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Tl,render:gp,add:hp,kill:US,modifier:OS,rawVars:0},o={targetTest:0,get:0,getSetter:Lu,aliases:{},register:0};if(ia(),e!==r){if(xi[t])return;Ci(r,Ci(Su(e,s),o)),ea(r.prototype,ea(s,Su(e,o))),xi[r.prop=t]=r,e.targetTest&&(xu.push(r),rp[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}L0(t,r),e.register&&e.register(Hn,r,oi)}else Z0.push(e)},Gt=255,xl={aqua:[0,Gt,Gt],lime:[0,Gt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Gt],navy:[0,0,128],white:[Gt,Gt,Gt],olive:[128,128,0],yellow:[Gt,Gt,0],orange:[Gt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Gt,0,0],pink:[Gt,192,203],cyan:[0,Gt,Gt],transparent:[Gt,Gt,Gt,0]},zd=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Gt+.5|0},J0=function(e,t,n){var r=e?$r(e)?[e>>16,e>>8&Gt,e&Gt]:0:xl.black,s,o,a,l,c,u,f,d,h,m;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),xl[e])r=xl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Gt,r&Gt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Gt,e&Gt]}else if(e.substr(0,3)==="hsl"){if(r=m=e.match(v0),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=zd(l+1/3,s,o),r[1]=zd(l,s,o),r[2]=zd(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(tp),n&&r.length<4&&(r[3]=1),r}else r=e.match(v0)||xl.transparent;r=r.map(Number)}return t&&!m&&(s=r[0]/Gt,o=r[1]/Gt,a=r[2]/Gt,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(o-a)/h+(o<a?6:0):f===o?(a-s)/h+2:(s-o)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},K0=function(e){var t=[],n=[],r=-1;return e.split(Zr).forEach(function(s){var o=s.match(co)||[];t.push.apply(t,o),n.push(r+=o.length+1)}),t.c=n,t},w0=function(e,t,n){var r="",s=(e+r).match(Zr),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(d){return(d=J0(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=K0(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Zr,"1").split(co),f=c.length-1;a<f;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Zr),f=c.length-1;a<f;a++)r+=c[a]+s[a];return r+c[f]},Zr=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in xl)i+="|"+e+"\\b";return new RegExp(i+")","gi")})(),yS=/hsl[a]?\(/,cp=function(e){var t=e.join(" "),n;if(Zr.lastIndex=0,Zr.test(t))return n=yS.test(t),e[1]=w0(e[1],n),e[0]=w0(e[0],n,K0(e[1])),!0},vi=(function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,c,u,f,d,h,m=function x(p){var g=i()-r,v=p===!0,T,y,w,S;if((g>e||g<0)&&(n+=g-t),r+=g,w=r-n,T=w-o,(T>0||v)&&(S=++f.frame,d=w-f.time*1e3,f.time=w=w/1e3,o+=T+(T>=s?0:s-T),y=1),v||(l=c(x)),y)for(h=0;h<a.length;h++)a[h](w,d,S,p)};return f={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){P0&&(!qd&&ep()&&(br=qd=window,ip=br.document||{},Ai.gsap=Hn,(br.gsapVersions||(br.gsapVersions=[])).push(Hn.version),I0(yu||br.GreenSockGlobals||!br.gsap&&br||{}),Z0.forEach($0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,o-f.time*1e3+1|0)},wl=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),wl=0,c=Tl},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){s=1e3/(p||240),o=f.time*1e3+s},add:function(p,g,v){var T=g?function(y,w,S,_){p(y,w,S,_),f.remove(T)}:p;return f.remove(p),a[v?"unshift":"push"](T),ia(),T},remove:function(p,g){~(g=a.indexOf(p))&&a.splice(g,1)&&h>=g&&h--},_listeners:a},f})(),ia=function(){return!wl&&vi.wake()},At={},MS=/^[\d.\-M][\d.\-,\s]/,SS=/["']/g,bS=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(SS,"").trim():+c,r=l.substr(a+1).trim();return t},TS=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},wS=function(e){var t=(e+"").split("("),n=At[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[bS(t[1])]:TS(e).split(",").map(O0)):At._CE&&MS.test(e)?At._CE("",e):n},ES=function(e){return function(t){return 1-e(1-t)}},ao=function(e,t){return e&&(on(e)?e:At[e]||wS(e))||t},ho=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},o;return si(e,function(a){At[a]=Ai[a]=s,At[o=a.toLowerCase()]=n;for(var l in s)At[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=At[a+"."+l]=s[l]}),s},Q0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Vd=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Xd*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*JM((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Q0(a);return s=Xd/s,l.config=function(c,u){return i(e,c,u)},l},Gd=function i(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Q0(n);return r.config=function(s){return i(e,s)},r};si("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;ho(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});At.Linear.easeNone=At.none=At.Linear.easeIn;ho("Elastic",Vd("in"),Vd("out"),Vd());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(a){return a<t?i*a*a:a<n?i*Math.pow(a-1.5/e,2)+.75:a<r?i*(a-=2.25/e)*a+.9375:i*Math.pow(a-2.625/e,2)+.984375};ho("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);ho("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});ho("Circ",function(i){return-(C0(1-i*i)-1)});ho("Sine",function(i){return i===1?1:-$M(i*YM)+1});ho("Back",Gd("in"),Gd("out"),Gd());At.SteppedEase=At.steps=Ai.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,o=1-kt;return function(a){return((r*Cl(0,o,a)|0)+s)*n}}};Sl.ease=At["quad.out"];si("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return sp+=i+","+i+"Params,"});up=function(e,t){this.id=ZM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ap,this.set=t?t.getSetter:Lu},El=(function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,na(this,+t.duration,1,1),this.data=t.data,Kt&&(this._ctx=Kt,Kt.data.push(this)),wl||vi.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,na(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(ia(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Iu(this,n),!s._dp||s.parent||B0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Tr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===kt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),N0(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+S0(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+S0(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?ta(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-kt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?bu(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-kt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Cl(-Math.abs(this._delay),a,s),r!==!1),Pu(this),oS(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ia(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==kt,o;if(s)for(this._tTime-=kt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+kt){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Qt(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Tr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(yi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?bu(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=nS);var r=Nn;return Nn=n,lp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Nn=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,b0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,b0(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(Xi(this,n),yi(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,yi(r)),this._dur||(this._zTime=-kt),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-kt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-kt,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-kt)},e.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(o){var a=on(n)?n:U0,l=function(){var u=r.then;r.then=null,s&&s(),on(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){_l(this)},i})();Ci(El.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-kt,_prom:0,_ps:!1,_rts:1});Vn=(function(i){A0(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=yi(n.sortChildren),jt&&Tr(n.parent||jt,Yr(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&k0(Yr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return yl(0,arguments,this),this},t.from=function(r,s,o){return yl(1,arguments,this),this},t.fromTo=function(r,s,o,a){return yl(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,vl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new un(r,s,Xi(this,o),1),this},t.call=function(r,s,o){return Tr(this,un.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new un(r,o,Xi(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,vl(o).immediateRender=yi(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,f){return a.startAt=o,vl(a).immediateRender=yi(a.immediateRender),this.staggerTo(r,s,a,l,c,u,f)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Qt(r),f=this._zTime<0!=r<0&&(this._initted||!c),d,h,m,x,p,g,v,T,y,w,S,_;if(this!==jt&&u>l&&r>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),d=u,y=this._start,T=this._ts,g=!T,f&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(S=this._yoyo,p=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,o);if(d=Qt(u%p),u===l?(x=this._repeat,d=c):(w=Qt(u/p),x=~~w,x&&x===w&&(d=c,x--),d>c&&(d=c)),w=ta(this._tTime,p),!a&&this._tTime&&w!==x&&this._tTime-w*p-this._dur<=0&&(w=x),S&&x&1&&(d=c-d,_=1),x!==w&&!this._lock){var b=S&&w&1,P=b===(S&&x&1);if(x<w&&(b=!b),a=b?0:u%c?c:u,this._lock=1,this.render(a||(_?0:Qt(x*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Ei(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,w=x),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=uS(this,Qt(a),Qt(d)),v&&(u-=d-(d=v._start))),this._tTime=u,this._time=d,this._act=!!T,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!w&&(Ei(this,"onStart"),this._tTime!==u))return this;if(d>=a&&r>=0)for(h=this._first;h;){if(m=h._next,(h._act||d>=h._start)&&h._ts&&v!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,o),d!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=-kt);break}}h=m}else{h=this._last;for(var C=r<0?r:d;h;){if(m=h._prev,(h._act||C<=h._end)&&h._ts&&v!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(C-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(C-h._start)*h._ts,s,o||Nn&&lp(h)),d!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=C?-kt:kt);break}}h=m}}if(v&&!s&&(this.pause(),v.render(d>=a?0:-kt)._zTime=d>=a?1:-1,this._ts))return this._start=y,Pu(this),this.render(r,s,o);this._onUpdate&&!s&&Ei(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(T)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Ts(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(Ei(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if($r(s)||(s=Xi(this,s,r)),!(r instanceof El)){if(Gn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Tn(r))return this.addLabel(r,s);if(on(r))r=un.delayedCall(0,r);else return this}return this!==r?Tr(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-qi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof un?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return Tn(r)?this.removeLabel(r):on(r)?this.killTweensOf(r):(r.parent===this&&Ru(this,r),r===this._recent&&(this._recent=this._last),oo(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Qt(vi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Xi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=un.delayedCall(0,s||Tl,o);return a.data="isPause",this._hasPause=1,Tr(this,a,Xi(this,r))},t.removePause=function(r){var s=this._first;for(r=Xi(this,r);s;)s._start===r&&s.data==="isPause"&&Ts(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Ms!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Yi(r),l=this._first,c=$r(s),u;l;)l instanceof un?iS(l._targets,a)&&(c?(!Ms||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=Xi(o,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,m=un.to(o,Ci({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||kt,onStart:function(){if(o.pause(),!h){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&na(m,p,0,1).render(m._time,!0,!0),h=1}u&&u.apply(m,f||[])}},s));return d?m.render(0):m},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,Ci({startAt:{time:Xi(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),T0(this,Xi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),T0(this,Xi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+kt)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Qt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return oo(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),oo(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=qi,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Tr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Qt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;na(o,o===jt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(jt._ts&&(N0(jt,bu(r,jt)),D0=vi.frame),vi.frame>=y0){y0+=Mi.autoSleep||120;var s=jt._first;if((!s||!s._ts)&&Mi.autoSleep&&vi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||vi.sleep()}}},e})(El);Ci(Vn.prototype,{_lock:0,_hasPause:0,_forcing:0});AS=function(e,t,n,r,s,o,a){var l=new oi(this._pt,e,t,0,1,mp,null,s),c=0,u=0,f,d,h,m,x,p,g,v;for(l.b=n,l.e=r,n+="",r+="",(g=~r.indexOf("random("))&&(r=ra(r)),o&&(v=[n,r],o(v,e,t),n=v[0],r=v[1]),d=n.match(Bd)||[];f=Bd.exec(r);)m=f[0],x=r.substring(c,f.index),h?h=(h+1)%5:x.substr(-5)==="rgba("&&(h=1),m!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:p,c:m.charAt(1)==="="?uo(p,m)-p:parseFloat(m)-p,m:h&&h<4?Math.round:0},c=Bd.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(np.test(r)||g)&&(l.e=0),this._pt=l,l},hp=function(e,t,n,r,s,o,a,l,c,u){on(r)&&(r=r(s||0,e,o));var f=e[t],d=n!=="get"?n:on(f)?c?e[t.indexOf("set")||!on(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,h=on(f)?c?LS:e_:pp,m;if(Tn(r)&&(~r.indexOf("random(")&&(r=ra(r)),r.charAt(1)==="="&&(m=uo(d,r)+(On(d)||0),(m||m===0)&&(r=m))),!u||d!==r||Qd)return!isNaN(d*r)&&r!==""?(m=new oi(this._pt,e,t,+d||0,r-(d||0),typeof f=="boolean"?NS:t_,0,h),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!f&&!(t in e)&&Cu(t,r),AS.call(this,e,t,d,r,h,l||Mi.stringFilter,c))},CS=function(e,t,n,r,s){if(on(e)&&(e=Ml(e,s,t,n,r)),!wr(e)||e.style&&e.nodeType||Gn(e)||R0(e))return Tn(e)?Ml(e,s,t,n,r):e;var o={},a;for(a in e)o[a]=Ml(e[a],s,t,n,r);return o},fp=function(e,t,n,r,s,o){var a,l,c,u;if(xi[e]&&(a=new xi[e]).init(s,a.rawVars?t[e]:CS(t[e],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new oi(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==jo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},dp=function i(e,t,n){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,d=r.keyframes,h=r.autoRevert,m=e._dur,x=e._startAt,p=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:p,T=e._overwrite==="auto"&&!jd,y=e.timeline,w=r.easeReverse||f,S,_,b,P,C,D,I,N,B,U,W,z,J;if(y&&(!d||!s)&&(s="none"),e._ease=ao(s,Sl.ease),e._rEase=w&&(ao(w)||e._ease),e._from=!y&&!!r.runBackwards,e._from&&(e.ratio=1),!y||d&&!r.stagger){if(N=p[0]?bs(p[0]).harness:0,z=N&&r[N.prop],S=Su(r,rp),x&&(x._zTime<0&&x.progress(1),t<0&&u&&a&&!h?x.render(-1,!0):x.revert(u&&m?_u:tS),x._lazy=0),o){if(Ts(e._startAt=un.set(p,Ci({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!x&&yi(l),startAt:null,delay:0,onUpdate:c&&function(){return Ei(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Nn||!a&&!h)&&e._startAt.revert(_u),a&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!x){if(t&&(a=!1),b=Ci({overwrite:!1,data:"isFromStart",lazy:a&&!x&&yi(l),immediateRender:a,stagger:0,parent:g},S),z&&(b[N.prop]=z),Ts(e._startAt=un.set(p,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Nn?e._startAt.revert(_u):e._startAt.render(-1,!0)),e._zTime=t,!a)i(e._startAt,kt,kt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&yi(l)||l&&!m,_=0;_<p.length;_++){if(C=p[_],I=C._gsap||op(p)[_]._gsap,e._ptLookup[_]=U={},Yd[I.id]&&Ss.length&&Mu(),W=v===p?_:v.indexOf(C),N&&(B=new N).init(C,z||S,e,W,v)!==!1&&(e._pt=P=new oi(e._pt,C,B.name,0,1,B.render,B,0,B.priority),B._props.forEach(function(X){U[X]=P}),B.priority&&(D=1)),!N||z)for(b in S)xi[b]&&(B=fp(b,S,e,W,C,v))?B.priority&&(D=1):U[b]=P=hp.call(e,C,b,"get",S[b],W,v,0,r.stringFilter);e._op&&e._op[_]&&e.kill(C,e._op[_]),T&&e._pt&&(Ms=e,jt.killTweensOf(C,U,e.globalTime(t)),J=!e.parent,Ms=0),e._pt&&l&&(Yd[I.id]=1)}D&&_p(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!J,d&&t<=0&&y.render(qi,!0,!0)},RS=function(e,t,n,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,h;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,h=e._targets.length;h--;){if(u=d[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Qd=1,e.vars[t]="+=0",dp(e,a),Qd=0,l?bl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=an(n)+On(f.e)),f.b&&(f.b=u.s+On(f.b))},PS=function(e,t){var n=e[0]?bs(e[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return t;s=ea({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},IS=function(e,t,n,r){var s=t.ease||r||"power1.inOut",o,a;if(Gn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Ml=function(e,t,n,r,s){return on(e)?e.call(t,n,r,s):Tn(e)&&~e.indexOf("random(")?ra(e):e},wu=sp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",j0={};si(wu+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return j0[i]=1});wu=wu.split(",");un=(function(i){A0(e,i);function e(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:vl(r))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,m=l.keyframes,x=l.defaults,p=l.scrollTrigger,g=r.parent||jt,v=(Gn(n)||R0(n)?$r(n[0]):"length"in r)?[n]:Yi(n),T,y,w,S,_,b,P,C;if(a._targets=v.length?op(v):bl("GSAP target "+n+" not found. https://gsap.com",!Mi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,m||d||gu(c)||gu(u)){r=a.vars;var D=r.easeReverse||r.yoyoEase;if(T=a.timeline=new Vn({data:"nested",defaults:x||{},targets:g&&g.data==="nested"?g.vars.targets:v}),T.kill(),T.parent=T._dp=Yr(a),T._start=0,d||gu(c)||gu(u)){if(S=v.length,P=d&&H0(d),wr(d))for(_ in d)~wu.indexOf(_)&&(C||(C={}),C[_]=d[_]);for(y=0;y<S;y++)w=Su(r,j0),w.stagger=0,D&&(w.easeReverse=D),C&&ea(w,C),b=v[y],w.duration=+Ml(c,Yr(a),y,b,v),w.delay=(+Ml(u,Yr(a),y,b,v)||0)-a._delay,!d&&S===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),T.to(b,w,P?P(y,b,v):0),T._ease=At.none;T.duration()?c=u=0:a.timeline=0}else if(m){vl(Ci(T.vars.defaults,{ease:"none"})),T._ease=ao(m.ease||r.ease||"none");var I=0,N,B,U;if(Gn(m))m.forEach(function(W){return T.to(v,W,">")}),T.duration();else{w={};for(_ in m)_==="ease"||_==="easeEach"||IS(_,m[_],w,m.easeEach);for(_ in w)for(N=w[_].sort(function(W,z){return W.t-z.t}),I=0,y=0;y<N.length;y++)B=N[y],U={ease:B.e,duration:(B.t-(y?N[y-1].t:0))/100*c},U[_]=B.v,T.to(v,U,I),I+=U.duration;T.duration()<c&&T.to({},{duration:c-T.duration()})}}c||a.duration(c=T.duration())}else a.timeline=0;return h===!0&&!jd&&(Ms=Yr(a),jt.killTweensOf(v),Ms=0),Tr(g,Yr(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(f||!c&&!m&&a._start===Qt(g._time)&&yi(f)&&aS(Yr(a))&&g.data!=="nested")&&(a._tTime=-kt,a.render(Math.max(0,-u)||0)),p&&k0(Yr(a),p),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-kt&&!u?l:r<kt?0:r,d,h,m,x,p,g,v,T;if(!c)cS(this,r,s,o);else if(f!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=f,T=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+r,s,o);if(d=Qt(f%x),f===l?(m=this._repeat,d=c):(p=Qt(f/x),m=~~p,m&&m===p?(d=c,m--):d>c&&(d=c)),g=this._yoyo&&m&1,g&&(d=c-d),p=ta(this._tTime,x),d===a&&!o&&this._initted&&m===p)return this._tTime=f,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==x&&this._initted&&(this._lock=o=1,this.render(Qt(x*m),!0).invalidate()._lock=0)}if(!this._initted){if(z0(this,u?r:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var y=d<a;if(y!==this._inv){var w=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(y?-1:1)/w:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!s&&!p&&(Ei(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(v,h.d),h=h._next;T&&T.render(r<0?r:T._dur*T._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&Zd(this,r,s,o),Ei(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&Ei(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Zd(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Ts(this,1),!s&&!(u&&!a)&&(f||a||g)&&(Ei(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){wl||vi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||dp(this,c),u=this._ease(c/this._dur),RS(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(Iu(this,0),this.parent||F0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?_l(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Nn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Ms&&Ms.vars.overwrite!==!0)._first||_l(this),this.parent&&o!==this.timeline.totalDuration()&&na(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Yi(r):a,c=this._ptLookup,u=this._pt,f,d,h,m,x,p,g;if((!s||s==="all")&&sS(a,l))return s==="all"&&(this._pt=0),_l(this);for(f=this._op=this._op||[],s!=="all"&&(Tn(s)&&(x={},si(s,function(v){return x[v]=1}),s=x),s=PS(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){d=c[g],s==="all"?(f[g]=s,m=d,h={}):(h=f[g]=f[g]||{},m=s);for(x in m)p=d&&d[x],p&&((!("kill"in p.d)||p.d.kill(x)===!0)&&Ru(this,p,"_pt"),delete d[x]),h!=="all"&&(h[x]=1)}return this._initted&&!this._pt&&u&&_l(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return yl(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return yl(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return jt.killTweensOf(r,s,o)},e})(El);Ci(un.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});si("staggerTo,staggerFrom,staggerFromTo",function(i){un[i]=function(){var e=new Vn,t=$d.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});pp=function(e,t,n){return e[t]=n},e_=function(e,t,n){return e[t](n)},LS=function(e,t,n,r){return e[t](r.fp,n)},DS=function(e,t,n){return e.setAttribute(t,n)},Lu=function(e,t){return on(e[t])?e_:Au(e[t])&&e.setAttribute?DS:pp},t_=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},NS=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},mp=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},gp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},OS=function(e,t,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,n),s=o},US=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Ru(this,t,"_pt"):t.dep||(n=1),t=r;return!n},FS=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},_p=function(e){for(var t=e._pt,n,r,s,o;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=n}e._pt=s},oi=(function(){function i(t,n,r,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||t_,this.d=l||this,this.set=c||pp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=FS,this.m=n,this.mt=s,this.tween=r},i})();si(sp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return rp[i]=1});Ai.TweenMax=Ai.TweenLite=un;Ai.TimelineLite=Ai.TimelineMax=Vn;jt=new Vn({sortChildren:!1,defaults:Sl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Mi.stringFilter=cp;lo=[],vu={},BS=[],E0=0,kS=0,Hd=function(e){return(vu[e]||BS).map(function(t){return t()})},Al=function(){var e=Date.now(),t=[];e-E0>2&&(Hd("matchMediaInit"),lo.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,c;for(a in r)o=br.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Hd("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),E0=e,Hd("matchMedia"))},n_=(function(){function i(t,n){this.selector=n&&Jd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=kS++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){on(n)&&(s=r,r=n,n=on);var o=this,a=function(){var c=Kt,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Jd(s)),Kt=o,f=r.apply(o,arguments),on(f)&&o._r.push(f),Kt=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===on?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var r=Kt;Kt=null,n(this),Kt=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof un&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Vn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof un)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=lo.length;o--;)lo[o].id===this.id&&lo.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Al):a.removeEventListener("change",Al)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},i})(),zS=(function(){function i(t){this.contexts=[],this.scope=t,Kt&&Kt.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){wr(n)||(n={matches:n});var o=new n_(0,s||this.scope),a=o.conditions={},l,c,u;Kt&&!o.selector&&(o.selector=Kt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(c in n)c==="all"?u=1:(l=br.matchMedia(n[c]),l&&(lo.indexOf(o)<0&&lo.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Al):l.addEventListener("change",Al),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i})(),Eu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return $0(r)})},timeline:function(e){return new Vn(e)},getTweensOf:function(e,t){return jt.getTweensOf(e,t)},getProperty:function(e,t,n,r){Tn(e)&&(e=Yi(e)[0]);var s=bs(e||{}).get,o=n?U0:O0;return n==="native"&&(n=""),e&&(t?o((xi[t]&&xi[t].get||s)(e,t,n,r)):function(a,l,c){return o((xi[a]&&xi[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Yi(e),e.length>1){var r=e.map(function(u){return Hn.quickSetter(u,t,n)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var o=xi[t],a=bs(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;jo._pt=0,f.init(e,n?u+n:u,jo,0,[e]),f.render(1,f),jo._pt&&gp(1,jo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var r,s=Hn.to(e,Ci((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return jt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ao(e.ease,Sl.ease)),M0(Sl,e||{})},config:function(e){return M0(Mi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!xi[a]&&!Ai[a]&&bl(t+" effect requires "+a+" plugin.")}),kd[t]=function(a,l,c){return n(Yi(a),Ci(l||{},s),c)},o&&(Vn.prototype[t]=function(a,l,c){return this.add(kd[t](a,wr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){At[e]=ao(t)},parseEase:function(e,t){return arguments.length?ao(e,t):At},getById:function(e){return jt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Vn(e),r,s;for(n.smoothChildTiming=yi(e.smoothChildTiming),jt.remove(n),n._dp=0,n._time=n._tTime=jt._time,r=jt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof un&&r.vars.onComplete===r._targets[0]))&&Tr(n,r,r._start-r._delay),r=s;return Tr(jt,n,0),n},context:function(e,t){return e?new n_(e,t):Kt},matchMedia:function(e){return new zS(e)},matchMediaRefresh:function(){return lo.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Al()},addEventListener:function(e,t){var n=vu[e]||(vu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=vu[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:_S,wrapYoyo:xS,distribute:H0,random:X0,snap:W0,normalize:gS,getUnit:On,clamp:fS,splitColor:J0,toArray:Yi,selector:Jd,mapRange:Y0,pipe:pS,unitize:mS,interpolate:vS,shuffle:G0},install:I0,effects:kd,ticker:vi,updateRoot:Vn.updateRoot,plugins:xi,globalTimeline:jt,core:{PropTween:oi,globals:L0,Tween:un,Timeline:Vn,Animation:El,getCache:bs,_removeLinkedListItem:Ru,reverting:function(){return Nn},context:function(e){return e&&Kt&&(Kt.data.push(e),e._ctx=Kt),Kt},suppressOverwrites:function(e){return jd=e}}};si("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Eu[i]=un[i]});vi.add(Vn.updateRoot);jo=Eu.to({},{duration:0});VS=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},GS=function(e,t){var n=e._targets,r,s,o;for(r in t)for(s=n.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=VS(o,r)),o&&o.modifier&&o.modifier(t[r],e,n[s],r))},Wd=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(Tn(s)&&(l={},si(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}GS(a,s)}}}},Hn=Eu.registerPlugin({name:"attr",init:function(e,t,n,r,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Nn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Wd("roundProps",Kd),Wd("modifiers"),Wd("snap",W0))||Eu;un.version=Vn.version=Hn.version="3.15.1";P0=1;ep()&&ia();HS=At.Power0,WS=At.Power1,XS=At.Power2,qS=At.Power3,YS=At.Power4,ZS=At.Linear,$S=At.Quad,JS=At.Cubic,KS=At.Quart,QS=At.Quint,jS=At.Strong,e1=At.Elastic,t1=At.Back,n1=At.SteppedEase,i1=At.Bounce,r1=At.Sine,s1=At.Expo,o1=At.Circ});var i_,Es,oa,Tp,go,a1,r_,wp,l1,Kr,mo,aa,sa,s_,Ep,c1,u1,Er,yp,h1,f1,d1,p1,d_,p_,m1,g1,_1,x1,v1,y1,en,Si,M1,m_,S1,g_,__,Mp,Ri,o_,la,Sp,a_,l_,x_,v_,Cs,As,c_,b1,Rs,Jr,T1,u_,w1,E1,Du,Pl,y_,M_,h_,Ap,bp,Il,Nu,vp,A1,fo,Rl,po,S_,C1,R1,f_,P1,Cp,b_=_t(()=>{xp();l1=function(){return typeof window<"u"},Kr={},mo=180/Math.PI,aa=Math.PI/180,sa=Math.atan2,s_=1e8,Ep=/([A-Z])/g,c1=/(left|right|width|margin|padding|x)/i,u1=/[\s,\(]\S/,Er={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},yp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},h1=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},f1=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},d1=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},p1=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},d_=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},p_=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},m1=function(e,t,n){return e.style[t]=n},g1=function(e,t,n){return e.style.setProperty(t,n)},_1=function(e,t,n){return e._gsap[t]=n},x1=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},v1=function(e,t,n,r,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},y1=function(e,t,n,r,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},en="transform",Si=en+"Origin",M1=function i(e,t){var n=this,r=this.target,s=r.style,o=r._gsap;if(e in Kr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Er[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Jr(r,a)}):this.tfm[e]=o.x?o[e]:Jr(r,e),e===Si&&(this.tfm.zOrigin=o.zOrigin);else return Er.transform.split(",").forEach(function(a){return i.call(n,a,t)});if(this.props.indexOf(en)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Si,t,"")),e=en}(s||t)&&this.props.push(e,t,s[e])},m_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},S1=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Ep,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=wp(),(!s||!s.isStart)&&!n[en]&&(m_(n),r.zOrigin&&n[Si]&&(n[Si]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},g_=function(e,t){var n={target:e,props:[],revert:S1,save:M1};return e._gsap||Hn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},Mp=function(e,t){var n=Es.createElementNS?Es.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Es.createElement(e);return n&&n.style?n:Es.createElement(e)},Ri=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Ep,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,la(t)||t,1)||""},o_="O,Moz,ms,Ms,Webkit".split(","),la=function(e,t,n){var r=t||go,s=r.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(o_[o]+e in s););return o<0?null:(o===3?"ms":o>=0?o_[o]:"")+e},Sp=function(){l1()&&window.document&&(i_=window,Es=i_.document,oa=Es.documentElement,go=Mp("div")||{style:{}},a1=Mp("div"),en=la(en),Si=en+"Origin",go.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",__=!!la("perspective"),wp=Hn.core.reverting,Tp=1)},a_=function(e){var t=e.ownerSVGElement,n=Mp("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),oa.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),oa.removeChild(n),s},l_=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},x_=function(e){var t,n;try{t=e.getBBox()}catch{t=a_(e),n=1}return t&&(t.width||t.height)||n||(t=a_(e)),t&&!t.width&&!t.x&&!t.y?{x:+l_(e,["x","cx","x1"])||0,y:+l_(e,["y","cy","y1"])||0,width:0,height:0}:t},v_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&x_(e))},Cs=function(e,t){if(t){var n=e.style,r;t in Kr&&t!==Si&&(t=en),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(Ep,"-$1").toLowerCase())):n.removeAttribute(t)}},As=function(e,t,n,r,s,o){var a=new oi(e._pt,t,n,0,1,o?p_:d_);return e._pt=a,a.b=r,a.e=s,e._props.push(n),a},c_={deg:1,rad:1,turn:1},b1={grid:1,flex:1},Rs=function i(e,t,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=go.style,l=c1.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=r==="px",h=r==="%",m,x,p,g;if(r===o||!s||c_[r]||c_[o])return s;if(o!=="px"&&!d&&(s=i(e,t,n,"px")),g=e.getCTM&&v_(e),(h||o==="%")&&(Kr[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],an(h?s/m*f:s/100*m);if(a[l?"width":"height"]=f+(d?o:r),x=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===Es||!x.appendChild)&&(x=Es.body),p=x._gsap,p&&h&&p.width&&l&&p.time===vi.time&&!p.uncache)return an(s/p.width*f);if(h&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=f+r,m=e[u],v?e.style[t]=v:Cs(e,t)}else(h||o==="%")&&!b1[Ri(x,"display")]&&(a.position=Ri(e,"position")),x===e&&(a.position="static"),x.appendChild(go),m=go[u],x.removeChild(go),a.position="absolute";return l&&h&&(p=bs(x),p.time=vi.time,p.width=x[u]),an(d?m*s/f:m&&s?f/m*s:0)},Jr=function(e,t,n,r){var s;return Tp||Sp(),t in Er&&t!=="transform"&&(t=Er[t],~t.indexOf(",")&&(t=t.split(",")[0])),Kr[t]&&t!=="transform"?(s=Il(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Nu(Ri(e,Si))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Du[t]&&Du[t](e,t,n)||Ri(e,t)||ap(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Rs(e,t,s,n)+n:s},T1=function(e,t,n,r){if(!n||n==="none"){var s=la(t,e,1),o=s&&Ri(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Ri(e,"borderTopColor"))}var a=new oi(this._pt,e.style,t,0,1,mp),l=0,c=0,u,f,d,h,m,x,p,g,v,T,y,w;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=Ri(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(x=e.style[t],e.style[t]=r,r=Ri(e,t)||r,x?e.style[t]=x:Cs(e,t)),u=[n,r],cp(u),n=u[0],r=u[1],d=n.match(co)||[],w=r.match(co)||[],w.length){for(;f=co.exec(r);)p=f[0],v=r.substring(l,f.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(x=d[c++]||"")&&(h=parseFloat(x)||0,y=x.substr((h+"").length),p.charAt(1)==="="&&(p=uo(h,p)+y),g=parseFloat(p),T=p.substr((g+"").length),l=co.lastIndex-T.length,T||(T=T||Mi.units[t]||y,l===r.length&&(r+=T,a.e+=T)),y!==T&&(h=Rs(e,t,x,T)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:h,c:g-h,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?p_:d_;return np.test(r)&&(a.e=0),this._pt=a,a},u_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},w1=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=u_[n]||n,t[1]=u_[r]||r,t.join(" ")},E1=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Kr[a]&&(l=1,a=a==="transformOrigin"?Si:en),Cs(n,a);l&&(Cs(n,en),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Il(n,1),o.uncache=1,m_(r)))}},Du={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var o=e._pt=new oi(e._pt,t,n,0,0,E1);return o.u=r,o.pr=-10,o.tween=s,e._props.push(n),1}}},Pl=[1,0,0,1,0,0],y_={},M_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},h_=function(e){var t=Ri(e,en);return M_(t)?Pl:t.substr(7).match(tp).map(an)},Ap=function(e,t){var n=e._gsap||bs(e),r=e.style,s=h_(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Pl:s):(s===Pl&&!e.offsetParent&&e!==oa&&!n.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,oa.appendChild(e)),s=h_(e),l?r.display=l:Cs(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):oa.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},bp=function(e,t,n,r,s,o){var a=e._gsap,l=s||Ap(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,h=l[0],m=l[1],x=l[2],p=l[3],g=l[4],v=l[5],T=t.split(" "),y=parseFloat(T[0])||0,w=parseFloat(T[1])||0,S,_,b,P;n?l!==Pl&&(_=h*p-m*x)&&(b=y*(p/_)+w*(-x/_)+(x*v-p*g)/_,P=y*(-m/_)+w*(h/_)-(h*v-m*g)/_,y=b,w=P):(S=x_(e),y=S.x+(~T[0].indexOf("%")?y/100*S.width:y),w=S.y+(~(T[1]||T[0]).indexOf("%")?w/100*S.height:w)),r||r!==!1&&a.smooth?(g=y-c,v=w-u,a.xOffset=f+(g*h+v*x)-g,a.yOffset=d+(g*m+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=w,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!n,e.style[Si]="0px 0px",o&&(As(o,a,"xOrigin",c,y),As(o,a,"yOrigin",u,w),As(o,a,"xOffset",f,a.xOffset),As(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+w)},Il=function(e,t){var n=e._gsap||new up(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Ri(e,Si)||"0",u,f,d,h,m,x,p,g,v,T,y,w,S,_,b,P,C,D,I,N,B,U,W,z,J,X,R,he,Te,ee,Z,ge;return u=f=d=x=p=g=v=T=y=0,h=m=1,n.svg=!!(e.getCTM&&v_(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[en]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[en]!=="none"?l[en]:"")),r.scale=r.rotate=r.translate="none"),_=Ap(e,n.svg),n.svg&&(n.uncache?(J=e.getBBox(),c=n.xOrigin-J.x+"px "+(n.yOrigin-J.y)+"px",z=""):z=!t&&e.getAttribute("data-svg-origin"),bp(e,z||c,!!z||n.originIsAbsolute,n.smooth!==!1,_)),w=n.xOrigin||0,S=n.yOrigin||0,_!==Pl&&(D=_[0],I=_[1],N=_[2],B=_[3],u=U=_[4],f=W=_[5],_.length===6?(h=Math.sqrt(D*D+I*I),m=Math.sqrt(B*B+N*N),x=D||I?sa(I,D)*mo:0,v=N||B?sa(N,B)*mo+x:0,v&&(m*=Math.abs(Math.cos(v*aa))),n.svg&&(u-=w-(w*D+S*N),f-=S-(w*I+S*B))):(ge=_[6],ee=_[7],R=_[8],he=_[9],Te=_[10],Z=_[11],u=_[12],f=_[13],d=_[14],b=sa(ge,Te),p=b*mo,b&&(P=Math.cos(-b),C=Math.sin(-b),z=U*P+R*C,J=W*P+he*C,X=ge*P+Te*C,R=U*-C+R*P,he=W*-C+he*P,Te=ge*-C+Te*P,Z=ee*-C+Z*P,U=z,W=J,ge=X),b=sa(-N,Te),g=b*mo,b&&(P=Math.cos(-b),C=Math.sin(-b),z=D*P-R*C,J=I*P-he*C,X=N*P-Te*C,Z=B*C+Z*P,D=z,I=J,N=X),b=sa(I,D),x=b*mo,b&&(P=Math.cos(b),C=Math.sin(b),z=D*P+I*C,J=U*P+W*C,I=I*P-D*C,W=W*P-U*C,D=z,U=J),p&&Math.abs(p)+Math.abs(x)>359.9&&(p=x=0,g=180-g),h=an(Math.sqrt(D*D+I*I+N*N)),m=an(Math.sqrt(W*W+ge*ge)),b=sa(U,W),v=Math.abs(b)>2e-4?b*mo:0,y=Z?1/(Z<0?-Z:Z):0),n.svg&&(z=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!M_(Ri(e,en)),z&&e.setAttribute("transform",z))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(h*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=an(h),n.scaleY=an(m),n.rotation=an(x)+a,n.rotationX=an(p)+a,n.rotationY=an(g)+a,n.skewX=v+a,n.skewY=T+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[Si]=Nu(c)),n.xOffset=n.yOffset=0,n.force3D=Mi.force3D,n.renderTransform=n.svg?C1:__?S_:A1,n.uncache=0,n},Nu=function(e){return(e=e.split(" "))[0]+" "+e[1]},vp=function(e,t,n){var r=On(t);return an(parseFloat(t)+parseFloat(Rs(e,"x",n+"px",r)))+r},A1=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,S_(e,t)},fo="0deg",Rl="0px",po=") ",S_=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,d=n.skewX,h=n.skewY,m=n.scaleX,x=n.scaleY,p=n.transformPerspective,g=n.force3D,v=n.target,T=n.zOrigin,y="",w=g==="auto"&&e&&e!==1||g===!0;if(T&&(f!==fo||u!==fo)){var S=parseFloat(u)*aa,_=Math.sin(S),b=Math.cos(S),P;S=parseFloat(f)*aa,P=Math.cos(S),o=vp(v,o,_*P*-T),a=vp(v,a,-Math.sin(S)*-T),l=vp(v,l,b*P*-T+T)}p!==Rl&&(y+="perspective("+p+po),(r||s)&&(y+="translate("+r+"%, "+s+"%) "),(w||o!==Rl||a!==Rl||l!==Rl)&&(y+=l!==Rl||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+po),c!==fo&&(y+="rotate("+c+po),u!==fo&&(y+="rotateY("+u+po),f!==fo&&(y+="rotateX("+f+po),(d!==fo||h!==fo)&&(y+="skew("+d+", "+h+po),(m!==1||x!==1)&&(y+="scale("+m+", "+x+po),v.style[en]=y||"translate(0, 0)"},C1=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,d=n.scaleY,h=n.target,m=n.xOrigin,x=n.yOrigin,p=n.xOffset,g=n.yOffset,v=n.forceCSS,T=parseFloat(o),y=parseFloat(a),w,S,_,b,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=aa,c*=aa,w=Math.cos(l)*f,S=Math.sin(l)*f,_=Math.sin(l-c)*-d,b=Math.cos(l-c)*d,c&&(u*=aa,P=Math.tan(c-u),P=Math.sqrt(1+P*P),_*=P,b*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),w*=P,S*=P)),w=an(w),S=an(S),_=an(_),b=an(b)):(w=f,b=d,S=_=0),(T&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(T=Rs(h,"x",o,"px"),y=Rs(h,"y",a,"px")),(m||x||p||g)&&(T=an(T+m-(m*w+x*_)+p),y=an(y+x-(m*S+x*b)+g)),(r||s)&&(P=h.getBBox(),T=an(T+r/100*P.width),y=an(y+s/100*P.height)),P="matrix("+w+","+S+","+_+","+b+","+T+","+y+")",h.setAttribute("transform",P),v&&(h.style[en]=P)},R1=function(e,t,n,r,s){var o=360,a=Tn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?mo:1),c=l-r,u=r+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*s_)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*s_)%o-~~(c/o)*o)),e._pt=d=new oi(e._pt,t,n,r,c,h1),d.e=u,d.u="deg",e._props.push(n),d},f_=function(e,t){for(var n in t)e[n]=t[n];return e},P1=function(e,t,n){var r=f_({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,d,h,m;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[en]=t,a=Il(n,1),Cs(n,en),n.setAttribute("transform",c)):(c=getComputedStyle(n)[en],o[en]=t,a=Il(n,1),o[en]=c);for(l in Kr)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=On(c),m=On(u),f=h!==m?Rs(n,l,c,m):parseFloat(c),d=parseFloat(u),e._pt=new oi(e._pt,a,l,f,d-f,yp),e._pt.u=m||0,e._props.push(l));f_(a,r)};si("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",o=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(a){return e<2?i+a:"border"+a+i});Du[e>1?"border"+i:i]=function(a,l,c,u,f){var d,h;if(arguments.length<4)return d=o.map(function(m){return Jr(a,m,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},o.forEach(function(m,x){return h[m]=d[x]=d[x]||d[(x-1)/2|0]}),a.init(l,h,f)}});Cp={name:"css",register:Sp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,d,h,m,x,p,g,v,T,y,w,S,_,b,P;Tp||Sp(),this.styles=this.styles||g_(e),b=this.styles.props,this.tween=n;for(x in t)if(x!=="autoRound"&&(u=t[x],!(xi[x]&&fp(x,t,n,r,e,s)))){if(h=typeof u,m=Du[x],h==="function"&&(u=u.call(n,r,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=ra(u)),m)m(this,e,x,u,n)&&(_=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(x)+"").trim(),u+="",Zr.lastIndex=0,Zr.test(c)||(p=On(c),g=On(u),g?p!==g&&(c=Rs(e,x,c,g)+g):p&&(u+=p)),this.add(a,"setProperty",c,u,r,s,0,0,x),o.push(x),b.push(x,0,a[x]);else if(h!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,r,e,s):l[x],Tn(c)&&~c.indexOf("random(")&&(c=ra(c)),On(c+"")||c==="auto"||(c+=Mi.units[x]||On(Jr(e,x))||""),(c+"").charAt(1)==="="&&(c=Jr(e,x))):c=Jr(e,x),d=parseFloat(c),v=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),x in Er&&(x==="autoAlpha"&&(d===1&&Jr(e,"visibility")==="hidden"&&f&&(d=0),b.push("visibility",0,a.visibility),As(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),x!=="scale"&&x!=="transform"&&(x=Er[x],~x.indexOf(",")&&(x=x.split(",")[0]))),T=x in Kr,T){if(this.styles.save(x),P=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=Ri(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=Ri(e,"perspective"),C?e.style.perspective=C:Cs(e,"perspective")}f=parseFloat(u)}if(y||(w=e._gsap,w.renderTransform&&!t.parseTransform||Il(e,t.parseTransform),S=t.smoothOrigin!==!1&&w.smooth,y=this._pt=new oi(this._pt,a,en,0,1,w.renderTransform,w,0,-1),y.dep=1),x==="scale")this._pt=new oi(this._pt,w,"scaleY",w.scaleY,(v?uo(w.scaleY,v+f):f)-w.scaleY||0,yp),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){b.push(Si,0,a[Si]),u=w1(u),w.svg?bp(e,u,0,S,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==w.zOrigin&&As(this,w,"zOrigin",w.zOrigin,g),As(this,a,x,Nu(c),Nu(u)));continue}else if(x==="svgOrigin"){bp(e,u,1,S,0,this);continue}else if(x in y_){R1(this,w,x,d,v?uo(d,v+u):u);continue}else if(x==="smoothOrigin"){As(this,w,"smooth",w.smooth,u);continue}else if(x==="force3D"){w[x]=u;continue}else if(x==="transform"){P1(this,u,e);continue}}else x in a||(x=la(x)||x);if(T||(f||f===0)&&(d||d===0)&&!u1.test(u)&&x in a)p=(c+"").substr((d+"").length),f||(f=0),g=On(u)||(x in Mi.units?Mi.units[x]:p),p!==g&&(d=Rs(e,x,c,g)),this._pt=new oi(this._pt,T?w:a,x,d,(v?uo(d,v+f):f)-d,!T&&(g==="px"||x==="zIndex")&&t.autoRound!==!1?p1:yp),this._pt.u=g||0,T&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=d1):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=f1);else if(x in a)T1.call(this,e,x,c,v?v+u:u);else if(x in e)this.add(e,x,c||e[x],v?v+u:u,r,s);else if(x!=="parseTransform"){Cu(x,u);continue}T||(x in a?b.push(x,0,a[x]):typeof e[x]=="function"?b.push(x,2,e[x]()):b.push(x,1,c||e[x])),o.push(x)}}_&&_p(this)},render:function(e,t){if(t.tween._time||!wp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Jr,aliases:Er,getSetter:function(e,t,n){var r=Er[t];return r&&r.indexOf(",")<0&&(t=r),t in Kr&&t!==Si&&(e._gsap.x||Jr(e,"x"))?n&&r_===n?t==="scale"?x1:_1:(r_=n||{})&&(t==="scale"?v1:y1):e.style&&!Au(e.style[t])?m1:~t.indexOf("-")?g1:Lu(e,t)},core:{_removeProperty:Cs,_getMatrix:Ap}};Hn.utils.checkPrefix=la;Hn.core.getStyleSaver=g_;(function(i,e,t,n){var r=si(i+","+e+","+t,function(s){Kr[s]=1});si(e,function(s){Mi.units[s]="deg",y_[s]=1}),Er[r[13]]=i+","+e,si(n,function(s){var o=s.split(":");Er[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");si("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Mi.units[i]="px"});Hn.registerPlugin(Cp)});var xt,iR,T_=_t(()=>{xp();b_();xt=Hn.registerPlugin(Cp)||Hn,iR=xt.core.Tween});function w_(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function I1(i,e,t){return e&&w_(i.prototype,e),t&&w_(i,t),i}var Un,Fu,L1,bi,Ps,Is,ua,A_,_o,ha,C_,Qr,ar,R_,P_,I_,ca,ct,lr,Dl,Rp,D1,es,Nl,li,ai,Ou,Uu,Pp,Bu,Wn,xn,ci,N1,jr,ku,Ll,E_,L_,D_,ln,N_=_t(()=>{P_=function(){return Un||typeof window<"u"&&(Un=window.gsap)&&Un.registerPlugin&&Un},I_=1,ca=[],ct=[],lr=[],Dl=Date.now,Rp=function(e,t){return t},D1=function(){var e=ha.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,ct),r.push.apply(r,lr),ct=n,lr=r,Rp=function(o,a){return t[o](a)}},es=function(e,t){return~lr.indexOf(e)&&lr[lr.indexOf(e)+1][t]},Nl=function(e){return!!~C_.indexOf(e)},li=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},ai=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Ou="scrollLeft",Uu="scrollTop",Pp=function(){return Qr&&Qr.isPressed||ct.cache++},Bu=function(e,t){var n=function r(s){if(s||s===0){I_&&bi.history.scrollRestoration!=="manual"&&(bi.history.scrollRestoration="manual");var o=Qr&&Qr.isPressed;s=r.v=Math.round(s)||(Qr&&Qr.iOS?1:0),e(s),r.cacheID=ct.cache,o&&Rp("ss",s)}else(t||ct.cache!==r.cacheID||Rp("ref"))&&(r.cacheID=ct.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Wn={s:Ou,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Bu(function(i){return arguments.length?bi.scrollTo(i,xn.sc()):bi.pageXOffset||Ps[Ou]||Is[Ou]||ua[Ou]||0})},xn={s:Uu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Wn,sc:Bu(function(i){return arguments.length?bi.scrollTo(Wn.sc(),i):bi.pageYOffset||Ps[Uu]||Is[Uu]||ua[Uu]||0})},ci=function(e,t){return(t&&t._ctx&&t._ctx.selector||Un.utils.toArray)(e)[0]||(typeof e=="string"&&Un.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},N1=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},jr=function(e,t){var n=t.s,r=t.sc;Nl(e)&&(e=Ps.scrollingElement||Is);var s=ct.indexOf(e),o=r===xn.sc?1:2;!~s&&(s=ct.push(e)-1),ct[s+o]||li(e,"scroll",Pp);var a=ct[s+o],l=a||(ct[s+o]=Bu(es(e,n),!0)||(Nl(e)?r:Bu(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Un.getProperty(e,"scrollBehavior")==="smooth"),l},ku=function(e,t,n){var r=e,s=e,o=Dl(),a=o,l=t||50,c=Math.max(500,l*3),u=function(m,x){var p=Dl();x||p-o>l?(s=r,r=m,a=o,o=p):n?r+=m:r=s+(m-s)/(p-a)*(o-a)},f=function(){s=r=n?0:r,a=o=0},d=function(m){var x=a,p=s,g=Dl();return(m||m===0)&&m!==r&&u(m),o===a||g-a>c?0:(r+(n?p:-p))/((n?g:o)-x)*1e3};return{update:u,reset:f,getVelocity:d}},Ll=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},E_=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},L_=function(){ha=Un.core.globals().ScrollTrigger,ha&&ha.core&&D1()},D_=function(e){return Un=e||P_(),!Fu&&Un&&typeof document<"u"&&document.body&&(bi=window,Ps=document,Is=Ps.documentElement,ua=Ps.body,C_=[bi,Ps,Is,ua],L1=Un.utils.clamp,R_=Un.core.context||function(){},_o="onpointerenter"in ua?"pointer":"mouse",A_=ln.isTouch=bi.matchMedia&&bi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in bi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,ar=ln.eventTypes=("ontouchstart"in Is?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Is?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return I_=0},500),Fu=1),ha||L_(),Fu};Wn.op=xn;ct.cache=0;ln=(function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){Fu||D_(Un)||console.warn("Please gsap.registerPlugin(Observer)"),ha||L_();var r=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,d=n.onStopDelay,h=n.ignore,m=n.wheelSpeed,x=n.event,p=n.onDragStart,g=n.onDragEnd,v=n.onDrag,T=n.onPress,y=n.onRelease,w=n.onRight,S=n.onLeft,_=n.onUp,b=n.onDown,P=n.onChangeX,C=n.onChangeY,D=n.onChange,I=n.onToggleX,N=n.onToggleY,B=n.onHover,U=n.onHoverEnd,W=n.onMove,z=n.ignoreCheck,J=n.isNormalizer,X=n.onGestureStart,R=n.onGestureEnd,he=n.onWheel,Te=n.onEnable,ee=n.onDisable,Z=n.onClick,ge=n.scrollSpeed,we=n.capture,Me=n.allowClicks,ve=n.lockAxis,Ne=n.onLockAxis;this.target=a=ci(a)||Is,this.vars=n,h&&(h=Un.utils.toArray(h)),r=r||1e-9,s=s||0,m=m||1,ge=ge||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(bi.getComputedStyle(ua).lineHeight)||22);var tt,Ue,Fe,_e,$,de,ae,F=this,pe=0,ze=0,Se=n.passive||!u&&n.passive!==!1,De=jr(a,Wn),qe=jr(a,xn),We=De(),O=qe(),Pe=~o.indexOf("touch")&&!~o.indexOf("pointer")&&ar[0]==="pointerdown",Oe=Nl(a),He=a.ownerDocument||Ps,k=[0,0,0],te=[0,0,0],Q=0,ce=function(){return Q=Dl()},E=function(xe,ne){return(F.event=xe)&&h&&N1(xe.target,h)||ne&&Pe&&xe.pointerType!=="touch"||z&&z(xe,ne)},M=function(){F._vx.reset(),F._vy.reset(),Ue.pause(),f&&f(F)},V=function(){var xe=F.deltaX=E_(k),ne=F.deltaY=E_(te),fe=Math.abs(xe)>=r,ye=Math.abs(ne)>=r;D&&(fe||ye)&&D(F,xe,ne,k,te),fe&&(w&&F.deltaX>0&&w(F),S&&F.deltaX<0&&S(F),P&&P(F),I&&F.deltaX<0!=pe<0&&I(F),pe=F.deltaX,k[0]=k[1]=k[2]=0),ye&&(b&&F.deltaY>0&&b(F),_&&F.deltaY<0&&_(F),C&&C(F),N&&F.deltaY<0!=ze<0&&N(F),ze=F.deltaY,te[0]=te[1]=te[2]=0),(_e||Fe)&&(W&&W(F),Fe&&(p&&Fe===1&&p(F),v&&v(F),Fe=0),_e=!1),de&&!(de=!1)&&Ne&&Ne(F),$&&(he(F),$=!1),tt=0},ue=function(xe,ne,fe){k[fe]+=xe,te[fe]+=ne,F._vx.update(xe),F._vy.update(ne),c?tt||(tt=requestAnimationFrame(V)):V()},se=function(xe,ne){ve&&!ae&&(F.axis=ae=Math.abs(xe)>Math.abs(ne)?"x":"y",de=!0),ae!=="y"&&(k[2]+=xe,F._vx.update(xe,!0)),ae!=="x"&&(te[2]+=ne,F._vy.update(ne,!0)),c?tt||(tt=requestAnimationFrame(V)):V()},be=function(xe){if(!E(xe,1)){xe=Ll(xe,u);var ne=xe.clientX,fe=xe.clientY,ye=ne-F.x,re=fe-F.y,Re=F.isDragging;F.x=ne,F.y=fe,(Re||(ye||re)&&(Math.abs(F.startX-ne)>=s||Math.abs(F.startY-fe)>=s))&&(Fe||(Fe=Re?2:1),Re||(F.isDragging=!0),se(ye,re))}},Ce=F.onPress=function(le){E(le,1)||le&&le.button||(F.axis=ae=null,Ue.pause(),F.isPressed=!0,le=Ll(le),pe=ze=0,F.startX=F.x=le.clientX,F.startY=F.y=le.clientY,F._vx.reset(),F._vy.reset(),li(J?a:He,ar[1],be,Se,!0),F.deltaX=F.deltaY=0,T&&T(F))},Y=F.onRelease=function(le){if(!E(le,1)){ai(J?a:He,ar[1],be,!0);var xe=!isNaN(F.y-F.startY),ne=F.isDragging,fe=ne&&(Math.abs(F.x-F.startX)>3||Math.abs(F.y-F.startY)>3),ye=Ll(le);!fe&&xe&&(F._vx.reset(),F._vy.reset(),u&&Me&&Un.delayedCall(.08,function(){if(Dl()-Q>300&&!le.defaultPrevented){if(le.target.click)le.target.click();else if(He.createEvent){var re=He.createEvent("MouseEvents");re.initMouseEvent("click",!0,!0,bi,1,ye.screenX,ye.screenY,ye.clientX,ye.clientY,!1,!1,!1,!1,0,null),le.target.dispatchEvent(re)}}})),F.isDragging=F.isGesturing=F.isPressed=!1,f&&ne&&!J&&Ue.restart(!0),Fe&&V(),g&&ne&&g(F),y&&y(F,fe)}},oe=function(xe){return xe.touches&&xe.touches.length>1&&(F.isGesturing=!0)&&X(xe,F.isDragging)},Ae=function(){return(F.isGesturing=!1)||R(F)},Ve=function(xe){if(!E(xe)){var ne=De(),fe=qe();ue((ne-We)*ge,(fe-O)*ge,1),We=ne,O=fe,f&&Ue.restart(!0)}},L=function(xe){if(!E(xe)){xe=Ll(xe,u),he&&($=!0);var ne=(xe.deltaMode===1?l:xe.deltaMode===2?bi.innerHeight:1)*m;ue(xe.deltaX*ne,xe.deltaY*ne,0),f&&!J&&Ue.restart(!0)}},ie=function(xe){if(!E(xe)){var ne=xe.clientX,fe=xe.clientY,ye=ne-F.x,re=fe-F.y;F.x=ne,F.y=fe,_e=!0,f&&Ue.restart(!0),(ye||re)&&se(ye,re)}},me=function(xe){F.event=xe,B(F)},Ee=function(xe){F.event=xe,U(F)},Ie=function(xe){return E(xe)||Ll(xe,u)&&Z(F)};Ue=F._dc=Un.delayedCall(d||.25,M).pause(),F.deltaX=F.deltaY=0,F._vx=ku(0,50,!0),F._vy=ku(0,50,!0),F.scrollX=De,F.scrollY=qe,F.isDragging=F.isGesturing=F.isPressed=!1,R_(this),F.enable=function(le){return F.isEnabled||(li(Oe?He:a,"scroll",Pp),o.indexOf("scroll")>=0&&li(Oe?He:a,"scroll",Ve,Se,we),o.indexOf("wheel")>=0&&li(a,"wheel",L,Se,we),(o.indexOf("touch")>=0&&A_||o.indexOf("pointer")>=0)&&(li(a,ar[0],Ce,Se,we),li(He,ar[2],Y),li(He,ar[3],Y),Me&&li(a,"click",ce,!0,!0),Z&&li(a,"click",Ie),X&&li(He,"gesturestart",oe),R&&li(He,"gestureend",Ae),B&&li(a,_o+"enter",me),U&&li(a,_o+"leave",Ee),W&&li(a,_o+"move",ie)),F.isEnabled=!0,F.isDragging=F.isGesturing=F.isPressed=_e=Fe=!1,F._vx.reset(),F._vy.reset(),We=De(),O=qe(),le&&le.type&&Ce(le),Te&&Te(F)),F},F.disable=function(){F.isEnabled&&(ca.filter(function(le){return le!==F&&Nl(le.target)}).length||ai(Oe?He:a,"scroll",Pp),F.isPressed&&(F._vx.reset(),F._vy.reset(),ai(J?a:He,ar[1],be,!0)),ai(Oe?He:a,"scroll",Ve,we),ai(a,"wheel",L,we),ai(a,ar[0],Ce,we),ai(He,ar[2],Y),ai(He,ar[3],Y),ai(a,"click",ce,!0),ai(a,"click",Ie),ai(He,"gesturestart",oe),ai(He,"gestureend",Ae),ai(a,_o+"enter",me),ai(a,_o+"leave",Ee),ai(a,_o+"move",ie),F.isEnabled=F.isPressed=F.isDragging=!1,ee&&ee(F))},F.kill=F.revert=function(){F.disable();var le=ca.indexOf(F);le>=0&&ca.splice(le,1),Qr===F&&(Qr=0)},ca.push(F),J&&Nl(a)&&(Qr=F),F.enable(x)},I1(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i})();ln.version="3.15.1";ln.create=function(i){return new ln(i)};ln.register=D_;ln.getAll=function(){return ca.slice()};ln.getById=function(i){return ca.filter(function(e){return e.vars.id===i})[0]};P_()&&Un.registerPlugin(ln)});var Ye,ma,mt,Ft,Li,Ot,Wp,th,Yl,Vl,Ul,zu,Xn,rh,Fp,hi,O_,U_,ga,Q_,Ip,j_,ui,Bp,ex,tx,Ls,kp,Xp,_a,qp,Ds,zp,Lp,Vu,qn,Dp,Ji,Fl,F_,B_,O1,k_,z_,Ar,Bl,nx,ix,bo,rx,sx,U1,F1,Cr,Gu,Ii,Yn,kl,xo,Ol,fa,da,ox,ax,Yp,Zp,yo,Mo,Gl,Hl,Wl,Xl,vn,Zi,va,$p,wn,$i,B1,V_,ts,nh,lx,k1,Jp,z1,Hu,In,Pn,Wu,G_,Xu,ih,Ju,qu,Ku,pt,Vp,Zl,H_,pa,Np,zl,To,V1,cx,wo,Pi,ux,hx,Kp,fx,fi,So,W_,G1,dx,X_,vo,Gp,Qu,ql,ns,Hp,ju,H1,Op,W1,xa,Yu,X1,eh,q_,q1,Y_,px,Zu,Z_,at,$_,Up,$u,Y1,mx,Z1,J_,K_,$1,gx=_t(()=>{N_();Vu=1,qn=Date.now,Dp=qn(),Ji=0,Fl=0,F_=function(e,t,n){var r=Ii(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},B_=function(e,t){return t&&(!Ii(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},O1=function i(){return Fl&&requestAnimationFrame(i)},k_=function(){return rh=1},z_=function(){return rh=0},Ar=function(e){return e},Bl=function(e){return Math.round(e*1e5)/1e5||0},nx=function(){return typeof window<"u"},ix=function(){return Ye||nx()&&(Ye=window.gsap)&&Ye.registerPlugin&&Ye},bo=function(e){return!!~Wp.indexOf(e)},rx=function(e){return(e==="Height"?qp:mt["inner"+e])||Li["client"+e]||Ot["client"+e]},sx=function(e){return es(e,"getBoundingClientRect")||(bo(e)?function(){return eh.width=mt.innerWidth,eh.height=qp,eh}:function(){return ts(e)})},U1=function(e,t,n){var r=n.d,s=n.d2,o=n.a;return(o=es(e,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(t?rx(s):e["client"+s])||0}},F1=function(e,t){return!t||~lr.indexOf(e)?sx(e):function(){return eh}},Cr=function(e,t){var n=t.s,r=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+r)&&(o=es(e,n))?o()-sx(e)()[s]:bo(e)?(Li[n]||Ot[n])-rx(r):e[n]-e["offset"+r])},Gu=function(e,t){for(var n=0;n<ga.length;n+=3)(!t||~t.indexOf(ga[n+1]))&&e(ga[n],ga[n+1],ga[n+2])},Ii=function(e){return typeof e=="string"},Yn=function(e){return typeof e=="function"},kl=function(e){return typeof e=="number"},xo=function(e){return typeof e=="object"},Ol=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},fa=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},da=Math.abs,ox="left",ax="top",Yp="right",Zp="bottom",yo="width",Mo="height",Gl="Right",Hl="Left",Wl="Top",Xl="Bottom",vn="padding",Zi="margin",va="Width",$p="Height",wn="px",$i=function(e){return mt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},B1=function(e){var t=$i(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},V_=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},ts=function(e,t){var n=t&&$i(e)[Fp]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ye.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},nh=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},lx=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},k1=function(e){return function(t){return Ye.utils.snap(lx(e),t)}},Jp=function(e){var t=Ye.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return t(r);if(s>0){for(r-=o,a=0;a<n.length;a++)if(n[a]>=r)return n[a];return n[a-1]}else for(a=n.length,r+=o;a--;)if(n[a]<=r)return n[a];return n[0]}:function(r,s,o){o===void 0&&(o=.001);var a=t(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:t(s<0?r-e:r+e)}},z1=function(e){return function(t,n){return Jp(lx(e))(t,n.direction)}},Hu=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},In=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},Pn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Wu=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},G_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Xu={toggleActions:"play",anticipatePin:0},ih={top:0,left:0,center:.5,bottom:1,right:1},Ju=function(e,t){if(Ii(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in ih?ih[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},qu=function(e,t,n,r,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,d=s.indent,h=s.fontWeight,m=Ft.createElement("div"),x=bo(n)||es(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,g=x?Ot:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,T=v?c:u,y="border-color:"+T+";font-size:"+f+";color:"+T+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((p||l)&&x?"fixed;":"absolute;"),(p||l||!x)&&(y+=(r===xn?Yp:Zp)+":"+(o+parseFloat(d))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=y,m.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(m,g.children[0]):g.appendChild(m),m._offset=m["offset"+r.op.d2],Ku(m,0,r,v),m},Ku=function(e,t,n,r){var s={display:"block"},o=n[r?"os2":"p2"],a=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+o+va]=1,s["border"+a+va]=0,s[n.p]=t+"px",Ye.set(e,s)},pt=[],Vp={},H_=function(){return qn()-Ji>34&&(Zl||(Zl=requestAnimationFrame(ns)))},pa=function(){(!ui||!ui.isPressed||ui.startX>Ot.clientWidth)&&(ct.cache++,ui?Zl||(Zl=requestAnimationFrame(ns)):ns(),Ji||wo("scrollStart"),Ji=qn())},Np=function(){tx=mt.innerWidth,ex=mt.innerHeight},zl=function(e){ct.cache++,(e===!0||!Xn&&!j_&&!Ft.fullscreenElement&&!Ft.webkitFullscreenElement&&(!Bp||tx!==mt.innerWidth||Math.abs(mt.innerHeight-ex)>mt.innerHeight*.25))&&th.restart(!0)},To={},V1=[],cx=function i(){return Pn(at,"scrollEnd",i)||vo(!0)},wo=function(e){return To[e]&&To[e].map(function(t){return t()})||V1},Pi=[],ux=function(e){for(var t=0;t<Pi.length;t+=5)(!e||Pi[t+4]&&Pi[t+4].query===e)&&(Pi[t].style.cssText=Pi[t+1],Pi[t].getBBox&&Pi[t].setAttribute("transform",Pi[t+2]||""),Pi[t+3].uncache=1)},hx=function(){ct.cache++,ct.forEach(function(e){return Yn(e)&&(e.rec=e())})},Kp=function(e,t){var n;for(hi=0;hi<pt.length;hi++)n=pt[hi],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Ds=!0,t&&ux(t),t||wo("revert")},fx=function(e,t){ct.cache++,(t||!fi)&&ct.forEach(function(n){return Yn(n)&&n.cacheID++&&(n.rec=0)}),Ii(e)&&(Xp=e,mt.history.scrollRestoration!==e&&(mt.history.scrollRestoration=e))},So=0,G1=function(){if(W_!==So){var e=W_=So;requestAnimationFrame(function(){return e===So&&vo(!0)})}},dx=function(){Ot.appendChild(_a),qp=!ui&&_a.offsetHeight||mt.innerHeight,Ot.removeChild(_a)},X_=function(e){return Yl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},vo=function(e,t){if(Li=Ft.documentElement,Ot=Ft.body,Wp=[mt,Ft,Li,Ot],Ji&&!e&&!Ds){In(at,"scrollEnd",cx);return}dx(),fi=at.isRefreshing=!0,Ds||hx();var n=wo("refreshInit");Q_&&at.sort(),t||Kp(),ct.forEach(function(r){Yn(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),pt.slice(0).forEach(function(r){return r.refresh()}),Ds=!1,pt.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),zp=1,X_(!0),pt.forEach(function(r){var s=Cr(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),X_(!1),zp=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),ct.forEach(function(r){Yn(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),fx(Xp,1),th.pause(),So++,fi=2,ns(2),pt.forEach(function(r){return Yn(r.vars.onRefresh)&&r.vars.onRefresh(r)}),fi=at.isRefreshing=!1,wo("refresh")},Gp=0,Qu=1,ns=function(e){if(e===2||!fi&&!Ds){at.isUpdating=!0,ql&&ql.update(0);var t=pt.length,n=qn(),r=n-Dp>=50,s=t&&pt[0].scroll();if(Qu=Gp>s?-1:1,fi||(Gp=s),r&&(Ji&&!rh&&n-Ji>200&&(Ji=0,wo("scrollEnd")),Ul=Dp,Dp=n),Qu<0){for(hi=t;hi-- >0;)pt[hi]&&pt[hi].update(0,r);Qu=1}else for(hi=0;hi<t;hi++)pt[hi]&&pt[hi].update(0,r);at.isUpdating=!1}Zl=0},Hp=[ox,ax,Zp,Yp,Zi+Xl,Zi+Gl,Zi+Wl,Zi+Hl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],ju=Hp.concat([yo,Mo,"boxSizing","max"+va,"max"+$p,"position",Zi,vn,vn+Wl,vn+Gl,vn+Xl,vn+Hl]),H1=function(e,t,n){xa(n);var r=e._gsap;if(r.spacerIsNative)xa(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Op=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=Hp.length,o=t.style,a=e.style,l;s--;)l=Hp[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Zp]=a[Yp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[yo]=nh(e,Wn)+wn,o[Mo]=nh(e,xn)+wn,o[vn]=a[Zi]=a[ax]=a[ox]="0",xa(r),a[yo]=a["max"+va]=n[yo],a[Mo]=a["max"+$p]=n[Mo],a[vn]=n[vn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},W1=/([A-Z])/g,xa=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,o;for((e.t._gsap||Ye.core.getCache(e.t)).uncache=1;r<n;r+=2)o=e[r+1],s=e[r],o?t[s]=o:t[s]&&t.removeProperty(s.replace(W1,"-$1").toLowerCase())}},Yu=function(e){for(var t=ju.length,n=e.style,r=[],s=0;s<t;s++)r.push(ju[s],n[ju[s]]);return r.t=e,r},X1=function(e,t,n){for(var r=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],r.push(a,a in t?t[a]:e[o+1]);return r.t=e.t,r},eh={left:0,top:0},q_=function(e,t,n,r,s,o,a,l,c,u,f,d,h,m){Yn(e)&&(e=e(l)),Ii(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?Ju("0"+e.substr(3),n):0));var x=h?h.time():0,p,g,v;if(h&&h.seek(0),isNaN(e)||(e=+e),kl(e))h&&(e=Ye.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,e)),a&&Ku(a,n,r,!0);else{Yn(t)&&(t=t(l));var T=(e||"0").split(" "),y,w,S,_;v=ci(t,l)||Ot,y=ts(v)||{},(!y||!y.left&&!y.top)&&$i(v).display==="none"&&(_=v.style.display,v.style.display="block",y=ts(v),_?v.style.display=_:v.style.removeProperty("display")),w=Ju(T[0],y[r.d]),S=Ju(T[1]||"0",n),e=y[r.p]-c[r.p]-u+w+s-S,a&&Ku(a,S,r,n-S<20||a._isStart&&S>20),n-=n-S}if(m&&(l[m]=e||-.001,e<0&&(e=0)),o){var b=e+n,P=o._isStart;p="scroll"+r.d2,Ku(o,b,r,P&&b>20||!P&&(f?Math.max(Ot[p],Li[p]):o.parentNode[p])<=b+1),f&&(c=ts(a),f&&(o.style[r.op.p]=c[r.op.p]-r.op.m-o._offset+wn))}return h&&v&&(p=ts(v),h.seek(d),g=ts(v),h._caScrollDist=p[r.p]-g[r.p],e=e/h._caScrollDist*d),h&&h.seek(x),h?e:Math.round(e)},q1=/(webkit|moz|length|cssText|inset)/i,Y_=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,o,a;if(t===Ot){e._stOrig=s.cssText,a=$i(e);for(o in a)!+o&&!q1.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=r}else s.cssText=e._stOrig;Ye.core.getCache(e).uncache=1,t.appendChild(e)}},px=function(e,t,n){var r=t,s=r;return function(o){var a=Math.round(e());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=r,r=Math.round(o),r}},Zu=function(e,t,n){var r={};r[t.p]="+="+n,Ye.set(e,r)},Z_=function(e,t){var n=jr(e,t),r="_scroll"+t.p2,s=function o(a,l,c,u,f){var d=o.tween,h=l.onComplete,m={};c=c||n();var x=px(n,c,function(){d.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,d&&d.kill(),l[r]=a,l.inherit=!1,l.modifiers=m,m[r]=function(){return x(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){ct.cache++,o.tween&&ns()},l.onComplete=function(){o.tween=0,h&&h.call(d)},d=o.tween=Ye.to(e,l),d};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},In(e,"wheel",n.wheelHandler),at.isTouch&&In(e,"touchmove",n.wheelHandler),s},at=(function(){function i(t,n){ma||i.register(Ye)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),kp(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Fl){this.update=this.refresh=this.kill=Ar;return}n=V_(Ii(n)||kl(n)||n.nodeType?{trigger:n}:n,Xu);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,d=s.trigger,h=s.pin,m=s.pinSpacing,x=s.invalidateOnRefresh,p=s.anticipatePin,g=s.onScrubComplete,v=s.onSnapComplete,T=s.once,y=s.snap,w=s.pinReparent,S=s.pinSpacer,_=s.containerAnimation,b=s.fastScrollEnd,P=s.preventOverlaps,C=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Wn:xn,D=!f&&f!==0,I=ci(n.scroller||mt),N=Ye.core.getCache(I),B=bo(I),U=("pinType"in n?n.pinType:es(I,"pinType")||B&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],z=D&&n.toggleActions.split(" "),J="markers"in n?n.markers:Xu.markers,X=B?0:parseFloat($i(I)["border"+C.p2+va])||0,R=this,he=n.onRefreshInit&&function(){return n.onRefreshInit(R)},Te=U1(I,B,C),ee=F1(I,B),Z=0,ge=0,we=0,Me=jr(I,C),ve,Ne,tt,Ue,Fe,_e,$,de,ae,F,pe,ze,Se,De,qe,We,O,Pe,Oe,He,k,te,Q,ce,E,M,V,ue,se,be,Ce,Y,oe,Ae,Ve,L,ie,me,Ee;if(R._startClamp=R._endClamp=!1,R._dir=C,p*=45,R.scroller=I,R.scroll=_?_.time.bind(_):Me,Ue=Me(),Ds&&Me.rec==null&&(Me.rec=Ue),R.vars=n,r=r||n.animation,"refreshPriority"in n&&(Q_=1,n.refreshPriority===-9999&&(ql=R)),N.tweenScroll=N.tweenScroll||{top:Z_(I,xn),left:Z_(I,Wn)},R.tweenTo=ve=N.tweenScroll[C.p],R.scrubDuration=function(fe){oe=kl(fe)&&fe,oe?Y?Y.duration(fe):Y=Ye.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:oe,paused:!0,onComplete:function(){return g&&g(R)}}):(Y&&Y.progress(1).kill(),Y=0)},r&&(r.vars.lazy=!1,r._initted&&!R.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),R.animation=r.pause(),r.scrollTrigger=R,R.scrubDuration(f),be=0,l||(l=r.vars.id)),y&&((!xo(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Ot.style&&Ye.set(B?[Ot,Li]:I,{scrollBehavior:"auto"}),ct.forEach(function(fe){return Yn(fe)&&fe.target===(B?Ft.scrollingElement||Li:I)&&(fe.smooth=!1)}),tt=Yn(y.snapTo)?y.snapTo:y.snapTo==="labels"?k1(r):y.snapTo==="labelsDirectional"?z1(r):y.directional!==!1?function(fe,ye){return Jp(y.snapTo)(fe,qn()-ge<500?0:ye.direction)}:Ye.utils.snap(y.snapTo),Ae=y.duration||{min:.1,max:2},Ae=xo(Ae)?Vl(Ae.min,Ae.max):Vl(Ae,Ae),Ve=Ye.delayedCall(y.delay||oe/2||.1,function(){var fe=Me(),ye=qn()-ge<500,re=ve.tween;if((ye||Math.abs(R.getVelocity())<10)&&!re&&!rh&&Z!==fe){var Re=(fe-_e)/De,st=r&&!D?r.totalProgress():Re,Qe=ye?0:(st-Ce)/(qn()-Ul)*1e3||0,ot=Ye.utils.clamp(-Re,1-Re,da(Qe/2)*Qe/.185),ft=Re+(y.inertia===!1?0:ot),Dt,St,bt=y,Ht=bt.onStart,Et=bt.onInterrupt,_n=bt.onComplete;if(Dt=tt(ft,R),kl(Dt)||(Dt=ft),St=Math.max(0,Math.round(_e+Dt*De)),fe<=$&&fe>=_e&&St!==fe){if(re&&!re._initted&&re.data<=da(St-fe))return;y.inertia===!1&&(ot=Dt-Re),ve(St,{duration:Ae(da(Math.max(da(ft-st),da(Dt-st))*.185/Qe/.05||0)),ease:y.ease||"power3",data:da(St-fe),onInterrupt:function(){return Ve.restart(!0)&&Et&&fa(R,Et)},onComplete:function(){R.update(),Z=Me(),r&&!D&&(Y?Y.resetTo("totalProgress",Dt,r._tTime/r._tDur):r.progress(Dt)),be=Ce=r&&!D?r.totalProgress():R.progress,v&&v(R),_n&&fa(R,_n)}},fe,ot*De,St-fe-ot*De),Ht&&fa(R,Ht,ve.tween)}}else R.isActive&&Z!==fe&&Ve.restart(!0)}).pause()),l&&(Vp[l]=R),d=R.trigger=ci(d||h!==!0&&h),Ee=d&&d._gsap&&d._gsap.stRevert,Ee&&(Ee=Ee(R)),h=h===!0?d:ci(h),Ii(a)&&(a={targets:d,className:a}),h&&(m===!1||m===Zi||(m=!m&&h.parentNode&&h.parentNode.style&&$i(h.parentNode).display==="flex"?!1:vn),R.pin=h,Ne=Ye.core.getCache(h),Ne.spacer?qe=Ne.pinState:(S&&(S=ci(S),S&&!S.nodeType&&(S=S.current||S.nativeElement),Ne.spacerIsNative=!!S,S&&(Ne.spacerState=Yu(S))),Ne.spacer=Pe=S||Ft.createElement("div"),Pe.classList.add("pin-spacer"),l&&Pe.classList.add("pin-spacer-"+l),Ne.pinState=qe=Yu(h)),n.force3D!==!1&&Ye.set(h,{force3D:!0}),R.spacer=Pe=Ne.spacer,se=$i(h),ce=se[m+C.os2],He=Ye.getProperty(h),k=Ye.quickSetter(h,C.a,wn),Op(h,Pe,se),O=Yu(h)),J){ze=xo(J)?V_(J,G_):G_,F=qu("scroller-start",l,I,C,ze,0),pe=qu("scroller-end",l,I,C,ze,0,F),Oe=F["offset"+C.op.d2];var Ie=ci(es(I,"content")||I);de=this.markerStart=qu("start",l,Ie,C,ze,Oe,0,_),ae=this.markerEnd=qu("end",l,Ie,C,ze,Oe,0,_),_&&(me=Ye.quickSetter([de,ae],C.a,wn)),!U&&!(lr.length&&es(I,"fixedMarkers")===!0)&&(B1(B?Ot:I),Ye.set([F,pe],{force3D:!0}),M=Ye.quickSetter(F,C.a,wn),ue=Ye.quickSetter(pe,C.a,wn))}if(_){var le=_.vars.onUpdate,xe=_.vars.onUpdateParams;_.eventCallback("onUpdate",function(){R.update(0,0,1),le&&le.apply(_,xe||[])})}if(R.previous=function(){return pt[pt.indexOf(R)-1]},R.next=function(){return pt[pt.indexOf(R)+1]},R.revert=function(fe,ye){if(!ye)return R.kill(!0);var re=fe!==!1||!R.enabled,Re=Xn;re!==R.isReverted&&(re&&(L=Math.max(Me(),R.scroll.rec||0),we=R.progress,ie=r&&r.progress()),de&&[de,ae,F,pe].forEach(function(st){return st.style.display=re?"none":"block"}),re&&(Xn=R,R.update(re)),h&&(!w||!R.isActive)&&(re?H1(h,Pe,qe):Op(h,Pe,$i(h),E)),re||R.update(re),Xn=Re,R.isReverted=re)},R.refresh=function(fe,ye,re,Re){if(!((Xn||!R.enabled)&&!ye)){if(h&&fe&&Ji){In(i,"scrollEnd",cx);return}!fi&&he&&he(R),Xn=R,ve.tween&&!re&&(ve.tween.kill(),ve.tween=0),Y&&Y.pause(),x&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(q){return q.vars.immediateRender&&q.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var st=Te(),Qe=ee(),ot=_?_.duration():Cr(I,C),ft=De<=.01||!De,Dt=0,St=Re||0,bt=xo(re)?re.end:n.end,Ht=n.endTrigger||d,Et=xo(re)?re.start:n.start||(n.start===0||!d?0:h?"0 0":"0 100%"),_n=R.pinnedContainer=n.pinnedContainer&&ci(n.pinnedContainer,R),ii=d&&Math.max(0,pt.indexOf(R))||0,vt=ii,dt,yt,Bn,sr,cn,rn,Wi,gl,pu,vs,A,G,j;for(J&&xo(re)&&(G=Ye.getProperty(F,C.p),j=Ye.getProperty(pe,C.p));vt-- >0;)rn=pt[vt],rn.end||rn.refresh(0,1)||(Xn=R),Wi=rn.pin,Wi&&(Wi===d||Wi===h||Wi===_n)&&!rn.isReverted&&(vs||(vs=[]),vs.unshift(rn),rn.revert(!0,!0)),rn!==pt[vt]&&(ii--,vt--);for(Yn(Et)&&(Et=Et(R)),Et=F_(Et,"start",R),_e=q_(Et,d,st,C,Me(),de,F,R,Qe,X,U,ot,_,R._startClamp&&"_startClamp")||(h?-.001:0),Yn(bt)&&(bt=bt(R)),Ii(bt)&&!bt.indexOf("+=")&&(~bt.indexOf(" ")?bt=(Ii(Et)?Et.split(" ")[0]:"")+bt:(Dt=Ju(bt.substr(2),st),bt=Ii(Et)?Et:(_?Ye.utils.mapRange(0,_.duration(),_.scrollTrigger.start,_.scrollTrigger.end,_e):_e)+Dt,Ht=d)),bt=F_(bt,"end",R),$=Math.max(_e,q_(bt||(Ht?"100% 0":ot),Ht,st,C,Me()+Dt,ae,pe,R,Qe,X,U,ot,_,R._endClamp&&"_endClamp"))||-.001,Dt=0,vt=ii;vt--;)rn=pt[vt]||{},Wi=rn.pin,Wi&&rn.start-rn._pinPush<=_e&&!_&&rn.end>0&&(dt=rn.end-(R._startClamp?Math.max(0,rn.start):rn.start),(Wi===d&&rn.start-rn._pinPush<_e||Wi===_n)&&isNaN(Et)&&(Dt+=dt*(1-rn.progress)),Wi===h&&(St+=dt));if(_e+=Dt,$+=Dt,R._startClamp&&(R._startClamp+=Dt),R._endClamp&&!fi&&(R._endClamp=$||-.001,$=Math.min($,Cr(I,C))),De=$-_e||(_e-=.01)&&.001,ft&&(we=Ye.utils.clamp(0,1,Ye.utils.normalize(_e,$,L))),R._pinPush=St,de&&Dt&&(dt={},dt[C.a]="+="+Dt,_n&&(dt[C.p]="-="+Me()),Ye.set([de,ae],dt)),h&&!(zp&&R.end>=Cr(I,C)))dt=$i(h),sr=C===xn,Bn=Me(),te=parseFloat(He(C.a))+St,!ot&&$>1&&(A=(B?Ft.scrollingElement||Li:I).style,A={style:A,value:A["overflow"+C.a.toUpperCase()]},B&&$i(Ot)["overflow"+C.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+C.a.toUpperCase()]="scroll")),Op(h,Pe,dt),O=Yu(h),yt=ts(h,!0),gl=U&&jr(I,sr?Wn:xn)(),m?(E=[m+C.os2,De+St+wn],E.t=Pe,vt=m===vn?nh(h,C)+De+St:0,vt&&(E.push(C.d,vt+wn),Pe.style.flexBasis!=="auto"&&(Pe.style.flexBasis=vt+wn)),xa(E),_n&&pt.forEach(function(q){q.pin===_n&&q.vars.pinSpacing!==!1&&(q._subPinOffset=!0)}),U&&Me(L)):(vt=nh(h,C),vt&&Pe.style.flexBasis!=="auto"&&(Pe.style.flexBasis=vt+wn)),U&&(cn={top:yt.top+(sr?Bn-_e:gl)+wn,left:yt.left+(sr?gl:Bn-_e)+wn,boxSizing:"border-box",position:"fixed"},cn[yo]=cn["max"+va]=Math.ceil(yt.width)+wn,cn[Mo]=cn["max"+$p]=Math.ceil(yt.height)+wn,cn[Zi]=cn[Zi+Wl]=cn[Zi+Gl]=cn[Zi+Xl]=cn[Zi+Hl]="0",cn[vn]=dt[vn],cn[vn+Wl]=dt[vn+Wl],cn[vn+Gl]=dt[vn+Gl],cn[vn+Xl]=dt[vn+Xl],cn[vn+Hl]=dt[vn+Hl],We=X1(qe,cn,w),fi&&Me(0)),r?(pu=r._initted,Ip(1),r.render(r.duration(),!0,!0),Q=He(C.a)-te+De+St,V=Math.abs(De-Q)>1,U&&V&&We.splice(We.length-2,2),r.render(0,!0,!0),pu||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),Ip(0)):Q=De,A&&(A.value?A.style["overflow"+C.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+C.a));else if(d&&Me()&&!_)for(yt=d.parentNode;yt&&yt!==Ot;)yt._pinOffset&&(_e-=yt._pinOffset,$-=yt._pinOffset),yt=yt.parentNode;vs&&vs.forEach(function(q){return q.revert(!1,!0)}),R.start=_e,R.end=$,Ue=Fe=fi?L:Me(),!_&&!fi&&!Ds&&(Ue<L&&Me(L),R.scroll.rec=0),R.revert(!1,!0),ge=qn(),Ve&&(Z=-1,Ve.restart(!0)),Xn=0,r&&D&&(r._initted||ie)&&r.progress()!==ie&&r.progress(ie||0,!0).render(r.time(),!0,!0),(ft||we!==R.progress||_||x||r&&!r._initted)&&(r&&!D&&(r._initted||we||r.vars.immediateRender!==!1)&&r.totalProgress(_&&_e<-.001&&!we?Ye.utils.normalize(_e,$,0):we,!0),R.progress=ft||(Ue-_e)/De===we?0:we),h&&m&&(Pe._pinOffset=Math.round(R.progress*Q)),Y&&Y.invalidate(),isNaN(G)||(G-=Ye.getProperty(F,C.p),j-=Ye.getProperty(pe,C.p),Zu(F,C,G),Zu(de,C,G-(Re||0)),Zu(pe,C,j),Zu(ae,C,j-(Re||0))),ft&&!fi&&R.update(),u&&!fi&&!Se&&(Se=!0,u(R),Se=!1)}},R.getVelocity=function(){return(Me()-Fe)/(qn()-Ul)*1e3||0},R.endAnimation=function(){Ol(R.callbackAnimation),r&&(Y?Y.progress(1):r.paused()?D||Ol(r,R.direction<0,1):Ol(r,r.reversed()))},R.labelToScroll=function(fe){return r&&r.labels&&(_e||R.refresh()||_e)+r.labels[fe]/r.duration()*De||0},R.getTrailing=function(fe){var ye=pt.indexOf(R),re=R.direction>0?pt.slice(0,ye).reverse():pt.slice(ye+1);return(Ii(fe)?re.filter(function(Re){return Re.vars.preventOverlaps===fe}):re).filter(function(Re){return R.direction>0?Re.end<=_e:Re.start>=$})},R.update=function(fe,ye,re){if(!(_&&!re&&!fe)){var Re=fi===!0?L:R.scroll(),st=fe?0:(Re-_e)/De,Qe=st<0?0:st>1?1:st||0,ot=R.progress,ft,Dt,St,bt,Ht,Et,_n,ii;if(ye&&(Fe=Ue,Ue=_?Me():Re,y&&(Ce=be,be=r&&!D?r.totalProgress():Qe)),p&&h&&!Xn&&!Vu&&Ji&&(!Qe&&_e<Re+(Re-Fe)/(qn()-Ul)*p?Qe=1e-4:Qe===1&&$>Re+(Re-Fe)/(qn()-Ul)*p&&(Qe=.9999)),Qe!==ot&&R.enabled){if(ft=R.isActive=!!Qe&&Qe<1,Dt=!!ot&&ot<1,Et=ft!==Dt,Ht=Et||!!Qe!=!!ot,R.direction=Qe>ot?1:-1,R.progress=Qe,Ht&&!Xn&&(St=Qe&&!ot?0:Qe===1?1:ot===1?2:3,D&&(bt=!Et&&z[St+1]!=="none"&&z[St+1]||z[St],ii=r&&(bt==="complete"||bt==="reset"||bt in r))),P&&(Et||ii)&&(ii||f||!r)&&(Yn(P)?P(R):R.getTrailing(P).forEach(function(Bn){return Bn.endAnimation()})),D||(Y&&!Xn&&!Vu?(Y._dp._time-Y._start!==Y._time&&Y.render(Y._dp._time-Y._start),Y.resetTo?Y.resetTo("totalProgress",Qe,r._tTime/r._tDur):(Y.vars.totalProgress=Qe,Y.invalidate().restart())):r&&r.totalProgress(Qe,!!(Xn&&(ge||fe)))),h){if(fe&&m&&(Pe.style[m+C.os2]=ce),!U)k(Bl(te+Q*Qe));else if(Ht){if(_n=!fe&&Qe>ot&&$+1>Re&&Re+1>=Cr(I,C),w)if(!fe&&(ft||_n)){var vt=ts(h,!0),dt=Re-_e;Y_(h,Ot,vt.top+(C===xn?dt:0)+wn,vt.left+(C===xn?0:dt)+wn)}else Y_(h,Pe);xa(ft||_n?We:O),V&&Qe<1&&ft||k(te+(Qe===1&&!_n?Q:0))}}y&&!ve.tween&&!Xn&&!Vu&&Ve.restart(!0),a&&(Et||T&&Qe&&(Qe<1||!Lp))&&Yl(a.targets).forEach(function(Bn){return Bn.classList[ft||T?"add":"remove"](a.className)}),o&&!D&&!fe&&o(R),Ht&&!Xn?(D&&(ii&&(bt==="complete"?r.pause().totalProgress(1):bt==="reset"?r.restart(!0).pause():bt==="restart"?r.restart(!0):r[bt]()),o&&o(R)),(Et||!Lp)&&(c&&Et&&fa(R,c),W[St]&&fa(R,W[St]),T&&(Qe===1?R.kill(!1,1):W[St]=0),Et||(St=Qe===1?1:3,W[St]&&fa(R,W[St]))),b&&!ft&&Math.abs(R.getVelocity())>(kl(b)?b:2500)&&(Ol(R.callbackAnimation),Y?Y.progress(1):Ol(r,bt==="reverse"?1:!Qe,1))):D&&o&&!Xn&&o(R)}if(ue){var yt=_?Re/_.duration()*(_._caScrollDist||0):Re;M(yt+(F._isFlipped?1:0)),ue(yt)}me&&me(-Re/_.duration()*(_._caScrollDist||0))}},R.enable=function(fe,ye){R.enabled||(R.enabled=!0,In(I,"resize",zl),B||In(I,"scroll",pa),he&&In(i,"refreshInit",he),fe!==!1&&(R.progress=we=0,Ue=Fe=Z=Me()),ye!==!1&&R.refresh())},R.getTween=function(fe){return fe&&ve?ve.tween:Y},R.setPositions=function(fe,ye,re,Re){if(_){var st=_.scrollTrigger,Qe=_.duration(),ot=st.end-st.start;fe=st.start+ot*fe/Qe,ye=st.start+ot*ye/Qe}R.refresh(!1,!1,{start:B_(fe,re&&!!R._startClamp),end:B_(ye,re&&!!R._endClamp)},Re),R.update()},R.adjustPinSpacing=function(fe){if(E&&fe){var ye=E.indexOf(C.d)+1;E[ye]=parseFloat(E[ye])+fe+wn,E[1]=parseFloat(E[1])+fe+wn,xa(E)}},R.disable=function(fe,ye){if(fe!==!1&&R.revert(!0,!0),R.enabled&&(R.enabled=R.isActive=!1,ye||Y&&Y.pause(),L=0,Ne&&(Ne.uncache=1),he&&Pn(i,"refreshInit",he),Ve&&(Ve.pause(),ve.tween&&ve.tween.kill()&&(ve.tween=0)),!B)){for(var re=pt.length;re--;)if(pt[re].scroller===I&&pt[re]!==R)return;Pn(I,"resize",zl),B||Pn(I,"scroll",pa)}},R.kill=function(fe,ye){R.disable(fe,ye),Y&&!ye&&Y.kill(),l&&delete Vp[l];var re=pt.indexOf(R);re>=0&&pt.splice(re,1),re===hi&&Qu>0&&hi--,re=0,pt.forEach(function(Re){return Re.scroller===R.scroller&&(re=1)}),re||fi||Ds||(R.scroll.rec=0),r&&(r.scrollTrigger=null,fe&&r.revert({kill:!1}),ye||r.kill()),de&&[de,ae,F,pe].forEach(function(Re){return Re.parentNode&&Re.parentNode.removeChild(Re)}),ql===R&&(ql=0),h&&(Ne&&(Ne.uncache=1),re=0,pt.forEach(function(Re){return Re.pin===h&&re++}),re||(Ne.spacer=0)),n.onKill&&n.onKill(R)},pt.push(R),R.enable(!1,!1),Ee&&Ee(R),r&&r.add&&!De){var ne=R.update;R.update=function(){R.update=ne,ct.cache++,_e||$||R.refresh()},Ye.delayedCall(.01,R.update),De=.01,_e=$=0}else R.refresh();h&&G1()},i.register=function(n){return ma||(Ye=n||ix(),nx()&&window.document&&i.enable(),ma=Fl),ma},i.defaults=function(n){if(n)for(var r in n)Xu[r]=n[r];return Xu},i.disable=function(n,r){Fl=0,pt.forEach(function(o){return o[r?"kill":"disable"](n)}),Pn(mt,"wheel",pa),Pn(Ft,"scroll",pa),clearInterval(zu),Pn(Ft,"touchcancel",Ar),Pn(Ot,"touchstart",Ar),Hu(Pn,Ft,"pointerdown,touchstart,mousedown",k_),Hu(Pn,Ft,"pointerup,touchend,mouseup",z_),th.kill(),Gu(Pn);for(var s=0;s<ct.length;s+=3)Wu(Pn,ct[s],ct[s+1]),Wu(Pn,ct[s],ct[s+2])},i.enable=function(){if(mt=window,Ft=document,Li=Ft.documentElement,Ot=Ft.body,Ye){if(Yl=Ye.utils.toArray,Vl=Ye.utils.clamp,kp=Ye.core.context||Ar,Ip=Ye.core.suppressOverwrites||Ar,Xp=mt.history.scrollRestoration||"auto",Gp=mt.pageYOffset||0,Ye.core.globals("ScrollTrigger",i),Ot){Fl=1,_a=document.createElement("div"),_a.style.height="100vh",_a.style.position="absolute",dx(),O1(),ln.register(Ye),i.isTouch=ln.isTouch,Ls=ln.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Bp=ln.isTouch===1,In(mt,"wheel",pa),Wp=[mt,Ft,Li,Ot],Ye.matchMedia?(i.matchMedia=function(u){var f=Ye.matchMedia(),d;for(d in u)f.add(d,u[d]);return f},Ye.addEventListener("matchMediaInit",function(){hx(),Kp()}),Ye.addEventListener("matchMediaRevert",function(){return ux()}),Ye.addEventListener("matchMedia",function(){vo(0,1),wo("matchMedia")}),Ye.matchMedia().add("(orientation: portrait)",function(){return Np(),Np})):console.warn("Requires GSAP 3.11.0 or later"),Np(),In(Ft,"scroll",pa);var n=Ot.hasAttribute("style"),r=Ot.style,s=r.borderTopStyle,o=Ye.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=ts(Ot),xn.m=Math.round(a.top+xn.sc())||0,Wn.m=Math.round(a.left+Wn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(Ot.setAttribute("style",""),Ot.removeAttribute("style")),zu=setInterval(H_,250),Ye.delayedCall(.5,function(){return Vu=0}),In(Ft,"touchcancel",Ar),In(Ot,"touchstart",Ar),Hu(In,Ft,"pointerdown,touchstart,mousedown",k_),Hu(In,Ft,"pointerup,touchend,mouseup",z_),Fp=Ye.utils.checkPrefix("transform"),ju.push(Fp),ma=qn(),th=Ye.delayedCall(.2,vo).pause(),ga=[Ft,"visibilitychange",function(){var u=mt.innerWidth,f=mt.innerHeight;Ft.hidden?(O_=u,U_=f):(O_!==u||U_!==f)&&zl()},Ft,"DOMContentLoaded",vo,mt,"load",vo,mt,"resize",zl],Gu(In),pt.forEach(function(u){return u.enable(0,1)}),l=0;l<ct.length;l+=3)Wu(Pn,ct[l],ct[l+1]),Wu(Pn,ct[l],ct[l+2])}else if(Ft){var c=function u(){i.enable(),Ft.removeEventListener("DOMContentLoaded",u)};Ft.addEventListener("DOMContentLoaded",c)}}},i.config=function(n){"limitCallbacks"in n&&(Lp=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(zu)||(zu=r)&&setInterval(H_,r),"ignoreMobileResize"in n&&(Bp=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Gu(Pn)||Gu(In,n.autoRefreshEvents||"none"),j_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=ci(n),o=ct.indexOf(s),a=bo(s);~o&&ct.splice(o,a?6:2),r&&(a?lr.unshift(mt,r,Ot,r,Li,r):lr.unshift(s,r))},i.clearMatchMedia=function(n){pt.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var o=(Ii(n)?ci(n):n).getBoundingClientRect(),a=o[s?yo:Mo]*r||0;return s?o.right-a>0&&o.left+a<mt.innerWidth:o.bottom-a>0&&o.top+a<mt.innerHeight},i.positionInViewport=function(n,r,s){Ii(n)&&(n=ci(n));var o=n.getBoundingClientRect(),a=o[s?yo:Mo],l=r==null?a/2:r in ih?ih[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/mt.innerWidth:(o.top+l)/mt.innerHeight},i.killAll=function(n){if(pt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=To.killAll||[];To={},r.forEach(function(s){return s()})}},i})();at.version="3.15.1";at.saveStyles=function(i){return i?Yl(i).forEach(function(e){if(e&&e.style){var t=Pi.indexOf(e);t>=0&&Pi.splice(t,5),Pi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ye.core.getCache(e),kp())}}):Pi};at.revert=function(i,e){return Kp(!i,e)};at.create=function(i,e){return new at(i,e)};at.refresh=function(i){return i?zl(!0):(ma||at.register())&&vo(!0)};at.update=function(i){return++ct.cache&&ns(i===!0?2:0)};at.clearScrollMemory=fx;at.maxScroll=function(i,e){return Cr(i,e?Wn:xn)};at.getScrollFunc=function(i,e){return jr(ci(i),e?Wn:xn)};at.getById=function(i){return Vp[i]};at.getAll=function(){return pt.filter(function(i){return i.vars.id!=="ScrollSmoother"})};at.isScrolling=function(){return!!Ji};at.snapDirectional=Jp;at.addEventListener=function(i,e){var t=To[i]||(To[i]=[]);~t.indexOf(e)||t.push(e)};at.removeEventListener=function(i,e){var t=To[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};at.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var f=[],d=[],h=Ye.delayedCall(r,function(){u(f,d),f=[],d=[]}).pause();return function(m){f.length||h.restart(!0),f.push(m.trigger),d.push(m),s<=f.length&&h.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Yn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Yn(s)&&(s=s(),In(at,"refresh",function(){return s=e.batchMax()})),Yl(i).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(at.create(c))}),t};$_=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Up=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(ln.isTouch?" pinch-zoom":""):"none",e===Li&&i(Ot,t)},$u={auto:1,scroll:1},Y1=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Ye.core.getCache(s),a=qn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Ot&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!($u[(l=$i(s)).overflowY]||$u[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!bo(s)&&($u[(l=$i(s)).overflowY]||$u[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},mx=function(e,t,n,r){return ln.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&Y1,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&In(Ft,ln.eventTypes[0],K_,!1,!0)},onDisable:function(){return Pn(Ft,ln.eventTypes[0],K_,!0)}})},Z1=/(input|label|select|textarea)/i,K_=function(e){var t=Z1.test(e.target.tagName);(t||J_)&&(e._gsapAllow=!0,J_=t)},$1=function(e){xo(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=ci(e.target)||Li,u=Ye.core.globals().ScrollSmoother,f=u&&u.get(),d=Ls&&(e.content&&ci(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),h=jr(c,xn),m=jr(c,Wn),x=1,p=(ln.isTouch&&mt.visualViewport?mt.visualViewport.scale*mt.visualViewport.width:mt.outerWidth)/mt.innerWidth,g=0,v=Yn(r)?function(){return r(a)}:function(){return r||2.8},T,y,w=mx(c,e.type,!0,s),S=function(){return y=!1},_=Ar,b=Ar,P=function(){l=Cr(c,xn),b=Vl(Ls?1:0,l),n&&(_=Vl(0,Cr(c,Wn))),T=So},C=function(){d._gsap.y=Bl(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},D=function(){if(y){requestAnimationFrame(S);var J=Bl(a.deltaY/2),X=b(h.v-J);if(d&&X!==h.v+h.offset){h.offset=X-h.v;var R=Bl((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",d._gsap.y=R+"px",h.cacheID=ct.cache,ns()}return!0}h.offset&&C(),y=!0},I,N,B,U,W=function(){P(),I.isActive()&&I.vars.scrollY>l&&(h()>l?I.progress(1)&&h(l):I.resetTo("scrollY",l))};return d&&Ye.set(d,{y:"+=0"}),e.ignoreCheck=function(z){return Ls&&z.type==="touchmove"&&D(z)||x>1.05&&z.type!=="touchstart"||a.isGesturing||z.touches&&z.touches.length>1},e.onPress=function(){y=!1;var z=x;x=Bl((mt.visualViewport&&mt.visualViewport.scale||1)/p),I.pause(),z!==x&&Up(c,x>1.01?!0:n?!1:"x"),N=m(),B=h(),P(),T=So},e.onRelease=e.onGestureStart=function(z,J){if(h.offset&&C(),!J)U.restart(!0);else{ct.cache++;var X=v(),R,he;n&&(R=m(),he=R+X*.05*-z.velocityX/.227,X*=$_(m,R,he,Cr(c,Wn)),I.vars.scrollX=_(he)),R=h(),he=R+X*.05*-z.velocityY/.227,X*=$_(h,R,he,Cr(c,xn)),I.vars.scrollY=b(he),I.invalidate().duration(X).play(.01),(Ls&&I.vars.scrollY>=l||R>=l-1)&&Ye.to({},{onUpdate:W,duration:X})}o&&o(z)},e.onWheel=function(){I._ts&&I.pause(),qn()-g>1e3&&(T=0,g=qn())},e.onChange=function(z,J,X,R,he){if(So!==T&&P(),J&&n&&m(_(R[2]===J?N+(z.startX-z.x):m()+J-R[1])),X){h.offset&&C();var Te=he[2]===X,ee=Te?B+z.startY-z.y:h()+X-he[1],Z=b(ee);Te&&ee!==Z&&(B+=Z-ee),h(Z)}(X||J)&&ns()},e.onEnable=function(){Up(c,n?!1:"x"),at.addEventListener("refresh",W),In(mt,"resize",W),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=m.smooth=!1),w.enable()},e.onDisable=function(){Up(c,!0),Pn(mt,"resize",W),at.removeEventListener("refresh",W),w.kill()},e.lockAxis=e.lockAxis!==!1,a=new ln(e),a.iOS=Ls,Ls&&!h()&&h(1),Ls&&Ye.ticker.add(Ar),U=a._dc,I=Ye.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:px(h,h(),function(){return I.pause()})},onUpdate:ns,onComplete:U.vars.onComplete}),a};at.sort=function(i){if(Yn(i))return pt.sort(i);var e=mt.pageYOffset||0;return at.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+mt.innerHeight}),pt.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};at.observe=function(i){return new ln(i)};at.normalizeScroll=function(i){if(typeof i>"u")return ui;if(i===!0&&ui)return ui.enable();if(i===!1){ui&&ui.kill(),ui=i;return}var e=i instanceof ln?i:$1(i);return ui&&ui.target===e.target&&ui.kill(),bo(e.target)&&(ui=e),e};at.core={_getVelocityProp:ku,_inputObserver:mx,_scrollers:ct,_proxies:lr,bridge:{ss:function(){Ji||wo("scrollStart"),Ji=qn()},ref:function(){return Xn}}};ix()&&Ye.registerPlugin(at)});var Ki,sh,Ns,Bt,Pt,Fn,Os,Rt,_x,cr,ya,Us,oh,Ma,Qp,Fs,Ct,$l,Qi,ah,is,jp,Jl,lh,xx,$t,ch,vx,yx,Mx,em,uh,Sx,bx,Tx,wx,hn=_t(()=>{Ki=typeof window<"u",sh=Ki?window:null,Ns=Ki?document:null,Bt={OBJECT:0,ATTRIBUTE:1,CSS:2,TRANSFORM:3,CSS_VAR:4},Pt={NUMBER:0,UNIT:1,COLOR:2,COMPLEX:3},Fn={NONE:0,AUTO:1,FORCE:2},Os={NONE:0,TIMELINE:1,PERMANENT:2},Rt={replace:0,none:1,blend:2,muted:3},_x={replace:Rt.replace,none:Rt.none,blend:Rt.blend},cr=Symbol(),ya=Symbol(),Us=Symbol(),oh=Symbol(),Ma=Symbol(),Qp=Symbol(),Fs=Symbol(),Ct=1e-7,$l=1e12,Qi=1e3,ah=240,is="",jp="var(",Jl=[],lh=new Map([["x","translateX"],["y","translateY"],["z","translateZ"]]),xx=["perspective","translateX","translateY","translateZ","rotate","rotateX","rotateY","rotateZ","scale","scaleX","scaleY","scaleZ","skew","skewX","skewY"],$t=()=>{},ch=i=>i,vx=/\)\s*[-.\d]/,yx=/(^#([\da-f]{3}){1,2}$)|(^#([\da-f]{4}){1,2}$)/i,Mx=/\(\s*([^\s,/]+)[\s,]+([^\s,/]+)[\s,]+([^\s,/)]+)(?:[\s,/]+([^\s,/)]+))?(?:[\s,/]+([^\s,/)]+))?/,em=/[-+]?\d*\.?\d+(?:e[-+]?\d)?/gi,uh=/^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([a-z]+|%)$/i,Sx=/([a-z])([A-Z])/g,bx=/(\*=|\+=|-=)/,Tx=/var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)/,wx=/^[a-z]+$/i});var Sa,Kl,fn,Eo,J1,tm,ur=_t(()=>{hn();Sa={id:null,keyframes:null,playbackEase:null,playbackRate:1,frameRate:ah,loop:0,reversed:!1,alternate:!1,autoplay:!0,muted:!1,persist:!1,duration:Qi,delay:0,loopDelay:0,ease:"out(2)",composition:Rt.replace,modifier:ch,onBegin:$t,onBeforeUpdate:$t,onUpdate:$t,onLoop:$t,onPause:$t,onComplete:$t,onRender:$t},Kl={current:null,root:Ns},fn={defaults:Sa,precision:4,timeScale:1,tickThreshold:200,editor:null},Eo=(i,e,t)=>function(){let n=t.apply(null,arguments),r=fn.editor;return r?r.createTweak(n,i,e,Array.prototype.slice.call(arguments)):n},J1="5.1.0",tm={version:J1,engine:null};Ki&&(sh.AnimeJS||(sh.AnimeJS=[]),sh.AnimeJS.push(tm))});function j1(i=ch){let e=this;return new Promise((t,n)=>{if(e.muted)return;let r=()=>{let s=hh;hh=e;try{t(i(e))}catch(o){n(o)}hh=s};if(e.completed)r();else{if(e._resolve===$t){let s=[];e._resolve=o=>{if(Zn(o))s.push(o);else{o._resolve=$t;for(let a=0,l=s.length;a<l;a++)s[a]()}}}e._resolve(r)}})}var im,di,Bs,Di,ba,Ni,ji,Zn,it,Ql,Ta,rm,sm,om,am,lm,cm,Ex,jl,K1,Ax,fh,wa,ks,dh,ph,Rr,Ao,Cx,Rx,Ea,Px,Pr,nm,yn,Q1,Mt,Co,Ix,hr,Aa,ec,Lx,En,Ti,dn,Dx,hh,Nx,$n,tc,Ca,pn=_t(()=>{hn();ur();im=i=>i.replace(Sx,"$1-$2").toLowerCase(),di=(i,e)=>i.indexOf(e)===0,Bs=performance.now.bind(performance),Di=Array.isArray,ba=i=>i&&i.constructor===Object,Ni=i=>typeof i=="number"&&!isNaN(i),ji=i=>typeof i=="string",Zn=i=>typeof i=="function",it=i=>typeof i>"u",Ql=i=>i==null,Ta=i=>Ki&&i instanceof SVGElement,rm=i=>yx.test(i),sm=i=>di(i,"rgb"),om=i=>di(i,"hsl"),am=i=>di(i,"oklab("),lm=i=>di(i,"oklch("),cm=i=>di(i,"color("),Ex=i=>rm(i)||(sm(i)||om(i)||am(i)||lm(i)||cm(i))&&(i[i.length-1]===")"||!vx.test(i)),jl=i=>!fn.defaults.hasOwnProperty(i),K1=["opacity","rotate","overflow","color"],Ax=(i,e)=>{if(K1.includes(e))return!1;if(i.getAttribute(e)||e in i){if(e==="scale"){let t=i.parentNode;return t&&t.tagName==="filter"}return!0}},fh=i=>ji(i)?parseFloat(i):i,wa=Math.pow,ks=Math.sqrt,dh=Math.sin,ph=Math.cos,Rr=Math.abs,Ao=Math.floor,Cx=Math.asin,Rx=Math.max,Ea=Math.min,Px=Math.atan2,Pr=Math.PI,nm=Math.round,yn=(i,e,t)=>i<e?e:i>t?t:i,Q1=[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12],Mt=(i,e)=>{if(e<0)return i;if(!e)return nm(i);let t=Q1[e]||10**e;return nm(i*t)/t},Co=(i,e,t)=>t===1?e:t===0?i:i+(e-i)*t,Ix=i=>i===1/0?$l:i===-1/0?-$l:i,hr=i=>Rr(i)<Ct?i:Mt(i,7),Aa=i=>i<=0?Ct:Ix(hr(i)),ec=(i,e,t)=>Ix(t>1?Mt((i+e)*t-e,7):i)||Ct,Lx=fn,En=i=>nm(i*Lx.timeScale*1e7)/1e7,Ti=i=>i/Lx.timeScale,dn=i=>Di(i)?[...i]:i,Dx=(i,e)=>{let t={...i};for(let n in e){let r=i[n];t[n]=it(r)?e[n]:r}return t},hh=null;Nx=i=>hh===i?null:j1,$n=(i,e,t)=>{let n=t?i._tail:i._head;for(;n;){let r=t?n._prev:n._next;e(n),n=r}},tc=(i,e)=>{let t=e._prev,n=e._next;t?t._next=n:i._head=n,n?n._prev=t:i._tail=t,e._prev=null,e._next=null},Ca=(i,e,t)=>{let n=i._tail;for(;n&&t&&t(n,e);)n=n._prev;let r=n?n._next:i._head;n?n._next=e:i._head=e,r?r._prev=e:i._tail=e,e._prev=n,e._next=r}});var Ox,nc,mh=_t(()=>{hn();pn();Ox=(i,e,t)=>{let n=i.style.transform;if(n){let r=i[Us],s=0,o=n.length;for(;s<o;){for(;s<o&&n.charCodeAt(s)===32;)s++;if(s>=o)break;let l=s;for(;s<o&&n.charCodeAt(s)!==40;)s++;if(s>=o)break;let c=n.substring(l,s),u=1,f=s+1,d=-1,h=-1;for(s++;s<o&&u>0;){let p=n.charCodeAt(s);p===40?u++:p===41?u--:p===44&&u===1&&(d===-1?d=s:h===-1&&(h=s)),s++}let m=s-1,x=c==="translate"||c==="translate3d"?"translate":c==="scale"||c==="scale3d"?"scale":null;x?d===-1?r[x==="scale"?x:"translateX"]=n.substring(f,m).trim():(r[x+"X"]=n.substring(f,d).trim(),r[x+"Y"]=n.substring(d+1,h===-1?m:h).trim(),h!==-1&&(r[x+"Z"]=n.substring(h+1,m).trim())):r[c]=n.substring(f,m)}let a=r[e];if(!it(a))return t&&(t.value=a),a}return di(e,"scale")?"1":di(e,"rotate")||di(e,"skew")?"0deg":"0px"},nc=i=>{let e=is;i.perspective!==void 0&&(e+=`perspective(${i.perspective}) `);let t=i.translateX,n=i.translateY,r=i.translateZ;t!==void 0&&n!==void 0?e+=r!==void 0?`translate3d(${t},${n},${r}) `:`translate(${t},${n}) `:(t!==void 0&&(e+=`translateX(${t}) `),n!==void 0&&(e+=`translateY(${n}) `),r!==void 0&&(e+=`translateZ(${r}) `)),i.rotate!==void 0&&(e+=`rotate(${i.rotate}) `),i.rotateX!==void 0&&(e+=`rotateX(${i.rotateX}) `),i.rotateY!==void 0&&(e+=`rotateY(${i.rotateY}) `),i.rotateZ!==void 0&&(e+=`rotateZ(${i.rotateZ}) `),i.rotate3d!==void 0&&(e+=`rotate3d(${i.rotate3d}) `);let s=i.scale,o=i.scaleX,a=i.scaleY,l=i.scaleZ;return s!==void 0&&(e+=`scale(${s}) `),s===void 0&&o!==void 0&&a!==void 0?e+=l!==void 0?`scale3d(${o},${a},${l}) `:`scale(${o},${a}) `:(o!==void 0&&(e+=`scaleX(${o}) `),a!==void 0&&(e+=`scaleY(${a}) `),l!==void 0&&(e+=`scaleZ(${l}) `)),i.skew!==void 0&&(e+=`skew(${i.skew}) `),i.skewX!==void 0&&(e+=`skewX(${i.skewX}) `),i.skewY!==void 0&&(e+=`skewY(${i.skewY}) `),i.matrix!==void 0&&(e+=`matrix(${i.matrix}) `),i.matrix3d!==void 0&&(e+=`matrix3d(${i.matrix3d}) `),e}});function gh(i,e){if(!i)return null;let t=um.length;e:for(let n=0;n<t;n++){let r=um[n];if(r.detect&&!r.detect(i))continue;let s=r.targetAdapters;for(let o=0,a=s.length;o<a;o++){let l=s[o];if(l.detect(i)){let c=l.props[e];if(c&&(!c.gate||c.gate(i)))return c;break e}}}for(let n=0;n<t;n++){let r=um[n];if(r.detect&&!r.detect(i))continue;let s=r.propertyResolvers;for(let o=0,a=s.length;o<a;o++){let l=s[o](i,e);if(l)return l}}return null}var um,hm=_t(()=>{um=[]});var eb,fm,tb,_h,rs,dm,Ux,Ir,Ra,Fx,Bx,kx=_t(()=>{hn();pn();eb=i=>{let e=i.length,t=e===4||e===5;return[+("0x"+i[1]+i[t?1:2]),+("0x"+i[t?2:3]+i[t?2:4]),+("0x"+i[t?3:5]+i[t?3:6]),e===5||e===9?+(+("0x"+i[t?4:7]+i[t?4:8])/255).toFixed(3):1]},fm=(i,e,t)=>(t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*(2/3-t)*6:i),tb=(i,e,t,n)=>{let r=t<.5?t*(1+e):t+e-t*e,s=2*t-r;return[Mt(fm(s,r,i+1/3)*255,0),Mt(fm(s,r,i)*255,0),Mt(fm(s,r,i-1/3)*255,0),n]},_h=i=>Mt(yn(i,0,1)*255,0),rs=i=>{let e=yn(i,0,1);return _h(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055)},dm=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,Ux=(i,e,t,n)=>{let r=(i+.3963377774*e+.2158037573*t)**3,s=(i-.1055613458*e-.0638541728*t)**3,o=(i-.0894841775*e-1.291485548*t)**3;return[rs(4.0767416621*r-3.3077115913*s+.2309699292*o),rs(-1.2684380046*r+2.6097574011*s-.3413193965*o),rs(-.0041960863*r-.7034186147*s+1.707614701*o),n]},Ir=(i,e)=>(i[i.length-1]==="%"?parseFloat(i)/100*e:parseFloat(i))||0,Ra=(i,e)=>yn(Ir(i,e),0,e),Fx=i=>Ir(i,360)/(i.endsWith("turn")?1:i.endsWith("grad")?400:i.endsWith("rad")?2*Pr:360),Bx=i=>{let e=Mx.exec(i);if(!e)return rm(i)?eb(i):[0,0,0,1];let t=cm(i)?2:1,n=e[t],r=e[t+1],s=e[t+2],o=e[t+3],a=it(o)?1:Ra(o,1);if(sm(i))return[Ra(n,255),Ra(r,255),Ra(s,255),a];if(om(i))return tb(Fx(n),Ra(r,100)/100,Ra(s,100)/100,a);if(am(i))return Ux(Ir(n,1),Ir(r,.4),Ir(s,.4),a);if(lm(i)){let l=Ir(r,.4),c=Fx(s)*2*Pr;return Ux(Ir(n,1),l*ph(c),l*dh(c),a)}if(t===2){let l=e[1],c=Ir(n,1),u=Ir(r,1),f=Ir(s,1);if(l==="srgb")return[_h(c),_h(u),_h(f),a];if(l==="srgb-linear")return[rs(c),rs(u),rs(f),a];if(l==="display-p3"){let d=dm(c),h=dm(u),m=dm(f);return[rs(1.2249401762805*d-.2249401762805*h),rs(-.042056954709*d+1.042056954709*h),rs(-.01963755459*d-.07863604555*h+1.09827360014*m),a]}}return[0,0,0,1]}});var pm,zx,Pa,mm=_t(()=>{hn();pn();pm={deg:1,rad:180/Pr,turn:360},zx={},Pa=(i,e,t,n,r,s=!1)=>{if(r===Pt.UNIT&&t===n)return e;let o=e+t+n,a=zx[o];if(!it(a)&&!s)return a;{let l;if(t in pm)l=e*pm[t]/pm[n];else{let u=i.cloneNode(),f=i.parentNode,d=f&&f!==Ns?f:Ns.body;d.appendChild(u);let h=u.style;h.cssText+="display:block;padding:0;border:0;min-width:0;max-width:none;flex:none;",h.width=100+t;let m=u.offsetWidth||100;h.width=100+n;let x=u.offsetWidth||100,p=m/x;d.removeChild(u),l=p*e}return zx[o]=l,l}}});var Mn,mn,nb,zs,ic,gm,Vx,ss,Vs,Jn,Gx,_m,xh,Ro=_t(()=>{hn();pn();mh();hm();kx();mm();Mn={t:Pt.NUMBER,n:0,u:null,o:null,d:null,s:null},mn=(i,e)=>it(i)?e:i,nb=(i,e)=>{let t=i.match(Tx),n=e[cr]?e:document.documentElement,r=getComputedStyle(n)?.getPropertyValue(t[1]);return(!r||r.trim()===is)&&t[2]&&(r=t[2].trim()),r||0},zs=(i,e,t,n,r)=>{if(Zn(i)){let s=i(e,t,n,r);return isNaN(+s)?s||0:+s}return ji(i)&&di(i,jp)?nb(i,e):i},ic=(i,e,t,n,r)=>Zn(i)||ji(i)&&di(i,jp)?()=>zs(i,e,t,n,r):null,gm=(i,e)=>i[cr]?i[ya]&&Ax(i,e)?Bt.ATTRIBUTE:xx.includes(e)||lh.get(e)?Bt.TRANSFORM:di(e,"--")?Bt.CSS_VAR:e in i.style?Bt.CSS:e in i?Bt.OBJECT:Bt.ATTRIBUTE:Bt.OBJECT,Vx=(i,e,t)=>{let n=i.style[e];n&&t&&(t.value=n);let r=n&&!wx.test(n)?n:getComputedStyle(i[oh]||i).getPropertyValue(e);return r==="auto"?globalThis.CSS?.supports(e,"1px")?"0px":"0":r},ss=(i,e,t,n)=>{n&&(n.value=Fs);let r=it(t)?gm(i,e):t,s=gh(i,e);if(s){let o=s.get(i);return n&&(n.value=o),o??0}if(r===Bt.OBJECT){let o=i[e];return n&&(n.value=o),o||0}if(r===Bt.ATTRIBUTE){let o=i.getAttribute(e);return o&&n&&(n.value=o),o}return r===Bt.TRANSFORM?Ox(i,e,n):r===Bt.CSS_VAR?Vx(i,e,n).trimStart():Vx(i,e,n)},Vs=(i,e,t)=>t==="-"?i-e:t==="+"?i+e:i*e,Jn=i=>{let e=Pt.NUMBER,t=0,n=null,r=null,s=null,o=null;if(i){let a=+i;if(!isNaN(a))t=a;else{let l=i;l[1]==="="&&(r=l[0],l=l.slice(2));let c=l.includes(" ")?!1:uh.exec(l);if(c)e=Pt.UNIT,t=+c[1],n=c[2];else if(r)t=+l;else if(Ex(l))e=Pt.COLOR,s=Bx(l);else{let u=l.match(em);e=Pt.COMPLEX,s=u?u.map(Number):[],o=l.split(em)}}}return Mn.t=e,Mn.n=t,Mn.u=n,Mn.o=r,Mn.d=s,Mn.s=o,Mn},Gx=(i,e)=>{let{t,n,u:r,o:s,d:o}=Jn(e);o&&(i._fromNumbers=i._toNumbers.map((l,c)=>it(o[c])?0:o[c]));let a=s?Vs(Jn(ss(i.target,i.property,i._tweenType)).n,n,s):n;i._fromNumber=r!==i._unit&&i.target[cr]?Pa(i.target,a,r,i._unit,t,!0):a},_m=i=>(Mn.t=i._valueType,Mn.n=i._toNumber,Mn.u=i._unit,Mn.o=null,Mn.d=dn(i._toNumbers),Mn.s=dn(i._strings),Mn),xh=(i,e,t,n=!0)=>{let r=i._modifier,s=i._fromNumbers,o=i._toNumbers,a=i._numbers,l=o.length;for(let f=0;f<l;f++)a[f]=r(Mt(Co(s[f],o[f],e),t));if(!n)return;let c=i._strings,u=c[0];for(let f=0;f<l;f++){let d=a[f],h=c[f+1];u+=`${h?d+h:d}`}return u}});var ib,xm,Gs,vh=_t(()=>{ur();hn();pn();mh();Ro();ib=(i,e,t,n,r,s)=>{let o=0,a=NaN;for(;i;){let l=i._currentTime,c=i._changeDuration,u=i._startTime;if(t||(l!==c||e<=u+c)&&(l!==0||e>=u)){let f=yn(e-u,0,c),d=r?a===a?a:a=i._ease(f/i._updateDuration):i._ease(f/i._updateDuration),h=i._modifier(Co(i._fromNumber,i._toNumber,d));i._composition!==Rt.none&&(i._number=h),n?i._value=h:(i._currentTime=f,i._setter?i._setter(i.target,h,i,s):i.target[i.property]=h,o=1)}i=i._next}return o},xm=(i,e,t,n,r)=>{let s=i.parent,o=i._duration,a=i.completed,l=i._iterationDuration,c=i.iterationCount,u=i._currentIteration,f=i._loopDelay,d=i._reversed,h=i._alternate,m=i._hasChildren,x=i._delay,p=i._currentTime,g=+e,v=x>0?-x:0,T=yn(p,v,o),y=yn(g,v,o),w=g-p,S=y>0,_=y>=o,b=o<=Ct,P=r===Fn.FORCE,C=0,D=g,I=0;if(c>1){let R=l+f,he=(y+d*f)/R,Te=Ea(~~(he+Rr(he)*1e-15),c-1);i._currentIteration=_?c-1:Rx(Te,0),C=i._currentIteration%2,D=y-Te*R||0}let N=d^(h&&C),B=i._ease,U=_?N?0:o:N?l-D:D;B&&U>0&&U<l&&(U=l*B(U/l)||0);let W=(s?s.backwards:g<p)?!N:!!N;i._currentTime=g,i._iterationTime=U,i.backwards=W,S&&!i.began&&!(s&&!s.began)?(i.began=!0,!t&&!(s&&W)&&i.onBegin(i)):g<=0&&!m&&(i.began=!1),!t&&!m&&S&&i._currentIteration!==u&&i.onLoop(i);let z=s?v:0,J=g>p?g:p,X=g<p?g:p;if(P||(r===Fn.AUTO||_||!S&&T>0)&&J>=z&&X<=o){let R=i._skippedTime;i._skippedTime=0;let he=S||T>0;if(he&&(i._deltaTime=y-T+R,!t&&i.onBeforeUpdate!==$t&&(i.onBeforeUpdate(i),s&&s.updateTakeovers(i._offset+(e+x)/i._speed))),!m){let Te=P||(W?w*-1:w)>=fn.tickThreshold,ee=i._head,Z,ge,we,Me,ve,Ne=0,tt=i._hasSharedProgress;if(i._hasSimpleTweens)I=ib(ee,U,Te,n,tt,t);else{let Ue=NaN;for(;ee;ee=ee._next){if(!n&&(ee._isOverridden||U<ee._keyStart||U>=ee._keyEnd)){ee._currentTime=NaN;continue}let Fe=ee._composition,_e=Fe!==Rt.none,$=U-ee._startTime,de=yn($,0,ee._changeDuration);if(n||Te||de!==ee._currentTime||$===0){n||(ee._currentTime=de);let ae=tt?Ue===Ue?Ue:Ue=ee._ease(de/ee._updateDuration):ee._ease(de/ee._updateDuration),F=ee._modifier,pe=ee._valueType,ze=ee._tweenType,Se=ze===Bt.OBJECT,De=pe===Pt.NUMBER,qe=De&&Se||ae===0||ae===1?-1:fn.precision,We,O;if(De)We=O=F(Mt(Co(ee._fromNumber,ee._toNumber,ae),qe));else if(pe===Pt.UNIT)O=F(Mt(Co(ee._fromNumber,ee._toNumber,ae),qe)),We=`${O}${ee._unit}`;else if(pe===Pt.COLOR){let Pe=ee._numbers,Oe=ee._fromNumbers,He=ee._toNumbers,k=1-ae,te=Oe[0],Q=Oe[1],ce=Oe[2],E=He[0],M=He[1],V=He[2];Pe[0]=F(Math.sqrt(te*te*k+E*E*ae)),Pe[1]=F(Math.sqrt(Q*Q*k+M*M*ae)),Pe[2]=F(Math.sqrt(ce*ce*k+V*V*ae)),Pe[3]=F(Co(Oe[3],He[3],ae)),(!ee._setter||n)&&(We=`rgba(${Mt(Pe[0],0)},${Mt(Pe[1],0)},${Mt(Pe[2],0)},${Pe[3]})`)}else pe===Pt.COMPLEX&&(We=xh(ee,ae,qe,!ee._setter||!!n||Fe===Rt.blend));if(_e&&(ee._number=O),!n&&Fe!==Rt.blend){let Pe=ee.property;Z=ee.target,ee._setter?ee._setter(Z,O,ee,t):Se?Z[Pe]=We:ze===Bt.ATTRIBUTE?Z.setAttribute(Pe,We):(ge=Z.style,ze===Bt.TRANSFORM?(Z!==we&&(Ne&&(ve.transform=nc(Me),Ne=0),we=Z,ve=ge,Me=Z[Us]),Me[Pe]=We,Ne=1):ze===Bt.CSS?ge[Pe]=We:ze===Bt.CSS_VAR&&ge.setProperty(Pe,We)),I=1}else ee._value=We}}Ne&&(ve.transform=nc(Me))}he||(I=0),!t&&I&&i.onRender!==$t&&i.onRender(i)}!t&&he&&i.onUpdate!==$t&&i.onUpdate(i)}else r===Fn.NONE&&(i._skippedTime=S?i._skippedTime+y-T:0);return s&&b?s.began&&a===W&&(W?g<=Ct:g>0)&&(t||i.onComplete(i),i.completed=!W):S&&_?c===1/0?i._startTime+=i._duration:i._currentIteration>=c-1&&(i.paused=!0,!a&&!m&&(i.completed=!0,!t&&!(s&&(W||!s.began))&&(i.onComplete(i),i._resolve(i)))):i.completed=!1,I},Gs=(i,e,t,n,r)=>{let s=i._currentIteration;xm(i,e,t,n,r),i._hasChildren&&i.renderChildren(e,t,n,r,s)}});function Hx(i){let e=ji(i)?Kl.root.querySelectorAll(i):i;if(e instanceof NodeList||e instanceof HTMLCollection)return e}function rc(i){if(Ql(i))return[];if(!Ki)return Di(i)&&i.flat(1/0)||[i];if(Di(i)){let t=i.flat(1/0),n=[],r=null;for(let s=0,o=t.length;s<o;s++){let a=t[s],l=Hx(a);for(let c=0,u=l?l.length:1;c<u;c++){let f=l?l[c]:a;Ql(f)||(r?r.has(f):n.includes(f))||(n.push(f),r?r.add(f):n.length>rb&&(r=new Set(n)))}}return n}let e=Hx(i);return e?Array.from(e):[i]}function yh(i){let e=rc(i);for(let t=0,n=e.length;t<n;t++){let r=e[t];if(!r[Ma]){let s=Object.create(null);s[Qp]=r,r[Ma]=s,r[Ma]!==s&&(r[Ma]=!0,vm.set(r,s));let o=Ta(r);(r.nodeType||o)&&(r[cr]=!0,r[ya]=o,r[Us]={})}}return e}var vm,Ia,rb,La=_t(()=>{ur();hn();pn();vm=new WeakMap,Ia=i=>{let e=i[Ma];if(e!==!0&&e[Qp]===i)return e;let t=vm.get(i);return t||vm.set(i,t=Object.create(null)),t},rb=128});var Wx,Xx,ym,qx=_t(()=>{hn();pn();mh();Ro();Wx={},Xx=(i,e,t)=>{if(t===Bt.TRANSFORM){let n=lh.get(i);return n||i}else return t===Bt.CSS||t===Bt.ATTRIBUTE&&Ta(e)&&i in e.style?Wx[i]||(Wx[i]=im(i)):i},ym=(i,e=!1)=>{if(i._hasChildren)$n(i,t=>ym(t,e),!0);else{let t=i;t.pause();let n=null;$n(t,r=>{if(r._composition===Rt.muted)return;let s=r.property,o=r.target,a=!n||o!==n.target||s!==n.property;if(n=r,a){let l=r._tweenType,c=r._inlineValue,u=c===Fs||Ql(c)||c===is;if(r._setter){if(!e&&!u){let{d:f,n:d}=Jn(c);if(f){let h=r._numbers;for(let m=0,x=f.length;m<x;m++)h[m]=f[m]}else r._number=d;r._setter(o,r._number,r,1)}}else if(l===Bt.OBJECT)!e&&c!==Fs&&(o[s]=c);else if(o[cr])if(l===Bt.ATTRIBUTE)e||(u?o.removeAttribute(s):o.setAttribute(s,c));else{let f=o.style;if(l===Bt.TRANSFORM){let d=o[Us];u?delete d[s]:d[s]=c,Object.keys(d).length?f.transform=nc(d):f.removeProperty("transform")}else u?f.removeProperty(im(s)):f[s]=c}}o[cr]&&t._tail===r&&t.targets.forEach(l=>{l.getAttribute&&l.getAttribute("style")===is&&l.removeAttribute("style")})})}return i}});var Da,Mm=_t(()=>{hn();ur();pn();Da=class{constructor(e=0){this._deltaTime=-0,this._deltaTime=0,this._currentTime=e,this._lastTickTime=e,this._startTime=e,this._skippedTime=-0,this._skippedTime=0,this._fps=ah,this._speed=1,this._hasChildren=!1,this._head=null,this._tail=null}get deltaTime(){return Ti(this._deltaTime)}get fps(){return this._fps}set fps(e){let t=+e,n=t<Ct?Ct:t;n>Sa.frameRate&&(Sa.frameRate=n),this._fps=n}get speed(){return this._speed}set speed(e){let t=+e;this._speed=t<Ct?Ct:t}requestTick(e,t=Qi/this._fps){let n=Qi/this._fps,r=e-this._lastTickTime,s=(t<n?t:n)*.5;if(r+s<n)return Fn.NONE;let o=yn(n-r,0,n*.01),a=r<n+s*1.5;return this._lastTickTime=a?this._lastTickTime+n-o:e,Fn.AUTO}}});var Mh,Lr,sb,Yx,Zx,Sm=_t(()=>{hn();pn();vh();Mh=new Map,Lr={animation:null,update:$t},sb=()=>{let i=Lr.animation;for(let e=i._head;e;e=e._next){let t=e._valueType,n=t===Pt.COMPLEX||t===Pt.COLOR?e._toNumbers:null;if(n){let s=e._fromNumbers;for(let o=0,a=n.length;o<a;o++)n[o]=s[o]}let r=e._fromNumber;for(let s=e._prevSibling;s;s=s._prevSibling)if(n)for(let o=0,a=s._numbers.length;o<a;o++)n[o]+=s._numbers[o];else r+=s._number;e._toNumber=r}xm(i,1,1,0,Fn.FORCE)},Yx=i=>{let e=Mh.get(i.target);e||(e={},Mh.set(i.target,e)),Lr.animation||(Lr.animation={_duration:Ct,_offset:0,_delay:0,_head:null,_tail:null,_hasSharedProgress:!1,_hasSimpleTweens:!1});let t=Lr.animation,n=e[i.property];n||(n={...i},n._composition=Rt.replace,n._updateDuration=Ct,n._startTime=0,n._numbers=dn(i._fromNumbers),n._number=0,n._next=null,n._prev=null,e[i.property]=n,Ca(t,n));let r=i._toNumber;if(i._fromNumber=n._fromNumber-r,i._toNumber=0,i._numbers=dn(i._fromNumbers),i._number=0,n._fromNumber=r,i._toNumbers.length){let s=dn(i._toNumbers);s.forEach((o,a)=>{i._fromNumbers[a]=n._fromNumbers[a]-o,i._toNumbers[a]=0}),n._fromNumbers=s,n._toNumbers=dn(s)}i._prevSibling=n._prevSibling,n._prevSibling=i,Lr.update=sb},Zx=i=>{let e=Mh.get(i.target),t=e&&e[i.property],n=t;for(;n&&n._prevSibling!==i;)n=n._prevSibling;n&&(n._prevSibling=i._prevSibling,i._prevSibling=null,t._prevSibling||(tc(Lr.animation,t),delete e[i.property],Object.keys(e).length||Mh.delete(i.target),Lr.animation._head||(Lr.update=$t)))}});var $x,ob,bm,zt,ab,Jx,lb,Kx=_t(()=>{ur();hn();pn();Mm();vh();Sm();$x=Ki?requestAnimationFrame:setTimeout,ob=Ki?cancelAnimationFrame:clearTimeout,bm=class extends Da{constructor(e){super(e),this.useDefaultMainLoop=!0,this.pauseOnDocumentHidden=!0,this.defaults=Sa,this.paused=!1,this.reqId=0,this._lastTime=e,this._lastStartTime=e,this._ticking=!1}update(e=Bs()){let t=e-this._currentTime;if(this._currentTime=e,this.requestTick(e,t)){e<this._lastStartTime&&ab(e);let n=this._deltaTime=e-this._lastTime;this._lastTime=e;let r=this._fps;this._ticking=!0;let s=this._head;for(;s;){let o=s._next;s.paused?(tc(this,s),this._hasChildren=!!this._tail,s._running=!1,s.completed&&!s._cancelled&&s.cancel()):Gs(s,(e-s._startTime)*s._speed*this._speed,0,0,s._fps<r?s.requestTick(e,n):Fn.AUTO),s=o}Lr.update(),this._ticking=!1}}wake(){return this.useDefaultMainLoop&&!this.reqId&&!this.paused&&(this.requestTick(this._currentTime=Bs()),this.reqId=$x(lb)),this}pause(){return this.paused=!0,ob(this.reqId),this.reqId=0,this}resume(){return this.paused=!1,$n(this,e=>e.resetTime()),this.wake()}get speed(){return this._speed}set speed(e){let t=+e||Ct,n=this._speed;n!==t&&(this._speed=t,$n(this,r=>r._startTime+=r._currentTime*(1/n-1/t)/r._speed))}get timeUnit(){return fn.timeScale===1?"ms":"s"}set timeUnit(e){let t=e==="s"?Qi:1;fn.timeScale!==t&&(this.defaults.duration*=fn.timeScale/t,fn.timeScale=t)}get precision(){return fn.precision}set precision(e){fn.precision=e}},zt=(()=>{let i=new bm(Bs());return Ki&&(tm.engine=i,Ns.addEventListener("visibilitychange",()=>{i.pauseOnDocumentHidden&&(Ns.hidden?i.pause():i.resume())})),i})(),ab=i=>{for(let e=zt._head;e;e=e._next){let t=e._currentTime/(e._speed*zt._speed);i<e._startTime+t&&(e._startTime=i-t)}},Jx=i=>{zt._head?(zt.reqId=$x(Jx,Qi/zt._fps),zt.update(i)):zt.reqId=0},lb=(i=Bs())=>{i<zt._currentTime&&(i=zt._currentTime),zt._lastTickTime=-1/0,zt._lastTime=i-zt._deltaTime,Jx(i)}});var cb,ub,Qx,jx,sc,ev,Tm=_t(()=>{hn();La();pn();Sm();cb=i=>{let e=i;for(let t=i._prev;t&&t.target===i.target&&t.property===i.property;t=t._prev)t._composition!==Rt.muted&&(e=t);return e},ub=i=>{i=cb(i);for(let t=i;t&&t.target===i.target&&t.property===i.property;t=t._next)t._isOverridden=Os.PERMANENT,t._changeDuration=t._currentTime=Ct;i.parent._hasSimpleTweens=!1;let e=i.parent.parent;e&&e.removeTakeover(i)},Qx=(i,e,t,n)=>{let r=Ia(i),s=r[e],o=t.parent;return!s||!o||s.parent.parent!==o?s:r[e]=o.getSiblingAtCut(s,t,n)},jx=i=>{let e=i._tail;for(;e;){if(i._hasChildren){if(jx(e))return!0}else if(e._isOverridden!==Os.PERMANENT)return!0;e=e._prev}return!1},sc=(i,e=i._startTime)=>{let t=i._composition;if(t===Rt.replace){let n=Ia(i.target),r=n[i.property],s=i.parent;if(n[i.property]=i,r){let o=r.parent,a=s.parent;if(o===s)i._isOverridden=r._isOverridden;else if(a&&a===o.parent)a.addTakeover(i,r,e);else{let l=o.parent||o,c=l._offset+(l._delay+l._duration)/l._speed;Mt(c-(a||s)._offset,7)>0&&(ub(r),jx(l)||l.cancel())}}}else t===Rt.blend&&Yx(i)},ev=i=>{let e=i._composition;if(e===Rt.replace){let t=i.property,n=Ia(i.target);n[t]===i&&(n[t]=null)}else e===Rt.blend&&Zx(i)}});var hb,Sh,wm,Em,tv,fb,bh,nv=_t(()=>{hn();pn();ur();Ro();vh();Tm();Mm();Kx();hb=(i,e,t=!1)=>{e&&(i._currentTime=Ea(i._currentTime,i._duration)),t&&(i._currentTime=i._duration),i.paused=!0,i.began=i.completed=t,i._deltaTime=0},Sh=i=>{i._cancelled&&(i._hasChildren?($n(i,Sh),i.rebuildTakeovers()):$n(i,e=>{(e._composition!==Rt.blend||e._currentTime>0&&e._currentTime<e._changeDuration)&&(e._currentTime=NaN),e._composition===Rt.blend?sc(e):e._composition===Rt.replace&&!i.parent&&(e._isOverridden=Os.NONE,e._changeDuration=e._updateDuration,sc(e))}),i._cancelled=0)},wm=(i,e,t,n)=>{Sh(i),e<i._duration&&(i.completed=!1);let r=i.paused;return i.paused=!0,i.parent&&!n&&i.parent.updateTakeovers(i._offset+(e+i._delay)/i._speed),Gs(i,e,~~t,~~n,Fn.AUTO),r?i:i.resume()},Em=(i,e)=>{let t=i._duration,n=Aa(e);if(t===n)return;let r=e/t,s=i.iterationCount;return i._duration=n,i._startTime-=i._currentTime*(r-1)/(i._speed*zt._speed),i._currentTime=i._currentTime/t*n,i._delay=hr(i._delay*r),i._loopDelay=hr(i._loopDelay*r),i._iterationDuration=s===1?n:Aa(s>1&&s<1/0?(n+i._loopDelay)/s-i._loopDelay:i._iterationDuration*r),r},tv=0,fb=(i,e)=>i._priority>e._priority,bh=class extends Da{constructor(e={},t=null,n=0){super(-0),this._currentTime=0,++tv;let{id:r,delay:s,duration:o,reversed:a,alternate:l,loop:c,loopDelay:u,autoplay:f,muted:d,frameRate:h,playbackRate:m,priority:x,onComplete:p,onLoop:g,onPause:v,onBegin:T,onBeforeUpdate:y,onUpdate:w}=e;Kl.current&&Kl.current.register(this);let S=t?0:zt._lastTickTime,_=t?t.defaults:fn.defaults,b=En(Zn(s)||it(s)?_.delay:+s),P=Zn(o)||it(o)?1/0:En(+o),C=mn(c,_.loop),D=En(mn(u,_.loopDelay)),I=C===!0||C===1/0||C<0?1/0:C+1;!t&&zt.useDefaultMainLoop&&!zt.reqId&&zt.requestTick(Bs()),this.id=it(r)?tv:r,this.parent=t,this._duration=ec(P,D,I),this.backwards=!1,this.paused=!0,this.muted=!!(t&&t.muted)||!!mn(d,_.muted),this.began=!1,this.completed=!1,this.onBegin=T||_.onBegin,this.onBeforeUpdate=y||_.onBeforeUpdate,this.onUpdate=w||_.onUpdate,this.onLoop=g||_.onLoop,this.onPause=v||_.onPause,this.onComplete=p||_.onComplete,this.muted&&(this.onBegin=this.onBeforeUpdate=this.onUpdate=this.onLoop=this.onPause=this.onComplete=$t),this._iterationDuration=P,this.iterationCount=I,this._autoplay=t?!1:mn(f,_.autoplay),this._offset=t?n:zt._lastTickTime-zt._startTime,this._delay=b,this._loopDelay=D,this._iterationTime=-0,this._iterationTime=0,this._currentIteration=0,this._resolve=$t,this._running=!1,this._reversed=+mn(a,_.reversed),this._reverse=this._reversed,this._cancelled=0,this._alternate=mn(l,_.alternate),this._prev=null,this._next=null,this._lastTickTime=S,this._startTime=S,this._fps=mn(h,_.frameRate),this._speed=mn(m,_.playbackRate),this._priority=+mn(x,1)}get cancelled(){return!!this._cancelled}set cancelled(e){e?this.cancel():this.reset(!0).play()}get duration(){return Ti(this._duration)}get iterationDuration(){return Ti(this._iterationDuration)}get currentTime(){return Ti(yn(Mt(this._currentTime,0),Ea(-this._delay,0),this._duration))}set currentTime(e){this.seek(+e)}get iterationCurrentTime(){return Ti(yn(Mt(this._iterationTime,0),0,this._iterationDuration))}set iterationCurrentTime(e){this.currentTime=Ti((this._iterationDuration+this._loopDelay)*this._currentIteration)+e}get progress(){return yn(Mt(this._currentTime/this._duration,10),0,1)}set progress(e){this.currentTime=this.duration*e}get iterationProgress(){return yn(Mt(this._iterationTime/this._iterationDuration,10),0,1)||0}set iterationProgress(e){this.iterationCurrentTime=this.iterationDuration*e}get currentIteration(){return this._currentIteration}set currentIteration(e){this.currentTime=Ti((this._iterationDuration+this._loopDelay)*yn(+e,0,this.iterationCount-1))}get reversed(){return!!this._reversed}set reversed(e){e?this.reverse():this.play()}get speed(){return super.speed}set speed(e){let t=this._speed;super.speed=e,this._running&&(this._startTime+=this._currentTime*(1/t-1/this._speed)/zt._speed)}reset(e=!1){return Sh(this),this._reversed&&!this._reverse&&(this.reversed=!1),Gs(this,0-this._delay,1,~~e,Fn.FORCE),hb(this,e),this}init(e=!1){this.fps=this._fps,this.speed=this._speed,!e&&this._hasChildren&&Gs(this,this._duration-this._delay,1,~~e,Fn.FORCE),this.reset(e);let t=this._autoplay;return t===!0?this.resume():t&&!it(t.linked)&&t.link(this),this}resetTime(){let e=1/(this._speed*zt._speed);return this._startTime=Bs()-this._currentTime*e,this}pause(){return this.paused?this:(this.paused=!0,this.onPause(this),this)}resume(){return this.paused?(Sh(this),this.paused=!1,this._duration<=Ct&&this._delay<=0&&!this._hasChildren?Gs(this,Ct-this._delay,0,0,Fn.FORCE):(this._running||(Ca(zt,this,fb),zt._hasChildren=!0,this._running=!0),this.resetTime(),this._startTime-=12,zt._lastStartTime=this._startTime+this._currentTime/(this._speed*zt._speed),zt.wake()),this):this}restart(){return this.reset().resume()}seek(e,t=0,n=0){return wm(this,En(e),t,n)}alternate(){let e=this._reversed,t=this.iterationCount,n=this._iterationDuration,r=1/(this._speed*zt._speed),s=this._startTime+this._currentTime*r,o=t===1/0?Ao($l/n):t;return this._reversed=+(this._alternate&&!(o%2)?e:!e),t===1/0?this.iterationProgress=this._reversed?1-this.iterationProgress:this.iterationProgress:(this._currentIteration=t-1-this._currentIteration,wm(this,this._duration-Ea(this._currentTime,this._duration),0,0)),this._startTime=s-this._currentTime*r,this}play(){return this._reversed&&this.alternate(),this.resume()}reverse(){return this._reversed||this.alternate(),this.resume()}cancel(){return this._cancelled?this.pause():(this._hasChildren?$n(this,e=>e.cancel(),!0):$n(this,ev),this._cancelled=1,this.pause())}stretch(e){return!it(Em(this,Aa(En(e))))&&this.parent&&this.parent.updateDurationAndTakeovers(),this}revert(e=!0){e&&Gs(this,0-this._delay,1,0,Fn.AUTO);let t=this._autoplay;return t&&t.linked===this&&t.revert(),this.cancel()}complete(e=0){return wm(this,this._duration,e,0).cancel()}get then(){return Nx(this)}}});var Po,Am=_t(()=>{Po=i=>i});var iv,rv,Rm,db,sv,pb,ov,av,lv,Cm,mb,oc,Pm=_t(()=>{hn();pn();Am();ur();iv=i=>e=>wa(e,i),rv=i=>(wa(2,10*i)-1)/1023,Rm={in:i=>i,out:i=>e=>1-i(1-e),inOut:i=>e=>e<.5?i(e*2)/2:1-i(e*-2+2)/2,outIn:i=>e=>e<.5?(1-i(1-e*2))/2:(i(e*2-1)+1)/2},db={in:i=>i,out:i=>e=>1-i(1-e),inOut:i=>e=>{let t=i(e<.5?e*2:e*-2+2);return e<.5?t/2:1-t/2},outIn:i=>e=>{let t=i(e<.5?1-e*2:e*2-1);return e<.5?(1-t)/2:(t+1)/2}},sv={Quad:2,Cubic:3,Quart:4,Quint:5},pb=Pr/2,ov=Pr*2,av={Sine:i=>1-ph(i*pb),Circ:i=>1-ks(1-i*i),Expo:rv,Bounce:i=>{let e,t=4;for(;i<((e=wa(2,--t))-1)/11&&t;);return 1/wa(4,3-t)-7.5625*wa((e*3-2)/22-i,2)},Back:(i=1.7)=>e=>(+i+1)*e*e*e-+i*e*e,Elastic:(i=1,e=.3)=>{let t=yn(+i,1,10),n=yn(+e,Ct,2),r=n/ov*Cx(1/t),s=ov/n;return o=>-t*rv(o)*dh((1-o-r)*s)}},lv=(()=>{let i={linear:Po,none:Po};for(let e in Rm){let t=db[e];i[e]=Eo("Ease",e,(n=1.68)=>t(iv(+n)));for(let n in sv)i[e+n]=t(iv(sv[n]));for(let n in av){let r=av[n],s=Rm[e];i[e+n]=n==="Back"||n==="Elastic"?Eo("Ease",e+n,(o,a)=>s(r(o,a))):s(r)}}return i})(),Cm=Object.create(null),mb=i=>{if(Cm[i])return Cm[i];let e=i.slice(0,-1).split("("),t=e.length>1,n=t?e[0]:i,r=Object.hasOwn(lv,n)&&lv[n],s=Rm[n]||n.includes("Back")||n.includes("Elastic");return!r||t&&!s?Po:Cm[i]=s?r(...t?e[1].split(","):[]):r},oc=i=>Zn(i)?i:ji(i)?mb(i):Po});var os,cv,gb,_b,xb,vb,uv,hv,Th,fr,fv=_t(()=>{hn();pn();ur();La();hm();Ro();qx();mm();Am();Pm();nv();Tm();os=Object.create(null);os.value=Fs;cv=0,gb=i=>i>=.5,_b=(i,e,t)=>{let n=i/t;return e<t-1?n:i-(t-1)*Ti(En(n))},xb=(i,e)=>{let t={};if(Di(i)){let n=i;for(let r=0,s=n.length;r<s;r++){let o=n[r];for(let a in o)jl(a)&&(t[a]=null)}for(let r in t){let s=n.map(o=>{let a={};for(let l in o){let c=o[l];jl(l)?l===r&&(a.to=c):a[l]=c}return a});t[r]=s}}else{let n=mn(e.duration,fn.defaults.duration);Object.keys(i).map(s=>({o:parseFloat(s)/100,p:i[s]})).sort((s,o)=>s.o-o.o).forEach(s=>{let o=s.o,a=s.p;for(let l in a)if(jl(l)){let c=t[l];c||(c=t[l]=[]);let u=Ti(En(o*n)),f=c.length,d={to:a[l]},h=0;for(let m=0;m<f;m++)h+=c[m].duration;f===1&&(d.from=c[0].to),a.ease&&(d.ease=a.ease),d.duration=u-h,c.push(d)}});for(let s in t){let o=t[s],a;for(let l=0,c=o.length;l<c;l++){let u=o[l],f=u.ease;u.ease=a||void 0,a=f}o[0].duration||o.shift()}}return t},vb=(i,e)=>{let t=i._head,n=!!(t&&t._next&&t._ease!==Po),r=!!t,s=null,o=t;for(;o;){let a=e-o._startTime;o._changeDuration===o._updateDuration&&Rr(a-o._updateDuration)<=Ct&&(o._changeDuration=o._updateDuration=a),n&&(o._ease!==t._ease||o._startTime!==t._startTime||o._updateDuration!==t._updateDuration)&&(n=!1),r&&(o._valueType!==Pt.NUMBER||o._tweenType!==Bt.OBJECT||o._composition===Rt.blend||o._isOverridden||s&&s.target===o.target&&s.property===o.property)&&(r=!1),s=o,o=o._next}i._hasSharedProgress=n,i._hasSimpleTweens=r},uv=(i,e)=>{let t=Em(i,e);return it(t)||$n(i,n=>{let r=hr(n._startTime*t);n._updateDuration=hr((n._startTime+n._updateDuration)*t)-r||Ct,n._changeDuration=hr((n._startTime+n._changeDuration)*t)-r||Ct,n._currentTime*=t,n._startTime=r,n._keyStart=hr(n._keyStart*t),n._keyEnd=hr(n._keyEnd*t)}),t},hv=i=>{$n(i,e=>{let t=e._toFunc,n=e._fromFunc,r=n&&n!==$t&&n!==t;if((t||r)&&(e._currentTime=NaN,Gx(e,r?n():ss(e.target,e.property,e._tweenType)),t)){let s=t(),o=ba(s)&&!it(s.to)?s.to:s;if(Di(o)){let{t:f,n:d,u:h,o:m,d:x}=Jn(o[0]),p=d;h!==e._unit&&e.target[cr]&&(p=Pa(e.target,d,h,e._unit,f,!0)),e._fromNumbers=dn(x),e._fromNumber=m?Vs(e._fromNumber,p,m):p,Jn(o[1])}else Jn(o);let{d:a,s:l,o:c,n:u}=Mn;e._toNumbers=dn(a),e._strings=dn(l),e._toNumber=c?Vs(e._fromNumber,u,c):u,n===t&&(e._fromNumber=e._toNumber,e._fromNumbers=dn(e._toNumbers))}}),i._duration===Ct&&!(i.parent&&i._currentTime<0)&&i.reset(!0).resume()},Th=class extends bh{constructor(e,t,n,r,s=!1,o=0,a){super(t,n,r),this._head,this._tail,this._hasSharedProgress=!1,this._hasSimpleTweens=!1,++cv;let l=yh(e),c=l.length,u=t.keyframes,f=u?Dx(xb(u,t),t):t,{id:d,delay:h,duration:m,ease:x,playbackEase:p,modifier:g,composition:v,onRender:T}=f,y=n?n.defaults:fn.defaults,w=mn(x,y.ease),S=mn(p,y.playbackEase),_=S?oc(S):null;this._ease=_;let b=!it(w.ease),P=b?w.ease:mn(x,_?"linear":y.ease),C=b?w.settlingDuration:mn(m,y.duration),D=mn(h,y.delay),I=g||y.modifier,N=it(v)&&c>=Qi?Rt.none:it(v)?y.composition:v;b&&(w.parent=this);let B=this.muted,U=NaN,W=NaN,z=0,J=a||l;for(let X=0;X<c;X++){let R=l[X],he=o||X;for(let Te in f)if(jl(Te)){let ee=gm(R,Te),Z=gh(R,Te),ge=Xx(Te,R,ee),we=f[Te],Me=Di(we),ve=null,Ne,tt,Ue=!1,Fe=s&&!Me&&!ba(we);if(Fe&&(Ne=tt=we,Ue=!0),Me){let pe=we.length,ze=!ba(we[0]);pe>2&&ze?(ve=[],we.forEach((Se,De)=>{De?(De===1&&(tt=Se,Ue=!0),ve.push(Se)):Ne=Se})):(pe!==2||!ze)&&(ve=we)}let _e=null,$=null,de=0,ae=0,F=null;for(let pe=ve?ve.length:1;ae<pe;ae++){let ze=ve?ve[ae]:we,Se=!ae&&Ue,De=!Se&&ba(ze)?ze:null,qe=zs(mn(De?.composition,N),R,he,J,null),We=Ni(qe)?qe:_x[qe],O=B||!!De?.muted;O&&(We=Rt.none);let Pe=We!==Rt.none?Ia(R)[ge]:null,Oe=n&&Pe&&Pe.parent.parent===n?Pe:_e,He=Oe&&Oe.parent!==this,k=He?n.sampleAtCut(Oe,this,de):NaN,te=En(zs(mn(De?.delay,ae?0:D),R,he,J,Oe));He&&(k=n.sampleAtCut(Oe,this,de+te,k));let Q=Se?tt:De?De.to:ze,ce=Se?null:ic(Q,R,he,J,Oe),E=ce?ce():Q,M;!Se&&ba(E)&&!it(E.to)?(te=it(E.delay)&&it(De?.delay)?te:En(zs(mn(E.delay,ae?0:D),R,he,J,Oe)),He&&n.sampleAtCut(Oe,this,de+te,k)!==k&&ce&&(E=ce()),De=E,M=E.to):M=E;let V=De?.from,ue=ic(V,R,he,J,Oe),se=ue?ue():V,be=De?.ease||P,Ce=zs(be,R,he,J,Oe),Y=Zn(Ce)||ji(Ce)?Ce:be,oe=!it(Y)&&!it(Y.ease),Ae=oe?Y.ease:Y,Ve=oe?Y._settlingDuration:En(zs(mn(De?.duration,pe>1?_b(zs(C,R,he,J,Oe),ae,pe):C),R,he,J,Oe)),L=!it(se),ie=Se||!it(M),me=Di(M),Ee=Se||me||L&&ie,Ie=ae?de+te:te;!z&&!O&&(L||me||Se)&&(z=1);let le=_e;!_e&&We!==Rt.none&&(le=Qx(R,ge,this,Ie));let xe,ne,fe,ye,re,Re,st,Qe,ot,ft,Dt,St,bt=Fs,Ht=M;if(Ee){let dt=Se?Ne:me?M[0]:se,yt=Se||me?ic(dt,R,he,J,Oe):null;yt&&(ue=yt);let Bn=yt?yt():dt;({t:xe,n:fe,u:re,o:st,d:ot,s:Dt}=Jn(Bn)),Ht=Se?tt:me?M[1]:M;let sr=Fe?yt:Se||me?ic(Ht,R,he,J,Oe):null;sr&&(ce=sr),Ht=Fe?Bn:sr?sr():Ht,{t:ne,n:ye,u:Re,o:Qe,d:ft,s:St}=Jn(Ht);let cn=_e?void 0:ss(R,ge,ee,os);_e||(bt=os.value),xe===Pt.NUMBER&&(le||Jn(cn),(le?le._valueType:Mn.t)===Pt.UNIT&&(xe=Pt.UNIT,re=le?le._unit:Mn.u))}else{if(ie)Jn(M);else if(_e)_m(_e);else{let dt=n&&le&&le.parent.parent===n,yt=dt?le._value:ss(R,ge,ee,os);dt||(bt=os.value),Jn(yt)}if({t:ne,n:ye,u:Re,o:Qe,d:ft,s:St}=Mn,L)Jn(se);else if(_e)_m(_e);else{let dt=n&&le&&le.parent.parent===n,yt=dt?le._value:ss(R,ge,ee,os);dt||(bt=os.value),Jn(yt)}({t:xe,n:fe,u:re,o:st,d:ot,s:Dt}=Mn)}if(st){let dt;if(le)dt=le._toNumber;else{let yt=ss(R,ge,ee,os);bt=os.value,dt=Jn(yt).n}fe=Vs(dt,fe,st)}Qe&&(ye=Fe?fe:Vs(fe,ye,Qe)),xe!==ne&&(xe===Pt.COMPLEX||ne===Pt.COMPLEX?(xe===Pt.COMPLEX?(St=dn(Dt),ft=ot.map(()=>ye)):(Dt=dn(St),ot=ft.map(()=>fe)),xe=ne=Pt.COMPLEX):xe===Pt.UNIT||ne===Pt.UNIT?(xe===Pt.UNIT?Re=re:re=Re,xe=ne=Pt.UNIT):(xe===Pt.COLOR?ft=[0,0,0,1]:ot=[0,0,0,1],xe=ne=Pt.COLOR)),re!==Re&&(Re?(fe=Pa(R,fe,re,Re,xe),re=Re):(ye=Pa(R,ye,Re,re,ne),Re=re)),ft&&ot&&ft.length!==ot.length&&(ot.length>ft.length?(ft=ot.map((dt,yt)=>it(ft[yt])?0:ft[yt]),St=dn(Dt)):(ot=ft.map((dt,yt)=>it(ot[yt])?0:ot[yt]),Dt=dn(St)));let Et=De?.modifier||(typeof Ht=="boolean"&&(ee===Bt.OBJECT||ee===Bt.ATTRIBUTE)?gb:I),_n=Ve||Ct,ii=Z?Z.set:null;de=Mt(Ie+_n,7);let vt={parent:this,property:ge,target:R,_value:null,_toFunc:ce,_fromFunc:ue||(L||me||Se?$t:null),_ease:oc(Ae),_fromNumbers:ot?dn(ot):Jl,_toNumbers:ft?dn(ft):Jl,_strings:St?dn(St):Jl,_fromNumber:fe,_toNumber:ye,_numbers:ot?dn(ot):Jl,_number:fe,_unit:Re,_modifier:Et,_currentTime:0,_startTime:Ie,_updateDuration:_n,_changeDuration:_n,_tweenType:ee,_setter:ii,_valueType:ne,_composition:O?Rt.muted:We,_isOverridden:O?Os.PERMANENT:Os.NONE,_keyStart:$&&We!==Rt.blend?Ie:-1/0,_keyEnd:1/0,_prevSibling:null,_inlineValue:bt,_prev:null,_next:null};if(We!==Rt.none&&sc(vt),!O){let dt=vt._valueType;dt===Pt.COMPLEX?vt._value=xh(vt,1,-1):dt===Pt.UNIT?vt._value=`${Et(vt._toNumber)}${vt._unit}`:dt===Pt.COLOR?vt._value=`rgba(${Mt(Et(ft[0]),0)},${Mt(Et(ft[1]),0)},${Mt(Et(ft[2]),0)},${Et(ft[3])})`:vt._value=Et(vt._toNumber)}F||(F=vt),O||(_e=vt,We!==Rt.blend&&($&&($._keyEnd=Ie),$=vt)),Ca(this,vt)}F&&(isNaN(W)||F._startTime<W)&&(W=F._startTime),(isNaN(U)||de>U)&&(U=de)}}c||console.warn("No target found. Make sure the element you're trying to animate is accessible before creating your animation."),W&&($n(this,X=>{X._startTime-=W,X._keyStart-=W,X._keyEnd-=W}),U=Mt(U-W,7)),U||(U=Ct,this.iterationCount=0),this.targets=l,this.id=it(d)?cv:d,this._duration=U===Ct?Ct:ec(U,this._loopDelay,this.iterationCount),this.onRender=B?$t:T||y.onRender,vb(this,U),this._delay=W||0,this._iterationDuration=U,!this._autoplay&&z&&this.onRender(this)}refresh(){return hv(this),this.parent&&this.parent.refreshTakeovers(),this}stretch(e){return!it(uv(this,Aa(En(e))))&&this.parent&&this.parent.updateDurationAndTakeovers(),this}revert(e=!0){return super.revert(e),ym(this)}},fr=(i,e)=>fn.editor?fn.editor.addAnimation(i,e):new Th(i,e).init()});var yb,dv,pv=_t(()=>{hn();pn();Ro();yb=(i,e)=>{if(di(e,"<")){let t=i._tail;return t?Mt(t._offset+t._delay+(e[1]==="<"?0:t._duration),7):0}},dv=(i,e)=>{let t=i._iterationDuration;if(t===Ct&&(t=0),it(e))return t;if(Ni(+e))return En(+e);let n=e,r=yb(i,n),s=bx.exec(n),o=s?n.split(s[0]):[n],a=o[0]?i.labels[o[0]]:void 0,l=it(r)?it(a)?t:En(a):r;if(!s)return l;let c=s[0][0];return Mt(Vs(l,c==="*"?+o[1]:En(+o[1]),c),7)}});function Lm(i=0,e=1,t=0){return i!==null&&typeof i=="object"?Tb(i):mv(i,e,t)}var Mb,mv,Im,Sb,bb,Tb,gv,_v=_t(()=>{ur();Mb=0,mv=(i=0,e=1,t=0)=>{let n=10**t;return Math.floor((Math.random()*(e-i+1/n)+i)*n)/n},Im=(i,e=0,t=1,n=0)=>{let r=i===void 0?Mb++:i,s=(a,l,c)=>{r+=1831565813,r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61);let u=10**c;return Math.floor((((r^r>>>14)>>>0)/4294967296*(l-a+1/u)+a)*u)/u};function o(a=e,l=t,c=n){if(a!==null&&typeof a=="object"){let u=a,f=u.min==null?e:u.min,d=u.max==null?t:u.max,h=u.decimals==null?n:u.decimals;return u.perTarget?()=>s(f,d,h):s(f,d,h)}return s(a,l,c)}return o},Sb=i=>{let e=i.min==null?0:i.min,t=i.max==null?1:i.max,n=i.decimals==null?0:i.decimals;if(i.seed===void 0||i.seed===!1)return()=>mv(e,t,n);let r=Im(i.seed,e,t,n);return()=>r()},bb=i=>{let e=Sb(i);return i.perTarget?e:e()},Tb=Eo("Random","random",bb);gv=(i,e=Lm)=>{let t=i.length,n,r;for(;t;)r=e(0,--t),n=i[t],i[t]=i[r],i[r]=n;return i}});var wb,ac,xv=_t(()=>{hn();pn();Pm();pv();Ro();La();_v();ur();wb=(i,e={})=>{let t=[],n=0,r,s,o=null,a=e.from,l=e.reversed,c=e.ease,u=!it(c),d=u&&!it(c.ease)?c.ease:u?oc(c):null,h=e.grid,m=h===!0,x=e.axis,p=e.total,g=it(a)||a===0||a==="first",v=a==="center",T=a==="last",y=a==="random",w=Di(a),S=Di(i),_=e.use,b=S?fh(i[0]):fh(i),P=S?fh(i[1]):0,C=uh.exec((S?i[1]:i)+is),D=e.start||0,I=e.seed,B=!it(I)&&I!==!1?Im(I===!0?0:I):Lm,U=e.jitter,W=!it(U),z=Di(U),J=z?U[0]:U||0,X=z?U[1]:U||0,R=g?0:Ni(a)?a:0;return(he,Te,ee,Z,ge)=>{let[we]=yh(he),Me=it(p)?ee.length:p,ve=it(_)?!1:Zn(_)?_(we,Te,Me):ss(we,_),Ne=Ni(ve)||ji(ve)&&Ni(+ve)?+ve:Te,tt=Ne>=0&&Ne<Me?Ne:Te;if(v&&(R=(Me-1)/2),T&&(R=Me-1),!t.length){if(m){let _e=!0,$=!1,de=1/0,ae=1/0,F=1/0,pe=-1/0,ze=-1/0,Se=-1/0,De=[],qe=[],We=[];for(let O=0;O<Me;O++){let Pe=ee[O],Oe=0,He=0,k=0,te=!1;if(Pe&&Zn(Pe.getBoundingClientRect)){let Q=Pe.getBoundingClientRect();Oe=Q.left+Q.width/2,He=Q.top+Q.height/2,te=!0}else{let Q=Pe;Q&&Ni(Q.x)&&Ni(Q.y)&&(Oe=Q.x,He=Q.y,Ni(Q.z)&&(k=Q.z,$=!0),te=!0)}if(!te){_e=!1;break}De.push(Oe),qe.push(He),We.push(k),Oe<de&&(de=Oe),He<ae&&(ae=He),k<F&&(F=k),Oe>pe&&(pe=Oe),He>ze&&(ze=He),k>Se&&(Se=k)}if(_e){let O=De[0],Pe=qe[0],Oe=We[0];w?(O=de+a[0]*(pe-de),Pe=ae+a[1]*(ze-ae),Oe=$?F+(a.length>=3?a[2]:.5)*(Se-F):0):v?(O=(de+pe)/2,Pe=(ae+ze)/2,Oe=(F+Se)/2):T?(O=De[Me-1],Pe=qe[Me-1],Oe=We[Me-1]):Ni(a)&&(O=De[a],Pe=qe[a],Oe=We[a]);for(let k=0;k<Me;k++){let te=O-De[k],Q=Pe-qe[k],ce=Oe-We[k],E=ks(te*te+Q*Q+($?ce*ce:0));x==="x"&&(E=-te),x==="y"&&(E=-Q),x==="z"&&(E=-ce),t.push(E)}let He=1/0;for(let k=0;k<Me;k++){let te=Rr(t[k]);te>0&&te<He&&(He=te)}if(He>0&&He<1/0)for(let k=0;k<Me;k++)t[k]=t[k]/He}else for(let O=0;O<Me;O++)t.push(Rr(R-O))}else for(let _e=0;_e<Me;_e++)if(!h)t.push(Rr(R-_e));else{let $=h.length===3,de=h[0]*h[1],ae,F,pe;w?(ae=a[0]*(h[0]-1),F=a[1]*(h[1]-1),pe=$?(a.length>=3?a[2]:.5)*(h[2]-1):0):v?(ae=(h[0]-1)/2,F=(h[1]-1)/2,pe=$?(h[2]-1)/2:0):(ae=R%h[0],F=Ao(R/h[0])%h[1],pe=$?Ao(R/de):0);let ze=_e%h[0],Se=Ao(_e/h[0])%h[1],De=$?Ao(_e/de):0,qe=ae-ze,We=F-Se,O=pe-De,Pe=ks(qe*qe+We*We+($?O*O:0));x==="x"&&(Pe=-qe),x==="y"&&(Pe=-We),x==="z"&&(Pe=-O),t.push(Pe)}n=t[0];for(let _e=1;_e<Me;_e++)t[_e]>n&&(n=t[_e]);if(d||l)for(let _e=0;_e<Me;_e++){let $=t[_e];d&&($=d($/n)*n),l&&($=x?-$:Rr(n-$)),t[_e]=$}if(W){o=new Array(Me);for(let _e=0;_e<Me;_e++)o[_e]=B(-1,1,4)}y&&(t=gv(t,B))}let Ue=S?(P-b)/n:b;if(it(r)){let _e=ge&&!Ni(e.start);s=_e?dv(ge,e.start):0,r=_e?0:D,S&&(r+=b)}let Fe=r+(Ue*Mt(t[tt],2)||0);if(W){let _e=n?t[tt]/n:0,$=J+(X-J)*_e;Fe=Fe+o[tt]*$}return Fe=Mt(Fe,7),s&&(Fe=Ti(s+En(Fe))),e.modifier&&(Fe=e.modifier(Fe)),C&&(Fe=`${Fe}${C[2]}`),Fe}},ac=Eo("Stagger","stagger",wb)});var wh,Dm=_t(()=>{pn();La();wh=i=>{let t=rc(i)[0];return!t||!Ta(t)?console.warn(`${i} is not a valid SVGGeometryElement`):t}});var Nm,Om,vv,yv=_t(()=>{hn();pn();Dm();Nm=(i,e,t,n)=>{let r=e+t;return n?Math.max(0,Math.min(r,i)):(r%i+i)%i},Om=(i,e,t,n)=>r=>{let s=+i.getTotalLength(),o=r[ya],a=i.getCTM(),l=t===0;return{from:0,to:s,modifier:c=>{let u=t*s,f=c+u;if(e==="a"){let d=i.getPointAtLength(Nm(s,f,-1,l)),h=i.getPointAtLength(Nm(s,f,1,l));return Px(h.y-d.y,h.x-d.x)*180/Pr}else{let d=Nm(s,f,0,l);e==="x"&&(n.length=d,n.point=i.getPointAtLength(d));let h=d===n.length?n.point:i.getPointAtLength(d);return e==="x"?o||!a?h.x:h.x*a.a+h.y*a.c+a.e:o||!a?h.y:h.x*a.b+h.y*a.d+a.f}}}},vv=(i,e=0)=>{let t=wh(i);if(!t)return;let n={length:NaN,point:null};return{translateX:Om(t,"x",e,n),translateY:Om(t,"y",e,n),rotate:Om(t,"a",e,n)}}});var Eb,Ab,Mv,Sv=_t(()=>{hn();pn();La();Eb=i=>{let e=1;if(i&&i.getCTM){let t=i.getCTM();if(t){let n=ks(t.a*t.a+t.b*t.b),r=ks(t.c*t.c+t.d*t.d);e=(n+r)/2}}return e},Ab=(i,e,t)=>{let n=Qi,r=getComputedStyle(i),s=r.strokeLinecap,o=r.vectorEffect==="non-scaling-stroke"?i:null,a=s,l=new Proxy(i,{get(c,u){let f=c[u];return u===oh?c:u==="setAttribute"?(...d)=>{if(d[0]==="draw"){let m=d[1].split(" "),x=+m[0],p=+m[1],g=Eb(o),v=x*-n*g,T=p*n*g+v,y=n*g+(x===0&&p===1||x===1&&p===0?0:10*g)-T;if(s!=="butt"){let w=x===p?"butt":s;a!==w&&(c.style.strokeLinecap=`${w}`,a=w)}c.setAttribute("stroke-dashoffset",`${v}`),c.setAttribute("stroke-dasharray",`${T} ${y}`)}return Reflect.apply(f,c,d)}:Zn(f)?(...d)=>Reflect.apply(f,c,d):f}});return i.getAttribute("pathLength")!==`${n}`&&(i.setAttribute("pathLength",`${n}`),l.setAttribute("draw",`${e} ${t}`)),l},Mv=(i,e=0,t=0)=>rc(i).map(r=>Ab(r,e,t))});var bv,Tv=_t(()=>{pn();Dm();bv=(i,e=.33)=>(t,n,r,s)=>{if(!(t.tagName||"").toLowerCase().match(/^(path|polygon|polyline)$/))throw new Error(`Can't morph a <${t.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);let a=wh(i);if(!a)throw new Error("Can't morph to an invalid target. 'path2' must resolve to an existing <path>, <polygon> or <polyline> SVG element.");if(!(a.tagName||"").toLowerCase().match(/^(path|polygon|polyline)$/))throw new Error(`Can't morph a <${a.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);let c=t.tagName==="path",u=c?" ":",",f=s?s._value:null;f&&t.setAttribute(c?"d":"points",f);let d="",h="";if(!e)d=t.getAttribute(c?"d":"points"),h=a.getAttribute(c?"d":"points");else{let m=t.getTotalLength(),x=a.getTotalLength(),p=Math.max(Math.ceil(m*e),Math.ceil(x*e));for(let g=0;g<p;g++){let v=g/(p-1),T=t.getPointAtLength(m*v),y=a.getPointAtLength(x*v),w=c?g===0?"M":"L":"";d+=w+Mt(T.x,3)+u+T.y+" ",h+=w+Mt(y.x,3)+u+y.y+" "}}return[d,h]}});var Eh={};qM(Eh,{createDrawable:()=>Mv,createMotionPath:()=>vv,morphTo:()=>bv});var wv=_t(()=>{yv();Sv();Tv();});var Ev=_t(()=>{fv();wv();xv();});function Cb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vy(){let i=vc("canvas");return i.style.display="block",i}function Wg(...i){let e="THREE."+i.shift();Ja?Ja("log",e,...i):console.log(e,...i)}function Gy(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=Gy(i);let e="THREE."+i.shift();if(Ja)Ja("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Gy(i);let e="THREE."+i.shift();if(Ja)Ja("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ur(...i){let e=i.join(" ");e in Av||(Av[e]=!0,et(...i))}function Hy(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function $o(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Xg(i,e){return(i%e+e)%e}function Ib(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Lb(i,e,t){return i!==e?(t-i)/(e-i):0}function pc(i,e,t){return(1-t)*i+t*e}function Db(i,e,t,n){return pc(i,e,1-Math.exp(-t*n))}function Nb(i,e=1){return e-Math.abs(Xg(i,e*2)-e)}function Ob(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ub(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bb(i,e){return i+Math.random()*(e-i)}function kb(i){return i*(.5-Math.random())}function zb(i){i!==void 0&&(Cv=i);let e=Cv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vb(i){return i*dc}function Gb(i){return i*Ka}function Hb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wb(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function su(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xb(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),d=o((e-n)/2),h=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*h,a*u,a*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function qg(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xy(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function qy(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function qb(){let i={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ut&&(r.r=fs(r.r),r.g=fs(r.g),r.b=fs(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(r.r=Ya(r.r),r.g=Ya(r.g),r.b=Ya(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_s?xc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fo]:{primaries:e,whitePoint:n,transfer:xc,toXYZ:Pv,fromXYZ:Iv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Pv,fromXYZ:Iv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),i}function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ya(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Bm(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}function Hm(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Km(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Do.fromArray(i,s);let a=r.x*Math.abs(Do.x)+r.y*Math.abs(Do.y)+r.z*Math.abs(Do.z),l=e.dot(Do),c=t.dot(Do),u=n.dot(Do);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function cT(i,e,t,n,r,s,o,a){let l;if(e.side===_i?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===js,a),l===null)return null;Xh.copy(a),Xh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xh);return c<t.near||c>t.far?null:{distance:c,point:Xh.clone(),object:i}}function qh(i,e,t,n,r,s,o,a,l,c){i.getVertexAttribute("position",a,Bh),i.getVertexAttribute("position",l,kh),i.getVertexAttribute("position",c,zh);let u=cT(i,e,t,n,Bh,kh,zh,Xv);if(u){let f=new H;Tc.getBarycoord(Xv,Bh,kh,zh,f),r&&(i.getVertexAttribute("uv",a,Vh),i.getVertexAttribute("uv",l,Gh),i.getVertexAttribute("uv",c,Hh),u.uv=new Le().addScaledVector(Vh,f.x).addScaledVector(Gh,f.y).addScaledVector(Hh,f.z)),s&&(i.getVertexAttribute("uv1",a,Vh),i.getVertexAttribute("uv1",l,Gh),i.getVertexAttribute("uv1",c,Hh),u.uv1=new Le().addScaledVector(Vh,f.x).addScaledVector(Gh,f.y).addScaledVector(Hh,f.z)),o&&(i.getVertexAttribute("normal",a,Gv),i.getVertexAttribute("normal",l,Hv),i.getVertexAttribute("normal",c,Wv),u.normal=new H().addScaledVector(Gv,f.x).addScaledVector(Hv,f.y).addScaledVector(Wv,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};Tc.getNormal(Bh,kh,zh,d.normal),u.face=d,u.barycoord=f}return u}function Zv(i,e,t,n,r,s,o){let a=hg.distanceSqToPoint(i);if(a<t){let l=new H;hg.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Yg(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,r(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}function Kv(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function hT(i,e){let t=1-i;return t*t*e}function fT(i,e){return 2*(1-i)*i*e}function dT(i,e){return i*i*e}function mc(i,e,t,n){return hT(i,e)+fT(i,t)+dT(i,n)}function pT(i,e){let t=1-i;return t*t*t*e}function mT(i,e){let t=1-i;return 3*t*t*i*e}function gT(i,e){return 3*(1-i)*i*i*e}function _T(i,e){return i*i*i*e}function gc(i,e,t,n,r){return pT(i,e)+mT(i,t)+gT(i,n)+_T(i,r)}function xT(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Zy(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=bT(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let d=t;d<r;d+=t){let h=i[d],m=i[d+1];h<a&&(a=h),m<l&&(l=m),h>u&&(u=h),m>f&&(f=m)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Bc(s,o,t,a,l,c,0),o}function Zy(i,e,t,n,r){let s;if(r===NT(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Qv(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Qv(o/n|0,i[o],i[o+1],s);return s&&il(s,s.next)&&(zc(s),s=s.next),s}function zo(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(il(t,t.next)||tn(t.prev,t,t.next)===0)){if(zc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bc(i,e,t,n,r,s,o){if(!i)return;!o&&s&&CT(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?yT(i,n,r,s):vT(i)){e.push(l.i,i.i,c.i),zc(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=MT(zo(i),e),Bc(i,e,t,n,r,s,2)):o===2&&ST(i,e,t,n,r,s):Bc(zo(i),e,t,n,r,s,1);break}}}function vT(i){let e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),f=Math.min(a,l,c),d=Math.max(r,s,o),h=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=h&&fc(r,a,s,l,o,c,m.x,m.y)&&tn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yT(i,e,t,n){let r=i.prev,s=i,o=i.next;if(tn(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,h=Math.min(a,l,c),m=Math.min(u,f,d),x=Math.max(a,l,c),p=Math.max(u,f,d),g=fg(h,m,e,t,n),v=fg(x,p,e,t,n),T=i.prevZ,y=i.nextZ;for(;T&&T.z>=g&&y&&y.z<=v;){if(T.x>=h&&T.x<=x&&T.y>=m&&T.y<=p&&T!==r&&T!==o&&fc(a,u,l,f,c,d,T.x,T.y)&&tn(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=h&&y.x<=x&&y.y>=m&&y.y<=p&&y!==r&&y!==o&&fc(a,u,l,f,c,d,y.x,y.y)&&tn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=g;){if(T.x>=h&&T.x<=x&&T.y>=m&&T.y<=p&&T!==r&&T!==o&&fc(a,u,l,f,c,d,T.x,T.y)&&tn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=v;){if(y.x>=h&&y.x<=x&&y.y>=m&&y.y<=p&&y!==r&&y!==o&&fc(a,u,l,f,c,d,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function MT(i,e){let t=i;do{let n=t.prev,r=t.next.next;!il(n,r)&&Jy(n,t,t.next,r)&&kc(n,r)&&kc(r,n)&&(e.push(n.i,t.i,r.i),zc(t),zc(t.next),t=i=r),t=t.next}while(t!==i);return zo(t)}function ST(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&IT(o,a)){let l=Ky(o,a);o=zo(o,o.next),l=zo(l,l.next),Bc(o,e,t,n,r,s,0),Bc(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function bT(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Zy(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(PT(c))}r.sort(TT);for(let s=0;s<r.length;s++)t=wT(r[s],t);return t}function TT(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function wT(i,e){let t=ET(i,e);if(!t)return e;let n=Ky(t,i);return zo(n,n.next),zo(t,t.next)}function ET(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(il(i,t))return t;do{if(il(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&$y(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);kc(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&AT(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function AT(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function CT(i,e,t,n){let r=i;do r.z===0&&(r.z=fg(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,RT(r)}function RT(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function fg(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function PT(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $y(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function fc(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&$y(i,e,t,n,r,s,o,a)}function IT(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!LT(i,e)&&(kc(i,e)&&kc(e,i)&&DT(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||il(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function il(i,e){return i.x===e.x&&i.y===e.y}function Jy(i,e,t,n){let r=Kh(tn(i,e,t)),s=Kh(tn(i,e,n)),o=Kh(tn(t,n,i)),a=Kh(tn(t,n,e));return!!(r!==s&&o!==a||r===0&&Jh(i,t,e)||s===0&&Jh(i,n,e)||o===0&&Jh(t,i,n)||a===0&&Jh(t,e,n))}function Jh(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Kh(i){return i>0?1:i<0?-1:0}function LT(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jy(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function kc(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function DT(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ky(i,e){let t=dg(i.i,i.x,i.y),n=dg(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qv(i,e,t,n){let r=dg(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function zc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dg(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function NT(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}function jv(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ey(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function UT(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Jo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(ty(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(ty(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ni(i){let e={};for(let t=0;t<i.length;t++){let n=Jo(i[t]);for(let r in n)e[r]=n[r]}return e}function ty(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function FT(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zg(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}function Wa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qh(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function jy(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function zT(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function VT(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=jy(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=zT(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function ny(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function iy(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Kg(i,e,t,n){let r=JT(n);switch(t){case Fg:return i*e;case kg:return i*e/r.components*r.byteLength;case Xf:return i*e/r.components*r.byteLength;case to:return i*e*2/r.components*r.byteLength;case qf:return i*e*2/r.components*r.byteLength;case Bg:return i*e*3/r.components*r.byteLength;case yr:return i*e*4/r.components*r.byteLength;case Yf:return i*e*4/r.components*r.byteLength;case jc:case eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tu:case nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $f:case Kf:return Math.max(i,16)*Math.max(e,8)/4;case Zf:case Jf:return Math.max(i,8)*Math.max(e,8)/2;case Qf:case jf:case td:case nd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ed:case iu:case id:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case od:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ad:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ld:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ud:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fd:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case md:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _d:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xd:case vd:case yd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Md:case Sd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ru:case bd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function JT(i){switch(i){case wi:case Dg:return{byteLength:1,components:1};case ul:case Ng:case vr:return{byteLength:2,components:1};case Hf:case Wf:return{byteLength:2,components:4};case xr:case Gf:case ir:return{byteLength:4,components:1};case Og:case Ug:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var ly,vg,cy,$c,uy,al,js,_i,Gi,Xo,ll,cl,yg,Mg,hy,qo,fy,dy,py,my,gy,_y,xy,vy,Sg,bg,yy,My,Sy,by,Ty,wy,Ey,Ay,Cy,sf,of,af,Za,lf,cf,uf,hf,Tg,Ry,Py,Gr,wg,Eg,Ag,Jc,Cg,Rg,Pg,Ig,gs,eo,Kc,Qc,ff,Or,df,nn,Vf,Lg,pi,Iy,Yo,wi,Dg,Ng,ul,Gf,xr,ir,vr,Hf,Wf,Zo,Og,Ug,Fg,Bg,yr,Fr,Hr,kg,Xf,to,qf,Yf,jc,eu,tu,nu,Zf,$f,Jf,Kf,Qf,jf,ed,td,nd,iu,id,rd,sd,od,ad,ld,cd,ud,hd,fd,dd,pd,md,gd,_d,xd,vd,yd,Md,Sd,ru,bd,_c,pf,nf,ag,lg,cg,ug,Ly,Td,Dy,_s,jn,Fo,xc,Ut,rf,Ny,Oy,Uy,Fy,zg,By,ky,Vg,Gg,zy,Hg,tr,$a,Rb,Av,Ja,Wy,Br,Kn,Cv,dc,Ka,wd,Le,kr,H,Um,Rv,rt,Fm,Pv,Iv,wt,Na,mf,Yb,Qa,Zb,km,mi,qt,gf,ki,yc,_f,Xt,Oa,dr,$b,Jb,Hs,Ah,Oi,Lv,Dv,ds,Mc,Kb,Nv,Ua,as,Ch,lc,Qb,jb,Ov,Uv,Fv,Bv,eT,Fa,zm,Vm,Gm,gi,Fi,tT,ja,Yy,pr,Io,lt,Qn,Sc,bc,mr,ls,Wm,cs,Ba,ka,kv,Xm,qm,Ym,Zm,$m,Jm,Tc,Ys,us,gr,Rh,za,Va,Ga,Ws,Xs,Lo,cc,Ph,Ih,Do,nT,Sn,Lh,iT,Bi,wc,Ec,Lt,rT,uc,Qm,Bo,sT,er,jm,Ha,Ui,hc,Dr,Dh,Nh,Ln,eg,oT,aT,_r,lT,ps,hs,tg,Oh,Uh,Ac,xf,zv,No,Fh,Vv,Bh,kh,zh,Gv,Hv,Wv,Vh,Gh,Hh,ng,Wh,Xv,Xh,gn,vf,Oo,uT,Yh,Zs,qv,yf,Mf,Yv,hg,Zh,$h,Cc,Rc,el,ms,Pc,Ic,zr,Lc,ko,zi,tl,Sf,$v,Jv,ig,rg,sg,nl,Dc,bf,Nc,Tf,Oc,Uc,Fc,wf,Ef,$s,Vr,pg,Uo,Vo,OT,rl,nr,Go,Ho,Vc,Qy,BT,kT,ti,Af,Wo,Cf,Rf,Js,Pf,If,Lf,Df,Vi,Ks,Nf,Of,Uf,Gc,Qs,Ff,Bf,eM,kf,sl,Hc,og,ry,sy,Wc,jh,ef,Nr,Xc,qs,oy,ay,ei,mg,qc,Yc,gg,Zc,Xa,qa,ol,zf,$g,GT,Jg,HT,WT,XT,qT,YT,ZT,$T,tf,_g,Jt,MP,xg,Qg=_t(()=>{ly=0,vg=1,cy=2,$c=1,uy=2,al=3,js=0,_i=1,Gi=2,Xo=0,ll=1,cl=2,yg=3,Mg=4,hy=5,qo=100,fy=101,dy=102,py=103,my=104,gy=200,_y=201,xy=202,vy=203,Sg=204,bg=205,yy=206,My=207,Sy=208,by=209,Ty=210,wy=211,Ey=212,Ay=213,Cy=214,sf=0,of=1,af=2,Za=3,lf=4,cf=5,uf=6,hf=7,Tg=0,Ry=1,Py=2,Gr=0,wg=1,Eg=2,Ag=3,Jc=4,Cg=5,Rg=6,Pg=7,Ig=300,gs=301,eo=302,Kc=303,Qc=304,ff=1e3,Or=1001,df=1002,nn=1003,Vf=1004,Lg=1005,pi=1006,Iy=1007,Yo=1008,wi=1009,Dg=1010,Ng=1011,ul=1012,Gf=1013,xr=1014,ir=1015,vr=1016,Hf=1017,Wf=1018,Zo=1020,Og=35902,Ug=35899,Fg=1021,Bg=1022,yr=1023,Fr=1026,Hr=1027,kg=1028,Xf=1029,to=1030,qf=1031,Yf=1033,jc=33776,eu=33777,tu=33778,nu=33779,Zf=35840,$f=35841,Jf=35842,Kf=35843,Qf=36196,jf=37492,ed=37496,td=37488,nd=37489,iu=37490,id=37491,rd=37808,sd=37809,od=37810,ad=37811,ld=37812,cd=37813,ud=37814,hd=37815,fd=37816,dd=37817,pd=37818,md=37819,gd=37820,_d=37821,xd=36492,vd=36494,yd=36495,Md=36283,Sd=36284,ru=36285,bd=36286,_c=2300,pf=2301,nf=2302,ag=2303,lg=2400,cg=2401,ug=2402,Ly=3200,Td=0,Dy=1,_s="",jn="srgb",Fo="srgb-linear",xc="linear",Ut="srgb",rf=7680,Ny=519,Oy=512,Uy=513,Fy=514,zg=515,By=516,ky=517,Vg=518,Gg=519,zy=35044,Hg="300 es",tr=2e3,$a=2001;Rb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rb.Float16Array=Float16Array);Av={},Ja=null;Wy={[sf]:sf,[af]:uf,[lf]:lf,[Za]:cf,[of]:of,[uf]:af,[hf]:hf,[cf]:Za},Br=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cv=1234567,dc=Math.PI/180,Ka=180/Math.PI;wd={DEG2RAD:dc,RAD2DEG:Ka,generateUUID:$o,clamp:ut,euclideanModulo:Xg,mapLinear:Ib,inverseLerp:Lb,lerp:pc,damp:Db,pingpong:Nb,smoothstep:Ob,smootherstep:Ub,randInt:Fb,randFloat:Bb,randFloatSpread:kb,seededRandom:zb,degToRad:Vb,radToDeg:Gb,isPowerOfTwo:Hb,ceilPowerOfTwo:Wb,floorPowerOfTwo:su,setQuaternionFromProperEuler:Xb,normalize:qy,denormalize:Xy},Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],d=s[o+0],h=s[o+1],m=s[o+2],x=s[o+3];if(f!==x||l!==d||c!==h||u!==m){let p=l*d+c*h+u*m+f*x;p<0&&(d=-d,h=-h,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+d*a,c=c*g+h*a,u=u*g+m*a,f=f*g+x*a}else{l=l*g+d*a,c=c*g+h*a,u=u*g+m*a,f=f*g+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],d=s[o+1],h=s[o+2],m=s[o+3];return e[t]=a*m+u*f+l*h-c*d,e[t+1]=l*m+u*d+c*f-a*h,e[t+2]=c*m+u*h+a*d-l*f,e[t+3]=u*m-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),d=l(n/2),h=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"YZX":this._x=d*u*f+c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f-d*h*m;break;case"XZY":this._x=d*u*f-c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f+d*h*m;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Um.copy(this).projectOnVector(e),this.sub(Um)}reflect(e){return this.sub(Um.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Um=new H,Rv=new kr,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],m=n[8],x=r[0],p=r[3],g=r[6],v=r[1],T=r[4],y=r[7],w=r[2],S=r[5],_=r[8];return s[0]=o*x+a*v+l*w,s[3]=o*p+a*T+l*S,s[6]=o*g+a*y+l*_,s[1]=c*x+u*v+f*w,s[4]=c*p+u*T+f*S,s[7]=c*g+u*y+f*_,s[2]=d*x+h*v+m*w,s[5]=d*p+h*T+m*S,s[8]=d*g+h*y+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,m=t*f+n*d+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=h*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fm.makeScale(e,t)),this}rotate(e){return Ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fm.makeRotation(-e)),this}translate(e,t){return Ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fm=new rt,Pv=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iv=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);wt=qb();mf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Na===void 0&&(Na=vc("canvas")),Na.width=e.width,Na.height=e.height;let r=Na.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Na}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fs(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yb=0,Qa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yb++}),this.uuid=$o(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Bm(r[o].image)):s.push(Bm(r[o]))}else s=Bm(r);n.url=s}return t||(e.images[this.uuid]=n),n}};Zb=0,km=new H,mi=class i extends Br{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Or,r=Or,s=pi,o=Yo,a=yr,l=wi,c=i.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=$o(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(km).x}get height(){return this.source.getSize(km).y}get depth(){return this.source.getSize(km).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ig)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ff:e.x=e.x-Math.floor(e.x);break;case Or:e.x=e.x<0?0:1;break;case df:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ff:e.y=e.y-Math.floor(e.y);break;case Or:e.y=e.y<0?0:1;break;case df:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=Ig;mi.DEFAULT_ANISOTROPY=1;qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(h+1)/2,w=(g+1)/2,S=(u+d)/4,_=(f+x)/4,b=(m+p)/4;return T>y&&T>w?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=S/n,s=_/n):y>w?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=S/r,s=b/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=_/s,r=b/s),this.set(n,r,s,t),this}let v=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gf=class extends Br{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new mi({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Qa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends gf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yc=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_f=class extends mi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Xt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,l,c,u,f,d,h,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,d,h,m,x,p)}set(e,t,n,r,s,o,a,l,c,u,f,d,h,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Oa.setFromMatrixColumn(e,0).length(),s=1/Oa.setFromMatrixColumn(e,1).length(),o=1/Oa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,h=o*f,m=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+h*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,h=l*f,m=c*u,x=c*f;t[0]=d+x*a,t[4]=m*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,h=l*f,m=c*u,x=c*f;t[0]=d-x*a,t[4]=-o*f,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,h=o*f,m=a*u,x=a*f;t[0]=l*u,t[4]=m*c-h,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=h*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,h=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-d*f,t[8]=m*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+m,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*l,h=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+x,t[5]=o*u,t[9]=h*f-m,t[2]=m*f-h,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($b,e,Jb)}lookAt(e,t,n){let r=this.elements;return Oi.subVectors(e,t),Oi.lengthSq()===0&&(Oi.z=1),Oi.normalize(),Hs.crossVectors(n,Oi),Hs.lengthSq()===0&&(Math.abs(n.z)===1?Oi.x+=1e-4:Oi.z+=1e-4,Oi.normalize(),Hs.crossVectors(n,Oi)),Hs.normalize(),Ah.crossVectors(Oi,Hs),r[0]=Hs.x,r[4]=Ah.x,r[8]=Oi.x,r[1]=Hs.y,r[5]=Ah.y,r[9]=Oi.y,r[2]=Hs.z,r[6]=Ah.z,r[10]=Oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],T=n[7],y=n[11],w=n[15],S=r[0],_=r[4],b=r[8],P=r[12],C=r[1],D=r[5],I=r[9],N=r[13],B=r[2],U=r[6],W=r[10],z=r[14],J=r[3],X=r[7],R=r[11],he=r[15];return s[0]=o*S+a*C+l*B+c*J,s[4]=o*_+a*D+l*U+c*X,s[8]=o*b+a*I+l*W+c*R,s[12]=o*P+a*N+l*z+c*he,s[1]=u*S+f*C+d*B+h*J,s[5]=u*_+f*D+d*U+h*X,s[9]=u*b+f*I+d*W+h*R,s[13]=u*P+f*N+d*z+h*he,s[2]=m*S+x*C+p*B+g*J,s[6]=m*_+x*D+p*U+g*X,s[10]=m*b+x*I+p*W+g*R,s[14]=m*P+x*N+p*z+g*he,s[3]=v*S+T*C+y*B+w*J,s[7]=v*_+T*D+y*U+w*X,s[11]=v*b+T*I+y*W+w*R,s[15]=v*P+T*N+y*z+w*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],m=e[3],x=e[7],p=e[11],g=e[15],v=l*h-c*d,T=a*h-c*f,y=a*d-l*f,w=o*h-c*u,S=o*d-l*u,_=o*f-a*u;return t*(x*v-p*T+g*y)-n*(m*v-p*w+g*S)+r*(m*T-x*w+g*_)-s*(m*y-x*S+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],m=e[12],x=e[13],p=e[14],g=e[15],v=t*a-n*o,T=t*l-r*o,y=t*c-s*o,w=n*l-r*a,S=n*c-s*a,_=r*c-s*l,b=u*x-f*m,P=u*p-d*m,C=u*g-h*m,D=f*p-d*x,I=f*g-h*x,N=d*g-h*p,B=v*N-T*I+y*D+w*C-S*P+_*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/B;return e[0]=(a*N-l*I+c*D)*U,e[1]=(r*I-n*N-s*D)*U,e[2]=(x*_-p*S+g*w)*U,e[3]=(d*S-f*_-h*w)*U,e[4]=(l*C-o*N-c*P)*U,e[5]=(t*N-r*C+s*P)*U,e[6]=(p*y-m*_-g*T)*U,e[7]=(u*_-d*y+h*T)*U,e[8]=(o*I-a*C+c*b)*U,e[9]=(n*C-t*I-s*b)*U,e[10]=(m*S-x*y+g*v)*U,e[11]=(f*y-u*S-h*v)*U,e[12]=(a*P-o*D-l*b)*U,e[13]=(t*D-n*P+r*b)*U,e[14]=(x*T-m*w-p*v)*U,e[15]=(u*w-f*T+d*v)*U,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,m=s*f,x=o*u,p=o*f,g=a*f,v=l*c,T=l*u,y=l*f,w=n.x,S=n.y,_=n.z;return r[0]=(1-(x+g))*w,r[1]=(h+y)*w,r[2]=(m-T)*w,r[3]=0,r[4]=(h-y)*S,r[5]=(1-(d+g))*S,r[6]=(p+v)*S,r[7]=0,r[8]=(m+T)*_,r[9]=(p-v)*_,r[10]=(1-(d+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Oa.set(r[0],r[1],r[2]).length(),a=Oa.set(r[4],r[5],r[6]).length(),l=Oa.set(r[8],r[9],r[10]).length();s<0&&(o=-o),dr.copy(this);let c=1/o,u=1/a,f=1/l;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=u,dr.elements[5]*=u,dr.elements[6]*=u,dr.elements[8]*=f,dr.elements[9]*=f,dr.elements[10]*=f,t.setFromRotationMatrix(dr),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=tr,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r),m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===tr)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===$a)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=tr,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r),m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===tr)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===$a)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Oa=new H,dr=new Xt,$b=new H(0,0,0),Jb=new H(1,1,1),Hs=new H,Ah=new H,Oi=new H,Lv=new Xt,Dv=new kr,ds=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lv,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dv.setFromEuler(this),this.setFromQuaternion(Dv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ds.DEFAULT_ORDER="XYZ";Mc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kb=0,Nv=new H,Ua=new kr,as=new Xt,Ch=new H,lc=new H,Qb=new H,jb=new kr,Ov=new H(1,0,0),Uv=new H(0,1,0),Fv=new H(0,0,1),Bv={type:"added"},eT={type:"removed"},Fa={type:"childadded",child:null},zm={type:"childremoved",child:null},Vm=!0,Gm=!0,gi=class i extends Br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kb++}),this.uuid=$o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new ds,n=new kr,r=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xt},normalMatrix:{value:new rt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Vm,this.matrixWorldAutoUpdate=Gm,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.multiply(Ua),this}rotateOnWorldAxis(e,t){return Ua.setFromAxisAngle(e,t),this.quaternion.premultiply(Ua),this}rotateX(e){return this.rotateOnAxis(Ov,e)}rotateY(e){return this.rotateOnAxis(Uv,e)}rotateZ(e){return this.rotateOnAxis(Fv,e)}translateOnAxis(e,t){return Nv.copy(e).applyQuaternion(this.quaternion),this.position.add(Nv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ov,e)}translateY(e){return this.translateOnAxis(Uv,e)}translateZ(e){return this.translateOnAxis(Fv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ch.copy(e):Ch.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),lc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(lc,Ch,this.up):as.lookAt(Ch,lc,this.up),this.quaternion.setFromRotationMatrix(as),r&&(as.extractRotation(r.matrixWorld),Ua.setFromRotationMatrix(as),this.quaternion.premultiply(Ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bv),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eT),zm.child=e,this.dispatchEvent(zm),zm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bv),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lc,e,Qb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lc,jb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ur('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ur('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ur('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ur('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gm=e}};gi.DEFAULT_UP=new H(0,1,0);Fi=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},tT={type:"move"},ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tT)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},Io={h:0,s:0,l:0};lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wt.workingColorSpace){if(e=Xg(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Hm(o,s,e+1/3),this.g=Hm(o,s,e),this.b=Hm(o,s,e-1/3)}return wt.colorSpaceToWorking(this,r),this}setStyle(e,t=jn){function n(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){let n=Yy[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=Ya(e.r),this.g=Ya(e.g),this.b=Ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return wt.workingToColorSpace(Qn.copy(this),e),Math.round(ut(Qn.r*255,0,255))*65536+Math.round(ut(Qn.g*255,0,255))*256+Math.round(ut(Qn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Qn.copy(this),t);let n=Qn.r,r=Qn.g,s=Qn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=jn){wt.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,n=Qn.g,r=Qn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(Io),pr.s===0&&(pr.h=Io.h),Io.s===0&&(Io.h=pr.h);let n=pc(pr.h,Io.h,t),r=pc(pr.s,Io.s,t),s=pc(pr.l,Io.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new lt;lt.NAMES=Yy;Sc=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new lt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bc=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ds,this.environmentIntensity=1,this.environmentRotation=new ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mr=new H,ls=new H,Wm=new H,cs=new H,Ba=new H,ka=new H,kv=new H,Xm=new H,qm=new H,Ym=new H,Zm=new qt,$m=new qt,Jm=new qt,Tc=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mr.subVectors(e,t),r.cross(mr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){mr.subVectors(r,t),ls.subVectors(n,t),Wm.subVectors(e,t);let o=mr.dot(mr),a=mr.dot(ls),l=mr.dot(Wm),c=ls.dot(ls),u=ls.dot(Wm),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,m=(o*u-a*l)*d;return s.set(1-h-m,m,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Zm.setScalar(0),$m.setScalar(0),Jm.setScalar(0),Zm.fromBufferAttribute(e,t),$m.fromBufferAttribute(e,n),Jm.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Zm,s.x),o.addScaledVector($m,s.y),o.addScaledVector(Jm,s.z),o}static isFrontFacing(e,t,n,r){return mr.subVectors(n,t),ls.subVectors(e,t),mr.cross(ls).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mr.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),mr.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ba.subVectors(r,n),ka.subVectors(s,n),Xm.subVectors(e,n);let l=Ba.dot(Xm),c=ka.dot(Xm);if(l<=0&&c<=0)return t.copy(n);qm.subVectors(e,r);let u=Ba.dot(qm),f=ka.dot(qm);if(u>=0&&f<=u)return t.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Ba,o);Ym.subVectors(e,s);let h=Ba.dot(Ym),m=ka.dot(Ym);if(m>=0&&h<=m)return t.copy(s);let x=h*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ka,a);let p=u*m-h*f;if(p<=0&&f-u>=0&&h-m>=0)return kv.subVectors(s,r),a=(f-u)/(f-u+(h-m)),t.copy(r).addScaledVector(kv,a);let g=1/(p+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Ba,o).addScaledVector(ka,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ys=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gr):gr.fromBufferAttribute(s,o),gr.applyMatrix4(e.matrixWorld),this.expandByPoint(gr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rh.copy(n.boundingBox)),Rh.applyMatrix4(e.matrixWorld),this.union(Rh)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gr),gr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(cc),Ph.subVectors(this.max,cc),za.subVectors(e.a,cc),Va.subVectors(e.b,cc),Ga.subVectors(e.c,cc),!Km(nT,za,Va,Ga,Ph)))return!1;Ws.subVectors(Va,za),Xs.subVectors(Ga,Va),Lo.subVectors(za,Ga);let t=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-Lo.z,Lo.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,Lo.z,0,-Lo.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-Lo.y,Lo.x,0];return Km(t,za,Va,Ga,Ph)?(Ih.crossVectors(Ws,Xs),t=[Ih.x,Ih.y,Ih.z],Km(t,za,Va,Ga,Ph)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new H,new H,new H,new H,new H,new H,new H,new H],gr=new H,Rh=new Ys,za=new H,Va=new H,Ga=new H,Ws=new H,Xs=new H,Lo=new H,cc=new H,Ph=new H,Ih=new H,Do=new H,nT=[1,0,0,0,1,0,0,0,1];Sn=new H,Lh=new Le,iT=0,Bi=class extends Br{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zy,this.updateRanges=[],this.gpuType=ir,this.version=0,this._normalizationScale=e!==void 0?qg(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lh.fromBufferAttribute(this,t),Lh.applyMatrix3(e),this.setXY(t,Lh.x,Lh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xy(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qy(e,this.array)}},wc=class extends Bi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ec=class extends Bi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Lt=class extends Bi{constructor(e,t,n){super(new Float32Array(e),t,n)}},rT=new Ys,uc=new H,Qm=new H,Bo=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rT.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uc.subVectors(e,this.center);let t=uc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(uc,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uc.copy(e.center).add(Qm)),this.expandByPoint(uc.copy(e.center).sub(Qm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sT=0,er=new Xt,jm=new gi,Ha=new H,Ui=new Ys,hc=new Ys,Dr=new H,Dh=new H,Nh=new H,Ln=class i extends Br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sT++}),this.uuid=$o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cb(e)?Ec:wc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new rt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return er.makeRotationFromQuaternion(e),this.applyMatrix4(er),this}rotateX(e){return er.makeRotationX(e),this.applyMatrix4(er),this}rotateY(e){return er.makeRotationY(e),this.applyMatrix4(er),this}rotateZ(e){return er.makeRotationZ(e),this.applyMatrix4(er),this}translate(e,t,n){return er.makeTranslation(e,t,n),this.applyMatrix4(er),this}scale(e,t,n){return er.makeScale(e,t,n),this.applyMatrix4(er),this}lookAt(e){return jm.lookAt(e),jm.updateMatrix(),this.applyMatrix4(jm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ha).negate(),this.translate(Ha.x,Ha.y,Ha.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ui.setFromBufferAttribute(s),this.morphTargetsRelative?(Dh.addVectors(this.boundingBox.min,Ui.min),Nh.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(Dh),this.boundingBox.expandByPoint(Nh)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];hc.setFromBufferAttribute(a),this.morphTargetsRelative?(Dh.addVectors(Ui.min,hc.min),Nh.addVectors(Ui.max,hc.max),Ui.expandByPoint(Dh),Ui.expandByPoint(Nh)):(Ui.expandByPoint(hc.min),Ui.expandByPoint(hc.max))}Ui.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Dr.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Dr));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Dr.fromBufferAttribute(a,c),l&&(Ha.fromBufferAttribute(e,c),Dr.add(Ha)),r=Math.max(r,n.distanceToSquared(Dr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Bi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new H,l[P]=new H;let u=new H,f=new H,d=new H,h=new Le,m=new Le,x=new Le,p=new H,g=new H;function v(P,C,D){c[P]=c[C]=c[D]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,D),h.fromBufferAttribute(s,P),m.fromBufferAttribute(s,C),x.fromBufferAttribute(s,D),f.sub(u),d.sub(u),m.sub(h),x.sub(h);let I=1/(m.x*x.y-x.x*m.y);isFinite(I)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(I),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(I),a[P].add(p),a[C].add(p),a[D].add(p),l[P].add(g),l[C].add(g),l[D].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,C=T.length;P<C;++P){let D=T[P],I=D.start,N=D.count;for(let B=I,U=Math.min(e.count,I+N);B<U;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new H,w=new H,S=new H,_=new H;function b(P){S.fromBufferAttribute(r,P),_.copy(S);let C=a[P];y.copy(C),y.sub(S.multiplyScalar(S.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,C);let I=w.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,C=n.count;P<C;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let d=0,h=e.count;d<h;d+=3){let m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dr.fromBufferAttribute(e,t),Dr.normalize(),e.setXYZ(t,Dr.x,Dr.y,Dr.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*u;for(let g=0;g<u;g++)d[m++]=c[h++]}return new Bi(d,u,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},eg=new H,oT=new H,aT=new rt,_r=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=eg.subVectors(n,t).cross(oT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(eg),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||aT.getNormalMatrix(e),r=this.coplanarPoint(eg).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lT=0,ps=class extends Br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lT++}),this.uuid=$o(),this.name="",this.type="Material",this.blending=ll,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sg,this.blendDst=bg,this.blendEquation=qo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ny,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rf,this.stencilZFail=rf,this.stencilZPass=rf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _r().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hs=new H,tg=new H,Oh=new H,Uh=new H,Ac=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tg.copy(e).add(t).multiplyScalar(.5),Oh.copy(t).sub(e).normalize(),Uh.copy(this.origin).sub(tg);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Oh),a=Uh.dot(this.direction),l=-Uh.dot(Oh),c=Uh.lengthSq(),u=Math.abs(1-o*o),f,d,h,m;if(u>0)if(f=o*l-a,d=o*a-l,m=s*u,f>=0)if(d>=-m)if(d<=m){let x=1/u;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(tg).addScaledVector(Oh,d),h}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),r=hs.dot(hs)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,d=e.y-o.y,h=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,T=n.z-o.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(u),_,b,P,C,D,I,N,B,U,W,z,J;if(y>=w&&y>=S?(P=l,I=f,U=m,J=g,l>=0?(_=c,b=u,C=d,D=h,N=x,B=p,W=v,z=T):(_=u,b=c,C=h,D=d,N=p,B=x,W=T,z=v)):w>=S?(P=c,I=d,U=x,J=v,c>=0?(_=u,b=l,C=h,D=f,N=p,B=m,W=T,z=g):(_=l,b=u,C=f,D=h,N=m,B=p,W=g,z=T)):(P=u,I=h,U=p,J=T,u>=0?(_=l,b=c,C=f,D=d,N=m,B=x,W=g,z=v):(_=c,b=l,C=d,D=f,N=x,B=m,W=v,z=g)),P===0)return null;let X=_/P,R=b/P,he=1/P,Te=C-X*I,ee=D-R*I,Z=N-X*U,ge=B-R*U,we=W-X*J,Me=z-R*J,ve=we*ge-Me*Z,Ne=Te*Me-ee*we,tt=Z*ee-ge*Te;if(r){if(ve<0||Ne<0||tt<0)return null}else if((ve<0||Ne<0||tt<0)&&(ve>0||Ne>0||tt>0))return null;let Ue=ve+Ne+tt;if(Ue===0)return null;let Fe=he*(ve*I+Ne*U+tt*J);return(Ue>0?Fe<0:Fe>0)?null:this.at(Fe/Ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xf=class extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=Tg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zv=new Xt,No=new Ac,Fh=new Bo,Vv=new H,Bh=new H,kh=new H,zh=new H,Gv=new H,Hv=new H,Wv=new H,Vh=new Le,Gh=new Le,Hh=new Le,ng=new qt,Wh=new qt,Xv=new H,Xh=new H,gn=class extends gi{constructor(e=new Ln,t=new xf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Wh.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(ng.fromBufferAttribute(o[c],t),a?Wh.addScaledVector(ng,f):Wh.addScaledVector(ng.sub(n),f))}n.add(Wh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fh.copy(n.boundingSphere),Fh.applyMatrix4(s),No.copy(e.ray).recast(e.near),!(Fh.containsPoint(No.origin)===!1&&(No.intersectSphere(Fh,Vv)===null||No.origin.distanceToSquared(Vv)>(e.far-e.near)**2))&&(zv.copy(s).invert(),No.copy(e.ray).applyMatrix4(zv),!(n.boundingBox!==null&&No.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,No)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],v=Math.max(p.start,h.start),T=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let y=v,w=T;y<w;y+=3){let S=a.getX(y),_=a.getX(y+1),b=a.getX(y+2);r=qh(this,g,e,n,c,u,f,S,_,b),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let p=m,g=x;p<g;p+=3){let v=a.getX(p),T=a.getX(p+1),y=a.getX(p+2);r=qh(this,o,e,n,c,u,f,v,T,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=o[p.materialIndex],v=Math.max(p.start,h.start),T=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let y=v,w=T;y<w;y+=3){let S=y,_=y+1,b=y+2;r=qh(this,g,e,n,c,u,f,S,_,b),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let p=m,g=x;p<g;p+=3){let v=p,T=p+1,y=p+2;r=qh(this,o,e,n,c,u,f,v,T,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};vf=class extends mi{constructor(e=null,t=1,n=1,r,s,o,a,l,c=nn,u=nn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oo=new Bo,uT=new Le(.5,.5),Yh=new H,Zs=class{constructor(e=new _r,t=new _r,n=new _r,r=new _r,s=new _r,o=new _r){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tr,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],m=s[8],x=s[9],p=s[10],g=s[11],v=s[12],T=s[13],y=s[14],w=s[15];if(r[0].setComponents(c-o,h-u,g-m,w-v).normalize(),r[1].setComponents(c+o,h+u,g+m,w+v).normalize(),r[2].setComponents(c+a,h+f,g+x,w+T).normalize(),r[3].setComponents(c-a,h-f,g-x,w-T).normalize(),n)r[4].setComponents(l,d,p,y).normalize(),r[5].setComponents(c-l,h-d,g-p,w-y).normalize();else if(r[4].setComponents(c-l,h-d,g-p,w-y).normalize(),t===tr)r[5].setComponents(c+l,h+d,g+p,w+y).normalize();else if(t===$a)r[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oo)}intersectsSprite(e){Oo.center.set(0,0,0);let t=uT.distanceTo(e.center);return Oo.radius=.7071067811865476+t,Oo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Yh.x=r.normal.x>0?e.max.x:e.min.x,Yh.y=r.normal.y>0?e.max.y:e.min.y,Yh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qv=new Xt,yf=class i{constructor(){this.coordinateSystem=tr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];qv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Zs),n[r].setFromProjectionMatrix(qv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Zs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}},Mf=class extends ps{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yv=new Xt,hg=new Ac,Zh=new Bo,$h=new H,Cc=class extends gi{constructor(e=new Ln,t=new Mf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zh.copy(n.boundingSphere),Zh.applyMatrix4(r),Zh.radius+=s,e.ray.intersectsSphere(Zh)===!1)return;Yv.copy(r).invert(),hg.copy(e.ray).applyMatrix4(Yv);let a=s/r.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let m=d,x=h;m<x;m++){let p=c.getX(m);$h.fromBufferAttribute(f,p),Zv($h,p,l,r,e,t,this)}}else{let d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let m=d,x=h;m<x;m++)$h.fromBufferAttribute(f,m),Zv($h,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Rc=class extends mi{constructor(e=[],t=gs,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},el=class extends mi{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ms=class extends mi{constructor(e,t,n=xr,r,s,o,a=nn,l=nn,c,u=Fr,f=1){if(u!==Fr&&u!==Hr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pc=class extends ms{constructor(e,t=xr,n=gs,r,s,o=nn,a=nn,l,c=Fr){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ic=class extends mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zr=class i extends Ln{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(f,2));function m(x,p,g,v,T,y,w,S,_,b,P){let C=y/_,D=w/b,I=y/2,N=w/2,B=S/2,U=_+1,W=b+1,z=0,J=0,X=new H;for(let R=0;R<W;R++){let he=R*D-N;for(let Te=0;Te<U;Te++){let ee=Te*C-I;X[x]=ee*v,X[p]=he*T,X[g]=B,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[g]=S>0?1:-1,u.push(X.x,X.y,X.z),f.push(Te/_),f.push(1-R/b),z+=1}}for(let R=0;R<b;R++)for(let he=0;he<_;he++){let Te=d+he+U*R,ee=d+he+U*(R+1),Z=d+(he+1)+U*(R+1),ge=d+(he+1)+U*R;l.push(Te,ee,ge),l.push(ee,Z,ge),J+=6}a.addGroup(h,J,P),h+=J,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Lc=class i extends Ln{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,d=t,h=2*f+d,m=n*2+s,x=r+1,p=new H,g=new H;for(let v=0;v<=m;v++){let T=0,y=0,w=0,S=0;if(v<=n){let P=v/n,C=P*Math.PI/2;y=-u-e*Math.cos(C),w=e*Math.sin(C),S=-e*Math.cos(C),T=P*f}else if(v<=n+s){let P=(v-n)/s;y=-u+P*t,w=e,S=0,T=f+P*d}else{let P=(v-n-s)/n,C=P*Math.PI/2;y=u+e*Math.sin(C),w=e*Math.cos(C),S=e*Math.sin(C),T=f+d+P*f}let _=Math.max(0,Math.min(1,T/h)),b=0;v===0?b=-.5/r:v===m&&(b=.5/r);for(let P=0;P<=r;P++){let C=P/r,D=C*Math.PI*2,I=Math.sin(D),N=Math.cos(D);g.x=-w*N,g.y=y,g.z=w*I,a.push(g.x,g.y,g.z),p.set(-w*N,S,w*I),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+b,_)}if(v>0){let P=(v-1)*x;for(let C=0;C<r;C++){let D=P+C,I=P+C+1,N=v*x+C,B=v*x+C+1;o.push(D,I,N),o.push(I,B,N)}}}this.setIndex(o),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ko=class i extends Ln{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],h=[],m=0,x=[],p=n/2,g=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(h,2));function v(){let y=new H,w=new H,S=0,_=(t-e)/n;for(let b=0;b<=s;b++){let P=[],C=b/s,D=C*(t-e)+e;for(let I=0;I<=r;I++){let N=I/r,B=N*l+a,U=Math.sin(B),W=Math.cos(B);w.x=D*U,w.y=-C*n+p,w.z=D*W,f.push(w.x,w.y,w.z),y.set(U,_,W).normalize(),d.push(y.x,y.y,y.z),h.push(N,1-C),P.push(m++)}x.push(P)}for(let b=0;b<r;b++)for(let P=0;P<s;P++){let C=x[P][b],D=x[P+1][b],I=x[P+1][b+1],N=x[P][b+1];(e>0||P!==0)&&(u.push(C,D,N),S+=3),(t>0||P!==s-1)&&(u.push(D,I,N),S+=3)}c.addGroup(g,S,0),g+=S}function T(y){let w=m,S=new Le,_=new H,b=0,P=y===!0?e:t,C=y===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,p*C,0),d.push(0,C,0),h.push(.5,.5),m++;let D=m;for(let I=0;I<=r;I++){let B=I/r*l+a,U=Math.cos(B),W=Math.sin(B);_.x=P*W,_.y=p*C,_.z=P*U,f.push(_.x,_.y,_.z),d.push(0,C,0),S.x=U*.5+.5,S.y=W*.5*C+.5,h.push(S.x,S.y),m++}for(let I=0;I<r;I++){let N=w+I,B=D+I;y===!0?u.push(B,B+1,N):u.push(B+1,B,N),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],d=n[r+1]-u,h=(o-u)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Le:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],s=[],o=[],a=new H,l=new Xt;for(let h=0;h<=e;h++){let m=h/e;r[h]=this.getTangentAt(m,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ut(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,m))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(ut(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],h*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},tl=class extends zi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Le){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sf=class extends tl{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};$v=new H,Jv=new H,ig=new Yg,rg=new Yg,sg=new Yg,nl=class extends zi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Jv.subVectors(r[0],r[1]).add(r[0]),c=Jv);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:($v.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=$v),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),p=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),ig.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,x,p),rg.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,x,p),sg.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,x,p)}else this.curveType==="catmullrom"&&(ig.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),rg.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),sg.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(ig.calc(l),rg.calc(l),sg.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Dc=class extends zi{constructor(e=new Le,t=new Le,n=new Le,r=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(gc(e,r.x,s.x,o.x,a.x),gc(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bf=class extends zi{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(gc(e,r.x,s.x,o.x,a.x),gc(e,r.y,s.y,o.y,a.y),gc(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nc=class extends zi{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tf=class extends zi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oc=class extends zi{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(mc(e,r.x,s.x,o.x),mc(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uc=class extends zi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(mc(e,r.x,s.x,o.x),mc(e,r.y,s.y,o.y),mc(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Kv(a,l.x,c.x,u.x,f.x),Kv(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Le().fromArray(r))}return this}},wf=Object.freeze({__proto__:null,ArcCurve:Sf,CatmullRomCurve3:nl,CubicBezierCurve:Dc,CubicBezierCurve3:bf,EllipseCurve:tl,LineCurve:Nc,LineCurve3:Tf,QuadraticBezierCurve:Oc,QuadraticBezierCurve3:Uc,SplineCurve:Fc}),Ef=class extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new wf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},$s=class extends Ef{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Nc(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Oc(this.currentPoint.clone(),new Le(e,t),new Le(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Dc(this.currentPoint.clone(),new Le(e,t),new Le(n,r),new Le(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new tl(e,t,n,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vr=class extends $s{constructor(e){super(e),this.uuid=$o(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new $s().fromJSON(r))}return this}};pg=class{static triangulate(e,t,n=2){return xT(e,t,n)}},Uo=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];jv(e),ey(n,e);let o=e.length;t.forEach(jv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,ey(n,t[l]);let a=pg.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};Vo=class i extends Ln{constructor(e=new Vr([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Lt(r,3)),this.setAttribute("uv",new Lt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:OT,T,y=!1,w,S,_,b;if(g){T=g.getSpacedPoints(u),y=!0,d=!1;let $=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,$),S=new H,_=new H,b=new H}d||(p=0,h=0,m=0,x=0);let P=a.extractPoints(c),C=P.shape,D=P.holes;!Uo.isClockWise(C)&&(C=C.reverse());for(let $=0,de=D.length;$<de;$++){let ae=D[$];Uo.isClockWise(ae)&&(D[$]=ae.reverse())}function N($){let ae=10000000000000001e-36,F=$[0];for(let pe=1;pe<=$.length;pe++){let ze=pe%$.length,Se=$[ze],De=Se.x-F.x,qe=Se.y-F.y,We=De*De+qe*qe,O=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(F.x),Math.abs(F.y)),Pe=ae*O*O;if(We<=Pe){$.splice(ze,1),pe--;continue}F=Se}}N(C),D.forEach(N);let B=D.length,U=C;for(let $=0;$<B;$++){let de=D[$];C=C.concat(de)}function W($,de,ae){return de||je("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(de,ae)}let z=C.length;function J($,de,ae){let F,pe,ze,Se=$.x-de.x,De=$.y-de.y,qe=ae.x-$.x,We=ae.y-$.y,O=Se*Se+De*De,Pe=Se*We-De*qe;if(Math.abs(Pe)>Number.EPSILON){let Oe=Math.sqrt(O),He=Math.sqrt(qe*qe+We*We),k=de.x-De/Oe,te=de.y+Se/Oe,Q=ae.x-We/He,ce=ae.y+qe/He,E=((Q-k)*We-(ce-te)*qe)/(Se*We-De*qe);F=k+Se*E-$.x,pe=te+De*E-$.y;let M=F*F+pe*pe;if(M<=2)return new Le(F,pe);ze=Math.sqrt(M/2)}else{let Oe=!1;Se>Number.EPSILON?qe>Number.EPSILON&&(Oe=!0):Se<-Number.EPSILON?qe<-Number.EPSILON&&(Oe=!0):Math.sign(De)===Math.sign(We)&&(Oe=!0),Oe?(F=-De,pe=Se,ze=Math.sqrt(O)):(F=Se,pe=De,ze=Math.sqrt(O/2))}return new Le(F/ze,pe/ze)}let X=[];for(let $=0,de=U.length,ae=de-1,F=$+1;$<de;$++,ae++,F++)ae===de&&(ae=0),F===de&&(F=0),X[$]=J(U[$],U[ae],U[F]);let R=[],he,Te=X.concat();for(let $=0,de=B;$<de;$++){let ae=D[$];he=[];for(let F=0,pe=ae.length,ze=pe-1,Se=F+1;F<pe;F++,ze++,Se++)ze===pe&&(ze=0),Se===pe&&(Se=0),he[F]=J(ae[F],ae[ze],ae[Se]);R.push(he),Te=Te.concat(he)}let ee;if(p===0)ee=Uo.triangulateShape(U,D);else{let $=[],de=[];for(let ae=0;ae<p;ae++){let F=ae/p,pe=h*Math.cos(F*Math.PI/2),ze=m*Math.sin(F*Math.PI/2)+x;for(let Se=0,De=U.length;Se<De;Se++){let qe=W(U[Se],X[Se],ze);Ne(qe.x,qe.y,-pe),F===0&&$.push(qe)}for(let Se=0,De=B;Se<De;Se++){let qe=D[Se];he=R[Se];let We=[];for(let O=0,Pe=qe.length;O<Pe;O++){let Oe=W(qe[O],he[O],ze);Ne(Oe.x,Oe.y,-pe),F===0&&We.push(Oe)}F===0&&de.push(We)}}ee=Uo.triangulateShape($,de)}let Z=ee.length,ge=m+x;for(let $=0;$<z;$++){let de=d?W(C[$],Te[$],ge):C[$];y?(_.copy(w.normals[0]).multiplyScalar(de.x),S.copy(w.binormals[0]).multiplyScalar(de.y),b.copy(T[0]).add(_).add(S),Ne(b.x,b.y,b.z)):Ne(de.x,de.y,0)}for(let $=1;$<=u;$++)for(let de=0;de<z;de++){let ae=d?W(C[de],Te[de],ge):C[de];y?(_.copy(w.normals[$]).multiplyScalar(ae.x),S.copy(w.binormals[$]).multiplyScalar(ae.y),b.copy(T[$]).add(_).add(S),Ne(b.x,b.y,b.z)):Ne(ae.x,ae.y,f/u*$)}for(let $=p-1;$>=0;$--){let de=$/p,ae=h*Math.cos(de*Math.PI/2),F=m*Math.sin(de*Math.PI/2)+x;for(let pe=0,ze=U.length;pe<ze;pe++){let Se=W(U[pe],X[pe],F);Ne(Se.x,Se.y,f+ae)}for(let pe=0,ze=D.length;pe<ze;pe++){let Se=D[pe];he=R[pe];for(let De=0,qe=Se.length;De<qe;De++){let We=W(Se[De],he[De],F);y?Ne(We.x,We.y+T[u-1].y,T[u-1].x+ae):Ne(We.x,We.y,f+ae)}}}we(),Me();function we(){let $=r.length/3;if(d){let de=0,ae=z*de;for(let F=0;F<Z;F++){let pe=ee[F];tt(pe[2]+ae,pe[1]+ae,pe[0]+ae)}de=u+p*2,ae=z*de;for(let F=0;F<Z;F++){let pe=ee[F];tt(pe[0]+ae,pe[1]+ae,pe[2]+ae)}}else{for(let de=0;de<Z;de++){let ae=ee[de];tt(ae[2],ae[1],ae[0])}for(let de=0;de<Z;de++){let ae=ee[de];tt(ae[0]+z*u,ae[1]+z*u,ae[2]+z*u)}}n.addGroup($,r.length/3-$,0)}function Me(){let $=r.length/3,de=0;ve(U,de),de+=U.length;for(let ae=0,F=D.length;ae<F;ae++){let pe=D[ae];ve(pe,de),de+=pe.length}n.addGroup($,r.length/3-$,1)}function ve($,de){let ae=$.length;for(;--ae>=0;){let F=ae,pe=ae-1;pe<0&&(pe=$.length-1);for(let ze=0,Se=u+p*2;ze<Se;ze++){let De=z*ze,qe=z*(ze+1),We=de+F+De,O=de+pe+De,Pe=de+pe+qe,Oe=de+F+qe;Ue(We,O,Pe,Oe)}}}function Ne($,de,ae){l.push($),l.push(de),l.push(ae)}function tt($,de,ae){Fe($),Fe(de),Fe(ae);let F=r.length/3,pe=v.generateTopUV(n,r,F-3,F-2,F-1);_e(pe[0]),_e(pe[1]),_e(pe[2])}function Ue($,de,ae,F){Fe($),Fe(de),Fe(F),Fe(de),Fe(ae),Fe(F);let pe=r.length/3,ze=v.generateSideWallUV(n,r,pe-6,pe-3,pe-2,pe-1);_e(ze[0]),_e(ze[1]),_e(ze[3]),_e(ze[1]),_e(ze[2]),_e(ze[3])}function Fe($){r.push(l[$*3+0]),r.push(l[$*3+1]),r.push(l[$*3+2])}function _e($){s.push($.x),s.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return UT(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new wf[r.type]().fromJSON(r)),new i(n,e.options)}},OT={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new Le(s,o),new Le(a,l),new Le(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[r*3],h=e[r*3+1],m=e[r*3+2],x=e[s*3],p=e[s*3+1],g=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Le(o,1-l),new Le(c,1-f),new Le(d,1-m),new Le(x,1-g)]:[new Le(a,1-l),new Le(u,1-f),new Le(h,1-m),new Le(p,1-g)]}};rl=class i extends Ln{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ut(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new H,d=new Le,h=new H,m=new H,x=new H,p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,h.x=g*1,h.y=-p,h.z=g*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,h.x=g*1,h.y=-p,h.z=g*0,m.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(m)}for(let v=0;v<=t;v++){let T=n+v*u*r,y=Math.sin(T),w=Math.cos(T);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*y,f.y=e[S].y,f.z=e[S].x*w,o.push(f.x,f.y,f.z),d.x=v/t,d.y=S/(e.length-1),a.push(d.x,d.y);let _=l[3*S+0]*y,b=l[3*S+1],P=l[3*S+0]*w;c.push(_,b,P)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let y=T+v*e.length,w=y,S=y+e.length,_=y+e.length+1,b=y+1;s.push(w,S,b),s.push(_,b,S)}this.setIndex(s),this.setAttribute("position",new Lt(o,3)),this.setAttribute("uv",new Lt(a,2)),this.setAttribute("normal",new Lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},nr=class i extends Ln{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,h=[],m=[],x=[],p=[];for(let g=0;g<u;g++){let v=g*d-o;for(let T=0;T<c;T++){let y=T*f-s;m.push(y,-v,0),x.push(0,0,1),p.push(T/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let T=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),S=v+1+c*g;h.push(T,y,S),h.push(y,w,S)}this.setIndex(h),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Go=class i extends Ln{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new H,d=new H,h=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],T=g/n,y=o+T*a,w=e*Math.cos(y),S=Math.sqrt(e*e-w*w),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let P=b/t,C=r+P*s;f.x=-S*Math.cos(C),f.y=w,f.z=S*Math.sin(C),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(P+_,1-T),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let T=u[g][v+1],y=u[g][v],w=u[g+1][v],S=u[g+1][v+1];(g!==0||o>0)&&h.push(T,y,S),(g!==n-1||l<Math.PI)&&h.push(y,w,S)}this.setIndex(h),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ho=class i extends Ln{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],f=[],d=new H,h=new H,m=new H;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let g=0;g<=r;g++){let v=g/r*s;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),c.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(h,d).normalize(),u.push(m.x,m.y,m.z),f.push(g/r),f.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=r;p++){let g=(r+1)*x+p-1,v=(r+1)*(x-1)+p-1,T=(r+1)*(x-1)+p,y=(r+1)*x+p;l.push(g,v,y),l.push(v,T,y)}this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Vc=class i extends Ln{constructor(e=new Uc(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Le,u=new H,f=[],d=[],h=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(h,2));function x(){for(let T=0;T<t;T++)p(T);p(s===!1?t:0),v(),g()}function p(T){u=e.getPointAt(T/t,u);let y=o.normals[T],w=o.binormals[T];for(let S=0;S<=r;S++){let _=S/r*Math.PI*2,b=Math.sin(_),P=-Math.cos(_);l.x=P*y.x+b*w.x,l.y=P*y.y+b*w.y,l.z=P*y.z+b*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let y=1;y<=r;y++){let w=(r+1)*(T-1)+(y-1),S=(r+1)*T+(y-1),_=(r+1)*T+y,b=(r+1)*(T-1)+y;m.push(w,S,b),m.push(S,_,b)}}function v(){for(let T=0;T<=t;T++)for(let y=0;y<=r;y++)c.x=T/t,c.y=y/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new wf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Qy={clone:Jo,merge:ni},BT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=BT,this.fragmentShader=kT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jo(e.uniforms),this.uniformsGroups=FT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(r.value);break;case"v3":this.uniforms[n].value=new H().fromArray(r.value);break;case"v4":this.uniforms[n].value=new qt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Af=class extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wo=class extends ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Td,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cf=class extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ly,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rf=class extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Js=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pf=class extends Js{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lg,endingEnd:lg}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case cg:s=e,a=2*t-n;break;case ug:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cg:o=e,l=2*n-t;break;case ug:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(n-t)/(r-t),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,T=(-1-h)*p+(1.5+h)*x+.5*m,y=h*p-h*x;for(let w=0;w!==a;++w)s[w]=g*o[u+w]+v*o[c+w]+T*o[l+w]+y*o[f+w];return s}},If=class extends Js{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},Lf=class extends Js{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Df=class extends Js{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(r-t),x=1-m;for(let p=0;p!==a;++p)s[p]=o[c+p]*x+o[l+p]*m;return s}let d=a*2,h=e-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=h*d+m*2,v=f[g],T=f[g+1],y=e*d+m*2,w=u[y],S=u[y+1],_=VT(n,t,v,w,r);s[m]=jy(_,x,T,S,p)}return s}};Vi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wa(t,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wa(e.times,Array),values:Wa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Qh(e.settings)&&(n.settings={inTangents:Wa(e.settings.inTangents,Array),outTangents:Wa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new If(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Df(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _c:t=this.InterpolantFactoryMethodDiscrete;break;case pf:t=this.InterpolantFactoryMethodLinear;break;case nf:t=this.InterpolantFactoryMethodSmooth;break;case ag:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _c;case this.InterpolantFactoryMethodLinear:return pf;case this.InterpolantFactoryMethodSmooth:return nf;case this.InterpolantFactoryMethodBezier:return ag}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Qh(this.settings)&&(ny(this.settings.inTangents,e),ny(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Qh(this.settings)&&(iy(this.settings.inTangents,e),iy(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Pb(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===nf,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,d=f-n,h=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[d+m]||x!==t[h+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)t[d+h]=t[f+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Qh(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Vi.prototype.ValueTypeName="";Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=pf;Ks=class extends Vi{constructor(e,t,n){super(e,t,n)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=_c;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;Nf=class extends Vi{constructor(e,t,n,r){super(e,t,n,r)}};Nf.prototype.ValueTypeName="color";Of=class extends Vi{constructor(e,t,n,r){super(e,t,n,r)}};Of.prototype.ValueTypeName="number";Uf=class extends Js{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)kr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Gc=class extends Vi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Uf(this.times,this.values,this.getValueSize(),e)}};Gc.prototype.ValueTypeName="quaternion";Gc.prototype.InterpolantFactoryMethodSmooth=void 0;Qs=class extends Vi{constructor(e,t,n){super(e,t,n)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=_c;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;Ff=class extends Vi{constructor(e,t,n,r){super(e,t,n,r)}};Ff.prototype.ValueTypeName="vector";Bf=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],m=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},eM=new Bf,kf=class{constructor(e){this.manager=e!==void 0?e:eM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kf.DEFAULT_MATERIAL_NAME="__DEFAULT";sl=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hc=class extends sl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},og=new Xt,ry=new H,sy=new H,Wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ry.setFromMatrixPosition(e.matrixWorld),t.position.copy(ry),sy.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sy),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){og.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(og,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===$a||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(og)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jh=new H,ef=new kr,Nr=new H,Xc=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=tr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jh,ef,Nr),Nr.x===1&&Nr.y===1&&Nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jh,ef,Nr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(jh,ef,Nr),Nr.x===1&&Nr.y===1&&Nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jh,ef,Nr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},qs=new H,oy=new Le,ay=new Le,ei=class extends Xc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qs.x,qs.y).multiplyScalar(-e/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qs.x,qs.y).multiplyScalar(-e/qs.z)}getViewSize(e,t){return this.getViewBounds(e,oy,ay),t.subVectors(ay,oy)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mg=class extends Wc{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0}},qc=class extends sl{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new mg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yc=class extends Xc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gg=class extends Wc{constructor(){super(new Yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zc=class extends sl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new gg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Xa=-90,qa=1,ol=class extends gi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ei(Xa,qa,e,t);r.layers=this.layers,this.add(r);let s=new ei(Xa,qa,e,t);s.layers=this.layers,this.add(s);let o=new ei(Xa,qa,e,t);o.layers=this.layers,this.add(o);let a=new ei(Xa,qa,e,t);a.layers=this.layers,this.add(a);let l=new ei(Xa,qa,e,t);l.layers=this.layers,this.add(l);let c=new ei(Xa,qa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===tr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$a)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zf=class extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},$g="\\[\\]\\.:\\/",GT=new RegExp("["+$g+"]","g"),Jg="[^"+$g+"]",HT="[^"+$g.replace("\\.","")+"]",WT=/((?:WC+[\/:])*)/.source.replace("WC",Jg),XT=/(WCOD+)?/.source.replace("WCOD",HT),qT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jg),YT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jg),ZT=new RegExp("^"+WT+XT+qT+YT+"$"),$T=["material","materials","bones","map"],tf=["__proto__","constructor","prototype"],_g=class{constructor(e,t,n){let r=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(GT,"")}static parseTrackName(e){let t=ZT.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);$T.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(tf.includes(n)||tf.includes(t.objectIndex)||tf.includes(r)||tf.includes(s)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=_g;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];MP=new Float32Array(1),xg=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function SM(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function QT(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,d=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let f=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(r);let h=0;for(let m=1;m<d.length;m++){let x=d[h],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++h,d[h]=p)}d.length=h+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}function Rd(i,e,t){return new lu(i,{minFilter:Yo,generateMipmaps:e,type:vr,colorSpace:Fo,depthBuffer:t})}function fl(i,e,t){return new ti({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:_i,blending:Xo,depthTest:!1,depthWrite:!1})}function tM(i){return fl(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nM(i){return fl(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function NA(){return fl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function UA(i,e,t,n,r,s){let o=new lt(0),a=r===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,m=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let _=S.mapping;(_===gs||_===eo||_===Kc||_===Qc)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(w):S=e.get(S)}return S}function p(w){let S=w.background,_=h.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},h.set(w,_));let b=w.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new t0(i)),_.renderTarget=m.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(w){let S=!1,_=x(w);_===null?T(o,a):_&&_.isColor&&(T(_,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new gn(new zr(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Jo(Xr.backgroundCube.uniforms),vertexShader:Xr.backgroundCube.vertexShader,fragmentShader:Xr.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(OA.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bM),c.material.toneMapped=wt.getTransfer(_.colorSpace)!==Ut,(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new gn(new nr(2,2),new ti({name:"BackgroundMaterial",uniforms:Jo(Xr.background.uniforms),vertexShader:Xr.background.vertexShader,fragmentShader:Xr.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=wt.getTransfer(_.colorSpace)!==Ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,S){w.getRGB(Ed,Zg(i)),t.buffers.color.setClear(Ed.r,Ed.g,Ed.b,S,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,T(o,a)},render:g,addToRenderList:v,dispose:y}}function FA(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(D,I,N,B,U){let W=!1,z=f(D,B,N,I);s!==z&&(s=z,c(s.object)),W=h(D,B,N,U),W&&m(D,B,N,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(D,I,N,B),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function f(D,I,N,B){let U=B.wireframe===!0,W=n[I.id];W===void 0&&(W={},n[I.id]=W);let z=D.isInstancedMesh===!0?D.id:0,J=W[z];J===void 0&&(J={},W[z]=J);let X=J[N.id];X===void 0&&(X={},J[N.id]=X);let R=X[U];return R===void 0&&(R=d(l()),X[U]=R),R}function d(D){let I=[],N=[],B=[];for(let U=0;U<t;U++)I[U]=0,N[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:B,object:D,attributes:{},index:null}}function h(D,I,N,B){let U=s.attributes,W=I.attributes,z=0,J=N.getAttributes();for(let X in J)if(J[X].location>=0){let he=U[X],Te=W[X];if(Te===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Te=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Te=D.instanceColor)),he===void 0||he.attribute!==Te||Te&&he.data!==Te.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function m(D,I,N,B){let U={},W=I.attributes,z=0,J=N.getAttributes();for(let X in J)if(J[X].location>=0){let he=W[X];he===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(he=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(he=D.instanceColor));let Te={};Te.attribute=he,he&&he.data&&(Te.data=he.data),U[X]=Te,z++}s.attributes=U,s.attributesNum=z,s.index=B}function x(){let D=s.newAttributes;for(let I=0,N=D.length;I<N;I++)D[I]=0}function p(D){g(D,0)}function g(D,I){let N=s.newAttributes,B=s.enabledAttributes,U=s.attributeDivisors;N[D]=1,B[D]===0&&(i.enableVertexAttribArray(D),B[D]=1),U[D]!==I&&(i.vertexAttribDivisor(D,I),U[D]=I)}function v(){let D=s.newAttributes,I=s.enabledAttributes;for(let N=0,B=I.length;N<B;N++)I[N]!==D[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function T(D,I,N,B,U,W,z){z===!0?i.vertexAttribIPointer(D,I,N,U,W):i.vertexAttribPointer(D,I,N,B,U,W)}function y(D,I,N,B){x();let U=B.attributes,W=N.getAttributes(),z=I.defaultAttributeValues;for(let J in W){let X=W[J];if(X.location>=0){let R=U[J];if(R===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(R=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(R=D.instanceColor)),R!==void 0){let he=R.normalized,Te=R.itemSize,ee=e.get(R);if(ee===void 0)continue;let Z=ee.buffer,ge=ee.type,we=ee.bytesPerElement,Me=ge===i.INT||ge===i.UNSIGNED_INT||R.gpuType===Gf;if(R.isInterleavedBufferAttribute){let ve=R.data,Ne=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,tt=R.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ue=0;Ue<X.locationSize;Ue++)g(X.location+Ue,ve.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)p(X.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ue=0;Ue<X.locationSize;Ue++)T(X.location+Ue,Te/X.locationSize,ge,he,Ne*we,(tt+Te/X.locationSize*Ue)*we,Me)}else{if(R.isInstancedBufferAttribute){for(let ve=0;ve<X.locationSize;ve++)g(X.location+ve,R.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let ve=0;ve<X.locationSize;ve++)p(X.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ve=0;ve<X.locationSize;ve++)T(X.location+ve,Te/X.locationSize,ge,he,Te*we,Te/X.locationSize*ve*we,Me)}}else if(z!==void 0){let he=z[J];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(X.location,he);break;case 3:i.vertexAttrib3fv(X.location,he);break;case 4:i.vertexAttrib4fv(X.location,he);break;default:i.vertexAttrib1fv(X.location,he)}}}}v()}function w(){P();for(let D in n){let I=n[D];for(let N in I){let B=I[N];for(let U in B){let W=B[U];for(let z in W)u(W[z].object),delete W[z];delete B[U]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let I=n[D.id];for(let N in I){let B=I[N];for(let U in B){let W=B[U];for(let z in W)u(W[z].object),delete W[z];delete B[U]}}delete n[D.id]}function _(D){for(let I in n){let N=n[I];for(let B in N){let U=N[B];if(U[D.id]===void 0)continue;let W=U[D.id];for(let z in W)u(W[z].object),delete W[z];delete U[D.id]}}}function b(D){for(let I in n){let N=n[I],B=D.isInstancedMesh===!0?D.id:0,U=N[B];if(U!==void 0){for(let W in U){let z=U[W];for(let J in z)u(z[J].object),delete z[J];delete U[W]}delete N[B],Object.keys(N).length===0&&delete n[I]}}}function P(){C(),o=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function BA(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function kA(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==yr&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==wi&&_!==ir&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:w,samples:S}}function zA(i){let e=this,t=null,n=0,r=!1,s=!1,o=new _r,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||r;return r=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!r||m===null||m.length===0||s&&!p)s?u(null):c();else{let v=s?0:n,T=v*4,y=g.clippingState||null;l.value=y,y=u(m,d,T,h);for(let w=0;w!==T;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=h+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,y=h;T!==x;++T,y+=4)o.copy(f[T]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function qA(){return fl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${TM}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function YA(){return fl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wM}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ZA(){return fl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${GA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $A(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,h=!1){return d==null?null:h?o(d):s(d)}function s(d){if(d&&d.isTexture){let h=d.mapping;if(h===Kc||h===Qc)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new lu(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,m=h===Kc||h===Qc,x=h===gs||h===eo;if(m||x){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Pd(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Pd(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,h){return h===Kc?d.mapping=gs:h===Qc&&(d.mapping=eo),d}function l(d){let h=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&h++;return h===m}function c(d){let h=d.target;h.removeEventListener("dispose",c);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function JA(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ur("WebGLRenderer: "+n+" extension not supported."),r}}}function KA(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);let x=s.get(m);x&&(e.remove(x),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,T=p.count>=65535?Ec:wc,y=new T(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,P=0;b<v;b+=3){let C=_[b+0],D=_[b+1],I=_[b+2];w[P++]=C,w[P++]=D,w[P++]=D,w[P++]=I,w[P++]=I,w[P++]=C}}else{g=p.version;for(let _=0,b=0;_<v;_+=3){let P=_+0,C=_+1,D=_+2;w[b++]=P,w[b++]=C,w[b++]=C,w[b++]=D,w[b++]=D,w[b++]=P}}y.version=g;let S=s.get(m);S&&e.remove(S),s.set(m,y)}function d(m){let x=s.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return s.get(m)}function h(){for(let m in r){let x=r[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function QA(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,s,f*o,h),t.update(d,n,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,h);let x=0;for(let p=0;p<h;p++)x+=d[p];t.update(x,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function jA(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function eC(i,e,t){let n=new WeakMap,r=new qt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;h===!0&&(T=1),m===!0&&(T=2),x===!0&&(T=3);let y=a.attributes.position.count*T,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*f),_=new yc(S,y,w,f);_.type=ir,_.needsUpdate=!0;let b=T*4;for(let C=0;C<f;C++){let D=p[C],I=g[C],N=v[C],B=y*w*4*C;for(let U=0;U<D.count;U++){let W=U*b;h===!0&&(r.fromBufferAttribute(D,U),S[B+W+0]=r.x,S[B+W+1]=r.y,S[B+W+2]=r.z,S[B+W+3]=0),m===!0&&(r.fromBufferAttribute(I,U),S[B+W+4]=r.x,S[B+W+5]=r.y,S[B+W+6]=r.z,S[B+W+7]=0),x===!0&&(r.fromBufferAttribute(N,U),S[B+W+8]=r.x,S[B+W+9]=r.y,S[B+W+10]=r.z,S[B+W+11]=N.itemSize===4?r.w:1)}}d={count:f,texture:_,size:new Le(y,w)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let m=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function tC(i,e,t,n,r){let s=new WeakMap;function o(c){let u=r.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function iC(i,e,t,n,r,s){let o=new ki(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ln;u.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let f=new Af({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new gn(u,f),h=new Yc(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,v=null,T=[],y=!1,w=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<T.length;b++){let P=T[b];P.setSize&&P.setSize(S,_)}},this.setEffects=function(S){T=S,y=T.length>0&&T[0].isRenderPass===!0;let _=o.width,b=o.height;T.length>0&&a===null&&(a=new ki(_,b,{type:vr,depthBuffer:!1,stencilBuffer:!1}),l=new ki(_,b,{type:vr,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&T.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new ms(_,b),s===!0&&(c.format=Hr,c.type=Zo)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<T.length;C++){let D=T[C];D.setSize&&D.setSize(_,b),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,_){if(p||S.toneMapping===Gr&&T.length===0)return!1;if(v=_,_!==null){let b=_.width,P=_.height;(o.width!==b||o.height!==P)&&this.setSize(b,P)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Gr,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,p=!0;let _=performance.now(),b=(_-w)/1e3;w=_;let P=o,C=a;for(let D=0;D<T.length;D++){let I=T[D];I.enabled!==!1&&(I.render(S,C,P,b),I.needsSwap!==!1&&(P=C,C=C===a?l:a))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,f.defines={},wt.getTransfer(m)===Ut&&(f.defines.SRGB_TRANSFER="");let D=nC[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(v),S.render(d,h),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}function dl(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=sM[r];if(s===void 0&&(s=new Float32Array(r),sM[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function An(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ld(i,e){let t=oM[e];t===void 0&&(t=new Int32Array(e),oM[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rC(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sC(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2fv(this.addr,e),Cn(t,e)}}function oC(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;i.uniform3fv(this.addr,e),Cn(t,e)}}function aC(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4fv(this.addr,e),Cn(t,e)}}function lC(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,n))return;cM.set(n),i.uniformMatrix2fv(this.addr,!1,cM),Cn(t,n)}}function cC(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,n))return;lM.set(n),i.uniformMatrix3fv(this.addr,!1,lM),Cn(t,n)}}function uC(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(An(t,n))return;aM.set(n),i.uniformMatrix4fv(this.addr,!1,aM),Cn(t,n)}}function hC(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fC(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2iv(this.addr,e),Cn(t,e)}}function dC(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3iv(this.addr,e),Cn(t,e)}}function pC(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4iv(this.addr,e),Cn(t,e)}}function mC(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gC(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2uiv(this.addr,e),Cn(t,e)}}function _C(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3uiv(this.addr,e),Cn(t,e)}}function xC(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4uiv(this.addr,e),Cn(t,e)}}function Dd(i){return i.version===0&&(i.compareFunction=Gg,i.needsUpdate=!0),i}function vC(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Dd(AM):s=EM,t.setTexture2D(e||s,r)}function yC(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||PM,r)}function MC(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Dd(CM):s=IM,t.setTextureCube(e||s,r)}function SC(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||RM,r)}function bC(i){switch(i){case 5126:return rC;case 35664:return sC;case 35665:return oC;case 35666:return aC;case 35674:return lC;case 35675:return cC;case 35676:return uC;case 5124:case 35670:return hC;case 35667:case 35671:return fC;case 35668:case 35672:return dC;case 35669:case 35673:return pC;case 5125:return mC;case 36294:return gC;case 36295:return _C;case 36296:return xC;case 35678:case 36198:case 36298:case 36306:case 35682:return vC;case 35679:case 36299:case 36307:return yC;case 35680:case 36300:case 36308:case 36293:return MC;case 36289:case 36303:case 36311:case 36292:return SC}}function TC(i,e){i.uniform1fv(this.addr,e)}function wC(i,e){let t=dl(e,this.size,2);i.uniform2fv(this.addr,t)}function EC(i,e){let t=dl(e,this.size,3);i.uniform3fv(this.addr,t)}function AC(i,e){let t=dl(e,this.size,4);i.uniform4fv(this.addr,t)}function CC(i,e){let t=dl(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function RC(i,e){let t=dl(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function PC(i,e){let t=dl(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function IC(i,e){i.uniform1iv(this.addr,e)}function LC(i,e){i.uniform2iv(this.addr,e)}function DC(i,e){i.uniform3iv(this.addr,e)}function NC(i,e){i.uniform4iv(this.addr,e)}function OC(i,e){i.uniform1uiv(this.addr,e)}function UC(i,e){i.uniform2uiv(this.addr,e)}function FC(i,e){i.uniform3uiv(this.addr,e)}function BC(i,e){i.uniform4uiv(this.addr,e)}function kC(i,e,t){let n=this.cache,r=e.length,s=Ld(t,r);An(n,s)||(i.uniform1iv(this.addr,s),Cn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Dd(AM):o=EM;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function zC(i,e,t){let n=this.cache,r=e.length,s=Ld(t,r);An(n,s)||(i.uniform1iv(this.addr,s),Cn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||PM,s[o])}function VC(i,e,t){let n=this.cache,r=e.length,s=Ld(t,r);An(n,s)||(i.uniform1iv(this.addr,s),Cn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Dd(CM):o=IM;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function GC(i,e,t){let n=this.cache,r=e.length,s=Ld(t,r);An(n,s)||(i.uniform1iv(this.addr,s),Cn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||RM,s[o])}function HC(i){switch(i){case 5126:return TC;case 35664:return wC;case 35665:return EC;case 35666:return AC;case 35674:return CC;case 35675:return RC;case 35676:return PC;case 5124:case 35670:return IC;case 35667:case 35671:return LC;case 35668:case 35672:return DC;case 35669:case 35673:return NC;case 5125:return OC;case 36294:return UC;case 36295:return FC;case 36296:return BC;case 35678:case 36198:case 36298:case 36306:case 35682:return kC;case 35679:case 36299:case 36307:return zC;case 35680:case 36300:case 36308:case 36293:return VC;case 36289:case 36303:case 36311:case 36292:return GC}}function uM(i,e){i.seq.push(e),i.map[e.id]=e}function WC(i,e,t){let n=i.name,r=n.length;for(jg.lastIndex=0;;){let s=jg.exec(n),o=jg.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){uM(t,c===void 0?new n0(a,i,e):new i0(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new r0(a),uM(t,f)),t=f}}}function hM(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function YC(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function ZC(i){wt._getMatrix(fM,wt.workingColorSpace,i);let e=`mat3( ${fM.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case xc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dM(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+YC(i.getShaderSource(e),a)}else return s}function $C(i,e){let t=ZC(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function KC(i,e){let t=JC[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function QC(){wt.getLuminanceCoefficients(Ad);let i=Ad.x.toFixed(4),e=Ad.y.toFixed(4),t=Ad.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jC(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(au).join(`
`)}function e2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function au(i){return i!==""}function pM(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mM(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function s0(i){return i.replace(n2,i2)}function i2(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return s0(t)}function gM(i){return i.replace(r2,s2)}function s2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _M(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function a2(i){return o2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function c2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":l2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function h2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u2[i.combine]||"ENVMAP_BLENDING_NONE"}function f2(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=a2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=c2(t),f=h2(t),d=jC(t),h=e2(s),m=r.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(au).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(au).join(`
`),p.length>0&&(p+=`
`)):(x=[_M(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(au).join(`
`),p=[_M(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gr?"#define TONE_MAPPING":"",t.toneMapping!==Gr?ht.tonemapping_pars_fragment:"",t.toneMapping!==Gr?KC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,$C("linearToOutputTexel",t.outputColorSpace),QC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(au).join(`
`)),o=s0(o),o=pM(o,t),o=mM(o,t),a=s0(a),a=pM(a,t),a=mM(a,t),o=gM(o),a=gM(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Hg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+o,T=g+p+a,y=hM(r,r.VERTEX_SHADER,v),w=hM(r,r.FRAGMENT_SHADER,T);r.attachShader(m,y),r.attachShader(m,w),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function S(C){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(m)||"",I=r.getShaderInfoLog(y)||"",N=r.getShaderInfoLog(w)||"",B=D.trim(),U=I.trim(),W=N.trim(),z=!0,J=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,y,w);else{let X=dM(r,y,"vertex"),R=dM(r,w,"fragment");je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+X+`
`+R)}else B!==""?et("WebGLProgram: Program Info Log:",B):(U===""||W==="")&&(J=!1);J&&(C.diagnostics={runnable:z,programLog:B,vertexShader:{log:U,prefix:x},fragmentShader:{log:W,prefix:p}})}r.deleteShader(y),r.deleteShader(w),_=new hl(r,m),b=t2(r,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,XC)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qC++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}function p2(i){return i===to||i===iu||i===ru}function m2(i,e,t,n,r,s){let o=new Mc,a=new o0,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,P,C,D,I){let N=C.fog,B=D.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||U,W),J=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let R=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=R!==void 0?R.length:0,Te=0;B.morphAttributes.position!==void 0&&(Te=1),B.morphAttributes.normal!==void 0&&(Te=2),B.morphAttributes.color!==void 0&&(Te=3);let ee,Z,ge,we;if(J){let re=Xr[J];ee=re.vertexShader,Z=re.fragmentShader}else{ee=_.vertexShader,Z=_.fragmentShader;let re=a.getVertexShaderStage(_),Re=a.getFragmentShaderStage(_);a.update(_,re,Re),ge=re.id,we=Re.id}let Me=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,tt=D.isBatchedMesh===!0,Ue=!!_.map,Fe=!!_.matcap,_e=!!z,$=_e&&z.isPMREMTexture===!0,de=!!_.aoMap,ae=!!_.lightMap,F=!!_.bumpMap&&_.wireframe===!1,pe=!!_.normalMap,ze=!!_.displacementMap,Se=!!_.emissiveMap,De=!!_.metalnessMap,qe=!!_.roughnessMap,We=_.anisotropy>0,O=_.clearcoat>0,Pe=_.diffuseRoughness>0,Oe=_.dispersion>0,He=_.retroreflectivity>0,k=_.iridescence>0,te=_.sheen>0,Q=_.transmission>0,ce=We&&!!_.anisotropyMap,E=O&&!!_.clearcoatMap,M=O&&!!_.clearcoatNormalMap,V=O&&!!_.clearcoatRoughnessMap,ue=Pe&&!!_.diffuseRoughnessMap,se=k&&!!_.iridescenceMap,be=k&&!!_.iridescenceThicknessMap,Ce=te&&!!_.sheenColorMap,Y=te&&!!_.sheenRoughnessMap,oe=!!_.specularMap,Ae=!!_.specularColorMap,Ve=!!_.specularIntensityMap,L=Q&&!!_.transmissionMap,ie=Q&&!!_.thicknessMap,me=!!_.gradientMap,Ee=!!_.alphaMap,Ie=_.alphaTest>0,le=!!_.alphaHash,xe=!!_.extensions,ne=Gr;_.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ne=i.toneMapping);let fe=$?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ye={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:ee,fragmentShader:Z,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:tt,batchingColor:tt&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ue,matcap:Fe,envMap:_e,envMapMode:_e&&z.mapping,envMapPMREM:$,envMapMaxLod:$?fe.length-1:null,envMapSize:$?fe[0].width:null,aoMap:de,lightMap:ae,bumpMap:F,normalMap:pe,displacementMap:ze,emissiveMap:Se,normalMapObjectSpace:pe&&_.normalMapType===Dy,normalMapTangentSpace:pe&&_.normalMapType===Td,packedNormalMap:pe&&_.normalMapType===Td&&p2(_.normalMap.format),metalnessMap:De,roughnessMap:qe,anisotropy:We,anisotropyMap:ce,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:Pe,diffuseRoughnessMap:ue,dispersion:Oe,retroreflection:He,iridescence:k,iridescenceMap:se,iridescenceThicknessMap:be,sheen:te,sheenColorMap:Ce,sheenRoughnessMap:Y,specularMap:oe,specularColorMap:Ae,specularIntensityMap:Ve,transmission:Q,transmissionMap:L,thicknessMap:ie,gradientMap:me,opaque:_.transparent===!1&&_.blending===ll&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ie,alphaHash:le,combine:_.combine,mapUv:Ue&&h(_.map.channel),aoMapUv:de&&h(_.aoMap.channel),lightMapUv:ae&&h(_.lightMap.channel),bumpMapUv:F&&h(_.bumpMap.channel),normalMapUv:pe&&h(_.normalMap.channel),displacementMapUv:ze&&h(_.displacementMap.channel),emissiveMapUv:Se&&h(_.emissiveMap.channel),metalnessMapUv:De&&h(_.metalnessMap.channel),roughnessMapUv:qe&&h(_.roughnessMap.channel),anisotropyMapUv:ce&&h(_.anisotropyMap.channel),clearcoatMapUv:E&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:be&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&h(_.sheenRoughnessMap.channel),specularMapUv:oe&&h(_.specularMap.channel),specularColorMapUv:Ae&&h(_.specularColorMap.channel),specularIntensityMapUv:Ve&&h(_.specularIntensityMap.channel),transmissionMapUv:L&&h(_.transmissionMap.channel),thicknessMapUv:ie&&h(_.thicknessMap.channel),alphaMapUv:Ee&&h(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(pe||We),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Ue||Ee),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Te,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(re=>re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ue&&_.map.isVideoTexture===!0&&wt.getTransfer(_.map.colorSpace)===Ut,decodeVideoTextureEmissive:Se&&_.emissiveMap.isVideoTexture===!0&&wt.getTransfer(_.emissiveMap.colorSpace)===Ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Gi,flipSided:_.side===_i,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&_.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let b=d[_.type],P;if(b){let C=Xr[b];P=Qy.clone(C.uniforms)}else P=_.uniforms;return P}function T(_,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new f2(i,b,_,r),c.push(P),u.set(b,P)),P}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function g2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function _2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vM(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,m,x,p,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=m,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=g),e++,v}function l(d,h,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);let T=a(d,h,m,x,p,g);m.transmission>0?n.push(T):m.transparent===!0?r.push(T):t.push(T)}function c(d,h,m,x,p,g){let v=a(d,h,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||_2),n.length>1&&n.sort(h||xM),r.length>1&&r.sort(h||xM)}function f(){for(let d=e,h=i.length;d<h;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function x2(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new vM,i.set(n,[o])):r>=s.length?(o=new vM,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function v2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new lt};break;case"SpotLight":t={position:new H,direction:new H,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function y2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function S2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function b2(i){let e=new v2,t=y2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new H,s=new Xt,o=new Xt;function a(c){let u=0,f=0,d=0,h=0,m=0,x=0,p=0,g=0,v=0,T=0,y=0,w=0,S=0,_=0,b=0,P=0;c.sort(S2);for(let D=0,I=c.length;D<I;D++){let N=c[D],B=N.color,U=N.intensity,W=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===to?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=B.r*U,f+=B.g*U,d+=B.b*U;else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,R=t.get(N);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=R,n.sunShadowMap[m]=z;let he=X.getViewportCount();for(let Te=0;Te<he;Te++)n.sunShadowMatrix[x+Te]=X.getMatrix(Te),n.sunShadowCascade[x+Te]=X._cascadeData[Te];x+=he,m++}n.sun[h]=J,h++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,R=t.get(N);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,n.directionalShadow[p]=R,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=N.shadow.matrix,w++}n.directional[p]=J,p++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(B).multiplyScalar(U),J.distance=W,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[v]=J;let X=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,X.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[v]=X.matrix,N.castShadow){let R=t.get(N);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,n.spotShadow[v]=R,n.spotShadowMap[v]=z,_++}v++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(B).multiplyScalar(U),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=J,T++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let X=N.shadow,R=t.get(N);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,R.shadowCameraNear=X.camera.near,R.shadowCameraFar=X.camera.far,n.pointShadow[g]=R,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=N.shadow.matrix,S++}n.point[g]=J,g++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(U),J.groundColor.copy(N.groundColor).multiplyScalar(U),n.hemi[y]=J,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.sunLength!==h||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==T||C.hemiLength!==y||C.numSunShadows!==m||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==_||C.numSpotMaps!==b)&&(n.sun.length=h,n.directional.length=p,n.spot.length=v,n.rectArea.length=T,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,C.sunLength=h,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=T,C.hemiLength=y,C.numSunShadows=m,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=_,C.numSpotMaps=b,n.version=M2++)}function l(c,u){let f=0,d=0,h=0,m=0,x=0,p=0,g=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[h];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function yM(i){let e=new b2(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function T2(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new yM(i),e.set(r,[a])):s>=o.length?(a=new yM(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function R2(i,e,t){let n=new Zs,r=new Le,s=new Le,o=new qt,a=new Cf,l=new Rf,c={},u=t.maxTextureSize,f={[js]:_i,[_i]:js,[Gi]:Gi},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:w2,fragmentShader:E2}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new Ln;m.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gn(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$c;let g=this.type;this.render=function(S,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===uy&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$c);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Xo),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=g!==this.type;N&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(U=>U.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,U=S.length;B<U;B++){let W=S[B],z=W.shadow;if(z===void 0){et("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let J=z.getFrameExtents();r.multiply(J),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/J.x),r.x=s.x*J.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/J.y),r.y=s.y*J.y,z.mapSize.y=s.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===al){if(W.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ki(r.x,r.y,{format:to,type:vr,minFilter:pi,magFilter:pi,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new ms(r.x,r.y,ir),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Fr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn}else W.isPointLight?(z.map=new lu(r.x),z.map.depthTexture=new Pc(r.x,xr)):(z.map=new ki(r.x,r.y),z.map.depthTexture=new ms(r.x,r.y,xr)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Fr,this.type===$c?(z.map.depthTexture.compareFunction=X?Vg:zg,z.map.depthTexture.minFilter=pi,z.map.depthTexture.magFilter=pi):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let R=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,b);let he=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let Te=0;Te<R;Te++){let ee=z.getCamera(Te);if(W.isPointLight){let Z=z.camera,ge=z.matrix,we=W.distance||Z.far;we!==Z.far&&(Z.far=we,Z.updateProjectionMatrix()),ou.setFromMatrixPosition(W.matrixWorld),Z.position.copy(ou),e0.copy(Z.position),e0.add(A2[Te]),Z.up.copy(C2[Te]),Z.lookAt(e0),Z.updateMatrixWorld(),ge.makeTranslation(-ou.x,-ou.y,-ou.z),MM.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(MM,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(Te);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),I.viewport(o)}n=z.getFrustum(Te),y(_,b,ee,W,he,this.type)}z.isPointLightShadow!==!0&&this.type===al&&v(z,b),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,C,D)};function v(S,_){let b=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new ki(r.x,r.y,{format:to,type:vr}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,x,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,b,h,x,null)}function T(S,_,b,P){let C=null,D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=C.uuid,N=_.uuid,B=c[I];B===void 0&&(B={},c[I]=B);let U=B[N];U===void 0&&(U=C.clone(),B[N]=U,_.addEventListener("dispose",w)),C=U}if(C.visible=_.visible,C.wireframe=_.wireframe,P===al?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:f[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=i.properties.get(C);I.light=b}return C}function y(S,_,b,P,C,D){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===al)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let B=e.update(S),U=S.material;if(Array.isArray(U)){let W=B.groups;for(let z=0,J=W.length;z<J;z++){let X=W[z],R=U[X.materialIndex];if(R&&R.visible){let he=T(S,R,P,D);S.onBeforeShadow(i,S,_,b,B,he,X),i.renderBufferDirect(b,null,B,he,S,X),S.onAfterShadow(i,S,_,b,B,he,X)}}}else if(U.visible){let W=T(S,U,P,D);S.onBeforeShadow(i,S,_,b,B,W,null),i.renderBufferDirect(b,null,B,W,S,null),S.onAfterShadow(i,S,_,b,B,W,null)}}let N=S.children;for(let B=0,U=N.length;B<U;B++)y(N[B],_,b,P,C,D)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let P=c[b],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function P2(i,e){function t(){let L=!1,ie=new qt,me=null,Ee=new qt(0,0,0,0);return{setMask:function(Ie){me!==Ie&&!L&&(i.colorMask(Ie,Ie,Ie,Ie),me=Ie)},setLocked:function(Ie){L=Ie},setClear:function(Ie,le,xe,ne,fe){fe===!0&&(Ie*=ne,le*=ne,xe*=ne),ie.set(Ie,le,xe,ne),Ee.equals(ie)===!1&&(i.clearColor(Ie,le,xe,ne),Ee.copy(ie))},reset:function(){L=!1,me=null,Ee.set(-1,0,0,0)}}}function n(){let L=!1,ie=!1,me=null,Ee=null,Ie=null;return{setReversed:function(le){if(ie!==le){let xe=e.get("EXT_clip_control");le?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),ie=le;let ne=Ie;Ie=null,this.setClear(ne)}},getReversed:function(){return ie},setTest:function(le){le?ve(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(le){me!==le&&!L&&(i.depthMask(le),me=le)},setFunc:function(le){if(ie&&(le=Wy[le]),Ee!==le){switch(le){case sf:i.depthFunc(i.NEVER);break;case of:i.depthFunc(i.ALWAYS);break;case af:i.depthFunc(i.LESS);break;case Za:i.depthFunc(i.LEQUAL);break;case lf:i.depthFunc(i.EQUAL);break;case cf:i.depthFunc(i.GEQUAL);break;case uf:i.depthFunc(i.GREATER);break;case hf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=le}},setLocked:function(le){L=le},setClear:function(le){Ie!==le&&(Ie=le,ie&&(le=1-le),i.clearDepth(le))},reset:function(){L=!1,me=null,Ee=null,Ie=null,ie=!1}}}function r(){let L=!1,ie=null,me=null,Ee=null,Ie=null,le=null,xe=null,ne=null,fe=null;return{setTest:function(ye){L||(ye?ve(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(ye){ie!==ye&&!L&&(i.stencilMask(ye),ie=ye)},setFunc:function(ye,re,Re){(me!==ye||Ee!==re||Ie!==Re)&&(i.stencilFunc(ye,re,Re),me=ye,Ee=re,Ie=Re)},setOp:function(ye,re,Re){(le!==ye||xe!==re||ne!==Re)&&(i.stencilOp(ye,re,Re),le=ye,xe=re,ne=Re)},setLocked:function(ye){L=ye},setClear:function(ye){fe!==ye&&(i.clearStencil(ye),fe=ye)},reset:function(){L=!1,ie=null,me=null,Ee=null,Ie=null,le=null,xe=null,ne=null,fe=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,m=[],x=null,p=!1,g=null,v=null,T=null,y=null,w=null,S=null,_=null,b=new lt(0,0,0),P=0,C=!1,D=null,I=null,N=null,B=null,U=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=J>=2);let R=null,he={},Te=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),Z=new qt().fromArray(Te),ge=new qt().fromArray(ee);function we(L,ie,me,Ee){let Ie=new Uint8Array(4),le=i.createTexture();i.bindTexture(L,le),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<me;xe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(ie+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return le}let Me={};Me[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Za),pe(!1),ze(vg),ve(i.CULL_FACE),ae(Xo);function ve(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Ne(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function tt(L,ie){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ie&&d[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),d[i.DRAW_FRAMEBUFFER]=ie,d[i.READ_FRAMEBUFFER]=ie,!0):d[L]===ie?!1:(i.bindFramebuffer(L,ie),d[L]=ie,!0)}function Ue(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function Fe(L,ie){let me=m,Ee=!1;if(L){me=h.get(ie),me===void 0&&(me=[],h.set(ie,me));let Ie=L.textures;if(me.length!==Ie.length||me[0]!==i.COLOR_ATTACHMENT0){for(let le=0,xe=Ie.length;le<xe;le++)me[le]=i.COLOR_ATTACHMENT0+le;me.length=Ie.length,Ee=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(me)}function _e(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let $={[qo]:i.FUNC_ADD,[fy]:i.FUNC_SUBTRACT,[dy]:i.FUNC_REVERSE_SUBTRACT};$[py]=i.MIN,$[my]=i.MAX;let de={[gy]:i.ZERO,[_y]:i.ONE,[xy]:i.SRC_COLOR,[Sg]:i.SRC_ALPHA,[Ty]:i.SRC_ALPHA_SATURATE,[Sy]:i.DST_COLOR,[yy]:i.DST_ALPHA,[vy]:i.ONE_MINUS_SRC_COLOR,[bg]:i.ONE_MINUS_SRC_ALPHA,[by]:i.ONE_MINUS_DST_COLOR,[My]:i.ONE_MINUS_DST_ALPHA,[wy]:i.CONSTANT_COLOR,[Ey]:i.ONE_MINUS_CONSTANT_COLOR,[Ay]:i.CONSTANT_ALPHA,[Cy]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(L,ie,me,Ee,Ie,le,xe,ne,fe,ye){if(L===Xo){p===!0&&(Ne(i.BLEND),p=!1);return}if(p===!1&&(ve(i.BLEND),p=!0),L!==hy){if(L!==g||ye!==C){if((v!==qo||w!==qo)&&(i.blendEquation(i.FUNC_ADD),v=qo,w=qo),ye)switch(L){case ll:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.ONE,i.ONE);break;case yg:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mg:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",L);break}else switch(L){case ll:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yg:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mg:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",L);break}T=null,y=null,S=null,_=null,b.set(0,0,0),P=0,g=L,C=ye}return}Ie=Ie||ie,le=le||me,xe=xe||Ee,(ie!==v||Ie!==w)&&(i.blendEquationSeparate($[ie],$[Ie]),v=ie,w=Ie),(me!==T||Ee!==y||le!==S||xe!==_)&&(i.blendFuncSeparate(de[me],de[Ee],de[le],de[xe]),T=me,y=Ee,S=le,_=xe),(ne.equals(b)===!1||fe!==P)&&(i.blendColor(ne.r,ne.g,ne.b,fe),b.copy(ne),P=fe),g=L,C=!1}function F(L,ie){L.side===Gi?Ne(i.CULL_FACE):ve(i.CULL_FACE);let me=L.side===_i;ie&&(me=!me),pe(me),L.blending===ll&&L.transparent===!1?ae(Xo):ae(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let Ee=L.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),De(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function ze(L){L!==ly?(ve(i.CULL_FACE),L!==I&&(L===vg?i.cullFace(i.BACK):L===cy?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),I=L}function Se(L){L!==N&&(z&&i.lineWidth(L),N=L)}function De(L,ie,me){L?(ve(i.POLYGON_OFFSET_FILL),(B!==ie||U!==me)&&(B=ie,U=me,o.getReversed()&&(ie=-ie,me=-me),i.polygonOffset(ie,me))):Ne(i.POLYGON_OFFSET_FILL)}function qe(L){L?ve(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function We(L){L===void 0&&(L=i.TEXTURE0+W-1),R!==L&&(i.activeTexture(L),R=L)}function O(L,ie,me){me===void 0&&(R===null?me=i.TEXTURE0+W-1:me=R);let Ee=he[me];Ee===void 0&&(Ee={type:void 0,texture:void 0},he[me]=Ee),(Ee.type!==L||Ee.texture!==ie)&&(R!==me&&(i.activeTexture(me),R=me),i.bindTexture(L,ie||Me[L]),Ee.type=L,Ee.texture=ie)}function Pe(){let L=he[R];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Oe(){try{i.compressedTexImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function He(){try{i.compressedTexImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function k(){try{i.texSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function te(){try{i.texSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function E(){try{i.texStorage2D(...arguments)}catch(L){je("WebGLState:",L)}}function M(){try{i.texStorage3D(...arguments)}catch(L){je("WebGLState:",L)}}function V(){try{i.texImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function ue(){try{i.texImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function se(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function be(L,ie){f[L]!==ie&&(i.pixelStorei(L,ie),f[L]=ie)}function Ce(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function Y(L){ge.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ge.copy(L))}function oe(L,ie){let me=c.get(ie);me===void 0&&(me=new WeakMap,c.set(ie,me));let Ee=me.get(L);Ee===void 0&&(Ee=i.getUniformBlockIndex(ie,L.name),i.uniformBlockBinding(ie,Ee,Ee),me.set(L,Ee))}function Ae(L,ie,me){let Ie=c.get(ie).get(L);l[Ie]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,me),l[Ie]=me)}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},R=null,he={},d={},l={},h=new WeakMap,m=[],x=null,p=!1,g=null,v=null,T=null,y=null,w=null,S=null,_=null,b=new lt(0,0,0),P=0,C=!1,D=null,I=null,N=null,B=null,U=null,Z.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:Ne,bindFramebuffer:tt,getBoundFramebuffer:Ue,drawBuffers:Fe,useProgram:_e,setBlending:ae,setMaterial:F,setFlipSided:pe,setCullFace:ze,setLineWidth:Se,setPolygonOffset:De,setScissorTest:qe,activeTexture:We,bindTexture:O,unbindTexture:Pe,compressedTexImage2D:Oe,compressedTexImage3D:He,texImage2D:V,texImage3D:ue,pixelStorei:be,getParameter:se,updateUBOMapping:oe,uniformBlockBinding:Ae,texStorage2D:E,texStorage3D:M,texSubImage2D:k,texSubImage3D:te,compressedTexSubImage2D:Q,compressedTexSubImage3D:ce,scissor:Ce,viewport:Y,reset:Ve}}function I2(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap,f=new Set,d,h=new WeakMap,m=new Set,x=new FinalizationRegistry(E=>m.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return p?new OffscreenCanvas(E,M):vc("canvas")}function v(E,M,V){let ue=1,se=ce(E);if((se.width>V||se.height>V)&&(ue=V/Math.max(se.width,se.height)),ue<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let be=Math.floor(ue*se.width),Ce=Math.floor(ue*se.height);d===void 0&&(d=g(be,Ce));let Y=M?g(be,Ce):d;return Y.width=be,Y.height=Ce,Y.getContext("2d").drawImage(E,0,0,be,Ce),et("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+be+"x"+Ce+")."),Y}else return"data"in E&&et("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),E;return E}function T(E){return E.type===ir&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function y(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,M,V,ue,se,be=!1){if(E!==null){if(i[E]!==void 0)return i[E];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Ce;ue&&(Ce=e.get("EXT_texture_norm16"),Ce||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===i.RED&&(V===i.FLOAT&&(Y=i.R32F),V===i.HALF_FLOAT&&(Y=i.R16F),V===i.UNSIGNED_BYTE&&(Y=i.R8),V===i.UNSIGNED_SHORT&&Ce&&(Y=Ce.R16_EXT),V===i.SHORT&&Ce&&(Y=Ce.R16_SNORM_EXT)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.R8UI),V===i.UNSIGNED_SHORT&&(Y=i.R16UI),V===i.UNSIGNED_INT&&(Y=i.R32UI),V===i.BYTE&&(Y=i.R8I),V===i.SHORT&&(Y=i.R16I),V===i.INT&&(Y=i.R32I)),M===i.RG&&(V===i.FLOAT&&(Y=i.RG32F),V===i.HALF_FLOAT&&(Y=i.RG16F),V===i.UNSIGNED_BYTE&&(Y=i.RG8),V===i.UNSIGNED_SHORT&&Ce&&(Y=Ce.RG16_EXT),V===i.SHORT&&Ce&&(Y=Ce.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RG8UI),V===i.UNSIGNED_SHORT&&(Y=i.RG16UI),V===i.UNSIGNED_INT&&(Y=i.RG32UI),V===i.BYTE&&(Y=i.RG8I),V===i.SHORT&&(Y=i.RG16I),V===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),V===i.UNSIGNED_INT&&(Y=i.RGB32UI),V===i.BYTE&&(Y=i.RGB8I),V===i.SHORT&&(Y=i.RGB16I),V===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),V===i.UNSIGNED_INT&&(Y=i.RGBA32UI),V===i.BYTE&&(Y=i.RGBA8I),V===i.SHORT&&(Y=i.RGBA16I),V===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_SHORT&&Ce&&(Y=Ce.RGB16_EXT),V===i.SHORT&&Ce&&(Y=Ce.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){let oe=be?xc:wt.getTransfer(se);V===i.FLOAT&&(Y=i.RGBA32F),V===i.HALF_FLOAT&&(Y=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Y=oe===Ut?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Ce&&(Y=Ce.RGBA16_EXT),V===i.SHORT&&Ce&&(Y=Ce.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(E,M){let V;return E?M===null||M===xr||M===Zo?V=i.DEPTH24_STENCIL8:M===ir?V=i.DEPTH32F_STENCIL8:M===ul&&(V=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xr||M===Zo?V=i.DEPTH_COMPONENT24:M===ir?V=i.DEPTH_COMPONENT32F:M===ul&&(V=i.DEPTH_COMPONENT16),V}function b(E,M){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==nn&&E.minFilter!==pi?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function P(E){let M=new WeakRef(E);n.get(E).__ref=M,m.add(M),x.register(E,M,M)}function C(E){let M=n.get(E).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function D(E){N(E.target)}function I(E){B(E.target)}function N(E){E.removeEventListener("dispose",D),C(E),W(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&f.delete(E)}function B(E){E.removeEventListener("dispose",I),C(E),J(E)}function U(){for(let E of m){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):N(M))}m.clear(),f.clear()}function W(E){let M=n.get(E);if(M.__webglInit===void 0)return;let V=E.source,ue=h.get(V);if(ue){let se=ue[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&z(E),Object.keys(ue).length===0&&h.delete(V)}n.remove(E)}function z(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let V=E.source,ue=h.get(V);delete ue[M.__cacheKey],o.memory.textures--}function J(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&N(V),E.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(M.__webglFramebuffer[se]))for(let be=0;be<M.__webglFramebuffer[se].length;be++)i.deleteFramebuffer(M.__webglFramebuffer[se][be]);else i.deleteFramebuffer(M.__webglFramebuffer[se]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[se])}else{if(Array.isArray(M.__webglFramebuffer))for(let se=0;se<M.__webglFramebuffer.length;se++)i.deleteFramebuffer(M.__webglFramebuffer[se]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let se=0;se<M.__webglColorRenderbuffer.length;se++)M.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[se]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ue=E.textures;for(let se=0,be=ue.length;se<be;se++){let Ce=n.get(ue[se]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),o.memory.textures--),n.remove(ue[se])}n.remove(E)}let X=0;function R(){X=0}function he(){return X}function Te(E){X=E}function ee(){let E=X;return E>=r.maxTextures&&et("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,E}function Z(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function ge(E,M){let V=n.get(E);if(E.isVideoTexture&&te(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let ue=E.image;if(ue===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(V,E,M);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function we(E,M){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ae(V,E,M);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function Me(E,M){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ae(V,E,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function ve(E,M){let V=n.get(E);if(E.version>0&&V.__version!==E.version){F(V,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let Ne={[ff]:i.REPEAT,[Or]:i.CLAMP_TO_EDGE,[df]:i.MIRRORED_REPEAT},tt={[nn]:i.NEAREST,[Vf]:i.NEAREST_MIPMAP_NEAREST,[Lg]:i.NEAREST_MIPMAP_LINEAR,[pi]:i.LINEAR,[Iy]:i.LINEAR_MIPMAP_NEAREST,[Yo]:i.LINEAR_MIPMAP_LINEAR},Ue={[Oy]:i.NEVER,[Gg]:i.ALWAYS,[Uy]:i.LESS,[zg]:i.LEQUAL,[Fy]:i.EQUAL,[Vg]:i.GEQUAL,[By]:i.GREATER,[ky]:i.NOTEQUAL};function Fe(E,M){let V=M.magFilter,ue=M.minFilter;if(M.type===ir&&M.format!==Fr&&M.format!==Hr&&e.has("OES_texture_float_linear")===!1&&((V!==nn||ue!==nn&&ue!==Vf)&&Ur("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=nn,ue=ue!==nn&&ue!==pi&&M.mipmaps.length>0?Vf:nn),i.texParameteri(E,i.TEXTURE_WRAP_S,Ne[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ne[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ne[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,tt[V]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,tt[ue]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===nn||M.minFilter!==Lg&&M.minFilter!==Yo||M.type===ir&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _e(E,M){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",D),P(M));let ue=M.source,se=h.get(ue);se===void 0&&(se={},h.set(ue,se));let be=Z(M);if(be!==E.__cacheKey){se[be]===void 0&&(se[be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),se[be].usedTimes++;let Ce=se[E.__cacheKey];Ce!==void 0&&(se[E.__cacheKey].usedTimes--,Ce.usedTimes===0&&z(M)),E.__cacheKey=be,E.__webglTexture=se[be].texture}return V}function $(E,M,V){return Math.floor(Math.floor(E/V)/M)}function de(E,M,V,ue){let be=E.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,ue,M.data);else{be.sort((Ve,L)=>Ve.start-L.start);let Ce=0;for(let Ve=1;Ve<be.length;Ve++){let L=be[Ce],ie=be[Ve],me=L.start+L.count,Ee=$(ie.start,M.width,4),Ie=$(L.start,M.width,4);ie.start<=me+1&&Ee===Ie&&$(ie.start+ie.count-1,M.width,4)===Ee?L.count=Math.max(L.count,ie.start+ie.count-L.start):(++Ce,be[Ce]=ie)}be.length=Ce+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ve=0,L=be.length;Ve<L;Ve++){let ie=be[Ve],me=Math.floor(ie.start/4),Ee=Math.ceil(ie.count/4),Ie=me%M.width,le=Math.floor(me/M.width),xe=Ee,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,le),t.texSubImage2D(i.TEXTURE_2D,0,Ie,le,xe,ne,V,ue,M.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function ae(E,M,V){let ue=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ue=i.TEXTURE_3D);let se=_e(E,M),be=M.source;t.bindTexture(ue,E.__webglTexture,i.TEXTURE0+V);let Ce=n.get(be);if(be.version!==Ce.__version||se===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ne=wt.getPrimaries(wt.workingColorSpace),fe=M.colorSpace===_s?null:wt.getPrimaries(M.colorSpace),ye=M.colorSpace===_s||ne===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let oe=v(M.image,!1,r.maxTextureSize);oe=Q(M,oe);let Ae=s.convert(M.format,M.colorSpace),Ve=s.convert(M.type),L=S(M.internalFormat,Ae,Ve,M.normalized,M.colorSpace,M.isVideoTexture);Fe(ue,M);let ie,me=M.mipmaps,Ee=M.isVideoTexture!==!0,Ie=Ce.__version===void 0||se===!0,le=be.dataReady,xe=b(M,oe);if(M.isDepthTexture)L=_(M.format===Hr,M.type),Ie&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,L,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,L,oe.width,oe.height,0,Ae,Ve,null));else if(M.isDataTexture)if(me.length>0){Ee&&Ie&&t.texStorage2D(i.TEXTURE_2D,xe,L,me[0].width,me[0].height);for(let ne=0,fe=me.length;ne<fe;ne++)ie=me[ne],Ee?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ie.width,ie.height,Ae,Ve,ie.data):t.texImage2D(i.TEXTURE_2D,ne,L,ie.width,ie.height,0,Ae,Ve,ie.data);M.generateMipmaps=!1}else Ee?(Ie&&t.texStorage2D(i.TEXTURE_2D,xe,L,oe.width,oe.height),le&&de(M,oe,Ae,Ve)):t.texImage2D(i.TEXTURE_2D,0,L,oe.width,oe.height,0,Ae,Ve,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ee&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,L,me[0].width,me[0].height,oe.depth);for(let ne=0,fe=me.length;ne<fe;ne++)if(ie=me[ne],M.format!==yr)if(Ae!==null)if(Ee){if(le)if(M.layerUpdates.size>0){let ye=Kg(ie.width,ie.height,M.format,M.type);for(let re of M.layerUpdates){let Re=ie.data.subarray(re*ye/ie.data.BYTES_PER_ELEMENT,(re+1)*ye/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,re,ie.width,ie.height,1,Ae,Re)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ie.width,ie.height,oe.depth,Ae,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,L,ie.width,ie.height,oe.depth,0,ie.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ie.width,ie.height,oe.depth,Ae,Ve,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,L,ie.width,ie.height,oe.depth,0,Ae,Ve,ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ee&&Ie&&t.texStorage2D(i.TEXTURE_2D,xe,L,me[0].width,me[0].height);for(let ne=0,fe=me.length;ne<fe;ne++)ie=me[ne],M.format!==yr?Ae!==null?Ee?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,ie.width,ie.height,Ae,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,L,ie.width,ie.height,0,ie.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ie.width,ie.height,Ae,Ve,ie.data):t.texImage2D(i.TEXTURE_2D,ne,L,ie.width,ie.height,0,Ae,Ve,ie.data)}else if(M.isDataArrayTexture)if(Ee){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,L,oe.width,oe.height,oe.depth),le)if(M.layerUpdates.size>0){let ne=Kg(oe.width,oe.height,M.format,M.type);for(let fe of M.layerUpdates){let ye=oe.data.subarray(fe*ne/oe.data.BYTES_PER_ELEMENT,(fe+1)*ne/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,oe.width,oe.height,1,Ae,Ve,ye)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ae,Ve,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,oe.width,oe.height,oe.depth,0,Ae,Ve,oe.data);else if(M.isData3DTexture)Ee?(Ie&&t.texStorage3D(i.TEXTURE_3D,xe,L,oe.width,oe.height,oe.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ae,Ve,oe.data)):t.texImage3D(i.TEXTURE_3D,0,L,oe.width,oe.height,oe.depth,0,Ae,Ve,oe.data);else if(M.isFramebufferTexture){if(Ie)if(Ee)t.texStorage2D(i.TEXTURE_2D,xe,L,oe.width,oe.height);else{let ne=oe.width,fe=oe.height;for(let ye=0;ye<xe;ye++)t.texImage2D(i.TEXTURE_2D,ye,L,ne,fe,0,Ae,Ve,null),ne>>=1,fe>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==ne){ne.appendChild(oe),f.add(M),ne.onpaint=Re=>{let st=Re.changedElements;for(let Qe of f)st.includes(Qe.image)&&(Qe.needsUpdate=!0)},ne.requestPaint();return}let fe;try{fe=ne.getElementImageDefaultSize(oe)}catch(Re){if(Re.name!=="InvalidStateError")throw Re;ne.requestPaint();return}let ye=Math.ceil(fe.width),re=Math.ceil(fe.height);if(ye===0||re===0)return;(Ie||E.__width!==ye||E.__height!==re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ye,re,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=ye,E.__height=re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:ye,height:re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(Ee&&Ie){let ne=ce(me[0]);t.texStorage2D(i.TEXTURE_2D,xe,L,ne.width,ne.height)}for(let ne=0,fe=me.length;ne<fe;ne++)ie=me[ne],Ee?le&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ae,Ve,ie):t.texImage2D(i.TEXTURE_2D,ne,L,Ae,Ve,ie);M.generateMipmaps=!1}else if(Ee){if(Ie){let ne=ce(oe);t.texStorage2D(i.TEXTURE_2D,xe,L,ne.width,ne.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ve,oe)}else t.texImage2D(i.TEXTURE_2D,0,L,Ae,Ve,oe);T(M)&&M.mipmapsAutoUpdate===!0&&y(ue),Ce.__version=be.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function F(E,M,V){if(M.image.length!==6)return;let ue=_e(E,M),se=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let be=n.get(se);if(se.version!==be.__version||ue===!0){t.activeTexture(i.TEXTURE0+V);let Ce=wt.getPrimaries(wt.workingColorSpace),Y=M.colorSpace===_s?null:wt.getPrimaries(M.colorSpace),oe=M.colorSpace===_s||Ce===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Ae=M.isCompressedTexture||M.image[0].isCompressedTexture,Ve=M.image[0]&&M.image[0].isDataTexture,L=[];for(let re=0;re<6;re++)!Ae&&!Ve?L[re]=v(M.image[re],!0,r.maxCubemapSize):L[re]=Ve?M.image[re].image:M.image[re],L[re]=Q(M,L[re]);let ie=L[0],me=s.convert(M.format,M.colorSpace),Ee=s.convert(M.type),Ie=S(M.internalFormat,me,Ee,M.normalized,M.colorSpace),le=M.isVideoTexture!==!0,xe=be.__version===void 0||ue===!0,ne=se.dataReady,fe=b(M,ie);Fe(i.TEXTURE_CUBE_MAP,M);let ye;if(M.isDepthTexture){if(Ie=_(M.format===Hr,M.type),xe)if(le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ie,ie.width,ie.height);else for(let re=0;re<6;re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ie,ie.width,ie.height,0,me,Ee,null)}else if(Ae){le&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ie,ie.width,ie.height);for(let re=0;re<6;re++){ye=L[re].mipmaps;for(let Re=0;Re<ye.length;Re++){let st=ye[Re];M.format!==yr?me!==null?le?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,0,0,st.width,st.height,me,st.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,Ie,st.width,st.height,0,st.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,0,0,st.width,st.height,me,Ee,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re,Ie,st.width,st.height,0,me,Ee,st.data)}}}else{if(ye=M.mipmaps,le&&xe){ye.length>0&&fe++;let re=ce(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ie,re.width,re.height)}for(let re=0;re<6;re++)if(Ve){le?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,L[re].width,L[re].height,me,Ee,L[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ie,L[re].width,L[re].height,0,me,Ee,L[re].data);for(let Re=0;Re<ye.length;Re++){let Qe=ye[Re].image[re].image;le?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,0,0,Qe.width,Qe.height,me,Ee,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,Ie,Qe.width,Qe.height,0,me,Ee,Qe.data)}}else{le?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,me,Ee,L[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ie,me,Ee,L[re]);for(let Re=0;Re<ye.length;Re++){let st=ye[Re];le?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,0,0,me,Ee,st.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Re+1,Ie,me,Ee,st.image[re])}}}T(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),be.__version=se.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function pe(E,M,V,ue,se,be){let Ce=s.convert(V.format,V.colorSpace),Y=s.convert(V.type),oe=S(V.internalFormat,Ce,Y,V.normalized,V.colorSpace),Ae=n.get(M),Ve=n.get(V);if(Ve.__renderTarget=M,!Ae.__hasExternalTextures){let L=Math.max(1,M.width>>be),ie=Math.max(1,M.height>>be);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,be,oe,L,ie,M.depth,0,Ce,Y,null):t.texImage2D(se,be,oe,L,ie,0,Ce,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),k(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,se,Ve.__webglTexture,0,He(M)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,se,Ve.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(E,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let ue=M.depthTexture,se=ue&&ue.isDepthTexture?ue.type:null,be=_(M.stencilBuffer,se),Ce=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;k(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(M),be,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(M),be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,E)}else{let ue=M.textures;for(let se=0;se<ue.length;se++){let be=ue[se],Ce=s.convert(be.format,be.colorSpace),Y=s.convert(be.type),oe=S(be.internalFormat,Ce,Y,be.normalized,be.colorSpace);k(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(M),oe,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(M),oe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,oe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(E,M,V){let ue=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(M.depthTexture);se.__renderTarget=M;let be=ue?M.depthTexture.image[0]:M.depthTexture.image;(!se.__webglTexture||be.width!==M.width||be.height!==M.height)&&(be.width=M.width,be.height=M.height,M.depthTexture.needsUpdate=!0),ue?ve(M.depthTexture,0):ge(M.depthTexture,0);let Ce=se.__webglTexture,Y=He(M),oe=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Ae=M.depthTexture.format===Hr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Fr)k(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,oe,Ce,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,oe,Ce,0);else if(M.depthTexture.format===Hr)k(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,oe,Ce,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,oe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(E){let M=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let ue=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ue){let se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ue.removeEventListener("dispose",se)};ue.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=ue}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let ue=0;ue<6;ue++)Se(M.__webglFramebuffer[ue],E,ue);else E.texture.mipmaps.length>0?Se(M.__webglFramebuffer[0],E,0):Se(M.__webglFramebuffer,E,0);else if(V){M.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ue]),M.__webglDepthbuffer[ue]===void 0)M.__webglDepthbuffer[ue]=i.createRenderbuffer(),ze(M.__webglDepthbuffer[ue],E,!1);else{let se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=M.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,be)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ze(M.__webglDepthbuffer,E,!1);else{let se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(E,M,V){let ue=n.get(E);M!==void 0&&pe(ue.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&De(E)}function We(E){let M=E.texture,V=n.get(E),ue=n.get(M);E.addEventListener("dispose",I),P(E);let se=E.textures,be=E.isWebGLCubeRenderTarget===!0,Ce=se.length>1;if(Ce||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=M.version,o.memory.textures++),be){V.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){V.__webglFramebuffer[Y]=[];for(let oe=0;oe<M.mipmaps.length;oe++)V.__webglFramebuffer[Y][oe]=i.createFramebuffer()}else V.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)V.__webglFramebuffer[Y]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let Y=0,oe=se.length;Y<oe;Y++){let Ae=n.get(se[Y]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&k(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Y=0;Y<se.length;Y++){let oe=se[Y];V.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Y]);let Ae=s.convert(oe.format,oe.colorSpace),Ve=s.convert(oe.type),L=S(oe.internalFormat,Ae,Ve,oe.normalized,oe.colorSpace,E.isXRRenderTarget===!0),ie=He(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,L,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,V.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let oe=0;oe<M.mipmaps.length;oe++)pe(V.__webglFramebuffer[Y][oe],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,oe);else pe(V.__webglFramebuffer[Y],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);T(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let Y=0,oe=se.length;Y<oe;Y++){let Ae=se[Y],Ve=n.get(Ae),L=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Ve.__webglTexture),Fe(L,Ae),pe(V.__webglFramebuffer,E,Ae,i.COLOR_ATTACHMENT0+Y,L,0),T(Ae)&&y(L)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ue.__webglTexture),Fe(Y,M),M.mipmaps.length>0)for(let oe=0;oe<M.mipmaps.length;oe++)pe(V.__webglFramebuffer[oe],E,M,i.COLOR_ATTACHMENT0,Y,oe);else pe(V.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,Y,0);T(M)?y(Y):M.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&De(E)}function O(E){let M=E.textures;for(let V=0,ue=M.length;V<ue;V++){let se=M[V];if(T(se)&&se.mipmapsAutoUpdate===!0){let be=w(E),Ce=n.get(se).__webglTexture;t.bindTexture(be,Ce),y(be),t.unbindTexture()}}}let Pe=[];function Oe(E){if(E.samples>0){if(k(E)===!1){let M=E.textures,V=E.width,ue=E.height,se=i.COLOR_BUFFER_BIT,be=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(E),Y=M.length>1;if(Y)for(let Ae=0;Ae<M.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<M.length;Ae++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let Ve=n.get(M[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,V,ue,0,0,V,ue,se,i.NEAREST),l===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+Ae),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Pe.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let Ae=0;Ae<M.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let Ve=n.get(M[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function He(E){return Math.min(r.maxSamples,E.samples)}function k(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function te(E){let M=o.render.frame;u.get(E)!==M&&(u.set(E,M),E.update())}function Q(E,M){let V=E.colorSpace,ue=E.format,se=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Fo&&V!==_s&&(wt.getTransfer(V)===Ut?(ue!==yr||se!==wi)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",V)),M}function ce(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=R,this.getTextureUnits=he,this.setTextureUnits=Te,this.setTexture2D=ge,this.setTexture2DArray=we,this.setTexture3D=Me,this.setTextureCube=ve,this.rebindTextures=qe,this.setupRenderTarget=We,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=k,this.dispose=U}function L2(i,e){function t(n,r=_s){let s,o=wt.getTransfer(r);if(n===wi)return i.UNSIGNED_BYTE;if(n===Hf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Og)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ug)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dg)return i.BYTE;if(n===Ng)return i.SHORT;if(n===ul)return i.UNSIGNED_SHORT;if(n===Gf)return i.INT;if(n===xr)return i.UNSIGNED_INT;if(n===ir)return i.FLOAT;if(n===vr)return i.HALF_FLOAT;if(n===Fg)return i.ALPHA;if(n===Bg)return i.RGB;if(n===yr)return i.RGBA;if(n===Fr)return i.DEPTH_COMPONENT;if(n===Hr)return i.DEPTH_STENCIL;if(n===kg)return i.RED;if(n===Xf)return i.RED_INTEGER;if(n===to)return i.RG;if(n===qf)return i.RG_INTEGER;if(n===Yf)return i.RGBA_INTEGER;if(n===jc||n===eu||n===tu||n===nu)if(o===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===jc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===jc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zf||n===$f||n===Jf||n===Kf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Zf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$f)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qf||n===jf||n===ed||n===td||n===nd||n===iu||n===id)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Qf||n===jf)return o===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ed)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===td)return s.COMPRESSED_R11_EAC;if(n===nd)return s.COMPRESSED_SIGNED_R11_EAC;if(n===iu)return s.COMPRESSED_RG11_EAC;if(n===id)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rd||n===sd||n===od||n===ad||n===ld||n===cd||n===ud||n===hd||n===fd||n===dd||n===pd||n===md||n===gd||n===_d)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===rd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===od)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ad)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ld)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ud)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===md)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gd)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_d)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xd||n===vd||n===yd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xd)return o===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Md||n===Sd||n===ru||n===bd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Md)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Sd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ru)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function U2(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Zg(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,v,T,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),f(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),d(p,g),g.isMeshPhysicalMaterial&&h(p,g,y)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),x(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===_i&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===_i&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,y=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(O2.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(LM),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_i&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function F2(i,e,t,n){let r={},s={};function o(v,T){let y=T.program;n.uniformBlockBinding(v,y,r[v.id])}function a(v,T){let y=r[v.id];y===void 0&&(m(v),y=l(v),r[v.id]=y,v.addEventListener("dispose",p));let w=T.program;n.updateUBOMapping(v,w);let S=e.render.frame;s[v.id]!==S&&(c(v),s[v.id]=S)}function l(v){let T=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=r[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,_=y.length;S<_;S++){let b=y[S];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)u(b[P],S,P,w);else u(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,T,y,w){if(d(v,T,y,w)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){let C=_[P],D=x(C,!0);f(C,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,T,y){typeof v=="number"||typeof v=="boolean"?T[y]=v:v.isMatrix3?(T[y]=v.elements[0],T[y+1]=v.elements[1],T[y+2]=v.elements[2],T[y+3]=0,T[y+4]=v.elements[3],T[y+5]=v.elements[4],T[y+6]=v.elements[5],T[y+7]=0,T[y+8]=v.elements[6],T[y+9]=v.elements[7],T[y+10]=v.elements[8],T[y+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-y),y):v.toArray(T,y)}function d(v,T,y,w){let S=v.value,_=T+"_"+y;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let b=w[_],P=!1;for(let C=0;C<S.length;C++)h(S[C],b,C)===!0&&(P=!0);return P}return h(S,w,_)}function h(v,T,y){if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:ArrayBuffer.isView(v)?T[y]=v.slice():T[y]=v.clone(),!0;{let w=T[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return T[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let T=v.uniforms,y=0,w=16;for(let _=0,b=T.length;_<b;_++){let P=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,D=P.length;C<D;C++){let I=P[C],N=Array.isArray(I.value)?I.value:[I.value],B=Array.isArray(T[_])||Array.isArray(I.value),U=y;for(let z=0,J=N.length;z<J;z++){let X=N[z],R=x(X,B),he=y%w,Te=he%R.boundary,ee=he+Te;y+=Te,ee!==0&&w-ee<R.storage&&(y+=w-ee),z===0&&(U=y),y+=R.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((y-U)/Float32Array.BYTES_PER_ELEMENT),I.__offset=U}}let S=y%w;return S>0&&(y+=w-S),v.__size=y,v.__cache={},this}function x(v,T){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let T=v.target;T.removeEventListener("dispose",p),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function g(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:g}}function k2(){return Wr===null&&(Wr=new vf(B2,16,16,to,vr),Wr.name="DFG_LUT",Wr.minFilter=pi,Wr.magFilter=pi,Wr.wrapS=Or,Wr.wrapT=Or,Wr.generateMipmaps=!1,Wr.needsUpdate=!0),Wr}var jT,ew,tw,nw,iw,rw,sw,ow,aw,lw,cw,uw,hw,fw,dw,pw,mw,gw,_w,xw,vw,yw,Mw,Sw,bw,Tw,ww,Ew,Aw,Cw,Rw,Pw,Iw,Lw,Dw,Nw,Ow,Uw,Fw,Bw,kw,zw,Vw,Gw,Hw,Ww,Xw,qw,Yw,Zw,$w,Jw,Kw,Qw,jw,eE,tE,nE,iE,rE,sE,oE,aE,lE,cE,uE,hE,fE,dE,pE,mE,gE,_E,xE,vE,yE,ME,SE,bE,TE,wE,EE,AE,CE,RE,PE,IE,LE,DE,NE,OE,UE,FE,BE,kE,zE,VE,GE,HE,WE,XE,qE,YE,ZE,$E,JE,KE,QE,jE,eA,tA,nA,iA,rA,sA,oA,aA,lA,cA,uA,hA,fA,dA,pA,mA,gA,_A,xA,vA,yA,MA,SA,bA,TA,wA,EA,AA,CA,RA,PA,IA,ht,lu,Cd,LA,iM,DA,t0,Ge,Xr,Ed,OA,bM,rM,VA,GA,TM,wM,HA,WA,XA,Pd,nC,EM,AM,CM,RM,PM,IM,sM,oM,aM,lM,cM,n0,i0,r0,jg,hl,XC,qC,fM,JC,Ad,n2,r2,o2,l2,u2,d2,o0,a0,M2,w2,E2,A2,C2,MM,ou,e0,D2,N2,l0,c0,O2,LM,B2,Wr,Id,u0=_t(()=>{Qg();Qg();jT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ew=`#ifdef USE_ALPHAHASH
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
#endif`,tw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sw=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ow=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aw=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,lw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fw=`#ifdef USE_IRIDESCENCE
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
#endif`,dw=`#ifdef USE_BUMPMAP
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
#endif`,pw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_w=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Sw=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,bw=`vec3 transformedNormal = objectNormal;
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
#endif`,Tw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ww=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ew=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Aw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Iw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lw=`#ifdef USE_ENVMAP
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
#endif`,Dw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ow=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ww=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$w=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Jw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Kw=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,tE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lE=`#if defined( USE_POINTS_UV )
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
#endif`,cE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pE=`#ifdef USE_MORPHTARGETS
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
#endif`,mE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_E=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ME=`#ifdef USE_NORMALMAP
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
#endif`,SE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,EE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,CE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,IE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,OE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,UE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,FE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,BE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kE=`#ifdef USE_SKINNING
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
#endif`,zE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VE=`#ifdef USE_SKINNING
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
#endif`,GE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qE=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,YE=`#ifdef USE_TRANSMISSION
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
#endif`,ZE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,$E=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,JE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,KE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,QE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jE=`uniform sampler2D t2D;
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
}`,eA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rA=`#include <common>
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
}`,sA=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,oA=`#define DISTANCE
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
}`,aA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,lA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uA=`uniform float scale;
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
}`,hA=`uniform vec3 diffuse;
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
}`,fA=`#include <common>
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
}`,dA=`uniform vec3 diffuse;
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
}`,pA=`#define LAMBERT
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
}`,mA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,gA=`#define MATCAP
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
}`,_A=`#define MATCAP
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
}`,xA=`#define NORMAL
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
}`,vA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yA=`#define PHONG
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
}`,MA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,SA=`#define STANDARD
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
}`,bA=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,TA=`#define TOON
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
}`,wA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,EA=`uniform float size;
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
}`,AA=`uniform vec3 diffuse;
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
}`,CA=`#include <common>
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
}`,RA=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,PA=`uniform float rotation;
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
}`,IA=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:jT,alphahash_pars_fragment:ew,alphamap_fragment:tw,alphamap_pars_fragment:nw,alphatest_fragment:iw,alphatest_pars_fragment:rw,aomap_fragment:sw,aomap_pars_fragment:ow,batching_pars_vertex:aw,batching_vertex:lw,begin_vertex:cw,beginnormal_vertex:uw,bsdfs:hw,iridescence_fragment:fw,bumpmap_pars_fragment:dw,clipping_planes_fragment:pw,clipping_planes_pars_fragment:mw,clipping_planes_pars_vertex:gw,clipping_planes_vertex:_w,color_fragment:xw,color_pars_fragment:vw,color_pars_vertex:yw,color_vertex:Mw,common:Sw,defaultnormal_vertex:bw,displacementmap_pars_vertex:Tw,displacementmap_vertex:ww,emissivemap_fragment:Ew,emissivemap_pars_fragment:Aw,colorspace_fragment:Cw,colorspace_pars_fragment:Rw,envmap_fragment:Pw,envmap_common_pars_fragment:Iw,envmap_pars_fragment:Lw,envmap_pars_vertex:Dw,envmap_physical_pars_fragment:Ww,envmap_vertex:Nw,fog_vertex:Ow,fog_pars_vertex:Uw,fog_fragment:Fw,fog_pars_fragment:Bw,gradientmap_pars_fragment:kw,lightmap_pars_fragment:zw,lights_lambert_fragment:Vw,lights_lambert_pars_fragment:Gw,lights_pars_begin:Hw,lights_toon_fragment:Xw,lights_toon_pars_fragment:qw,lights_phong_fragment:Yw,lights_phong_pars_fragment:Zw,lights_physical_fragment:$w,lights_physical_pars_fragment:Jw,lights_fragment_begin:Kw,lights_fragment_maps:Qw,lights_fragment_end:jw,lightprobes_pars_fragment:eE,logdepthbuf_fragment:tE,logdepthbuf_pars_fragment:nE,logdepthbuf_pars_vertex:iE,logdepthbuf_vertex:rE,map_fragment:sE,map_pars_fragment:oE,map_particle_fragment:aE,map_particle_pars_fragment:lE,metalnessmap_fragment:cE,metalnessmap_pars_fragment:uE,morphinstance_vertex:hE,morphcolor_vertex:fE,morphnormal_vertex:dE,morphtarget_pars_vertex:pE,morphtarget_vertex:mE,normal_fragment_begin:gE,normal_fragment_maps:_E,normal_pars_fragment:xE,normal_pars_vertex:vE,normal_vertex:yE,normalmap_pars_fragment:ME,clearcoat_normal_fragment_begin:SE,clearcoat_normal_fragment_maps:bE,clearcoat_pars_fragment:TE,iridescence_pars_fragment:wE,opaque_fragment:EE,packing:AE,premultiplied_alpha_fragment:CE,project_vertex:RE,dithering_fragment:PE,dithering_pars_fragment:IE,roughnessmap_fragment:LE,roughnessmap_pars_fragment:DE,shadowmap_pars_fragment:NE,shadowmap_pars_vertex:OE,shadowmap_vertex:UE,shadowmask_pars_fragment:FE,skinbase_vertex:BE,skinning_pars_vertex:kE,skinning_vertex:zE,skinnormal_vertex:VE,specularmap_fragment:GE,specularmap_pars_fragment:HE,tonemapping_fragment:WE,tonemapping_pars_fragment:XE,transmission_fragment:qE,transmission_pars_fragment:YE,uv_pars_fragment:ZE,uv_pars_vertex:$E,uv_vertex:JE,worldpos_vertex:KE,background_vert:QE,background_frag:jE,backgroundCube_vert:eA,backgroundCube_frag:tA,cube_vert:nA,cube_frag:iA,depth_vert:rA,depth_frag:sA,distance_vert:oA,distance_frag:aA,equirect_vert:lA,equirect_frag:cA,linedashed_vert:uA,linedashed_frag:hA,meshbasic_vert:fA,meshbasic_frag:dA,meshlambert_vert:pA,meshlambert_frag:mA,meshmatcap_vert:gA,meshmatcap_frag:_A,meshnormal_vert:xA,meshnormal_frag:vA,meshphong_vert:yA,meshphong_frag:MA,meshphysical_vert:SA,meshphysical_frag:bA,meshtoon_vert:TA,meshtoon_frag:wA,points_vert:EA,points_frag:AA,shadow_vert:CA,shadow_frag:RA,sprite_vert:PA,sprite_frag:IA},lu=class extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Rc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zr(5,5,5),s=new ti({name:"CubemapFromEquirect",uniforms:Jo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_i,blending:Xo});s.uniforms.tEquirect.value=t;let o=new gn(r,s),a=t.minFilter;return t.minFilter===Yo&&(t.minFilter=pi),new ol(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Cd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ol(1,10,null),this._boxMesh=new gn(new zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===gs||e.mapping===eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=nM(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tM(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nM(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tM(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};LA=256,iM=256,DA=512,t0=class{constructor(e){this._cubeMapGenerator=new Cd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(su(6/s),16),LA),a=Math.min(2*o,iM),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Rd(o,!1,!1),n.texture.minFilter=pi);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=NA());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===gs||e.mapping===eo?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(su(r),iM),DA);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rd(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ge={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Xr={basic:{uniforms:ni([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:ni([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:ni([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:ni([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:ni([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new lt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:ni([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:ni([Ge.points,Ge.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:ni([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:ni([Ge.common,Ge.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:ni([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:ni([Ge.sprite,Ge.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:ni([Ge.common,Ge.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:ni([Ge.lights,Ge.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Xr.physical={uniforms:ni([Xr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};Ed={r:0,b:0,g:0},OA=new Xt,bM=new rt;bM.set(-1,0,0,0,1,0,0,0,1);rM=256,VA=3,GA=20,TM=256,wM=16,HA=3,WA=new H,XA=new lt,Pd=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=WA}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(XA));let p=new ol(n,r,u);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rM,su(e))}_fromTexture(e,t){e.mapping===gs||e.mapping===eo?this._setSize(e.image.length===0?rM:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rd(e,!1,!1),n=Math.log2(e)-VA;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qA(),this._integrationMaterial=YA());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/wM);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-HA)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(TM*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ZA());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};nC={[wg]:"LINEAR_TONE_MAPPING",[Eg]:"REINHARD_TONE_MAPPING",[Ag]:"CINEON_TONE_MAPPING",[Jc]:"ACES_FILMIC_TONE_MAPPING",[Rg]:"AGX_TONE_MAPPING",[Pg]:"NEUTRAL_TONE_MAPPING",[Cg]:"CUSTOM_TONE_MAPPING"};EM=new mi,AM=new ms(1,1),CM=new Pc(1),RM=new yc,PM=new _f,IM=new Rc,sM=[],oM=[],aM=new Float32Array(16),lM=new Float32Array(9),cM=new Float32Array(4);n0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bC(t.type)}},i0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=HC(t.type)}},r0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},jg=/(\w+)(\])?(\[|\.)?/g;hl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);WC(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};XC=37297,qC=0;fM=new rt;JC={[wg]:"Linear",[Eg]:"Reinhard",[Ag]:"Cineon",[Jc]:"ACESFilmic",[Rg]:"AgX",[Pg]:"Neutral",[Cg]:"Custom"};Ad=new H;n2=/^[ \t]*#include +<([\w\d./]+)>/gm;r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;o2={[$c]:"SHADOWMAP_TYPE_PCF",[al]:"SHADOWMAP_TYPE_VSM"};l2={[eo]:"ENVMAP_MODE_REFRACTION"};u2={[Tg]:"ENVMAP_BLENDING_MULTIPLY",[Ry]:"ENVMAP_BLENDING_MIX",[Py]:"ENVMAP_BLENDING_ADD"};d2=0,o0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new a0(e),t.set(e,n)),n}},a0=class{constructor(e){this.id=d2++,this.code=e,this.usedTimes=0}};M2=0;w2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,A2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],C2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],MM=new Xt,ou=new H,e0=new H;D2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N2=`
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

}`,l0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ic(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ti({vertexShader:D2,fragmentShader:N2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gn(new nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c0=class extends Br{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,m=null,x=typeof XRWebGLBinding<"u",p=new l0,g={},v=t.getContextAttributes(),T=null,y=null,w=[],S=[],_=new Le,b=null,P=null,C=new ei;C.viewport=new qt;let D=new ei;D.viewport=new qt;let I=[C,D],N=new zf,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=w[Z];return ge===void 0&&(ge=new ja,w[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=w[Z];return ge===void 0&&(ge=new ja,w[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=w[Z];return ge===void 0&&(ge=new ja,w[Z]=ge),ge.getHandSpace()};function W(Z){let ge=S.indexOf(Z.inputSource);if(ge===-1)return;let we=w[ge];we!==void 0&&(we.update(Z.inputSource,Z.frame,c||o),we.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",J);for(let Z=0;Z<w.length;Z++){let ge=S[Z];ge!==null&&(S[Z]=null,w[Z].disconnect(ge))}B=null,U=null,p.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(T),h=null,d=null,f=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",z),r.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Me=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?Hr:Fr,Me=v.stencil?Zo:xr);let Ne={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ne),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ki(d.textureWidth,d.textureHeight,{format:yr,type:wi,depthTexture:new ms(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,we),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new ki(h.framebufferWidth,h.framebufferHeight,{format:yr,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(Z){for(let ge=0;ge<Z.removed.length;ge++){let we=Z.removed[ge],Me=S.indexOf(we);Me>=0&&(S[Me]=null,w[Me].disconnect(we))}for(let ge=0;ge<Z.added.length;ge++){let we=Z.added[ge],Me=S.indexOf(we);if(Me===-1){for(let Ne=0;Ne<w.length;Ne++)if(Ne>=S.length){S.push(we),Me=Ne;break}else if(S[Ne]===null){S[Ne]=we,Me=Ne;break}if(Me===-1)break}let ve=w[Me];ve&&ve.connect(we)}}function X(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ge=Z.near,we=Z.far;p.texture!==null&&(p.depthNear>0&&(ge=p.depthNear),p.depthFar>0&&(we=p.depthFar)),N.near=D.near=C.near=ge,N.far=D.far=C.far=we,(B!==N.near||U!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,U=N.far),N.layers.mask=Z.layers.mask|6,C.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Me=Z.parent,ve=N.cameras;X(N,Me);for(let Ne=0;Ne<ve.length;Ne++)X(ve[Ne],Me);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),R(Z,N,Me)};function R(Z,ge,we){we===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(we.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ka*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let he=null;function Te(Z,ge){if(u=ge.getViewerPose(c||o),m=ge,u!==null){let we=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Me=!1;we.length!==N.cameras.length&&(N.cameras.length=0,Me=!0);for(let Ue=0;Ue<we.length;Ue++){let Fe=we[Ue],_e=null;if(h!==null)_e=h.getViewport(Fe);else{let de=f.getViewSubImage(d,Fe);_e=de.viewport,Ue===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let $=I[Ue];$===void 0&&($=new ei,$.layers.enable(Ue),$.viewport=new qt,I[Ue]=$),$.matrix.fromArray(Fe.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Fe.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(_e.x,_e.y,_e.width,_e.height),Ue===0&&(N.matrix.copy($.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Me===!0&&N.cameras.push($)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Ue=f.getDepthInformation(we[0]);Ue&&Ue.isValid&&Ue.texture&&p.init(Ue,r.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Ue=0;Ue<we.length;Ue++){let Fe=we[Ue].camera;if(Fe){let _e=g[Fe];_e||(_e=new Ic,g[Fe]=_e);let $=f.getCameraImage(Fe);_e.sourceTexture=$}}}}for(let we=0;we<w.length;we++){let Me=S[we],ve=w[we];Me!==null&&ve!==void 0&&ve.update(Me,ge,c||o)}he&&he(Z,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),m=null}let ee=new SM;ee.setAnimationLoop(Te),this.setAnimationLoop=function(Z){he=Z},this.dispose=function(){}}},O2=new Xt,LM=new rt;LM.set(-1,0,0,0,1,0,0,0,1);B2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wr=null;Id=class{constructor(e={}){let{canvas:t=Vy(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=wi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=h,p=new Set([Yf,qf,Xf]),g=new Set([wi,xr,ul,Zo,Hf,Wf]),v=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,_=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,I=null,N=null,B=null,U=null;this._outputColorSpace=jn;let W=0,z=0,J=null,X=-1,R=null,he=new qt,Te=new qt,ee=null,Z=new lt(0),ge=0,we=t.width,Me=t.height,ve=1,Ne=null,tt=null,Ue=new qt(0,0,we,Me),Fe=new qt(0,0,we,Me),_e=!1,$=new Zs,de=new yf,ae=!1,F=!1,pe=new Xt,ze=new H,Se=new qt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function We(){return J===null?ve:1}let O=n;function Pe(A,G){return t.getContext(A,G)}let Oe,He,k,te,Q,ce,E,M,V,ue,se,be,Ce,Y,oe,Ae,Ve,L,ie,me,Ee,Ie,le;try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",re,!1),O===null){let G="webgl2";if(O=Pe(G,A),O===null)throw Pe(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(A){throw t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",re,!1),je("WebGLRenderer: "+A.message),A}function xe(){Oe=new JA(O),Oe.init(),Ee=new L2(O,Oe),He=new kA(O,Oe,e,Ee),k=new P2(O,Oe),He.reversedDepthBuffer&&d&&k.buffers.depth.setReversed(!0),N=O.createFramebuffer(),B=O.createFramebuffer(),U=O.createFramebuffer(),te=new jA(O),Q=new g2,ce=new I2(O,Oe,k,Q,He,Ee,te),E=new $A(C),M=new QT(O),Ie=new FA(O,M),V=new KA(O,M,te,Ie),ue=new tC(O,V,M,Ie,te),L=new eC(O,He,ce),oe=new zA(Q),se=new m2(C,E,Oe,He,Ie,oe),be=new U2(C,Q),Ce=new x2,Y=new T2(Oe),Ve=new UA(C,E,k,ue,m,l),Ae=new R2(C,ue,He),le=new F2(O,te,He,k),ie=new BA(O,Oe,te),me=new QA(O,Oe,te),te.programs=se.programs,C.capabilities=He,C.extensions=Oe,C.properties=Q,C.renderLists=Ce,C.shadowMap=Ae,C.state=k,C.info=te}x!==wi&&(P=new iC(x,t.width,t.height,a,r,s));let ne=new c0(C,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A===void 0||A===ve||(ve=A,this.setSize(we,Me,!1))},this.getSize=function(A){return A.set(we,Me)},this.setSize=function(A,G,j=!0){if(ne.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}we=A,Me=G,t.width=Math.floor(A*ve),t.height=Math.floor(G*ve),j===!0&&(t.style.width=A+"px",t.style.height=G+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(we*ve,Me*ve).floor()},this.setDrawingBufferSize=function(A,G,j){we=A,Me=G,ve=j,t.width=Math.floor(A*j),t.height=Math.floor(G*j),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(x===wi){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(he)},this.getViewport=function(A){return A.copy(Ue)},this.setViewport=function(A,G,j,q){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,G,j,q),k.viewport(he.copy(Ue).multiplyScalar(We()).round())},this.getScissor=function(A){return A.copy(Fe)},this.setScissor=function(A,G,j,q){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,G,j,q),k.scissor(Te.copy(Fe).multiplyScalar(We()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(A){k.setScissorTest(_e=A)},this.setOpaqueSort=function(A){Ne=A},this.setTransparentSort=function(A){tt=A},this.getClearColor=function(A){return A.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,j=!0){let q=0;if(A){let K=!1;if(J!==null){let Be=J.texture.format;K=p.has(Be)}if(K){let Be=J.texture.type,Ze=g.has(Be),ke=Ve.getClearColor(),Xe=Ve.getClearAlpha(),Ke=ke.r,nt=ke.g,Tt=ke.b;Ze?(v[0]=Ke,v[1]=nt,v[2]=Tt,v[3]=Xe,O.clearBufferuiv(O.COLOR,0,v)):(T[0]=Ke,T[1]=nt,T[2]=Tt,T[3]=Xe,O.clearBufferiv(O.COLOR,0,T))}else q|=O.COLOR_BUFFER_BIT}G&&(q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",re,!1),P!==null&&P.dispose(),Ve.dispose(),Ce.dispose(),Y.dispose(),ce.dispose(),Q.dispose(),E.dispose(),ue.dispose(),V.dispose(),Ie.dispose(),le.dispose(),se.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",St),ne.removeEventListener("sessionend",bt),Ht.stop()};function fe(A){A.preventDefault(),Wg("WebGLRenderer: Context Lost."),D=!0}function ye(){Wg("WebGLRenderer: Context Restored."),D=!1;let A=te.autoReset,G=Ae.enabled,j=Ae.autoUpdate,q=Ae.needsUpdate,K=Ae.type;xe(),te.autoReset=A,Ae.enabled=G,Ae.autoUpdate=j,Ae.needsUpdate=q,Ae.type=K}function re(A){je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Re(A){let G=A.target;G.removeEventListener("dispose",Re),st(G)}function st(A){Qe(A),Q.remove(A)}function Qe(A){let G=Q.get(A).programs;G!==void 0&&(G.forEach(function(j){se.releaseProgram(j)}),(A.isShaderMaterial||A.isNodeMaterial)&&se.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,j,q,K,Be){G===null&&(G=De);let Ze=K.isMesh&&K.matrixWorld.determinantAffine()<0,ke=Wi(A,G,j,q,K);k.setMaterial(q,Ze);let Xe=j.index,Ke=1;if(q.wireframe===!0){if(Xe=V.getWireframeAttribute(j),Xe===void 0)return;Ke=2}let nt=j.drawRange,Tt=j.attributes.position,Je=nt.start*Ke,gt=(nt.start+nt.count)*Ke;Be!==null&&(Je=Math.max(Je,Be.start*Ke),gt=Math.min(gt,(Be.start+Be.count)*Ke)),Xe!==null?(Je=Math.max(Je,0),gt=Math.min(gt,Xe.count)):Tt!=null&&(Je=Math.max(Je,0),gt=Math.min(gt,Tt.count));let sn=gt-Je;if(sn<0||sn===1/0)return;Ie.setup(K,q,ke,j,Xe);let Wt,Vt=ie;if(Xe!==null&&(Wt=M.get(Xe),Vt=me,Vt.setIndex(Wt)),K.isMesh)q.wireframe===!0?(k.setLineWidth(q.wireframeLinewidth*We()),Vt.setMode(O.LINES)):Vt.setMode(O.TRIANGLES);else if(K.isLine){let kn=q.linewidth;kn===void 0&&(kn=1),k.setLineWidth(kn*We()),K.isLineSegments?Vt.setMode(O.LINES):K.isLineLoop?Vt.setMode(O.LINE_LOOP):Vt.setMode(O.LINE_STRIP)}else K.isPoints?Vt.setMode(O.POINTS):K.isSprite&&Vt.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Vt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let kn=K._multiDrawStarts,$e=K._multiDrawCounts,ri=K._multiDrawCount,Nt=Xe?M.get(Xe).bytesPerElement:1,ro=Q.get(q).currentProgram.getUniforms();for(let zn=0;zn<ri;zn++)ro.setValue(O,"_gl_DrawID",zn),Vt.render(kn[zn]/Nt,$e[zn])}else if(K.isInstancedMesh)Vt.renderInstances(Je,sn,K.count);else if(j.isInstancedBufferGeometry){let kn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,$e=Math.min(j.instanceCount,kn);Vt.renderInstances(Je,sn,$e)}else Vt.render(Je,sn)};function ot(A,G,j,q){I!==null&&A.isNodeMaterial&&I.setObject(q,A),ae===!0&&oe.setState(A,j,!1),A.transparent===!0&&A.side===Gi&&A.forceSinglePass===!1?(A.side=_i,A.needsUpdate=!0,Bn(A,G,q),A.side=js,A.needsUpdate=!0,Bn(A,G,q),A.side=Gi):Bn(A,G,q)}this.compile=function(A,G,j=null){j===null&&(j=A),I!==null&&I.renderStart(A,G,j),S=Y.get(j),S.init(G),b.push(S),j.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),A!==j&&A.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),F=this.localClippingEnabled,ae=oe.init(this.clippingPlanes,F),ae===!0&&oe.setGlobalState(this.clippingPlanes,G),I!==null&&Ae.render(S.state.shadowsArray,j,G);let q=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Be=K.material;if(Be)if(Array.isArray(Be))for(let Ze=0;Ze<Be.length;Ze++){let ke=Be[Ze];ot(ke,j,G,K),q.add(ke)}else ot(Be,j,G,K),q.add(Be)}),S=b.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(A,G,j=null){let q=this.compile(A,G,j);return new Promise(K=>{function Be(){if(q.forEach(function(Ze){let Xe=Q.get(Ze).currentProgram;(Xe===void 0||Xe.isReady())&&q.delete(Ze)}),q.size===0){K(A);return}setTimeout(Be,10)}Oe.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let ft=null;function Dt(A){ft&&ft(A)}function St(){Ht.stop()}function bt(){Ht.start()}let Ht=new SM;Ht.setAnimationLoop(Dt),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(A){ft=A,ne.setAnimationLoop(A),A===null?Ht.stop():Ht.start()},ne.addEventListener("sessionstart",St),ne.addEventListener("sessionend",bt),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(A,G);let j=ne.enabled===!0&&ne.isPresenting===!0,q=P!==null&&(J===null||j)&&P.begin(C,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(G),G=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,G,J),S=Y.get(A,b.length),S.init(G),S.state.textureUnits=ce.getTextureUnits(),b.push(S),pe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?de.setFromArrayCamera(G):$.setFromProjectionMatrix(pe,tr,G.reversedDepth),F=this.localClippingEnabled,ae=oe.init(this.clippingPlanes,F),w=Ce.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Ze=C.xr.getDepthSensingMesh();Ze!==null&&Et(Ze,G,-1/0,C.sortObjects)}Et(A,G,0,C.sortObjects),w.finish(),I!==null&&I.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(Ne,tt),qe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,qe&&Ve.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ae===!0&&oe.beginShadows();let K=S.state.shadowsArray;if(Ae.render(K,A,G),ae===!0&&oe.endShadows(),(q&&P.hasRenderPass())===!1){let Ze=w.opaque,ke=w.transmissive;if(S.setupLights(),G.isArrayCamera){let Xe=G.cameras;if(ke.length>0)for(let Ke=0,nt=Xe.length;Ke<nt;Ke++){let Tt=Xe[Ke];ii(Ze,ke,A,Tt)}qe&&Ve.render(A);for(let Ke=0,nt=Xe.length;Ke<nt;Ke++){let Tt=Xe[Ke];_n(w,A,Tt,Tt.viewport)}}else ke.length>0&&ii(Ze,ke,A,G),qe&&Ve.render(A),_n(w,A,G)}J!==null&&z===0&&(ce.updateMultisampleRenderTarget(J),ce.updateRenderTargetMipmap(J)),q&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,G),Ie.resetDefaultState(),X=-1,R=null,b.pop(),b.length>0?(S=b[b.length-1],ce.setTextureUnits(S.state.textureUnits),ae===!0&&oe.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,I!==null&&I.renderEnd()};function Et(A,G,j,q){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Ze=G.isArrayCamera?de:$;if(!A.frustumCulled||A.intersectsFrustum(Ze)){q&&Se.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pe);let ke=ue.update(A),Xe=A.material;Xe.visible&&w.push(A,ke,Xe,j,Se.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Ze=G.isArrayCamera?de:$;if(!A.frustumCulled||A.intersectsFrustum(Ze)){let ke=ue.update(A),Xe=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Se.copy(A.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Se.copy(ke.boundingSphere.center)),Se.applyMatrix4(A.matrixWorld).applyMatrix4(pe)),Array.isArray(Xe)){let Ke=ke.groups;for(let nt=0,Tt=Ke.length;nt<Tt;nt++){let Je=Ke[nt],gt=Xe[Je.materialIndex];gt&&gt.visible&&w.push(A,ke,gt,j,Se.z,Je,G)}}else Xe.visible&&w.push(A,ke,Xe,j,Se.z,null,G)}}}let Be=A.children;for(let Ze=0,ke=Be.length;Ze<ke;Ze++)Et(Be[Ze],G,j,q)}function _n(A,G,j,q){let{opaque:K,transmissive:Be,transparent:Ze}=A;S.setupLightsView(j),ae===!0&&oe.setGlobalState(C.clippingPlanes,j),q&&k.viewport(he.copy(q)),K.length>0&&vt(K,G,j),Be.length>0&&vt(Be,G,j),Ze.length>0&&vt(Ze,G,j),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function ii(A,G,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Je=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new ki(1,1,{generateMipmaps:!0,type:Je?vr:wi,minFilter:Yo,samples:Math.max(4,He.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Be=S.state.transmissionRenderTarget[q.id],Ze=q.viewport||he;Be.setSize(Ze.z*C.transmissionResolutionScale,Ze.w*C.transmissionResolutionScale);let ke=C.getRenderTarget(),Xe=C.getActiveCubeFace(),Ke=C.getActiveMipmapLevel();C.setRenderTarget(Be),C.getClearColor(Z),ge=C.getClearAlpha(),ge<1&&C.setClearColor(16777215,.5),C.clear(),qe&&Ve.render(j);let nt=C.toneMapping;C.toneMapping=Gr;let Tt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),ae===!0&&oe.setGlobalState(C.clippingPlanes,q),vt(A,j,q),ce.updateMultisampleRenderTarget(Be),ce.updateRenderTargetMipmap(Be),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let gt=0,sn=G.length;gt<sn;gt++){let Wt=G[gt],{object:Vt,geometry:kn,material:$e,group:ri}=Wt;if($e.side===Gi&&Vt.layers.test(q.layers)){let Nt=$e.side;$e.side=_i,$e.needsUpdate=!0,dt(Vt,j,q,kn,$e,ri),$e.side=Nt,$e.needsUpdate=!0,Je=!0}}Je===!0&&(ce.updateMultisampleRenderTarget(Be),ce.updateRenderTargetMipmap(Be))}C.setRenderTarget(ke,Xe,Ke),C.setClearColor(Z,ge),Tt!==void 0&&(q.viewport=Tt),C.toneMapping=nt}function vt(A,G,j){let q=G.isScene===!0?G.overrideMaterial:null;for(let K=0,Be=A.length;K<Be;K++){let Ze=A[K],{object:ke,geometry:Xe,group:Ke}=Ze,nt=Ze.material;nt.allowOverride===!0&&q!==null&&(nt=q),ke.layers.test(j.layers)&&dt(ke,G,j,Xe,nt,Ke)}}function dt(A,G,j,q,K,Be){I!==null&&K.isNodeMaterial&&I.setObject(A,K),A.onBeforeRender(C,G,j,q,K,Be),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(C,G,j,q,A,Be),K.transparent===!0&&K.side===Gi&&K.forceSinglePass===!1?(K.side=_i,K.needsUpdate=!0,C.renderBufferDirect(j,G,q,K,A,Be),K.side=js,K.needsUpdate=!0,C.renderBufferDirect(j,G,q,K,A,Be),K.side=Gi):C.renderBufferDirect(j,G,q,K,A,Be),A.onAfterRender(C,G,j,q,K,Be)}function yt(A){let G=0;for(let j of A)j.texture!==null&&G++;return G}function Bn(A,G,j){G.isScene!==!0&&(G=De);let q=Q.get(A),K=S.state.lights,Be=S.state.shadowsArray,Ze=K.state.version,ke=se.getParameters(A,K.state,Be,G,j,S.state.lightProbeGridArray),Xe=se.getProgramCacheKey(ke),Ke=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;let nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=E.get(A.envMap||q.environment,nt),q.envMapRotation=q.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",Re),Ke=new Map,q.programs=Ke,q.programVariants=new Map);let Tt=Ke.get(Xe);if(Tt!==void 0){if(q.currentProgram===Tt&&q.lightsStateVersion===Ze)return rn(A,ke),Tt}else ke.uniforms=se.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,j,ke),A.onBeforeCompile(ke,C),Tt=se.acquireProgram(ke,Xe),Ke.set(Xe,Tt),q.uniforms=ke.uniforms;let Je=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Je.clippingPlanes=oe.uniform),rn(A,ke),q.needsLights=pu(A),q.lightsStateVersion=Ze,q.needsLights&&(Je.ambientLightColor.value=K.state.ambient,Je.sunLights.value=K.state.sun,Je.sunLightShadows.value=K.state.sunShadow,Je.directionalLights.value=K.state.directional,Je.directionalLightShadows.value=K.state.directionalShadow,Je.spotLights.value=K.state.spot,Je.spotLightShadows.value=K.state.spotShadow,Je.rectAreaLights.value=K.state.rectArea,Je.ltc_1.value=K.state.rectAreaLTC1,Je.ltc_2.value=K.state.rectAreaLTC2,Je.pointLights.value=K.state.point,Je.pointLightShadows.value=K.state.pointShadow,Je.hemisphereLights.value=K.state.hemi,Je.sunShadowMatrix.value=K.state.sunShadowMatrix,Je.sunShadowCascade.value=K.state.sunShadowCascade,Je.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Je.spotLightMatrix.value=K.state.spotLightMatrix,Je.spotLightMap.value=K.state.spotLightMap,Je.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=yt(S.state.lightProbeGridArray),q.currentProgram=Tt,q.uniformsList=null,Tt}function sr(A,G,j,q,K){let Be=Q.get(A),Ze=Be.currentProgram.id+","+q+","+K,ke=Be.programVariants.get(Ze);return ke===void 0?(ke=Bn(A,G,j),Be.programVariants.set(Ze,ke)):(Be.currentProgram=ke,Be.uniformsList=null,Be.outputColorSpace=q,Be.toneMapping=K),ke}function cn(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=hl.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function rn(A,G){let j=Q.get(A);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Wi(A,G,j,q,K){G.isScene!==!0&&(G=De),ce.resetTextureUnits();let Be=G.fog,Ze=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,ke=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:wt.workingColorSpace,Xe=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ke=E.get(q.envMap||Ze,Xe),nt=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Tt=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Je=!!j.morphAttributes.position,gt=!!j.morphAttributes.normal,sn=!!j.morphAttributes.color,Wt=Gr;q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Wt=C.toneMapping);let Vt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,kn=Vt!==void 0?Vt.length:0,$e=Q.get(q),ri=S.state.lights;if(ae===!0&&(F===!0||A!==R)){let Zt=A===R&&q.id===X;oe.setState(q,A,Zt)}let Nt=!1,ro=!1;q.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==ri.state.version||K.isBatchedMesh&&$e.batching===!1||!K.isBatchedMesh&&$e.batching===!0||K.isBatchedMesh&&$e.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&$e.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&$e.instancing===!1||!K.isInstancedMesh&&$e.instancing===!0||K.isSkinnedMesh&&$e.skinning===!1||!K.isSkinnedMesh&&$e.skinning===!0||K.isInstancedMesh&&$e.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&$e.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&$e.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&$e.instancingMorph===!1&&K.morphTexture!==null||$e.envMap!==Ke||q.fog===!0&&$e.fog!==Be||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==oe.numPlanes||$e.numIntersection!==oe.numIntersection)||$e.vertexAlphas!==nt||$e.vertexTangents!==Tt||$e.morphTargets!==Je||$e.morphNormals!==gt||$e.morphColors!==sn||$e.morphTargetsCount!==kn||$e.numLightProbeGrids!==yt(S.state.lightProbeGridArray)?Nt=!0:($e.outputColorSpace!==ke||$e.toneMapping!==Wt)&&(ro=!0):(Nt=!0,$e.__version=q.version);let zn=$e.currentProgram;(Nt===!0||ro===!0)&&(zn=ro===!0?sr(q,G,K,ke,Wt):Bn(q,G,K),I&&q.isNodeMaterial&&I.onUpdateProgram(q,zn,$e));let mu=!1,ys=!1,so=!1,It=zn.getUniforms(),Rn=$e.uniforms;if(k.useProgram(zn.program)&&(mu=!0,ys=!0,so=!0),q.id!==X&&(X=q.id,ys=!0),mu||R!==A){k.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),It.setValue(O,"projectionMatrix",A.projectionMatrix),It.setValue(O,"viewMatrix",A.matrixWorldInverse);let bn=It.map.cameraPosition;bn!==void 0&&bn.setValue(O,ze.setFromMatrixPosition(A.matrixWorld)),He.logarithmicDepthBuffer&&It.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&It.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),R!==A&&(R=A,ys=!0,so=!0)}if($e.needsLights&&(ri.state.sunShadowMap.length>0&&It.setValue(O,"sunShadowMap",ri.state.sunShadowMap,ce),ri.state.directionalShadowMap.length>0&&It.setValue(O,"directionalShadowMap",ri.state.directionalShadowMap,ce),ri.state.spotShadowMap.length>0&&It.setValue(O,"spotShadowMap",ri.state.spotShadowMap,ce),ri.state.pointShadowMap.length>0&&It.setValue(O,"pointShadowMap",ri.state.pointShadowMap,ce)),K.isSkinnedMesh){It.setOptional(O,K,"bindMatrix"),It.setOptional(O,K,"bindMatrixInverse");let Zt=K.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),It.setValue(O,"boneTexture",Zt.boneTexture,ce))}K.isBatchedMesh&&(It.setOptional(O,K,"batchingTexture"),It.setValue(O,"batchingTexture",K._matricesTexture,ce),It.setOptional(O,K,"batchingIdTexture"),It.setValue(O,"batchingIdTexture",K._indirectTexture,ce),It.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&It.setValue(O,"batchingColorTexture",K._colorsTexture,ce));let or=j.morphAttributes;if((or.position!==void 0||or.normal!==void 0||or.color!==void 0)&&L.update(K,j,zn),(ys||$e.receiveShadow!==K.receiveShadow)&&($e.receiveShadow=K.receiveShadow,It.setValue(O,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(Rn.envMapIntensity.value=G.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=k2()),ys){if(It.setValue(O,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&gl(Rn,so),Be&&q.fog===!0&&be.refreshFogUniforms(Rn,Be),be.refreshMaterialUniforms(Rn,q,ve,Me,S.state.transmissionRenderTarget[A.id]),$e.needsLights&&$e.numLightProbeGrids>0){let Zt=y,bn=0;for(let Sr of S.state.lightProbeGridArray)Sr.texture!==null&&(Zt.textures[bn]=Sr.texture,Zt.min[bn]=Sr.boundingBox.min,Zt.max[bn]=Sr.boundingBox.max,Zt.resolution[bn]=Sr.resolution,Zt.intensity[bn]=Sr.intensity,bn++);for(let Sr in Zt)Zt[Sr].length=bn;Rn.probesSH.value=Zt.textures,Rn.probesMin.value=Zt.min,Rn.probesMax.value=Zt.max,Rn.probesResolution.value=Zt.resolution,Rn.probesIntensity.value=Zt.intensity}hl.upload(O,cn($e),Rn,ce)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(hl.upload(O,cn($e),Rn,ce),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&It.setValue(O,"center",K.center),It.setValue(O,"modelViewMatrix",K.modelViewMatrix),It.setValue(O,"normalMatrix",K.normalMatrix),It.setValue(O,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let Zt=q.uniformsGroups;for(let bn=0,Sr=Zt.length;bn<Sr;bn++){let x0=Zt[bn];le.update(x0,zn),le.bind(x0,zn)}}return zn}function gl(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function pu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,G,j){let q=Q.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Q.get(A.texture).__webglTexture=G,Q.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let j=Q.get(A);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,j=0){J=A,W=G,z=j;let q=null,K=!1,Be=!1;if(A){let ke=Q.get(A);if(ke.__useDefaultFramebuffer!==void 0){k.bindFramebuffer(O.FRAMEBUFFER,ke.__webglFramebuffer),he.copy(A.viewport),Te.copy(A.scissor),ee=A.scissorTest,k.viewport(he),k.scissor(Te),k.setScissorTest(ee),X=-1;return}else if(ke.__webglFramebuffer===void 0)ce.setupRenderTarget(A);else if(ke.__hasExternalTextures)ce.rebindTextures(A,Q.get(A.texture).__webglTexture,Q.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let nt=A.depthTexture;if(ke.__boundDepthTexture!==nt){if(nt!==null&&Q.has(nt)&&(A.width!==nt.image.width||A.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(A)}}let Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Be=!0);let Ke=Q.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[G])?q=Ke[G][j]:q=Ke[G],K=!0):A.samples>0&&ce.useMultisampledRTT(A)===!1?q=Q.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?q=Ke[j]:q=Ke,he.copy(A.viewport),Te.copy(A.scissor),ee=A.scissorTest}else he.copy(Ue).multiplyScalar(ve).round(),Te.copy(Fe).multiplyScalar(ve).round(),ee=_e;if(j!==0&&(q=N),k.bindFramebuffer(O.FRAMEBUFFER,q)&&k.drawBuffers(A,q),k.viewport(he),k.scissor(Te),k.setScissorTest(ee),K){let ke=Q.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,ke.__webglTexture,j)}else if(Be){let ke=G;for(let Xe=0;Xe<A.textures.length;Xe++){let Ke=Q.get(A.textures[Xe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Xe,Ke.__webglTexture,j,ke)}}else if(A!==null&&j!==0){let ke=Q.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,j)}X=-1};function vs(A){let G=Q.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=He.textureFormatReadable(A.format),G.__typeReadable=He.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,j,q,K,Be,Ze,ke=0){if(!(A&&A.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Q.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let Ke=k.getBoundFramebuffer(O.READ_FRAMEBUFFER);k.bindFramebuffer(O.READ_FRAMEBUFFER,Xe);try{let nt=A.textures[ke],Tt=nt.format,Je=nt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ke);let gt=vs(nt);if(gt.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-q&&j>=0&&j<=A.height-K&&O.readPixels(G,j,q,K,Ee.convert(Tt),Ee.convert(Je),Be)}finally{k.bindFramebuffer(O.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,G,j,q,K,Be,Ze,ke=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Q.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(G>=0&&G<=A.width-q&&j>=0&&j<=A.height-K){let Ke=k.getBoundFramebuffer(O.READ_FRAMEBUFFER);k.bindFramebuffer(O.READ_FRAMEBUFFER,Xe);let nt=A.textures[ke],Tt=nt.format,Je=nt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ke);let gt=vs(nt);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,sn),O.bufferData(O.PIXEL_PACK_BUFFER,Be.byteLength,O.STREAM_READ),O.readPixels(G,j,q,K,Ee.convert(Tt),Ee.convert(Je),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),k.bindFramebuffer(O.READ_FRAMEBUFFER,Ke);let Wt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Hy(O,Wt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,sn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Be),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(sn),O.deleteSync(Wt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,j=0){let q=Math.pow(2,-j),K=Math.floor(A.image.width*q),Be=Math.floor(A.image.height*q),Ze=G!==null?G.x:0,ke=G!==null?G.y:0;ce.setTexture2D(A,0),k.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Ze,ke,K,Be),k.unbindTexture()},this.copyTextureToTexture=function(A,G,j=null,q=null,K=0,Be=0){let Ze,ke,Xe,Ke,nt,Tt,Je,gt,sn,Wt=A.isCompressedTexture?A.mipmaps[Be]:A.image;if(j!==null)Ze=j.max.x-j.min.x,ke=j.max.y-j.min.y,Xe=j.isBox3?j.max.z-j.min.z:1,Ke=j.min.x,nt=j.min.y,Tt=j.isBox3?j.min.z:0;else{let It=Math.pow(2,-K);Ze=Math.floor(A.width*It),ke=Math.floor(A.height*It),A.isDataArrayTexture?Xe=Wt.depth:A.isData3DTexture?Xe=Math.floor(Wt.depth*It):Xe=1,Ke=0,nt=0,Tt=0}q!==null?(Je=q.x,gt=q.y,sn=q.z):(Je=0,gt=0,sn=0);let Vt=Ee.convert(G.format),kn=Ee.convert(G.type),$e;G.isData3DTexture?(ce.setTexture3D(G,0),$e=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ce.setTexture2DArray(G,0),$e=O.TEXTURE_2D_ARRAY):(ce.setTexture2D(G,0),$e=O.TEXTURE_2D),k.activeTexture(O.TEXTURE0),k.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),k.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),k.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let ri=k.getParameter(O.UNPACK_ROW_LENGTH),Nt=k.getParameter(O.UNPACK_IMAGE_HEIGHT),ro=k.getParameter(O.UNPACK_SKIP_PIXELS),zn=k.getParameter(O.UNPACK_SKIP_ROWS),mu=k.getParameter(O.UNPACK_SKIP_IMAGES);k.pixelStorei(O.UNPACK_ROW_LENGTH,Wt.width),k.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Wt.height),k.pixelStorei(O.UNPACK_SKIP_PIXELS,Ke),k.pixelStorei(O.UNPACK_SKIP_ROWS,nt),k.pixelStorei(O.UNPACK_SKIP_IMAGES,Tt);let ys=A.isDataArrayTexture||A.isData3DTexture,so=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let It=Q.get(A),Rn=Q.get(G),or=Q.get(It.__renderTarget),Zt=Q.get(Rn.__renderTarget);k.bindFramebuffer(O.READ_FRAMEBUFFER,or.__webglFramebuffer),k.bindFramebuffer(O.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let bn=0;bn<Xe;bn++)ys&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Q.get(A).__webglTexture,K,Tt+bn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Q.get(G).__webglTexture,Be,sn+bn)),O.blitFramebuffer(Ke,nt,Ke+Ze,nt+ke,Je,gt,Je+Ze,gt+ke,O.DEPTH_BUFFER_BIT,O.NEAREST);k.bindFramebuffer(O.READ_FRAMEBUFFER,null),k.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||Q.has(A)){let It=Q.get(A),Rn=Q.get(G);k.bindFramebuffer(O.READ_FRAMEBUFFER,B),k.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let or=0;or<Xe;or++)ys?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.__webglTexture,K,Tt+or):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,It.__webglTexture,K),so?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rn.__webglTexture,Be,sn+or):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rn.__webglTexture,Be),K!==0?O.blitFramebuffer(Ke,nt,Ke+Ze,nt+ke,Je,gt,Je+Ze,gt+ke,O.COLOR_BUFFER_BIT,O.NEAREST):so?O.copyTexSubImage3D($e,Be,Je,gt,sn+or,Ke,nt,Ze,ke):O.copyTexSubImage2D($e,Be,Je,gt,Ke,nt,Ze,ke);k.bindFramebuffer(O.READ_FRAMEBUFFER,null),k.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else so?A.isDataTexture||A.isData3DTexture?O.texSubImage3D($e,Be,Je,gt,sn,Ze,ke,Xe,Vt,kn,Wt.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D($e,Be,Je,gt,sn,Wt.width,Wt.height,Xe,Vt,Wt.data):O.texSubImage3D($e,Be,Je,gt,sn,Ze,ke,Xe,Vt,kn,Wt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Be,Je,gt,Ze,ke,Vt,kn,Wt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Be,Je,gt,Wt.width,Wt.height,Vt,Wt.data):O.texSubImage2D(O.TEXTURE_2D,Be,Je,gt,Ze,ke,Vt,kn,Wt);k.pixelStorei(O.UNPACK_ROW_LENGTH,ri),k.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Nt),k.pixelStorei(O.UNPACK_SKIP_PIXELS,ro),k.pixelStorei(O.UNPACK_SKIP_ROWS,zn),k.pixelStorei(O.UNPACK_SKIP_IMAGES,mu),Be===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&O.generateMipmap($e),k.unbindTexture()},this.initRenderTarget=function(A){Q.get(A).__webglFramebuffer===void 0&&ce.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ce.setTextureCube(A,0):A.isData3DTexture?ce.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ce.setTexture2DArray(A,0):ce.setTexture2D(A,0),k.unbindTexture()},this.resetState=function(){W=0,z=0,J=null,k.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}});function rr(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;cu.copy(e),cu[n]=0,cu.normalize();let c=.5*o/(o+a),u=1-cu.angleTo(i)/l;return Math.sign(cu[t])===1?u*c:a/(o+a)+c+c*(1-u)}var cu,Ko,DM=_t(()=>{u0();cu=new H;Ko=class i extends zr{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,u=new H(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,m=f.length/6,x=new H,p=.5/o;for(let g=0,v=0;g<f.length;g+=3,v+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[g+0]=u.x*Math.sign(l.x)+c.x*s,f[g+1]=u.y*Math.sign(l.y)+c.y*s,f[g+2]=u.z*Math.sign(l.z)+c.z*s,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),h[v+0]=rr(x,c,"z","y",s,n),h[v+1]=1-rr(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),h[v+0]=1-rr(x,c,"z","y",s,n),h[v+1]=1-rr(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),h[v+0]=1-rr(x,c,"x","z",s,e),h[v+1]=rr(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),h[v+0]=1-rr(x,c,"x","z",s,e),h[v+1]=1-rr(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),h[v+0]=1-rr(x,c,"x","y",s,e),h[v+1]=1-rr(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),h[v+0]=rr(x,c,"x","y",s,e),h[v+1]=1-rr(x,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});function uu(i,e=Mr,t=Od,n=no,r=0){return i.moveTo(-e,r),i.lineTo(-e,t),i.bezierCurveTo(-e,t+(n-t)*.62,-e*.34,n-.85,0,n),i.bezierCurveTo(e*.34,n-.85,e,t+(n-t)*.62,e,t),i.lineTo(e,r),i.lineTo(-e,r),i}function V2(){let e=Math.round(1024*no/(Mr*2)),t=document.createElement("canvas");t.width=1024,t.height=e;let n=t.getContext("2d"),r=1024/(Mr*2);n.fillStyle="#000",n.fillRect(0,0,1024,e),n.save(),n.translate(1024/2,e),n.scale(r,-r),n.beginPath(),uu(n),n.clip(),n.scale(1/r,1/r),n.strokeStyle=n.fillStyle="#fff",n.lineCap=n.lineJoin="round";let s=(c,u,f,d,h,m=1.55)=>{for(let x=0,p=70;x<p;x++){let g=x/p,v=(x+1.2)/p,T=y=>{let w=f*Math.pow(1-y,.8)+f*.1,S=d+h*y*m*Math.PI*2;return[c+Math.cos(S)*w,u+Math.sin(S)*w]};n.lineWidth=27-9*g,n.beginPath(),n.moveTo(...T(g)),n.lineTo(...T(v)),n.stroke()}n.beginPath(),n.arc(c,u,f*.17,0,7),n.fill()},o=(c,...u)=>{n.lineWidth=c,n.beginPath(),n.moveTo(u[0],u[1]),n.bezierCurveTo(...u.slice(2)),n.stroke()},a=(c,u,f,d,h=.3)=>{n.save(),n.translate(c,u),n.rotate(d),n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(f*.3,f*h,f*.7,f*h,f,0),n.bezierCurveTo(f*.7,-f*h*.5,f*.3,-f*h*.5,0,0),n.fill(),n.restore()};for(let c of[1,-1]){n.save(),n.scale(c,1);for(let u=0;u<4;u++)n.save(),n.translate(0,u*400),s(170,130,112,Math.PI*.5,1),s(370,285,104,-Math.PI*.5,1),s(400,70,78,Math.PI,-1),s(150,335,74,0,-1),o(24,0,20,90,60,150,-10,300,20),o(24,0,210,60,250,40,330,0,400),o(22,170,242,230,262,250,220,370,181),o(22,224,335,260,390,300,410,420,400),o(20,512,180,470,170,480,100,476,60),o(20,512,380,480,350,470,320,470,280),o(18,0,210,40,190,50,150,62,130),o(18,76,335,50,330,40,300,0,290),a(282,160,92,1.1),a(262,30,70,.9),a(60,60,74,1.9),a(240,300,66,2.4),n.lineWidth=18,n.beginPath(),n.moveTo(0,95),n.bezierCurveTo(46,60,40,24,0,20),n.stroke(),n.beginPath(),n.arc(0,210,20,0,7),n.arc(0,400,26,0,7),n.fill(),n.restore();n.restore()}n.fillRect(-15,0,30,e),n.scale(r,r),n.beginPath(),uu(n),n.lineWidth=.42,n.stroke(),n.fillRect(-Mr,0,Mr*2,.5),n.restore();let l=new el(t);return l.anisotropy=8,l.generateMipmaps=!0,l}function NM(i,{reduced:e=!1}={}){let t=new Id({canvas:i,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Jc,t.toneMappingExposure=1.15;let n=new bc;n.fog=new Sc(4162181,22,105);let r=new ei(45,1,.1,400),s={value:0},o={value:ml(0)},a={value:ml(0)},l={value:ml(0)},c={value:new Le(1,1)},u=new gn(new nr(2,2),new ti({depthTest:!1,depthWrite:!1,uniforms:{time:s,uA:o,uB:a,uRes:c},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform vec3 uA,uB;uniform float time;uniform vec2 uRes;varying vec2 v;${f0}
    void main(){vec2 p=vec2(v.x*uRes.x/uRes.y,v.y);
      vec3 c=mix(uB,uA,smoothstep(.12,.86,v.y));
      float n=fbm(p*vec2(1.6,2.6)+vec2(time*.012,0.));float m=fbm(p*vec2(2.2,1.4)+n*1.6-time*.01);
      c+=vec3(.80,.32,.72)*smoothstep(.48,.86,m)*.30*smoothstep(.1,.55,v.y);
      c+=uB*smoothstep(.52,.8,n)*.22;
      vec2 g=p*46.;vec2 id=floor(g);float r=h21(id);vec2 o=fract(g)-.5-.35*(vec2(h21(id+3.),h21(id+9.))-.5);
      float tw=.55+.45*sin(time*(.6+r*2.)+r*40.);
      c+=vec3(1.,.93,.86)*smoothstep(.09*r,.0,length(o))*step(.86,r)*tw*smoothstep(.3,.75,v.y);
      c+=(h21(v*900.)-.5)*.012;gl_FragColor=vec4(c,1.);}`}));u.frustumCulled=!1,u.renderOrder=-10,n.add(u);let f=new gn(new nr(90,90),new ti({transparent:!0,depthWrite:!1,blending:cl,uniforms:{time:s,k:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time,k;${f0}
    void main(){float d=length(v);float disc=smoothstep(.305,.298,d);float t=fbm(v*7.+3.);
      vec3 c=disc*mix(vec3(.93,.80,.86),vec3(.78,.50,.72),t*.95)*.85;
      c+=vec3(.86,.42,.76)*pow(max(0.,1.-d),2.6)*.62;
      c+=vec3(1.,.8,.9)*smoothstep(.02,.0,abs(d-.40))*.10+vec3(1.,.8,.9)*smoothstep(.008,.0,abs(d-.52))*.12;
      gl_FragColor=vec4(c*k,1.);}`}));f.renderOrder=-9,n.add(f);let d=new Hc(16773610,8010850,1.9);n.add(d);let h=new Zc(16769999,2.1);h.position.set(-5,8,9),n.add(h);let m=new qc(15761368,160,40,1.8);n.add(m);let x=(k,te={})=>new Wo({color:k,roughness:.45,metalness:.05,...te}),p={ivory:x(16181725),wine:x(9379120),silk:x(12795211),teal:x(2850688),orchid:x(14712784,{emissive:9056124,emissiveIntensity:.5}),gold:x(14722634,{metalness:.75,roughness:.28}),dark:x(4657182),glass:x(9429208,{transparent:!0,opacity:.4,roughness:.1})},g=V2(),v=k=>{let te=new nr(Mr,no);te.translate(-k*Mr/2,no/2,0);let Q=te.attributes.uv;for(let ce=0;ce<Q.count;ce++)Q.setX(ce,Q.getX(ce)*.5+(k>0?.5:0));return te},T={"-1":v(-1),1:v(1)},y=[9400184,12097434,14270648,16445670].map(k=>new Wo({color:k,alphaMap:g,alphaTest:.5,side:Gi,roughness:.6})),w=uu(new Vr,Mr+1.15,Od+.35,no+1.7,-.6);w.holes.push(uu(new $s,Mr,Od,no,-.01));let S=new Vo(w,{depth:.7,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:3,curveSegments:40}),_=k=>new Vc(new nl(uu(new $s,Mr+k,Od+k*.3,no+k*1.45).getPoints(50).slice(0,-1).map(te=>qr(te.x,te.y,.8))),260,.045,6),b=_(.38),P=_(.8),C=(()=>{let k=new Vr;for(let te=0;te<16;te++){let Q=te%2?.27:.4,ce=te*Math.PI/8;k[te?"lineTo":"moveTo"](Math.cos(ce)*Q,Math.sin(ce)*Q)}return new Vo(k,{depth:.1,bevelSize:.03,bevelThickness:.03,bevelSegments:2})})(),D=(k,te)=>{let Q=new Fi;Q.position.set(k,0,te),Q.add(new gn(S,p.ivory),new gn(b,p.gold),new gn(P,p.silk));let ce=new gn(C,p.gold);return ce.position.set(0,no+.92,.78),ce.scale.setScalar(.75),Q.add(ce),Q.doors=[-1,1].map(E=>{let M=new Fi;return M.position.set(E*Mr,0,.3),y.forEach((V,ue)=>{let se=new gn(T[E],V);se.position.z=(ue-3)*.045,M.add(se)}),M.side=E,Q.add(M),M}),n.add(Q),Q},I=D(0,-4);I.open=0;let N=[0,5,-4,4,-5,0],B=N.map((k,te)=>D(k,-52-te*30)),U=(k,te,Q=0,ce=0,E=0)=>{let M=new gn(k,te);return M.position.set(Q,ce,E),M},W=(...k)=>{let te=new Fi;return te.add(...k),te},z=(k,te)=>new Vo(k,{depth:te,bevelSize:.04,bevelThickness:.04,bevelSegments:3,curveSegments:16}),J=(k,te,Q,ce)=>{let E=new Vr,M=-k/2,V=-te/2;return E.moveTo(M+Q,V),ce&&(E.lineTo(M+Q+.1,V),E.lineTo(M+Q-.1,V-.34),E.lineTo(M+Q+.5,V)),E.lineTo(M+k-Q,V),E.quadraticCurveTo(M+k,V,M+k,V+Q),E.lineTo(M+k,V+te-Q),E.quadraticCurveTo(M+k,V+te,M+k-Q,V+te),E.lineTo(M+Q,V+te),E.quadraticCurveTo(M,V+te,M,V+te-Q),E.lineTo(M,V+Q),E.quadraticCurveTo(M,V,M+Q,V),E},X=new Vr([[-.78,.5],[0,-.12],[.78,.5]].map(k=>new Le(...k))),R={env:new Ko(1.7,1.15,.16,3,.07),flap:z(X,.03),seal:new ko(.15,.15,.08,24).rotateX(Math.PI/2),bub:z(J(1.7,1.1,.4,!0),.2),dot:new Go(.11,16,12),arc:new Ho(.72,.17,14,36,Math.PI*.8),ear:new Lc(.26,.16,6,18),coin:new ko(.45,.45,.12,40).rotateX(Math.PI/2),coinRing:new Ho(.36,.03,8,40),sheet:new Ko(1.5,1.8,.1,3,.05),ball:new Go(.32,24,18),orbit:new Ho(1,.035,8,60),e:new Go(.11,14,10),book:new Ko(1.3,.28,1,3,.06),page:new zr(1.24,.18,.96),col:new ko(.12,.14,1.1,16),slab:new Ko(2.3,.2,.8,2,.05),roof:z(new Vr([[-1.2,0],[0,.65],[1.2,0]].map(k=>new Le(...k))),.6),flask:new rl([[0,0],[.55,0],[.6,.1],[.2,.85],[.2,1.2],[.26,1.25]].map(k=>new Le(...k)),28),liq:new rl([[0,.04],[.5,.04],[.53,.12],[.36,.48],[0,.48]].map(k=>new Le(...k)),28)},he=(()=>{let k=document.createElement("canvas");k.width=300,k.height=360;let te=k.getContext("2d");te.fillStyle="#fbf3ea",te.fillRect(0,0,300,360),te.fillStyle="#2b7f80",te.fillRect(0,0,300,52);for(let ce=0;ce<7;ce++)for(let E=0;E<3;E++)te.fillStyle=(ce+E)%4===0?"#c33d4b":ce===6?"#e07fd0":"#c9b4ae",te.fillRect(20+E*92,74+ce*40,40+(ce*7+E*13)%32,12);te.strokeStyle="#d9c8c0";for(let ce=1;ce<8;ce++)te.beginPath(),te.moveTo(0,60+ce*40),te.lineTo(300,60+ce*40),te.stroke();let Q=new el(k);return Q.colorSpace=jn,Q})(),Te=new Wo({map:he,roughness:.6}),ee={mail:()=>W(U(R.env,p.ivory),U(R.flap,p.silk,0,0,.07),U(R.seal,p.gold,0,-.02,.16)),chat:(k=p.orchid)=>W(U(R.bub,k),...[-.4,0,.4].map(te=>U(R.dot,p.ivory,te,0,.26))),phone:()=>{let k=U(R.arc,p.silk);k.rotation.z=Math.PI*.1;let te=U(R.ear,p.wine,-.68,.1),Q=U(R.ear,p.wine,.68,.1);return W(k,te,Q)},coin:()=>W(U(R.coin,p.gold),U(R.coinRing,p.ivory,0,0,.07)),sheet:()=>W(U(R.sheet,p.ivory),U(new nr(1.36,1.64),Te,0,0,.056)),atom:()=>{let k=W(U(R.ball,p.silk));return[0,1,2].forEach(te=>{let Q=W(U(R.orbit,p.gold),U(R.e,p.orchid,1,0,0));Q.rotation.set(1.2,te*1.05,te*1.05),k.add(Q)}),k},books:()=>{let k=[p.wine,p.teal,p.orchid].map((te,Q)=>{let ce=W(U(R.book,te),U(R.page,p.ivory,.05,0,.04));return ce.position.y=Q*.3,ce.rotation.y=Q*.3-.3,ce});return W(...k)},flask:()=>W(U(R.liq,p.orchid),U(R.flask,p.glass)),bank:()=>W(U(R.slab,p.ivory,0,-.65),U(R.slab,p.ivory,0,.6),U(R.roof,p.silk,0,.72,-.3),...[-.85,-.28,.28,.85].map(k=>U(R.col,p.ivory,k,0,.1)))},Z=[],ge=(k,te,Q,ce,E,M=1,V=null)=>{let ue=te();return ue.position.set(Q,ce,E),ue.scale.setScalar(M),ue.u={p:qr(Q,ce,E),s:M,ph:Math.random()*6.3,ry:(Math.random()-.5)*.5,home:V},k.add(ue),Z.push(ue),ue},we=()=>ee.chat(p.teal),Me=()=>ee.chat(p.silk);[[[ee.bank,0,4.6,3,1.35],[ee.mail,-2.7,7.4,2,.9],[ee.phone,2.8,7,2.4,.85],[ee.mail,2.9,2.6,3,.75],[ee.coin,-2.9,3,3,.85]],[[ee.chat,-.9,6,3,1.35],[we,1.4,4.1,3.4,1.25],[Me,-2.6,2.7,2.6,.8],[ee.chat,2.9,7.4,2,.75],[we,-3,8,1.6,.65]],[[ee.phone,0,5,3.2,1.6],[ee.phone,-2.9,7.6,2,.7],[Me,2.8,7.4,2,.7],[ee.phone,2.8,2.7,2.6,.75]],[[ee.sheet,-.2,5,3,1.35],[ee.coin,2.5,6.8,2.6,1],[ee.coin,2.9,3.4,3,.8],[ee.coin,-2.7,3,3,.9],[ee.sheet,-2.9,7.6,1.8,.7]],[[ee.atom,0,6,3,1.4],[ee.books,.4,2.5,3.4,1.15],[ee.flask,-2.5,3,3,1.1],[ee.flask,2.8,7,2,.8]],[[ee.bank,0,4.8,3,1.55],[ee.coin,-2.7,6.9,2.4,1],[ee.coin,2.7,7.1,2.6,.85],[ee.coin,2.6,2.9,3,1],[ee.coin,-2.5,2.8,3.2,.7]]].forEach((k,te)=>k.forEach(([Q,ce,E,M,V])=>ge(B[te],Q,ce,E,M,V,B[te])));let Ne=new Fi;n.add(Ne),[[ee.mail,-8.2,8.9,0,.8],[ee.chat,6.6,9.3,0,.75],[ee.phone,-7.6,1.5,1,.65],[ee.sheet,5.9,1.9,2,.55],[ee.mail,8.8,6.6,-2,.7],[we,-12.5,5,-4,.9]].forEach(k=>ge(Ne,...k));let tt=new Fi;n.add(tt),[[ee.mail,-9,7,-232],[ee.chat,9,6,-236],[ee.mail,7,2,-250],[ee.phone,-8,3,-252],[we,8,8,-266],[ee.mail,10,4,-272]].forEach(k=>ge(tt,...k,.9));let Ue=new gn(new nr(1,1,1800,28),new ti({side:Gi,transparent:!0,uniforms:{time:s,uB:a},vertexShader:`uniform float time;varying vec2 v;varying vec3 vp,vn;
    vec3 P(float z,float w){
      vec3 c=vec3(7.5*sin(z*.075+.4)+1.5*sin(z*.21+time*.25),.9+1.7*sin(z*.11+1.)+.4*sin(z*.33+time*.5),z);
      float a=z*.16+time*.12+sin(z*.3+time*.4)*.5;
      c+=vec3(cos(a),sin(a),0.)*w*2.6;c.y+=.2*sin(w*13.+z*.9+time*.9);c.x+=.16*sin(w*9.-z*1.1+time*.6);
      c.y+=.05*sin(w*31.+z*.35);return c;}
    void main(){v=uv;float z=mix(4.,-300.,uv.x),w=uv.y-.5;vec3 c=P(z,w);
      vn=normalMatrix*normalize(cross(P(z+.05,w)-c,P(z,w+.02)-c));
      vec4 m=modelViewMatrix*vec4(c,1.);vp=m.xyz;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 uB;varying vec2 v;varying vec3 vp,vn;
    void main(){vec3 n=normalize(vn);float l=abs(n.z);float s=pow(abs(dot(n,normalize(vec3(-.5,.7,.6)))),6.);
      vec3 c=mix(vec3(.34,.05,.12),vec3(.76,.21,.28),l);c+=vec3(1.,.62,.60)*s*.5;
      float f=smoothstep(22.,95.,-vp.z);c=mix(c,uB,f);
      float e=smoothstep(0.,.03,v.y)*smoothstep(1.,.97,v.y);gl_FragColor=vec4(c,.94*e*(1.-f*.7)*smoothstep(3.,8.,-vp.z));}`}));Ue.frustumCulled=!1,n.add(Ue);let Fe=new gn(new nr(260,200).rotateX(-Math.PI/2),new ti({transparent:!0,depthWrite:!1,uniforms:{time:s,uB:a,uC:l},vertexShader:"varying vec3 w;varying float d;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;vec4 m=viewMatrix*p;d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 uB,uC;uniform float time;varying vec3 w;varying float d;${f0}
    void main(){vec2 p=w.xz*.16;float n=fbm(p+vec2(time*.05,time*.02)+fbm(p*1.7-time*.03));
      vec3 c=mix(uB,uC,smoothstep(.35,.8,n));float a=smoothstep(.22,.62,n)*.85+.12;
      a*=smoothstep(2.,12.,d);c=mix(c,uB,smoothstep(30.,95.,d));gl_FragColor=vec4(c,a*smoothstep(100.,62.,d));}`}));Fe.position.y=-.1,n.add(Fe);let _e=900,$=new Float32Array(_e*3),de=new Float32Array(_e);for(let k=0;k<_e;k++)$.set([(Math.random()-.5)*34,Math.random()*14,8-Math.random()*300],k*3),de[k]=Math.random();let ae=new Ln;ae.setAttribute("position",new Bi($,3)),ae.setAttribute("sd",new Bi(de,1));let F={value:1},pe=new Cc(ae,new ti({transparent:!0,depthWrite:!1,blending:cl,uniforms:{time:s,uPx:F},vertexShader:"attribute float sd;uniform float time,uPx;varying float a;void main(){vec3 p=position;p.y+=sin(time*.3+sd*30.)*.7;p.x+=cos(time*.2+sd*50.)*.6;vec4 m=modelViewMatrix*vec4(p,1.);a=(.35+.65*abs(sin(time*(.4+sd)+sd*20.)))*smoothstep(60.,20.,-m.z)*smoothstep(1.,4.,-m.z);gl_PointSize=uPx*(40.+70.*sd)/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.82,.72)*pow(max(0.,1.-d*2.),2.4)*a,1.);}"}));pe.frustumCulled=!1,n.add(pe);let ze,Se=!0,De=()=>{let k=innerWidth,te=innerHeight,Q=k/te;Se=k>=900&&Q>1.05,t.setPixelRatio(Math.min(devicePixelRatio,k<800?1.5:1.75)),t.setSize(k,te,!1),r.aspect=Q,r.updateProjectionMatrix(),c.value.set(k,te),F.value=te/900*t.getPixelRatio();let ce=Se?Math.min(4.7,Q*2.7):0,E=Se?15.5:25,M=Se?5.4:1.4,V=[qr(0,Se?5.2:8.2,Se?12.5:19),qr(0,4.6,-3),qr(0,5,-18)];B.forEach(se=>{let{x:be,z:Ce}=se.position;V.push(qr(be-ce,M,Ce+E),qr(be,4.6,Ce))});let ue=B[5].position.z;V.push(qr(0,5,ue-14),qr(0,5.4,ue-28),qr(0,5,ue-42)),ze=V},qe=new H,We=(k,te,Q,ce,E)=>.5*(2*te+(Q-k)*E+(2*k-5*te+4*Q-ce)*E*E+(3*te-k-3*Q+ce)*E*E*E),O=k=>{let te;if(k<=-1)te=(k+2)*2;else if(k<=0)te=2+pl(k,-1,0);else if(k<=6){let be=Math.min(5,Math.floor(k));te=3+2*(be+pl(k-be,.2,.86))}else te=9+k;te=h0(te,0,ze.length-1.0001);let Q=Math.floor(te),ce=te-Q,E=be=>ze[h0(be,0,ze.length-1)],[M,V,ue,se]=[E(Q-1),E(Q),E(Q+1),E(Q+2)];return qe.set(We(M.x,V.x,ue.x,se.x,ce),We(M.y,V.y,ue.y,se.y,ce),V.z+(ue.z-V.z)*ce)},Pe={T:-2,target:-2,mx:0,my:0,px:0,py:0},Oe=k=>{let te=0;for(;te<Nd.length-2&&k>Nd[te+1].t;)te++;let Q=Nd[te],ce=Nd[te+1],E=h0((k-Q.t)/(ce.t-Q.t),0,1);o.value.copy(Q.a).lerp(ce.a,E),a.value.copy(Q.b).lerp(ce.b,E),l.value.copy(Q.c).lerp(ce.c,E),n.fog.color.setRGB(a.value.r,a.value.g,a.value.b,jn)};function He(k){e||(s.value+=k),Pe.T+=(Pe.target-Pe.T)*(e?1:1-Math.exp(-k*5)),Pe.px+=(Pe.mx-Pe.px)*.05,Pe.py+=(Pe.my-Pe.py)*.05;let te=O(Pe.T),Q=s.value;Oe(Pe.T),r.position.set(te.x+Pe.px*.45,te.y-Pe.py*.3,te.z),r.rotation.set(Pe.py*.012,-Pe.px*.022,0),f.position.set(r.position.x*.8+(Se?34*pl(Pe.T,7.1,7.9):0),11,r.position.z-110),f.material.uniforms.k.value=1-(Se?.3:.75)*pl(Pe.T,5.5,6.3),Fe.position.z=r.position.z-60,Fe.position.x=r.position.x,m.position.set(r.position.x+3,6,r.position.z-(Se?20:31)),[I,...B].forEach(ce=>{let E=r.position.z-ce.position.z;if(ce.visible=E>-2&&E<100,!ce.visible)return;let M=ce===I?ce.open:.1+.9*(1-pl(E,5,Se?13.5:20));ce.o=M,ce.doors.forEach(V=>{V.rotation.y=-V.side*M*1.62})});for(let ce of Z){let E=ce.u,M=E.home?pl(E.home.o??0,.12,.8):0,V=1+M*1.6;ce.position.set(E.p.x*V+(M&&Math.abs(E.p.x)<1.5?M*7*(E.p.y>4.5?1:-1):0),E.p.y+Math.sin(Q*.8+E.ph)*.2,E.p.z),ce.rotation.set(Math.sin(Q*.5+E.ph)*.12,E.ry+Math.sin(Q*.45+E.ph)*.4,Math.sin(Q*.6+E.ph)*.1),ce.scale.setScalar(E.s*(1-M*.5))}t.render(n,r)}return De(),addEventListener("resize",De),{state:Pe,render:He,heroGate:I,renderer:t}}var qr,ml,pl,h0,Nd,f0,Mr,Od,no,OM=_t(()=>{u0();DM();qr=(i,e,t)=>new H(i,e,t),ml=i=>new lt().setHex(i,Fo),pl=wd.smoothstep,h0=wd.clamp,Nd=[[-2,665650,4162181,10470596],[0,1058365,6122140,11774159],[2.5,2561336,10504838,14722246],[5,3411490,10238796,13666954],[8,4132908,11027274,14454144]].map(([i,e,t,n])=>({t:i,a:ml(e),b:ml(t),c:ml(n)})),f0=`
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}`,Mr=3.5,Od=5.6,no=10.4});var d0,UM=_t(()=>{d0=`<svg class="roaa" viewBox="0 0 900 860" role="img" aria-label="Illustration of Roaa in a burgundy hijab and headset, working at her laptop" xmlns="http://www.w3.org/2000/svg">\r
<defs>\r
  <radialGradient id="gSkin" cx=".42" cy=".42" r=".68"><stop offset="0" stop-color="#fbd6b6"/><stop offset=".55" stop-color="#efbd98"/><stop offset="1" stop-color="#cf8d6a"/></radialGradient>\r
  <linearGradient id="gNeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9654a"/><stop offset="1" stop-color="#d99a76"/></linearGradient>\r
  <linearGradient id="gHood" x1=".1" y1="0" x2=".95" y2="1"><stop offset="0" stop-color="#c94a4d"/><stop offset=".45" stop-color="#a62c39"/><stop offset="1" stop-color="#741a2a"/></linearGradient>\r
  <linearGradient id="gDrape" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stop-color="#8e2331"/><stop offset=".5" stop-color="#c4454b"/><stop offset="1" stop-color="#8a2030"/></linearGradient>\r
  <linearGradient id="gTail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a1f2f"/><stop offset=".45" stop-color="#c64a50"/><stop offset="1" stop-color="#7a1b2b"/></linearGradient>\r
  <linearGradient id="gDress" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c2430"/><stop offset=".55" stop-color="#571420"/><stop offset="1" stop-color="#360a15"/></linearGradient>\r
  <linearGradient id="gSleeve" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#822734"/><stop offset=".6" stop-color="#5f1723"/><stop offset="1" stop-color="#420d18"/></linearGradient>\r
  <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9b0"/><stop offset=".5" stop-color="#dca650"/><stop offset="1" stop-color="#9c6424"/></linearGradient>\r
  <linearGradient id="gSet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf3"/><stop offset=".6" stop-color="#e6d8cc"/><stop offset="1" stop-color="#b39d98"/></linearGradient>\r
  <linearGradient id="gLid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6ece3"/><stop offset=".5" stop-color="#d9c8c2"/><stop offset="1" stop-color="#a28f97"/></linearGradient>\r
  <linearGradient id="gDesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8ef"/><stop offset="1" stop-color="#d8c6bd"/></linearGradient>\r
  <linearGradient id="gLips" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9484f"/><stop offset="1" stop-color="#e8817c"/></linearGradient>\r
  <radialGradient id="gIris" cx=".5" cy=".6" r=".55"><stop offset="0" stop-color="#7a4a2c"/><stop offset=".7" stop-color="#3a1d12"/><stop offset="1" stop-color="#1c0c08"/></radialGradient>\r
  <radialGradient id="gBlush"><stop offset="0" stop-color="#e2685f" stop-opacity=".55"/><stop offset="1" stop-color="#e2685f" stop-opacity="0"/></radialGradient>\r
  <radialGradient id="gGlow"><stop offset="0" stop-color="#ffd9ee" stop-opacity=".9"/><stop offset="1" stop-color="#e277cf" stop-opacity="0"/></radialGradient>\r
  <pattern id="lace" width="78" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">\r
    <g fill="none" stroke="#d9707a" stroke-width="1.3" opacity=".55" stroke-linecap="round">\r
      <g id="fl"><path d="M20 20c-7-9 3-16 4-6 7-7 13 3 4 6 9 3 3 13-4 6-1 10-11 3-4-6z" fill="#b24552" fill-opacity=".35"/><circle cx="23" cy="21" r="1.6"/></g>\r
      <path d="M30 27c12 6 16 14 14 26M38 33c6-4 11-3 14 1-5 4-10 4-14-1M43 43c-7-2-11 1-13 6 6 2 11 0 13-6"/>\r
      <path d="M58 52c-6-7 3-12 3-4 6-5 10 3 3 5 7 3 2 10-3 4-1 8-9 2-3-5zM62 45c2-12 6-20 14-24M66 33c-5-3-6-8-4-13 5 3 6 8 4 13"/>\r
    </g>\r
  </pattern>\r
  <clipPath id="cEyeL"><path d="M-77-4C-66-23-40-25-25-3-38 9-64 10-77-4Z"/></clipPath>\r
  <clipPath id="cEyeR"><path d="M20-4C34-26 62-24 74-6 62 9 34 10 20-4Z"/></clipPath>\r
  <clipPath id="cMouth"><path d="M-46 66C-28 71 12 71 38 60 32 84 14 96-6 96-26 96-40 84-46 66Z"/></clipPath>\r
  <clipPath id="cPerson"><path d="M-200-200H1100V786H-200Z"/></clipPath>\r
  <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>\r
  <filter id="soft4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>\r
</defs>\r
\r
<g id="r-person" clip-path="url(#cPerson)">\r
  <!-- scarf tail behind the shoulder -->\r
  <path id="r-tail" d="M585 486C660 497 712 540 724 620 734 690 726 748 742 812L650 812C668 700 640 600 560 545Z" fill="url(#gTail)"/>\r
  <g fill="none" stroke-linecap="round"><path d="M640 515C690 560 698 640 700 790M618 520C668 570 676 660 676 780" stroke="#6b1524" stroke-width="4" opacity=".55"/><path d="M660 520C708 570 712 650 720 790" stroke="#ea8a86" stroke-width="3" opacity=".5"/></g>\r
\r
  <!-- torso -->\r
  <g id="r-body">\r
    <path id="bd" d="M450 462C388 466 332 484 296 512 252 548 246 640 262 800L648 800C658 640 652 548 610 512 570 484 512 466 450 462Z" fill="url(#gDress)"/>\r
    <path d="M450 462C388 466 332 484 296 512 252 548 246 640 262 800L648 800C658 640 652 548 610 512 570 484 512 466 450 462Z" fill="url(#lace)"/>\r
    <path d="M330 640C340 700 338 750 330 800M585 640C574 700 578 750 586 800" stroke="#2a0710" stroke-width="10" opacity=".45" fill="none" filter="url(#soft4)"/>\r
  </g>\r
\r
  <!-- viewer-right arm, resting on the mouse -->\r
  <g id="r-armR">\r
    <path d="M602 512C650 530 676 590 690 650 700 700 690 742 662 760L596 764C580 748 584 716 604 700 606 640 580 570 602 512Z" fill="url(#gSleeve)"/>\r
    <path d="M602 512C650 530 676 590 690 650 700 700 690 742 662 760L596 764C580 748 584 716 604 700 606 640 580 570 602 512Z" fill="url(#lace)"/>\r
    <path d="M612 700C630 690 650 684 668 690M608 640C622 660 640 668 660 664" stroke="#2f0811" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>\r
  </g>\r
\r
  <!-- neck + inner scarf -->\r
  <path d="M345 330C335 420 350 480 400 512L520 512C566 480 566 400 556 330Z" fill="#5e1322"/>\r
  <path d="M398 380C402 430 396 460 384 492L516 496C500 460 496 420 500 370Z" fill="url(#gNeck)"/>\r
\r
  <!-- wrapped scarf -->\r
  <g id="r-drape">\r
    <path d="M338 372C322 430 318 476 336 508 372 560 470 566 548 560 610 556 660 566 706 606 700 548 660 506 604 486 560 470 556 420 562 356 540 420 512 458 470 474 420 462 372 432 338 372Z" fill="url(#gDrape)"/>\r
    <path d="M562 350C556 410 520 462 456 482 410 496 366 494 330 478 326 500 336 520 356 530 430 540 520 520 590 484 566 450 562 400 562 350Z" fill="url(#gHood)"/>\r
    <g fill="none" stroke-linecap="round">\r
      <path d="M344 420C370 462 410 482 452 484M340 448C362 480 396 500 440 502M560 420C540 470 480 506 370 516M574 462C530 500 470 520 384 526" stroke="#681422" stroke-width="4.5" opacity=".6"/>\r
      <path d="M352 500C420 512 500 492 556 440M400 540C480 552 570 536 650 556M470 548C560 546 620 548 680 580" stroke="#f09a92" stroke-width="3" opacity=".45"/>\r
      <path d="M380 548C470 566 560 542 640 546M600 500C640 514 672 540 692 572" stroke="#681422" stroke-width="4" opacity=".5"/>\r
    </g>\r
  </g>\r
\r
  <!-- head -->\r
  <g id="r-headPivot"><g id="r-head" transform="translate(446 268) rotate(-7)">\r
    <path d="M0-184C-88-184-136-122-134-30-132 50-122 112-84 150L92 150C128 108 140 44 138-30 136-124 88-184 0-184Z" fill="#571120"/>\r
    <!-- face -->\r
    <path id="r-face" d="M-98-34C-99 18-90 58-64 94-44 122-20 137 0 137 26 137 54 120 76 92 98 60 103 14 101-34 98-100 58-146 2-146-54-146-95-100-98-34Z" fill="url(#gSkin)"/>\r
    <path d="M76 92C98 60 103 14 101-34 99-70 88-100 70-120 84-60 84 10 58 60 40 96 16 118-20 130-8 137 6 138 14 136 40 130 60 114 76 92Z" fill="#b8694c" opacity=".28" filter="url(#soft4)"/>\r
    <ellipse cx="-62" cy="42" rx="34" ry="25" fill="url(#gBlush)"/><ellipse cx="62" cy="42" rx="36" ry="26" fill="url(#gBlush)"/>\r
    <!-- hair at the parting -->\r
    <path d="M-100-62C-86-112-50-132-8-135 40-134 84-112 100-58 104-120 60-170 0-170-60-170-108-120-100-62Z" fill="#1c0f12"/>\r
    <path d="M-8-135C-34-128-66-114-88-82M-6-138C-40-138-70-124-92-96M-4-136C32-130 66-112 88-78M-4-140C36-138 74-122 94-90" stroke="#51302c" stroke-width="2" fill="none" opacity=".8"/>\r
    <!-- brows -->\r
    <g id="r-brows" fill="#21120f">\r
      <path id="r-browL" d="M-87-33C-77-52-54-58-26-49-22-46-23-39-28-38-48-46-68-45-87-33Z"/>\r
      <path id="r-browR" d="M20-49C42-62 70-58 89-35 70-47 46-47 24-38 18-39 17-45 20-49Z"/>\r
    </g>\r
    <!-- eyes -->\r
    <g id="r-eyeL">\r
      <path d="M-77-4C-66-23-40-25-25-3-38 9-64 10-77-4Z" fill="#fffaf6"/>\r
      <g clip-path="url(#cEyeL)"><g class="iris"><circle cx="-50" cy="-7" r="15" fill="url(#gIris)"/><circle cx="-50" cy="-7" r="6.5" fill="#0d0504"/><circle cx="-45" cy="-13" r="4.6" fill="#fff"/><circle cx="-55" cy="-1" r="2" fill="#fff" opacity=".7"/></g><path d="M-80-6C-66-25-40-26-22-4L-22-1C-40-19-64-18-80-1Z" fill="#6b3527" opacity=".4"/></g>\r
      <path d="M-90-15C-84-10-80-8-77-5-65-21-41-23-25-3-38-28-68-32-81-13Z" fill="#160a09"/>\r
      <path d="M-78-20C-66-34-42-34-28-18" stroke="#8d4a38" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>\r
      <path d="M-70 5C-58 11-40 9-28 0" stroke="#8d4a38" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>\r
    </g>\r
    <g id="r-eyeR">\r
      <path d="M20-4C34-26 62-24 74-6 62 9 34 10 20-4Z" fill="#fffaf6"/>\r
      <g clip-path="url(#cEyeR)"><g class="iris"><circle cx="46" cy="-8" r="15" fill="url(#gIris)"/><circle cx="46" cy="-8" r="6.5" fill="#0d0504"/><circle cx="51" cy="-14" r="4.6" fill="#fff"/><circle cx="41" cy="-2" r="2" fill="#fff" opacity=".7"/></g><path d="M18-4C34-28 64-26 78-6L78-1C62-20 36-20 18 0Z" fill="#6b3527" opacity=".4"/></g>\r
      <path d="M92-19C85-13 79-9 74-6 60-22 35-24 20-3 34-31 66-32 80-15Z" fill="#160a09"/>\r
      <path d="M24-20C38-35 62-35 76-22" stroke="#8d4a38" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>\r
      <path d="M26 1C38 10 56 10 68 3" stroke="#8d4a38" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>\r
    </g>\r
    <!-- nose -->\r
    <path d="M-12-20C-15 4-22 22-25 34" stroke="#c98463" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>\r
    <path d="M-24 38C-20 45-12 43-6 47 0 43 9 45 13 37" stroke="#9c5138" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>\r
    <path d="M-7-12C-8 8-9 22-8 32" stroke="#fff0dd" stroke-width="7" fill="none" stroke-linecap="round" opacity=".5" filter="url(#soft4)"/>\r
    <!-- mouth -->\r
    <g transform="translate(-4 74) scale(.88) translate(4 -74)"><g id="r-mouth">\r
      <path d="M-46 66C-28 71 12 71 38 60 32 84 14 96-6 96-26 96-40 84-46 66Z" fill="#5c1a20"/>\r
      <g clip-path="url(#cMouth)"><path d="M-46 62L40 56 32 76C10 85-22 85-39 78Z" fill="#fffdf8"/></g>\r
      <path d="M-52 63C-34 60-20 56-12 55-7 58-2 58 3 54 14 55 28 57 43 56 24 70-24 74-52 63Z" fill="url(#gLips)"/>\r
      <path d="M-43 74C-22 89 14 89 34 71 28 94 12 106-6 106-26 106-38 94-43 74Z" fill="url(#gLips)"/>\r
      <path d="M-18 97C-8 100 4 99 13 94" stroke="#ffd1c6" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>\r
    </g></g>\r
    <path d="M-56 56C-55 61-53 65-50 67M47 51C46 57 44 60 41 62" stroke="#b06a4e" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>\r
    <path d="M-14 119C-6 123 6 122 12 118" stroke="#b97355" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".5"/>\r
\r
    <!-- hood: outer silhouette minus face opening -->\r
    <path fill-rule="evenodd" fill="url(#gHood)" d="M4-192C-86-194-142-128-140-34-138 44-140 96-112 146-82 196-26 216 30 210 84 204 122 184 138 138 146 90 146 40 144-32 142-130 92-190 4-192ZM-6-150C-52-146-88-112-94-52-98 10-92 74-52 122-30 146-8 160 10 164 44 146 82 104 94 52 104 6 102-50 88-90 70-128 34-150-6-150Z"/>\r
    <g fill="none" stroke-linecap="round">\r
      <path d="M-6-150C-52-146-88-112-94-52-98 10-92 74-52 122-30 146-8 160 10 164" stroke="#5a1020" stroke-width="5" opacity=".55"/>\r
      <path d="M-6-150C34-150 70-128 88-90 102-50 104 6 94 52 82 104 44 146 10 164" stroke="#5a1020" stroke-width="6" opacity=".6"/>\r
      <path d="M-104-90C-116-30-112 50-84 118M-120-70C-128 0-122 80-96 150M108-96C128-40 124 50 82 122M122-70C138 0 130 80 92 148M30-172C80-158 112-120 122-76" stroke="#5f1121" stroke-width="4" opacity=".5"/>\r
      <path d="M-20-176C-78-168-116-124-124-60M-110-20C-112 40-102 92-82 134M60-164C104-136 126-90 130-34M112 10C110 60 92 106 62 142" stroke="#f3a199" stroke-width="3" opacity=".5"/>\r
    </g>\r
    <g fill="none" stroke-linecap="round"><path d="M-92 128C-50 176 10 192 70 176M-70 160C-30 194 40 204 100 172M112 110C96 150 60 178 20 186" stroke="#5f1121" stroke-width="4" opacity=".5"/><path d="M-62 146C-20 178 40 184 92 150" stroke="#f3a199" stroke-width="3" opacity=".5"/></g><circle cx="66" cy="-140" r="3" fill="#ffd8d0"/>\r
\r
    <!-- headset -->\r
    <g id="r-headset">\r
      <path d="M-133-12C-150-124-88-199 4-199 96-199 156-122 139-12" fill="none" stroke="#8f7780" stroke-width="19" stroke-linecap="round"/>\r
      <path d="M-133-14C-150-124-88-201 4-201 96-201 156-124 139-14" fill="none" stroke="url(#gSet)" stroke-width="13" stroke-linecap="round"/>\r
      <path d="M-56-187C-18-204 34-204 66-185" fill="none" stroke="#c2485a" stroke-width="13" stroke-linecap="round" opacity=".9"/>\r
      <g id="r-cupL"><rect x="-162" y="-44" width="46" height="88" rx="22" fill="#47101e"/><rect x="-170" y="-38" width="38" height="76" rx="18" fill="url(#gSet)"/><circle cx="-151" cy="0" r="10" fill="none" stroke="#c2485a" stroke-width="4"/><circle id="r-led" cx="-151" cy="0" r="4" fill="#f19be2"/></g>\r
      <g><rect x="120" y="-44" width="46" height="88" rx="22" fill="#47101e"/><rect x="138" y="-38" width="38" height="76" rx="18" fill="url(#gSet)"/><circle cx="157" cy="0" r="10" fill="none" stroke="#c2485a" stroke-width="4"/></g>\r
      <path d="M-150 34C-150 86-122 112-78 108" fill="none" stroke="#7d6670" stroke-width="8" stroke-linecap="round"/>\r
      <path d="M-151 33C-151 84-122 110-78 106" fill="none" stroke="#f4e9e0" stroke-width="4" stroke-linecap="round"/>\r
      <rect x="-86" y="95" width="32" height="20" rx="10" fill="#3a0f1b" transform="rotate(-8 -70 105)"/>\r
      <circle id="r-mic" cx="-64" cy="103" r="3" fill="#f19be2"/>\r
    </g>\r
  </g></g>\r
\r
  <!-- viewer-left upper arm -->\r
  <path d="M300 510C252 530 226 600 210 670 200 716 212 756 246 764L306 760C322 740 316 720 310 700 316 640 330 570 300 510Z" fill="url(#gSleeve)"/>\r
  <path d="M300 510C252 530 226 600 210 670 200 716 212 756 246 764L306 760C322 740 316 720 310 700 316 640 330 570 300 510Z" fill="url(#lace)"/>\r
  <path d="M306 560C302 610 296 650 286 690" stroke="#2f0811" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>\r
\r
  <!-- forearm: drawn pointing up from the elbow, rotated by script -->\r
  <g transform="translate(258 722)"><g id="r-forearm">\r
    <g id="r-hand" stroke-linecap="round" stroke-linejoin="round">\r
      <path d="M-24-176C-26-206-30-222-26-244L30-248C36-222 26-202 26-176Z" fill="#e7b08a"/>\r
      <g fill="none" stroke="#b26c4e" stroke-width="22"><path d="M-14-240C-18-262-12-284 6-300"/><path d="M0-244C0-268 8-290 26-302"/><path d="M14-242C16-264 26-282 42-290"/><path d="M24-234C28-250 38-264 52-270"/></g>\r
      <g fill="none" stroke="#f2c19c" stroke-width="18"><path d="M24-234C28-250 38-264 52-270"/><path d="M14-242C16-264 26-282 42-290"/><path d="M0-244C0-268 8-290 26-302"/><path d="M-14-240C-18-262-12-284 6-300"/></g>\r
      <path d="M-26-244C-28-222-20-204-14-196 6-190 26-204 32-236 14-232-8-234-26-244Z" fill="#f2c19c"/>\r
      <path d="M22-206C38-214 50-228 56-242" fill="none" stroke="#b26c4e" stroke-width="21"/><path d="M20-206C38-214 50-228 56-242" fill="none" stroke="#f5c8a5" stroke-width="17"/>\r
      <g fill="#7d1729"><ellipse cx="9" cy="-303" rx="5" ry="7.5" transform="rotate(48 9 -303)"/><ellipse cx="29" cy="-305" rx="5" ry="7.5" transform="rotate(56 29 -305)"/><ellipse cx="45" cy="-292" rx="5" ry="7.5" transform="rotate(62 45 -292)"/><ellipse cx="55" cy="-271" rx="4.5" ry="7" transform="rotate(66 55 -271)"/></g>\r
      <g fill="none" stroke="#dca650" stroke-width="4.5"><path d="M-9-261C-4-257 3-257 8-261"/><path d="M-9-253C-4-249 3-249 8-253"/><path d="M8-266C12-262 17-262 21-265"/></g>\r
      <circle cx="0" cy="-258" r="2.6" fill="#fff8e0"/>\r
    </g>\r
    <path d="M-44 6C-52-60-56-120-52-186-30-176 20-174 48-188 46-120 48-60 46 10 30 40-26 40-44 6Z" fill="url(#gSleeve)"/>\r
    <path d="M-44 6C-52-60-56-120-52-186-30-176 20-174 48-188 46-120 48-60 46 10 30 40-26 40-44 6Z" fill="url(#lace)"/>\r
    <path d="M-52-186C-30-176 20-174 48-188 46-180 47-174 47-168 22-158-30-160-53-168Z" fill="#8f2d3b"/>\r
    <path d="M-50-172l6 8 6-6 6 8 6-7 7 8 7-7 7 8 7-8 7 7 7-8 7 6 7-8 6 6 5-8" fill="none" stroke="#d9707a" stroke-width="2"/>\r
    <path d="M-20-150C-24-90-20-40-10 0M22-150C24-100 22-60 26-20" stroke="#2f0811" stroke-width="4" fill="none" opacity=".45" stroke-linecap="round"/>\r
  </g></g>\r
</g>\r
\r
<!-- desk and laptop -->\r
<g id="r-desk">\r
  <ellipse cx="450" cy="840" rx="330" ry="16" fill="#0a1f26" opacity=".35" filter="url(#soft)"/>\r
  <path d="M70 752H830C846 752 856 762 856 774V778C856 790 846 798 830 798H70C54 798 44 790 44 778V774C44 762 54 752 70 752Z" fill="url(#gDesk)"/>\r
  <path d="M44 776C44 790 54 798 70 798H830C846 798 856 790 856 776Z" fill="#b89f9b"/>\r
  <path d="M100 787H800" stroke="#8e2331" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round" opacity=".6"/>\r
  <!-- mouse + hand -->\r
  <g id="r-mouse">\r
    <ellipse cx="626" cy="757" rx="46" ry="7" fill="#7d666a" opacity=".5"/>\r
    <path d="M590 756C588 734 606 722 628 722 648 722 660 736 660 756Z" fill="#f0c09b"/>\r
    <path d="M592 756C592 738 598 728 608 724M610 756C608 740 612 730 620 723M628 756C626 742 628 732 634 723" stroke="#b26c4e" stroke-width="2.5" fill="none" stroke-linecap="round"/>\r
    <path d="M578 757C578 744 588 740 602 742 612 744 614 757 614 757Z" fill="#fdf6ee"/>\r
    <path d="M616 742C617 737 623 737 624 742" stroke="url(#gGold)" stroke-width="4" fill="none"/>\r
    <path d="M636 716C660 712 690 720 692 744 690 756 676 760 654 760 646 746 646 730 636 716Z" fill="#6d1c29"/>\r
  </g>\r
  <!-- laptop -->\r
  <ellipse id="r-screenGlow" cx="450" cy="640" rx="210" ry="110" fill="url(#gGlow)" opacity=".28"/>\r
  <path d="M306 612C306 600 314 594 326 594H556C568 594 576 600 576 612L584 744H298Z" fill="url(#gLid)"/>\r
  <path d="M314 612C314 604 319 601 327 601H555C563 601 568 604 568 612L575 736H307Z" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>\r
  <g id="r-logo" fill="none" stroke="#8e2331" stroke-width="4" stroke-linejoin="round"><path d="M419 646h44v44h-44z"/><path d="M441 637l31 31-31 31-31-31z"/><circle cx="441" cy="668" r="9" fill="#e277cf" stroke="none"/></g>\r
  <path d="M286 742H596C600 742 602 746 600 750 598 756 592 758 584 758H298C290 758 284 756 282 750 280 746 282 742 286 742Z" fill="#cbb8b4"/>\r
  <path d="M410 742H472C470 748 466 749 460 749H422C416 749 412 748 410 742Z" fill="#92797d"/>\r
  <!-- tea glass -->\r
  <g transform="translate(142 672)"><path d="M6 14H54L48 78C47 82 13 82 12 78Z" fill="#fff" opacity=".22"/><path d="M9 30H51L47 76C46 80 14 80 13 76Z" fill="#b5502f" opacity=".85"/><path d="M6 14H54L48 78C47 82 13 82 12 78Z" fill="none" stroke="#fff" stroke-width="2.5" opacity=".75"/><path d="M53 28C72 26 72 56 50 56" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/><path d="M28 34C20 28 26 20 32 26 38 18 46 28 36 33z" fill="#3f8f6a"/><g id="r-steam" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".5"><path d="M22 4C14-8 30-16 22-30"/><path d="M38 4C30-8 46-16 38-30"/></g></g>\r
</g>\r
</svg>\r
`});var Z2=XM(()=>{T_();gx();Ev();OM();UM();xt.registerPlugin(at);var Yt=(i,e=document)=>e.querySelector(i),xs=(i,e=document)=>[...e.querySelectorAll(i)],Dn=matchMedia("(prefers-reduced-motion:reduce)").matches;document.documentElement.classList.toggle("still",Dn);document.body.insertAdjacentHTML("beforeend",'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="archclip" clipPathUnits="objectBoundingBox"><path d="M0 1V.42C0 .2 .34 .13 .5 0 .66 .13 1 .2 1 .42V1Z"/></clipPath></svg>');Yt("#girl").innerHTML=d0;Yt("#girl2").innerHTML=d0.replace(/id="/g,'id="c-').replace(/url\(#/g,"url(#c-");function kM(i,e){let t=m=>Yt(`#${e}${m}`,i),n=[t("r-eyeL"),t("r-eyeR")],r=xs(".iris",i),s=t("r-forearm"),o=t("r-person");xt.set(n[0],{svgOrigin:"-50 4"}),xt.set(n[1],{svgOrigin:"46 3"}),xt.set(s,{svgOrigin:"0 0"}),xt.set(t("r-hand"),{svgOrigin:"0 -186"}),xt.set(t("r-headPivot"),{svgOrigin:"450 430"}),xt.set(t("r-mouth"),{svgOrigin:"-4 62"});let a=!0,l=[],c,u=()=>{a&&!Dn&&fr(n,{scaleY:[{to:.07,duration:75,ease:"inQuad"},{to:1,duration:130,ease:"outQuad"}]}),c=setTimeout(u,2200+Math.random()*3200)};Dn||(c=setTimeout(u,1500),l=[xt.to(t("r-headPivot"),{rotation:1.8,y:-3,duration:2.8,ease:"sine.inOut",yoyo:!0,repeat:-1}),xt.to([t("r-body"),t("r-drape")],{y:-2.5,duration:2.1,ease:"sine.inOut",yoyo:!0,repeat:-1}),xt.to(t("r-tail"),{skewX:1.6,svgOrigin:"590 490",duration:3.2,ease:"sine.inOut",yoyo:!0,repeat:-1}),xt.to([t("r-led"),t("r-mic")],{opacity:.25,duration:.8,yoyo:!0,repeat:-1}),xt.to(t("r-steam"),{y:-7,opacity:.15,duration:2,yoyo:!0,repeat:-1,ease:"sine.inOut"}),xt.to(t("r-screenGlow"),{opacity:.5,duration:1.7,yoyo:!0,repeat:-1,ease:"sine.inOut"}),xt.to(t("r-logo"),{rotation:360,svgOrigin:"441 668",duration:26,repeat:-1,ease:"none"})]),new IntersectionObserver(([m])=>{a=m.isIntersecting,l.forEach(x=>x.paused(!a))}).observe(i);let f=[],d=(m,x)=>xt.to(r,{x:m,y:x,duration:.45,ease:"power2.out"});return{q:t,look:d,talk:(m=8)=>{Dn||f.push(xt.to(t("r-mouth"),{scaleY:.62,duration:.13,yoyo:!0,repeat:m*2-1,ease:"sine.inOut"}))},pose(m){f.forEach(g=>g.kill()),f=[];let x=Dn?0:.9;xt.to(t("r-mouth"),{scaleY:1,duration:.2}),xt.to(t("r-mouse"),{x:0,y:0,duration:.3});let p=m==="call"||m==="wave";xt.to(s,{rotation:m==="call"?9:m==="wave"?-12:82,duration:x,ease:p?"back.out(1.3)":"power3.inOut",overwrite:!0,onComplete(){Dn||(m==="wave"&&f.push(xt.to(s,{rotation:8,duration:.42,yoyo:!0,repeat:-1,ease:"sine.inOut"})),p||f.push(xt.to(s,{rotation:80.5,duration:.12,yoyo:!0,repeat:-1,repeatDelay:.05,ease:"sine.inOut"})))}}),d(...{mail:[3,5],chat:[4,4],call:[0,0],excel:[6,5],wave:[-4,0]}[m]),xt.to(t("r-brows"),{y:m==="excel"?3:p?-5:0,duration:.5}),m==="excel"&&!Dn&&f.push(xt.to(t("r-mouse"),{x:9,y:2,duration:.7,yoyo:!0,repeat:-1,repeatDelay:.3,ease:"power2.inOut"}))}}}var fu=kM(Yt("#girl"),""),H2=kM(Yt("#girl2"),"c-");H2.pose("wave");var du=Yt("#holo"),m0=xs(".keys button"),Ud='<p class="eg">Example only, not real customer data.</p>',p0=(i,e,t,n=34,r)=>{let s={n:0};i.to(s,{n:t.length,duration:t.length/n,ease:"none",onUpdate(){e.textContent=t.slice(0,Math.round(s.n))}},r)},W2={mail(i){du.innerHTML=`<div class="pane mail"><header>Inbox <small>1 new</small></header><div class="in"><h4>Opening an account</h4><p class="from">From a new customer</p><p>Hello, can I open a bank account without visiting a branch?</p><div class="reply"><span class="t"></span><span class="caret"></span></div><span class="sent">Send</span><svg class="fly" viewBox="0 0 24 18"><path d="M1 1h22v16H1z"/><path d="M1 2l11 8 11-8"/></svg></div>${Ud}</div>`,i.from(".mail .in>*:not(.fly)",{y:16,opacity:0,stagger:.09,duration:.45,ease:"power3.out"}),i.add(()=>fu.look(5,5),"+=.3"),p0(i,Yt(".reply .t"),"Yes, you can do it all online. I\u2019ll guide you through each step, and I\u2019m one call away if you need me."),i.to(".sent",{scale:.9,duration:.12,yoyo:!0,repeat:1},"+=.35").add(()=>{Yt(".sent").textContent="Sent",Dn||fr(".fly",{opacity:[0,1,1,0],translateX:[0,-150,-330],translateY:[0,-150,-330],rotate:[0,-18,-8],scale:[.6,1.3,.8],duration:1300,ease:"inOutQuad"}),fu.look(0,0)})},chat(i){du.innerHTML=`<div class="pane chat"><header>Live chat <small>Arabic and English</small></header><div class="in"></div>${Ud}</div>`;let e=Yt(".chat .in"),t=(n,r,s)=>i.add(()=>{let o=(a,l)=>{let c=document.createElement("div");return c.className=`bub ${r?"me":""} ${l||""}`,s&&!l&&(c.dir="rtl",c.lang="ar"),c.innerHTML=a,e.append(c),Dn||fr(c,{scale:[.6,1],opacity:[0,1],translateY:[18,0],duration:420,ease:"outBack(1.6)"}),c};if(r&&!Dn){let a=o("<i></i><i></i><i></i>","dots");fr(a.children,{translateY:[0,-5,0],delay:ac(110),loop:!0,duration:600}),xt.delayedCall(.75,()=>{a.remove(),e.isConnected&&o(n)})}else o(n);fu.look(r?4:6,r?5:1)},r?"+=.9":"+=1.4");t("\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643\u0645\u060C \u0637\u0644\u0628\u064A \u0627\u062A\u0623\u062E\u0631 \u0648\u0645\u0634 \u0639\u0627\u0631\u0641 \u0647\u0648 \u0641\u064A\u0646",0,1),t("\u0648\u0639\u0644\u064A\u0643\u0645 \u0627\u0644\u0633\u0644\u0627\u0645! \u062B\u0648\u0627\u0646\u064A \u0648\u0623\u0631\u0627\u062C\u0639 \u0627\u0644\u0637\u0644\u0628 \u0645\u0639 \u062D\u0636\u0631\u062A\u0643.",1,1),t("Thanks! Could you reply in English too?",0),t("Of course. I\u2019ve found your order and I\u2019m following it up now.",1),t("That was quick, thank you!",0)},call(i){du.innerHTML=`<div class="pane call"><header>On a call <small class="tm">00:00</small></header><div class="in"><div class="ring"><i></i><i></i><svg viewBox="0 0 24 24"><path d="M6 3.500 9 4l1.500 4.500-2 1.500a12 12 0 0 0 5.500 5.500l1.500-2L20 15l.5 3c0 1.500-1 2.500-2.500 2.500C10.500 20.500 3.500 13.500 3.500 6 3.500 4.500 4.500 3.500 6 3.500z"/></svg></div><div class="bars">${"<i></i>".repeat(22)}</div><p class="cap"><b></b><span></span></p></div>${Ud}</div>`,Dn||(fr(".ring i",{scale:[1,1.75],opacity:[.8,0],duration:1700,delay:ac(700),loop:!0,ease:"outQuad"}),xs(".bars i").forEach((r,s)=>fr(r,{scaleY:()=>[.12,.2+Math.random()*.8*Math.sin((s+1)/23*Math.PI)],duration:220+Math.random()*260,loop:!0,alternate:!0,ease:"inOutSine"})));let e={s:0},t=Yt(".tm");i.to(e,{s:11,duration:11,ease:"none",onUpdate(){t.textContent=`00:${String(Math.floor(e.s)).padStart(2,"0")}`}},0);let n=(r,s,o)=>{i.add(()=>{Yt(".cap b").textContent=r,r==="Roaa"&&fu.talk(Math.round(s.length/8))},o),p0(i,Yt(".cap span"),s,26,o)};n("Caller","Hi, I need to update the details on my account.",.6),n("Roaa","Happy to help. Let\u2019s go through it together, one detail at a time.",3.4),n("Caller","Great, that\u2019s much easier than I expected.",7.6)},excel(i){let e=[["Email",14,13],["Live chat",22,21],["Calls",18,18]];du.innerHTML=`<div class="pane excel"><header>sample-log.xlsx <small>Excel</small></header><div class="in"><p class="fx"><i>fx</i><span></span></p><table><tr><th>Channel</th><th>Opened</th><th>Solved</th></tr>${e.map(s=>`<tr><td>${s[0]}</td><td></td><td></td></tr>`).join("")}<tr class="sum"><td>Total</td><td></td><td></td></tr></table></div>${Ud}</div>`;let t=Yt(".fx span"),n=xs(".excel tr").slice(1).map(s=>[...s.cells]),r=(s,o,a)=>{i.add(()=>{xs(".sel").forEach(l=>l.classList.remove("sel")),s.classList.add("sel")},"+=.18"),p0(i,t,a||String(o),24),i.add(()=>{s.textContent=o,Dn||fr(s,{backgroundColor:["#f0a3e4",a?"#dcefe8":"#fff7f0"],duration:700})})};[1,2].forEach(s=>{e.forEach((o,a)=>r(n[a][s],o[s]))}),r(n[3][1],54,"=SUM(B2:B4)"),r(n[3][2],52,"=SUM(C2:C4)")}},FM=["mail","chat","call","excel"],BM,io,zM=!Dn,g0=!0;function Fd(i){io&&io.kill(),BM=i,fu.pose(i),m0.forEach(e=>{let t=e.dataset.ch===i;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1}),du.setAttribute("aria-labelledby",`tab-${i}`),io=xt.timeline({onComplete(){zM&&(io=xt.delayedCall(2.6,()=>Fd(FM[(FM.indexOf(BM)+1)%4])))}}),W2[i](io),Dn?io.progress(1):g0||io.pause()}m0.forEach((i,e)=>{i.onclick=()=>{zM=!1,Fd(i.dataset.ch)},i.onkeydown=t=>{let n={ArrowRight:1,ArrowLeft:-1}[t.key];if(n){let r=m0[(e+n+4)%4];r.focus(),r.click()}}});new IntersectionObserver(([i])=>{g0=i.isIntersecting,io?.paused(!g0)}).observe(Yt(".hero"));var Hi=null;try{Hi=NM(Yt("#world"),{reduced:Dn})}catch(i){console.warn("3D background unavailable:",i.message),Yt("#world").remove()}var hu=Hi?Hi.state:{T:-2,target:-2},Qo=[],_0=()=>{let i=r=>Yt(r).getBoundingClientRect().top+scrollY,e=innerHeight,t=i("#experience"),n=t+Yt("#experience").offsetHeight;Qo=[[0,-2],[i("#profile")+e*.1,-1],[t,0],[n-e,5.25],[n-e*.1,6.1],[i("#education"),7],[document.documentElement.scrollHeight-e,8]]},X2=i=>{let e=0;for(;e<Qo.length-2&&i>Qo[e+1][0];)e++;let[t,n]=[Qo[e],Qo[e+1]];return n[1]===t[1]?t[1]:t[1]+(n[1]-t[1])*Math.min(1,Math.max(0,(i-t[0])/(n[0]-t[0]||1)))},VM=xs(".roles article"),GM=Yt(".rail");GM.innerHTML=VM.map(i=>`<button type="button" aria-label="${Yt("h3",i).textContent.replace("&","&amp;")}"><svg viewBox="0 0 34 46"><path d="M3 44V19C3 11 13 8 17 2 21 8 31 11 31 19V44Z"/></svg></button>`).join("");var HM=xs("button",GM),q2=i=>{let e=Qo[2],t=Qo[3];return e[0]+(t[0]-e[0])*(i/5.25)+2};HM.forEach((i,e)=>i.onclick=()=>scrollTo({top:q2(e),behavior:"smooth"}));var Y2=()=>{if(hu.target=X2(scrollY),Hi||(hu.T=hu.target),Yt(".nav").classList.toggle("on",scrollY>60),Dn)return;let i=Math.min(5,Math.max(0,Math.round(hu.T)));VM.forEach((e,t)=>{let n=hu.T-t,r=Math.min(1,Math.max(0,t===0&&n<0?1:1-(Math.abs(n)-.24)/.2));e.style.opacity=r,e.style.visibility=r?"visible":"hidden",e.style.translate=`${n>0?-(1-r)*70:(1-r)*50}px 0`}),HM.forEach((e,t)=>t===i?e.setAttribute("aria-current","step"):e.removeAttribute("aria-current"))};_0();addEventListener("resize",_0);at.addEventListener("refresh",_0);document.fonts?.ready.then(()=>at.refresh());xt.ticker.add((i,e)=>{Y2(),Hi&&!document.hidden&&Hi.render(Math.min(e/1e3,.05))});addEventListener("pointermove",i=>{!Hi||Dn||i.pointerType==="touch"||(Hi.state.mx=i.clientX/innerWidth*2-1,Hi.state.my=i.clientY/innerHeight*2-1)});if(Dn)Hi&&(Hi.heroGate.open=1),Fd("mail");else{xt.set(".holo",{opacity:0});let i=xt.timeline({defaults:{ease:"power3.out"}});Hi&&i.to(Hi.heroGate,{open:1,duration:2.6,ease:"power2.inOut"},.2),i.from("#girl svg",{y:260,opacity:0,duration:1.4},.75).from("h1 .ln>span",{yPercent:115,duration:1.1,stagger:.12},1.1).from(".role,.lead,.hero .cta",{y:22,opacity:0,stagger:.1,duration:.7},1.6).from(".keys",{y:60,opacity:0,duration:.8},1.7).fromTo(".holo",{opacity:0,scale:.7},{opacity:1,scale:1,duration:.8,ease:"back.out(1.4)",onStart:()=>Fd("call")},2),xt.timeline({scrollTrigger:{trigger:".hero",start:()=>innerWidth<900?"bottom 80%":"top top",end:"bottom 15%",scrub:.5}}).fromTo("#girl",{y:0},{y:150,scale:.86,opacity:0,ease:"power1.in",immediateRender:!1},0);let e=Yt(".statement"),t=n=>[...n.childNodes].forEach(r=>{if(r.nodeType===3){let s=document.createDocumentFragment();r.textContent.split(/(\s+)/).forEach(o=>{if(o.trim()){let a=document.createElement("span");a.className="w",a.textContent=o,s.append(a)}else s.append(o)}),r.replaceWith(s)}else t(r)});t(e),xt.fromTo(".w",{opacity:.16},{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:e,start:"top 78%",end:"bottom 52%",scrub:.4}}),xs(".medals li").forEach((n,r)=>{let s=Eh.createDrawable(xs("path",n));s.forEach(o=>o.setAttribute("draw","0 0")),xt.set(Yt("h3",n),{opacity:0}),at.create({trigger:n,start:"top 82%",once:!0,onEnter(){fr(s,{draw:["0 0","0 1"],duration:1700,delay:ac(350,{start:r*160}),ease:"inOutQuad"}),xt.to(Yt("h3",n),{opacity:1,duration:.7,delay:.7+r*.16})}}),n.onpointerenter=()=>fr(Yt(".st",n),{rotate:"+=45",duration:900,ease:"outBack(1.4)"})}),xt.from(".langs p,.tools li",{y:50,opacity:0,stagger:.1,duration:.9,ease:"power3.out",scrollTrigger:{trigger:".pair",start:"top 80%",once:!0}}),xt.from(".arches article",{y:130,opacity:0,stagger:.16,duration:1.1,ease:"power3.out",scrollTrigger:{trigger:".arches",start:"top 85%",once:!0}}),xt.from("#girl2 svg",{y:160,opacity:0,duration:1.2,ease:"power3.out",scrollTrigger:{trigger:"#girl2",start:"top 85%",once:!0}})}Yt("#copy").onclick=async i=>{let e=i.currentTarget;try{await navigator.clipboard.writeText("Yasserroaa1@gmail.com"),e.textContent="Email copied"}catch{e.textContent="Select the address to copy it"}setTimeout(()=>{e.textContent="Copy email"},2400)}});Z2();})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

animejs/dist/modules/core/consts.js:
animejs/dist/modules/core/globals.js:
animejs/dist/modules/core/helpers.js:
animejs/dist/modules/core/transforms.js:
animejs/dist/modules/core/colors.js:
animejs/dist/modules/core/units.js:
animejs/dist/modules/core/values.js:
animejs/dist/modules/core/render.js:
animejs/dist/modules/core/targets.js:
animejs/dist/modules/core/styles.js:
animejs/dist/modules/core/clock.js:
  (**
   * Anime.js - core - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/adapters/registry.js:
  (**
   * Anime.js - adapters - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/animation/additive.js:
animejs/dist/modules/animation/composition.js:
animejs/dist/modules/animation/animation.js:
  (**
   * Anime.js - animation - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/engine/engine.js:
  (**
   * Anime.js - engine - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/timer/timer.js:
  (**
   * Anime.js - timer - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/easings/none.js:
animejs/dist/modules/easings/eases/parser.js:
  (**
   * Anime.js - easings - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/timeline/position.js:
  (**
   * Anime.js - timeline - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/utils/random.js:
animejs/dist/modules/utils/stagger.js:
  (**
   * Anime.js - utils - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/svg/helpers.js:
animejs/dist/modules/svg/motionpath.js:
animejs/dist/modules/svg/drawable.js:
animejs/dist/modules/svg/morphto.js:
animejs/dist/modules/svg/index.js:
  (**
   * Anime.js - svg - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/index.js:
  (**
   * Anime.js - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

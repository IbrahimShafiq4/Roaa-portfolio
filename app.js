(()=>{var LM=Object.defineProperty;var ct=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(n){throw t=[n],n}};var DM=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},NM=(r,e)=>{for(var t in e)LM(r,t,{get:e[t],enumerable:!0})};function cs(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function a_(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var Ri,Kl,Ep,Hn,tn,Qi,Vt,xp,UM,OM,l_,FM,BM,Dn,hn,hs,Qu,kr,Ci,Ap,Gu,c_,Kn,kM,zM,jg,Cp,Uo,hp,Rp,GM,HM,rn,Fr,yp,Pp,Oi,Xu,u_,h_,ju,Ql,f_,jl,VM,Hu,WM,Ip,Xs,vp,d_,Ei,fp,e_,Vu,Lp,Dp,qs,Np,di,fn,nn,Oo,XM,qu,Up,p_,m_,g_,Fi,qM,Ma,t_,Yu,Zl,YM,__,eh,Ys,Lo,ZM,Mp,$M,n_,Sa,Zu,th,nh,x_,Br,y_,v_,JM,$u,KM,QM,ba,i_,jM,Ki,$l,Zs,ic,Vn,eS,Sp,M_,tS,ji,bp,S_,b_,Tp,T_,w_,nS,iS,rS,E_,sS,oS,wa,A_,aS,r_,Ui,ql,va,C_,R_,qt,Yl,dp,P_,I_,s_,us,lS,Op,ec,Ai,Ta,Pt,cS,uS,hS,fS,dS,pS,Do,Fo,L_,pp,mp,Fp,tc,Jn,mS,Bp,gS,kp,Ws,wp,zp,_S,xS,yS,Jl,Ju,D_,_n,Gp,N_,vS,MS,ih,U_,SS,Hp,Vp,bS,TS,wS,Wp,pi,No,Wu,ES,o_,AS,gp,nc,O_,CS,Ku,RS,PS,_p,Qn,IS,LS,DS,NS,US,OS,FS,BS,kS,zS,GS,HS,VS,WS,XS,qS,YS,ZS,Xp=ct(()=>{Ri={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Kl={duration:.5,overwrite:!1,delay:0},Qi=1e8,Vt=1/Qi,xp=Math.PI*2,UM=xp/4,OM=0,l_=Math.sqrt,FM=Math.cos,BM=Math.sin,Dn=function(e){return typeof e=="string"},hn=function(e){return typeof e=="function"},hs=function(e){return typeof e=="number"},Qu=function(e){return typeof e>"u"},kr=function(e){return typeof e=="object"},Ci=function(e){return e!==!1},Ap=function(){return typeof window<"u"},Gu=function(e){return hn(e)||Dn(e)},c_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Kn=Array.isArray,kM=/random\([^)]+\)/g,zM=/,\s*/g,jg=/(?:-?\.?\d|\.)+/gi,Cp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Uo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,hp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Rp=/[+-]=-?[.\d]+/,GM=/[^,'"\[\]\s]+/gi,HM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Oi={},Xu={},h_=function(e){return(Xu=Ma(e,Oi))&&Qn},ju=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ql=function(e,t){return!t&&console.warn(e)},f_=function(e,t){return e&&(Oi[e]=t)&&Xu&&(Xu[e]=t)||Oi},jl=function(){return 0},VM={suppressEvents:!0,isStart:!0,kill:!1},Hu={suppressEvents:!0,kill:!1},WM={suppressEvents:!0},Ip={},Xs=[],vp={},Ei={},fp={},e_=30,Vu=[],Lp="",Dp=function(e){var t=e[0],n,i;if(kr(t)||hn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Vu.length;i--&&!Vu[i].targetTest(t););n=Vu[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Fp(e[i],n)))||e.splice(i,1);return e},qs=function(e){return e._gsap||Dp(ji(e))[0]._gsap},Np=function(e,t,n){return(n=e[t])&&hn(n)?e[t]():Qu(n)&&e.getAttribute&&e.getAttribute(t)||n},di=function(e,t){return(e=e.split(",")).forEach(t)||e},fn=function(e){return Math.round(e*1e5)/1e5||0},nn=function(e){return Math.round(e*1e7)/1e7||0},Oo=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},XM=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},qu=function(){var e=Xs.length,t=Xs.slice(0),n,i;for(vp={},Xs.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Up=function(e){return!!(e._initted||e._startAt||e.add)},p_=function(e,t,n,i){Xs.length&&!Hn&&qu(),e.render(t,n,i||!!(Hn&&t<0&&Up(e))),Xs.length&&!Hn&&qu()},m_=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(GM).length<2?t:Dn(e)?e.trim():e},g_=function(e){return e},Fi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},qM=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Ma=function(e,t){for(var n in t)e[n]=t[n];return e},t_=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=kr(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Yu=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Zl=function(e){var t=e.parent||rn,n=e.keyframes?qM(Kn(e.keyframes)):Fi;if(Ci(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},YM=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},__=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},eh=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Ys=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Lo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},ZM=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Mp=function(e,t,n,i){return e._startAt&&(Hn?e._startAt.revert(Hu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},$M=function r(e){return!e||e._ts&&r(e.parent)},n_=function(e){return e._repeat?Sa(e._tTime,e=e.duration()+e._rDelay)*e:0},Sa=function(e,t){var n=Math.floor(e=nn(e/t));return e&&n===e?n-1:n},Zu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},th=function(e){return e._end=nn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Vt)||0))},nh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=nn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),th(e),n._dirty||Lo(n,e)),e},x_=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Zu(e.rawTime(),t),(!t._dur||ic(0,t.totalDuration(),n)-t._tTime>Vt)&&t.render(n,!0)),Lo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Vt}},Br=function(e,t,n,i){return t.parent&&Ys(t),t._start=nn((hs(n)?n:!n&&$u(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==rn?Ki(e,n,t):e._time)+t._delay),t._end=nn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),__(e,t,"_first","_last",e._sort?"_start":0),$u(t)||(e._recent=t),i||x_(e,t),e._ts<0&&nh(e,e._tTime),e},y_=function(e,t){return(Oi.ScrollTrigger||ju("scrollTrigger",t))&&Oi.ScrollTrigger.create(t,e)},v_=function(e,t,n,i,s){if(zp(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Hn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&d_!==Ai.frame)return Xs.push(e),e._lazy=[s,i],1},JM=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},$u=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},KM=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&JM(e)&&!(!e._initted&&$u(e))||(e._ts<0||e._dp._ts<0)&&!$u(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=ic(0,e._tDur,t),u=Sa(l,a),e._yoyo&&u&1&&(o=1-o),u!==Sa(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Hn||i||e._zTime===Vt||!t&&e._zTime){if(!e._initted&&v_(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?Vt:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Mp(e,t,n,!0),e._onUpdate&&!n&&Ui(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Ui(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Ys(e,1),!n&&!Hn&&(Ui(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},QM=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ba=function(e,t,n,i){var s=e._repeat,o=nn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:nn(o*(s+1)+e._rDelay*s):o,a>0&&!i&&nh(e,e._tTime=e._tDur*a),e.parent&&th(e),n||Lo(e.parent,e),e},i_=function(e){return e instanceof Jn?Lo(e):ba(e,e._dur)},jM={_start:0,endTime:jl,totalDuration:jl},Ki=function r(e,t,n){var i=e.labels,s=e._recent||jM,o=e.duration()>=Qi?s.endTime(!1):e._dur,a,l,c;return Dn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Kn(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},$l=function(e,t,n){var i=hs(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Ci(l.vars.inherit)&&l.parent;o.immediateRender=Ci(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new _n(t[0],o,t[s+1])},Zs=function(e,t){return e||e===0?t(e):t},ic=function(e,t,n){return n<e?e:n>t?t:n},Vn=function(e,t){return!Dn(e)||!(t=HM.exec(e))?"":t[1]},eS=function(e,t,n){return Zs(n,function(i){return ic(e,t,i)})},Sp=[].slice,M_=function(e,t){return e&&kr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&kr(e[0]))&&!e.nodeType&&e!==Fr},tS=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return Dn(i)&&!t||M_(i,1)?(s=n).push.apply(s,ji(i)):n.push(i)})||n},ji=function(e,t,n){return tn&&!t&&tn.selector?tn.selector(e):Dn(e)&&!n&&(yp||!Ta())?Sp.call((t||Pp).querySelectorAll(e),0):Kn(e)?tS(e,n):M_(e)?Sp.call(e,0):e?[e]:[]},bp=function(e){return e=ji(e)[0]||Ql("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return ji(t,n.querySelectorAll?n:n===e?Ql("Invalid scope")||Pp.createElement("div"):e)}},S_=function(e){return e.sort(function(){return .5-Math.random()})},b_=function(e){if(hn(e))return e;var t=kr(e)?e:{each:e},n=Do(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return Dn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(d,f,p){var g=(p||t).length,m=o[g],_,y,S,v,E,T,x,w,D;if(!m){if(D=t.grid==="auto"?0:(t.grid||[1,Qi])[1],!D){for(x=-Qi;x<(x=p[D++].getBoundingClientRect().left)&&D<g;);D<g&&D--}for(m=o[g]=[],_=l?Math.min(D,g)*u-.5:i%D,y=D===Qi?0:l?g*h/D-.5:i/D|0,x=0,w=Qi,T=0;T<g;T++)S=T%D-_,v=y-(T/D|0),m[T]=E=c?Math.abs(c==="y"?v:S):l_(S*S+v*v),E>x&&(x=E),E<w&&(w=E);i==="random"&&S_(m),m.max=x-w,m.min=w,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(D>g?g-1:c?c==="y"?g/D:D:Math.max(D,g/D))||0)*(i==="edges"?-1:1),m.b=g<0?s-g:s,m.u=Vn(t.amount||t.each)||0,n=n&&g<0?pS(n):n}return g=(m[d]-m.min)/m.max||0,nn(m.b+(n?n(g):g)*m.v)+m.u}},Tp=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=nn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(hs(n)?0:Vn(n))}},T_=function(e,t){var n=Kn(e),i,s;return!n&&kr(e)&&(i=n=e.radius||Qi,e.values?(e=ji(e.values),(s=!hs(e[0]))&&(i*=i)):e=Tp(e.increment)),Zs(t,n?hn(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Qi,u=0,h=e.length,d,f;h--;)s?(d=e[h].x-a,f=e[h].y-l,d=d*d+f*f):d=Math.abs(e[h]-a),d<c&&(c=d,u=h);return u=!i||c<=i?e[u]:o,s||u===o||hs(o)?u:u+Vn(o)}:Tp(e))},w_=function(e,t,n,i){return Zs(Kn(e)?!t:n===!0?!!(n=0):!i,function(){return Kn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},nS=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},iS=function(e,t){return function(n){return e(parseFloat(n))+(t||Vn(n))}},rS=function(e,t,n){return A_(e,t,0,1,n)},E_=function(e,t,n){return Zs(n,function(i){return e[~~t(i)]})},sS=function r(e,t,n){var i=t-e;return Kn(e)?E_(e,r(0,e.length),t):Zs(n,function(s){return(i+(s-e)%i)%i+e})},oS=function r(e,t,n){var i=t-e,s=i*2;return Kn(e)?E_(e,r(0,e.length-1),t):Zs(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},wa=function(e){return e.replace(kM,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(zM);return w_(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},A_=function(e,t,n,i,s){var o=t-e,a=i-n;return Zs(s,function(l){return n+((l-e)/o*a||0)})},aS=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=Dn(e),a={},l,c,u,h,d;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Kn(e)&&!Kn(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(p){p*=h;var g=Math.min(d,~~p);return u[g](p-g)},n=t}else i||(e=Ma(Kn(e)?[]:{},e));if(!u){for(l in t)Bp.call(a,e,l,"get",t[l]);s=function(p){return Vp(p,a)||(o?e.p:e)}}}return Zs(n,s)},r_=function(e,t,n){var i=e.labels,s=Qi,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Ui=function(e,t,n){var i=e.vars,s=i[t],o=tn,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Xs.length&&qu(),a&&(tn=a),u=l?s.apply(c,l):s.call(c),tn=o,u},ql=function(e){return Ys(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Hn),e.progress()<1&&Ui(e,"onInterrupt"),e},C_=[],R_=function(e){if(e)if(e=!e.name&&e.default||e,Ap()||e.headless){var t=e.name,n=hn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:jl,render:Vp,add:Bp,kill:TS,modifier:bS,rawVars:0},o={targetTest:0,get:0,getSetter:ih,aliases:{},register:0};if(Ta(),e!==i){if(Ei[t])return;Fi(i,Fi(Yu(e,s),o)),Ma(i.prototype,Ma(s,Yu(e,o))),Ei[i.prop=t]=i,e.targetTest&&(Vu.push(i),Ip[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}f_(t,i),e.register&&e.register(Qn,i,pi)}else C_.push(e)},qt=255,Yl={aqua:[0,qt,qt],lime:[0,qt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,qt],navy:[0,0,128],white:[qt,qt,qt],olive:[128,128,0],yellow:[qt,qt,0],orange:[qt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[qt,0,0],pink:[qt,192,203],cyan:[0,qt,qt],transparent:[qt,qt,qt,0]},dp=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*qt+.5|0},P_=function(e,t,n){var i=e?hs(e)?[e>>16,e>>8&qt,e&qt]:0:Yl.black,s,o,a,l,c,u,h,d,f,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Yl[e])i=Yl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&qt,i&qt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&qt,e&qt]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(jg),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=dp(l+1/3,s,o),i[1]=dp(l,s,o),i[2]=dp(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(Cp),n&&i.length<4&&(i[3]=1),i}else i=e.match(jg)||Yl.transparent;i=i.map(Number)}return t&&!p&&(s=i[0]/qt,o=i[1]/qt,a=i[2]/qt,h=Math.max(s,o,a),d=Math.min(s,o,a),u=(h+d)/2,h===d?l=c=0:(f=h-d,c=u>.5?f/(2-h-d):f/(h+d),l=h===s?(o-a)/f+(o<a?6:0):h===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},I_=function(e){var t=[],n=[],i=-1;return e.split(us).forEach(function(s){var o=s.match(Uo)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},s_=function(e,t,n){var i="",s=(e+i).match(us),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(d){return(d=P_(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=I_(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(us,"1").split(Uo),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(us),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},us=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Yl)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),lS=/hsl[a]?\(/,Op=function(e){var t=e.join(" "),n;if(us.lastIndex=0,us.test(t))return n=lS.test(t),e[1]=s_(e[1],n),e[0]=s_(e[0],n,I_(e[1])),!0},Ai=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,d,f,p=function g(m){var _=r()-i,y=m===!0,S,v,E,T;if((_>e||_<0)&&(n+=_-t),i+=_,E=i-n,S=E-o,(S>0||y)&&(T=++h.frame,d=E-h.time*1e3,h.time=E=E/1e3,o+=S+(S>=s?0:s-S),v=1),y||(l=c(g)),v)for(f=0;f<a.length;f++)a[f](E,d,T,m)};return h={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){u_&&(!yp&&Ap()&&(Fr=yp=window,Pp=Fr.document||{},Oi.gsap=Qn,(Fr.gsapVersions||(Fr.gsapVersions=[])).push(Qn.version),h_(Xu||Fr.GreenSockGlobals||!Fr.gsap&&Fr||{}),C_.forEach(R_)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(m){return setTimeout(m,o-h.time*1e3+1|0)},ec=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ec=0,c=jl},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){s=1e3/(m||240),o=h.time*1e3+s},add:function(m,_,y){var S=_?function(v,E,T,x){m(v,E,T,x),h.remove(S)}:m;return h.remove(m),a[y?"unshift":"push"](S),Ta(),S},remove:function(m,_){~(_=a.indexOf(m))&&a.splice(_,1)&&f>=_&&f--},_listeners:a},h})(),Ta=function(){return!ec&&Ai.wake()},Pt={},cS=/^[\d.\-M][\d.\-,\s]/,uS=/["']/g,hS=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(uS,"").trim():+c,i=l.substr(a+1).trim();return t},fS=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},dS=function(e){var t=(e+"").split("("),n=Pt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[hS(t[1])]:fS(e).split(",").map(m_)):Pt._CE&&cS.test(e)?Pt._CE("",e):n},pS=function(e){return function(t){return 1-e(1-t)}},Do=function(e,t){return e&&(hn(e)?e:Pt[e]||dS(e))||t},Fo=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return di(e,function(a){Pt[a]=Oi[a]=s,Pt[o=a.toLowerCase()]=n;for(var l in s)Pt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Pt[a+"."+l]=s[l]}),s},L_=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},pp=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/xp*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*BM((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:L_(a);return s=xp/s,l.config=function(c,u){return r(e,c,u)},l},mp=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:L_(n);return i.config=function(s){return r(e,s)},i};di("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Fo(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Pt.Linear.easeNone=Pt.none=Pt.Linear.easeIn;Fo("Elastic",pp("in"),pp("out"),pp());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Fo("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Fo("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Fo("Circ",function(r){return-(l_(1-r*r)-1)});Fo("Sine",function(r){return r===1?1:-FM(r*UM)+1});Fo("Back",mp("in"),mp("out"),mp());Pt.SteppedEase=Pt.steps=Oi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Vt;return function(a){return((i*ic(0,o,a)|0)+s)*n}}};Kl.ease=Pt["quad.out"];di("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Lp+=r+","+r+"Params,"});Fp=function(e,t){this.id=OM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Np,this.set=t?t.getSetter:ih},tc=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ba(this,+t.duration,1,1),this.data=t.data,tn&&(this._ctx=tn,tn.data.push(this)),ec||Ai.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ba(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ta(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(nh(this,n),!s._dp||s.parent||x_(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Br(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Vt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),p_(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+n_(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+n_(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Sa(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Vt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Zu(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Vt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(ic(-Math.abs(this._delay),a,s),i!==!1),th(this),ZM(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ta(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Vt,o;if(s)for(this._tTime-=Vt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Vt){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=nn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Br(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Ci(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Zu(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=WM);var i=Hn;return Hn=n,Up(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Hn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,i_(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,i_(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Ki(this,n),Ci(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Ci(i)),this._dur||(this._zTime=-Vt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Vt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Vt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Vt)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=hn(n)?n:g_,l=function(){var u=i.then;i.then=null,s&&s(),hn(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){ql(this)},r})();Fi(tc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Vt,_prom:0,_ps:!1,_rts:1});Jn=(function(r){a_(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Ci(n.sortChildren),rn&&Br(n.parent||rn,cs(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&y_(cs(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return $l(0,arguments,this),this},t.from=function(i,s,o){return $l(1,arguments,this),this},t.fromTo=function(i,s,o,a){return $l(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,Zl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new _n(i,s,Ki(this,o),1),this},t.call=function(i,s,o){return Br(this,_n.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new _n(i,o,Ki(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Zl(o).immediateRender=Ci(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,Zl(a).immediateRender=Ci(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:nn(i),h=this._zTime<0!=i<0&&(this._initted||!c),d,f,p,g,m,_,y,S,v,E,T,x;if(this!==rn&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,v=this._start,S=this._ts,_=!S,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=nn(u%m),u===l?(g=this._repeat,d=c):(E=nn(u/m),g=~~E,g&&g===E&&(d=c,g--),d>c&&(d=c)),E=Sa(this._tTime,m),!a&&this._tTime&&E!==g&&this._tTime-E*m-this._dur<=0&&(E=g),T&&g&1&&(d=c-d,x=1),g!==E&&!this._lock){var w=T&&E&1,D=w===(T&&g&1);if(g<E&&(w=!w),a=w?0:u%c?c:u,this._lock=1,this.render(a||(x?0:nn(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Ui(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,E=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,D&&(this._lock=2,a=w?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=QM(this,nn(a),nn(d)),y&&(u-=d-(d=y._start))),this._tTime=u,this._time=d,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!E&&(Ui(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||d>=f._start)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!_){y=0,p&&(u+=this._zTime=-Vt);break}}f=p}else{f=this._last;for(var R=i<0?i:d;f;){if(p=f._prev,(f._act||R<=f._end)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(R-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(R-f._start)*f._ts,s,o||Hn&&Up(f)),d!==this._time||!this._ts&&!_){y=0,p&&(u+=this._zTime=R?-Vt:Vt);break}}f=p}}if(y&&!s&&(this.pause(),y.render(d>=a?0:-Vt)._zTime=d>=a?1:-1,this._ts))return this._start=v,th(this),this.render(i,s,o);this._onUpdate&&!s&&Ui(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(v===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Ys(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(Ui(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(hs(s)||(s=Ki(this,s,i)),!(i instanceof tc)){if(Kn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(Dn(i))return this.addLabel(i,s);if(hn(i))i=_n.delayedCall(0,i);else return this}return this!==i?Br(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Qi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof _n?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return Dn(i)?this.removeLabel(i):hn(i)?this.killTweensOf(i):(i.parent===this&&eh(this,i),i===this._recent&&(this._recent=this._last),Lo(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=nn(Ai.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Ki(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=_n.delayedCall(0,s||jl,o);return a.data="isPause",this._hasPause=1,Br(this,a,Ki(this,i))},t.removePause=function(i){var s=this._first;for(i=Ki(this,i);s;)s._start===i&&s.data==="isPause"&&Ys(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Ws!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=ji(i),l=this._first,c=hs(s),u;l;)l instanceof _n?XM(l._targets,a)&&(c?(!Ws||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Ki(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,f,p=_n.to(o,Fi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Vt,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&ba(p,m,0,1).render(p._time,!0,!0),f=1}u&&u.apply(p,h||[])}},s));return d?p.render(0):p},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,Fi({startAt:{time:Ki(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),r_(this,Ki(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),r_(this,Ki(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Vt)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=nn(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Lo(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Lo(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Qi,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Br(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=nn(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ba(o,o===rn&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(rn._ts&&(p_(rn,Zu(i,rn)),d_=Ai.frame),Ai.frame>=e_){e_+=Ri.autoSleep||120;var s=rn._first;if((!s||!s._ts)&&Ri.autoSleep&&Ai._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Ai.sleep()}}},e})(tc);Fi(Jn.prototype,{_lock:0,_hasPause:0,_forcing:0});mS=function(e,t,n,i,s,o,a){var l=new pi(this._pt,e,t,0,1,Hp,null,s),c=0,u=0,h,d,f,p,g,m,_,y;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=wa(i)),o&&(y=[n,i],o(y,e,t),n=y[0],i=y[1]),d=n.match(hp)||[];h=hp.exec(i);)p=h[0],g=i.substring(c,h.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),p!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:p.charAt(1)==="="?Oo(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=hp.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Rp.test(i)||_)&&(l.e=0),this._pt=l,l},Bp=function(e,t,n,i,s,o,a,l,c,u){hn(i)&&(i=i(s||0,e,o));var h=e[t],d=n!=="get"?n:hn(h)?c?e[t.indexOf("set")||!hn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,f=hn(h)?c?vS:N_:Gp,p;if(Dn(i)&&(~i.indexOf("random(")&&(i=wa(i)),i.charAt(1)==="="&&(p=Oo(d,i)+(Vn(d)||0),(p||p===0)&&(i=p))),!u||d!==i||wp)return!isNaN(d*i)&&i!==""?(p=new pi(this._pt,e,t,+d||0,i-(d||0),typeof h=="boolean"?SS:U_,0,f),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!h&&!(t in e)&&ju(t,i),mS.call(this,e,t,d,i,f,l||Ri.stringFilter,c))},gS=function(e,t,n,i,s){if(hn(e)&&(e=Jl(e,s,t,n,i)),!kr(e)||e.style&&e.nodeType||Kn(e)||c_(e))return Dn(e)?Jl(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=Jl(e[a],s,t,n,i);return o},kp=function(e,t,n,i,s,o){var a,l,c,u;if(Ei[e]&&(a=new Ei[e]).init(s,a.rawVars?t[e]:gS(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new pi(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==va))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},zp=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,d=i.keyframes,f=i.autoRevert,p=e._dur,g=e._startAt,m=e._targets,_=e.parent,y=_&&_.data==="nested"?_.vars.targets:m,S=e._overwrite==="auto"&&!Ep,v=e.timeline,E=i.easeReverse||h,T,x,w,D,R,H,z,G,q,$,te,J,b;if(v&&(!d||!s)&&(s="none"),e._ease=Do(s,Kl.ease),e._rEase=E&&(Do(E)||e._ease),e._from=!v&&!!i.runBackwards,e._from&&(e.ratio=1),!v||d&&!i.stagger){if(G=m[0]?qs(m[0]).harness:0,J=G&&i[G.prop],T=Yu(i,Ip),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&p?Hu:VM),g._lazy=0),o){if(Ys(e._startAt=_n.set(m,Fi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&Ci(l),startAt:null,delay:0,onUpdate:c&&function(){return Ui(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Hn||!a&&!f)&&e._startAt.revert(Hu),a&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!g){if(t&&(a=!1),w=Fi({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Ci(l),immediateRender:a,stagger:0,parent:_},T),J&&(w[G.prop]=J),Ys(e._startAt=_n.set(m,w)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Hn?e._startAt.revert(Hu):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Vt,Vt);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&Ci(l)||l&&!p,x=0;x<m.length;x++){if(R=m[x],z=R._gsap||Dp(m)[x]._gsap,e._ptLookup[x]=$={},vp[z.id]&&Xs.length&&qu(),te=y===m?x:y.indexOf(R),G&&(q=new G).init(R,J||T,e,te,y)!==!1&&(e._pt=D=new pi(e._pt,R,q.name,0,1,q.render,q,0,q.priority),q._props.forEach(function(P){$[P]=D}),q.priority&&(H=1)),!G||J)for(w in T)Ei[w]&&(q=kp(w,T,e,te,R,y))?q.priority&&(H=1):$[w]=D=Bp.call(e,R,w,"get",T[w],te,y,0,i.stringFilter);e._op&&e._op[x]&&e.kill(R,e._op[x]),S&&e._pt&&(Ws=e,rn.killTweensOf(R,$,e.globalTime(t)),b=!e.parent,Ws=0),e._pt&&l&&(vp[z.id]=1)}H&&Wp(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!b,d&&t<=0&&v.render(Qi,!0,!0)},_S=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(u=d[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return wp=1,e.vars[t]="+=0",zp(e,a),wp=0,l?Ql(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=fn(n)+Vn(h.e)),h.b&&(h.b=u.s+Vn(h.b))},xS=function(e,t){var n=e[0]?qs(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=Ma({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},yS=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Kn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Jl=function(e,t,n,i,s){return hn(e)?e.call(t,n,i,s):Dn(e)&&~e.indexOf("random(")?wa(e):e},Ju=Lp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",D_={};di(Ju+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return D_[r]=1});Ju=Ju.split(",");_n=(function(r){a_(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Zl(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=i.parent||rn,y=(Kn(n)||c_(n)?hs(n[0]):"length"in i)?[n]:ji(n),S,v,E,T,x,w,D,R;if(a._targets=y.length?Dp(y):Ql("GSAP target "+n+" not found. https://gsap.com",!Ri.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||d||Gu(c)||Gu(u)){i=a.vars;var H=i.easeReverse||i.yoyoEase;if(S=a.timeline=new Jn({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:y}),S.kill(),S.parent=S._dp=cs(a),S._start=0,d||Gu(c)||Gu(u)){if(T=y.length,D=d&&b_(d),kr(d))for(x in d)~Ju.indexOf(x)&&(R||(R={}),R[x]=d[x]);for(v=0;v<T;v++)E=Yu(i,D_),E.stagger=0,H&&(E.easeReverse=H),R&&Ma(E,R),w=y[v],E.duration=+Jl(c,cs(a),v,w,y),E.delay=(+Jl(u,cs(a),v,w,y)||0)-a._delay,!d&&T===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),S.to(w,E,D?D(v,w,y):0),S._ease=Pt.none;S.duration()?c=u=0:a.timeline=0}else if(p){Zl(Fi(S.vars.defaults,{ease:"none"})),S._ease=Do(p.ease||i.ease||"none");var z=0,G,q,$;if(Kn(p))p.forEach(function(te){return S.to(y,te,">")}),S.duration();else{E={};for(x in p)x==="ease"||x==="easeEach"||yS(x,p[x],E,p.easeEach);for(x in E)for(G=E[x].sort(function(te,J){return te.t-J.t}),z=0,v=0;v<G.length;v++)q=G[v],$={ease:q.e,duration:(q.t-(v?G[v-1].t:0))/100*c},$[x]=q.v,S.to(y,$,z),z+=$.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return f===!0&&!Ep&&(Ws=cs(a),rn.killTweensOf(y),Ws=0),Br(_,cs(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!p&&a._start===nn(_._time)&&Ci(h)&&$M(cs(a))&&_.data!=="nested")&&(a._tTime=-Vt,a.render(Math.max(0,-u)||0)),m&&y_(cs(a),m),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Vt&&!u?l:i<Vt?0:i,d,f,p,g,m,_,y,S;if(!c)KM(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,S=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,s,o);if(d=nn(h%g),h===l?(p=this._repeat,d=c):(m=nn(h/g),p=~~m,p&&p===m?(d=c,p--):d>c&&(d=c)),_=this._yoyo&&p&1,_&&(d=c-d),m=Sa(this._tTime,g),d===a&&!o&&this._initted&&p===m)return this._tTime=h,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(nn(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(v_(this,u?i:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var v=d<a;if(v!==this._inv){var E=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(v?-1:1)/E:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(d/c);if(this._from&&(this.ratio=y=1-y),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!m&&(Ui(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(y,f.d),f=f._next;S&&S.render(i<0?i:S._dur*S._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Mp(this,i,s,o),Ui(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&Ui(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Mp(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Ys(this,1),!s&&!(u&&!a)&&(h||a||_)&&(Ui(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){ec||Ai.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||zp(this,c),u=this._ease(c/this._dur),_S(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(nh(this,0),this.parent||__(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ql(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Hn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Ws&&Ws.vars.overwrite!==!0)._first||ql(this),this.parent&&o!==this.timeline.totalDuration()&&ba(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?ji(i):a,c=this._ptLookup,u=this._pt,h,d,f,p,g,m,_;if((!s||s==="all")&&YM(a,l))return s==="all"&&(this._pt=0),ql(this);for(h=this._op=this._op||[],s!=="all"&&(Dn(s)&&(g={},di(s,function(y){return g[y]=1}),s=g),s=xS(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){d=c[_],s==="all"?(h[_]=s,p=d,f={}):(f=h[_]=h[_]||{},p=s);for(g in p)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&eh(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&ql(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return $l(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return $l(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return rn.killTweensOf(i,s,o)},e})(tc);Fi(_n.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});di("staggerTo,staggerFrom,staggerFromTo",function(r){_n[r]=function(){var e=new Jn,t=Sp.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});Gp=function(e,t,n){return e[t]=n},N_=function(e,t,n){return e[t](n)},vS=function(e,t,n,i){return e[t](i.fp,n)},MS=function(e,t,n){return e.setAttribute(t,n)},ih=function(e,t){return hn(e[t])?N_:Qu(e[t])&&e.setAttribute?MS:Gp},U_=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},SS=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Hp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Vp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},bS=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},TS=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?eh(this,t,"_pt"):t.dep||(n=1),t=i;return!n},wS=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Wp=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},pi=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||U_,this.d=l||this,this.set=c||Gp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=wS,this.m=n,this.mt=s,this.tween=i},r})();di(Lp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Ip[r]=1});Oi.TweenMax=Oi.TweenLite=_n;Oi.TimelineLite=Oi.TimelineMax=Jn;rn=new Jn({sortChildren:!1,defaults:Kl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ri.stringFilter=Op;No=[],Wu={},ES=[],o_=0,AS=0,gp=function(e){return(Wu[e]||ES).map(function(t){return t()})},nc=function(){var e=Date.now(),t=[];e-o_>2&&(gp("matchMediaInit"),No.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Fr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),gp("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),o_=e,gp("matchMedia"))},O_=(function(){function r(t,n){this.selector=n&&bp(n),this.data=[],this._r=[],this.isReverted=!1,this.id=AS++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){hn(n)&&(s=i,i=n,n=hn);var o=this,a=function(){var c=tn,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=bp(s)),tn=o,h=i.apply(o,arguments),hn(h)&&o._r.push(h),tn=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===hn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=tn;tn=null,n(this),tn=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof _n&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Jn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof _n)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=No.length;o--;)No[o].id===this.id&&No.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(nc):a.removeEventListener("change",nc)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),CS=(function(){function r(t){this.contexts=[],this.scope=t,tn&&tn.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){kr(n)||(n={matches:n});var o=new O_(0,s||this.scope),a=o.conditions={},l,c,u;tn&&!o.selector&&(o.selector=tn.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Fr.matchMedia(n[c]),l&&(No.indexOf(o)<0&&No.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(nc):l.addEventListener("change",nc),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Ku={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return R_(i)})},timeline:function(e){return new Jn(e)},getTweensOf:function(e,t){return rn.getTweensOf(e,t)},getProperty:function(e,t,n,i){Dn(e)&&(e=ji(e)[0]);var s=qs(e||{}).get,o=n?g_:m_;return n==="native"&&(n=""),e&&(t?o((Ei[t]&&Ei[t].get||s)(e,t,n,i)):function(a,l,c){return o((Ei[a]&&Ei[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=ji(e),e.length>1){var i=e.map(function(u){return Qn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var o=Ei[t],a=qs(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;va._pt=0,h.init(e,n?u+n:u,va,0,[e]),h.render(1,h),va._pt&&Vp(1,va)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Qn.to(e,Fi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return rn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Do(e.ease,Kl.ease)),t_(Kl,e||{})},config:function(e){return t_(Ri,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Ei[a]&&!Oi[a]&&Ql(t+" effect requires "+a+" plugin.")}),fp[t]=function(a,l,c){return n(ji(a),Fi(l||{},s),c)},o&&(Jn.prototype[t]=function(a,l,c){return this.add(fp[t](a,kr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Pt[e]=Do(t)},parseEase:function(e,t){return arguments.length?Do(e,t):Pt},getById:function(e){return rn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Jn(e),i,s;for(n.smoothChildTiming=Ci(e.smoothChildTiming),rn.remove(n),n._dp=0,n._time=n._tTime=rn._time,i=rn._first;i;)s=i._next,(t||!(!i._dur&&i instanceof _n&&i.vars.onComplete===i._targets[0]))&&Br(n,i,i._start-i._delay),i=s;return Br(rn,n,0),n},context:function(e,t){return e?new O_(e,t):tn},matchMedia:function(e){return new CS(e)},matchMediaRefresh:function(){return No.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||nc()},addEventListener:function(e,t){var n=Wu[e]||(Wu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Wu[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:sS,wrapYoyo:oS,distribute:b_,random:w_,snap:T_,normalize:rS,getUnit:Vn,clamp:eS,splitColor:P_,toArray:ji,selector:bp,mapRange:A_,pipe:nS,unitize:iS,interpolate:aS,shuffle:S_},install:h_,effects:fp,ticker:Ai,updateRoot:Jn.updateRoot,plugins:Ei,globalTimeline:rn,core:{PropTween:pi,globals:f_,Tween:_n,Timeline:Jn,Animation:tc,getCache:qs,_removeLinkedListItem:eh,reverting:function(){return Hn},context:function(e){return e&&tn&&(tn.data.push(e),e._ctx=tn),tn},suppressOverwrites:function(e){return Ep=e}}};di("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Ku[r]=_n[r]});Ai.add(Jn.updateRoot);va=Ku.to({},{duration:0});RS=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},PS=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=RS(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},_p=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(Dn(s)&&(l={},di(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}PS(a,s)}}}},Qn=Ku.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Hn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},_p("roundProps",Tp),_p("modifiers"),_p("snap",T_))||Ku;_n.version=Jn.version=Qn.version="3.15.1";u_=1;Ap()&&Ta();IS=Pt.Power0,LS=Pt.Power1,DS=Pt.Power2,NS=Pt.Power3,US=Pt.Power4,OS=Pt.Linear,FS=Pt.Quad,BS=Pt.Cubic,kS=Pt.Quart,zS=Pt.Quint,GS=Pt.Strong,HS=Pt.Elastic,VS=Pt.Back,WS=Pt.SteppedEase,XS=Pt.Bounce,qS=Pt.Sine,YS=Pt.Expo,ZS=Pt.Circ});var F_,$s,Aa,Kp,Go,$S,B_,Qp,JS,ds,zo,Ca,Ea,k_,jp,KS,QS,zr,Yp,jS,eb,tb,nb,Y_,Z_,ib,rb,sb,ob,ab,lb,sn,Pi,cb,$_,ub,J_,K_,Zp,Bi,z_,Ra,$p,G_,H_,Q_,j_,Ks,Js,V_,hb,Qs,fs,fb,W_,db,pb,rh,sc,ex,tx,X_,em,Jp,oc,sh,qp,mb,Bo,rc,ko,nx,gb,_b,q_,xb,tm,ix=ct(()=>{Xp();JS=function(){return typeof window<"u"},ds={},zo=180/Math.PI,Ca=Math.PI/180,Ea=Math.atan2,k_=1e8,jp=/([A-Z])/g,KS=/(left|right|width|margin|padding|x)/i,QS=/[\s,\(]\S/,zr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Yp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},jS=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},eb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},tb=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},nb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Y_=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Z_=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},ib=function(e,t,n){return e.style[t]=n},rb=function(e,t,n){return e.style.setProperty(t,n)},sb=function(e,t,n){return e._gsap[t]=n},ob=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},ab=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},lb=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},sn="transform",Pi=sn+"Origin",cb=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in ds&&s){if(this.tfm=this.tfm||{},e!=="transform")e=zr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=fs(i,a)}):this.tfm[e]=o.x?o[e]:fs(i,e),e===Pi&&(this.tfm.zOrigin=o.zOrigin);else return zr.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(sn)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Pi,t,"")),e=sn}(s||t)&&this.props.push(e,t,s[e])},$_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},ub=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(jp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Qp(),(!s||!s.isStart)&&!n[sn]&&($_(n),i.zOrigin&&n[Pi]&&(n[Pi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},J_=function(e,t){var n={target:e,props:[],revert:ub,save:cb};return e._gsap||Qn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Zp=function(e,t){var n=$s.createElementNS?$s.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):$s.createElement(e);return n&&n.style?n:$s.createElement(e)},Bi=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(jp,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,Ra(t)||t,1)||""},z_="O,Moz,ms,Ms,Webkit".split(","),Ra=function(e,t,n){var i=t||Go,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(z_[o]+e in s););return o<0?null:(o===3?"ms":o>=0?z_[o]:"")+e},$p=function(){JS()&&window.document&&(F_=window,$s=F_.document,Aa=$s.documentElement,Go=Zp("div")||{style:{}},$S=Zp("div"),sn=Ra(sn),Pi=sn+"Origin",Go.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",K_=!!Ra("perspective"),Qp=Qn.core.reverting,Kp=1)},G_=function(e){var t=e.ownerSVGElement,n=Zp("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Aa.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Aa.removeChild(n),s},H_=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Q_=function(e){var t,n;try{t=e.getBBox()}catch{t=G_(e),n=1}return t&&(t.width||t.height)||n||(t=G_(e)),t&&!t.width&&!t.x&&!t.y?{x:+H_(e,["x","cx","x1"])||0,y:+H_(e,["y","cy","y1"])||0,width:0,height:0}:t},j_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Q_(e))},Ks=function(e,t){if(t){var n=e.style,i;t in ds&&t!==Pi&&(t=sn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(jp,"-$1").toLowerCase())):n.removeAttribute(t)}},Js=function(e,t,n,i,s,o){var a=new pi(e._pt,t,n,0,1,o?Z_:Y_);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},V_={deg:1,rad:1,turn:1},hb={grid:1,flex:1},Qs=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Go.style,l=KS.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=i==="px",f=i==="%",p,g,m,_;if(i===o||!s||V_[i]||V_[o])return s;if(o!=="px"&&!d&&(s=r(e,t,n,"px")),_=e.getCTM&&j_(e),(f||o==="%")&&(ds[t]||~t.indexOf("adius")))return p=_?e.getBBox()[l?"width":"height"]:e[u],fn(f?s/p*h:s/100*p);if(a[l?"width":"height"]=h+(d?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===$s||!g.appendChild)&&(g=$s.body),m=g._gsap,m&&f&&m.width&&l&&m.time===Ai.time&&!m.uncache)return fn(s/m.width*h);if(f&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=h+i,p=e[u],y?e.style[t]=y:Ks(e,t)}else(f||o==="%")&&!hb[Bi(g,"display")]&&(a.position=Bi(e,"position")),g===e&&(a.position="static"),g.appendChild(Go),p=Go[u],g.removeChild(Go),a.position="absolute";return l&&f&&(m=qs(g),m.time=Ai.time,m.width=g[u]),fn(d?p*s/h:p&&s?h/p*s:0)},fs=function(e,t,n,i){var s;return Kp||$p(),t in zr&&t!=="transform"&&(t=zr[t],~t.indexOf(",")&&(t=t.split(",")[0])),ds[t]&&t!=="transform"?(s=oc(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:sh(Bi(e,Pi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=rh[t]&&rh[t](e,t,n)||Bi(e,t)||Np(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Qs(e,t,s,n)+n:s},fb=function(e,t,n,i){if(!n||n==="none"){var s=Ra(t,e,1),o=s&&Bi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Bi(e,"borderTopColor"))}var a=new pi(this._pt,e.style,t,0,1,Hp),l=0,c=0,u,h,d,f,p,g,m,_,y,S,v,E;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Bi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=Bi(e,t)||i,g?e.style[t]=g:Ks(e,t)),u=[n,i],Op(u),n=u[0],i=u[1],d=n.match(Uo)||[],E=i.match(Uo)||[],E.length){for(;h=Uo.exec(i);)m=h[0],y=i.substring(l,h.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,v=g.substr((f+"").length),m.charAt(1)==="="&&(m=Oo(f,m)+v),_=parseFloat(m),S=m.substr((_+"").length),l=Uo.lastIndex-S.length,S||(S=S||Ri.units[t]||v,l===i.length&&(i+=S,a.e+=S)),v!==S&&(f=Qs(e,t,g,S)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:f,c:_-f,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?Z_:Y_;return Rp.test(i)&&(a.e=0),this._pt=a,a},W_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},db=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=W_[n]||n,t[1]=W_[i]||i,t.join(" ")},pb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],ds[a]&&(l=1,a=a==="transformOrigin"?Pi:sn),Ks(n,a);l&&(Ks(n,sn),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",oc(n,1),o.uncache=1,$_(i)))}},rh={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new pi(e._pt,t,n,0,0,pb);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},sc=[1,0,0,1,0,0],ex={},tx=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},X_=function(e){var t=Bi(e,sn);return tx(t)?sc:t.substr(7).match(Cp).map(fn)},em=function(e,t){var n=e._gsap||qs(e),i=e.style,s=X_(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?sc:s):(s===sc&&!e.offsetParent&&e!==Aa&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Aa.appendChild(e)),s=X_(e),l?i.display=l:Ks(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Aa.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Jp=function(e,t,n,i,s,o){var a=e._gsap,l=s||em(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,f=l[0],p=l[1],g=l[2],m=l[3],_=l[4],y=l[5],S=t.split(" "),v=parseFloat(S[0])||0,E=parseFloat(S[1])||0,T,x,w,D;n?l!==sc&&(x=f*m-p*g)&&(w=v*(m/x)+E*(-g/x)+(g*y-m*_)/x,D=v*(-p/x)+E*(f/x)-(f*y-p*_)/x,v=w,E=D):(T=Q_(e),v=T.x+(~S[0].indexOf("%")?v/100*T.width:v),E=T.y+(~(S[1]||S[0]).indexOf("%")?E/100*T.height:E)),i||i!==!1&&a.smooth?(_=v-c,y=E-u,a.xOffset=h+(_*f+y*g)-_,a.yOffset=d+(_*p+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=E,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Pi]="0px 0px",o&&(Js(o,a,"xOrigin",c,v),Js(o,a,"yOrigin",u,E),Js(o,a,"xOffset",h,a.xOffset),Js(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",v+" "+E)},oc=function(e,t){var n=e._gsap||new Fp(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Bi(e,Pi)||"0",u,h,d,f,p,g,m,_,y,S,v,E,T,x,w,D,R,H,z,G,q,$,te,J,b,P,M,F,Q,Y,O,ie;return u=h=d=g=m=_=y=S=v=0,f=p=1,n.svg=!!(e.getCTM&&j_(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[sn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[sn]!=="none"?l[sn]:"")),i.scale=i.rotate=i.translate="none"),x=em(e,n.svg),n.svg&&(n.uncache?(b=e.getBBox(),c=n.xOrigin-b.x+"px "+(n.yOrigin-b.y)+"px",J=""):J=!t&&e.getAttribute("data-svg-origin"),Jp(e,J||c,!!J||n.originIsAbsolute,n.smooth!==!1,x)),E=n.xOrigin||0,T=n.yOrigin||0,x!==sc&&(H=x[0],z=x[1],G=x[2],q=x[3],u=$=x[4],h=te=x[5],x.length===6?(f=Math.sqrt(H*H+z*z),p=Math.sqrt(q*q+G*G),g=H||z?Ea(z,H)*zo:0,y=G||q?Ea(G,q)*zo+g:0,y&&(p*=Math.abs(Math.cos(y*Ca))),n.svg&&(u-=E-(E*H+T*G),h-=T-(E*z+T*q))):(ie=x[6],Y=x[7],M=x[8],F=x[9],Q=x[10],O=x[11],u=x[12],h=x[13],d=x[14],w=Ea(ie,Q),m=w*zo,w&&(D=Math.cos(-w),R=Math.sin(-w),J=$*D+M*R,b=te*D+F*R,P=ie*D+Q*R,M=$*-R+M*D,F=te*-R+F*D,Q=ie*-R+Q*D,O=Y*-R+O*D,$=J,te=b,ie=P),w=Ea(-G,Q),_=w*zo,w&&(D=Math.cos(-w),R=Math.sin(-w),J=H*D-M*R,b=z*D-F*R,P=G*D-Q*R,O=q*R+O*D,H=J,z=b,G=P),w=Ea(z,H),g=w*zo,w&&(D=Math.cos(w),R=Math.sin(w),J=H*D+z*R,b=$*D+te*R,z=z*D-H*R,te=te*D-$*R,H=J,$=b),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),f=fn(Math.sqrt(H*H+z*z+G*G)),p=fn(Math.sqrt(te*te+ie*ie)),w=Ea($,te),y=Math.abs(w)>2e-4?w*zo:0,v=O?1/(O<0?-O:O):0),n.svg&&(J=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!tx(Bi(e,sn)),J&&e.setAttribute("transform",J))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(f*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=fn(f),n.scaleY=fn(p),n.rotation=fn(g)+a,n.rotationX=fn(m)+a,n.rotationY=fn(_)+a,n.skewX=y+a,n.skewY=S+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Pi]=sh(c)),n.xOffset=n.yOffset=0,n.force3D=Ri.force3D,n.renderTransform=n.svg?gb:K_?nx:mb,n.uncache=0,n},sh=function(e){return(e=e.split(" "))[0]+" "+e[1]},qp=function(e,t,n){var i=Vn(t);return fn(parseFloat(t)+parseFloat(Qs(e,"x",n+"px",i)))+i},mb=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,nx(e,t)},Bo="0deg",rc="0px",ko=") ",nx=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,g=n.scaleY,m=n.transformPerspective,_=n.force3D,y=n.target,S=n.zOrigin,v="",E=_==="auto"&&e&&e!==1||_===!0;if(S&&(h!==Bo||u!==Bo)){var T=parseFloat(u)*Ca,x=Math.sin(T),w=Math.cos(T),D;T=parseFloat(h)*Ca,D=Math.cos(T),o=qp(y,o,x*D*-S),a=qp(y,a,-Math.sin(T)*-S),l=qp(y,l,w*D*-S+S)}m!==rc&&(v+="perspective("+m+ko),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(E||o!==rc||a!==rc||l!==rc)&&(v+=l!==rc||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+ko),c!==Bo&&(v+="rotate("+c+ko),u!==Bo&&(v+="rotateY("+u+ko),h!==Bo&&(v+="rotateX("+h+ko),(d!==Bo||f!==Bo)&&(v+="skew("+d+", "+f+ko),(p!==1||g!==1)&&(v+="scale("+p+", "+g+ko),y.style[sn]=v||"translate(0, 0)"},gb=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,g=n.yOrigin,m=n.xOffset,_=n.yOffset,y=n.forceCSS,S=parseFloat(o),v=parseFloat(a),E,T,x,w,D;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ca,c*=Ca,E=Math.cos(l)*h,T=Math.sin(l)*h,x=Math.sin(l-c)*-d,w=Math.cos(l-c)*d,c&&(u*=Ca,D=Math.tan(c-u),D=Math.sqrt(1+D*D),x*=D,w*=D,u&&(D=Math.tan(u),D=Math.sqrt(1+D*D),E*=D,T*=D)),E=fn(E),T=fn(T),x=fn(x),w=fn(w)):(E=h,w=d,T=x=0),(S&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(S=Qs(f,"x",o,"px"),v=Qs(f,"y",a,"px")),(p||g||m||_)&&(S=fn(S+p-(p*E+g*x)+m),v=fn(v+g-(p*T+g*w)+_)),(i||s)&&(D=f.getBBox(),S=fn(S+i/100*D.width),v=fn(v+s/100*D.height)),D="matrix("+E+","+T+","+x+","+w+","+S+","+v+")",f.setAttribute("transform",D),y&&(f.style[sn]=D)},_b=function(e,t,n,i,s){var o=360,a=Dn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?zo:1),c=l-i,u=i+c+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*k_)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*k_)%o-~~(c/o)*o)),e._pt=d=new pi(e._pt,t,n,i,c,jS),d.e=u,d.u="deg",e._props.push(n),d},q_=function(e,t){for(var n in t)e[n]=t[n];return e},xb=function(e,t,n){var i=q_({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,d,f,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[sn]=t,a=oc(n,1),Ks(n,sn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[sn],o[sn]=t,a=oc(n,1),o[sn]=c);for(l in ds)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=Vn(c),p=Vn(u),h=f!==p?Qs(n,l,c,p):parseFloat(c),d=parseFloat(u),e._pt=new pi(e._pt,a,l,h,d-h,Yp),e._pt.u=p||0,e._props.push(l));q_(a,i)};di("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});rh[e>1?"border"+r:r]=function(a,l,c,u,h){var d,f;if(arguments.length<4)return d=o.map(function(p){return fs(a,p,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(u+"").split(" "),f={},o.forEach(function(p,g){return f[p]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,h)}});tm={name:"css",register:$p,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,d,f,p,g,m,_,y,S,v,E,T,x,w,D;Kp||$p(),this.styles=this.styles||J_(e),w=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(Ei[g]&&kp(g,t,n,i,e,s)))){if(f=typeof u,p=rh[g],f==="function"&&(u=u.call(n,i,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=wa(u)),p)p(this,e,g,u,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",us.lastIndex=0,us.test(c)||(m=Vn(c),_=Vn(u),_?m!==_&&(c=Qs(e,g,c,_)+_):m&&(u+=m)),this.add(a,"setProperty",c,u,i,s,0,0,g),o.push(g),w.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,s):l[g],Dn(c)&&~c.indexOf("random(")&&(c=wa(c)),Vn(c+"")||c==="auto"||(c+=Ri.units[g]||Vn(fs(e,g))||""),(c+"").charAt(1)==="="&&(c=fs(e,g))):c=fs(e,g),d=parseFloat(c),y=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),h=parseFloat(u),g in zr&&(g==="autoAlpha"&&(d===1&&fs(e,"visibility")==="hidden"&&h&&(d=0),w.push("visibility",0,a.visibility),Js(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=zr[g],~g.indexOf(",")&&(g=g.split(",")[0]))),S=g in ds,S){if(this.styles.save(g),D=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=Bi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=u,u=Bi(e,"perspective"),R?e.style.perspective=R:Ks(e,"perspective")}h=parseFloat(u)}if(v||(E=e._gsap,E.renderTransform&&!t.parseTransform||oc(e,t.parseTransform),T=t.smoothOrigin!==!1&&E.smooth,v=this._pt=new pi(this._pt,a,sn,0,1,E.renderTransform,E,0,-1),v.dep=1),g==="scale")this._pt=new pi(this._pt,E,"scaleY",E.scaleY,(y?Oo(E.scaleY,y+h):h)-E.scaleY||0,Yp),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){w.push(Pi,0,a[Pi]),u=db(u),E.svg?Jp(e,u,0,T,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==E.zOrigin&&Js(this,E,"zOrigin",E.zOrigin,_),Js(this,a,g,sh(c),sh(u)));continue}else if(g==="svgOrigin"){Jp(e,u,1,T,0,this);continue}else if(g in ex){_b(this,E,g,d,y?Oo(d,y+u):u);continue}else if(g==="smoothOrigin"){Js(this,E,"smooth",E.smooth,u);continue}else if(g==="force3D"){E[g]=u;continue}else if(g==="transform"){xb(this,u,e);continue}}else g in a||(g=Ra(g)||g);if(S||(h||h===0)&&(d||d===0)&&!QS.test(u)&&g in a)m=(c+"").substr((d+"").length),h||(h=0),_=Vn(u)||(g in Ri.units?Ri.units[g]:m),m!==_&&(d=Qs(e,g,c,_)),this._pt=new pi(this._pt,S?E:a,g,d,(y?Oo(d,y+h):h)-d,!S&&(_==="px"||g==="zIndex")&&t.autoRound!==!1?nb:Yp),this._pt.u=_||0,S&&D!==u?(this._pt.b=c,this._pt.e=D,this._pt.r=tb):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=eb);else if(g in a)fb.call(this,e,g,c,y?y+u:u);else if(g in e)this.add(e,g,c||e[g],y?y+u:u,i,s);else if(g!=="parseTransform"){ju(g,u);continue}S||(g in a?w.push(g,0,a[g]):typeof e[g]=="function"?w.push(g,2,e[g]()):w.push(g,1,c||e[g])),o.push(g)}}x&&Wp(this)},render:function(e,t){if(t.tween._time||!Qp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:fs,aliases:zr,getSetter:function(e,t,n){var i=zr[t];return i&&i.indexOf(",")<0&&(t=i),t in ds&&t!==Pi&&(e._gsap.x||fs(e,"x"))?n&&B_===n?t==="scale"?ob:sb:(B_=n||{})&&(t==="scale"?ab:lb):e.style&&!Qu(e.style[t])?ib:~t.indexOf("-")?rb:ih(e,t)},core:{_removeProperty:Ks,_getMatrix:em}};Qn.utils.checkPrefix=Ra;Qn.core.getStyleSaver=J_;(function(r,e,t,n){var i=di(r+","+e+","+t,function(s){ds[s]=1});di(e,function(s){Ri.units[s]="deg",ex[s]=1}),zr[i[13]]=r+","+e,di(n,function(s){var o=s.split(":");zr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");di("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Ri.units[r]="px"});Qn.registerPlugin(tm)});var ut,iR,rx=ct(()=>{Xp();ix();ut=Qn.registerPlugin(tm)||Qn,iR=ut.core.Tween});function sx(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function yb(r,e,t){return e&&sx(r.prototype,e),t&&sx(r,t),r}var Wn,lh,vb,Ii,js,eo,Ia,ax,Ho,La,lx,ps,Mr,cx,ux,hx,Pa,pt,Sr,lc,nm,Mb,gs,cc,gi,mi,oh,ah,im,ch,jn,En,_i,Sb,ms,uh,ac,ox,fx,dx,dn,px=ct(()=>{ux=function(){return Wn||typeof window<"u"&&(Wn=window.gsap)&&Wn.registerPlugin&&Wn},hx=1,Pa=[],pt=[],Sr=[],lc=Date.now,nm=function(e,t){return t},Mb=function(){var e=La.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,pt),i.push.apply(i,Sr),pt=n,Sr=i,nm=function(o,a){return t[o](a)}},gs=function(e,t){return~Sr.indexOf(e)&&Sr[Sr.indexOf(e)+1][t]},cc=function(e){return!!~lx.indexOf(e)},gi=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},mi=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},oh="scrollLeft",ah="scrollTop",im=function(){return ps&&ps.isPressed||pt.cache++},ch=function(e,t){var n=function i(s){if(s||s===0){hx&&Ii.history.scrollRestoration!=="manual"&&(Ii.history.scrollRestoration="manual");var o=ps&&ps.isPressed;s=i.v=Math.round(s)||(ps&&ps.iOS?1:0),e(s),i.cacheID=pt.cache,o&&nm("ss",s)}else(t||pt.cache!==i.cacheID||nm("ref"))&&(i.cacheID=pt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},jn={s:oh,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ch(function(r){return arguments.length?Ii.scrollTo(r,En.sc()):Ii.pageXOffset||js[oh]||eo[oh]||Ia[oh]||0})},En={s:ah,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:jn,sc:ch(function(r){return arguments.length?Ii.scrollTo(jn.sc(),r):Ii.pageYOffset||js[ah]||eo[ah]||Ia[ah]||0})},_i=function(e,t){return(t&&t._ctx&&t._ctx.selector||Wn.utils.toArray)(e)[0]||(typeof e=="string"&&Wn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Sb=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},ms=function(e,t){var n=t.s,i=t.sc;cc(e)&&(e=js.scrollingElement||eo);var s=pt.indexOf(e),o=i===En.sc?1:2;!~s&&(s=pt.push(e)-1),pt[s+o]||gi(e,"scroll",im);var a=pt[s+o],l=a||(pt[s+o]=ch(gs(e,n),!0)||(cc(e)?i:ch(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Wn.getProperty(e,"scrollBehavior")==="smooth"),l},uh=function(e,t,n){var i=e,s=e,o=lc(),a=o,l=t||50,c=Math.max(500,l*3),u=function(p,g){var m=lc();g||m-o>l?(s=i,i=p,a=o,o=m):n?i+=p:i=s+(p-s)/(m-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},d=function(p){var g=a,m=s,_=lc();return(p||p===0)&&p!==i&&u(p),o===a||_-a>c?0:(i+(n?m:-m))/((n?_:o)-g)*1e3};return{update:u,reset:h,getVelocity:d}},ac=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},ox=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},fx=function(){La=Wn.core.globals().ScrollTrigger,La&&La.core&&Mb()},dx=function(e){return Wn=e||ux(),!lh&&Wn&&typeof document<"u"&&document.body&&(Ii=window,js=document,eo=js.documentElement,Ia=js.body,lx=[Ii,js,eo,Ia],vb=Wn.utils.clamp,cx=Wn.core.context||function(){},Ho="onpointerenter"in Ia?"pointer":"mouse",ax=dn.isTouch=Ii.matchMedia&&Ii.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Ii||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Mr=dn.eventTypes=("ontouchstart"in eo?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in eo?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return hx=0},500),lh=1),La||fx(),lh};jn.op=En;pt.cache=0;dn=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){lh||dx(Wn)||console.warn("Please gsap.registerPlugin(Observer)"),La||fx();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,d=n.onStopDelay,f=n.ignore,p=n.wheelSpeed,g=n.event,m=n.onDragStart,_=n.onDragEnd,y=n.onDrag,S=n.onPress,v=n.onRelease,E=n.onRight,T=n.onLeft,x=n.onUp,w=n.onDown,D=n.onChangeX,R=n.onChangeY,H=n.onChange,z=n.onToggleX,G=n.onToggleY,q=n.onHover,$=n.onHoverEnd,te=n.onMove,J=n.ignoreCheck,b=n.isNormalizer,P=n.onGestureStart,M=n.onGestureEnd,F=n.onWheel,Q=n.onEnable,Y=n.onDisable,O=n.onClick,ie=n.scrollSpeed,ye=n.capture,pe=n.allowClicks,ve=n.lockAxis,Re=n.onLockAxis;this.target=a=_i(a)||eo,this.vars=n,f&&(f=Wn.utils.toArray(f)),i=i||1e-9,s=s||0,p=p||1,ie=ie||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Ii.getComputedStyle(Ia).lineHeight)||22);var tt,Le,Ue,Te,le,Me,ge,Z=this,Se=0,ke=0,Pe=n.passive||!u&&n.passive!==!1,De=ms(a,jn),Xe=ms(a,En),ze=De(),V=Xe(),Ne=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Mr[0]==="pointerdown",Oe=cc(a),Ge=a.ownerDocument||js,xe=[0,0,0],$e=[0,0,0],Ee=0,We=function(){return Ee=lc()},N=function(me,W){return(Z.event=me)&&f&&Sb(me.target,f)||W&&Ne&&me.pointerType!=="touch"||J&&J(me,W)},C=function(){Z._vx.reset(),Z._vy.reset(),Le.pause(),h&&h(Z)},ne=function(){var me=Z.deltaX=ox(xe),W=Z.deltaY=ox($e),re=Math.abs(me)>=i,he=Math.abs(W)>=i;H&&(re||he)&&H(Z,me,W,xe,$e),re&&(E&&Z.deltaX>0&&E(Z),T&&Z.deltaX<0&&T(Z),D&&D(Z),z&&Z.deltaX<0!=Se<0&&z(Z),Se=Z.deltaX,xe[0]=xe[1]=xe[2]=0),he&&(w&&Z.deltaY>0&&w(Z),x&&Z.deltaY<0&&x(Z),R&&R(Z),G&&Z.deltaY<0!=ke<0&&G(Z),ke=Z.deltaY,$e[0]=$e[1]=$e[2]=0),(Te||Ue)&&(te&&te(Z),Ue&&(m&&Ue===1&&m(Z),y&&y(Z),Ue=0),Te=!1),Me&&!(Me=!1)&&Re&&Re(Z),le&&(F(Z),le=!1),tt=0},be=function(me,W,re){xe[re]+=me,$e[re]+=W,Z._vx.update(me),Z._vy.update(W),c?tt||(tt=requestAnimationFrame(ne)):ne()},_e=function(me,W){ve&&!ge&&(Z.axis=ge=Math.abs(me)>Math.abs(W)?"x":"y",Me=!0),ge!=="y"&&(xe[2]+=me,Z._vx.update(me,!0)),ge!=="x"&&($e[2]+=W,Z._vy.update(W,!0)),c?tt||(tt=requestAnimationFrame(ne)):ne()},Ae=function(me){if(!N(me,1)){me=ac(me,u);var W=me.clientX,re=me.clientY,he=W-Z.x,ue=re-Z.y,we=Z.isDragging;Z.x=W,Z.y=re,(we||(he||ue)&&(Math.abs(Z.startX-W)>=s||Math.abs(Z.startY-re)>=s))&&(Ue||(Ue=we?2:1),we||(Z.isDragging=!0),_e(he,ue))}},Ie=Z.onPress=function(oe){N(oe,1)||oe&&oe.button||(Z.axis=ge=null,Le.pause(),Z.isPressed=!0,oe=ac(oe),Se=ke=0,Z.startX=Z.x=oe.clientX,Z.startY=Z.y=oe.clientY,Z._vx.reset(),Z._vy.reset(),gi(b?a:Ge,Mr[1],Ae,Pe,!0),Z.deltaX=Z.deltaY=0,S&&S(Z))},U=Z.onRelease=function(oe){if(!N(oe,1)){mi(b?a:Ge,Mr[1],Ae,!0);var me=!isNaN(Z.y-Z.startY),W=Z.isDragging,re=W&&(Math.abs(Z.x-Z.startX)>3||Math.abs(Z.y-Z.startY)>3),he=ac(oe);!re&&me&&(Z._vx.reset(),Z._vy.reset(),u&&pe&&Wn.delayedCall(.08,function(){if(lc()-Ee>300&&!oe.defaultPrevented){if(oe.target.click)oe.target.click();else if(Ge.createEvent){var ue=Ge.createEvent("MouseEvents");ue.initMouseEvent("click",!0,!0,Ii,1,he.screenX,he.screenY,he.clientX,he.clientY,!1,!1,!1,!1,0,null),oe.target.dispatchEvent(ue)}}})),Z.isDragging=Z.isGesturing=Z.isPressed=!1,h&&W&&!b&&Le.restart(!0),Ue&&ne(),_&&W&&_(Z),v&&v(Z,re)}},L=function(me){return me.touches&&me.touches.length>1&&(Z.isGesturing=!0)&&P(me,Z.isDragging)},B=function(){return(Z.isGesturing=!1)||M(Z)},X=function(me){if(!N(me)){var W=De(),re=Xe();be((W-ze)*ie,(re-V)*ie,1),ze=W,V=re,h&&Le.restart(!0)}},A=function(me){if(!N(me)){me=ac(me,u),F&&(le=!0);var W=(me.deltaMode===1?l:me.deltaMode===2?Ii.innerHeight:1)*p;be(me.deltaX*W,me.deltaY*W,0),h&&!b&&Le.restart(!0)}},k=function(me){if(!N(me)){var W=me.clientX,re=me.clientY,he=W-Z.x,ue=re-Z.y;Z.x=W,Z.y=re,Te=!0,h&&Le.restart(!0),(he||ue)&&_e(he,ue)}},ee=function(me){Z.event=me,q(Z)},se=function(me){Z.event=me,$(Z)},de=function(me){return N(me)||ac(me,u)&&O(Z)};Le=Z._dc=Wn.delayedCall(d||.25,C).pause(),Z.deltaX=Z.deltaY=0,Z._vx=uh(0,50,!0),Z._vy=uh(0,50,!0),Z.scrollX=De,Z.scrollY=Xe,Z.isDragging=Z.isGesturing=Z.isPressed=!1,cx(this),Z.enable=function(oe){return Z.isEnabled||(gi(Oe?Ge:a,"scroll",im),o.indexOf("scroll")>=0&&gi(Oe?Ge:a,"scroll",X,Pe,ye),o.indexOf("wheel")>=0&&gi(a,"wheel",A,Pe,ye),(o.indexOf("touch")>=0&&ax||o.indexOf("pointer")>=0)&&(gi(a,Mr[0],Ie,Pe,ye),gi(Ge,Mr[2],U),gi(Ge,Mr[3],U),pe&&gi(a,"click",We,!0,!0),O&&gi(a,"click",de),P&&gi(Ge,"gesturestart",L),M&&gi(Ge,"gestureend",B),q&&gi(a,Ho+"enter",ee),$&&gi(a,Ho+"leave",se),te&&gi(a,Ho+"move",k)),Z.isEnabled=!0,Z.isDragging=Z.isGesturing=Z.isPressed=Te=Ue=!1,Z._vx.reset(),Z._vy.reset(),ze=De(),V=Xe(),oe&&oe.type&&Ie(oe),Q&&Q(Z)),Z},Z.disable=function(){Z.isEnabled&&(Pa.filter(function(oe){return oe!==Z&&cc(oe.target)}).length||mi(Oe?Ge:a,"scroll",im),Z.isPressed&&(Z._vx.reset(),Z._vy.reset(),mi(b?a:Ge,Mr[1],Ae,!0)),mi(Oe?Ge:a,"scroll",X,ye),mi(a,"wheel",A,ye),mi(a,Mr[0],Ie,ye),mi(Ge,Mr[2],U),mi(Ge,Mr[3],U),mi(a,"click",We,!0),mi(a,"click",de),mi(Ge,"gesturestart",L),mi(Ge,"gestureend",B),mi(a,Ho+"enter",ee),mi(a,Ho+"leave",se),mi(a,Ho+"move",k),Z.isEnabled=Z.isPressed=Z.isDragging=!1,Y&&Y(Z))},Z.kill=Z.revert=function(){Z.disable();var oe=Pa.indexOf(Z);oe>=0&&Pa.splice(oe,1),ps===Z&&(ps=0)},Pa.push(Z),b&&cc(a)&&(ps=Z),Z.enable(g)},yb(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();dn.version="3.15.1";dn.create=function(r){return new dn(r)};dn.register=dx;dn.getAll=function(){return Pa.slice()};dn.getById=function(r){return Pa.filter(function(e){return e.vars.id===r})[0]};ux()&&Wn.registerPlugin(dn)});var qe,Oa,yt,Gt,Gi,Bt,_m,Eh,Sc,gc,hc,hh,ei,Rh,um,yi,mx,gx,Fa,Lx,rm,Dx,xi,hm,Nx,Ux,to,fm,xm,Ba,ym,no,dm,sm,fh,ti,om,nr,fc,_x,xx,bb,yx,vx,Gr,dc,Ox,Fx,Zo,Bx,kx,Tb,wb,Hr,dh,zi,ni,pc,Vo,uc,Da,Na,zx,Gx,vm,Mm,Xo,qo,_c,xc,yc,vc,An,er,za,Sm,Nn,tr,Eb,Mx,_s,Ah,Hx,Ab,bm,Cb,ph,zn,kn,mh,Sx,gh,Ch,Mh,_h,Sh,xt,pm,bc,bx,Ua,am,mc,$o,Rb,Vx,Jo,ki,Wx,Xx,Tm,qx,vi,Yo,Tx,Pb,Yx,wx,Wo,mm,bh,Mc,xs,gm,Th,Ib,lm,Lb,ka,xh,Db,wh,Ex,Nb,Ax,Zx,yh,Cx,ft,Rx,cm,vh,Ub,$x,Ob,Px,Ix,Fb,Jx=ct(()=>{px();fh=1,ti=Date.now,om=ti(),nr=0,fc=0,_x=function(e,t,n){var i=zi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},xx=function(e,t){return t&&(!zi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},bb=function r(){return fc&&requestAnimationFrame(r)},yx=function(){return Rh=1},vx=function(){return Rh=0},Gr=function(e){return e},dc=function(e){return Math.round(e*1e5)/1e5||0},Ox=function(){return typeof window<"u"},Fx=function(){return qe||Ox()&&(qe=window.gsap)&&qe.registerPlugin&&qe},Zo=function(e){return!!~_m.indexOf(e)},Bx=function(e){return(e==="Height"?ym:yt["inner"+e])||Gi["client"+e]||Bt["client"+e]},kx=function(e){return gs(e,"getBoundingClientRect")||(Zo(e)?function(){return wh.width=yt.innerWidth,wh.height=ym,wh}:function(){return _s(e)})},Tb=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=gs(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?Bx(s):e["client"+s])||0}},wb=function(e,t){return!t||~Sr.indexOf(e)?kx(e):function(){return wh}},Hr=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=gs(e,n))?o()-kx(e)()[s]:Zo(e)?(Gi[n]||Bt[n])-Bx(i):e[n]-e["offset"+i])},dh=function(e,t){for(var n=0;n<Fa.length;n+=3)(!t||~t.indexOf(Fa[n+1]))&&e(Fa[n],Fa[n+1],Fa[n+2])},zi=function(e){return typeof e=="string"},ni=function(e){return typeof e=="function"},pc=function(e){return typeof e=="number"},Vo=function(e){return typeof e=="object"},uc=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Da=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Na=Math.abs,zx="left",Gx="top",vm="right",Mm="bottom",Xo="width",qo="height",_c="Right",xc="Left",yc="Top",vc="Bottom",An="padding",er="margin",za="Width",Sm="Height",Nn="px",tr=function(e){return yt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Eb=function(e){var t=tr(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Mx=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},_s=function(e,t){var n=t&&tr(e)[um]!=="matrix(1, 0, 0, 1, 0, 0)"&&qe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Ah=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Hx=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},Ab=function(e){return function(t){return qe.utils.snap(Hx(e),t)}},bm=function(e){var t=qe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},Cb=function(e){return function(t,n){return bm(Hx(e))(t,n.direction)}},ph=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},zn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},kn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},mh=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Sx={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},gh={toggleActions:"play",anticipatePin:0},Ch={top:0,left:0,center:.5,bottom:1,right:1},Mh=function(e,t){if(zi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Ch?Ch[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},_h=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,d=s.indent,f=s.fontWeight,p=Gt.createElement("div"),g=Zo(n)||gs(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,_=g?Bt:n.tagName==="IFRAME"?n.contentDocument.body:n,y=e.indexOf("start")!==-1,S=y?c:u,v="border-color:"+S+";font-size:"+h+";color:"+S+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(v+=(i===En?vm:Mm)+":"+(o+parseFloat(d))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=v,p.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],Sh(p,0,i,y),p},Sh=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+za]=1,s["border"+a+za]=0,s[n.p]=t+"px",qe.set(e,s)},xt=[],pm={},bx=function(){return ti()-nr>34&&(bc||(bc=requestAnimationFrame(xs)))},Ua=function(){(!xi||!xi.isPressed||xi.startX>Bt.clientWidth)&&(pt.cache++,xi?bc||(bc=requestAnimationFrame(xs)):xs(),nr||Jo("scrollStart"),nr=ti())},am=function(){Ux=yt.innerWidth,Nx=yt.innerHeight},mc=function(e){pt.cache++,(e===!0||!ei&&!Dx&&!Gt.fullscreenElement&&!Gt.webkitFullscreenElement&&(!hm||Ux!==yt.innerWidth||Math.abs(yt.innerHeight-Nx)>yt.innerHeight*.25))&&Eh.restart(!0)},$o={},Rb=[],Vx=function r(){return kn(ft,"scrollEnd",r)||Wo(!0)},Jo=function(e){return $o[e]&&$o[e].map(function(t){return t()})||Rb},ki=[],Wx=function(e){for(var t=0;t<ki.length;t+=5)(!e||ki[t+4]&&ki[t+4].query===e)&&(ki[t].style.cssText=ki[t+1],ki[t].getBBox&&ki[t].setAttribute("transform",ki[t+2]||""),ki[t+3].uncache=1)},Xx=function(){pt.cache++,pt.forEach(function(e){return ni(e)&&(e.rec=e())})},Tm=function(e,t){var n;for(yi=0;yi<xt.length;yi++)n=xt[yi],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));no=!0,t&&Wx(t),t||Jo("revert")},qx=function(e,t){pt.cache++,(t||!vi)&&pt.forEach(function(n){return ni(n)&&n.cacheID++&&(n.rec=0)}),zi(e)&&(xm=e,yt.history.scrollRestoration!==e&&(yt.history.scrollRestoration=e))},Yo=0,Pb=function(){if(Tx!==Yo){var e=Tx=Yo;requestAnimationFrame(function(){return e===Yo&&Wo(!0)})}},Yx=function(){Bt.appendChild(Ba),ym=!xi&&Ba.offsetHeight||yt.innerHeight,Bt.removeChild(Ba)},wx=function(e){return Sc(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Wo=function(e,t){if(Gi=Gt.documentElement,Bt=Gt.body,_m=[yt,Gt,Gi,Bt],nr&&!e&&!no){zn(ft,"scrollEnd",Vx);return}Yx(),vi=ft.isRefreshing=!0,no||Xx();var n=Jo("refreshInit");Lx&&ft.sort(),t||Tm(),pt.forEach(function(i){ni(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),xt.slice(0).forEach(function(i){return i.refresh()}),no=!1,xt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),dm=1,wx(!0),xt.forEach(function(i){var s=Hr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),wx(!1),dm=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),pt.forEach(function(i){ni(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),qx(xm,1),Eh.pause(),Yo++,vi=2,xs(2),xt.forEach(function(i){return ni(i.vars.onRefresh)&&i.vars.onRefresh(i)}),vi=ft.isRefreshing=!1,Jo("refresh")},mm=0,bh=1,xs=function(e){if(e===2||!vi&&!no){ft.isUpdating=!0,Mc&&Mc.update(0);var t=xt.length,n=ti(),i=n-om>=50,s=t&&xt[0].scroll();if(bh=mm>s?-1:1,vi||(mm=s),i&&(nr&&!Rh&&n-nr>200&&(nr=0,Jo("scrollEnd")),hc=om,om=n),bh<0){for(yi=t;yi-- >0;)xt[yi]&&xt[yi].update(0,i);bh=1}else for(yi=0;yi<t;yi++)xt[yi]&&xt[yi].update(0,i);ft.isUpdating=!1}bc=0},gm=[zx,Gx,Mm,vm,er+vc,er+_c,er+yc,er+xc,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Th=gm.concat([Xo,qo,"boxSizing","max"+za,"max"+Sm,"position",er,An,An+yc,An+_c,An+vc,An+xc]),Ib=function(e,t,n){ka(n);var i=e._gsap;if(i.spacerIsNative)ka(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},lm=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=gm.length,o=t.style,a=e.style,l;s--;)l=gm[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Mm]=a[vm]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Xo]=Ah(e,jn)+Nn,o[qo]=Ah(e,En)+Nn,o[An]=a[er]=a[Gx]=a[zx]="0",ka(i),a[Xo]=a["max"+za]=n[Xo],a[qo]=a["max"+Sm]=n[qo],a[An]=n[An],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Lb=/([A-Z])/g,ka=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||qe.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Lb,"-$1").toLowerCase())}},xh=function(e){for(var t=Th.length,n=e.style,i=[],s=0;s<t;s++)i.push(Th[s],n[Th[s]]);return i.t=e,i},Db=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},wh={left:0,top:0},Ex=function(e,t,n,i,s,o,a,l,c,u,h,d,f,p){ni(e)&&(e=e(l)),zi(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?Mh("0"+e.substr(3),n):0));var g=f?f.time():0,m,_,y;if(f&&f.seek(0),isNaN(e)||(e=+e),pc(e))f&&(e=qe.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),a&&Sh(a,n,i,!0);else{ni(t)&&(t=t(l));var S=(e||"0").split(" "),v,E,T,x;y=_i(t,l)||Bt,v=_s(y)||{},(!v||!v.left&&!v.top)&&tr(y).display==="none"&&(x=y.style.display,y.style.display="block",v=_s(y),x?y.style.display=x:y.style.removeProperty("display")),E=Mh(S[0],v[i.d]),T=Mh(S[1]||"0",n),e=v[i.p]-c[i.p]-u+E+s-T,a&&Sh(a,T,i,n-T<20||a._isStart&&T>20),n-=n-T}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var w=e+n,D=o._isStart;m="scroll"+i.d2,Sh(o,w,i,D&&w>20||!D&&(h?Math.max(Bt[m],Gi[m]):o.parentNode[m])<=w+1),h&&(c=_s(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Nn))}return f&&y&&(m=_s(y),f.seek(d),_=_s(y),f._caScrollDist=m[i.p]-_[i.p],e=e/f._caScrollDist*d),f&&f.seek(g),f?e:Math.round(e)},Nb=/(webkit|moz|length|cssText|inset)/i,Ax=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===Bt){e._stOrig=s.cssText,a=tr(e);for(o in a)!+o&&!Nb.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;qe.core.getCache(e).uncache=1,t.appendChild(e)}},Zx=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},yh=function(e,t,n){var i={};i[t.p]="+="+n,qe.set(e,i)},Cx=function(e,t){var n=ms(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,h){var d=o.tween,f=l.onComplete,p={};c=c||n();var g=Zx(n,c,function(){d.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return g(c+u*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){pt.cache++,o.tween&&xs()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=qe.to(e,l),d};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},zn(e,"wheel",n.wheelHandler),ft.isTouch&&zn(e,"touchmove",n.wheelHandler),s},ft=(function(){function r(t,n){Oa||r.register(qe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),fm(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!fc){this.update=this.refresh=this.kill=Gr;return}n=Mx(zi(n)||pc(n)||n.nodeType?{trigger:n}:n,gh);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,d=s.trigger,f=s.pin,p=s.pinSpacing,g=s.invalidateOnRefresh,m=s.anticipatePin,_=s.onScrubComplete,y=s.onSnapComplete,S=s.once,v=s.snap,E=s.pinReparent,T=s.pinSpacer,x=s.containerAnimation,w=s.fastScrollEnd,D=s.preventOverlaps,R=n.horizontal||n.containerAnimation&&n.horizontal!==!1?jn:En,H=!h&&h!==0,z=_i(n.scroller||yt),G=qe.core.getCache(z),q=Zo(z),$=("pinType"in n?n.pinType:gs(z,"pinType")||q&&"fixed")==="fixed",te=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],J=H&&n.toggleActions.split(" "),b="markers"in n?n.markers:gh.markers,P=q?0:parseFloat(tr(z)["border"+R.p2+za])||0,M=this,F=n.onRefreshInit&&function(){return n.onRefreshInit(M)},Q=Tb(z,q,R),Y=wb(z,q),O=0,ie=0,ye=0,pe=ms(z,R),ve,Re,tt,Le,Ue,Te,le,Me,ge,Z,Se,ke,Pe,De,Xe,ze,V,Ne,Oe,Ge,xe,$e,Ee,We,N,C,ne,be,_e,Ae,Ie,U,L,B,X,A,k,ee,se;if(M._startClamp=M._endClamp=!1,M._dir=R,m*=45,M.scroller=z,M.scroll=x?x.time.bind(x):pe,Le=pe(),no&&pe.rec==null&&(pe.rec=Le),M.vars=n,i=i||n.animation,"refreshPriority"in n&&(Lx=1,n.refreshPriority===-9999&&(Mc=M)),G.tweenScroll=G.tweenScroll||{top:Cx(z,En),left:Cx(z,jn)},M.tweenTo=ve=G.tweenScroll[R.p],M.scrubDuration=function(re){L=pc(re)&&re,L?U?U.duration(re):U=qe.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:L,paused:!0,onComplete:function(){return _&&_(M)}}):(U&&U.progress(1).kill(),U=0)},i&&(i.vars.lazy=!1,i._initted&&!M.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),M.animation=i.pause(),i.scrollTrigger=M,M.scrubDuration(h),Ae=0,l||(l=i.vars.id)),v&&((!Vo(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Bt.style&&qe.set(q?[Bt,Gi]:z,{scrollBehavior:"auto"}),pt.forEach(function(re){return ni(re)&&re.target===(q?Gt.scrollingElement||Gi:z)&&(re.smooth=!1)}),tt=ni(v.snapTo)?v.snapTo:v.snapTo==="labels"?Ab(i):v.snapTo==="labelsDirectional"?Cb(i):v.directional!==!1?function(re,he){return bm(v.snapTo)(re,ti()-ie<500?0:he.direction)}:qe.utils.snap(v.snapTo),B=v.duration||{min:.1,max:2},B=Vo(B)?gc(B.min,B.max):gc(B,B),X=qe.delayedCall(v.delay||L/2||.1,function(){var re=pe(),he=ti()-ie<500,ue=ve.tween;if((he||Math.abs(M.getVelocity())<10)&&!ue&&!Rh&&O!==re){var we=(re-Te)/De,je=i&&!H?i.totalProgress():we,Qe=he?0:(je-Ie)/(ti()-hc)*1e3||0,lt=qe.utils.clamp(-we,1-we,Na(Qe/2)*Qe/.185),gt=we+(v.inertia===!1?0:lt),Ot,wt,Et=v,$t=Et.onStart,Rt=Et.onInterrupt,wn=Et.onComplete;if(Ot=tt(gt,M),pc(Ot)||(Ot=gt),wt=Math.max(0,Math.round(Te+Ot*De)),re<=le&&re>=Te&&wt!==re){if(ue&&!ue._initted&&ue.data<=Na(wt-re))return;v.inertia===!1&&(lt=Ot-we),ve(wt,{duration:B(Na(Math.max(Na(gt-je),Na(Ot-je))*.185/Qe/.05||0)),ease:v.ease||"power3",data:Na(wt-re),onInterrupt:function(){return X.restart(!0)&&Rt&&Da(M,Rt)},onComplete:function(){M.update(),O=pe(),i&&!H&&(U?U.resetTo("totalProgress",Ot,i._tTime/i._tDur):i.progress(Ot)),Ae=Ie=i&&!H?i.totalProgress():M.progress,y&&y(M),wn&&Da(M,wn)}},re,lt*De,wt-re-lt*De),$t&&Da(M,$t,ve.tween)}}else M.isActive&&O!==re&&X.restart(!0)}).pause()),l&&(pm[l]=M),d=M.trigger=_i(d||f!==!0&&f),se=d&&d._gsap&&d._gsap.stRevert,se&&(se=se(M)),f=f===!0?d:_i(f),zi(a)&&(a={targets:d,className:a}),f&&(p===!1||p===er||(p=!p&&f.parentNode&&f.parentNode.style&&tr(f.parentNode).display==="flex"?!1:An),M.pin=f,Re=qe.core.getCache(f),Re.spacer?Xe=Re.pinState:(T&&(T=_i(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),Re.spacerIsNative=!!T,T&&(Re.spacerState=xh(T))),Re.spacer=Ne=T||Gt.createElement("div"),Ne.classList.add("pin-spacer"),l&&Ne.classList.add("pin-spacer-"+l),Re.pinState=Xe=xh(f)),n.force3D!==!1&&qe.set(f,{force3D:!0}),M.spacer=Ne=Re.spacer,_e=tr(f),We=_e[p+R.os2],Ge=qe.getProperty(f),xe=qe.quickSetter(f,R.a,Nn),lm(f,Ne,_e),V=xh(f)),b){ke=Vo(b)?Mx(b,Sx):Sx,Z=_h("scroller-start",l,z,R,ke,0),Se=_h("scroller-end",l,z,R,ke,0,Z),Oe=Z["offset"+R.op.d2];var de=_i(gs(z,"content")||z);Me=this.markerStart=_h("start",l,de,R,ke,Oe,0,x),ge=this.markerEnd=_h("end",l,de,R,ke,Oe,0,x),x&&(ee=qe.quickSetter([Me,ge],R.a,Nn)),!$&&!(Sr.length&&gs(z,"fixedMarkers")===!0)&&(Eb(q?Bt:z),qe.set([Z,Se],{force3D:!0}),C=qe.quickSetter(Z,R.a,Nn),be=qe.quickSetter(Se,R.a,Nn))}if(x){var oe=x.vars.onUpdate,me=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){M.update(0,0,1),oe&&oe.apply(x,me||[])})}if(M.previous=function(){return xt[xt.indexOf(M)-1]},M.next=function(){return xt[xt.indexOf(M)+1]},M.revert=function(re,he){if(!he)return M.kill(!0);var ue=re!==!1||!M.enabled,we=ei;ue!==M.isReverted&&(ue&&(A=Math.max(pe(),M.scroll.rec||0),ye=M.progress,k=i&&i.progress()),Me&&[Me,ge,Z,Se].forEach(function(je){return je.style.display=ue?"none":"block"}),ue&&(ei=M,M.update(ue)),f&&(!E||!M.isActive)&&(ue?Ib(f,Ne,Xe):lm(f,Ne,tr(f),N)),ue||M.update(ue),ei=we,M.isReverted=ue)},M.refresh=function(re,he,ue,we){if(!((ei||!M.enabled)&&!he)){if(f&&re&&nr){zn(r,"scrollEnd",Vx);return}!vi&&F&&F(M),ei=M,ve.tween&&!ue&&(ve.tween.kill(),ve.tween=0),U&&U.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(ae){return ae.vars.immediateRender&&ae.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),M.isReverted||M.revert(!0,!0),M._subPinOffset=!1;var je=Q(),Qe=Y(),lt=x?x.duration():Hr(z,R),gt=De<=.01||!De,Ot=0,wt=we||0,Et=Vo(ue)?ue.end:n.end,$t=n.endTrigger||d,Rt=Vo(ue)?ue.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),wn=M.pinnedContainer=n.pinnedContainer&&_i(n.pinnedContainer,M),hi=d&&Math.max(0,xt.indexOf(M))||0,Mt=hi,_t,St,Yn,yr,gn,cn,Ji,Xl,ku,Hs,I,j,fe;for(b&&Vo(ue)&&(j=qe.getProperty(Z,R.p),fe=qe.getProperty(Se,R.p));Mt-- >0;)cn=xt[Mt],cn.end||cn.refresh(0,1)||(ei=M),Ji=cn.pin,Ji&&(Ji===d||Ji===f||Ji===wn)&&!cn.isReverted&&(Hs||(Hs=[]),Hs.unshift(cn),cn.revert(!0,!0)),cn!==xt[Mt]&&(hi--,Mt--);for(ni(Rt)&&(Rt=Rt(M)),Rt=_x(Rt,"start",M),Te=Ex(Rt,d,je,R,pe(),Me,Z,M,Qe,P,$,lt,x,M._startClamp&&"_startClamp")||(f?-.001:0),ni(Et)&&(Et=Et(M)),zi(Et)&&!Et.indexOf("+=")&&(~Et.indexOf(" ")?Et=(zi(Rt)?Rt.split(" ")[0]:"")+Et:(Ot=Mh(Et.substr(2),je),Et=zi(Rt)?Rt:(x?qe.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Te):Te)+Ot,$t=d)),Et=_x(Et,"end",M),le=Math.max(Te,Ex(Et||($t?"100% 0":lt),$t,je,R,pe()+Ot,ge,Se,M,Qe,P,$,lt,x,M._endClamp&&"_endClamp"))||-.001,Ot=0,Mt=hi;Mt--;)cn=xt[Mt]||{},Ji=cn.pin,Ji&&cn.start-cn._pinPush<=Te&&!x&&cn.end>0&&(_t=cn.end-(M._startClamp?Math.max(0,cn.start):cn.start),(Ji===d&&cn.start-cn._pinPush<Te||Ji===wn)&&isNaN(Rt)&&(Ot+=_t*(1-cn.progress)),Ji===f&&(wt+=_t));if(Te+=Ot,le+=Ot,M._startClamp&&(M._startClamp+=Ot),M._endClamp&&!vi&&(M._endClamp=le||-.001,le=Math.min(le,Hr(z,R))),De=le-Te||(Te-=.01)&&.001,gt&&(ye=qe.utils.clamp(0,1,qe.utils.normalize(Te,le,A))),M._pinPush=wt,Me&&Ot&&(_t={},_t[R.a]="+="+Ot,wn&&(_t[R.p]="-="+pe()),qe.set([Me,ge],_t)),f&&!(dm&&M.end>=Hr(z,R)))_t=tr(f),yr=R===En,Yn=pe(),$e=parseFloat(Ge(R.a))+wt,!lt&&le>1&&(I=(q?Gt.scrollingElement||Gi:z).style,I={style:I,value:I["overflow"+R.a.toUpperCase()]},q&&tr(Bt)["overflow"+R.a.toUpperCase()]!=="scroll"&&(I.style["overflow"+R.a.toUpperCase()]="scroll")),lm(f,Ne,_t),V=xh(f),St=_s(f,!0),Xl=$&&ms(z,yr?jn:En)(),p?(N=[p+R.os2,De+wt+Nn],N.t=Ne,Mt=p===An?Ah(f,R)+De+wt:0,Mt&&(N.push(R.d,Mt+Nn),Ne.style.flexBasis!=="auto"&&(Ne.style.flexBasis=Mt+Nn)),ka(N),wn&&xt.forEach(function(ae){ae.pin===wn&&ae.vars.pinSpacing!==!1&&(ae._subPinOffset=!0)}),$&&pe(A)):(Mt=Ah(f,R),Mt&&Ne.style.flexBasis!=="auto"&&(Ne.style.flexBasis=Mt+Nn)),$&&(gn={top:St.top+(yr?Yn-Te:Xl)+Nn,left:St.left+(yr?Xl:Yn-Te)+Nn,boxSizing:"border-box",position:"fixed"},gn[Xo]=gn["max"+za]=Math.ceil(St.width)+Nn,gn[qo]=gn["max"+Sm]=Math.ceil(St.height)+Nn,gn[er]=gn[er+yc]=gn[er+_c]=gn[er+vc]=gn[er+xc]="0",gn[An]=_t[An],gn[An+yc]=_t[An+yc],gn[An+_c]=_t[An+_c],gn[An+vc]=_t[An+vc],gn[An+xc]=_t[An+xc],ze=Db(Xe,gn,E),vi&&pe(0)),i?(ku=i._initted,rm(1),i.render(i.duration(),!0,!0),Ee=Ge(R.a)-$e+De+wt,ne=Math.abs(De-Ee)>1,$&&ne&&ze.splice(ze.length-2,2),i.render(0,!0,!0),ku||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),rm(0)):Ee=De,I&&(I.value?I.style["overflow"+R.a.toUpperCase()]=I.value:I.style.removeProperty("overflow-"+R.a));else if(d&&pe()&&!x)for(St=d.parentNode;St&&St!==Bt;)St._pinOffset&&(Te-=St._pinOffset,le-=St._pinOffset),St=St.parentNode;Hs&&Hs.forEach(function(ae){return ae.revert(!1,!0)}),M.start=Te,M.end=le,Le=Ue=vi?A:pe(),!x&&!vi&&!no&&(Le<A&&pe(A),M.scroll.rec=0),M.revert(!1,!0),ie=ti(),X&&(O=-1,X.restart(!0)),ei=0,i&&H&&(i._initted||k)&&i.progress()!==k&&i.progress(k||0,!0).render(i.time(),!0,!0),(gt||ye!==M.progress||x||g||i&&!i._initted)&&(i&&!H&&(i._initted||ye||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Te<-.001&&!ye?qe.utils.normalize(Te,le,0):ye,!0),M.progress=gt||(Le-Te)/De===ye?0:ye),f&&p&&(Ne._pinOffset=Math.round(M.progress*Ee)),U&&U.invalidate(),isNaN(j)||(j-=qe.getProperty(Z,R.p),fe-=qe.getProperty(Se,R.p),yh(Z,R,j),yh(Me,R,j-(we||0)),yh(Se,R,fe),yh(ge,R,fe-(we||0))),gt&&!vi&&M.update(),u&&!vi&&!Pe&&(Pe=!0,u(M),Pe=!1)}},M.getVelocity=function(){return(pe()-Ue)/(ti()-hc)*1e3||0},M.endAnimation=function(){uc(M.callbackAnimation),i&&(U?U.progress(1):i.paused()?H||uc(i,M.direction<0,1):uc(i,i.reversed()))},M.labelToScroll=function(re){return i&&i.labels&&(Te||M.refresh()||Te)+i.labels[re]/i.duration()*De||0},M.getTrailing=function(re){var he=xt.indexOf(M),ue=M.direction>0?xt.slice(0,he).reverse():xt.slice(he+1);return(zi(re)?ue.filter(function(we){return we.vars.preventOverlaps===re}):ue).filter(function(we){return M.direction>0?we.end<=Te:we.start>=le})},M.update=function(re,he,ue){if(!(x&&!ue&&!re)){var we=vi===!0?A:M.scroll(),je=re?0:(we-Te)/De,Qe=je<0?0:je>1?1:je||0,lt=M.progress,gt,Ot,wt,Et,$t,Rt,wn,hi;if(he&&(Ue=Le,Le=x?pe():we,v&&(Ie=Ae,Ae=i&&!H?i.totalProgress():Qe)),m&&f&&!ei&&!fh&&nr&&(!Qe&&Te<we+(we-Ue)/(ti()-hc)*m?Qe=1e-4:Qe===1&&le>we+(we-Ue)/(ti()-hc)*m&&(Qe=.9999)),Qe!==lt&&M.enabled){if(gt=M.isActive=!!Qe&&Qe<1,Ot=!!lt&&lt<1,Rt=gt!==Ot,$t=Rt||!!Qe!=!!lt,M.direction=Qe>lt?1:-1,M.progress=Qe,$t&&!ei&&(wt=Qe&&!lt?0:Qe===1?1:lt===1?2:3,H&&(Et=!Rt&&J[wt+1]!=="none"&&J[wt+1]||J[wt],hi=i&&(Et==="complete"||Et==="reset"||Et in i))),D&&(Rt||hi)&&(hi||h||!i)&&(ni(D)?D(M):M.getTrailing(D).forEach(function(Yn){return Yn.endAnimation()})),H||(U&&!ei&&!fh?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",Qe,i._tTime/i._tDur):(U.vars.totalProgress=Qe,U.invalidate().restart())):i&&i.totalProgress(Qe,!!(ei&&(ie||re)))),f){if(re&&p&&(Ne.style[p+R.os2]=We),!$)xe(dc($e+Ee*Qe));else if($t){if(wn=!re&&Qe>lt&&le+1>we&&we+1>=Hr(z,R),E)if(!re&&(gt||wn)){var Mt=_s(f,!0),_t=we-Te;Ax(f,Bt,Mt.top+(R===En?_t:0)+Nn,Mt.left+(R===En?0:_t)+Nn)}else Ax(f,Ne);ka(gt||wn?ze:V),ne&&Qe<1&&gt||xe($e+(Qe===1&&!wn?Ee:0))}}v&&!ve.tween&&!ei&&!fh&&X.restart(!0),a&&(Rt||S&&Qe&&(Qe<1||!sm))&&Sc(a.targets).forEach(function(Yn){return Yn.classList[gt||S?"add":"remove"](a.className)}),o&&!H&&!re&&o(M),$t&&!ei?(H&&(hi&&(Et==="complete"?i.pause().totalProgress(1):Et==="reset"?i.restart(!0).pause():Et==="restart"?i.restart(!0):i[Et]()),o&&o(M)),(Rt||!sm)&&(c&&Rt&&Da(M,c),te[wt]&&Da(M,te[wt]),S&&(Qe===1?M.kill(!1,1):te[wt]=0),Rt||(wt=Qe===1?1:3,te[wt]&&Da(M,te[wt]))),w&&!gt&&Math.abs(M.getVelocity())>(pc(w)?w:2500)&&(uc(M.callbackAnimation),U?U.progress(1):uc(i,Et==="reverse"?1:!Qe,1))):H&&o&&!ei&&o(M)}if(be){var St=x?we/x.duration()*(x._caScrollDist||0):we;C(St+(Z._isFlipped?1:0)),be(St)}ee&&ee(-we/x.duration()*(x._caScrollDist||0))}},M.enable=function(re,he){M.enabled||(M.enabled=!0,zn(z,"resize",mc),q||zn(z,"scroll",Ua),F&&zn(r,"refreshInit",F),re!==!1&&(M.progress=ye=0,Le=Ue=O=pe()),he!==!1&&M.refresh())},M.getTween=function(re){return re&&ve?ve.tween:U},M.setPositions=function(re,he,ue,we){if(x){var je=x.scrollTrigger,Qe=x.duration(),lt=je.end-je.start;re=je.start+lt*re/Qe,he=je.start+lt*he/Qe}M.refresh(!1,!1,{start:xx(re,ue&&!!M._startClamp),end:xx(he,ue&&!!M._endClamp)},we),M.update()},M.adjustPinSpacing=function(re){if(N&&re){var he=N.indexOf(R.d)+1;N[he]=parseFloat(N[he])+re+Nn,N[1]=parseFloat(N[1])+re+Nn,ka(N)}},M.disable=function(re,he){if(re!==!1&&M.revert(!0,!0),M.enabled&&(M.enabled=M.isActive=!1,he||U&&U.pause(),A=0,Re&&(Re.uncache=1),F&&kn(r,"refreshInit",F),X&&(X.pause(),ve.tween&&ve.tween.kill()&&(ve.tween=0)),!q)){for(var ue=xt.length;ue--;)if(xt[ue].scroller===z&&xt[ue]!==M)return;kn(z,"resize",mc),q||kn(z,"scroll",Ua)}},M.kill=function(re,he){M.disable(re,he),U&&!he&&U.kill(),l&&delete pm[l];var ue=xt.indexOf(M);ue>=0&&xt.splice(ue,1),ue===yi&&bh>0&&yi--,ue=0,xt.forEach(function(we){return we.scroller===M.scroller&&(ue=1)}),ue||vi||no||(M.scroll.rec=0),i&&(i.scrollTrigger=null,re&&i.revert({kill:!1}),he||i.kill()),Me&&[Me,ge,Z,Se].forEach(function(we){return we.parentNode&&we.parentNode.removeChild(we)}),Mc===M&&(Mc=0),f&&(Re&&(Re.uncache=1),ue=0,xt.forEach(function(we){return we.pin===f&&ue++}),ue||(Re.spacer=0)),n.onKill&&n.onKill(M)},xt.push(M),M.enable(!1,!1),se&&se(M),i&&i.add&&!De){var W=M.update;M.update=function(){M.update=W,pt.cache++,Te||le||M.refresh()},qe.delayedCall(.01,M.update),De=.01,Te=le=0}else M.refresh();f&&Pb()},r.register=function(n){return Oa||(qe=n||Fx(),Ox()&&window.document&&r.enable(),Oa=fc),Oa},r.defaults=function(n){if(n)for(var i in n)gh[i]=n[i];return gh},r.disable=function(n,i){fc=0,xt.forEach(function(o){return o[i?"kill":"disable"](n)}),kn(yt,"wheel",Ua),kn(Gt,"scroll",Ua),clearInterval(hh),kn(Gt,"touchcancel",Gr),kn(Bt,"touchstart",Gr),ph(kn,Gt,"pointerdown,touchstart,mousedown",yx),ph(kn,Gt,"pointerup,touchend,mouseup",vx),Eh.kill(),dh(kn);for(var s=0;s<pt.length;s+=3)mh(kn,pt[s],pt[s+1]),mh(kn,pt[s],pt[s+2])},r.enable=function(){if(yt=window,Gt=document,Gi=Gt.documentElement,Bt=Gt.body,qe){if(Sc=qe.utils.toArray,gc=qe.utils.clamp,fm=qe.core.context||Gr,rm=qe.core.suppressOverwrites||Gr,xm=yt.history.scrollRestoration||"auto",mm=yt.pageYOffset||0,qe.core.globals("ScrollTrigger",r),Bt){fc=1,Ba=document.createElement("div"),Ba.style.height="100vh",Ba.style.position="absolute",Yx(),bb(),dn.register(qe),r.isTouch=dn.isTouch,to=dn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),hm=dn.isTouch===1,zn(yt,"wheel",Ua),_m=[yt,Gt,Gi,Bt],qe.matchMedia?(r.matchMedia=function(u){var h=qe.matchMedia(),d;for(d in u)h.add(d,u[d]);return h},qe.addEventListener("matchMediaInit",function(){Xx(),Tm()}),qe.addEventListener("matchMediaRevert",function(){return Wx()}),qe.addEventListener("matchMedia",function(){Wo(0,1),Jo("matchMedia")}),qe.matchMedia().add("(orientation: portrait)",function(){return am(),am})):console.warn("Requires GSAP 3.11.0 or later"),am(),zn(Gt,"scroll",Ua);var n=Bt.hasAttribute("style"),i=Bt.style,s=i.borderTopStyle,o=qe.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=_s(Bt),En.m=Math.round(a.top+En.sc())||0,jn.m=Math.round(a.left+jn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Bt.setAttribute("style",""),Bt.removeAttribute("style")),hh=setInterval(bx,250),qe.delayedCall(.5,function(){return fh=0}),zn(Gt,"touchcancel",Gr),zn(Bt,"touchstart",Gr),ph(zn,Gt,"pointerdown,touchstart,mousedown",yx),ph(zn,Gt,"pointerup,touchend,mouseup",vx),um=qe.utils.checkPrefix("transform"),Th.push(um),Oa=ti(),Eh=qe.delayedCall(.2,Wo).pause(),Fa=[Gt,"visibilitychange",function(){var u=yt.innerWidth,h=yt.innerHeight;Gt.hidden?(mx=u,gx=h):(mx!==u||gx!==h)&&mc()},Gt,"DOMContentLoaded",Wo,yt,"load",Wo,yt,"resize",mc],dh(zn),xt.forEach(function(u){return u.enable(0,1)}),l=0;l<pt.length;l+=3)mh(kn,pt[l],pt[l+1]),mh(kn,pt[l],pt[l+2])}else if(Gt){var c=function u(){r.enable(),Gt.removeEventListener("DOMContentLoaded",u)};Gt.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(sm=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(hh)||(hh=i)&&setInterval(bx,i),"ignoreMobileResize"in n&&(hm=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(dh(kn)||dh(zn,n.autoRefreshEvents||"none"),Dx=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=_i(n),o=pt.indexOf(s),a=Zo(s);~o&&pt.splice(o,a?6:2),i&&(a?Sr.unshift(yt,i,Bt,i,Gi,i):Sr.unshift(s,i))},r.clearMatchMedia=function(n){xt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(zi(n)?_i(n):n).getBoundingClientRect(),a=o[s?Xo:qo]*i||0;return s?o.right-a>0&&o.left+a<yt.innerWidth:o.bottom-a>0&&o.top+a<yt.innerHeight},r.positionInViewport=function(n,i,s){zi(n)&&(n=_i(n));var o=n.getBoundingClientRect(),a=o[s?Xo:qo],l=i==null?a/2:i in Ch?Ch[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/yt.innerWidth:(o.top+l)/yt.innerHeight},r.killAll=function(n){if(xt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=$o.killAll||[];$o={},i.forEach(function(s){return s()})}},r})();ft.version="3.15.1";ft.saveStyles=function(r){return r?Sc(r).forEach(function(e){if(e&&e.style){var t=ki.indexOf(e);t>=0&&ki.splice(t,5),ki.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),qe.core.getCache(e),fm())}}):ki};ft.revert=function(r,e){return Tm(!r,e)};ft.create=function(r,e){return new ft(r,e)};ft.refresh=function(r){return r?mc(!0):(Oa||ft.register())&&Wo(!0)};ft.update=function(r){return++pt.cache&&xs(r===!0?2:0)};ft.clearScrollMemory=qx;ft.maxScroll=function(r,e){return Hr(r,e?jn:En)};ft.getScrollFunc=function(r,e){return ms(_i(r),e?jn:En)};ft.getById=function(r){return pm[r]};ft.getAll=function(){return xt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};ft.isScrolling=function(){return!!nr};ft.snapDirectional=bm;ft.addEventListener=function(r,e){var t=$o[r]||($o[r]=[]);~t.indexOf(e)||t.push(e)};ft.removeEventListener=function(r,e){var t=$o[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};ft.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var h=[],d=[],f=qe.delayedCall(i,function(){u(h,d),h=[],d=[]}).pause();return function(p){h.length||f.restart(!0),h.push(p.trigger),d.push(p),s<=h.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&ni(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return ni(s)&&(s=s(),zn(ft,"refresh",function(){return s=e.batchMax()})),Sc(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(ft.create(c))}),t};Rx=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},cm=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(dn.isTouch?" pinch-zoom":""):"none",e===Gi&&r(Bt,t)},vh={auto:1,scroll:1},Ub=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||qe.core.getCache(s),a=ti(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Bt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(vh[(l=tr(s)).overflowY]||vh[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Zo(s)&&(vh[(l=tr(s)).overflowY]||vh[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},$x=function(e,t,n,i){return dn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Ub,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&zn(Gt,dn.eventTypes[0],Ix,!1,!0)},onDisable:function(){return kn(Gt,dn.eventTypes[0],Ix,!0)}})},Ob=/(input|label|select|textarea)/i,Ix=function(e){var t=Ob.test(e.target.tagName);(t||Px)&&(e._gsapAllow=!0,Px=t)},Fb=function(e){Vo(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=_i(e.target)||Gi,u=qe.core.globals().ScrollSmoother,h=u&&u.get(),d=to&&(e.content&&_i(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),f=ms(c,En),p=ms(c,jn),g=1,m=(dn.isTouch&&yt.visualViewport?yt.visualViewport.scale*yt.visualViewport.width:yt.outerWidth)/yt.innerWidth,_=0,y=ni(i)?function(){return i(a)}:function(){return i||2.8},S,v,E=$x(c,e.type,!0,s),T=function(){return v=!1},x=Gr,w=Gr,D=function(){l=Hr(c,En),w=gc(to?1:0,l),n&&(x=gc(0,Hr(c,jn))),S=Yo},R=function(){d._gsap.y=dc(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},H=function(){if(v){requestAnimationFrame(T);var b=dc(a.deltaY/2),P=w(f.v-b);if(d&&P!==f.v+f.offset){f.offset=P-f.v;var M=dc((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+M+", 0, 1)",d._gsap.y=M+"px",f.cacheID=pt.cache,xs()}return!0}f.offset&&R(),v=!0},z,G,q,$,te=function(){D(),z.isActive()&&z.vars.scrollY>l&&(f()>l?z.progress(1)&&f(l):z.resetTo("scrollY",l))};return d&&qe.set(d,{y:"+=0"}),e.ignoreCheck=function(J){return to&&J.type==="touchmove"&&H(J)||g>1.05&&J.type!=="touchstart"||a.isGesturing||J.touches&&J.touches.length>1},e.onPress=function(){v=!1;var J=g;g=dc((yt.visualViewport&&yt.visualViewport.scale||1)/m),z.pause(),J!==g&&cm(c,g>1.01?!0:n?!1:"x"),G=p(),q=f(),D(),S=Yo},e.onRelease=e.onGestureStart=function(J,b){if(f.offset&&R(),!b)$.restart(!0);else{pt.cache++;var P=y(),M,F;n&&(M=p(),F=M+P*.05*-J.velocityX/.227,P*=Rx(p,M,F,Hr(c,jn)),z.vars.scrollX=x(F)),M=f(),F=M+P*.05*-J.velocityY/.227,P*=Rx(f,M,F,Hr(c,En)),z.vars.scrollY=w(F),z.invalidate().duration(P).play(.01),(to&&z.vars.scrollY>=l||M>=l-1)&&qe.to({},{onUpdate:te,duration:P})}o&&o(J)},e.onWheel=function(){z._ts&&z.pause(),ti()-_>1e3&&(S=0,_=ti())},e.onChange=function(J,b,P,M,F){if(Yo!==S&&D(),b&&n&&p(x(M[2]===b?G+(J.startX-J.x):p()+b-M[1])),P){f.offset&&R();var Q=F[2]===P,Y=Q?q+J.startY-J.y:f()+P-F[1],O=w(Y);Q&&Y!==O&&(q+=O-Y),f(O)}(P||b)&&xs()},e.onEnable=function(){cm(c,n?!1:"x"),ft.addEventListener("refresh",te),zn(yt,"resize",te),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=p.smooth=!1),E.enable()},e.onDisable=function(){cm(c,!0),kn(yt,"resize",te),ft.removeEventListener("refresh",te),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new dn(e),a.iOS=to,to&&!f()&&f(1),to&&qe.ticker.add(Gr),$=a._dc,z=qe.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Zx(f,f(),function(){return z.pause()})},onUpdate:xs,onComplete:$.vars.onComplete}),a};ft.sort=function(r){if(ni(r))return xt.sort(r);var e=yt.pageYOffset||0;return ft.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+yt.innerHeight}),xt.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ft.observe=function(r){return new dn(r)};ft.normalizeScroll=function(r){if(typeof r>"u")return xi;if(r===!0&&xi)return xi.enable();if(r===!1){xi&&xi.kill(),xi=r;return}var e=r instanceof dn?r:Fb(r);return xi&&xi.target===e.target&&xi.kill(),Zo(e.target)&&(xi=e),e};ft.core={_getVelocityProp:uh,_inputObserver:$x,_scrollers:pt,_proxies:Sr,bridge:{ss:function(){nr||Jo("scrollStart"),nr=ti()},ref:function(){return ei}}};Fx()&&qe.registerPlugin(ft)});var ir,Ph,io,Ht,Dt,Xn,ro,Lt,Kx,br,Ga,so,Ih,Ha,wm,oo,It,Tc,rr,Lh,ys,Em,wc,Dh,Qx,jt,Nh,jx,e1,t1,Am,Uh,n1,i1,r1,s1,xn=ct(()=>{ir=typeof window<"u",Ph=ir?window:null,io=ir?document:null,Ht={OBJECT:0,ATTRIBUTE:1,CSS:2,TRANSFORM:3,CSS_VAR:4},Dt={NUMBER:0,UNIT:1,COLOR:2,COMPLEX:3},Xn={NONE:0,AUTO:1,FORCE:2},ro={NONE:0,TIMELINE:1,PERMANENT:2},Lt={replace:0,none:1,blend:2,muted:3},Kx={replace:Lt.replace,none:Lt.none,blend:Lt.blend},br=Symbol(),Ga=Symbol(),so=Symbol(),Ih=Symbol(),Ha=Symbol(),wm=Symbol(),oo=Symbol(),It=1e-7,Tc=1e12,rr=1e3,Lh=240,ys="",Em="var(",wc=[],Dh=new Map([["x","translateX"],["y","translateY"],["z","translateZ"]]),Qx=["perspective","translateX","translateY","translateZ","rotate","rotateX","rotateY","rotateZ","scale","scaleX","scaleY","scaleZ","skew","skewX","skewY"],jt=()=>{},Nh=r=>r,jx=/\)\s*[-.\d]/,e1=/(^#([\da-f]{3}){1,2}$)|(^#([\da-f]{4}){1,2}$)/i,t1=/\(\s*([^\s,/]+)[\s,]+([^\s,/]+)[\s,]+([^\s,/)]+)(?:[\s,/]+([^\s,/)]+))?(?:[\s,/]+([^\s,/)]+))?/,Am=/[-+]?\d*\.?\d+(?:e[-+]?\d)?/gi,Uh=/^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([a-z]+|%)$/i,n1=/([a-z])([A-Z])/g,i1=/(\*=|\+=|-=)/,r1=/var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)/,s1=/^[a-z]+$/i});var Va,Ec,yn,Ko,Bb,Cm,Tr=ct(()=>{xn();Va={id:null,keyframes:null,playbackEase:null,playbackRate:1,frameRate:Lh,loop:0,reversed:!1,alternate:!1,autoplay:!0,muted:!1,persist:!1,duration:rr,delay:0,loopDelay:0,ease:"out(2)",composition:Lt.replace,modifier:Nh,onBegin:jt,onBeforeUpdate:jt,onUpdate:jt,onLoop:jt,onPause:jt,onComplete:jt,onRender:jt},Ec={current:null,root:io},yn={defaults:Va,precision:4,timeScale:1,tickThreshold:200,editor:null},Ko=(r,e,t)=>function(){let n=t.apply(null,arguments),i=yn.editor;return i?i.createTweak(n,r,e,Array.prototype.slice.call(arguments)):n},Bb="5.1.0",Cm={version:Bb,engine:null};ir&&(Ph.AnimeJS||(Ph.AnimeJS=[]),Ph.AnimeJS.push(Cm))});function Gb(r=Nh){let e=this;return new Promise((t,n)=>{if(e.muted)return;let i=()=>{let s=Oh;Oh=e;try{t(r(e))}catch(o){n(o)}Oh=s};if(e.completed)i();else{if(e._resolve===jt){let s=[];e._resolve=o=>{if(ii(o))s.push(o);else{o._resolve=jt;for(let a=0,l=s.length;a<l;a++)s[a]()}}}e._resolve(i)}})}var Pm,Mi,ao,Hi,Wa,Vi,sr,ii,ot,Ac,Xa,Im,Lm,Dm,Nm,Um,Om,o1,Cc,kb,a1,Fh,qa,lo,Bh,kh,Vr,Qo,l1,c1,Ya,u1,Wr,Rm,Cn,zb,bt,jo,h1,wr,Za,Rc,f1,Un,Li,vn,d1,Oh,p1,ri,Pc,$a,Mn=ct(()=>{xn();Tr();Pm=r=>r.replace(n1,"$1-$2").toLowerCase(),Mi=(r,e)=>r.indexOf(e)===0,ao=performance.now.bind(performance),Hi=Array.isArray,Wa=r=>r&&r.constructor===Object,Vi=r=>typeof r=="number"&&!isNaN(r),sr=r=>typeof r=="string",ii=r=>typeof r=="function",ot=r=>typeof r>"u",Ac=r=>r==null,Xa=r=>ir&&r instanceof SVGElement,Im=r=>e1.test(r),Lm=r=>Mi(r,"rgb"),Dm=r=>Mi(r,"hsl"),Nm=r=>Mi(r,"oklab("),Um=r=>Mi(r,"oklch("),Om=r=>Mi(r,"color("),o1=r=>Im(r)||(Lm(r)||Dm(r)||Nm(r)||Um(r)||Om(r))&&(r[r.length-1]===")"||!jx.test(r)),Cc=r=>!yn.defaults.hasOwnProperty(r),kb=["opacity","rotate","overflow","color"],a1=(r,e)=>{if(kb.includes(e))return!1;if(r.getAttribute(e)||e in r){if(e==="scale"){let t=r.parentNode;return t&&t.tagName==="filter"}return!0}},Fh=r=>sr(r)?parseFloat(r):r,qa=Math.pow,lo=Math.sqrt,Bh=Math.sin,kh=Math.cos,Vr=Math.abs,Qo=Math.floor,l1=Math.asin,c1=Math.max,Ya=Math.min,u1=Math.atan2,Wr=Math.PI,Rm=Math.round,Cn=(r,e,t)=>r<e?e:r>t?t:r,zb=[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12],bt=(r,e)=>{if(e<0)return r;if(!e)return Rm(r);let t=zb[e]||10**e;return Rm(r*t)/t},jo=(r,e,t)=>t===1?e:t===0?r:r+(e-r)*t,h1=r=>r===1/0?Tc:r===-1/0?-Tc:r,wr=r=>Vr(r)<It?r:bt(r,7),Za=r=>r<=0?It:h1(wr(r)),Rc=(r,e,t)=>h1(t>1?bt((r+e)*t-e,7):r)||It,f1=yn,Un=r=>Rm(r*f1.timeScale*1e7)/1e7,Li=r=>r/f1.timeScale,vn=r=>Hi(r)?[...r]:r,d1=(r,e)=>{let t={...r};for(let n in e){let i=r[n];t[n]=ot(i)?e[n]:i}return t},Oh=null;p1=r=>Oh===r?null:Gb,ri=(r,e,t)=>{let n=t?r._tail:r._head;for(;n;){let i=t?n._prev:n._next;e(n),n=i}},Pc=(r,e)=>{let t=e._prev,n=e._next;t?t._next=n:r._head=n,n?n._prev=t:r._tail=t,e._prev=null,e._next=null},$a=(r,e,t)=>{let n=r._tail;for(;n&&t&&t(n,e);)n=n._prev;let i=n?n._next:r._head;n?n._next=e:r._head=e,i?i._prev=e:r._tail=e,e._prev=n,e._next=i}});var m1,Ic,zh=ct(()=>{xn();Mn();m1=(r,e,t)=>{let n=r.style.transform;if(n){let i=r[so],s=0,o=n.length;for(;s<o;){for(;s<o&&n.charCodeAt(s)===32;)s++;if(s>=o)break;let l=s;for(;s<o&&n.charCodeAt(s)!==40;)s++;if(s>=o)break;let c=n.substring(l,s),u=1,h=s+1,d=-1,f=-1;for(s++;s<o&&u>0;){let m=n.charCodeAt(s);m===40?u++:m===41?u--:m===44&&u===1&&(d===-1?d=s:f===-1&&(f=s)),s++}let p=s-1,g=c==="translate"||c==="translate3d"?"translate":c==="scale"||c==="scale3d"?"scale":null;g?d===-1?i[g==="scale"?g:"translateX"]=n.substring(h,p).trim():(i[g+"X"]=n.substring(h,d).trim(),i[g+"Y"]=n.substring(d+1,f===-1?p:f).trim(),f!==-1&&(i[g+"Z"]=n.substring(f+1,p).trim())):i[c]=n.substring(h,p)}let a=i[e];if(!ot(a))return t&&(t.value=a),a}return Mi(e,"scale")?"1":Mi(e,"rotate")||Mi(e,"skew")?"0deg":"0px"},Ic=r=>{let e=ys;r.perspective!==void 0&&(e+=`perspective(${r.perspective}) `);let t=r.translateX,n=r.translateY,i=r.translateZ;t!==void 0&&n!==void 0?e+=i!==void 0?`translate3d(${t},${n},${i}) `:`translate(${t},${n}) `:(t!==void 0&&(e+=`translateX(${t}) `),n!==void 0&&(e+=`translateY(${n}) `),i!==void 0&&(e+=`translateZ(${i}) `)),r.rotate!==void 0&&(e+=`rotate(${r.rotate}) `),r.rotateX!==void 0&&(e+=`rotateX(${r.rotateX}) `),r.rotateY!==void 0&&(e+=`rotateY(${r.rotateY}) `),r.rotateZ!==void 0&&(e+=`rotateZ(${r.rotateZ}) `),r.rotate3d!==void 0&&(e+=`rotate3d(${r.rotate3d}) `);let s=r.scale,o=r.scaleX,a=r.scaleY,l=r.scaleZ;return s!==void 0&&(e+=`scale(${s}) `),s===void 0&&o!==void 0&&a!==void 0?e+=l!==void 0?`scale3d(${o},${a},${l}) `:`scale(${o},${a}) `:(o!==void 0&&(e+=`scaleX(${o}) `),a!==void 0&&(e+=`scaleY(${a}) `),l!==void 0&&(e+=`scaleZ(${l}) `)),r.skew!==void 0&&(e+=`skew(${r.skew}) `),r.skewX!==void 0&&(e+=`skewX(${r.skewX}) `),r.skewY!==void 0&&(e+=`skewY(${r.skewY}) `),r.matrix!==void 0&&(e+=`matrix(${r.matrix}) `),r.matrix3d!==void 0&&(e+=`matrix3d(${r.matrix3d}) `),e}});function Gh(r,e){if(!r)return null;let t=Fm.length;e:for(let n=0;n<t;n++){let i=Fm[n];if(i.detect&&!i.detect(r))continue;let s=i.targetAdapters;for(let o=0,a=s.length;o<a;o++){let l=s[o];if(l.detect(r)){let c=l.props[e];if(c&&(!c.gate||c.gate(r)))return c;break e}}}for(let n=0;n<t;n++){let i=Fm[n];if(i.detect&&!i.detect(r))continue;let s=i.propertyResolvers;for(let o=0,a=s.length;o<a;o++){let l=s[o](r,e);if(l)return l}}return null}var Fm,Bm=ct(()=>{Fm=[]});var Hb,km,Vb,Hh,vs,zm,g1,Xr,Ja,_1,x1,y1=ct(()=>{xn();Mn();Hb=r=>{let e=r.length,t=e===4||e===5;return[+("0x"+r[1]+r[t?1:2]),+("0x"+r[t?2:3]+r[t?2:4]),+("0x"+r[t?3:5]+r[t?3:6]),e===5||e===9?+(+("0x"+r[t?4:7]+r[t?4:8])/255).toFixed(3):1]},km=(r,e,t)=>(t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*(2/3-t)*6:r),Vb=(r,e,t,n)=>{let i=t<.5?t*(1+e):t+e-t*e,s=2*t-i;return[bt(km(s,i,r+1/3)*255,0),bt(km(s,i,r)*255,0),bt(km(s,i,r-1/3)*255,0),n]},Hh=r=>bt(Cn(r,0,1)*255,0),vs=r=>{let e=Cn(r,0,1);return Hh(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055)},zm=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4,g1=(r,e,t,n)=>{let i=(r+.3963377774*e+.2158037573*t)**3,s=(r-.1055613458*e-.0638541728*t)**3,o=(r-.0894841775*e-1.291485548*t)**3;return[vs(4.0767416621*i-3.3077115913*s+.2309699292*o),vs(-1.2684380046*i+2.6097574011*s-.3413193965*o),vs(-.0041960863*i-.7034186147*s+1.707614701*o),n]},Xr=(r,e)=>(r[r.length-1]==="%"?parseFloat(r)/100*e:parseFloat(r))||0,Ja=(r,e)=>Cn(Xr(r,e),0,e),_1=r=>Xr(r,360)/(r.endsWith("turn")?1:r.endsWith("grad")?400:r.endsWith("rad")?2*Wr:360),x1=r=>{let e=t1.exec(r);if(!e)return Im(r)?Hb(r):[0,0,0,1];let t=Om(r)?2:1,n=e[t],i=e[t+1],s=e[t+2],o=e[t+3],a=ot(o)?1:Ja(o,1);if(Lm(r))return[Ja(n,255),Ja(i,255),Ja(s,255),a];if(Dm(r))return Vb(_1(n),Ja(i,100)/100,Ja(s,100)/100,a);if(Nm(r))return g1(Xr(n,1),Xr(i,.4),Xr(s,.4),a);if(Um(r)){let l=Xr(i,.4),c=_1(s)*2*Wr;return g1(Xr(n,1),l*kh(c),l*Bh(c),a)}if(t===2){let l=e[1],c=Xr(n,1),u=Xr(i,1),h=Xr(s,1);if(l==="srgb")return[Hh(c),Hh(u),Hh(h),a];if(l==="srgb-linear")return[vs(c),vs(u),vs(h),a];if(l==="display-p3"){let d=zm(c),f=zm(u),p=zm(h);return[vs(1.2249401762805*d-.2249401762805*f),vs(-.042056954709*d+1.042056954709*f),vs(-.01963755459*d-.07863604555*f+1.09827360014*p),a]}}return[0,0,0,1]}});var Gm,v1,Ka,Hm=ct(()=>{xn();Mn();Gm={deg:1,rad:180/Wr,turn:360},v1={},Ka=(r,e,t,n,i,s=!1)=>{if(i===Dt.UNIT&&t===n)return e;let o=e+t+n,a=v1[o];if(!ot(a)&&!s)return a;{let l;if(t in Gm)l=e*Gm[t]/Gm[n];else{let u=r.cloneNode(),h=r.parentNode,d=h&&h!==io?h:io.body;d.appendChild(u);let f=u.style;f.cssText+="display:block;padding:0;border:0;min-width:0;max-width:none;flex:none;",f.width=100+t;let p=u.offsetWidth||100;f.width=100+n;let g=u.offsetWidth||100,m=p/g;d.removeChild(u),l=m*e}return v1[o]=l,l}}});var Rn,Sn,Wb,co,Lc,Vm,M1,Ms,uo,si,S1,Wm,Vh,ea=ct(()=>{xn();Mn();zh();Bm();y1();Hm();Rn={t:Dt.NUMBER,n:0,u:null,o:null,d:null,s:null},Sn=(r,e)=>ot(r)?e:r,Wb=(r,e)=>{let t=r.match(r1),n=e[br]?e:document.documentElement,i=getComputedStyle(n)?.getPropertyValue(t[1]);return(!i||i.trim()===ys)&&t[2]&&(i=t[2].trim()),i||0},co=(r,e,t,n,i)=>{if(ii(r)){let s=r(e,t,n,i);return isNaN(+s)?s||0:+s}return sr(r)&&Mi(r,Em)?Wb(r,e):r},Lc=(r,e,t,n,i)=>ii(r)||sr(r)&&Mi(r,Em)?()=>co(r,e,t,n,i):null,Vm=(r,e)=>r[br]?r[Ga]&&a1(r,e)?Ht.ATTRIBUTE:Qx.includes(e)||Dh.get(e)?Ht.TRANSFORM:Mi(e,"--")?Ht.CSS_VAR:e in r.style?Ht.CSS:e in r?Ht.OBJECT:Ht.ATTRIBUTE:Ht.OBJECT,M1=(r,e,t)=>{let n=r.style[e];n&&t&&(t.value=n);let i=n&&!s1.test(n)?n:getComputedStyle(r[Ih]||r).getPropertyValue(e);return i==="auto"?globalThis.CSS?.supports(e,"1px")?"0px":"0":i},Ms=(r,e,t,n)=>{n&&(n.value=oo);let i=ot(t)?Vm(r,e):t,s=Gh(r,e);if(s){let o=s.get(r);return n&&(n.value=o),o??0}if(i===Ht.OBJECT){let o=r[e];return n&&(n.value=o),o||0}if(i===Ht.ATTRIBUTE){let o=r.getAttribute(e);return o&&n&&(n.value=o),o}return i===Ht.TRANSFORM?m1(r,e,n):i===Ht.CSS_VAR?M1(r,e,n).trimStart():M1(r,e,n)},uo=(r,e,t)=>t==="-"?r-e:t==="+"?r+e:r*e,si=r=>{let e=Dt.NUMBER,t=0,n=null,i=null,s=null,o=null;if(r){let a=+r;if(!isNaN(a))t=a;else{let l=r;l[1]==="="&&(i=l[0],l=l.slice(2));let c=l.includes(" ")?!1:Uh.exec(l);if(c)e=Dt.UNIT,t=+c[1],n=c[2];else if(i)t=+l;else if(o1(l))e=Dt.COLOR,s=x1(l);else{let u=l.match(Am);e=Dt.COMPLEX,s=u?u.map(Number):[],o=l.split(Am)}}}return Rn.t=e,Rn.n=t,Rn.u=n,Rn.o=i,Rn.d=s,Rn.s=o,Rn},S1=(r,e)=>{let{t,n,u:i,o:s,d:o}=si(e);o&&(r._fromNumbers=r._toNumbers.map((l,c)=>ot(o[c])?0:o[c]));let a=s?uo(si(Ms(r.target,r.property,r._tweenType)).n,n,s):n;r._fromNumber=i!==r._unit&&r.target[br]?Ka(r.target,a,i,r._unit,t,!0):a},Wm=r=>(Rn.t=r._valueType,Rn.n=r._toNumber,Rn.u=r._unit,Rn.o=null,Rn.d=vn(r._toNumbers),Rn.s=vn(r._strings),Rn),Vh=(r,e,t,n=!0)=>{let i=r._modifier,s=r._fromNumbers,o=r._toNumbers,a=r._numbers,l=o.length;for(let h=0;h<l;h++)a[h]=i(bt(jo(s[h],o[h],e),t));if(!n)return;let c=r._strings,u=c[0];for(let h=0;h<l;h++){let d=a[h],f=c[h+1];u+=`${f?d+f:d}`}return u}});var Xb,Xm,ho,Wh=ct(()=>{Tr();xn();Mn();zh();ea();Xb=(r,e,t,n,i,s)=>{let o=0,a=NaN;for(;r;){let l=r._currentTime,c=r._changeDuration,u=r._startTime;if(t||(l!==c||e<=u+c)&&(l!==0||e>=u)){let h=Cn(e-u,0,c),d=i?a===a?a:a=r._ease(h/r._updateDuration):r._ease(h/r._updateDuration),f=r._modifier(jo(r._fromNumber,r._toNumber,d));r._composition!==Lt.none&&(r._number=f),n?r._value=f:(r._currentTime=h,r._setter?r._setter(r.target,f,r,s):r.target[r.property]=f,o=1)}r=r._next}return o},Xm=(r,e,t,n,i)=>{let s=r.parent,o=r._duration,a=r.completed,l=r._iterationDuration,c=r.iterationCount,u=r._currentIteration,h=r._loopDelay,d=r._reversed,f=r._alternate,p=r._hasChildren,g=r._delay,m=r._currentTime,_=+e,y=g>0?-g:0,S=Cn(m,y,o),v=Cn(_,y,o),E=_-m,T=v>0,x=v>=o,w=o<=It,D=i===Xn.FORCE,R=0,H=_,z=0;if(c>1){let M=l+h,F=(v+d*h)/M,Q=Ya(~~(F+Vr(F)*1e-15),c-1);r._currentIteration=x?c-1:c1(Q,0),R=r._currentIteration%2,H=v-Q*M||0}let G=d^(f&&R),q=r._ease,$=x?G?0:o:G?l-H:H;q&&$>0&&$<l&&($=l*q($/l)||0);let te=(s?s.backwards:_<m)?!G:!!G;r._currentTime=_,r._iterationTime=$,r.backwards=te,T&&!r.began&&!(s&&!s.began)?(r.began=!0,!t&&!(s&&te)&&r.onBegin(r)):_<=0&&!p&&(r.began=!1),!t&&!p&&T&&r._currentIteration!==u&&r.onLoop(r);let J=s?y:0,b=_>m?_:m,P=_<m?_:m;if(D||(i===Xn.AUTO||x||!T&&S>0)&&b>=J&&P<=o){let M=r._skippedTime;r._skippedTime=0;let F=T||S>0;if(F&&(r._deltaTime=v-S+M,!t&&r.onBeforeUpdate!==jt&&(r.onBeforeUpdate(r),s&&s.updateTakeovers(r._offset+(e+g)/r._speed))),!p){let Q=D||(te?E*-1:E)>=yn.tickThreshold,Y=r._head,O,ie,ye,pe,ve,Re=0,tt=r._hasSharedProgress;if(r._hasSimpleTweens)z=Xb(Y,$,Q,n,tt,t);else{let Le=NaN;for(;Y;Y=Y._next){if(!n&&(Y._isOverridden||$<Y._keyStart||$>=Y._keyEnd)){Y._currentTime=NaN;continue}let Ue=Y._composition,Te=Ue!==Lt.none,le=$-Y._startTime,Me=Cn(le,0,Y._changeDuration);if(n||Q||Me!==Y._currentTime||le===0){n||(Y._currentTime=Me);let ge=tt?Le===Le?Le:Le=Y._ease(Me/Y._updateDuration):Y._ease(Me/Y._updateDuration),Z=Y._modifier,Se=Y._valueType,ke=Y._tweenType,Pe=ke===Ht.OBJECT,De=Se===Dt.NUMBER,Xe=De&&Pe||ge===0||ge===1?-1:yn.precision,ze,V;if(De)ze=V=Z(bt(jo(Y._fromNumber,Y._toNumber,ge),Xe));else if(Se===Dt.UNIT)V=Z(bt(jo(Y._fromNumber,Y._toNumber,ge),Xe)),ze=`${V}${Y._unit}`;else if(Se===Dt.COLOR){let Ne=Y._numbers,Oe=Y._fromNumbers,Ge=Y._toNumbers,xe=1-ge,$e=Oe[0],Ee=Oe[1],We=Oe[2],N=Ge[0],C=Ge[1],ne=Ge[2];Ne[0]=Z(Math.sqrt($e*$e*xe+N*N*ge)),Ne[1]=Z(Math.sqrt(Ee*Ee*xe+C*C*ge)),Ne[2]=Z(Math.sqrt(We*We*xe+ne*ne*ge)),Ne[3]=Z(jo(Oe[3],Ge[3],ge)),(!Y._setter||n)&&(ze=`rgba(${bt(Ne[0],0)},${bt(Ne[1],0)},${bt(Ne[2],0)},${Ne[3]})`)}else Se===Dt.COMPLEX&&(ze=Vh(Y,ge,Xe,!Y._setter||!!n||Ue===Lt.blend));if(Te&&(Y._number=V),!n&&Ue!==Lt.blend){let Ne=Y.property;O=Y.target,Y._setter?Y._setter(O,V,Y,t):Pe?O[Ne]=ze:ke===Ht.ATTRIBUTE?O.setAttribute(Ne,ze):(ie=O.style,ke===Ht.TRANSFORM?(O!==ye&&(Re&&(ve.transform=Ic(pe),Re=0),ye=O,ve=ie,pe=O[so]),pe[Ne]=ze,Re=1):ke===Ht.CSS?ie[Ne]=ze:ke===Ht.CSS_VAR&&ie.setProperty(Ne,ze)),z=1}else Y._value=ze}}Re&&(ve.transform=Ic(pe))}F||(z=0),!t&&z&&r.onRender!==jt&&r.onRender(r)}!t&&F&&r.onUpdate!==jt&&r.onUpdate(r)}else i===Xn.NONE&&(r._skippedTime=T?r._skippedTime+v-S:0);return s&&w?s.began&&a===te&&(te?_<=It:_>0)&&(t||r.onComplete(r),r.completed=!te):T&&x?c===1/0?r._startTime+=r._duration:r._currentIteration>=c-1&&(r.paused=!0,!a&&!p&&(r.completed=!0,!t&&!(s&&(te||!s.began))&&(r.onComplete(r),r._resolve(r)))):r.completed=!1,z},ho=(r,e,t,n,i)=>{let s=r._currentIteration;Xm(r,e,t,n,i),r._hasChildren&&r.renderChildren(e,t,n,i,s)}});function b1(r){let e=sr(r)?Ec.root.querySelectorAll(r):r;if(e instanceof NodeList||e instanceof HTMLCollection)return e}function Dc(r){if(Ac(r))return[];if(!ir)return Hi(r)&&r.flat(1/0)||[r];if(Hi(r)){let t=r.flat(1/0),n=[],i=null;for(let s=0,o=t.length;s<o;s++){let a=t[s],l=b1(a);for(let c=0,u=l?l.length:1;c<u;c++){let h=l?l[c]:a;Ac(h)||(i?i.has(h):n.includes(h))||(n.push(h),i?i.add(h):n.length>qb&&(i=new Set(n)))}}return n}let e=b1(r);return e?Array.from(e):[r]}function Xh(r){let e=Dc(r);for(let t=0,n=e.length;t<n;t++){let i=e[t];if(!i[Ha]){let s=Object.create(null);s[wm]=i,i[Ha]=s,i[Ha]!==s&&(i[Ha]=!0,qm.set(i,s));let o=Xa(i);(i.nodeType||o)&&(i[br]=!0,i[Ga]=o,i[so]={})}}return e}var qm,Qa,qb,ja=ct(()=>{Tr();xn();Mn();qm=new WeakMap,Qa=r=>{let e=r[Ha];if(e!==!0&&e[wm]===r)return e;let t=qm.get(r);return t||qm.set(r,t=Object.create(null)),t},qb=128});var T1,w1,Ym,E1=ct(()=>{xn();Mn();zh();ea();T1={},w1=(r,e,t)=>{if(t===Ht.TRANSFORM){let n=Dh.get(r);return n||r}else return t===Ht.CSS||t===Ht.ATTRIBUTE&&Xa(e)&&r in e.style?T1[r]||(T1[r]=Pm(r)):r},Ym=(r,e=!1)=>{if(r._hasChildren)ri(r,t=>Ym(t,e),!0);else{let t=r;t.pause();let n=null;ri(t,i=>{if(i._composition===Lt.muted)return;let s=i.property,o=i.target,a=!n||o!==n.target||s!==n.property;if(n=i,a){let l=i._tweenType,c=i._inlineValue,u=c===oo||Ac(c)||c===ys;if(i._setter){if(!e&&!u){let{d:h,n:d}=si(c);if(h){let f=i._numbers;for(let p=0,g=h.length;p<g;p++)f[p]=h[p]}else i._number=d;i._setter(o,i._number,i,1)}}else if(l===Ht.OBJECT)!e&&c!==oo&&(o[s]=c);else if(o[br])if(l===Ht.ATTRIBUTE)e||(u?o.removeAttribute(s):o.setAttribute(s,c));else{let h=o.style;if(l===Ht.TRANSFORM){let d=o[so];u?delete d[s]:d[s]=c,Object.keys(d).length?h.transform=Ic(d):h.removeProperty("transform")}else u?h.removeProperty(Pm(s)):h[s]=c}}o[br]&&t._tail===i&&t.targets.forEach(l=>{l.getAttribute&&l.getAttribute("style")===ys&&l.removeAttribute("style")})})}return r}});var el,Zm=ct(()=>{xn();Tr();Mn();el=class{constructor(e=0){this._deltaTime=-0,this._deltaTime=0,this._currentTime=e,this._lastTickTime=e,this._startTime=e,this._skippedTime=-0,this._skippedTime=0,this._fps=Lh,this._speed=1,this._hasChildren=!1,this._head=null,this._tail=null}get deltaTime(){return Li(this._deltaTime)}get fps(){return this._fps}set fps(e){let t=+e,n=t<It?It:t;n>Va.frameRate&&(Va.frameRate=n),this._fps=n}get speed(){return this._speed}set speed(e){let t=+e;this._speed=t<It?It:t}requestTick(e,t=rr/this._fps){let n=rr/this._fps,i=e-this._lastTickTime,s=(t<n?t:n)*.5;if(i+s<n)return Xn.NONE;let o=Cn(n-i,0,n*.01),a=i<n+s*1.5;return this._lastTickTime=a?this._lastTickTime+n-o:e,Xn.AUTO}}});var qh,qr,Yb,A1,C1,$m=ct(()=>{xn();Mn();Wh();qh=new Map,qr={animation:null,update:jt},Yb=()=>{let r=qr.animation;for(let e=r._head;e;e=e._next){let t=e._valueType,n=t===Dt.COMPLEX||t===Dt.COLOR?e._toNumbers:null;if(n){let s=e._fromNumbers;for(let o=0,a=n.length;o<a;o++)n[o]=s[o]}let i=e._fromNumber;for(let s=e._prevSibling;s;s=s._prevSibling)if(n)for(let o=0,a=s._numbers.length;o<a;o++)n[o]+=s._numbers[o];else i+=s._number;e._toNumber=i}Xm(r,1,1,0,Xn.FORCE)},A1=r=>{let e=qh.get(r.target);e||(e={},qh.set(r.target,e)),qr.animation||(qr.animation={_duration:It,_offset:0,_delay:0,_head:null,_tail:null,_hasSharedProgress:!1,_hasSimpleTweens:!1});let t=qr.animation,n=e[r.property];n||(n={...r},n._composition=Lt.replace,n._updateDuration=It,n._startTime=0,n._numbers=vn(r._fromNumbers),n._number=0,n._next=null,n._prev=null,e[r.property]=n,$a(t,n));let i=r._toNumber;if(r._fromNumber=n._fromNumber-i,r._toNumber=0,r._numbers=vn(r._fromNumbers),r._number=0,n._fromNumber=i,r._toNumbers.length){let s=vn(r._toNumbers);s.forEach((o,a)=>{r._fromNumbers[a]=n._fromNumbers[a]-o,r._toNumbers[a]=0}),n._fromNumbers=s,n._toNumbers=vn(s)}r._prevSibling=n._prevSibling,n._prevSibling=r,qr.update=Yb},C1=r=>{let e=qh.get(r.target),t=e&&e[r.property],n=t;for(;n&&n._prevSibling!==r;)n=n._prevSibling;n&&(n._prevSibling=r._prevSibling,r._prevSibling=null,t._prevSibling||(Pc(qr.animation,t),delete e[r.property],Object.keys(e).length||qh.delete(r.target),qr.animation._head||(qr.update=jt)))}});var R1,Zb,Jm,Wt,$b,P1,Jb,I1=ct(()=>{Tr();xn();Mn();Zm();Wh();$m();R1=ir?requestAnimationFrame:setTimeout,Zb=ir?cancelAnimationFrame:clearTimeout,Jm=class extends el{constructor(e){super(e),this.useDefaultMainLoop=!0,this.pauseOnDocumentHidden=!0,this.defaults=Va,this.paused=!1,this.reqId=0,this._lastTime=e,this._lastStartTime=e,this._ticking=!1}update(e=ao()){let t=e-this._currentTime;if(this._currentTime=e,this.requestTick(e,t)){e<this._lastStartTime&&$b(e);let n=this._deltaTime=e-this._lastTime;this._lastTime=e;let i=this._fps;this._ticking=!0;let s=this._head;for(;s;){let o=s._next;s.paused?(Pc(this,s),this._hasChildren=!!this._tail,s._running=!1,s.completed&&!s._cancelled&&s.cancel()):ho(s,(e-s._startTime)*s._speed*this._speed,0,0,s._fps<i?s.requestTick(e,n):Xn.AUTO),s=o}qr.update(),this._ticking=!1}}wake(){return this.useDefaultMainLoop&&!this.reqId&&!this.paused&&(this.requestTick(this._currentTime=ao()),this.reqId=R1(Jb)),this}pause(){return this.paused=!0,Zb(this.reqId),this.reqId=0,this}resume(){return this.paused=!1,ri(this,e=>e.resetTime()),this.wake()}get speed(){return this._speed}set speed(e){let t=+e||It,n=this._speed;n!==t&&(this._speed=t,ri(this,i=>i._startTime+=i._currentTime*(1/n-1/t)/i._speed))}get timeUnit(){return yn.timeScale===1?"ms":"s"}set timeUnit(e){let t=e==="s"?rr:1;yn.timeScale!==t&&(this.defaults.duration*=yn.timeScale/t,yn.timeScale=t)}get precision(){return yn.precision}set precision(e){yn.precision=e}},Wt=(()=>{let r=new Jm(ao());return ir&&(Cm.engine=r,io.addEventListener("visibilitychange",()=>{r.pauseOnDocumentHidden&&(io.hidden?r.pause():r.resume())})),r})(),$b=r=>{for(let e=Wt._head;e;e=e._next){let t=e._currentTime/(e._speed*Wt._speed);r<e._startTime+t&&(e._startTime=r-t)}},P1=r=>{Wt._head?(Wt.reqId=R1(P1,rr/Wt._fps),Wt.update(r)):Wt.reqId=0},Jb=(r=ao())=>{r<Wt._currentTime&&(r=Wt._currentTime),Wt._lastTickTime=-1/0,Wt._lastTime=r-Wt._deltaTime,P1(r)}});var Kb,Qb,L1,D1,Nc,N1,Km=ct(()=>{xn();ja();Mn();$m();Kb=r=>{let e=r;for(let t=r._prev;t&&t.target===r.target&&t.property===r.property;t=t._prev)t._composition!==Lt.muted&&(e=t);return e},Qb=r=>{r=Kb(r);for(let t=r;t&&t.target===r.target&&t.property===r.property;t=t._next)t._isOverridden=ro.PERMANENT,t._changeDuration=t._currentTime=It;r.parent._hasSimpleTweens=!1;let e=r.parent.parent;e&&e.removeTakeover(r)},L1=(r,e,t,n)=>{let i=Qa(r),s=i[e],o=t.parent;return!s||!o||s.parent.parent!==o?s:i[e]=o.getSiblingAtCut(s,t,n)},D1=r=>{let e=r._tail;for(;e;){if(r._hasChildren){if(D1(e))return!0}else if(e._isOverridden!==ro.PERMANENT)return!0;e=e._prev}return!1},Nc=(r,e=r._startTime)=>{let t=r._composition;if(t===Lt.replace){let n=Qa(r.target),i=n[r.property],s=r.parent;if(n[r.property]=r,i){let o=i.parent,a=s.parent;if(o===s)r._isOverridden=i._isOverridden;else if(a&&a===o.parent)a.addTakeover(r,i,e);else{let l=o.parent||o,c=l._offset+(l._delay+l._duration)/l._speed;bt(c-(a||s)._offset,7)>0&&(Qb(i),D1(l)||l.cancel())}}}else t===Lt.blend&&A1(r)},N1=r=>{let e=r._composition;if(e===Lt.replace){let t=r.property,n=Qa(r.target);n[t]===r&&(n[t]=null)}else e===Lt.blend&&C1(r)}});var jb,Yh,Qm,jm,U1,e2,Zh,O1=ct(()=>{xn();Mn();Tr();ea();Wh();Km();Zm();I1();jb=(r,e,t=!1)=>{e&&(r._currentTime=Ya(r._currentTime,r._duration)),t&&(r._currentTime=r._duration),r.paused=!0,r.began=r.completed=t,r._deltaTime=0},Yh=r=>{r._cancelled&&(r._hasChildren?(ri(r,Yh),r.rebuildTakeovers()):ri(r,e=>{(e._composition!==Lt.blend||e._currentTime>0&&e._currentTime<e._changeDuration)&&(e._currentTime=NaN),e._composition===Lt.blend?Nc(e):e._composition===Lt.replace&&!r.parent&&(e._isOverridden=ro.NONE,e._changeDuration=e._updateDuration,Nc(e))}),r._cancelled=0)},Qm=(r,e,t,n)=>{Yh(r),e<r._duration&&(r.completed=!1);let i=r.paused;return r.paused=!0,r.parent&&!n&&r.parent.updateTakeovers(r._offset+(e+r._delay)/r._speed),ho(r,e,~~t,~~n,Xn.AUTO),i?r:r.resume()},jm=(r,e)=>{let t=r._duration,n=Za(e);if(t===n)return;let i=e/t,s=r.iterationCount;return r._duration=n,r._startTime-=r._currentTime*(i-1)/(r._speed*Wt._speed),r._currentTime=r._currentTime/t*n,r._delay=wr(r._delay*i),r._loopDelay=wr(r._loopDelay*i),r._iterationDuration=s===1?n:Za(s>1&&s<1/0?(n+r._loopDelay)/s-r._loopDelay:r._iterationDuration*i),i},U1=0,e2=(r,e)=>r._priority>e._priority,Zh=class extends el{constructor(e={},t=null,n=0){super(-0),this._currentTime=0,++U1;let{id:i,delay:s,duration:o,reversed:a,alternate:l,loop:c,loopDelay:u,autoplay:h,muted:d,frameRate:f,playbackRate:p,priority:g,onComplete:m,onLoop:_,onPause:y,onBegin:S,onBeforeUpdate:v,onUpdate:E}=e;Ec.current&&Ec.current.register(this);let T=t?0:Wt._lastTickTime,x=t?t.defaults:yn.defaults,w=Un(ii(s)||ot(s)?x.delay:+s),D=ii(o)||ot(o)?1/0:Un(+o),R=Sn(c,x.loop),H=Un(Sn(u,x.loopDelay)),z=R===!0||R===1/0||R<0?1/0:R+1;!t&&Wt.useDefaultMainLoop&&!Wt.reqId&&Wt.requestTick(ao()),this.id=ot(i)?U1:i,this.parent=t,this._duration=Rc(D,H,z),this.backwards=!1,this.paused=!0,this.muted=!!(t&&t.muted)||!!Sn(d,x.muted),this.began=!1,this.completed=!1,this.onBegin=S||x.onBegin,this.onBeforeUpdate=v||x.onBeforeUpdate,this.onUpdate=E||x.onUpdate,this.onLoop=_||x.onLoop,this.onPause=y||x.onPause,this.onComplete=m||x.onComplete,this.muted&&(this.onBegin=this.onBeforeUpdate=this.onUpdate=this.onLoop=this.onPause=this.onComplete=jt),this._iterationDuration=D,this.iterationCount=z,this._autoplay=t?!1:Sn(h,x.autoplay),this._offset=t?n:Wt._lastTickTime-Wt._startTime,this._delay=w,this._loopDelay=H,this._iterationTime=-0,this._iterationTime=0,this._currentIteration=0,this._resolve=jt,this._running=!1,this._reversed=+Sn(a,x.reversed),this._reverse=this._reversed,this._cancelled=0,this._alternate=Sn(l,x.alternate),this._prev=null,this._next=null,this._lastTickTime=T,this._startTime=T,this._fps=Sn(f,x.frameRate),this._speed=Sn(p,x.playbackRate),this._priority=+Sn(g,1)}get cancelled(){return!!this._cancelled}set cancelled(e){e?this.cancel():this.reset(!0).play()}get duration(){return Li(this._duration)}get iterationDuration(){return Li(this._iterationDuration)}get currentTime(){return Li(Cn(bt(this._currentTime,0),Ya(-this._delay,0),this._duration))}set currentTime(e){this.seek(+e)}get iterationCurrentTime(){return Li(Cn(bt(this._iterationTime,0),0,this._iterationDuration))}set iterationCurrentTime(e){this.currentTime=Li((this._iterationDuration+this._loopDelay)*this._currentIteration)+e}get progress(){return Cn(bt(this._currentTime/this._duration,10),0,1)}set progress(e){this.currentTime=this.duration*e}get iterationProgress(){return Cn(bt(this._iterationTime/this._iterationDuration,10),0,1)||0}set iterationProgress(e){this.iterationCurrentTime=this.iterationDuration*e}get currentIteration(){return this._currentIteration}set currentIteration(e){this.currentTime=Li((this._iterationDuration+this._loopDelay)*Cn(+e,0,this.iterationCount-1))}get reversed(){return!!this._reversed}set reversed(e){e?this.reverse():this.play()}get speed(){return super.speed}set speed(e){let t=this._speed;super.speed=e,this._running&&(this._startTime+=this._currentTime*(1/t-1/this._speed)/Wt._speed)}reset(e=!1){return Yh(this),this._reversed&&!this._reverse&&(this.reversed=!1),ho(this,0-this._delay,1,~~e,Xn.FORCE),jb(this,e),this}init(e=!1){this.fps=this._fps,this.speed=this._speed,!e&&this._hasChildren&&ho(this,this._duration-this._delay,1,~~e,Xn.FORCE),this.reset(e);let t=this._autoplay;return t===!0?this.resume():t&&!ot(t.linked)&&t.link(this),this}resetTime(){let e=1/(this._speed*Wt._speed);return this._startTime=ao()-this._currentTime*e,this}pause(){return this.paused?this:(this.paused=!0,this.onPause(this),this)}resume(){return this.paused?(Yh(this),this.paused=!1,this._duration<=It&&this._delay<=0&&!this._hasChildren?ho(this,It-this._delay,0,0,Xn.FORCE):(this._running||($a(Wt,this,e2),Wt._hasChildren=!0,this._running=!0),this.resetTime(),this._startTime-=12,Wt._lastStartTime=this._startTime+this._currentTime/(this._speed*Wt._speed),Wt.wake()),this):this}restart(){return this.reset().resume()}seek(e,t=0,n=0){return Qm(this,Un(e),t,n)}alternate(){let e=this._reversed,t=this.iterationCount,n=this._iterationDuration,i=1/(this._speed*Wt._speed),s=this._startTime+this._currentTime*i,o=t===1/0?Qo(Tc/n):t;return this._reversed=+(this._alternate&&!(o%2)?e:!e),t===1/0?this.iterationProgress=this._reversed?1-this.iterationProgress:this.iterationProgress:(this._currentIteration=t-1-this._currentIteration,Qm(this,this._duration-Ya(this._currentTime,this._duration),0,0)),this._startTime=s-this._currentTime*i,this}play(){return this._reversed&&this.alternate(),this.resume()}reverse(){return this._reversed||this.alternate(),this.resume()}cancel(){return this._cancelled?this.pause():(this._hasChildren?ri(this,e=>e.cancel(),!0):ri(this,N1),this._cancelled=1,this.pause())}stretch(e){return!ot(jm(this,Za(Un(e))))&&this.parent&&this.parent.updateDurationAndTakeovers(),this}revert(e=!0){e&&ho(this,0-this._delay,1,0,Xn.AUTO);let t=this._autoplay;return t&&t.linked===this&&t.revert(),this.cancel()}complete(e=0){return Qm(this,this._duration,e,0).cancel()}get then(){return p1(this)}}});var ta,e0=ct(()=>{ta=r=>r});var F1,B1,n0,t2,k1,n2,z1,G1,H1,t0,i2,Uc,i0=ct(()=>{xn();Mn();e0();Tr();F1=r=>e=>qa(e,r),B1=r=>(qa(2,10*r)-1)/1023,n0={in:r=>r,out:r=>e=>1-r(1-e),inOut:r=>e=>e<.5?r(e*2)/2:1-r(e*-2+2)/2,outIn:r=>e=>e<.5?(1-r(1-e*2))/2:(r(e*2-1)+1)/2},t2={in:r=>r,out:r=>e=>1-r(1-e),inOut:r=>e=>{let t=r(e<.5?e*2:e*-2+2);return e<.5?t/2:1-t/2},outIn:r=>e=>{let t=r(e<.5?1-e*2:e*2-1);return e<.5?(1-t)/2:(t+1)/2}},k1={Quad:2,Cubic:3,Quart:4,Quint:5},n2=Wr/2,z1=Wr*2,G1={Sine:r=>1-kh(r*n2),Circ:r=>1-lo(1-r*r),Expo:B1,Bounce:r=>{let e,t=4;for(;r<((e=qa(2,--t))-1)/11&&t;);return 1/qa(4,3-t)-7.5625*qa((e*3-2)/22-r,2)},Back:(r=1.7)=>e=>(+r+1)*e*e*e-+r*e*e,Elastic:(r=1,e=.3)=>{let t=Cn(+r,1,10),n=Cn(+e,It,2),i=n/z1*l1(1/t),s=z1/n;return o=>-t*B1(o)*Bh((1-o-i)*s)}},H1=(()=>{let r={linear:ta,none:ta};for(let e in n0){let t=t2[e];r[e]=Ko("Ease",e,(n=1.68)=>t(F1(+n)));for(let n in k1)r[e+n]=t(F1(k1[n]));for(let n in G1){let i=G1[n],s=n0[e];r[e+n]=n==="Back"||n==="Elastic"?Ko("Ease",e+n,(o,a)=>s(i(o,a))):s(i)}}return r})(),t0=Object.create(null),i2=r=>{if(t0[r])return t0[r];let e=r.slice(0,-1).split("("),t=e.length>1,n=t?e[0]:r,i=Object.hasOwn(H1,n)&&H1[n],s=n0[n]||n.includes("Back")||n.includes("Elastic");return!i||t&&!s?ta:t0[r]=s?i(...t?e[1].split(","):[]):i},Uc=r=>ii(r)?r:sr(r)?i2(r):ta});var Ss,V1,r2,s2,o2,a2,W1,X1,$h,or,q1=ct(()=>{xn();Mn();Tr();ja();Bm();ea();E1();Hm();e0();i0();O1();Km();Ss=Object.create(null);Ss.value=oo;V1=0,r2=r=>r>=.5,s2=(r,e,t)=>{let n=r/t;return e<t-1?n:r-(t-1)*Li(Un(n))},o2=(r,e)=>{let t={};if(Hi(r)){let n=r;for(let i=0,s=n.length;i<s;i++){let o=n[i];for(let a in o)Cc(a)&&(t[a]=null)}for(let i in t){let s=n.map(o=>{let a={};for(let l in o){let c=o[l];Cc(l)?l===i&&(a.to=c):a[l]=c}return a});t[i]=s}}else{let n=Sn(e.duration,yn.defaults.duration);Object.keys(r).map(s=>({o:parseFloat(s)/100,p:r[s]})).sort((s,o)=>s.o-o.o).forEach(s=>{let o=s.o,a=s.p;for(let l in a)if(Cc(l)){let c=t[l];c||(c=t[l]=[]);let u=Li(Un(o*n)),h=c.length,d={to:a[l]},f=0;for(let p=0;p<h;p++)f+=c[p].duration;h===1&&(d.from=c[0].to),a.ease&&(d.ease=a.ease),d.duration=u-f,c.push(d)}});for(let s in t){let o=t[s],a;for(let l=0,c=o.length;l<c;l++){let u=o[l],h=u.ease;u.ease=a||void 0,a=h}o[0].duration||o.shift()}}return t},a2=(r,e)=>{let t=r._head,n=!!(t&&t._next&&t._ease!==ta),i=!!t,s=null,o=t;for(;o;){let a=e-o._startTime;o._changeDuration===o._updateDuration&&Vr(a-o._updateDuration)<=It&&(o._changeDuration=o._updateDuration=a),n&&(o._ease!==t._ease||o._startTime!==t._startTime||o._updateDuration!==t._updateDuration)&&(n=!1),i&&(o._valueType!==Dt.NUMBER||o._tweenType!==Ht.OBJECT||o._composition===Lt.blend||o._isOverridden||s&&s.target===o.target&&s.property===o.property)&&(i=!1),s=o,o=o._next}r._hasSharedProgress=n,r._hasSimpleTweens=i},W1=(r,e)=>{let t=jm(r,e);return ot(t)||ri(r,n=>{let i=wr(n._startTime*t);n._updateDuration=wr((n._startTime+n._updateDuration)*t)-i||It,n._changeDuration=wr((n._startTime+n._changeDuration)*t)-i||It,n._currentTime*=t,n._startTime=i,n._keyStart=wr(n._keyStart*t),n._keyEnd=wr(n._keyEnd*t)}),t},X1=r=>{ri(r,e=>{let t=e._toFunc,n=e._fromFunc,i=n&&n!==jt&&n!==t;if((t||i)&&(e._currentTime=NaN,S1(e,i?n():Ms(e.target,e.property,e._tweenType)),t)){let s=t(),o=Wa(s)&&!ot(s.to)?s.to:s;if(Hi(o)){let{t:h,n:d,u:f,o:p,d:g}=si(o[0]),m=d;f!==e._unit&&e.target[br]&&(m=Ka(e.target,d,f,e._unit,h,!0)),e._fromNumbers=vn(g),e._fromNumber=p?uo(e._fromNumber,m,p):m,si(o[1])}else si(o);let{d:a,s:l,o:c,n:u}=Rn;e._toNumbers=vn(a),e._strings=vn(l),e._toNumber=c?uo(e._fromNumber,u,c):u,n===t&&(e._fromNumber=e._toNumber,e._fromNumbers=vn(e._toNumbers))}}),r._duration===It&&!(r.parent&&r._currentTime<0)&&r.reset(!0).resume()},$h=class extends Zh{constructor(e,t,n,i,s=!1,o=0,a){super(t,n,i),this._head,this._tail,this._hasSharedProgress=!1,this._hasSimpleTweens=!1,++V1;let l=Xh(e),c=l.length,u=t.keyframes,h=u?d1(o2(u,t),t):t,{id:d,delay:f,duration:p,ease:g,playbackEase:m,modifier:_,composition:y,onRender:S}=h,v=n?n.defaults:yn.defaults,E=Sn(g,v.ease),T=Sn(m,v.playbackEase),x=T?Uc(T):null;this._ease=x;let w=!ot(E.ease),D=w?E.ease:Sn(g,x?"linear":v.ease),R=w?E.settlingDuration:Sn(p,v.duration),H=Sn(f,v.delay),z=_||v.modifier,G=ot(y)&&c>=rr?Lt.none:ot(y)?v.composition:y;w&&(E.parent=this);let q=this.muted,$=NaN,te=NaN,J=0,b=a||l;for(let P=0;P<c;P++){let M=l[P],F=o||P;for(let Q in h)if(Cc(Q)){let Y=Vm(M,Q),O=Gh(M,Q),ie=w1(Q,M,Y),ye=h[Q],pe=Hi(ye),ve=null,Re,tt,Le=!1,Ue=s&&!pe&&!Wa(ye);if(Ue&&(Re=tt=ye,Le=!0),pe){let Se=ye.length,ke=!Wa(ye[0]);Se>2&&ke?(ve=[],ye.forEach((Pe,De)=>{De?(De===1&&(tt=Pe,Le=!0),ve.push(Pe)):Re=Pe})):(Se!==2||!ke)&&(ve=ye)}let Te=null,le=null,Me=0,ge=0,Z=null;for(let Se=ve?ve.length:1;ge<Se;ge++){let ke=ve?ve[ge]:ye,Pe=!ge&&Le,De=!Pe&&Wa(ke)?ke:null,Xe=co(Sn(De?.composition,G),M,F,b,null),ze=Vi(Xe)?Xe:Kx[Xe],V=q||!!De?.muted;V&&(ze=Lt.none);let Ne=ze!==Lt.none?Qa(M)[ie]:null,Oe=n&&Ne&&Ne.parent.parent===n?Ne:Te,Ge=Oe&&Oe.parent!==this,xe=Ge?n.sampleAtCut(Oe,this,Me):NaN,$e=Un(co(Sn(De?.delay,ge?0:H),M,F,b,Oe));Ge&&(xe=n.sampleAtCut(Oe,this,Me+$e,xe));let Ee=Pe?tt:De?De.to:ke,We=Pe?null:Lc(Ee,M,F,b,Oe),N=We?We():Ee,C;!Pe&&Wa(N)&&!ot(N.to)?($e=ot(N.delay)&&ot(De?.delay)?$e:Un(co(Sn(N.delay,ge?0:H),M,F,b,Oe)),Ge&&n.sampleAtCut(Oe,this,Me+$e,xe)!==xe&&We&&(N=We()),De=N,C=N.to):C=N;let ne=De?.from,be=Lc(ne,M,F,b,Oe),_e=be?be():ne,Ae=De?.ease||D,Ie=co(Ae,M,F,b,Oe),U=ii(Ie)||sr(Ie)?Ie:Ae,L=!ot(U)&&!ot(U.ease),B=L?U.ease:U,X=L?U._settlingDuration:Un(co(Sn(De?.duration,Se>1?s2(co(R,M,F,b,Oe),ge,Se):R),M,F,b,Oe)),A=!ot(_e),k=Pe||!ot(C),ee=Hi(C),se=Pe||ee||A&&k,de=ge?Me+$e:$e;!J&&!V&&(A||ee||Pe)&&(J=1);let oe=Te;!Te&&ze!==Lt.none&&(oe=L1(M,ie,this,de));let me,W,re,he,ue,we,je,Qe,lt,gt,Ot,wt,Et=oo,$t=C;if(se){let _t=Pe?Re:ee?C[0]:_e,St=Pe||ee?Lc(_t,M,F,b,Oe):null;St&&(be=St);let Yn=St?St():_t;({t:me,n:re,u:ue,o:je,d:lt,s:Ot}=si(Yn)),$t=Pe?tt:ee?C[1]:C;let yr=Ue?St:Pe||ee?Lc($t,M,F,b,Oe):null;yr&&(We=yr),$t=Ue?Yn:yr?yr():$t,{t:W,n:he,u:we,o:Qe,d:gt,s:wt}=si($t);let gn=Te?void 0:Ms(M,ie,Y,Ss);Te||(Et=Ss.value),me===Dt.NUMBER&&(oe||si(gn),(oe?oe._valueType:Rn.t)===Dt.UNIT&&(me=Dt.UNIT,ue=oe?oe._unit:Rn.u))}else{if(k)si(C);else if(Te)Wm(Te);else{let _t=n&&oe&&oe.parent.parent===n,St=_t?oe._value:Ms(M,ie,Y,Ss);_t||(Et=Ss.value),si(St)}if({t:W,n:he,u:we,o:Qe,d:gt,s:wt}=Rn,A)si(_e);else if(Te)Wm(Te);else{let _t=n&&oe&&oe.parent.parent===n,St=_t?oe._value:Ms(M,ie,Y,Ss);_t||(Et=Ss.value),si(St)}({t:me,n:re,u:ue,o:je,d:lt,s:Ot}=Rn)}if(je){let _t;if(oe)_t=oe._toNumber;else{let St=Ms(M,ie,Y,Ss);Et=Ss.value,_t=si(St).n}re=uo(_t,re,je)}Qe&&(he=Ue?re:uo(re,he,Qe)),me!==W&&(me===Dt.COMPLEX||W===Dt.COMPLEX?(me===Dt.COMPLEX?(wt=vn(Ot),gt=lt.map(()=>he)):(Ot=vn(wt),lt=gt.map(()=>re)),me=W=Dt.COMPLEX):me===Dt.UNIT||W===Dt.UNIT?(me===Dt.UNIT?we=ue:ue=we,me=W=Dt.UNIT):(me===Dt.COLOR?gt=[0,0,0,1]:lt=[0,0,0,1],me=W=Dt.COLOR)),ue!==we&&(we?(re=Ka(M,re,ue,we,me),ue=we):(he=Ka(M,he,we,ue,W),we=ue)),gt&&lt&&gt.length!==lt.length&&(lt.length>gt.length?(gt=lt.map((_t,St)=>ot(gt[St])?0:gt[St]),wt=vn(Ot)):(lt=gt.map((_t,St)=>ot(lt[St])?0:lt[St]),Ot=vn(wt)));let Rt=De?.modifier||(typeof $t=="boolean"&&(Y===Ht.OBJECT||Y===Ht.ATTRIBUTE)?r2:z),wn=X||It,hi=O?O.set:null;Me=bt(de+wn,7);let Mt={parent:this,property:ie,target:M,_value:null,_toFunc:We,_fromFunc:be||(A||ee||Pe?jt:null),_ease:Uc(B),_fromNumbers:lt?vn(lt):wc,_toNumbers:gt?vn(gt):wc,_strings:wt?vn(wt):wc,_fromNumber:re,_toNumber:he,_numbers:lt?vn(lt):wc,_number:re,_unit:we,_modifier:Rt,_currentTime:0,_startTime:de,_updateDuration:wn,_changeDuration:wn,_tweenType:Y,_setter:hi,_valueType:W,_composition:V?Lt.muted:ze,_isOverridden:V?ro.PERMANENT:ro.NONE,_keyStart:le&&ze!==Lt.blend?de:-1/0,_keyEnd:1/0,_prevSibling:null,_inlineValue:Et,_prev:null,_next:null};if(ze!==Lt.none&&Nc(Mt),!V){let _t=Mt._valueType;_t===Dt.COMPLEX?Mt._value=Vh(Mt,1,-1):_t===Dt.UNIT?Mt._value=`${Rt(Mt._toNumber)}${Mt._unit}`:_t===Dt.COLOR?Mt._value=`rgba(${bt(Rt(gt[0]),0)},${bt(Rt(gt[1]),0)},${bt(Rt(gt[2]),0)},${Rt(gt[3])})`:Mt._value=Rt(Mt._toNumber)}Z||(Z=Mt),V||(Te=Mt,ze!==Lt.blend&&(le&&(le._keyEnd=de),le=Mt)),$a(this,Mt)}Z&&(isNaN(te)||Z._startTime<te)&&(te=Z._startTime),(isNaN($)||Me>$)&&($=Me)}}c||console.warn("No target found. Make sure the element you're trying to animate is accessible before creating your animation."),te&&(ri(this,P=>{P._startTime-=te,P._keyStart-=te,P._keyEnd-=te}),$=bt($-te,7)),$||($=It,this.iterationCount=0),this.targets=l,this.id=ot(d)?V1:d,this._duration=$===It?It:Rc($,this._loopDelay,this.iterationCount),this.onRender=q?jt:S||v.onRender,a2(this,$),this._delay=te||0,this._iterationDuration=$,!this._autoplay&&J&&this.onRender(this)}refresh(){return X1(this),this.parent&&this.parent.refreshTakeovers(),this}stretch(e){return!ot(W1(this,Za(Un(e))))&&this.parent&&this.parent.updateDurationAndTakeovers(),this}revert(e=!0){return super.revert(e),Ym(this)}},or=(r,e)=>yn.editor?yn.editor.addAnimation(r,e):new $h(r,e).init()});var l2,Y1,Z1=ct(()=>{xn();Mn();ea();l2=(r,e)=>{if(Mi(e,"<")){let t=r._tail;return t?bt(t._offset+t._delay+(e[1]==="<"?0:t._duration),7):0}},Y1=(r,e)=>{let t=r._iterationDuration;if(t===It&&(t=0),ot(e))return t;if(Vi(+e))return Un(+e);let n=e,i=l2(r,n),s=i1.exec(n),o=s?n.split(s[0]):[n],a=o[0]?r.labels[o[0]]:void 0,l=ot(i)?ot(a)?t:Un(a):i;if(!s)return l;let c=s[0][0];return bt(uo(l,c==="*"?+o[1]:Un(+o[1]),c),7)}});function s0(r=0,e=1,t=0){return r!==null&&typeof r=="object"?f2(r):$1(r,e,t)}var c2,$1,r0,u2,h2,f2,J1,K1=ct(()=>{Tr();c2=0,$1=(r=0,e=1,t=0)=>{let n=10**t;return Math.floor((Math.random()*(e-r+1/n)+r)*n)/n},r0=(r,e=0,t=1,n=0)=>{let i=r===void 0?c2++:r,s=(a,l,c)=>{i+=1831565813,i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61);let u=10**c;return Math.floor((((i^i>>>14)>>>0)/4294967296*(l-a+1/u)+a)*u)/u};function o(a=e,l=t,c=n){if(a!==null&&typeof a=="object"){let u=a,h=u.min==null?e:u.min,d=u.max==null?t:u.max,f=u.decimals==null?n:u.decimals;return u.perTarget?()=>s(h,d,f):s(h,d,f)}return s(a,l,c)}return o},u2=r=>{let e=r.min==null?0:r.min,t=r.max==null?1:r.max,n=r.decimals==null?0:r.decimals;if(r.seed===void 0||r.seed===!1)return()=>$1(e,t,n);let i=r0(r.seed,e,t,n);return()=>i()},h2=r=>{let e=u2(r);return r.perTarget?e:e()},f2=Ko("Random","random",h2);J1=(r,e=s0)=>{let t=r.length,n,i;for(;t;)i=e(0,--t),n=r[t],r[t]=r[i],r[i]=n;return r}});var d2,Oc,Q1=ct(()=>{xn();Mn();i0();Z1();ea();ja();K1();Tr();d2=(r,e={})=>{let t=[],n=0,i,s,o=null,a=e.from,l=e.reversed,c=e.ease,u=!ot(c),d=u&&!ot(c.ease)?c.ease:u?Uc(c):null,f=e.grid,p=f===!0,g=e.axis,m=e.total,_=ot(a)||a===0||a==="first",y=a==="center",S=a==="last",v=a==="random",E=Hi(a),T=Hi(r),x=e.use,w=T?Fh(r[0]):Fh(r),D=T?Fh(r[1]):0,R=Uh.exec((T?r[1]:r)+ys),H=e.start||0,z=e.seed,q=!ot(z)&&z!==!1?r0(z===!0?0:z):s0,$=e.jitter,te=!ot($),J=Hi($),b=J?$[0]:$||0,P=J?$[1]:$||0,M=_?0:Vi(a)?a:0;return(F,Q,Y,O,ie)=>{let[ye]=Xh(F),pe=ot(m)?Y.length:m,ve=ot(x)?!1:ii(x)?x(ye,Q,pe):Ms(ye,x),Re=Vi(ve)||sr(ve)&&Vi(+ve)?+ve:Q,tt=Re>=0&&Re<pe?Re:Q;if(y&&(M=(pe-1)/2),S&&(M=pe-1),!t.length){if(p){let Te=!0,le=!1,Me=1/0,ge=1/0,Z=1/0,Se=-1/0,ke=-1/0,Pe=-1/0,De=[],Xe=[],ze=[];for(let V=0;V<pe;V++){let Ne=Y[V],Oe=0,Ge=0,xe=0,$e=!1;if(Ne&&ii(Ne.getBoundingClientRect)){let Ee=Ne.getBoundingClientRect();Oe=Ee.left+Ee.width/2,Ge=Ee.top+Ee.height/2,$e=!0}else{let Ee=Ne;Ee&&Vi(Ee.x)&&Vi(Ee.y)&&(Oe=Ee.x,Ge=Ee.y,Vi(Ee.z)&&(xe=Ee.z,le=!0),$e=!0)}if(!$e){Te=!1;break}De.push(Oe),Xe.push(Ge),ze.push(xe),Oe<Me&&(Me=Oe),Ge<ge&&(ge=Ge),xe<Z&&(Z=xe),Oe>Se&&(Se=Oe),Ge>ke&&(ke=Ge),xe>Pe&&(Pe=xe)}if(Te){let V=De[0],Ne=Xe[0],Oe=ze[0];E?(V=Me+a[0]*(Se-Me),Ne=ge+a[1]*(ke-ge),Oe=le?Z+(a.length>=3?a[2]:.5)*(Pe-Z):0):y?(V=(Me+Se)/2,Ne=(ge+ke)/2,Oe=(Z+Pe)/2):S?(V=De[pe-1],Ne=Xe[pe-1],Oe=ze[pe-1]):Vi(a)&&(V=De[a],Ne=Xe[a],Oe=ze[a]);for(let xe=0;xe<pe;xe++){let $e=V-De[xe],Ee=Ne-Xe[xe],We=Oe-ze[xe],N=lo($e*$e+Ee*Ee+(le?We*We:0));g==="x"&&(N=-$e),g==="y"&&(N=-Ee),g==="z"&&(N=-We),t.push(N)}let Ge=1/0;for(let xe=0;xe<pe;xe++){let $e=Vr(t[xe]);$e>0&&$e<Ge&&(Ge=$e)}if(Ge>0&&Ge<1/0)for(let xe=0;xe<pe;xe++)t[xe]=t[xe]/Ge}else for(let V=0;V<pe;V++)t.push(Vr(M-V))}else for(let Te=0;Te<pe;Te++)if(!f)t.push(Vr(M-Te));else{let le=f.length===3,Me=f[0]*f[1],ge,Z,Se;E?(ge=a[0]*(f[0]-1),Z=a[1]*(f[1]-1),Se=le?(a.length>=3?a[2]:.5)*(f[2]-1):0):y?(ge=(f[0]-1)/2,Z=(f[1]-1)/2,Se=le?(f[2]-1)/2:0):(ge=M%f[0],Z=Qo(M/f[0])%f[1],Se=le?Qo(M/Me):0);let ke=Te%f[0],Pe=Qo(Te/f[0])%f[1],De=le?Qo(Te/Me):0,Xe=ge-ke,ze=Z-Pe,V=Se-De,Ne=lo(Xe*Xe+ze*ze+(le?V*V:0));g==="x"&&(Ne=-Xe),g==="y"&&(Ne=-ze),g==="z"&&(Ne=-V),t.push(Ne)}n=t[0];for(let Te=1;Te<pe;Te++)t[Te]>n&&(n=t[Te]);if(d||l)for(let Te=0;Te<pe;Te++){let le=t[Te];d&&(le=d(le/n)*n),l&&(le=g?-le:Vr(n-le)),t[Te]=le}if(te){o=new Array(pe);for(let Te=0;Te<pe;Te++)o[Te]=q(-1,1,4)}v&&(t=J1(t,q))}let Le=T?(D-w)/n:w;if(ot(i)){let Te=ie&&!Vi(e.start);s=Te?Y1(ie,e.start):0,i=Te?0:H,T&&(i+=w)}let Ue=i+(Le*bt(t[tt],2)||0);if(te){let Te=n?t[tt]/n:0,le=b+(P-b)*Te;Ue=Ue+o[tt]*le}return Ue=bt(Ue,7),s&&(Ue=Li(s+Un(Ue))),e.modifier&&(Ue=e.modifier(Ue)),R&&(Ue=`${Ue}${R[2]}`),Ue}},Oc=Ko("Stagger","stagger",d2)});var Jh,o0=ct(()=>{Mn();ja();Jh=r=>{let t=Dc(r)[0];return!t||!Xa(t)?console.warn(`${r} is not a valid SVGGeometryElement`):t}});var a0,l0,j1,ey=ct(()=>{xn();Mn();o0();a0=(r,e,t,n)=>{let i=e+t;return n?Math.max(0,Math.min(i,r)):(i%r+r)%r},l0=(r,e,t,n)=>i=>{let s=+r.getTotalLength(),o=i[Ga],a=r.getCTM(),l=t===0;return{from:0,to:s,modifier:c=>{let u=t*s,h=c+u;if(e==="a"){let d=r.getPointAtLength(a0(s,h,-1,l)),f=r.getPointAtLength(a0(s,h,1,l));return u1(f.y-d.y,f.x-d.x)*180/Wr}else{let d=a0(s,h,0,l);e==="x"&&(n.length=d,n.point=r.getPointAtLength(d));let f=d===n.length?n.point:r.getPointAtLength(d);return e==="x"?o||!a?f.x:f.x*a.a+f.y*a.c+a.e:o||!a?f.y:f.x*a.b+f.y*a.d+a.f}}}},j1=(r,e=0)=>{let t=Jh(r);if(!t)return;let n={length:NaN,point:null};return{translateX:l0(t,"x",e,n),translateY:l0(t,"y",e,n),rotate:l0(t,"a",e,n)}}});var p2,m2,ty,ny=ct(()=>{xn();Mn();ja();p2=r=>{let e=1;if(r&&r.getCTM){let t=r.getCTM();if(t){let n=lo(t.a*t.a+t.b*t.b),i=lo(t.c*t.c+t.d*t.d);e=(n+i)/2}}return e},m2=(r,e,t)=>{let n=rr,i=getComputedStyle(r),s=i.strokeLinecap,o=i.vectorEffect==="non-scaling-stroke"?r:null,a=s,l=new Proxy(r,{get(c,u){let h=c[u];return u===Ih?c:u==="setAttribute"?(...d)=>{if(d[0]==="draw"){let p=d[1].split(" "),g=+p[0],m=+p[1],_=p2(o),y=g*-n*_,S=m*n*_+y,v=n*_+(g===0&&m===1||g===1&&m===0?0:10*_)-S;if(s!=="butt"){let E=g===m?"butt":s;a!==E&&(c.style.strokeLinecap=`${E}`,a=E)}c.setAttribute("stroke-dashoffset",`${y}`),c.setAttribute("stroke-dasharray",`${S} ${v}`)}return Reflect.apply(h,c,d)}:ii(h)?(...d)=>Reflect.apply(h,c,d):h}});return r.getAttribute("pathLength")!==`${n}`&&(r.setAttribute("pathLength",`${n}`),l.setAttribute("draw",`${e} ${t}`)),l},ty=(r,e=0,t=0)=>Dc(r).map(i=>m2(i,e,t))});var iy,ry=ct(()=>{Mn();o0();iy=(r,e=.33)=>(t,n,i,s)=>{if(!(t.tagName||"").toLowerCase().match(/^(path|polygon|polyline)$/))throw new Error(`Can't morph a <${t.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);let a=Jh(r);if(!a)throw new Error("Can't morph to an invalid target. 'path2' must resolve to an existing <path>, <polygon> or <polyline> SVG element.");if(!(a.tagName||"").toLowerCase().match(/^(path|polygon|polyline)$/))throw new Error(`Can't morph a <${a.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);let c=t.tagName==="path",u=c?" ":",",h=s?s._value:null;h&&t.setAttribute(c?"d":"points",h);let d="",f="";if(!e)d=t.getAttribute(c?"d":"points"),f=a.getAttribute(c?"d":"points");else{let p=t.getTotalLength(),g=a.getTotalLength(),m=Math.max(Math.ceil(p*e),Math.ceil(g*e));for(let _=0;_<m;_++){let y=_/(m-1),S=t.getPointAtLength(p*y),v=a.getPointAtLength(g*y),E=c?_===0?"M":"L":"";d+=E+bt(S.x,3)+u+S.y+" ",f+=E+bt(v.x,3)+u+v.y+" "}}return[d,f]}});var Kh={};NM(Kh,{createDrawable:()=>ty,createMotionPath:()=>j1,morphTo:()=>iy});var sy=ct(()=>{ey();ny();ry();});var oy=ct(()=>{q1();sy();Q1();});function g2(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function x2(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Jc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bv(){let r=Jc("canvas");return r.style.display="block",r}function gg(...r){let e="THREE."+r.shift();yl?yl("log",e,...r):console.log(e,...r)}function Tv(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function rt(...r){r=Tv(r);let e="THREE."+r.shift();if(yl)yl("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function it(...r){r=Tv(r);let e="THREE."+r.shift();if(yl)yl("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function cr(...r){let e=r.join(" ");e in ay||(ay[e]=!0,rt(...r))}function wv(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function ma(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(oi[r&255]+oi[r>>8&255]+oi[r>>16&255]+oi[r>>24&255]+"-"+oi[e&255]+oi[e>>8&255]+"-"+oi[e>>16&15|64]+oi[e>>24&255]+"-"+oi[t&63|128]+oi[t>>8&255]+"-"+oi[t>>16&255]+oi[t>>24&255]+oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]).toLowerCase()}function dt(r,e,t){return Math.max(e,Math.min(t,r))}function _g(r,e){return(r%e+e)%e}function y2(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function v2(r,e,t){return r!==e?(t-r)/(e-r):0}function Xc(r,e,t){return(1-t)*r+t*e}function M2(r,e,t,n){return Xc(r,e,1-Math.exp(-t*n))}function S2(r,e=1){return e-Math.abs(_g(r,e*2)-e)}function b2(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function T2(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function w2(r,e){return r+Math.floor(Math.random()*(e-r+1))}function E2(r,e){return r+Math.random()*(e-r)}function A2(r){return r*(.5-Math.random())}function C2(r){r!==void 0&&(ly=r);let e=ly+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R2(r){return r*Wc}function P2(r){return r*vl}function I2(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function L2(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Pu(r){return Math.pow(2,Math.floor(Math.log2(r)))}function D2(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*h,l*d,a*c);break;case"YZY":r.set(l*d,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*d,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*f,a*c);break;case"YXY":r.set(l*f,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*f,a*u,a*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xg(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Av(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=xg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Cv(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=xg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}function N2(){let r={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===kt&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(i.r=ml(i.r),i.g=ml(i.g),i.b=ml(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bs?$c:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Qr]:{primaries:e,whitePoint:n,transfer:$c,toXYZ:uy,fromXYZ:hy,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:uy,fromXYZ:hy,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),r}function Cs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ml(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function h0(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?zf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}function g0(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function T0(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ra.fromArray(r,s);let a=i.x*Math.abs(ra.x)+i.y*Math.abs(ra.y)+i.z*Math.abs(ra.z),l=e.dot(ra),c=t.dot(ra),u=n.dot(ra);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function K2(r,e,t,n,i,s,o,a){let l;if(e.side===qn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===To,a),l===null)return null;_f.copy(a),_f.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(_f);return c<t.near||c>t.far?null:{distance:c,point:_f.clone(),object:r}}function xf(r,e,t,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,uf),r.getVertexAttribute("position",l,hf),r.getVertexAttribute("position",c,ff);let u=K2(r,e,t,n,uf,hf,ff,wy);if(u){let h=new K;eu.getBarycoord(wy,uf,hf,ff,h),i&&(r.getVertexAttribute("uv",a,df),r.getVertexAttribute("uv",l,pf),r.getVertexAttribute("uv",c,mf),u.uv=new Ce().addScaledVector(df,h.x).addScaledVector(pf,h.y).addScaledVector(mf,h.z)),s&&(r.getVertexAttribute("uv1",a,df),r.getVertexAttribute("uv1",l,pf),r.getVertexAttribute("uv1",c,mf),u.uv1=new Ce().addScaledVector(df,h.x).addScaledVector(pf,h.y).addScaledVector(mf,h.z)),o&&(r.getVertexAttribute("normal",a,Sy),r.getVertexAttribute("normal",l,by),r.getVertexAttribute("normal",c,Ty),u.normal=new K().addScaledVector(Sy,h.x).addScaledVector(by,h.y).addScaledVector(Ty,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new K,materialIndex:0};eu.getNormal(uf,hf,ff,d.normal),u.face=d,u.barycoord=h}return u}function Py(r,e,t,n,i,s,o){let a=B0.distanceSqToPoint(r);if(a<t){let l=new K;B0.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function yg(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}function Dy(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function eT(r,e){let t=1-r;return t*t*e}function tT(r,e){return 2*(1-r)*r*e}function nT(r,e){return r*r*e}function qc(r,e,t,n){return eT(r,e)+tT(r,t)+nT(r,n)}function iT(r,e){let t=1-r;return t*t*t*e}function rT(r,e){let t=1-r;return 3*t*t*r*e}function sT(r,e){return 3*(1-r)*r*r*e}function oT(r,e){return r*r*r*e}function Yc(r,e,t,n,i){return iT(r,e)+rT(r,t)+sT(r,n)+oT(r,i)}function aT(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Pv(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=fT(r,e,s,t)),r.length>80*t){a=r[0],l=r[1];let u=a,h=l;for(let d=t;d<i;d+=t){let f=r[d],p=r[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return hu(s,o,t,a,l,c,0),o}function Pv(r,e,t,n,i){let s;if(i===bT(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ny(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ny(o/n|0,r[o],r[o+1],s);return s&&Rl(s,s.next)&&(du(s),s=s.next),s}function la(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Rl(t,t.next)||on(t.prev,t,t.next)===0)){if(du(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function hu(r,e,t,n,i,s,o){if(!r)return;!o&&s&&_T(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?cT(r,n,i,s):lT(r)){e.push(l.i,r.i,c.i),du(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=uT(la(r),e),hu(r,e,t,n,i,s,2)):o===2&&hT(r,e,t,n,i,s):hu(la(r),e,t,n,i,s,1);break}}}function lT(r){let e=r.prev,t=r,n=r.next;if(on(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,s,o),h=Math.min(a,l,c),d=Math.max(i,s,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Vc(i,a,s,l,o,c,p.x,p.y)&&on(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cT(r,e,t,n){let i=r.prev,s=r,o=r.next;if(on(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),g=Math.max(a,l,c),m=Math.max(u,h,d),_=k0(f,p,e,t,n),y=k0(g,m,e,t,n),S=r.prevZ,v=r.nextZ;for(;S&&S.z>=_&&v&&v.z<=y;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&Vc(a,u,l,h,c,d,S.x,S.y)&&on(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=g&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Vc(a,u,l,h,c,d,v.x,v.y)&&on(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=_;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&Vc(a,u,l,h,c,d,S.x,S.y)&&on(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=g&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&Vc(a,u,l,h,c,d,v.x,v.y)&&on(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function uT(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Rl(n,i)&&Lv(n,t,t.next,i)&&fu(n,i)&&fu(i,n)&&(e.push(n.i,t.i,i.i),du(t),du(t.next),t=r=i),t=t.next}while(t!==r);return la(t)}function hT(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vT(o,a)){let l=Dv(o,a);o=la(o,o.next),l=la(l,l.next),hu(o,e,t,n,i,s,0),hu(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function fT(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=Pv(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(yT(c))}i.sort(dT);for(let s=0;s<i.length;s++)t=pT(i[s],t);return t}function dT(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function pT(r,e){let t=mT(r,e);if(!t)return e;let n=Dv(t,r);return la(n,n.next),la(t,t.next)}function mT(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(Rl(r,t))return t;do{if(Rl(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Iv(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);fu(t,r)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&gT(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function gT(r,e){return on(r.prev,r,e.prev)<0&&on(e.next,r,r.next)<0}function _T(r,e,t,n){let i=r;do i.z===0&&(i.z=k0(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,xT(i)}function xT(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function k0(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function yT(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Iv(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function Vc(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&Iv(r,e,t,n,i,s,o,a)}function vT(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!MT(r,e)&&(fu(r,e)&&fu(e,r)&&ST(r,e)&&(on(r.prev,r,e.prev)||on(r,e.prev,e))||Rl(r,e)&&on(r.prev,r,r.next)>0&&on(e.prev,e,e.next)>0)}function on(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Rl(r,e){return r.x===e.x&&r.y===e.y}function Lv(r,e,t,n){let i=Tf(on(r,e,t)),s=Tf(on(r,e,n)),o=Tf(on(t,n,r)),a=Tf(on(t,n,e));return!!(i!==s&&o!==a||i===0&&bf(r,t,e)||s===0&&bf(r,n,e)||o===0&&bf(t,r,n)||a===0&&bf(t,e,n))}function bf(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Tf(r){return r>0?1:r<0?-1:0}function MT(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Lv(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function fu(r,e){return on(r.prev,r,r.next)<0?on(r,e,r.next)>=0&&on(r,r.prev,e)>=0:on(r,e,r.prev)<0||on(r,r.next,e)<0}function ST(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Dv(r,e){let t=z0(r.i,r.x,r.y),n=z0(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ny(r,e,t,n){let i=z0(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function du(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function z0(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bT(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}function Uy(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Oy(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}function wT(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function ET(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}function _a(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Fy(i))i.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Fy(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function ui(r){let e={};for(let t=0;t<r.length;t++){let n=_a(r[t]);for(let i in n)e[i]=n[i]}return e}function Fy(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function AT(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function vg(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}function fl(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function wf(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Uv(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function PT(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function IT(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=Uv(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=PT(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function By(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function ky(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}function bg(r,e,t,n){let i=zT(n);switch(t){case ug:return r*e;case md:return r*e/i.components*i.byteLength;case gd:return r*e/i.components*i.byteLength;case Eo:return r*e*2/i.components*i.byteLength;case _d:return r*e*2/i.components*i.byteLength;case hg:return r*e*3/i.components*i.byteLength;case Nr:return r*e*4/i.components*i.byteLength;case xd:return r*e*4/i.components*i.byteLength;case Tu:case wu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Eu:case Au:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case vd:case Sd:return Math.max(r,16)*Math.max(e,8)/4;case yd:case Md:return Math.max(r,8)*Math.max(e,8)/2;case bd:case Td:case Ed:case Ad:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case wd:case Cu:case Cd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Id:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Nd:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Od:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Fd:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case kd:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case zd:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Gd:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Hd:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Vd:case Wd:case Xd:return Math.ceil(r/4)*Math.ceil(e/4)*16;case qd:case Yd:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ru:case Zd:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zT(r){switch(r){case Ni:case og:return{byteLength:1,components:1};case Ol:case ag:case Dr:return{byteLength:2,components:1};case dd:case pd:return{byteLength:2,components:4};case Lr:case fd:case wi:return{byteLength:4,components:1};case lg:case cg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var Wy,q0,Xy,ua,qy,Nl,To,qn,Tn,ha,Ul,ts,Y0,Z0,Yy,fa,Zy,$y,Jy,Ky,Qy,jy,ev,tv,$0,J0,nv,iv,rv,sv,ov,av,lv,cv,uv,If,Lf,Df,gl,Nf,Uf,Of,Ff,K0,hv,fv,ns,Q0,j0,eg,Mu,tg,ng,ig,rg,Fs,wo,Su,bu,_l,$r,Bf,an,hd,sg,Si,dv,da,Ni,og,ag,Ol,fd,Lr,wi,Dr,dd,pd,pa,lg,cg,ug,hg,Nr,Kr,is,md,gd,Eo,_d,xd,Tu,wu,Eu,Au,yd,vd,Md,Sd,bd,Td,wd,Ed,Ad,Cu,Cd,Rd,Pd,Id,Ld,Dd,Nd,Ud,Od,Fd,Bd,kd,zd,Gd,Hd,Vd,Wd,Xd,qd,Yd,Ru,Zd,Zc,kf,Rf,N0,U0,O0,F0,pv,$d,mv,Bs,pn,Qr,$c,kt,Pf,gv,_v,xv,yv,fg,vv,Mv,dg,pg,Sv,mg,lr,xl,_2,ay,yl,Ev,jr,oi,ly,Wc,vl,ga,Ce,ur,K,c0,cy,at,u0,uy,hy,Ct,tl,zf,U2,Ml,O2,f0,bi,Yt,Gf,qi,Kc,Hf,Ut,nl,Er,F2,B2,fo,Qh,Wi,fy,dy,Ir,Qc,k2,py,il,bs,jh,Fc,z2,G2,my,gy,_y,xy,H2,rl,d0,p0,m0,Ti,ci,V2,Sl,Rv,Ar,na,nt,ai,jc,bl,Cr,Ts,_0,ws,sl,ol,yy,x0,y0,v0,M0,S0,b0,eu,es,Es,Rr,ef,al,ll,cl,po,mo,ia,Bc,tf,nf,ra,W2,Pn,rf,X2,bn,Tl,wl,ht,q2,kc,w0,Rs,Y2,ar,E0,ul,Xi,zc,Yr,sf,of,Kt,A0,Z2,$2,Pr,J2,Ps,As,C0,af,lf,tu,hr,vy,sa,cf,My,uf,hf,ff,Sy,by,Ty,df,pf,mf,R0,gf,wy,_f,zt,nu,El,hl,Ey,yf,Ay,Q2,Gc,Hc,Is,oa,j2,vf,_o,Cy,Vf,Wf,Ry,B0,Mf,Sf,xo,iu,fr,Ls,ru,su,dr,aa,Al,Di,Yi,Xf,Zi,Cl,qf,Iy,Ly,P0,I0,L0,yo,ou,Yf,au,Zf,lu,cu,uu,$f,Jf,Ds,Gn,G0,Jr,Ns,TT,Pl,pr,ln,Il,mr,Us,ca,Nv,CT,RT,In,Kf,vo,Os,Qf,jf,Mo,ed,td,nd,id,$i,So,rd,sd,od,pu,bo,ad,ld,Ov,cd,Ll,mu,D0,zy,Gy,gu,Ef,Af,Zr,_u,go,Hy,Vy,li,H0,xu,yu,V0,vu,dl,pl,Dl,ud,Mg,LT,Sg,DT,NT,UT,OT,FT,BT,kT,Cf,W0,en,MI,X0,Tg=ct(()=>{Wy=0,q0=1,Xy=2,ua=1,qy=2,Nl=3,To=0,qn=1,Tn=2,ha=0,Ul=1,ts=2,Y0=3,Z0=4,Yy=5,fa=100,Zy=101,$y=102,Jy=103,Ky=104,Qy=200,jy=201,ev=202,tv=203,$0=204,J0=205,nv=206,iv=207,rv=208,sv=209,ov=210,av=211,lv=212,cv=213,uv=214,If=0,Lf=1,Df=2,gl=3,Nf=4,Uf=5,Of=6,Ff=7,K0=0,hv=1,fv=2,ns=0,Q0=1,j0=2,eg=3,Mu=4,tg=5,ng=6,ig=7,rg=300,Fs=301,wo=302,Su=303,bu=304,_l=1e3,$r=1001,Bf=1002,an=1003,hd=1004,sg=1005,Si=1006,dv=1007,da=1008,Ni=1009,og=1010,ag=1011,Ol=1012,fd=1013,Lr=1014,wi=1015,Dr=1016,dd=1017,pd=1018,pa=1020,lg=35902,cg=35899,ug=1021,hg=1022,Nr=1023,Kr=1026,is=1027,md=1028,gd=1029,Eo=1030,_d=1031,xd=1033,Tu=33776,wu=33777,Eu=33778,Au=33779,yd=35840,vd=35841,Md=35842,Sd=35843,bd=36196,Td=37492,wd=37496,Ed=37488,Ad=37489,Cu=37490,Cd=37491,Rd=37808,Pd=37809,Id=37810,Ld=37811,Dd=37812,Nd=37813,Ud=37814,Od=37815,Fd=37816,Bd=37817,kd=37818,zd=37819,Gd=37820,Hd=37821,Vd=36492,Wd=36494,Xd=36495,qd=36283,Yd=36284,Ru=36285,Zd=36286,Zc=2300,kf=2301,Rf=2302,N0=2303,U0=2400,O0=2401,F0=2402,pv=3200,$d=0,mv=1,Bs="",pn="srgb",Qr="srgb-linear",$c="linear",kt="srgb",Pf=7680,gv=519,_v=512,xv=513,yv=514,fg=515,vv=516,Mv=517,dg=518,pg=519,Sv=35044,mg="300 es",lr=2e3,xl=2001;_2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_2.Float16Array=Float16Array);ay={},yl=null;Ev={[If]:If,[Df]:Of,[Nf]:Nf,[gl]:Uf,[Lf]:Lf,[Of]:Df,[Ff]:Ff,[Uf]:gl},jr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ly=1234567,Wc=Math.PI/180,vl=180/Math.PI;ga={DEG2RAD:Wc,RAD2DEG:vl,generateUUID:ma,clamp:dt,euclideanModulo:_g,mapLinear:y2,inverseLerp:v2,lerp:Xc,damp:M2,pingpong:S2,smoothstep:b2,smootherstep:T2,randInt:w2,randFloat:E2,randFloatSpread:A2,seededRandom:C2,degToRad:R2,radToDeg:P2,isPowerOfTwo:I2,ceilPowerOfTwo:L2,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:D2,normalize:Cv,denormalize:Av},Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ur=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=s[o+0],f=s[o+1],p=s[o+2],g=s[o+3];if(h!==g||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*g;m<0&&(d=-d,f=-f,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);_=Math.sin(_*y)/S,a=Math.sin(a*y)/S,l=l*_+d*a,c=c*_+f*a,u=u*_+p*a,h=h*_+g*a}else{l=l*_+d*a,c=c*_+f*a,u=u*_+p*a,h=h*_+g*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cy.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cy.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return c0.copy(this).projectOnVector(e),this.sub(c0)}reflect(e){return this.sub(c0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},c0=new K,cy=new ur,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],g=i[0],m=i[3],_=i[6],y=i[1],S=i[4],v=i[7],E=i[2],T=i[5],x=i[8];return s[0]=o*g+a*y+l*E,s[3]=o*m+a*S+l*T,s[6]=o*_+a*v+l*x,s[1]=c*g+u*y+h*E,s[4]=c*m+u*S+h*T,s[7]=c*_+u*v+h*x,s[2]=d*g+f*y+p*E,s[5]=d*m+f*S+p*T,s[8]=d*_+f*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,p=t*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(u*t-i*l)*g,e[5]=(i*s-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(u0.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(u0.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(u0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},u0=new at,uy=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hy=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct=N2();zf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tl===void 0&&(tl=Jc("canvas")),tl.width=e.width,tl.height=e.height;let i=tl.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=tl}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Cs(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cs(t[n]/255)*255):t[n]=Cs(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U2=0,Ml=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(h0(i[o].image)):s.push(h0(i[o]))}else s=h0(i);n.url=s}return t||(e.images[this.uuid]=n),n}};O2=0,f0=new K,bi=class r extends jr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=$r,i=$r,s=Si,o=da,a=Nr,l=Ni,c=r.DEFAULT_ANISOTROPY,u=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O2++}),this.uuid=ma(),this.name="",this.source=new Ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(f0).x}get height(){return this.source.getSize(f0).y}get depth(){return this.source.getSize(f0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _l:e.x=e.x-Math.floor(e.x);break;case $r:e.x=e.x<0?0:1;break;case Bf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _l:e.y=e.y-Math.floor(e.y);break;case $r:e.y=e.y<0?0:1;break;case Bf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=rg;bi.DEFAULT_ANISOTROPY=1;Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(f+1)/2,E=(_+1)/2,T=(u+d)/4,x=(h+g)/4,w=(p+m)/4;return S>v&&S>E?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=T/n,s=x/n):v>E?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=w/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=x/s,i=w/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-g)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gf=class extends jr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new bi({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ml(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qi=class extends Gf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Kc=class extends bi{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hf=class extends bi{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ut=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,a,l,c,u,h,d,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,d,f,p,g,m)}set(e,t,n,i,s,o,a,l,c,u,h,d,f,p,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=h,_[14]=d,_[3]=f,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/nl.setFromMatrixColumn(e,0).length(),s=1/nl.setFromMatrixColumn(e,1).length(),o=1/nl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,g=c*h;t[0]=d+g*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,g=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-g*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F2,e,B2)}lookAt(e,t,n){let i=this.elements;return Wi.subVectors(e,t),Wi.lengthSq()===0&&(Wi.z=1),Wi.normalize(),fo.crossVectors(n,Wi),fo.lengthSq()===0&&(Math.abs(n.z)===1?Wi.x+=1e-4:Wi.z+=1e-4,Wi.normalize(),fo.crossVectors(n,Wi)),fo.normalize(),Qh.crossVectors(Wi,fo),i[0]=fo.x,i[4]=Qh.x,i[8]=Wi.x,i[1]=fo.y,i[5]=Qh.y,i[9]=Wi.y,i[2]=fo.z,i[6]=Qh.z,i[10]=Wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],g=n[6],m=n[10],_=n[14],y=n[3],S=n[7],v=n[11],E=n[15],T=i[0],x=i[4],w=i[8],D=i[12],R=i[1],H=i[5],z=i[9],G=i[13],q=i[2],$=i[6],te=i[10],J=i[14],b=i[3],P=i[7],M=i[11],F=i[15];return s[0]=o*T+a*R+l*q+c*b,s[4]=o*x+a*H+l*$+c*P,s[8]=o*w+a*z+l*te+c*M,s[12]=o*D+a*G+l*J+c*F,s[1]=u*T+h*R+d*q+f*b,s[5]=u*x+h*H+d*$+f*P,s[9]=u*w+h*z+d*te+f*M,s[13]=u*D+h*G+d*J+f*F,s[2]=p*T+g*R+m*q+_*b,s[6]=p*x+g*H+m*$+_*P,s[10]=p*w+g*z+m*te+_*M,s[14]=p*D+g*G+m*J+_*F,s[3]=y*T+S*R+v*q+E*b,s[7]=y*x+S*H+v*$+E*P,s[11]=y*w+S*z+v*te+E*M,s[15]=y*D+S*G+v*J+E*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],g=e[7],m=e[11],_=e[15],y=l*f-c*d,S=a*f-c*h,v=a*d-l*h,E=o*f-c*u,T=o*d-l*u,x=o*h-a*u;return t*(g*y-m*S+_*v)-n*(p*y-m*E+_*T)+i*(p*S-g*E+_*x)-s*(p*v-g*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],g=e[13],m=e[14],_=e[15],y=t*a-n*o,S=t*l-i*o,v=t*c-s*o,E=n*l-i*a,T=n*c-s*a,x=i*c-s*l,w=u*g-h*p,D=u*m-d*p,R=u*_-f*p,H=h*m-d*g,z=h*_-f*g,G=d*_-f*m,q=y*G-S*z+v*H+E*R-T*D+x*w;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/q;return e[0]=(a*G-l*z+c*H)*$,e[1]=(i*z-n*G-s*H)*$,e[2]=(g*x-m*T+_*E)*$,e[3]=(d*T-h*x-f*E)*$,e[4]=(l*R-o*G-c*D)*$,e[5]=(t*G-i*R+s*D)*$,e[6]=(m*v-p*x-_*S)*$,e[7]=(u*x-d*v+f*S)*$,e[8]=(o*z-a*R+c*w)*$,e[9]=(n*R-t*z-s*w)*$,e[10]=(p*T-g*v+_*y)*$,e[11]=(h*v-u*T-f*y)*$,e[12]=(a*D-o*H-l*w)*$,e[13]=(t*H-n*D+i*w)*$,e[14]=(g*S-p*E-m*y)*$,e[15]=(u*E-h*S+d*y)*$,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,p=s*h,g=o*u,m=o*h,_=a*h,y=l*c,S=l*u,v=l*h,E=n.x,T=n.y,x=n.z;return i[0]=(1-(g+_))*E,i[1]=(f+v)*E,i[2]=(p-S)*E,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(d+_))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(p+S)*x,i[9]=(m-y)*x,i[10]=(1-(d+g))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=nl.set(i[0],i[1],i[2]).length(),a=nl.set(i[4],i[5],i[6]).length(),l=nl.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Er.copy(this);let c=1/o,u=1/a,h=1/l;return Er.elements[0]*=c,Er.elements[1]*=c,Er.elements[2]*=c,Er.elements[4]*=u,Er.elements[5]*=u,Er.elements[6]*=u,Er.elements[8]*=h,Er.elements[9]*=h,Er.elements[10]*=h,t.setFromRotationMatrix(Er),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=lr,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===lr)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===xl)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=lr,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===lr)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===xl)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nl=new K,Er=new Ut,F2=new K(0,0,0),B2=new K(1,1,1),fo=new K,Qh=new K,Wi=new K,fy=new Ut,dy=new ur,Ir=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fy,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dy.setFromEuler(this),this.setFromQuaternion(dy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ir.DEFAULT_ORDER="XYZ";Qc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},k2=0,py=new K,il=new ur,bs=new Ut,jh=new K,Fc=new K,z2=new K,G2=new ur,my=new K(1,0,0),gy=new K(0,1,0),_y=new K(0,0,1),xy={type:"added"},H2={type:"removed"},rl={type:"childadded",child:null},d0={type:"childremoved",child:null},p0=!0,m0=!0,Ti=class r extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k2++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new K,t=new Ir,n=new ur,i=new K(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new at}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=p0,this.matrixWorldAutoUpdate=m0,this.matrixWorldNeedsUpdate=!1,this.layers=new Qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return il.setFromAxisAngle(e,t),this.quaternion.multiply(il),this}rotateOnWorldAxis(e,t){return il.setFromAxisAngle(e,t),this.quaternion.premultiply(il),this}rotateX(e){return this.rotateOnAxis(my,e)}rotateY(e){return this.rotateOnAxis(gy,e)}rotateZ(e){return this.rotateOnAxis(_y,e)}translateOnAxis(e,t){return py.copy(e).applyQuaternion(this.quaternion),this.position.add(py.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(my,e)}translateY(e){return this.translateOnAxis(gy,e)}translateZ(e){return this.translateOnAxis(_y,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jh.copy(e):jh.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Fc,jh,this.up):bs.lookAt(jh,Fc,this.up),this.quaternion.setFromRotationMatrix(bs),i&&(bs.extractRotation(i.matrixWorld),il.setFromRotationMatrix(bs),this.quaternion.premultiply(il.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xy),rl.child=e,this.dispatchEvent(rl),rl.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H2),d0.child=e,this.dispatchEvent(d0),d0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xy),rl.child=e,this.dispatchEvent(rl),rl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fc,e,z2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fc,G2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),p0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){cr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),p0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),m0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){cr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),m0=e}};Ti.DEFAULT_UP=new K(0,1,0);ci=class extends Ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},V2={type:"move"},Sl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V2)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},na={h:0,s:0,l:0};nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ct.workingColorSpace){if(e=_g(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=g0(o,s,e+1/3),this.g=g0(o,s,e),this.b=g0(o,s,e-1/3)}return Ct.colorSpaceToWorking(this,i),this}setStyle(e,t=pn){function n(s){s!==void 0&&parseFloat(s)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=Rv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=ml(e.r),this.g=ml(e.g),this.b=ml(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return Ct.workingToColorSpace(ai.copy(this),e),Math.round(dt(ai.r*255,0,255))*65536+Math.round(dt(ai.g*255,0,255))*256+Math.round(dt(ai.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(ai.copy(this),t);let n=ai.r,i=ai.g,s=ai.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=pn){Ct.workingToColorSpace(ai.copy(this),e);let t=ai.r,n=ai.g,i=ai.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(na),Ar.s===0&&(Ar.h=na.h),na.s===0&&(na.h=Ar.h);let n=Xc(Ar.h,na.h,t),i=Xc(Ar.s,na.s,t),s=Xc(Ar.l,na.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new nt;nt.NAMES=Rv;jc=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bl=class extends Ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ir,this.environmentIntensity=1,this.environmentRotation=new Ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cr=new K,Ts=new K,_0=new K,ws=new K,sl=new K,ol=new K,yy=new K,x0=new K,y0=new K,v0=new K,M0=new Yt,S0=new Yt,b0=new Yt,eu=class r{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Cr.subVectors(e,t),i.cross(Cr);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Cr.subVectors(i,t),Ts.subVectors(n,t),_0.subVectors(e,t);let o=Cr.dot(Cr),a=Cr.dot(Ts),l=Cr.dot(_0),c=Ts.dot(Ts),u=Ts.dot(_0),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ws.x),l.addScaledVector(o,ws.y),l.addScaledVector(a,ws.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return M0.setScalar(0),S0.setScalar(0),b0.setScalar(0),M0.fromBufferAttribute(e,t),S0.fromBufferAttribute(e,n),b0.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(M0,s.x),o.addScaledVector(S0,s.y),o.addScaledVector(b0,s.z),o}static isFrontFacing(e,t,n,i){return Cr.subVectors(n,t),Ts.subVectors(e,t),Cr.cross(Ts).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cr.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),Cr.cross(Ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;sl.subVectors(i,n),ol.subVectors(s,n),x0.subVectors(e,n);let l=sl.dot(x0),c=ol.dot(x0);if(l<=0&&c<=0)return t.copy(n);y0.subVectors(e,i);let u=sl.dot(y0),h=ol.dot(y0);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(sl,o);v0.subVectors(e,s);let f=sl.dot(v0),p=ol.dot(v0);if(p>=0&&f<=p)return t.copy(s);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ol,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return yy.subVectors(s,i),a=(h-u)/(h-u+(f-p)),t.copy(i).addScaledVector(yy,a);let _=1/(m+g+d);return o=g*_,a=d*_,t.copy(n).addScaledVector(sl,o).addScaledVector(ol,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},es=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rr):Rr.fromBufferAttribute(s,o),Rr.applyMatrix4(e.matrixWorld),this.expandByPoint(Rr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ef.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ef.copy(n.boundingBox)),ef.applyMatrix4(e.matrixWorld),this.union(ef)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rr),Rr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Bc),tf.subVectors(this.max,Bc),al.subVectors(e.a,Bc),ll.subVectors(e.b,Bc),cl.subVectors(e.c,Bc),!T0(W2,al,ll,cl,tf)))return!1;po.subVectors(ll,al),mo.subVectors(cl,ll),ia.subVectors(al,cl);let t=[0,-po.z,po.y,0,-mo.z,mo.y,0,-ia.z,ia.y,po.z,0,-po.x,mo.z,0,-mo.x,ia.z,0,-ia.x,-po.y,po.x,0,-mo.y,mo.x,0,-ia.y,ia.x,0];return T0(t,al,ll,cl,tf)?(nf.crossVectors(po,mo),t=[nf.x,nf.y,nf.z],T0(t,al,ll,cl,tf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Es=[new K,new K,new K,new K,new K,new K,new K,new K],Rr=new K,ef=new es,al=new K,ll=new K,cl=new K,po=new K,mo=new K,ia=new K,Bc=new K,tf=new K,nf=new K,ra=new K,W2=[1,0,0,0,1,0,0,0,1];Pn=new K,rf=new Ce,X2=0,bn=class extends jr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sv,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?xg(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rf.fromBufferAttribute(this,t),rf.applyMatrix3(e),this.setXY(t,rf.x,rf.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Av(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cv(e,this.array)}},Tl=class extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wl=class extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ht=class extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},q2=new es,kc=new K,w0=new K,Rs=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):q2.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kc.subVectors(e,this.center);let t=kc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(kc,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(w0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kc.copy(e.center).add(w0)),this.expandByPoint(kc.copy(e.center).sub(w0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Y2=0,ar=new Ut,E0=new Ti,ul=new K,Xi=new es,zc=new es,Yr=new K,sf=new K,of=new K,Kt=class r extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y2++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g2(e)?wl:Tl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ar.makeRotationFromQuaternion(e),this.applyMatrix4(ar),this}rotateX(e){return ar.makeRotationX(e),this.applyMatrix4(ar),this}rotateY(e){return ar.makeRotationY(e),this.applyMatrix4(ar),this}rotateZ(e){return ar.makeRotationZ(e),this.applyMatrix4(ar),this}translate(e,t,n){return ar.makeTranslation(e,t,n),this.applyMatrix4(ar),this}scale(e,t,n){return ar.makeScale(e,t,n),this.applyMatrix4(ar),this}lookAt(e){return E0.lookAt(e),E0.updateMatrix(),this.applyMatrix4(E0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ul).negate(),this.translate(ul.x,ul.y,ul.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Xi.setFromBufferAttribute(s),this.morphTargetsRelative?(sf.addVectors(this.boundingBox.min,Xi.min),of.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(sf),this.boundingBox.expandByPoint(of)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(Xi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];zc.setFromBufferAttribute(a),this.morphTargetsRelative?(sf.addVectors(Xi.min,zc.min),of.addVectors(Xi.max,zc.max),Xi.expandByPoint(sf),Xi.expandByPoint(of)):(Xi.expandByPoint(zc.min),Xi.expandByPoint(zc.max))}Xi.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Yr.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Yr));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Yr.fromBufferAttribute(a,c),l&&(ul.fromBufferAttribute(e,c),Yr.add(ul)),i=Math.max(i,n.distanceToSquared(Yr))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new K,l[D]=new K;let u=new K,h=new K,d=new K,f=new Ce,p=new Ce,g=new Ce,m=new K,_=new K;function y(D,R,H){c[D]=c[R]=c[H]=1,u.fromBufferAttribute(n,D),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,H),f.fromBufferAttribute(s,D),p.fromBufferAttribute(s,R),g.fromBufferAttribute(s,H),h.sub(u),d.sub(u),p.sub(f),g.sub(f);let z=1/(p.x*g.y-g.x*p.y);isFinite(z)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(z),_.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(z),a[D].add(m),a[R].add(m),a[H].add(m),l[D].add(_),l[R].add(_),l[H].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,R=S.length;D<R;++D){let H=S[D],z=H.start,G=H.count;for(let q=z,$=Math.min(e.count,z+G);q<$;q+=3)y(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let v=new K,E=new K,T=new K,x=new K;function w(D){T.fromBufferAttribute(i,D),x.copy(T);let R=a[D];v.copy(R),v.sub(T.multiplyScalar(T.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),E.crossVectors(x,R);let z=E.dot(l[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,z)}for(let D=0,R=n.count;D<R;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new K,s=new K,o=new K,a=new K,l=new K,c=new K,u=new K,h=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yr.fromBufferAttribute(e,t),Yr.normalize(),e.setXYZ(t,Yr.x,Yr.y,Yr.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let _=0;_<u;_++)d[p++]=c[f++]}return new bn(d,u,h)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},A0=new K,Z2=new K,$2=new at,Pr=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=A0.subVectors(n,t).cross(Z2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(A0),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$2.getNormalMatrix(e),i=this.coplanarPoint(A0).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},J2=0,Ps=class extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J2++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=Ul,this.side=To,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$0,this.blendDst=J0,this.blendEquation=fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=gl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pf,this.stencilZFail=Pf,this.stencilZPass=Pf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},As=new K,C0=new K,af=new K,lf=new K,tu=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,As)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=As.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(As.copy(this.origin).addScaledVector(this.direction,t),As.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){C0.copy(e).add(t).multiplyScalar(.5),af.copy(t).sub(e).normalize(),lf.copy(this.origin).sub(C0);let s=e.distanceTo(t)*.5,o=-this.direction.dot(af),a=lf.dot(this.direction),l=-lf.dot(af),c=lf.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=s*u,h>=0)if(d>=-p)if(d<=p){let g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(C0).addScaledVector(af,d),f}intersectSphere(e,t){if(e.radius<0)return null;As.subVectors(e.center,this.origin);let n=As.dot(this.direction),i=As.dot(As)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,As)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,_=n.x-o.x,y=n.y-o.y,S=n.z-o.z,v=Math.abs(l),E=Math.abs(c),T=Math.abs(u),x,w,D,R,H,z,G,q,$,te,J,b;if(v>=E&&v>=T?(D=l,z=h,$=p,b=_,l>=0?(x=c,w=u,R=d,H=f,G=g,q=m,te=y,J=S):(x=u,w=c,R=f,H=d,G=m,q=g,te=S,J=y)):E>=T?(D=c,z=d,$=g,b=y,c>=0?(x=u,w=l,R=f,H=h,G=m,q=p,te=S,J=_):(x=l,w=u,R=h,H=f,G=p,q=m,te=_,J=S)):(D=u,z=f,$=m,b=S,u>=0?(x=l,w=c,R=h,H=d,G=p,q=g,te=_,J=y):(x=c,w=l,R=d,H=h,G=g,q=p,te=y,J=_)),D===0)return null;let P=x/D,M=w/D,F=1/D,Q=R-P*z,Y=H-M*z,O=G-P*$,ie=q-M*$,ye=te-P*b,pe=J-M*b,ve=ye*ie-pe*O,Re=Q*pe-Y*ye,tt=O*Y-ie*Q;if(i){if(ve<0||Re<0||tt<0)return null}else if((ve<0||Re<0||tt<0)&&(ve>0||Re>0||tt>0))return null;let Le=ve+Re+tt;if(Le===0)return null;let Ue=F*(ve*z+Re*$+tt*b);return(Le>0?Ue<0:Ue>0)?null:this.at(Ue/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hr=class extends Ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.combine=K0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vy=new Ut,sa=new tu,cf=new Rs,My=new K,uf=new K,hf=new K,ff=new K,Sy=new K,by=new K,Ty=new K,df=new Ce,pf=new Ce,mf=new Ce,R0=new Yt,gf=new Yt,wy=new K,_f=new K,zt=class extends Ti{constructor(e=new Kt,t=new hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){gf.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(R0.fromBufferAttribute(o[c],t),a?gf.addScaledVector(R0,h):gf.addScaledVector(R0.sub(n),h))}n.add(gf)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cf.copy(n.boundingSphere),cf.applyMatrix4(s),sa.copy(e.ray).recast(e.near),!(cf.containsPoint(sa.origin)===!1&&(sa.intersectSphere(cf,My)===null||sa.origin.distanceToSquared(My)>(e.far-e.near)**2))&&(vy.copy(s).invert(),sa.copy(e.ray).applyMatrix4(vy),!(n.boundingBox!==null&&sa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,sa)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let m=d[p],_=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,E=S;v<E;v+=3){let T=a.getX(v),x=a.getX(v+1),w=a.getX(v+2);i=xf(this,_,e,n,c,u,h,T,x,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let y=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);i=xf(this,o,e,n,c,u,h,y,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let m=d[p],_=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,E=S;v<E;v+=3){let T=v,x=v+1,w=v+2;i=xf(this,_,e,n,c,u,h,T,x,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let y=m,S=m+1,v=m+2;i=xf(this,o,e,n,c,u,h,y,S,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};nu=class extends bi{constructor(e=null,t=1,n=1,i,s,o,a,l,c=an,u=an,h,d){super(null,o,a,l,c,u,i,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},El=class extends bn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hl=new Ut,Ey=new Ut,yf=[],Ay=new es,Q2=new Ut,Gc=new zt,Hc=new Rs,Is=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new El(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Q2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hl),Ay.copy(e.boundingBox).applyMatrix4(hl),this.boundingBox.union(Ay)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hl),Hc.copy(e.boundingSphere).applyMatrix4(hl),this.boundingSphere.union(Hc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Gc.geometry=this.geometry,Gc.material=this.material,Gc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hc.copy(this.boundingSphere),Hc.applyMatrix4(n),e.ray.intersectsSphere(Hc)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,hl),Ey.multiplyMatrices(n,hl),Gc.matrixWorld=Ey,Gc.raycast(e,yf);for(let o=0,a=yf.length;o<a;o++){let l=yf[o];l.instanceId=s,l.object=this,t.push(l)}yf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new El(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new nu(new Float32Array(i*this.count),i,this.count,md,wi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},oa=new Rs,j2=new Ce(.5,.5),vf=new K,_o=class{constructor(e=new Pr,t=new Pr,n=new Pr,i=new Pr,s=new Pr,o=new Pr){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=lr,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],m=s[10],_=s[11],y=s[12],S=s[13],v=s[14],E=s[15];if(i[0].setComponents(c-o,f-u,_-p,E-y).normalize(),i[1].setComponents(c+o,f+u,_+p,E+y).normalize(),i[2].setComponents(c+a,f+h,_+g,E+S).normalize(),i[3].setComponents(c-a,f-h,_-g,E-S).normalize(),n)i[4].setComponents(l,d,m,v).normalize(),i[5].setComponents(c-l,f-d,_-m,E-v).normalize();else if(i[4].setComponents(c-l,f-d,_-m,E-v).normalize(),t===lr)i[5].setComponents(c+l,f+d,_+m,E+v).normalize();else if(t===xl)i[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oa)}intersectsSprite(e){oa.center.set(0,0,0);let t=j2.distanceTo(e.center);return oa.radius=.7071067811865476+t,oa.applyMatrix4(e.matrixWorld),this.intersectsSphere(oa)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(vf.x=i.normal.x>0?e.max.x:e.min.x,vf.y=i.normal.y>0?e.max.y:e.min.y,vf.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cy=new Ut,Vf=class r{constructor(){this.coordinateSystem=lr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Cy.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new _o),n[i].setFromProjectionMatrix(Cy,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new _o),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}},Wf=class extends Ps{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ry=new Ut,B0=new tu,Mf=new Rs,Sf=new K,xo=class extends Ti{constructor(e=new Kt,t=new Wf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mf.copy(n.boundingSphere),Mf.applyMatrix4(i),Mf.radius+=s,e.ray.intersectsSphere(Mf)===!1)return;Ry.copy(i).invert(),B0.copy(e.ray).applyMatrix4(Ry);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,g=f;p<g;p++){let m=c.getX(p);Sf.fromBufferAttribute(h,m),Py(Sf,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,g=f;p<g;p++)Sf.fromBufferAttribute(h,p),Py(Sf,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};iu=class extends bi{constructor(e=[],t=Fs,n,i,s,o,a,l,c,u){super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fr=class extends bi{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ls=class extends bi{constructor(e,t,n=Lr,i,s,o,a=an,l=an,c,u=Kr,h=1){if(u!==Kr&&u!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ml(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ru=class extends Ls{constructor(e,t=Lr,n=Fs,i,s,o=an,a=an,l,c=Kr){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},su=class extends bi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dr=class r extends Kt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2));function p(g,m,_,y,S,v,E,T,x,w,D){let R=v/x,H=E/w,z=v/2,G=E/2,q=T/2,$=x+1,te=w+1,J=0,b=0,P=new K;for(let M=0;M<te;M++){let F=M*H-G;for(let Q=0;Q<$;Q++){let Y=Q*R-z;P[g]=Y*y,P[m]=F*S,P[_]=q,c.push(P.x,P.y,P.z),P[g]=0,P[m]=0,P[_]=T>0?1:-1,u.push(P.x,P.y,P.z),h.push(Q/x),h.push(1-M/w),J+=1}}for(let M=0;M<w;M++)for(let F=0;F<x;F++){let Q=d+F+$*M,Y=d+F+$*(M+1),O=d+(F+1)+$*(M+1),ie=d+(F+1)+$*M;l.push(Q,Y,ie),l.push(Y,O,ie),b+=6}a.addGroup(f,b,D),f+=b,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},aa=class r extends Kt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=n*2+s,g=i+1,m=new K,_=new K;for(let y=0;y<=p;y++){let S=0,v=0,E=0,T=0;if(y<=n){let D=y/n,R=D*Math.PI/2;v=-u-e*Math.cos(R),E=e*Math.sin(R),T=-e*Math.cos(R),S=D*h}else if(y<=n+s){let D=(y-n)/s;v=-u+D*t,E=e,T=0,S=h+D*d}else{let D=(y-n-s)/n,R=D*Math.PI/2;v=u+e*Math.sin(R),E=e*Math.cos(R),T=e*Math.sin(R),S=h+d+D*h}let x=Math.max(0,Math.min(1,S/f)),w=0;y===0?w=-.5/i:y===p&&(w=.5/i);for(let D=0;D<=i;D++){let R=D/i,H=R*Math.PI*2,z=Math.sin(H),G=Math.cos(H);_.x=-E*G,_.y=v,_.z=E*z,a.push(_.x,_.y,_.z),m.set(-E*G,T,E*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+w,x)}if(y>0){let D=(y-1)*g;for(let R=0;R<i;R++){let H=D+R,z=D+R+1,G=y*g+R,q=y*g+R+1;o.push(H,z,G),o.push(z,q,G)}}}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Al=class r extends Kt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new K,u=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Di=class r extends Kt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],d=[],f=[],p=0,g=[],m=n/2,_=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function y(){let v=new K,E=new K,T=0,x=(t-e)/n;for(let w=0;w<=s;w++){let D=[],R=w/s,H=R*(t-e)+e;for(let z=0;z<=i;z++){let G=z/i,q=G*l+a,$=Math.sin(q),te=Math.cos(q);E.x=H*$,E.y=-R*n+m,E.z=H*te,h.push(E.x,E.y,E.z),v.set($,x,te).normalize(),d.push(v.x,v.y,v.z),f.push(G,1-R),D.push(p++)}g.push(D)}for(let w=0;w<i;w++)for(let D=0;D<s;D++){let R=g[D][w],H=g[D+1][w],z=g[D+1][w+1],G=g[D][w+1];(e>0||D!==0)&&(u.push(R,H,G),T+=3),(t>0||D!==s-1)&&(u.push(H,z,G),T+=3)}c.addGroup(_,T,0),_+=T}function S(v){let E=p,T=new Ce,x=new K,w=0,D=v===!0?e:t,R=v===!0?1:-1;for(let z=1;z<=i;z++)h.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let H=p;for(let z=0;z<=i;z++){let q=z/i*l+a,$=Math.cos(q),te=Math.sin(q);x.x=D*te,x.y=m*R,x.z=D*$,h.push(x.x,x.y,x.z),d.push(0,R,0),T.x=$*.5+.5,T.y=te*.5*R+.5,f.push(T.x,T.y),p++}for(let z=0;z<i;z++){let G=E+z,q=H+z;v===!0?u.push(q,q+1,G):u.push(q+1,q,G),w+=3}c.addGroup(_,w,v===!0?1:2),_+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yi=class r extends Di{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xf=class r extends Kt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(s.slice(),3)),this.setAttribute("uv",new ht(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new K,v=new K,E=new K;for(let T=0;T<t.length;T+=3)f(t[T+0],S),f(t[T+1],v),f(t[T+2],E),l(S,v,E,y)}function l(y,S,v,E){let T=E+1,x=[];for(let w=0;w<=T;w++){x[w]=[];let D=y.clone().lerp(v,w/T),R=S.clone().lerp(v,w/T),H=T-w;for(let z=0;z<=H;z++)z===0&&w===T?x[w][z]=D:x[w][z]=D.clone().lerp(R,z/H)}for(let w=0;w<T;w++)for(let D=0;D<2*(T-w)-1;D++){let R=Math.floor(D/2);D%2===0?(d(x[w][R+1]),d(x[w+1][R]),d(x[w][R])):(d(x[w][R+1]),d(x[w+1][R+1]),d(x[w+1][R]))}}function c(y){let S=new K;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(y),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function u(){let y=new K;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];let v=m(y)/2/Math.PI+.5,E=_(y)/Math.PI+.5;o.push(v,1-E)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let S=o[y+0],v=o[y+2],E=o[y+4],T=Math.max(S,v,E),x=Math.min(S,v,E);T>.9&&x<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,S){let v=y*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function p(){let y=new K,S=new K,v=new K,E=new K,T=new Ce,x=new Ce,w=new Ce;for(let D=0,R=0;D<s.length;D+=9,R+=6){y.set(s[D+0],s[D+1],s[D+2]),S.set(s[D+3],s[D+4],s[D+5]),v.set(s[D+6],s[D+7],s[D+8]),T.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),E.copy(y).add(S).add(v).divideScalar(3);let H=m(E);g(T,R+0,y,H),g(x,R+2,S,H),g(w,R+4,v,H)}}function g(y,S,v,E){E<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},Zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new Ce:new K);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,i=[],s=[],o=[],a=new K,l=new Ut;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new K)}s[0]=new K,o[0]=new K;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(dt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(dt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cl=class extends Zi{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qf=class extends Cl{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};Iy=new K,Ly=new K,P0=new yg,I0=new yg,L0=new yg,yo=class extends Zi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new K){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(Ly.subVectors(i[0],i[1]).add(i[0]),c=Ly);let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Iy.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Iy),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),P0.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,g,m),I0.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,g,m),L0.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,g,m)}else this.curveType==="catmullrom"&&(P0.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),I0.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),L0.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(P0.calc(l),I0.calc(l),L0.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new K().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ou=class extends Zi{constructor(e=new Ce,t=new Ce,n=new Ce,i=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ce){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yc(e,i.x,s.x,o.x,a.x),Yc(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yf=class extends Zi{constructor(e=new K,t=new K,n=new K,i=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new K){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yc(e,i.x,s.x,o.x,a.x),Yc(e,i.y,s.y,o.y,a.y),Yc(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},au=class extends Zi{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zf=class extends Zi{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lu=class extends Zi{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(qc(e,i.x,s.x,o.x),qc(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cu=class extends Zi{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(qc(e,i.x,s.x,o.x),qc(e,i.y,s.y,o.y),qc(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=class extends Zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Dy(a,l.x,c.x,u.x,h.x),Dy(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ce().fromArray(i))}return this}},$f=Object.freeze({__proto__:null,ArcCurve:qf,CatmullRomCurve3:yo,CubicBezierCurve:ou,CubicBezierCurve3:Yf,EllipseCurve:Cl,LineCurve:au,LineCurve3:Zf,QuadraticBezierCurve:lu,QuadraticBezierCurve3:cu,SplineCurve:uu}),Jf=class extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $f[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new $f[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ds=class extends Jf{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new au(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new lu(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new ou(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i),new Ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new Cl(e,t,n,i,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gn=class extends Ds{constructor(e){super(e),this.uuid=ma(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ds().fromJSON(i))}return this}};G0=class{static triangulate(e,t,n=2){return aT(e,t,n)}},Jr=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Uy(e),Oy(n,e);let o=e.length;t.forEach(Uy);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Oy(n,t[l]);let a=G0.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};Ns=class r extends Kt{constructor(e=new Gn([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ht(i,3)),this.setAttribute("uv",new ht(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:TT,S,v=!1,E,T,x,w;if(_){S=_.getSpacedPoints(u),v=!0,d=!1;let le=_.isCatmullRomCurve3?_.closed:!1;E=_.computeFrenetFrames(u,le),T=new K,x=new K,w=new K}d||(m=0,f=0,p=0,g=0);let D=a.extractPoints(c),R=D.shape,H=D.holes;!Jr.isClockWise(R)&&(R=R.reverse());for(let le=0,Me=H.length;le<Me;le++){let ge=H[le];Jr.isClockWise(ge)&&(H[le]=ge.reverse())}function G(le){let ge=10000000000000001e-36,Z=le[0];for(let Se=1;Se<=le.length;Se++){let ke=Se%le.length,Pe=le[ke],De=Pe.x-Z.x,Xe=Pe.y-Z.y,ze=De*De+Xe*Xe,V=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(Z.x),Math.abs(Z.y)),Ne=ge*V*V;if(ze<=Ne){le.splice(ke,1),Se--;continue}Z=Pe}}G(R),H.forEach(G);let q=H.length,$=R;for(let le=0;le<q;le++){let Me=H[le];R=R.concat(Me)}function te(le,Me,ge){return Me||it("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(Me,ge)}let J=R.length;function b(le,Me,ge){let Z,Se,ke,Pe=le.x-Me.x,De=le.y-Me.y,Xe=ge.x-le.x,ze=ge.y-le.y,V=Pe*Pe+De*De,Ne=Pe*ze-De*Xe;if(Math.abs(Ne)>Number.EPSILON){let Oe=Math.sqrt(V),Ge=Math.sqrt(Xe*Xe+ze*ze),xe=Me.x-De/Oe,$e=Me.y+Pe/Oe,Ee=ge.x-ze/Ge,We=ge.y+Xe/Ge,N=((Ee-xe)*ze-(We-$e)*Xe)/(Pe*ze-De*Xe);Z=xe+Pe*N-le.x,Se=$e+De*N-le.y;let C=Z*Z+Se*Se;if(C<=2)return new Ce(Z,Se);ke=Math.sqrt(C/2)}else{let Oe=!1;Pe>Number.EPSILON?Xe>Number.EPSILON&&(Oe=!0):Pe<-Number.EPSILON?Xe<-Number.EPSILON&&(Oe=!0):Math.sign(De)===Math.sign(ze)&&(Oe=!0),Oe?(Z=-De,Se=Pe,ke=Math.sqrt(V)):(Z=Pe,Se=De,ke=Math.sqrt(V/2))}return new Ce(Z/ke,Se/ke)}let P=[];for(let le=0,Me=$.length,ge=Me-1,Z=le+1;le<Me;le++,ge++,Z++)ge===Me&&(ge=0),Z===Me&&(Z=0),P[le]=b($[le],$[ge],$[Z]);let M=[],F,Q=P.concat();for(let le=0,Me=q;le<Me;le++){let ge=H[le];F=[];for(let Z=0,Se=ge.length,ke=Se-1,Pe=Z+1;Z<Se;Z++,ke++,Pe++)ke===Se&&(ke=0),Pe===Se&&(Pe=0),F[Z]=b(ge[Z],ge[ke],ge[Pe]);M.push(F),Q=Q.concat(F)}let Y;if(m===0)Y=Jr.triangulateShape($,H);else{let le=[],Me=[];for(let ge=0;ge<m;ge++){let Z=ge/m,Se=f*Math.cos(Z*Math.PI/2),ke=p*Math.sin(Z*Math.PI/2)+g;for(let Pe=0,De=$.length;Pe<De;Pe++){let Xe=te($[Pe],P[Pe],ke);Re(Xe.x,Xe.y,-Se),Z===0&&le.push(Xe)}for(let Pe=0,De=q;Pe<De;Pe++){let Xe=H[Pe];F=M[Pe];let ze=[];for(let V=0,Ne=Xe.length;V<Ne;V++){let Oe=te(Xe[V],F[V],ke);Re(Oe.x,Oe.y,-Se),Z===0&&ze.push(Oe)}Z===0&&Me.push(ze)}}Y=Jr.triangulateShape(le,Me)}let O=Y.length,ie=p+g;for(let le=0;le<J;le++){let Me=d?te(R[le],Q[le],ie):R[le];v?(x.copy(E.normals[0]).multiplyScalar(Me.x),T.copy(E.binormals[0]).multiplyScalar(Me.y),w.copy(S[0]).add(x).add(T),Re(w.x,w.y,w.z)):Re(Me.x,Me.y,0)}for(let le=1;le<=u;le++)for(let Me=0;Me<J;Me++){let ge=d?te(R[Me],Q[Me],ie):R[Me];v?(x.copy(E.normals[le]).multiplyScalar(ge.x),T.copy(E.binormals[le]).multiplyScalar(ge.y),w.copy(S[le]).add(x).add(T),Re(w.x,w.y,w.z)):Re(ge.x,ge.y,h/u*le)}for(let le=m-1;le>=0;le--){let Me=le/m,ge=f*Math.cos(Me*Math.PI/2),Z=p*Math.sin(Me*Math.PI/2)+g;for(let Se=0,ke=$.length;Se<ke;Se++){let Pe=te($[Se],P[Se],Z);Re(Pe.x,Pe.y,h+ge)}for(let Se=0,ke=H.length;Se<ke;Se++){let Pe=H[Se];F=M[Se];for(let De=0,Xe=Pe.length;De<Xe;De++){let ze=te(Pe[De],F[De],Z);v?Re(ze.x,ze.y+S[u-1].y,S[u-1].x+ge):Re(ze.x,ze.y,h+ge)}}}ye(),pe();function ye(){let le=i.length/3;if(d){let Me=0,ge=J*Me;for(let Z=0;Z<O;Z++){let Se=Y[Z];tt(Se[2]+ge,Se[1]+ge,Se[0]+ge)}Me=u+m*2,ge=J*Me;for(let Z=0;Z<O;Z++){let Se=Y[Z];tt(Se[0]+ge,Se[1]+ge,Se[2]+ge)}}else{for(let Me=0;Me<O;Me++){let ge=Y[Me];tt(ge[2],ge[1],ge[0])}for(let Me=0;Me<O;Me++){let ge=Y[Me];tt(ge[0]+J*u,ge[1]+J*u,ge[2]+J*u)}}n.addGroup(le,i.length/3-le,0)}function pe(){let le=i.length/3,Me=0;ve($,Me),Me+=$.length;for(let ge=0,Z=H.length;ge<Z;ge++){let Se=H[ge];ve(Se,Me),Me+=Se.length}n.addGroup(le,i.length/3-le,1)}function ve(le,Me){let ge=le.length;for(;--ge>=0;){let Z=ge,Se=ge-1;Se<0&&(Se=le.length-1);for(let ke=0,Pe=u+m*2;ke<Pe;ke++){let De=J*ke,Xe=J*(ke+1),ze=Me+Z+De,V=Me+Se+De,Ne=Me+Se+Xe,Oe=Me+Z+Xe;Le(ze,V,Ne,Oe)}}}function Re(le,Me,ge){l.push(le),l.push(Me),l.push(ge)}function tt(le,Me,ge){Ue(le),Ue(Me),Ue(ge);let Z=i.length/3,Se=y.generateTopUV(n,i,Z-3,Z-2,Z-1);Te(Se[0]),Te(Se[1]),Te(Se[2])}function Le(le,Me,ge,Z){Ue(le),Ue(Me),Ue(Z),Ue(Me),Ue(ge),Ue(Z);let Se=i.length/3,ke=y.generateSideWallUV(n,i,Se-6,Se-3,Se-2,Se-1);Te(ke[0]),Te(ke[1]),Te(ke[3]),Te(ke[1]),Te(ke[2]),Te(ke[3])}function Ue(le){i.push(l[le*3+0]),i.push(l[le*3+1]),i.push(l[le*3+2])}function Te(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return wT(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new $f[i.type]().fromJSON(i)),new r(n,e.options)}},TT={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Ce(s,o),new Ce(a,l),new Ce(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],g=e[s*3],m=e[s*3+1],_=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ce(o,1-l),new Ce(c,1-h),new Ce(d,1-p),new Ce(g,1-_)]:[new Ce(a,1-l),new Ce(u,1-h),new Ce(f,1-p),new Ce(m,1-_)]}};Pl=class r extends Xf{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},pr=class r extends Kt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=dt(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new K,d=new Ce,f=new K,p=new K,g=new K,m=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,f.x=_*1,f.y=-m,f.z=_*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,f.x=_*1,f.y=-m,f.z=_*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(p)}for(let y=0;y<=t;y++){let S=n+y*u*i,v=Math.sin(S),E=Math.cos(S);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*v,h.y=e[T].y,h.z=e[T].x*E,o.push(h.x,h.y,h.z),d.x=y/t,d.y=T/(e.length-1),a.push(d.x,d.y);let x=l[3*T+0]*v,w=l[3*T+1],D=l[3*T+0]*E;c.push(x,w,D)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let v=S+y*e.length,E=v,T=v+e.length,x=v+e.length+1,w=v+1;s.push(E,T,w),s.push(x,w,T)}this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(a,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ln=class r extends Kt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],g=[],m=[];for(let _=0;_<u;_++){let y=_*d-o;for(let S=0;S<c;S++){let v=S*h-s;p.push(v,-y,0),g.push(0,0,1),m.push(S/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<a;y++){let S=y+c*_,v=y+c*(_+1),E=y+1+c*(_+1),T=y+1+c*_;f.push(S,v,T),f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(g,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Il=class r extends Kt{constructor(e=new Gn([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ht(i,3)),this.setAttribute("normal",new ht(s,3)),this.setAttribute("uv",new ht(o,2));function c(u){let h=i.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;Jr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,_=p.length;m<_;m++){let y=p[m];Jr.isClockWise(y)===!0&&(p[m]=y.reverse())}let g=Jr.triangulateShape(f,p);for(let m=0,_=p.length;m<_;m++){let y=p[m];f=f.concat(y)}for(let m=0,_=f.length;m<_;m++){let y=f[m];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,_=g.length;m<_;m++){let y=g[m],S=y[0]+h,v=y[1]+h,E=y[2]+h;n.push(S,v,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ET(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}};mr=class r extends Kt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new K,d=new K,f=[],p=[],g=[],m=[];for(let _=0;_<=n;_++){let y=[],S=_/n,v=o+S*a,E=e*Math.cos(v),T=Math.sqrt(e*e-E*E),x=0;_===0&&o===0?x=.5/t:_===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let D=w/t,R=i+D*s;h.x=-T*Math.cos(R),h.y=E,h.z=T*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(D+x,1-S),y.push(c++)}u.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){let S=u[_][y+1],v=u[_][y],E=u[_+1][y],T=u[_+1][y+1];(_!==0||o>0)&&f.push(S,v,T),(_!==n-1||l<Math.PI)&&f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(g,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Us=class r extends Kt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],d=new K,f=new K,p=new K;for(let g=0;g<=n;g++){let m=o+g/n*a;for(let _=0;_<=i;_++){let y=_/i*s;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(_/i),h.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let _=(i+1)*g+m-1,y=(i+1)*(g-1)+m-1,S=(i+1)*(g-1)+m,v=(i+1)*g+m;l.push(_,y,v),l.push(y,S,v)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},ca=class r extends Kt{constructor(e=new cu(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new K,l=new K,c=new Ce,u=new K,h=[],d=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function g(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),y(),_()}function m(S){u=e.getPointAt(S/t,u);let v=o.normals[S],E=o.binormals[S];for(let T=0;T<=i;T++){let x=T/i*Math.PI*2,w=Math.sin(x),D=-Math.cos(x);l.x=D*v.x+w*E.x,l.y=D*v.y+w*E.y,l.z=D*v.z+w*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function _(){for(let S=1;S<=t;S++)for(let v=1;v<=i;v++){let E=(i+1)*(S-1)+(v-1),T=(i+1)*S+(v-1),x=(i+1)*S+v,w=(i+1)*(S-1)+v;p.push(E,T,w),p.push(T,x,w)}}function y(){for(let S=0;S<=t;S++)for(let v=0;v<=i;v++)c.x=S/t,c.y=v/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new $f[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Nv={clone:_a,merge:ui},CT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CT,this.fragmentShader=RT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_a(e.uniforms),this.uniformsGroups=AT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new K().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new at().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ut().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kf=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vo=class extends Ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$d,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Os=class extends vo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Qf=class extends Ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jf=class extends Ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Mo=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ed=class extends Mo{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:U0,endingEnd:U0}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case O0:s=e,a=2*t-n;break;case F0:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case O0:o=e,l=2*n-t;break;case F0:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),g=p*p,m=g*p,_=-d*m+2*d*g-d*p,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*g+.5*p,v=f*m-f*g;for(let E=0;E!==a;++E)s[E]=_*o[u+E]+y*o[c+E]+S*o[l+E]+v*o[h+E];return s}},td=class extends Mo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},nd=class extends Mo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},id=class extends Mo{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(i-t),g=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*g+o[l+m]*p;return s}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],_=f*d+p*2,y=h[_],S=h[_+1],v=e*d+p*2,E=u[v],T=u[v+1],x=IT(n,t,y,E,i);s[p]=Uv(x,g,S,T,m)}return s}};$i=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fl(t,this.TimeBufferType),this.values=fl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fl(e.times,Array),values:fl(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),wf(e.settings)&&(n.settings={inTangents:fl(e.settings.inTangents,Array),outTangents:fl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new id(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zc:t=this.InterpolantFactoryMethodDiscrete;break;case kf:t=this.InterpolantFactoryMethodLinear;break;case Rf:t=this.InterpolantFactoryMethodSmooth;break;case N0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zc;case this.InterpolantFactoryMethodLinear:return kf;case this.InterpolantFactoryMethodSmooth:return Rf;case this.InterpolantFactoryMethodBezier:return N0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;wf(this.settings)&&(By(this.settings.inTangents,e),By(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;wf(this.settings)&&(ky(this.settings.inTangents,e),ky(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){it("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&x2(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Rf,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[d+p]||g!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,wf(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};$i.prototype.ValueTypeName="";$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=kf;So=class extends $i{constructor(e,t,n){super(e,t,n)}};So.prototype.ValueTypeName="bool";So.prototype.ValueBufferType=Array;So.prototype.DefaultInterpolation=Zc;So.prototype.InterpolantFactoryMethodLinear=void 0;So.prototype.InterpolantFactoryMethodSmooth=void 0;rd=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}};rd.prototype.ValueTypeName="color";sd=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}};sd.prototype.ValueTypeName="number";od=class extends Mo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)ur.slerpFlat(s,0,o,c-a,o,c,l);return s}},pu=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new od(this.times,this.values,this.getValueSize(),e)}};pu.prototype.ValueTypeName="quaternion";pu.prototype.InterpolantFactoryMethodSmooth=void 0;bo=class extends $i{constructor(e,t,n){super(e,t,n)}};bo.prototype.ValueTypeName="string";bo.prototype.ValueBufferType=Array;bo.prototype.DefaultInterpolation=Zc;bo.prototype.InterpolantFactoryMethodLinear=void 0;bo.prototype.InterpolantFactoryMethodSmooth=void 0;ad=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}};ad.prototype.ValueTypeName="vector";ld=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ov=new ld,cd=class{constructor(e){this.manager=e!==void 0?e:Ov,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cd.DEFAULT_MATERIAL_NAME="__DEFAULT";Ll=class extends Ti{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mu=class extends Ll{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ti.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},D0=new Ut,zy=new K,Gy=new K,gu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zy.setFromMatrixPosition(e.matrixWorld),t.position.copy(zy),Gy.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gy),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){D0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(D0,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===xl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(D0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ef=new K,Af=new ur,Zr=new K,_u=class extends Ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=lr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ef,Af,Zr),Zr.x===1&&Zr.y===1&&Zr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ef,Af,Zr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ef,Af,Zr),Zr.x===1&&Zr.y===1&&Zr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ef,Af,Zr.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},go=new K,Hy=new Ce,Vy=new Ce,li=class extends _u{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){go.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(go.x,go.y).multiplyScalar(-e/go.z),go.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(go.x,go.y).multiplyScalar(-e/go.z)}getViewSize(e,t){return this.getViewBounds(e,Hy,Vy),t.subVectors(Vy,Hy)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},H0=class extends gu{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0}},xu=class extends Ll{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new H0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},yu=class extends _u{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},V0=class extends gu{constructor(){super(new yu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vu=class extends Ll{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ti.DEFAULT_UP),this.updateMatrix(),this.target=new Ti,this.shadow=new V0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},dl=-90,pl=1,Dl=class extends Ti{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new li(dl,pl,e,t);i.layers=this.layers,this.add(i);let s=new li(dl,pl,e,t);s.layers=this.layers,this.add(s);let o=new li(dl,pl,e,t);o.layers=this.layers,this.add(o);let a=new li(dl,pl,e,t);a.layers=this.layers,this.add(a);let l=new li(dl,pl,e,t);l.layers=this.layers,this.add(l);let c=new li(dl,pl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===lr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ud=class extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Mg="\\[\\]\\.:\\/",LT=new RegExp("["+Mg+"]","g"),Sg="[^"+Mg+"]",DT="[^"+Mg.replace("\\.","")+"]",NT=/((?:WC+[\/:])*)/.source.replace("WC",Sg),UT=/(WCOD+)?/.source.replace("WCOD",DT),OT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sg),FT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sg),BT=new RegExp("^"+NT+UT+OT+FT+"$"),kT=["material","materials","bones","map"],Cf=["__proto__","constructor","prototype"],W0=class{constructor(e,t,n){let i=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(LT,"")}static parseTrackName(e){let t=BT.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);kT.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cf.includes(n)||Cf.includes(t.objectIndex)||Cf.includes(i)||Cf.includes(s)){it("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){it("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=W0;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];MI=new Float32Array(1),X0=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function rM(){let r=null,e=!1,t=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function YT(r){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=r.HALF_FLOAT;else if(u instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=r.SHORT;else if(u instanceof Uint32Array)p=r.UNSIGNED_INT;else if(u instanceof Int32Array)p=r.INT;else if(u instanceof Int8Array)p=r.BYTE;else if(u instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(r.bindBuffer(u,l),d.length===0)r.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let g=d[f],m=d[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let m=d[p];r.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}function jd(r,e,t){return new Du(r,{minFilter:da,generateMipmaps:e,type:Dr,colorSpace:Qr,depthBuffer:t})}function kl(r,e,t){return new In({name:r,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:qn,blending:ha,depthTest:!1,depthWrite:!1})}function Fv(r){return kl(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bv(r){return kl(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function RA(){return kl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function IA(r,e,t,n,i,s){let o=new nt(0),a=i===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function g(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Fs||x===wo||x===Su||x===bu)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(E):T=e.get(T)}return T}function m(E){let T=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let w=E.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==w){let D=T.image;if(!(D&&(T.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Ag(r)),x.renderTarget=p.fromTexture(T,w,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function _(E){let T=!1,x=g(E);x===null?S(o,a):x&&x.isColor&&(S(x,1),T=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(E,T){let x=g(T);x&&x.isCubeTexture?(c===void 0&&(c=new zt(new dr(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:_a(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(PA.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sM),c.material.toneMapped=Ct.getTransfer(x.colorSpace)!==kt,(u!==x||h!==x.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=r.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new zt(new ln(2,2),new In({name:"BackgroundMaterial",uniforms:_a(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:To,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(x.colorSpace)!==kt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=r.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,T){E.getRGB(Jd,vg(r)),t.buffers.color.setClear(Jd.r,Jd.g,Jd.b,T,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:_,addToRenderList:y,dispose:v}}function LA(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(H,z,G,q,$){let te=!1,J=h(H,q,G,z);s!==J&&(s=J,c(s.object)),te=f(H,q,G,$),te&&p(H,q,G,$),$!==null&&e.update($,r.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,v(H,z,G,q),$!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return r.createVertexArray()}function c(H){return r.bindVertexArray(H)}function u(H){return r.deleteVertexArray(H)}function h(H,z,G,q){let $=q.wireframe===!0,te=n[z.id];te===void 0&&(te={},n[z.id]=te);let J=H.isInstancedMesh===!0?H.id:0,b=te[J];b===void 0&&(b={},te[J]=b);let P=b[G.id];P===void 0&&(P={},b[G.id]=P);let M=P[$];return M===void 0&&(M=d(l()),P[$]=M),M}function d(H){let z=[],G=[],q=[];for(let $=0;$<t;$++)z[$]=0,G[$]=0,q[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:G,attributeDivisors:q,object:H,attributes:{},index:null}}function f(H,z,G,q){let $=s.attributes,te=z.attributes,J=0,b=G.getAttributes();for(let P in b)if(b[P].location>=0){let F=$[P],Q=te[P];if(Q===void 0&&(P==="instanceMatrix"&&H.instanceMatrix&&(Q=H.instanceMatrix),P==="instanceColor"&&H.instanceColor&&(Q=H.instanceColor)),F===void 0||F.attribute!==Q||Q&&F.data!==Q.data)return!0;J++}return s.attributesNum!==J||s.index!==q}function p(H,z,G,q){let $={},te=z.attributes,J=0,b=G.getAttributes();for(let P in b)if(b[P].location>=0){let F=te[P];F===void 0&&(P==="instanceMatrix"&&H.instanceMatrix&&(F=H.instanceMatrix),P==="instanceColor"&&H.instanceColor&&(F=H.instanceColor));let Q={};Q.attribute=F,F&&F.data&&(Q.data=F.data),$[P]=Q,J++}s.attributes=$,s.attributesNum=J,s.index=q}function g(){let H=s.newAttributes;for(let z=0,G=H.length;z<G;z++)H[z]=0}function m(H){_(H,0)}function _(H,z){let G=s.newAttributes,q=s.enabledAttributes,$=s.attributeDivisors;G[H]=1,q[H]===0&&(r.enableVertexAttribArray(H),q[H]=1),$[H]!==z&&(r.vertexAttribDivisor(H,z),$[H]=z)}function y(){let H=s.newAttributes,z=s.enabledAttributes;for(let G=0,q=z.length;G<q;G++)z[G]!==H[G]&&(r.disableVertexAttribArray(G),z[G]=0)}function S(H,z,G,q,$,te,J){J===!0?r.vertexAttribIPointer(H,z,G,$,te):r.vertexAttribPointer(H,z,G,q,$,te)}function v(H,z,G,q){g();let $=q.attributes,te=G.getAttributes(),J=z.defaultAttributeValues;for(let b in te){let P=te[b];if(P.location>=0){let M=$[b];if(M===void 0&&(b==="instanceMatrix"&&H.instanceMatrix&&(M=H.instanceMatrix),b==="instanceColor"&&H.instanceColor&&(M=H.instanceColor)),M!==void 0){let F=M.normalized,Q=M.itemSize,Y=e.get(M);if(Y===void 0)continue;let O=Y.buffer,ie=Y.type,ye=Y.bytesPerElement,pe=ie===r.INT||ie===r.UNSIGNED_INT||M.gpuType===fd;if(M.isInterleavedBufferAttribute){let ve=M.data,Re=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,tt=M.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Le=0;Le<P.locationSize;Le++)_(P.location+Le,ve.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Le=0;Le<P.locationSize;Le++)m(P.location+Le);r.bindBuffer(r.ARRAY_BUFFER,O);for(let Le=0;Le<P.locationSize;Le++)S(P.location+Le,Q/P.locationSize,ie,F,Re*ye,(tt+Q/P.locationSize*Le)*ye,pe)}else{if(M.isInstancedBufferAttribute){for(let ve=0;ve<P.locationSize;ve++)_(P.location+ve,M.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=M.meshPerAttribute*M.count)}else for(let ve=0;ve<P.locationSize;ve++)m(P.location+ve);r.bindBuffer(r.ARRAY_BUFFER,O);for(let ve=0;ve<P.locationSize;ve++)S(P.location+ve,Q/P.locationSize,ie,F,Q*ye,Q/P.locationSize*ve*ye,pe)}}else if(J!==void 0){let F=J[b];if(F!==void 0)switch(F.length){case 2:r.vertexAttrib2fv(P.location,F);break;case 3:r.vertexAttrib3fv(P.location,F);break;case 4:r.vertexAttrib4fv(P.location,F);break;default:r.vertexAttrib1fv(P.location,F)}}}}y()}function E(){D();for(let H in n){let z=n[H];for(let G in z){let q=z[G];for(let $ in q){let te=q[$];for(let J in te)u(te[J].object),delete te[J];delete q[$]}}delete n[H]}}function T(H){if(n[H.id]===void 0)return;let z=n[H.id];for(let G in z){let q=z[G];for(let $ in q){let te=q[$];for(let J in te)u(te[J].object),delete te[J];delete q[$]}}delete n[H.id]}function x(H){for(let z in n){let G=n[z];for(let q in G){let $=G[q];if($[H.id]===void 0)continue;let te=$[H.id];for(let J in te)u(te[J].object),delete te[J];delete $[H.id]}}}function w(H){for(let z in n){let G=n[z],q=H.isInstancedMesh===!0?H.id:0,$=G[q];if($!==void 0){for(let te in $){let J=$[te];for(let b in J)u(J[b].object),delete J[b];delete $[te]}delete G[q],Object.keys(G).length===0&&delete n[z]}}}function D(){R(),o=!0,s!==i&&(s=i,c(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function DA(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function NA(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Nr&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ni&&x!==wi&&!w&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:T}}function UA(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Pr,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,_=r.get(h);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let y=s?0:n,S=y*4,v=_.clippingState||null;l.value=v,v=u(p,d,S,f);for(let E=0;E!==S;++E)v[E]=t[E];_.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=f+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let S=0,v=f;S!==g;++S,v+=4)o.copy(h[S]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function GA(){return kl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${oM}u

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
	`)}function HA(){return kl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:aM}},`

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
	`)}function VA(){return kl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${FA}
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
	`)}function WA(r){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Su||f===bu)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new Du(p.height);return g.fromEquirectangularTexture(r,d),e.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Su||f===bu,g=f===Fs||f===wo;if(p||g){let m=t.get(d),_=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Bl(r)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new Bl(r)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Su?d.mapping=Fs:f===bu&&(d.mapping=wo),d}function l(d){let f=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function XA(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&cr("WebGLRenderer: "+n+" extension not supported."),i}}}function qA(r,e,t,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let g=s.get(p);g&&(e.remove(g),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)e.update(g[m],r.ARRAY_BUFFER)}function h(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let y=g!==null?g.count:m.count-1,S=m.count>=65535?wl:Tl,v=new S(Math.ceil(y/3)*6,1),E=v.array;if(g!==null){let x=g.array;_=g.version;for(let w=0,D=0;w<y;w+=3){let R=x[w+0],H=x[w+1],z=x[w+2];E[D++]=R,E[D++]=H,E[D++]=H,E[D++]=z,E[D++]=z,E[D++]=R}}else{_=m.version;for(let x=0,w=0;x<y;x+=3){let D=x+0,R=x+1,H=x+2;E[w++]=D,E[w++]=R,E[w++]=R,E[w++]=H,E[w++]=H,E[w++]=D}}v.version=_;let T=s.get(p);T&&e.remove(T),s.set(p,v)}function d(p){let g=s.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&h(p)}else h(p);return s.get(p)}function f(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function YA(r,e,t){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){r.drawElements(n,d,s,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];t.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ZA(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function $A(r,e,t){let n=new WeakMap,i=new Yt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let v=a.attributes.position.count*S,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*E*4*h),x=new Kc(T,v,E,h);x.type=wi,x.needsUpdate=!0;let w=S*4;for(let R=0;R<h;R++){let H=m[R],z=_[R],G=y[R],q=v*E*4*R;for(let $=0;$<H.count;$++){let te=$*w;f===!0&&(i.fromBufferAttribute(H,$),T[q+te+0]=i.x,T[q+te+1]=i.y,T[q+te+2]=i.z,T[q+te+3]=0),p===!0&&(i.fromBufferAttribute(z,$),T[q+te+4]=i.x,T[q+te+5]=i.y,T[q+te+6]=i.z,T[q+te+7]=0),g===!0&&(i.fromBufferAttribute(G,$),T[q+te+8]=i.x,T[q+te+9]=i.y,T[q+te+10]=i.z,T[q+te+11]=G.itemSize===4?i.w:1)}}d={count:h,texture:x,size:new Ce(v,E)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function JA(r,e,t,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function QA(r,e,t,n,i,s){let o=new qi(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Kt;u.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ht([0,2,0,0,2,0],2));let h=new Kf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new zt(u,h),f=new yu(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,y=null,S=[],v=!1,E=performance.now();this.setSize=function(T,x){o.setSize(T,x),a!==null&&a.setSize(T,x),l!==null&&l.setSize(T,x);for(let w=0;w<S.length;w++){let D=S[w];D.setSize&&D.setSize(T,x)}},this.setEffects=function(T){S=T,v=S.length>0&&S[0].isRenderPass===!0;let x=o.width,w=o.height;S.length>0&&a===null&&(a=new qi(x,w,{type:Dr,depthBuffer:!1,stencilBuffer:!1}),l=new qi(x,w,{type:Dr,depthBuffer:!1,stencilBuffer:!1}));let D=i===!0&&S.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ls(x,w),s===!0&&(c.format=is,c.type=pa)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<S.length;R++){let H=S[R];H.setSize&&H.setSize(x,w),D&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(T,x){if(m||T.toneMapping===ns&&S.length===0)return!1;if(y=x,x!==null){let w=x.width,D=x.height;(o.width!==w||o.height!==D)&&this.setSize(w,D)}return v===!1&&T.setRenderTarget(o),_=T.toneMapping,T.toneMapping=ns,!0},this.hasRenderPass=function(){return v},this.end=function(T){T.toneMapping=_,m=!0;let x=performance.now(),w=(x-E)/1e3;E=x;let D=o,R=a;for(let H=0;H<S.length;H++){let z=S[H];z.enabled!==!1&&(z.render(T,R,D,w),z.needsSwap!==!1&&(D=R,R=R===a?l:a))}if(p!==T.outputColorSpace||g!==T.toneMapping){p=T.outputColorSpace,g=T.toneMapping,h.defines={},Ct.getTransfer(p)===kt&&(h.defines.SRGB_TRANSFER="");let H=KA[g];H&&(h.defines[H]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,T.setRenderTarget(y),T.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function zl(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Gv[i];if(s===void 0&&(s=new Float32Array(i),Gv[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function On(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Fn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function tp(r,e){let t=Hv[e];t===void 0&&(t=new Int32Array(e),Hv[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function jA(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function e3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;r.uniform2fv(this.addr,e),Fn(t,e)}}function t3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;r.uniform3fv(this.addr,e),Fn(t,e)}}function n3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;r.uniform4fv(this.addr,e),Fn(t,e)}}function i3(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(On(t,n))return;Xv.set(n),r.uniformMatrix2fv(this.addr,!1,Xv),Fn(t,n)}}function r3(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(On(t,n))return;Wv.set(n),r.uniformMatrix3fv(this.addr,!1,Wv),Fn(t,n)}}function s3(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(On(t,n))return;Vv.set(n),r.uniformMatrix4fv(this.addr,!1,Vv),Fn(t,n)}}function o3(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function a3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;r.uniform2iv(this.addr,e),Fn(t,e)}}function l3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;r.uniform3iv(this.addr,e),Fn(t,e)}}function c3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;r.uniform4iv(this.addr,e),Fn(t,e)}}function u3(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function h3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;r.uniform2uiv(this.addr,e),Fn(t,e)}}function f3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;r.uniform3uiv(this.addr,e),Fn(t,e)}}function d3(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;r.uniform4uiv(this.addr,e),Fn(t,e)}}function np(r){return r.version===0&&(r.compareFunction=pg,r.needsUpdate=!0),r}function p3(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=np(cM):s=lM,t.setTexture2D(e||s,i)}function m3(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||fM,i)}function g3(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=np(uM):s=dM,t.setTextureCube(e||s,i)}function _3(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||hM,i)}function x3(r){switch(r){case 5126:return jA;case 35664:return e3;case 35665:return t3;case 35666:return n3;case 35674:return i3;case 35675:return r3;case 35676:return s3;case 5124:case 35670:return o3;case 35667:case 35671:return a3;case 35668:case 35672:return l3;case 35669:case 35673:return c3;case 5125:return u3;case 36294:return h3;case 36295:return f3;case 36296:return d3;case 35678:case 36198:case 36298:case 36306:case 35682:return p3;case 35679:case 36299:case 36307:return m3;case 35680:case 36300:case 36308:case 36293:return g3;case 36289:case 36303:case 36311:case 36292:return _3}}function y3(r,e){r.uniform1fv(this.addr,e)}function v3(r,e){let t=zl(e,this.size,2);r.uniform2fv(this.addr,t)}function M3(r,e){let t=zl(e,this.size,3);r.uniform3fv(this.addr,t)}function S3(r,e){let t=zl(e,this.size,4);r.uniform4fv(this.addr,t)}function b3(r,e){let t=zl(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function T3(r,e){let t=zl(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function w3(r,e){let t=zl(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function E3(r,e){r.uniform1iv(this.addr,e)}function A3(r,e){r.uniform2iv(this.addr,e)}function C3(r,e){r.uniform3iv(this.addr,e)}function R3(r,e){r.uniform4iv(this.addr,e)}function P3(r,e){r.uniform1uiv(this.addr,e)}function I3(r,e){r.uniform2uiv(this.addr,e)}function L3(r,e){r.uniform3uiv(this.addr,e)}function D3(r,e){r.uniform4uiv(this.addr,e)}function N3(r,e,t){let n=this.cache,i=e.length,s=tp(t,i);On(n,s)||(r.uniform1iv(this.addr,s),Fn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=np(cM):o=lM;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function U3(r,e,t){let n=this.cache,i=e.length,s=tp(t,i);On(n,s)||(r.uniform1iv(this.addr,s),Fn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||fM,s[o])}function O3(r,e,t){let n=this.cache,i=e.length,s=tp(t,i);On(n,s)||(r.uniform1iv(this.addr,s),Fn(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=np(uM):o=dM;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,s[a])}function F3(r,e,t){let n=this.cache,i=e.length,s=tp(t,i);On(n,s)||(r.uniform1iv(this.addr,s),Fn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||hM,s[o])}function B3(r){switch(r){case 5126:return y3;case 35664:return v3;case 35665:return M3;case 35666:return S3;case 35674:return b3;case 35675:return T3;case 35676:return w3;case 5124:case 35670:return E3;case 35667:case 35671:return A3;case 35668:case 35672:return C3;case 35669:case 35673:return R3;case 5125:return P3;case 36294:return I3;case 36295:return L3;case 36296:return D3;case 35678:case 36198:case 36298:case 36306:case 35682:return N3;case 35679:case 36299:case 36307:return U3;case 35680:case 36300:case 36308:case 36293:return O3;case 36289:case 36303:case 36311:case 36292:return F3}}function qv(r,e){r.seq.push(e),r.map[e.id]=e}function k3(r,e,t){let n=r.name,i=n.length;for(wg.lastIndex=0;;){let s=wg.exec(n),o=wg.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){qv(t,c===void 0?new Cg(a,r,e):new Rg(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new Pg(a),qv(t,h)),t=h}}}function Yv(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}function H3(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function V3(r){Ct._getMatrix(Zv,Ct.workingColorSpace,r);let e=`mat3( ${Zv.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(r)){case $c:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function $v(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+H3(r.getShaderSource(e),a)}else return s}function W3(r,e){let t=V3(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function q3(r,e){let t=X3[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Y3(){Ct.getLuminanceCoefficients(Kd);let r=Kd.x.toFixed(4),e=Kd.y.toFixed(4),t=Kd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z3(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lu).join(`
`)}function $3(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J3(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Lu(r){return r!==""}function Jv(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ig(r){return r.replace(K3,Q3)}function Q3(r,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ig(t)}function Qv(r){return r.replace(j3,eC)}function eC(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function jv(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function nC(r){return tC[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function rC(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":iC[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}function oC(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":sC[r.combine]||"ENVMAP_BLENDING_NONE"}function aC(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=nC(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rC(t),h=oC(t),d=Z3(t),f=$3(s),p=i.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lu).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lu).join(`
`),m.length>0&&(m+=`
`)):(g=[jv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lu).join(`
`),m=[jv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?mt.tonemapping_pars_fragment:"",t.toneMapping!==ns?q3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,W3("linearToOutputTexel",t.outputColorSpace),Y3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lu).join(`
`)),o=Ig(o),o=Jv(o,t),o=Kv(o,t),a=Ig(a),a=Jv(a,t),a=Kv(a,t),o=Qv(o),a=Qv(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===mg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,S=_+m+a,v=Yv(i,i.VERTEX_SHADER,y),E=Yv(i,i.FRAGMENT_SHADER,S);i.attachShader(p,v),i.attachShader(p,E),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(R){if(r.debug.checkShaderErrors){let H=i.getProgramInfoLog(p)||"",z=i.getShaderInfoLog(v)||"",G=i.getShaderInfoLog(E)||"",q=H.trim(),$=z.trim(),te=G.trim(),J=!0,b=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(J=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,v,E);else{let P=$v(i,v,"vertex"),M=$v(i,E,"fragment");it("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+q+`
`+P+`
`+M)}else q!==""?rt("WebGLProgram: Program Info Log:",q):($===""||te==="")&&(b=!1);b&&(R.diagnostics={runnable:J,programLog:q,vertexShader:{log:$,prefix:g},fragmentShader:{log:te,prefix:m}})}i.deleteShader(v),i.deleteShader(E),x=new Fl(i,p),w=J3(i,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(p,z3)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G3++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}function cC(r){return r===Eo||r===Cu||r===Ru}function uC(r,e,t,n,i,s){let o=new Qc,a=new Lg,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,D,R,H,z){let G=R.fog,q=H.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,te=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=e.get(x.envMap||$,te),b=d[x.type],P=n.precision;x.precision!==null&&(P=n.getMaxPrecision(x.precision),P!==x.precision&&rt("WebGLProgram.getParameters:",x.precision,"not supported, using",P,"instead."));let M=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,F=M!==void 0?M.length:0,Q=0;q.morphAttributes.position!==void 0&&(Q=1),q.morphAttributes.normal!==void 0&&(Q=2),q.morphAttributes.color!==void 0&&(Q=3);let Y,O,ie,ye;if(b){let ue=ss[b];Y=ue.vertexShader,O=ue.fragmentShader}else{Y=x.vertexShader,O=x.fragmentShader;let ue=a.getVertexShaderStage(x),we=a.getFragmentShaderStage(x);a.update(x,ue,we),ie=ue.id,ye=we.id}let pe=r.getRenderTarget(),ve=r.state.buffers.depth.getReversed(),Re=H.isInstancedMesh===!0,tt=H.isBatchedMesh===!0,Le=!!x.map,Ue=!!x.matcap,Te=!!J,le=Te&&J.isPMREMTexture===!0,Me=!!x.aoMap,ge=!!x.lightMap,Z=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,ke=!!x.displacementMap,Pe=!!x.emissiveMap,De=!!x.metalnessMap,Xe=!!x.roughnessMap,ze=x.anisotropy>0,V=x.clearcoat>0,Ne=x.diffuseRoughness>0,Oe=x.dispersion>0,Ge=x.retroreflectivity>0,xe=x.iridescence>0,$e=x.sheen>0,Ee=x.transmission>0,We=ze&&!!x.anisotropyMap,N=V&&!!x.clearcoatMap,C=V&&!!x.clearcoatNormalMap,ne=V&&!!x.clearcoatRoughnessMap,be=Ne&&!!x.diffuseRoughnessMap,_e=xe&&!!x.iridescenceMap,Ae=xe&&!!x.iridescenceThicknessMap,Ie=$e&&!!x.sheenColorMap,U=$e&&!!x.sheenRoughnessMap,L=!!x.specularMap,B=!!x.specularColorMap,X=!!x.specularIntensityMap,A=Ee&&!!x.transmissionMap,k=Ee&&!!x.thicknessMap,ee=!!x.gradientMap,se=!!x.alphaMap,de=x.alphaTest>0,oe=!!x.alphaHash,me=!!x.extensions,W=ns;x.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(W=r.toneMapping);let re=le?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,he={shaderID:b,shaderType:x.type,shaderName:x.name,vertexShader:Y,fragmentShader:O,defines:x.defines,customVertexShaderID:ie,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:P,batching:tt,batchingColor:tt&&H._colorsTexture!==null,instancing:Re,instancingColor:Re&&H.instanceColor!==null,instancingMorph:Re&&H.morphTexture!==null,outputColorSpace:pe===null?r.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:Ue,envMap:Te,envMapMode:Te&&J.mapping,envMapPMREM:le,envMapMaxLod:le?re.length-1:null,envMapSize:le?re[0].width:null,aoMap:Me,lightMap:ge,bumpMap:Z,normalMap:Se,displacementMap:ke,emissiveMap:Pe,normalMapObjectSpace:Se&&x.normalMapType===mv,normalMapTangentSpace:Se&&x.normalMapType===$d,packedNormalMap:Se&&x.normalMapType===$d&&cC(x.normalMap.format),metalnessMap:De,roughnessMap:Xe,anisotropy:ze,anisotropyMap:We,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:ne,diffuseRoughness:Ne,diffuseRoughnessMap:be,dispersion:Oe,retroreflection:Ge,iridescence:xe,iridescenceMap:_e,iridescenceThicknessMap:Ae,sheen:$e,sheenColorMap:Ie,sheenRoughnessMap:U,specularMap:L,specularColorMap:B,specularIntensityMap:X,transmission:Ee,transmissionMap:A,thicknessMap:k,gradientMap:ee,opaque:x.transparent===!1&&x.blending===Ul&&x.alphaToCoverage===!1,alphaMap:se,alphaTest:de,alphaHash:oe,combine:x.combine,mapUv:Le&&f(x.map.channel),aoMapUv:Me&&f(x.aoMap.channel),lightMapUv:ge&&f(x.lightMap.channel),bumpMapUv:Z&&f(x.bumpMap.channel),normalMapUv:Se&&f(x.normalMap.channel),displacementMapUv:ke&&f(x.displacementMap.channel),emissiveMapUv:Pe&&f(x.emissiveMap.channel),metalnessMapUv:De&&f(x.metalnessMap.channel),roughnessMapUv:Xe&&f(x.roughnessMap.channel),anisotropyMapUv:We&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:U&&f(x.sheenRoughnessMap.channel),specularMapUv:L&&f(x.specularMap.channel),specularColorMapUv:B&&f(x.specularColorMap.channel),specularIntensityMapUv:X&&f(x.specularIntensityMap.channel),transmissionMapUv:A&&f(x.transmissionMap.channel),thicknessMapUv:k&&f(x.thicknessMap.channel),alphaMapUv:se&&f(x.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Se||ze),vertexNormals:!!q.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(Le||se),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||q.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Q,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ue=>ue.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:W,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&Ct.getTransfer(x.map.colorSpace)===kt,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(x.emissiveMap.colorSpace)===kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Tn,flipSided:x.side===qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:me&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&x.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function g(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)w.push(D),w.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(w,x),_(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function _(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let w=d[x.type],D;if(w){let R=ss[w];D=Nv.clone(R.uniforms)}else D=x.uniforms;return D}function S(x,w){let D=u.get(w);return D!==void 0?++D.usedTimes:(D=new aC(r,w,x,i),c.push(D),u.set(w,D)),D}function v(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:T}}function hC(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function fC(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function eM(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function tM(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,g,m,_){let y=r[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:_},r[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=g,y.renderOrder=d.renderOrder,y.z=m,y.group=_),e++,y}function l(d,f,p,g,m,_,y){y.reversedDepth===!0&&(m=-m);let S=a(d,f,p,g,m,_);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):t.push(S)}function c(d,f,p,g,m,_){let y=a(d,f,p,g,m,_);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||fC),n.length>1&&n.sort(f||eM),i.length>1&&i.sort(f||eM)}function h(){for(let d=e,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:h,sort:u}}function dC(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new tM,r.set(n,[o])):i>=s.length?(o=new tM,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function pC(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new nt};break;case"SpotLight":t={position:new K,direction:new K,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new K,halfWidth:new K,halfHeight:new K};break}return r[e.id]=t,t}}}function mC(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}function _C(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function xC(r){let e=new pC,t=mC(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,s=new Ut,o=new Ut;function a(c){let u=0,h=0,d=0,f=0,p=0,g=0,m=0,_=0,y=0,S=0,v=0,E=0,T=0,x=0,w=0,D=0;c.sort(_C);for(let H=0,z=c.length;H<z;H++){let G=c[H],q=G.color,$=G.intensity,te=G.distance,J=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Eo?J=G.shadow.map.texture:J=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)u+=q.r*$,h+=q.g*$,d+=q.b*$;else if(G.isSunLight){let b=e.get(G);if(b.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let P=G.shadow,M=t.get(G);M.shadowIntensity=P.intensity,M.shadowBias=P.bias,M.shadowNormalBias=P.normalBias,M.shadowRadius=P.radius,M.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[p]=M,n.sunShadowMap[p]=J;let F=P.getViewportCount();for(let Q=0;Q<F;Q++)n.sunShadowMatrix[g+Q]=P.getMatrix(Q),n.sunShadowCascade[g+Q]=P._cascadeData[Q];g+=F,p++}n.sun[f]=b,f++}else if(G.isDirectionalLight){let b=e.get(G);if(b.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let P=G.shadow,M=t.get(G);M.shadowIntensity=P.intensity,M.shadowBias=P.bias,M.shadowNormalBias=P.normalBias,M.shadowRadius=P.radius,M.shadowMapSize=P.mapSize,n.directionalShadow[m]=M,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=G.shadow.matrix,E++}n.directional[m]=b,m++}else if(G.isSpotLight){let b=e.get(G);b.position.setFromMatrixPosition(G.matrixWorld),b.color.copy(q).multiplyScalar($),b.distance=te,b.coneCos=Math.cos(G.angle),b.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),b.decay=G.decay,n.spot[y]=b;let P=G.shadow;if(G.map&&(n.spotLightMap[w]=G.map,w++,P.updateMatrices(G),G.castShadow&&D++),n.spotLightMatrix[y]=P.matrix,G.castShadow){let M=t.get(G);M.shadowIntensity=P.intensity,M.shadowBias=P.bias,M.shadowNormalBias=P.normalBias,M.shadowRadius=P.radius,M.shadowMapSize=P.mapSize,n.spotShadow[y]=M,n.spotShadowMap[y]=J,x++}y++}else if(G.isRectAreaLight){let b=e.get(G);b.color.copy(q).multiplyScalar($),b.halfWidth.set(G.width*.5,0,0),b.halfHeight.set(0,G.height*.5,0),n.rectArea[S]=b,S++}else if(G.isPointLight){let b=e.get(G);if(b.color.copy(G.color).multiplyScalar(G.intensity),b.distance=G.distance,b.decay=G.decay,G.castShadow){let P=G.shadow,M=t.get(G);M.shadowIntensity=P.intensity,M.shadowBias=P.bias,M.shadowNormalBias=P.normalBias,M.shadowRadius=P.radius,M.shadowMapSize=P.mapSize,M.shadowCameraNear=P.camera.near,M.shadowCameraFar=P.camera.far,n.pointShadow[_]=M,n.pointShadowMap[_]=J,n.pointShadowMatrix[_]=G.shadow.matrix,T++}n.point[_]=b,_++}else if(G.isHemisphereLight){let b=e.get(G);b.skyColor.copy(G.color).multiplyScalar($),b.groundColor.copy(G.groundColor).multiplyScalar($),n.hemi[v]=b,v++}}S>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==_||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==v||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=_,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,R.sunLength=f,R.directionalLength=m,R.pointLength=_,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=v,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=w,n.version=gC++)}function l(c,u){let h=0,d=0,f=0,p=0,g=0,m=0,_=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let v=c[y];if(v.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(_),h++}else if(v.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),d++}else if(v.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),p++}else if(v.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),o.identity(),s.copy(v.matrixWorld),s.premultiply(_),o.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),f++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function nM(r){let e=new xC(r),t=[],n=[],i=[];function s(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yC(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new nM(r),e.set(i,[a])):s>=o.length?(a=new nM(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function TC(r,e,t){let n=new _o,i=new Ce,s=new Ce,o=new Yt,a=new Qf,l=new jf,c={},u=t.maxTextureSize,h={[To]:qn,[qn]:To,[Tn]:Tn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:vC,fragmentShader:MC}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Kt;p.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new zt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let _=this.type;this.render=function(T,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===qy&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ua);let D=r.getRenderTarget(),R=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),z=r.state;z.setBlending(ha),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=_!==this.type;G&&x.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach($=>$.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,$=T.length;q<$;q++){let te=T[q],J=te.shadow;if(J===void 0){rt("WebGLShadowMap:",te,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);let b=J.getFrameExtents();i.multiply(b),s.copy(J.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/b.x),i.x=s.x*b.x,J.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/b.y),i.y=s.y*b.y,J.mapSize.y=s.y));let P=r.state.buffers.depth.getReversed();if(J.camera._reversedDepth=P,J.map===null||G===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Nl){if(te.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new qi(i.x,i.y,{format:Eo,type:Dr,minFilter:Si,magFilter:Si,generateMipmaps:!1}),J.map.texture.name=te.name+".shadowMap",J.map.depthTexture=new Ls(i.x,i.y,wi),J.map.depthTexture.name=te.name+".shadowMapDepth",J.map.depthTexture.format=Kr,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=an,J.map.depthTexture.magFilter=an}else te.isPointLight?(J.map=new Du(i.x),J.map.depthTexture=new ru(i.x,Lr)):(J.map=new qi(i.x,i.y),J.map.depthTexture=new Ls(i.x,i.y,Lr)),J.map.depthTexture.name=te.name+".shadowMap",J.map.depthTexture.format=Kr,this.type===ua?(J.map.depthTexture.compareFunction=P?dg:fg,J.map.depthTexture.minFilter=Si,J.map.depthTexture.magFilter=Si):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=an,J.map.depthTexture.magFilter=an);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==i.x||J.map.height!==i.y)&&J.map.setSize(i.x,i.y);let M=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();te.isPointLight!==!0&&J.updateMatrices(te,w);let F=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let Q=0;Q<M;Q++){let Y=J.getCamera(Q);if(te.isPointLight){let O=J.camera,ie=J.matrix,ye=te.distance||O.far;ye!==O.far&&(O.far=ye,O.updateProjectionMatrix()),Iu.setFromMatrixPosition(te.matrixWorld),O.position.copy(Iu),Eg.copy(O.position),Eg.add(SC[Q]),O.up.copy(bC[Q]),O.lookAt(Eg),O.updateMatrixWorld(),ie.makeTranslation(-Iu.x,-Iu.y,-Iu.z),iM.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),J._frustum.setFromProjectionMatrix(iM,O.coordinateSystem,O.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)r.setRenderTarget(J.map,Q),r.clear();else{Q===0&&(r.setRenderTarget(J.map),r.clear());let O=J.getViewport(Q);o.set(s.x*O.x,s.y*O.y,s.x*O.z,s.y*O.w),z.viewport(o)}n=J.getFrustum(Q),v(x,w,Y,te,F,this.type)}J.isPointLightShadow!==!0&&this.type===Nl&&y(J,w),J.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(D,R,H)};function y(T,x){let w=e.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new qi(i.x,i.y,{format:Eo,type:Dr}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(x,null,w,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(x,null,w,f,g,null)}function S(T,x,w,D){let R=null,H=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)R=H;else if(R=w.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=R.uuid,G=x.uuid,q=c[z];q===void 0&&(q={},c[z]=q);let $=q[G];$===void 0&&($=R.clone(),q[G]=$,x.addEventListener("dispose",E)),R=$}if(R.visible=x.visible,R.wireframe=x.wireframe,D===Nl?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=r.properties.get(R);z.light=w}return R}function v(T,x,w,D,R,H){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===Nl)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let q=e.update(T),$=T.material;if(Array.isArray($)){let te=q.groups;for(let J=0,b=te.length;J<b;J++){let P=te[J],M=$[P.materialIndex];if(M&&M.visible){let F=S(T,M,D,H);T.onBeforeShadow(r,T,x,w,q,F,P),r.renderBufferDirect(w,null,q,F,T,P),T.onAfterShadow(r,T,x,w,q,F,P)}}}else if($.visible){let te=S(T,$,D,H);T.onBeforeShadow(r,T,x,w,q,te,null),r.renderBufferDirect(w,null,q,te,T,null),T.onAfterShadow(r,T,x,w,q,te,null)}}let G=T.children;for(let q=0,$=G.length;q<$;q++)v(G[q],x,w,D,R,H)}function E(T){T.target.removeEventListener("dispose",E);for(let w in c){let D=c[w],R=T.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function wC(r,e){function t(){let A=!1,k=new Yt,ee=null,se=new Yt(0,0,0,0);return{setMask:function(de){ee!==de&&!A&&(r.colorMask(de,de,de,de),ee=de)},setLocked:function(de){A=de},setClear:function(de,oe,me,W,re){re===!0&&(de*=W,oe*=W,me*=W),k.set(de,oe,me,W),se.equals(k)===!1&&(r.clearColor(de,oe,me,W),se.copy(k))},reset:function(){A=!1,ee=null,se.set(-1,0,0,0)}}}function n(){let A=!1,k=!1,ee=null,se=null,de=null;return{setReversed:function(oe){if(k!==oe){let me=e.get("EXT_clip_control");oe?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),k=oe;let W=de;de=null,this.setClear(W)}},getReversed:function(){return k},setTest:function(oe){oe?ve(r.DEPTH_TEST):Re(r.DEPTH_TEST)},setMask:function(oe){ee!==oe&&!A&&(r.depthMask(oe),ee=oe)},setFunc:function(oe){if(k&&(oe=Ev[oe]),se!==oe){switch(oe){case If:r.depthFunc(r.NEVER);break;case Lf:r.depthFunc(r.ALWAYS);break;case Df:r.depthFunc(r.LESS);break;case gl:r.depthFunc(r.LEQUAL);break;case Nf:r.depthFunc(r.EQUAL);break;case Uf:r.depthFunc(r.GEQUAL);break;case Of:r.depthFunc(r.GREATER);break;case Ff:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}se=oe}},setLocked:function(oe){A=oe},setClear:function(oe){de!==oe&&(de=oe,k&&(oe=1-oe),r.clearDepth(oe))},reset:function(){A=!1,ee=null,se=null,de=null,k=!1}}}function i(){let A=!1,k=null,ee=null,se=null,de=null,oe=null,me=null,W=null,re=null;return{setTest:function(he){A||(he?ve(r.STENCIL_TEST):Re(r.STENCIL_TEST))},setMask:function(he){k!==he&&!A&&(r.stencilMask(he),k=he)},setFunc:function(he,ue,we){(ee!==he||se!==ue||de!==we)&&(r.stencilFunc(he,ue,we),ee=he,se=ue,de=we)},setOp:function(he,ue,we){(oe!==he||me!==ue||W!==we)&&(r.stencilOp(he,ue,we),oe=he,me=ue,W=we)},setLocked:function(he){A=he},setClear:function(he){re!==he&&(r.clearStencil(he),re=he)},reset:function(){A=!1,k=null,ee=null,se=null,de=null,oe=null,me=null,W=null,re=null}}}let s=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],g=null,m=!1,_=null,y=null,S=null,v=null,E=null,T=null,x=null,w=new nt(0,0,0),D=0,R=!1,H=null,z=null,G=null,q=null,$=null,te=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,b=0,P=r.getParameter(r.VERSION);P.indexOf("WebGL")!==-1?(b=parseFloat(/^WebGL (\d)/.exec(P)[1]),J=b>=1):P.indexOf("OpenGL ES")!==-1&&(b=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),J=b>=2);let M=null,F={},Q=r.getParameter(r.SCISSOR_BOX),Y=r.getParameter(r.VIEWPORT),O=new Yt().fromArray(Q),ie=new Yt().fromArray(Y);function ye(A,k,ee,se){let de=new Uint8Array(4),oe=r.createTexture();r.bindTexture(A,oe),r.texParameteri(A,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(A,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let me=0;me<ee;me++)A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY?r.texImage3D(k,0,r.RGBA,1,1,se,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage2D(k+me,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de);return oe}let pe={};pe[r.TEXTURE_2D]=ye(r.TEXTURE_2D,r.TEXTURE_2D,1),pe[r.TEXTURE_CUBE_MAP]=ye(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[r.TEXTURE_2D_ARRAY]=ye(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),pe[r.TEXTURE_3D]=ye(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(r.DEPTH_TEST),o.setFunc(gl),Se(!1),ke(q0),ve(r.CULL_FACE),ge(ha);function ve(A){u[A]!==!0&&(r.enable(A),u[A]=!0)}function Re(A){u[A]!==!1&&(r.disable(A),u[A]=!1)}function tt(A,k){return A===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===k&&d[r.READ_FRAMEBUFFER]===k?!1:(r.bindFramebuffer(r.FRAMEBUFFER,k),d[r.DRAW_FRAMEBUFFER]=k,d[r.READ_FRAMEBUFFER]=k,!0):d[A]===k?!1:(r.bindFramebuffer(A,k),d[A]=k,!0)}function Le(A){return A===r.FRAMEBUFFER&&(A=r.DRAW_FRAMEBUFFER),d[A]||null}function Ue(A,k){let ee=p,se=!1;if(A){ee=f.get(k),ee===void 0&&(ee=[],f.set(k,ee));let de=A.textures;if(ee.length!==de.length||ee[0]!==r.COLOR_ATTACHMENT0){for(let oe=0,me=de.length;oe<me;oe++)ee[oe]=r.COLOR_ATTACHMENT0+oe;ee.length=de.length,se=!0}}else ee[0]!==r.BACK&&(ee[0]=r.BACK,se=!0);se&&r.drawBuffers(ee)}function Te(A){return g!==A?(r.useProgram(A),g=A,!0):!1}let le={[fa]:r.FUNC_ADD,[Zy]:r.FUNC_SUBTRACT,[$y]:r.FUNC_REVERSE_SUBTRACT};le[Jy]=r.MIN,le[Ky]=r.MAX;let Me={[Qy]:r.ZERO,[jy]:r.ONE,[ev]:r.SRC_COLOR,[$0]:r.SRC_ALPHA,[ov]:r.SRC_ALPHA_SATURATE,[rv]:r.DST_COLOR,[nv]:r.DST_ALPHA,[tv]:r.ONE_MINUS_SRC_COLOR,[J0]:r.ONE_MINUS_SRC_ALPHA,[sv]:r.ONE_MINUS_DST_COLOR,[iv]:r.ONE_MINUS_DST_ALPHA,[av]:r.CONSTANT_COLOR,[lv]:r.ONE_MINUS_CONSTANT_COLOR,[cv]:r.CONSTANT_ALPHA,[uv]:r.ONE_MINUS_CONSTANT_ALPHA};function ge(A,k,ee,se,de,oe,me,W,re,he){if(A===ha){m===!0&&(Re(r.BLEND),m=!1);return}if(m===!1&&(ve(r.BLEND),m=!0),A!==Yy){if(A!==_||he!==R){if((y!==fa||E!==fa)&&(r.blendEquation(r.FUNC_ADD),y=fa,E=fa),he)switch(A){case Ul:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ts:r.blendFunc(r.ONE,r.ONE);break;case Y0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Z0:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:it("WebGLState: Invalid blending: ",A);break}else switch(A){case Ul:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ts:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Y0:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Z0:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",A);break}S=null,v=null,T=null,x=null,w.set(0,0,0),D=0,_=A,R=he}return}de=de||k,oe=oe||ee,me=me||se,(k!==y||de!==E)&&(r.blendEquationSeparate(le[k],le[de]),y=k,E=de),(ee!==S||se!==v||oe!==T||me!==x)&&(r.blendFuncSeparate(Me[ee],Me[se],Me[oe],Me[me]),S=ee,v=se,T=oe,x=me),(W.equals(w)===!1||re!==D)&&(r.blendColor(W.r,W.g,W.b,re),w.copy(W),D=re),_=A,R=!1}function Z(A,k){A.side===Tn?Re(r.CULL_FACE):ve(r.CULL_FACE);let ee=A.side===qn;k&&(ee=!ee),Se(ee),A.blending===Ul&&A.transparent===!1?ge(ha):ge(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),s.setMask(A.colorWrite);let se=A.stencilWrite;a.setTest(se),se&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),De(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?ve(r.SAMPLE_ALPHA_TO_COVERAGE):Re(r.SAMPLE_ALPHA_TO_COVERAGE)}function Se(A){H!==A&&(A?r.frontFace(r.CW):r.frontFace(r.CCW),H=A)}function ke(A){A!==Wy?(ve(r.CULL_FACE),A!==z&&(A===q0?r.cullFace(r.BACK):A===Xy?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Re(r.CULL_FACE),z=A}function Pe(A){A!==G&&(J&&r.lineWidth(A),G=A)}function De(A,k,ee){A?(ve(r.POLYGON_OFFSET_FILL),(q!==k||$!==ee)&&(q=k,$=ee,o.getReversed()&&(k=-k,ee=-ee),r.polygonOffset(k,ee))):Re(r.POLYGON_OFFSET_FILL)}function Xe(A){A?ve(r.SCISSOR_TEST):Re(r.SCISSOR_TEST)}function ze(A){A===void 0&&(A=r.TEXTURE0+te-1),M!==A&&(r.activeTexture(A),M=A)}function V(A,k,ee){ee===void 0&&(M===null?ee=r.TEXTURE0+te-1:ee=M);let se=F[ee];se===void 0&&(se={type:void 0,texture:void 0},F[ee]=se),(se.type!==A||se.texture!==k)&&(M!==ee&&(r.activeTexture(ee),M=ee),r.bindTexture(A,k||pe[A]),se.type=A,se.texture=k)}function Ne(){let A=F[M];A!==void 0&&A.type!==void 0&&(r.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Oe(){try{r.compressedTexImage2D(...arguments)}catch(A){it("WebGLState:",A)}}function Ge(){try{r.compressedTexImage3D(...arguments)}catch(A){it("WebGLState:",A)}}function xe(){try{r.texSubImage2D(...arguments)}catch(A){it("WebGLState:",A)}}function $e(){try{r.texSubImage3D(...arguments)}catch(A){it("WebGLState:",A)}}function Ee(){try{r.compressedTexSubImage2D(...arguments)}catch(A){it("WebGLState:",A)}}function We(){try{r.compressedTexSubImage3D(...arguments)}catch(A){it("WebGLState:",A)}}function N(){try{r.texStorage2D(...arguments)}catch(A){it("WebGLState:",A)}}function C(){try{r.texStorage3D(...arguments)}catch(A){it("WebGLState:",A)}}function ne(){try{r.texImage2D(...arguments)}catch(A){it("WebGLState:",A)}}function be(){try{r.texImage3D(...arguments)}catch(A){it("WebGLState:",A)}}function _e(A){return h[A]!==void 0?h[A]:r.getParameter(A)}function Ae(A,k){h[A]!==k&&(r.pixelStorei(A,k),h[A]=k)}function Ie(A){O.equals(A)===!1&&(r.scissor(A.x,A.y,A.z,A.w),O.copy(A))}function U(A){ie.equals(A)===!1&&(r.viewport(A.x,A.y,A.z,A.w),ie.copy(A))}function L(A,k){let ee=c.get(k);ee===void 0&&(ee=new WeakMap,c.set(k,ee));let se=ee.get(A);se===void 0&&(se=r.getUniformBlockIndex(k,A.name),r.uniformBlockBinding(k,se,se),ee.set(A,se))}function B(A,k,ee){let de=c.get(k).get(A);l[de]!==ee&&(r.bindBufferBase(r.UNIFORM_BUFFER,de,ee),l[de]=ee)}function X(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},h={},M=null,F={},d={},l={},f=new WeakMap,p=[],g=null,m=!1,_=null,y=null,S=null,v=null,E=null,T=null,x=null,w=new nt(0,0,0),D=0,R=!1,H=null,z=null,G=null,q=null,$=null,O.set(0,0,r.canvas.width,r.canvas.height),ie.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:Re,bindFramebuffer:tt,getBoundFramebuffer:Le,drawBuffers:Ue,useProgram:Te,setBlending:ge,setMaterial:Z,setFlipSided:Se,setCullFace:ke,setLineWidth:Pe,setPolygonOffset:De,setScissorTest:Xe,activeTexture:ze,bindTexture:V,unbindTexture:Ne,compressedTexImage2D:Oe,compressedTexImage3D:Ge,texImage2D:ne,texImage3D:be,pixelStorei:Ae,getParameter:_e,updateUBOMapping:L,uniformBlockBinding:B,texStorage2D:N,texStorage3D:C,texSubImage2D:xe,texSubImage3D:$e,compressedTexSubImage2D:Ee,compressedTexSubImage3D:We,scissor:Ie,viewport:U,reset:X}}function EC(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,g=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,C){return m?new OffscreenCanvas(N,C):Jc("canvas")}function y(N,C,ne){let be=1,_e=We(N);if((_e.width>ne||_e.height>ne)&&(be=ne/Math.max(_e.width,_e.height)),be<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ae=Math.floor(be*_e.width),Ie=Math.floor(be*_e.height);d===void 0&&(d=_(Ae,Ie));let U=C?_(Ae,Ie):d;return U.width=Ae,U.height=Ie,U.getContext("2d").drawImage(N,0,0,Ae,Ie),rt("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Ae+"x"+Ie+")."),U}else return"data"in N&&rt("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),N;return N}function S(N){return N.type===wi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function v(N){r.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(N,C,ne,be,_e,Ae=!1){if(N!==null){if(r[N]!==void 0)return r[N];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ie;be&&(Ie=e.get("EXT_texture_norm16"),Ie||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=C;if(C===r.RED&&(ne===r.FLOAT&&(U=r.R32F),ne===r.HALF_FLOAT&&(U=r.R16F),ne===r.UNSIGNED_BYTE&&(U=r.R8),ne===r.UNSIGNED_SHORT&&Ie&&(U=Ie.R16_EXT),ne===r.SHORT&&Ie&&(U=Ie.R16_SNORM_EXT)),C===r.RED_INTEGER&&(ne===r.UNSIGNED_BYTE&&(U=r.R8UI),ne===r.UNSIGNED_SHORT&&(U=r.R16UI),ne===r.UNSIGNED_INT&&(U=r.R32UI),ne===r.BYTE&&(U=r.R8I),ne===r.SHORT&&(U=r.R16I),ne===r.INT&&(U=r.R32I)),C===r.RG&&(ne===r.FLOAT&&(U=r.RG32F),ne===r.HALF_FLOAT&&(U=r.RG16F),ne===r.UNSIGNED_BYTE&&(U=r.RG8),ne===r.UNSIGNED_SHORT&&Ie&&(U=Ie.RG16_EXT),ne===r.SHORT&&Ie&&(U=Ie.RG16_SNORM_EXT)),C===r.RG_INTEGER&&(ne===r.UNSIGNED_BYTE&&(U=r.RG8UI),ne===r.UNSIGNED_SHORT&&(U=r.RG16UI),ne===r.UNSIGNED_INT&&(U=r.RG32UI),ne===r.BYTE&&(U=r.RG8I),ne===r.SHORT&&(U=r.RG16I),ne===r.INT&&(U=r.RG32I)),C===r.RGB_INTEGER&&(ne===r.UNSIGNED_BYTE&&(U=r.RGB8UI),ne===r.UNSIGNED_SHORT&&(U=r.RGB16UI),ne===r.UNSIGNED_INT&&(U=r.RGB32UI),ne===r.BYTE&&(U=r.RGB8I),ne===r.SHORT&&(U=r.RGB16I),ne===r.INT&&(U=r.RGB32I)),C===r.RGBA_INTEGER&&(ne===r.UNSIGNED_BYTE&&(U=r.RGBA8UI),ne===r.UNSIGNED_SHORT&&(U=r.RGBA16UI),ne===r.UNSIGNED_INT&&(U=r.RGBA32UI),ne===r.BYTE&&(U=r.RGBA8I),ne===r.SHORT&&(U=r.RGBA16I),ne===r.INT&&(U=r.RGBA32I)),C===r.RGB&&(ne===r.UNSIGNED_SHORT&&Ie&&(U=Ie.RGB16_EXT),ne===r.SHORT&&Ie&&(U=Ie.RGB16_SNORM_EXT),ne===r.UNSIGNED_INT_5_9_9_9_REV&&(U=r.RGB9_E5),ne===r.UNSIGNED_INT_10F_11F_11F_REV&&(U=r.R11F_G11F_B10F)),C===r.RGBA){let L=Ae?$c:Ct.getTransfer(_e);ne===r.FLOAT&&(U=r.RGBA32F),ne===r.HALF_FLOAT&&(U=r.RGBA16F),ne===r.UNSIGNED_BYTE&&(U=L===kt?r.SRGB8_ALPHA8:r.RGBA8),ne===r.UNSIGNED_SHORT&&Ie&&(U=Ie.RGBA16_EXT),ne===r.SHORT&&Ie&&(U=Ie.RGBA16_SNORM_EXT),ne===r.UNSIGNED_SHORT_4_4_4_4&&(U=r.RGBA4),ne===r.UNSIGNED_SHORT_5_5_5_1&&(U=r.RGB5_A1)}return(U===r.R16F||U===r.R32F||U===r.RG16F||U===r.RG32F||U===r.RGBA16F||U===r.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function x(N,C){let ne;return N?C===null||C===Lr||C===pa?ne=r.DEPTH24_STENCIL8:C===wi?ne=r.DEPTH32F_STENCIL8:C===Ol&&(ne=r.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Lr||C===pa?ne=r.DEPTH_COMPONENT24:C===wi?ne=r.DEPTH_COMPONENT32F:C===Ol&&(ne=r.DEPTH_COMPONENT16),ne}function w(N,C){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==an&&N.minFilter!==Si?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function D(N){let C=new WeakRef(N);n.get(N).__ref=C,p.add(C),g.register(N,C,C)}function R(N){let C=n.get(N).__ref;C!==void 0&&(p.delete(C),g.unregister(C))}function H(N){G(N.target)}function z(N){q(N.target)}function G(N){N.removeEventListener("dispose",H),R(N),te(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function q(N){N.removeEventListener("dispose",z),R(N),b(N)}function $(){for(let N of p){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?q(C):G(C))}p.clear(),h.clear()}function te(N){let C=n.get(N);if(C.__webglInit===void 0)return;let ne=N.source,be=f.get(ne);if(be){let _e=be[C.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&J(N),Object.keys(be).length===0&&f.delete(ne)}n.remove(N)}function J(N){let C=n.get(N);r.deleteTexture(C.__webglTexture);let ne=N.source,be=f.get(ne);delete be[C.__cacheKey],o.memory.textures--}function b(N){let C=n.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ne=N.depthTexture;if(ne&&ne.renderTarget===N&&G(ne),N.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(C.__webglFramebuffer[_e]))for(let Ae=0;Ae<C.__webglFramebuffer[_e].length;Ae++)r.deleteFramebuffer(C.__webglFramebuffer[_e][Ae]);else r.deleteFramebuffer(C.__webglFramebuffer[_e]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[_e])}else{if(Array.isArray(C.__webglFramebuffer))for(let _e=0;_e<C.__webglFramebuffer.length;_e++)r.deleteFramebuffer(C.__webglFramebuffer[_e]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let _e=0;_e<C.__webglColorRenderbuffer.length;_e++)C.__webglColorRenderbuffer[_e]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[_e]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let be=N.textures;for(let _e=0,Ae=be.length;_e<Ae;_e++){let Ie=n.get(be[_e]);Ie.__webglTexture&&(r.deleteTexture(Ie.__webglTexture),o.memory.textures--),n.remove(be[_e])}n.remove(N)}let P=0;function M(){P=0}function F(){return P}function Q(N){P=N}function Y(){let N=P;return N>=i.maxTextures&&rt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),P+=1,N}function O(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function ie(N,C){let ne=n.get(N);if(N.isVideoTexture&&$e(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ne.__version!==N.version){let be=N.image;if(be===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(ne,N,C);return}}else N.isExternalTexture&&(ne.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,ne.__webglTexture,r.TEXTURE0+C)}function ye(N,C){let ne=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){ge(ne,N,C);return}else N.isExternalTexture&&(ne.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,ne.__webglTexture,r.TEXTURE0+C)}function pe(N,C){let ne=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){ge(ne,N,C);return}t.bindTexture(r.TEXTURE_3D,ne.__webglTexture,r.TEXTURE0+C)}function ve(N,C){let ne=n.get(N);if(N.version>0&&ne.__version!==N.version){Z(ne,N,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,ne.__webglTexture,r.TEXTURE0+C)}let Re={[_l]:r.REPEAT,[$r]:r.CLAMP_TO_EDGE,[Bf]:r.MIRRORED_REPEAT},tt={[an]:r.NEAREST,[hd]:r.NEAREST_MIPMAP_NEAREST,[sg]:r.NEAREST_MIPMAP_LINEAR,[Si]:r.LINEAR,[dv]:r.LINEAR_MIPMAP_NEAREST,[da]:r.LINEAR_MIPMAP_LINEAR},Le={[_v]:r.NEVER,[pg]:r.ALWAYS,[xv]:r.LESS,[fg]:r.LEQUAL,[yv]:r.EQUAL,[dg]:r.GEQUAL,[vv]:r.GREATER,[Mv]:r.NOTEQUAL};function Ue(N,C){let ne=C.magFilter,be=C.minFilter;if(C.type===wi&&C.format!==Kr&&C.format!==is&&e.has("OES_texture_float_linear")===!1&&((ne!==an||be!==an&&be!==hd)&&cr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=an,be=be!==an&&be!==Si&&C.mipmaps.length>0?hd:an),r.texParameteri(N,r.TEXTURE_WRAP_S,Re[C.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,Re[C.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,Re[C.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,tt[ne]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,tt[be]),C.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,Le[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===an||C.minFilter!==sg&&C.minFilter!==da||C.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let _e=e.get("EXT_texture_filter_anisotropic");r.texParameterf(N,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Te(N,C){let ne=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",H),D(C));let be=C.source,_e=f.get(be);_e===void 0&&(_e={},f.set(be,_e));let Ae=O(C);if(Ae!==N.__cacheKey){_e[Ae]===void 0&&(_e[Ae]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),_e[Ae].usedTimes++;let Ie=_e[N.__cacheKey];Ie!==void 0&&(_e[N.__cacheKey].usedTimes--,Ie.usedTimes===0&&J(C)),N.__cacheKey=Ae,N.__webglTexture=_e[Ae].texture}return ne}function le(N,C,ne){return Math.floor(Math.floor(N/ne)/C)}function Me(N,C,ne,be){let Ae=N.updateRanges;if(Ae.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,C.width,C.height,ne,be,C.data);else{Ae.sort((X,A)=>X.start-A.start);let Ie=0;for(let X=1;X<Ae.length;X++){let A=Ae[Ie],k=Ae[X],ee=A.start+A.count,se=le(k.start,C.width,4),de=le(A.start,C.width,4);k.start<=ee+1&&se===de&&le(k.start+k.count-1,C.width,4)===se?A.count=Math.max(A.count,k.start+k.count-A.start):(++Ie,Ae[Ie]=k)}Ae.length=Ie+1;let U=t.getParameter(r.UNPACK_ROW_LENGTH),L=t.getParameter(r.UNPACK_SKIP_PIXELS),B=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,C.width);for(let X=0,A=Ae.length;X<A;X++){let k=Ae[X],ee=Math.floor(k.start/4),se=Math.ceil(k.count/4),de=ee%C.width,oe=Math.floor(ee/C.width),me=se,W=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,de),t.pixelStorei(r.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(r.TEXTURE_2D,0,de,oe,me,W,ne,be,C.data)}N.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,U),t.pixelStorei(r.UNPACK_SKIP_PIXELS,L),t.pixelStorei(r.UNPACK_SKIP_ROWS,B)}}function ge(N,C,ne){let be=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(be=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(be=r.TEXTURE_3D);let _e=Te(N,C),Ae=C.source;t.bindTexture(be,N.__webglTexture,r.TEXTURE0+ne);let Ie=n.get(Ae);if(Ae.version!==Ie.__version||_e===!0){if(t.activeTexture(r.TEXTURE0+ne),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let W=Ct.getPrimaries(Ct.workingColorSpace),re=C.colorSpace===Bs?null:Ct.getPrimaries(C.colorSpace),he=C.colorSpace===Bs||W===re?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}t.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment);let L=y(C.image,!1,i.maxTextureSize);L=Ee(C,L);let B=s.convert(C.format,C.colorSpace),X=s.convert(C.type),A=T(C.internalFormat,B,X,C.normalized,C.colorSpace,C.isVideoTexture);Ue(be,C);let k,ee=C.mipmaps,se=C.isVideoTexture!==!0,de=Ie.__version===void 0||_e===!0,oe=Ae.dataReady,me=w(C,L);if(C.isDepthTexture)A=x(C.format===is,C.type),de&&(se?t.texStorage2D(r.TEXTURE_2D,1,A,L.width,L.height):t.texImage2D(r.TEXTURE_2D,0,A,L.width,L.height,0,B,X,null));else if(C.isDataTexture)if(ee.length>0){se&&de&&t.texStorage2D(r.TEXTURE_2D,me,A,ee[0].width,ee[0].height);for(let W=0,re=ee.length;W<re;W++)k=ee[W],se?oe&&t.texSubImage2D(r.TEXTURE_2D,W,0,0,k.width,k.height,B,X,k.data):t.texImage2D(r.TEXTURE_2D,W,A,k.width,k.height,0,B,X,k.data);C.generateMipmaps=!1}else se?(de&&t.texStorage2D(r.TEXTURE_2D,me,A,L.width,L.height),oe&&Me(C,L,B,X)):t.texImage2D(r.TEXTURE_2D,0,A,L.width,L.height,0,B,X,L.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){se&&de&&t.texStorage3D(r.TEXTURE_2D_ARRAY,me,A,ee[0].width,ee[0].height,L.depth);for(let W=0,re=ee.length;W<re;W++)if(k=ee[W],C.format!==Nr)if(B!==null)if(se){if(oe)if(C.layerUpdates.size>0){let he=bg(k.width,k.height,C.format,C.type);for(let ue of C.layerUpdates){let we=k.data.subarray(ue*he/k.data.BYTES_PER_ELEMENT,(ue+1)*he/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,ue,k.width,k.height,1,B,we)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,0,k.width,k.height,L.depth,B,k.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,W,A,k.width,k.height,L.depth,0,k.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,W,0,0,0,k.width,k.height,L.depth,B,X,k.data):t.texImage3D(r.TEXTURE_2D_ARRAY,W,A,k.width,k.height,L.depth,0,B,X,k.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{se&&de&&t.texStorage2D(r.TEXTURE_2D,me,A,ee[0].width,ee[0].height);for(let W=0,re=ee.length;W<re;W++)k=ee[W],C.format!==Nr?B!==null?se?oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,W,0,0,k.width,k.height,B,k.data):t.compressedTexImage2D(r.TEXTURE_2D,W,A,k.width,k.height,0,k.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?oe&&t.texSubImage2D(r.TEXTURE_2D,W,0,0,k.width,k.height,B,X,k.data):t.texImage2D(r.TEXTURE_2D,W,A,k.width,k.height,0,B,X,k.data)}else if(C.isDataArrayTexture)if(se){if(de&&t.texStorage3D(r.TEXTURE_2D_ARRAY,me,A,L.width,L.height,L.depth),oe)if(C.layerUpdates.size>0){let W=bg(L.width,L.height,C.format,C.type);for(let re of C.layerUpdates){let he=L.data.subarray(re*W/L.data.BYTES_PER_ELEMENT,(re+1)*W/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,re,L.width,L.height,1,B,X,he)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,B,X,L.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,A,L.width,L.height,L.depth,0,B,X,L.data);else if(C.isData3DTexture)se?(de&&t.texStorage3D(r.TEXTURE_3D,me,A,L.width,L.height,L.depth),oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,B,X,L.data)):t.texImage3D(r.TEXTURE_3D,0,A,L.width,L.height,L.depth,0,B,X,L.data);else if(C.isFramebufferTexture){if(de)if(se)t.texStorage2D(r.TEXTURE_2D,me,A,L.width,L.height);else{let W=L.width,re=L.height;for(let he=0;he<me;he++)t.texImage2D(r.TEXTURE_2D,he,A,W,re,0,B,X,null),W>>=1,re>>=1}}else if(C.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let W=r.canvas;if(W.getAttribute("content")!=="drawable"&&W.setAttribute("content","drawable"),L.hasAttribute("drawable")||L.setAttribute("drawable",""),L.parentNode!==W){W.appendChild(L),h.add(C),W.onpaint=we=>{let je=we.changedElements;for(let Qe of h)je.includes(Qe.image)&&(Qe.needsUpdate=!0)},W.requestPaint();return}let re;try{re=W.getElementImageDefaultSize(L)}catch(we){if(we.name!=="InvalidStateError")throw we;W.requestPaint();return}let he=Math.ceil(re.width),ue=Math.ceil(re.height);if(he===0||ue===0)return;(de||N.__width!==he||N.__height!==ue)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,he,ue,0,r.RGBA,r.UNSIGNED_BYTE,null),N.__width=he,N.__height=ue),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,L,{width:he,height:ue}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ee.length>0){if(se&&de){let W=We(ee[0]);t.texStorage2D(r.TEXTURE_2D,me,A,W.width,W.height)}for(let W=0,re=ee.length;W<re;W++)k=ee[W],se?oe&&t.texSubImage2D(r.TEXTURE_2D,W,0,0,B,X,k):t.texImage2D(r.TEXTURE_2D,W,A,B,X,k);C.generateMipmaps=!1}else if(se){if(de){let W=We(L);t.texStorage2D(r.TEXTURE_2D,me,A,W.width,W.height)}oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,B,X,L)}else t.texImage2D(r.TEXTURE_2D,0,A,B,X,L);S(C)&&C.mipmapsAutoUpdate===!0&&v(be),Ie.__version=Ae.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Z(N,C,ne){if(C.image.length!==6)return;let be=Te(N,C),_e=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+ne);let Ae=n.get(_e);if(_e.version!==Ae.__version||be===!0){t.activeTexture(r.TEXTURE0+ne);let Ie=Ct.getPrimaries(Ct.workingColorSpace),U=C.colorSpace===Bs?null:Ct.getPrimaries(C.colorSpace),L=C.colorSpace===Bs||Ie===U?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let B=C.isCompressedTexture||C.image[0].isCompressedTexture,X=C.image[0]&&C.image[0].isDataTexture,A=[];for(let ue=0;ue<6;ue++)!B&&!X?A[ue]=y(C.image[ue],!0,i.maxCubemapSize):A[ue]=X?C.image[ue].image:C.image[ue],A[ue]=Ee(C,A[ue]);let k=A[0],ee=s.convert(C.format,C.colorSpace),se=s.convert(C.type),de=T(C.internalFormat,ee,se,C.normalized,C.colorSpace),oe=C.isVideoTexture!==!0,me=Ae.__version===void 0||be===!0,W=_e.dataReady,re=w(C,k);Ue(r.TEXTURE_CUBE_MAP,C);let he;if(C.isDepthTexture){if(de=x(C.format===is,C.type),me)if(oe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,de,k.width,k.height);else for(let ue=0;ue<6;ue++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,de,k.width,k.height,0,ee,se,null)}else if(B){oe&&me&&t.texStorage2D(r.TEXTURE_CUBE_MAP,re,de,k.width,k.height);for(let ue=0;ue<6;ue++){he=A[ue].mipmaps;for(let we=0;we<he.length;we++){let je=he[we];C.format!==Nr?ee!==null?oe?W&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,0,0,je.width,je.height,ee,je.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,de,je.width,je.height,0,je.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,0,0,je.width,je.height,ee,se,je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,de,je.width,je.height,0,ee,se,je.data)}}}else{if(he=C.mipmaps,oe&&me){he.length>0&&re++;let ue=We(A[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,re,de,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(X){oe?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,A[ue].width,A[ue].height,ee,se,A[ue].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,de,A[ue].width,A[ue].height,0,ee,se,A[ue].data);for(let we=0;we<he.length;we++){let Qe=he[we].image[ue].image;oe?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,0,0,Qe.width,Qe.height,ee,se,Qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,de,Qe.width,Qe.height,0,ee,se,Qe.data)}}else{oe?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee,se,A[ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,de,ee,se,A[ue]);for(let we=0;we<he.length;we++){let je=he[we];oe?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,0,0,ee,se,je.image[ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,de,ee,se,je.image[ue])}}}S(C)&&C.mipmapsAutoUpdate===!0&&v(r.TEXTURE_CUBE_MAP),Ae.__version=_e.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Se(N,C,ne,be,_e,Ae){let Ie=s.convert(ne.format,ne.colorSpace),U=s.convert(ne.type),L=T(ne.internalFormat,Ie,U,ne.normalized,ne.colorSpace),B=n.get(C),X=n.get(ne);if(X.__renderTarget=C,!B.__hasExternalTextures){let A=Math.max(1,C.width>>Ae),k=Math.max(1,C.height>>Ae);_e===r.TEXTURE_3D||_e===r.TEXTURE_2D_ARRAY?t.texImage3D(_e,Ae,L,A,k,C.depth,0,Ie,U,null):t.texImage2D(_e,Ae,L,A,k,0,Ie,U,null)}t.bindFramebuffer(r.FRAMEBUFFER,N),xe(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,be,_e,X.__webglTexture,0,Ge(C)):(_e===r.TEXTURE_2D||_e>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,be,_e,X.__webglTexture,Ae),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ke(N,C,ne){if(r.bindRenderbuffer(r.RENDERBUFFER,N),C.depthBuffer){let be=C.depthTexture,_e=be&&be.isDepthTexture?be.type:null,Ae=x(C.stencilBuffer,_e),Ie=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;xe(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ge(C),Ae,C.width,C.height):ne?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ge(C),Ae,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,Ae,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ie,r.RENDERBUFFER,N)}else{let be=C.textures;for(let _e=0;_e<be.length;_e++){let Ae=be[_e],Ie=s.convert(Ae.format,Ae.colorSpace),U=s.convert(Ae.type),L=T(Ae.internalFormat,Ie,U,Ae.normalized,Ae.colorSpace);xe(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ge(C),L,C.width,C.height):ne?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ge(C),L,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,L,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Pe(N,C,ne){let be=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(C.depthTexture);_e.__renderTarget=C;let Ae=be?C.depthTexture.image[0]:C.depthTexture.image;(!_e.__webglTexture||Ae.width!==C.width||Ae.height!==C.height)&&(Ae.width=C.width,Ae.height=C.height,C.depthTexture.needsUpdate=!0),be?ve(C.depthTexture,0):ie(C.depthTexture,0);let Ie=_e.__webglTexture,U=Ge(C),L=be?r.TEXTURE_CUBE_MAP_POSITIVE_X+ne:r.TEXTURE_2D,B=C.depthTexture.format===is?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(C.depthTexture.format===Kr)xe(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,B,L,Ie,0,U):r.framebufferTexture2D(r.FRAMEBUFFER,B,L,Ie,0);else if(C.depthTexture.format===is)xe(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,B,L,Ie,0,U):r.framebufferTexture2D(r.FRAMEBUFFER,B,L,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(N){let C=n.get(N),ne=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let be=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),be){let _e=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,be.removeEventListener("dispose",_e)};be.addEventListener("dispose",_e),C.__depthDisposeCallback=_e}C.__boundDepthTexture=be}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(ne)for(let be=0;be<6;be++)Pe(C.__webglFramebuffer[be],N,be);else N.texture.mipmaps.length>0?Pe(C.__webglFramebuffer[0],N,0):Pe(C.__webglFramebuffer,N,0);else if(ne){C.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[be]),C.__webglDepthbuffer[be]===void 0)C.__webglDepthbuffer[be]=r.createRenderbuffer(),ke(C.__webglDepthbuffer[be],N,!1);else{let _e=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=C.__webglDepthbuffer[be];r.bindRenderbuffer(r.RENDERBUFFER,Ae),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,Ae)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),ke(C.__webglDepthbuffer,N,!1);else{let _e=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Ae),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,Ae)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Xe(N,C,ne){let be=n.get(N);C!==void 0&&Se(be.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ne!==void 0&&De(N)}function ze(N){let C=N.texture,ne=n.get(N),be=n.get(C);N.addEventListener("dispose",z),D(N);let _e=N.textures,Ae=N.isWebGLCubeRenderTarget===!0,Ie=_e.length>1;if(Ie||(be.__webglTexture===void 0&&(be.__webglTexture=r.createTexture()),be.__version=C.version,o.memory.textures++),Ae){ne.__webglFramebuffer=[];for(let U=0;U<6;U++)if(C.mipmaps.length>0){ne.__webglFramebuffer[U]=[];for(let L=0;L<C.mipmaps.length;L++)ne.__webglFramebuffer[U][L]=r.createFramebuffer()}else ne.__webglFramebuffer[U]=r.createFramebuffer()}else{if(C.mipmaps.length>0){ne.__webglFramebuffer=[];for(let U=0;U<C.mipmaps.length;U++)ne.__webglFramebuffer[U]=r.createFramebuffer()}else ne.__webglFramebuffer=r.createFramebuffer();if(Ie)for(let U=0,L=_e.length;U<L;U++){let B=n.get(_e[U]);B.__webglTexture===void 0&&(B.__webglTexture=r.createTexture(),o.memory.textures++)}if(N.samples>0&&xe(N)===!1){ne.__webglMultisampledFramebuffer=r.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let U=0;U<_e.length;U++){let L=_e[U];ne.__webglColorRenderbuffer[U]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ne.__webglColorRenderbuffer[U]);let B=s.convert(L.format,L.colorSpace),X=s.convert(L.type),A=T(L.internalFormat,B,X,L.normalized,L.colorSpace,N.isXRRenderTarget===!0),k=Ge(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,k,A,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+U,r.RENDERBUFFER,ne.__webglColorRenderbuffer[U])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(ne.__webglDepthRenderbuffer=r.createRenderbuffer(),ke(ne.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(r.TEXTURE_CUBE_MAP,be.__webglTexture),Ue(r.TEXTURE_CUBE_MAP,C);for(let U=0;U<6;U++)if(C.mipmaps.length>0)for(let L=0;L<C.mipmaps.length;L++)Se(ne.__webglFramebuffer[U][L],N,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+U,L);else Se(ne.__webglFramebuffer[U],N,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);S(C)?v(r.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let U=0,L=_e.length;U<L;U++){let B=_e[U],X=n.get(B),A=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(A=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(A,X.__webglTexture),Ue(A,B),Se(ne.__webglFramebuffer,N,B,r.COLOR_ATTACHMENT0+U,A,0),S(B)&&v(A)}t.unbindTexture()}else{let U=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(U=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(U,be.__webglTexture),Ue(U,C),C.mipmaps.length>0)for(let L=0;L<C.mipmaps.length;L++)Se(ne.__webglFramebuffer[L],N,C,r.COLOR_ATTACHMENT0,U,L);else Se(ne.__webglFramebuffer,N,C,r.COLOR_ATTACHMENT0,U,0);S(C)?v(U):C.mipmaps.length>0&&r.texParameteri(U,r.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&De(N)}function V(N){let C=N.textures;for(let ne=0,be=C.length;ne<be;ne++){let _e=C[ne];if(S(_e)&&_e.mipmapsAutoUpdate===!0){let Ae=E(N),Ie=n.get(_e).__webglTexture;t.bindTexture(Ae,Ie),v(Ae),t.unbindTexture()}}}let Ne=[];function Oe(N){if(N.samples>0){if(xe(N)===!1){let C=N.textures,ne=N.width,be=N.height,_e=r.COLOR_BUFFER_BIT,Ae=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ie=n.get(N),U=C.length>1;if(U)for(let B=0;B<C.length;B++)t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let B=0;B<C.length;B++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(_e|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(_e|=r.STENCIL_BUFFER_BIT)),U){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[B]);let X=n.get(C[B]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,X,0)}r.blitFramebuffer(0,0,ne,be,0,0,ne,be,_e,r.NEAREST),l===!0&&(Ne.length=0,Ne.push(r.COLOR_ATTACHMENT0+B),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ne.push(Ae),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),U)for(let B=0;B<C.length;B++){t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[B]);let X=n.get(C[B]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+B,r.TEXTURE_2D,X,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let C=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function Ge(N){return Math.min(i.maxSamples,N.samples)}function xe(N){let C=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function $e(N){let C=o.render.frame;u.get(N)!==C&&(u.set(N,C),N.update())}function Ee(N,C){let ne=N.colorSpace,be=N.format,_e=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ne!==Qr&&ne!==Bs&&(Ct.getTransfer(ne)===kt?(be!==Nr||_e!==Ni)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",ne)),C}function We(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=M,this.getTextureUnits=F,this.setTextureUnits=Q,this.setTexture2D=ie,this.setTexture2DArray=ye,this.setTexture3D=pe,this.setTextureCube=ve,this.rebindTextures=Xe,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=xe,this.dispose=$}function AC(r,e){function t(n,i=Bs){let s,o=Ct.getTransfer(i);if(n===Ni)return r.UNSIGNED_BYTE;if(n===dd)return r.UNSIGNED_SHORT_4_4_4_4;if(n===pd)return r.UNSIGNED_SHORT_5_5_5_1;if(n===lg)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===cg)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===og)return r.BYTE;if(n===ag)return r.SHORT;if(n===Ol)return r.UNSIGNED_SHORT;if(n===fd)return r.INT;if(n===Lr)return r.UNSIGNED_INT;if(n===wi)return r.FLOAT;if(n===Dr)return r.HALF_FLOAT;if(n===ug)return r.ALPHA;if(n===hg)return r.RGB;if(n===Nr)return r.RGBA;if(n===Kr)return r.DEPTH_COMPONENT;if(n===is)return r.DEPTH_STENCIL;if(n===md)return r.RED;if(n===gd)return r.RED_INTEGER;if(n===Eo)return r.RG;if(n===_d)return r.RG_INTEGER;if(n===xd)return r.RGBA_INTEGER;if(n===Tu||n===wu||n===Eu||n===Au)if(o===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Tu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Au)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Tu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Au)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yd||n===vd||n===Md||n===Sd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===yd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Md)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bd||n===Td||n===wd||n===Ed||n===Ad||n===Cu||n===Cd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===bd||n===Td)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===wd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ed)return s.COMPRESSED_R11_EAC;if(n===Ad)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Cu)return s.COMPRESSED_RG11_EAC;if(n===Cd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rd||n===Pd||n===Id||n===Ld||n===Dd||n===Nd||n===Ud||n===Od||n===Fd||n===Bd||n===kd||n===zd||n===Gd||n===Hd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Rd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Id)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ld)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ud)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Od)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vd||n===Wd||n===Xd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Vd)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qd||n===Yd||n===Ru||n===Zd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===qd)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Yd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ru)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pa?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}function IC(r,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,vg(r)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,y,S,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),h(m,_)):_.isMeshPhongMaterial?(s(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),d(m,_),_.isMeshPhysicalMaterial&&f(m,_,v)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),g(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,y,S):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===qn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===qn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let y=e.get(_),S=y.envMap,v=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(PC.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pM),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,S){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=S*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function h(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function d(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===qn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let y=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function LC(r,e,t,n){let i={},s={};function o(y,S){let v=S.program;n.uniformBlockBinding(y,v,i[y.id])}function a(y,S){let v=i[y.id];v===void 0&&(p(y),v=l(y),i[y.id]=v,y.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(y,E);let T=e.render.frame;s[y.id]!==T&&(c(y),s[y.id]=T)}function l(y){let S=r.createBuffer(),v=y.__size,E=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,v,E),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(y){let S=i[y.id],v=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let T=0,x=v.length;T<x;T++){let w=v[T];if(Array.isArray(w))for(let D=0,R=w.length;D<R;D++)u(w[D],T,D,E);else u(w,T,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(y,S,v,E){if(d(y,S,v,E)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let D=0;D<x.length;D++){let R=x[D],H=g(R,!0);h(R,y.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,y.__data)}}function h(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function d(y,S,v,E){let T=y.value,x=S+"_"+v;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let w=E[x],D=!1;for(let R=0;R<T.length;R++)f(T[R],w,R)===!0&&(D=!0);return D}return f(T,E,x)}function f(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let E=S[v];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let S=y.uniforms,v=0,E=16;for(let x=0,w=S.length;x<w;x++){let D=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,H=D.length;R<H;R++){let z=D[R],G=Array.isArray(z.value)?z.value:[z.value],q=Array.isArray(S[x])||Array.isArray(z.value),$=v;for(let J=0,b=G.length;J<b;J++){let P=G[J],M=g(P,q),F=v%E,Q=F%M.boundary,Y=F+Q;v+=Q,Y!==0&&E-Y<M.storage&&(v+=E-Y),J===0&&($=v),v+=M.storage}let te=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new te((v-$)/Float32Array.BYTES_PER_ELEMENT),z.__offset=$}}let T=v%E;return T>0&&(v+=E-T),y.__size=v,y.__cache={},this}function g(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let S=y.target;S.removeEventListener("dispose",m),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function _(){for(let y in i)r.deleteBuffer(i[y]);i={},s={}}return{bind:o,update:a,dispose:_}}function NC(){return rs===null&&(rs=new nu(DC,16,16,Eo,Dr),rs.name="DFG_LUT",rs.minFilter=Si,rs.magFilter=Si,rs.wrapS=$r,rs.wrapT=$r,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var ZT,$T,JT,KT,QT,jT,ew,tw,nw,iw,rw,sw,ow,aw,lw,cw,uw,hw,fw,dw,pw,mw,gw,_w,xw,yw,vw,Mw,Sw,bw,Tw,ww,Ew,Aw,Cw,Rw,Pw,Iw,Lw,Dw,Nw,Uw,Ow,Fw,Bw,kw,zw,Gw,Hw,Vw,Ww,Xw,qw,Yw,Zw,$w,Jw,Kw,Qw,jw,eE,tE,nE,iE,rE,sE,oE,aE,lE,cE,uE,hE,fE,dE,pE,mE,gE,_E,xE,yE,vE,ME,SE,bE,TE,wE,EE,AE,CE,RE,PE,IE,LE,DE,NE,UE,OE,FE,BE,kE,zE,GE,HE,VE,WE,XE,qE,YE,ZE,$E,JE,KE,QE,jE,eA,tA,nA,iA,rA,sA,oA,aA,lA,cA,uA,hA,fA,dA,pA,mA,gA,_A,xA,yA,vA,MA,SA,bA,TA,wA,EA,mt,Du,Qd,AA,kv,CA,Ag,He,ss,Jd,PA,sM,zv,OA,FA,oM,aM,BA,kA,zA,Bl,KA,lM,cM,uM,hM,fM,dM,Gv,Hv,Vv,Wv,Xv,Cg,Rg,Pg,wg,Fl,z3,G3,Zv,X3,Kd,K3,j3,tC,iC,sC,lC,Lg,Dg,gC,vC,MC,SC,bC,iM,Iu,Eg,CC,RC,Ng,Ug,PC,pM,DC,rs,ep,Gl=ct(()=>{Tg();Tg();ZT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$T=`#ifdef USE_ALPHAHASH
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
#endif`,JT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,KT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ew=`#ifdef USE_AOMAP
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
#endif`,tw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nw=`#ifdef USE_BATCHING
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
#endif`,iw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ow=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aw=`#ifdef USE_IRIDESCENCE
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
#endif`,lw=`#ifdef USE_BUMPMAP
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
#endif`,cw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_w=`#define PI 3.141592653589793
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
} // validated`,xw=`vec3 transformedNormal = objectNormal;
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
#endif`,yw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ww=`#ifdef USE_ENVMAP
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
#endif`,Ew=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Aw=`#ifdef USE_ENVMAP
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
#endif`,Cw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rw=`#ifdef USE_ENVMAP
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
#endif`,Pw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nw=`#ifdef USE_GRADIENTMAP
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
}`,Uw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ow=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kw=`#ifdef USE_ANISOTROPY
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
#endif`,zw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ww=`PhysicalMaterial material;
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
#endif`,Xw=`uniform sampler2D dfgLUT;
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
}`,qw=`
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
#endif`,Yw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$w=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iE=`#if defined( USE_POINTS_UV )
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
#endif`,rE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aE=`#if defined( USE_MORPHCOLORS )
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
#endif`,lE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cE=`#ifdef USE_MORPHTARGETS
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
#endif`,uE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gE=`#ifdef USE_NORMALMAP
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
#endif`,_E=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ME=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LE=`float getShadowMask() {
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
}`,DE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NE=`#ifdef USE_SKINNING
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
#endif`,UE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OE=`#ifdef USE_SKINNING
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
#endif`,FE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GE=`#ifdef USE_TRANSMISSION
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
#endif`,HE=`#ifdef USE_TRANSMISSION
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
#endif`,VE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZE=`uniform sampler2D t2D;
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
}`,$E=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JE=`uniform float backgroundBlurriness;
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
}`,KE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jE=`#include <common>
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
}`,eA=`#if DEPTH_PACKING == 3200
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
}`,tA=`#define DISTANCE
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
}`,nA=`#define DISTANCE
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
}`,iA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sA=`uniform float scale;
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
}`,oA=`uniform vec3 diffuse;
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
}`,aA=`#include <common>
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
}`,lA=`uniform vec3 diffuse;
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
}`,cA=`#define LAMBERT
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
}`,uA=`#define LAMBERT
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
}`,hA=`#define MATCAP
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
}`,fA=`#define MATCAP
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
}`,dA=`#define NORMAL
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
}`,pA=`#define NORMAL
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
}`,mA=`#define PHONG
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
}`,gA=`#define PHONG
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
}`,_A=`#define STANDARD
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
}`,xA=`#define STANDARD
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
}`,yA=`#define TOON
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
}`,vA=`#define TOON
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
}`,MA=`uniform float size;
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
}`,SA=`uniform vec3 diffuse;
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
}`,bA=`#include <common>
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
}`,TA=`uniform vec3 color;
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
}`,wA=`uniform float rotation;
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
}`,EA=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:ZT,alphahash_pars_fragment:$T,alphamap_fragment:JT,alphamap_pars_fragment:KT,alphatest_fragment:QT,alphatest_pars_fragment:jT,aomap_fragment:ew,aomap_pars_fragment:tw,batching_pars_vertex:nw,batching_vertex:iw,begin_vertex:rw,beginnormal_vertex:sw,bsdfs:ow,iridescence_fragment:aw,bumpmap_pars_fragment:lw,clipping_planes_fragment:cw,clipping_planes_pars_fragment:uw,clipping_planes_pars_vertex:hw,clipping_planes_vertex:fw,color_fragment:dw,color_pars_fragment:pw,color_pars_vertex:mw,color_vertex:gw,common:_w,defaultnormal_vertex:xw,displacementmap_pars_vertex:yw,displacementmap_vertex:vw,emissivemap_fragment:Mw,emissivemap_pars_fragment:Sw,colorspace_fragment:bw,colorspace_pars_fragment:Tw,envmap_fragment:ww,envmap_common_pars_fragment:Ew,envmap_pars_fragment:Aw,envmap_pars_vertex:Cw,envmap_physical_pars_fragment:kw,envmap_vertex:Rw,fog_vertex:Pw,fog_pars_vertex:Iw,fog_fragment:Lw,fog_pars_fragment:Dw,gradientmap_pars_fragment:Nw,lightmap_pars_fragment:Uw,lights_lambert_fragment:Ow,lights_lambert_pars_fragment:Fw,lights_pars_begin:Bw,lights_toon_fragment:zw,lights_toon_pars_fragment:Gw,lights_phong_fragment:Hw,lights_phong_pars_fragment:Vw,lights_physical_fragment:Ww,lights_physical_pars_fragment:Xw,lights_fragment_begin:qw,lights_fragment_maps:Yw,lights_fragment_end:Zw,lightprobes_pars_fragment:$w,logdepthbuf_fragment:Jw,logdepthbuf_pars_fragment:Kw,logdepthbuf_pars_vertex:Qw,logdepthbuf_vertex:jw,map_fragment:eE,map_pars_fragment:tE,map_particle_fragment:nE,map_particle_pars_fragment:iE,metalnessmap_fragment:rE,metalnessmap_pars_fragment:sE,morphinstance_vertex:oE,morphcolor_vertex:aE,morphnormal_vertex:lE,morphtarget_pars_vertex:cE,morphtarget_vertex:uE,normal_fragment_begin:hE,normal_fragment_maps:fE,normal_pars_fragment:dE,normal_pars_vertex:pE,normal_vertex:mE,normalmap_pars_fragment:gE,clearcoat_normal_fragment_begin:_E,clearcoat_normal_fragment_maps:xE,clearcoat_pars_fragment:yE,iridescence_pars_fragment:vE,opaque_fragment:ME,packing:SE,premultiplied_alpha_fragment:bE,project_vertex:TE,dithering_fragment:wE,dithering_pars_fragment:EE,roughnessmap_fragment:AE,roughnessmap_pars_fragment:CE,shadowmap_pars_fragment:RE,shadowmap_pars_vertex:PE,shadowmap_vertex:IE,shadowmask_pars_fragment:LE,skinbase_vertex:DE,skinning_pars_vertex:NE,skinning_vertex:UE,skinnormal_vertex:OE,specularmap_fragment:FE,specularmap_pars_fragment:BE,tonemapping_fragment:kE,tonemapping_pars_fragment:zE,transmission_fragment:GE,transmission_pars_fragment:HE,uv_pars_fragment:VE,uv_pars_vertex:WE,uv_vertex:XE,worldpos_vertex:qE,background_vert:YE,background_frag:ZE,backgroundCube_vert:$E,backgroundCube_frag:JE,cube_vert:KE,cube_frag:QE,depth_vert:jE,depth_frag:eA,distance_vert:tA,distance_frag:nA,equirect_vert:iA,equirect_frag:rA,linedashed_vert:sA,linedashed_frag:oA,meshbasic_vert:aA,meshbasic_frag:lA,meshlambert_vert:cA,meshlambert_frag:uA,meshmatcap_vert:hA,meshmatcap_frag:fA,meshnormal_vert:dA,meshnormal_frag:pA,meshphong_vert:mA,meshphong_frag:gA,meshphysical_vert:_A,meshphysical_frag:xA,meshtoon_vert:yA,meshtoon_frag:vA,points_vert:MA,points_frag:SA,shadow_vert:bA,shadow_frag:TA,sprite_vert:wA,sprite_frag:EA},Du=class extends qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new iu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new dr(5,5,5),s=new In({name:"CubemapFromEquirect",uniforms:_a(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:ha});s.uniforms.tEquirect.value=t;let o=new zt(i,s),a=t.minFilter;return t.minFilter===da&&(t.minFilter=Si),new Dl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Qd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Dl(1,10,null),this._boxMesh=new zt(new dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Fs||e.mapping===wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bv(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fv(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};AA=256,kv=256,CA=512,Ag=class{constructor(e){this._cubeMapGenerator=new Qd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Pu(6/s),16),AA),a=Math.min(2*o,kv),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=jd(o,!1,!1),n.texture.minFilter=Si);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=RA());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Fs||e.mapping===wo?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Pu(i),kv),CA);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jd(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};He={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ss={basic:{uniforms:ui([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:ui([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:ui([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:ui([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:ui([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new nt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:ui([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:ui([He.points,He.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:ui([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:ui([He.common,He.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:ui([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:ui([He.sprite,He.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:ui([He.common,He.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:ui([He.lights,He.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};ss.physical={uniforms:ui([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};Jd={r:0,b:0,g:0},PA=new Ut,sM=new at;sM.set(-1,0,0,0,1,0,0,0,1);zv=256,OA=3,FA=20,oM=256,aM=16,BA=3,kA=new K,zA=new nt,Bl=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=kA}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(zA));let m=new Dl(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zv,Pu(e))}_fromTexture(e,t){e.mapping===Fs||e.mapping===wo?this._setSize(e.image.length===0?zv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jd(e,!1,!1),n=Math.log2(e)-OA;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=GA(),this._integrationMaterial=HA());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/aM);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-BA)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(oM*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=VA());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};KA={[Q0]:"LINEAR_TONE_MAPPING",[j0]:"REINHARD_TONE_MAPPING",[eg]:"CINEON_TONE_MAPPING",[Mu]:"ACES_FILMIC_TONE_MAPPING",[ng]:"AGX_TONE_MAPPING",[ig]:"NEUTRAL_TONE_MAPPING",[tg]:"CUSTOM_TONE_MAPPING"};lM=new bi,cM=new Ls(1,1),uM=new ru(1),hM=new Kc,fM=new Hf,dM=new iu,Gv=[],Hv=[],Vv=new Float32Array(16),Wv=new Float32Array(9),Xv=new Float32Array(4);Cg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x3(t.type)}},Rg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B3(t.type)}},Pg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},wg=/(\w+)(\])?(\[|\.)?/g;Fl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);k3(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};z3=37297,G3=0;Zv=new at;X3={[Q0]:"Linear",[j0]:"Reinhard",[eg]:"Cineon",[Mu]:"ACESFilmic",[ng]:"AgX",[ig]:"Neutral",[tg]:"Custom"};Kd=new K;K3=/^[ \t]*#include +<([\w\d./]+)>/gm;j3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;tC={[ua]:"SHADOWMAP_TYPE_PCF",[Nl]:"SHADOWMAP_TYPE_VSM"};iC={[wo]:"ENVMAP_MODE_REFRACTION"};sC={[K0]:"ENVMAP_BLENDING_MULTIPLY",[hv]:"ENVMAP_BLENDING_MIX",[fv]:"ENVMAP_BLENDING_ADD"};lC=0,Lg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dg(e),t.set(e,n)),n}},Dg=class{constructor(e){this.id=lC++,this.code=e,this.usedTimes=0}};gC=0;vC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MC=`uniform sampler2D shadow_pass;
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
}`,SC=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],bC=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],iM=new Ut,Iu=new K,Eg=new K;CC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RC=`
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

}`,Ng=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new su(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:CC,fragmentShader:RC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ug=class extends jr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new Ng,_={},y=t.getContextAttributes(),S=null,v=null,E=[],T=[],x=new Ce,w=null,D=null,R=new li;R.viewport=new Yt;let H=new li;H.viewport=new Yt;let z=[R,H],G=new ud,q=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let ie=E[O];return ie===void 0&&(ie=new Sl,E[O]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(O){let ie=E[O];return ie===void 0&&(ie=new Sl,E[O]=ie),ie.getGripSpace()},this.getHand=function(O){let ie=E[O];return ie===void 0&&(ie=new Sl,E[O]=ie),ie.getHandSpace()};function te(O){let ie=T.indexOf(O.inputSource);if(ie===-1)return;let ye=E[ie];ye!==void 0&&(ye.update(O.inputSource,O.frame,c||o),ye.dispatchEvent({type:O.type,data:O.inputSource}))}function J(){i.removeEventListener("select",te),i.removeEventListener("selectstart",te),i.removeEventListener("selectend",te),i.removeEventListener("squeeze",te),i.removeEventListener("squeezestart",te),i.removeEventListener("squeezeend",te),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",b);for(let O=0;O<E.length;O++){let ie=T[O];ie!==null&&(T[O]=null,E[O].disconnect(ie))}q=null,$=null,m.reset();for(let O in _)delete _[O];if(e.setRenderTarget(S),f=null,d=null,h=null,i=null,v=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),D!==null){let O=D.camera;O.fov=D.fov,O.zoom=D.zoom,O.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",te),i.addEventListener("selectstart",te),i.addEventListener("selectend",te),i.addEventListener("squeeze",te),i.addEventListener("squeezestart",te),i.addEventListener("squeezeend",te),i.addEventListener("end",J),i.addEventListener("inputsourceschange",b),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,pe=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?is:Kr,pe=y.stencil?pa:Lr);let Re={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Re),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new qi(d.textureWidth,d.textureHeight,{format:Nr,type:Ni,depthTexture:new Ls(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new qi(f.framebufferWidth,f.framebufferHeight,{format:Nr,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Y.setContext(i),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function b(O){for(let ie=0;ie<O.removed.length;ie++){let ye=O.removed[ie],pe=T.indexOf(ye);pe>=0&&(T[pe]=null,E[pe].disconnect(ye))}for(let ie=0;ie<O.added.length;ie++){let ye=O.added[ie],pe=T.indexOf(ye);if(pe===-1){for(let Re=0;Re<E.length;Re++)if(Re>=T.length){T.push(ye),pe=Re;break}else if(T[Re]===null){T[Re]=ye,pe=Re;break}if(pe===-1)break}let ve=E[pe];ve&&ve.connect(ye)}}function P(O,ie){ie===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(ie.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let ie=O.near,ye=O.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),G.near=H.near=R.near=ie,G.far=H.far=R.far=ye,(q!==G.near||$!==G.far)&&(i.updateRenderState({depthNear:G.near,depthFar:G.far}),q=G.near,$=G.far),G.layers.mask=O.layers.mask|6,R.layers.mask=G.layers.mask&-5,H.layers.mask=G.layers.mask&-3;let pe=O.parent,ve=G.cameras;P(G,pe);for(let Re=0;Re<ve.length;Re++)P(ve[Re],pe);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&O.isPerspectiveCamera&&(D={camera:O,fov:O.fov,zoom:O.zoom}),M(O,G,pe)};function M(O,ie,ye){ye===null?O.matrix.copy(ie.matrixWorld):(O.matrix.copy(ye.matrixWorld),O.matrix.invert(),O.matrix.multiply(ie.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(ie.projectionMatrix),O.projectionMatrixInverse.copy(ie.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=vl*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(O){return _[O]};let F=null;function Q(O,ie){if(u=ie.getViewerPose(c||o),p=ie,u!==null){let ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let pe=!1;ye.length!==G.cameras.length&&(G.cameras.length=0,pe=!0);for(let Le=0;Le<ye.length;Le++){let Ue=ye[Le],Te=null;if(f!==null)Te=f.getViewport(Ue);else{let Me=h.getViewSubImage(d,Ue);Te=Me.viewport,Le===0&&(e.setRenderTargetTextures(v,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(v))}let le=z[Le];le===void 0&&(le=new li,le.layers.enable(Le),le.viewport=new Yt,z[Le]=le),le.matrix.fromArray(Ue.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ue.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Te.x,Te.y,Te.width,Te.height),Le===0&&(G.matrix.copy(le.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),pe===!0&&G.cameras.push(le)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let Le=h.getDepthInformation(ye[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,i.renderState)}if(ve&&ve.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Le=0;Le<ye.length;Le++){let Ue=ye[Le].camera;if(Ue){let Te=_[Ue];Te||(Te=new su,_[Ue]=Te);let le=h.getCameraImage(Ue);Te.sourceTexture=le}}}}for(let ye=0;ye<E.length;ye++){let pe=T[ye],ve=E[ye];pe!==null&&ve!==void 0&&ve.update(pe,ie,c||o)}F&&F(O,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}let Y=new rM;Y.setAnimationLoop(Q),this.setAnimationLoop=function(O){F=O},this.dispose=function(){}}},PC=new Ut,pM=new at;pM.set(-1,0,0,0,1,0,0,0,1);DC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;ep=class{constructor(e={}){let{canvas:t=bv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ni}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=f,m=new Set([xd,_d,gd]),_=new Set([Ni,Lr,Ol,pa,dd,pd]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,x=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,H=!1,z=null,G=null,q=null,$=null;this._outputColorSpace=pn;let te=0,J=0,b=null,P=-1,M=null,F=new Yt,Q=new Yt,Y=null,O=new nt(0),ie=0,ye=t.width,pe=t.height,ve=1,Re=null,tt=null,Le=new Yt(0,0,ye,pe),Ue=new Yt(0,0,ye,pe),Te=!1,le=new _o,Me=new Vf,ge=!1,Z=!1,Se=new Ut,ke=new K,Pe=new Yt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function ze(){return b===null?ve:1}let V=n;function Ne(I,j){return t.getContext(I,j)}let Oe,Ge,xe,$e,Ee,We,N,C,ne,be,_e,Ae,Ie,U,L,B,X,A,k,ee,se,de,oe;try{let I={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ue,!1),V===null){let j="webgl2";if(V=Ne(j,I),V===null)throw Ne(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(I){throw t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),it("WebGLRenderer: "+I.message),I}function me(){Oe=new XA(V),Oe.init(),se=new AC(V,Oe),Ge=new NA(V,Oe,e,se),xe=new wC(V,Oe),Ge.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),G=V.createFramebuffer(),q=V.createFramebuffer(),$=V.createFramebuffer(),$e=new ZA(V),Ee=new hC,We=new EC(V,Oe,xe,Ee,Ge,se,$e),N=new WA(R),C=new YT(V),de=new LA(V,C),ne=new qA(V,C,$e,de),be=new JA(V,ne,C,de,$e),A=new $A(V,Ge,We),L=new UA(Ee),_e=new uC(R,N,Oe,Ge,de,L),Ae=new IC(R,Ee),Ie=new dC,U=new yC(Oe),X=new IA(R,N,xe,be,p,l),B=new TC(R,be,Ge),oe=new LC(V,$e,Ge,xe),k=new DA(V,Oe,$e),ee=new YA(V,Oe,$e),$e.programs=_e.programs,R.capabilities=Ge,R.extensions=Oe,R.properties=Ee,R.renderLists=Ie,R.shadowMap=B,R.state=xe,R.info=$e}g!==Ni&&(D=new QA(g,t.width,t.height,a,i,s));let W=new Ug(R,V);this.xr=W,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=Oe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Oe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(I){I===void 0||I===ve||(ve=I,this.setSize(ye,pe,!1))},this.getSize=function(I){return I.set(ye,pe)},this.setSize=function(I,j,fe=!0){if(W.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=I,pe=j,t.width=Math.floor(I*ve),t.height=Math.floor(j*ve),fe===!0&&(t.style.width=I+"px",t.style.height=j+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(ye*ve,pe*ve).floor()},this.setDrawingBufferSize=function(I,j,fe){ye=I,pe=j,ve=fe,t.width=Math.floor(I*fe),t.height=Math.floor(j*fe),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,I,j)},this.setEffects=function(I){if(g===Ni){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let j=0;j<I.length;j++)if(I[j].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(F)},this.getViewport=function(I){return I.copy(Le)},this.setViewport=function(I,j,fe,ae){I.isVector4?Le.set(I.x,I.y,I.z,I.w):Le.set(I,j,fe,ae),xe.viewport(F.copy(Le).multiplyScalar(ze()).round())},this.getScissor=function(I){return I.copy(Ue)},this.setScissor=function(I,j,fe,ae){I.isVector4?Ue.set(I.x,I.y,I.z,I.w):Ue.set(I,j,fe,ae),xe.scissor(Q.copy(Ue).multiplyScalar(ze()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(I){xe.setScissorTest(Te=I)},this.setOpaqueSort=function(I){Re=I},this.setTransparentSort=function(I){tt=I},this.getClearColor=function(I){return I.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,fe=!0){let ae=0;if(I){let ce=!1;if(b!==null){let Fe=b.texture.format;ce=m.has(Fe)}if(ce){let Fe=b.texture.type,Ye=_.has(Fe),Be=X.getClearColor(),Ve=X.getClearAlpha(),et=Be.r,st=Be.g,At=Be.b;Ye?(y[0]=et,y[1]=st,y[2]=At,y[3]=Ve,V.clearBufferuiv(V.COLOR,0,y)):(S[0]=et,S[1]=st,S[2]=At,S[3]=Ve,V.clearBufferiv(V.COLOR,0,S))}else ae|=V.COLOR_BUFFER_BIT}j&&(ae|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(ae|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&V.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),z=I},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),D!==null&&D.dispose(),X.dispose(),Ie.dispose(),U.dispose(),We.dispose(),Ee.dispose(),N.dispose(),be.dispose(),ne.dispose(),de.dispose(),oe.dispose(),_e.dispose(),W.dispose(),W.removeEventListener("sessionstart",wt),W.removeEventListener("sessionend",Et),$t.stop()};function re(I){I.preventDefault(),gg("WebGLRenderer: Context Lost."),H=!0}function he(){gg("WebGLRenderer: Context Restored."),H=!1;let I=$e.autoReset,j=B.enabled,fe=B.autoUpdate,ae=B.needsUpdate,ce=B.type;me(),$e.autoReset=I,B.enabled=j,B.autoUpdate=fe,B.needsUpdate=ae,B.type=ce}function ue(I){it("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function we(I){let j=I.target;j.removeEventListener("dispose",we),je(j)}function je(I){Qe(I),Ee.remove(I)}function Qe(I){let j=Ee.get(I).programs;j!==void 0&&(j.forEach(function(fe){_e.releaseProgram(fe)}),(I.isShaderMaterial||I.isNodeMaterial)&&_e.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,fe,ae,ce,Fe){j===null&&(j=De);let Ye=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,Be=Ji(I,j,fe,ae,ce);xe.setMaterial(ae,Ye);let Ve=fe.index,et=1;if(ae.wireframe===!0){if(Ve=ne.getWireframeAttribute(fe),Ve===void 0)return;et=2}let st=fe.drawRange,At=fe.attributes.position,Ke=st.start*et,vt=(st.start+st.count)*et;Fe!==null&&(Ke=Math.max(Ke,Fe.start*et),vt=Math.min(vt,(Fe.start+Fe.count)*et)),Ve!==null?(Ke=Math.max(Ke,0),vt=Math.min(vt,Ve.count)):At!=null&&(Ke=Math.max(Ke,0),vt=Math.min(vt,At.count));let un=vt-Ke;if(un<0||un===1/0)return;de.setup(ce,ae,Be,fe,Ve);let Jt,Xt=k;if(Ve!==null&&(Jt=C.get(Ve),Xt=ee,Xt.setIndex(Jt)),ce.isMesh)ae.wireframe===!0?(xe.setLineWidth(ae.wireframeLinewidth*ze()),Xt.setMode(V.LINES)):Xt.setMode(V.TRIANGLES);else if(ce.isLine){let Zn=ae.linewidth;Zn===void 0&&(Zn=1),xe.setLineWidth(Zn*ze()),ce.isLineSegments?Xt.setMode(V.LINES):ce.isLineLoop?Xt.setMode(V.LINE_LOOP):Xt.setMode(V.LINE_STRIP)}else ce.isPoints?Xt.setMode(V.POINTS):ce.isSprite&&Xt.setMode(V.TRIANGLES);if(ce.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Xt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Zn=ce._multiDrawStarts,Ze=ce._multiDrawCounts,fi=ce._multiDrawCount,Ft=Ve?C.get(Ve).bytesPerElement:1,Po=Ee.get(ae).currentProgram.getUniforms();for(let $n=0;$n<fi;$n++)Po.setValue(V,"_gl_DrawID",$n),Xt.render(Zn[$n]/Ft,Ze[$n])}else if(ce.isInstancedMesh)Xt.renderInstances(Ke,un,ce.count);else if(fe.isInstancedBufferGeometry){let Zn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ze=Math.min(fe.instanceCount,Zn);Xt.renderInstances(Ke,un,Ze)}else Xt.render(Ke,un)};function lt(I,j,fe,ae){z!==null&&I.isNodeMaterial&&z.setObject(ae,I),ge===!0&&L.setState(I,fe,!1),I.transparent===!0&&I.side===Tn&&I.forceSinglePass===!1?(I.side=qn,I.needsUpdate=!0,Yn(I,j,ae),I.side=To,I.needsUpdate=!0,Yn(I,j,ae),I.side=Tn):Yn(I,j,ae)}this.compile=function(I,j,fe=null){fe===null&&(fe=I),z!==null&&z.renderStart(I,j,fe),T=U.get(fe),T.init(j),w.push(T),fe.traverseVisible(function(ce){ce.isLight&&ce.layers.test(j.layers)&&(T.pushLight(ce),ce.castShadow&&T.pushShadow(ce))}),I!==fe&&I.traverseVisible(function(ce){ce.isLight&&ce.layers.test(j.layers)&&(T.pushLight(ce),ce.castShadow&&T.pushShadow(ce))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),Z=this.localClippingEnabled,ge=L.init(this.clippingPlanes,Z),ge===!0&&L.setGlobalState(this.clippingPlanes,j),z!==null&&B.render(T.state.shadowsArray,fe,j);let ae=new Set;return I.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Fe=ce.material;if(Fe)if(Array.isArray(Fe))for(let Ye=0;Ye<Fe.length;Ye++){let Be=Fe[Ye];lt(Be,fe,j,ce),ae.add(Be)}else lt(Fe,fe,j,ce),ae.add(Fe)}),T=w.pop(),z!==null&&z.renderEnd(),ae},this.compileAsync=function(I,j,fe=null){let ae=this.compile(I,j,fe);return new Promise(ce=>{function Fe(){if(ae.forEach(function(Ye){let Ve=Ee.get(Ye).currentProgram;(Ve===void 0||Ve.isReady())&&ae.delete(Ye)}),ae.size===0){ce(I);return}setTimeout(Fe,10)}Oe.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let gt=null;function Ot(I){gt&&gt(I)}function wt(){$t.stop()}function Et(){$t.start()}let $t=new rM;$t.setAnimationLoop(Ot),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(I){gt=I,W.setAnimationLoop(I),I===null?$t.stop():$t.start()},W.addEventListener("sessionstart",wt),W.addEventListener("sessionend",Et),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;z!==null&&z.renderStart(I,j);let fe=W.enabled===!0&&W.isPresenting===!0,ae=D!==null&&(b===null||fe)&&D.begin(R,b);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(j),j=W.getCamera()),I.isScene===!0&&I.onBeforeRender(R,I,j,b),T=U.get(I,w.length),T.init(j),T.state.textureUnits=We.getTextureUnits(),w.push(T),Se.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?Me.setFromArrayCamera(j):le.setFromProjectionMatrix(Se,lr,j.reversedDepth),Z=this.localClippingEnabled,ge=L.init(this.clippingPlanes,Z),E=Ie.get(I,x.length),E.init(),x.push(E),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let Ye=R.xr.getDepthSensingMesh();Ye!==null&&Rt(Ye,j,-1/0,R.sortObjects)}Rt(I,j,0,R.sortObjects),E.finish(),z!==null&&z.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(Re,tt),Xe=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Xe&&X.addToRenderList(E,I),this.info.autoReset===!0&&this.info.reset(),ge===!0&&L.beginShadows();let ce=T.state.shadowsArray;if(B.render(ce,I,j),ge===!0&&L.endShadows(),(ae&&D.hasRenderPass())===!1){let Ye=E.opaque,Be=E.transmissive;if(T.setupLights(),j.isArrayCamera){let Ve=j.cameras;if(Be.length>0)for(let et=0,st=Ve.length;et<st;et++){let At=Ve[et];hi(Ye,Be,I,At)}Xe&&X.render(I);for(let et=0,st=Ve.length;et<st;et++){let At=Ve[et];wn(E,I,At,At.viewport)}}else Be.length>0&&hi(Ye,Be,I,j),Xe&&X.render(I),wn(E,I,j)}b!==null&&J===0&&(We.updateMultisampleRenderTarget(b),We.updateRenderTargetMipmap(b)),ae&&D.end(R),I.isScene===!0&&I.onAfterRender(R,I,j),de.resetDefaultState(),P=-1,M=null,w.pop(),w.length>0?(T=w[w.length-1],We.setTextureUnits(T.state.textureUnits),ge===!0&&L.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,z!==null&&z.renderEnd()};function Rt(I,j,fe,ae){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)fe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let Ye=j.isArrayCamera?Me:le;if(!I.frustumCulled||I.intersectsFrustum(Ye)){ae&&Pe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Se);let Be=be.update(I),Ve=I.material;Ve.visible&&E.push(I,Be,Ve,fe,Pe.z,null,j)}}else if(I.isMesh||I.isLine||I.isPoints){let Ye=j.isArrayCamera?Me:le;if(!I.frustumCulled||I.intersectsFrustum(Ye)){let Be=be.update(I),Ve=I.material;if(ae&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Pe.copy(I.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Pe.copy(Be.boundingSphere.center)),Pe.applyMatrix4(I.matrixWorld).applyMatrix4(Se)),Array.isArray(Ve)){let et=Be.groups;for(let st=0,At=et.length;st<At;st++){let Ke=et[st],vt=Ve[Ke.materialIndex];vt&&vt.visible&&E.push(I,Be,vt,fe,Pe.z,Ke,j)}}else Ve.visible&&E.push(I,Be,Ve,fe,Pe.z,null,j)}}}let Fe=I.children;for(let Ye=0,Be=Fe.length;Ye<Be;Ye++)Rt(Fe[Ye],j,fe,ae)}function wn(I,j,fe,ae){let{opaque:ce,transmissive:Fe,transparent:Ye}=I;T.setupLightsView(fe),ge===!0&&L.setGlobalState(R.clippingPlanes,fe),ae&&xe.viewport(F.copy(ae)),ce.length>0&&Mt(ce,j,fe),Fe.length>0&&Mt(Fe,j,fe),Ye.length>0&&Mt(Ye,j,fe),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function hi(I,j,fe,ae){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ae.id]===void 0){let Ke=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ae.id]=new qi(1,1,{generateMipmaps:!0,type:Ke?Dr:Ni,minFilter:da,samples:Math.max(4,Ge.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Fe=T.state.transmissionRenderTarget[ae.id],Ye=ae.viewport||F;Fe.setSize(Ye.z*R.transmissionResolutionScale,Ye.w*R.transmissionResolutionScale);let Be=R.getRenderTarget(),Ve=R.getActiveCubeFace(),et=R.getActiveMipmapLevel();R.setRenderTarget(Fe),R.getClearColor(O),ie=R.getClearAlpha(),ie<1&&R.setClearColor(16777215,.5),R.clear(),Xe&&X.render(fe);let st=R.toneMapping;R.toneMapping=ns;let At=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),T.setupLightsView(ae),ge===!0&&L.setGlobalState(R.clippingPlanes,ae),Mt(I,fe,ae),We.updateMultisampleRenderTarget(Fe),We.updateRenderTargetMipmap(Fe),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let vt=0,un=j.length;vt<un;vt++){let Jt=j[vt],{object:Xt,geometry:Zn,material:Ze,group:fi}=Jt;if(Ze.side===Tn&&Xt.layers.test(ae.layers)){let Ft=Ze.side;Ze.side=qn,Ze.needsUpdate=!0,_t(Xt,fe,ae,Zn,Ze,fi),Ze.side=Ft,Ze.needsUpdate=!0,Ke=!0}}Ke===!0&&(We.updateMultisampleRenderTarget(Fe),We.updateRenderTargetMipmap(Fe))}R.setRenderTarget(Be,Ve,et),R.setClearColor(O,ie),At!==void 0&&(ae.viewport=At),R.toneMapping=st}function Mt(I,j,fe){let ae=j.isScene===!0?j.overrideMaterial:null;for(let ce=0,Fe=I.length;ce<Fe;ce++){let Ye=I[ce],{object:Be,geometry:Ve,group:et}=Ye,st=Ye.material;st.allowOverride===!0&&ae!==null&&(st=ae),Be.layers.test(fe.layers)&&_t(Be,j,fe,Ve,st,et)}}function _t(I,j,fe,ae,ce,Fe){z!==null&&ce.isNodeMaterial&&z.setObject(I,ce),I.onBeforeRender(R,j,fe,ae,ce,Fe),I.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ce.onBeforeRender(R,j,fe,ae,I,Fe),ce.transparent===!0&&ce.side===Tn&&ce.forceSinglePass===!1?(ce.side=qn,ce.needsUpdate=!0,R.renderBufferDirect(fe,j,ae,ce,I,Fe),ce.side=To,ce.needsUpdate=!0,R.renderBufferDirect(fe,j,ae,ce,I,Fe),ce.side=Tn):R.renderBufferDirect(fe,j,ae,ce,I,Fe),I.onAfterRender(R,j,fe,ae,ce,Fe)}function St(I){let j=0;for(let fe of I)fe.texture!==null&&j++;return j}function Yn(I,j,fe){j.isScene!==!0&&(j=De);let ae=Ee.get(I),ce=T.state.lights,Fe=T.state.shadowsArray,Ye=ce.state.version,Be=_e.getParameters(I,ce.state,Fe,j,fe,T.state.lightProbeGridArray),Ve=_e.getProgramCacheKey(Be),et=ae.programs;ae.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?j.environment:null,ae.fog=j.fog;let st=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ae.envMap=N.get(I.envMap||ae.environment,st),ae.envMapRotation=ae.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,et===void 0&&(I.addEventListener("dispose",we),et=new Map,ae.programs=et,ae.programVariants=new Map);let At=et.get(Ve);if(At!==void 0){if(ae.currentProgram===At&&ae.lightsStateVersion===Ye)return cn(I,Be),At}else Be.uniforms=_e.getUniforms(I),z!==null&&I.isNodeMaterial&&z.build(I,fe,Be),I.onBeforeCompile(Be,R),At=_e.acquireProgram(Be,Ve),et.set(Ve,At),ae.uniforms=Be.uniforms;let Ke=ae.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ke.clippingPlanes=L.uniform),cn(I,Be),ae.needsLights=ku(I),ae.lightsStateVersion=Ye,ae.needsLights&&(Ke.ambientLightColor.value=ce.state.ambient,Ke.sunLights.value=ce.state.sun,Ke.sunLightShadows.value=ce.state.sunShadow,Ke.directionalLights.value=ce.state.directional,Ke.directionalLightShadows.value=ce.state.directionalShadow,Ke.spotLights.value=ce.state.spot,Ke.spotLightShadows.value=ce.state.spotShadow,Ke.rectAreaLights.value=ce.state.rectArea,Ke.ltc_1.value=ce.state.rectAreaLTC1,Ke.ltc_2.value=ce.state.rectAreaLTC2,Ke.pointLights.value=ce.state.point,Ke.pointLightShadows.value=ce.state.pointShadow,Ke.hemisphereLights.value=ce.state.hemi,Ke.sunShadowMatrix.value=ce.state.sunShadowMatrix,Ke.sunShadowCascade.value=ce.state.sunShadowCascade,Ke.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,Ke.spotLightMatrix.value=ce.state.spotLightMatrix,Ke.spotLightMap.value=ce.state.spotLightMap,Ke.pointShadowMatrix.value=ce.state.pointShadowMatrix),ae.numLightProbeGrids=St(T.state.lightProbeGridArray),ae.currentProgram=At,ae.uniformsList=null,At}function yr(I,j,fe,ae,ce){let Fe=Ee.get(I),Ye=Fe.currentProgram.id+","+ae+","+ce,Be=Fe.programVariants.get(Ye);return Be===void 0?(Be=Yn(I,j,fe),Fe.programVariants.set(Ye,Be)):(Fe.currentProgram=Be,Fe.uniformsList=null,Fe.outputColorSpace=ae,Fe.toneMapping=ce),Be}function gn(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=Fl.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function cn(I,j){let fe=Ee.get(I);fe.outputColorSpace=j.outputColorSpace,fe.batching=j.batching,fe.batchingColor=j.batchingColor,fe.instancing=j.instancing,fe.instancingColor=j.instancingColor,fe.instancingMorph=j.instancingMorph,fe.skinning=j.skinning,fe.morphTargets=j.morphTargets,fe.morphNormals=j.morphNormals,fe.morphColors=j.morphColors,fe.morphTargetsCount=j.morphTargetsCount,fe.numClippingPlanes=j.numClippingPlanes,fe.numIntersection=j.numClipIntersection,fe.vertexAlphas=j.vertexAlphas,fe.vertexTangents=j.vertexTangents,fe.toneMapping=j.toneMapping}function Ji(I,j,fe,ae,ce){j.isScene!==!0&&(j=De),We.resetTextureUnits();let Fe=j.fog,Ye=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?j.environment:null,Be=b===null?R.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ct.workingColorSpace,Ve=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,et=N.get(ae.envMap||Ye,Ve),st=ae.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,At=!!fe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ke=!!fe.morphAttributes.position,vt=!!fe.morphAttributes.normal,un=!!fe.morphAttributes.color,Jt=ns;ae.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Jt=R.toneMapping);let Xt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Zn=Xt!==void 0?Xt.length:0,Ze=Ee.get(ae),fi=T.state.lights;if(ge===!0&&(Z===!0||I!==M)){let Qt=I===M&&ae.id===P;L.setState(ae,I,Qt)}let Ft=!1,Po=!1;ae.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==fi.state.version||ce.isBatchedMesh&&Ze.batching===!1||!ce.isBatchedMesh&&Ze.batching===!0||ce.isBatchedMesh&&Ze.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&Ze.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&Ze.instancing===!1||!ce.isInstancedMesh&&Ze.instancing===!0||ce.isSkinnedMesh&&Ze.skinning===!1||!ce.isSkinnedMesh&&Ze.skinning===!0||ce.isInstancedMesh&&Ze.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Ze.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Ze.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Ze.instancingMorph===!1&&ce.morphTexture!==null||Ze.envMap!==et||ae.fog===!0&&Ze.fog!==Fe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==L.numPlanes||Ze.numIntersection!==L.numIntersection)||Ze.vertexAlphas!==st||Ze.vertexTangents!==At||Ze.morphTargets!==Ke||Ze.morphNormals!==vt||Ze.morphColors!==un||Ze.morphTargetsCount!==Zn||Ze.numLightProbeGrids!==St(T.state.lightProbeGridArray)?Ft=!0:(Ze.outputColorSpace!==Be||Ze.toneMapping!==Jt)&&(Po=!0):(Ft=!0,Ze.__version=ae.version);let $n=Ze.currentProgram;(Ft===!0||Po===!0)&&($n=Po===!0?yr(ae,j,ce,Be,Jt):Yn(ae,j,ce),z&&ae.isNodeMaterial&&z.onUpdateProgram(ae,$n,Ze));let zu=!1,Vs=!1,Io=!1,Nt=$n.getUniforms(),Bn=Ze.uniforms;if(xe.useProgram($n.program)&&(zu=!0,Vs=!0,Io=!0),ae.id!==P&&(P=ae.id,Vs=!0),zu||M!==I){xe.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Nt.setValue(V,"projectionMatrix",I.projectionMatrix),Nt.setValue(V,"viewMatrix",I.matrixWorldInverse);let Ln=Nt.map.cameraPosition;Ln!==void 0&&Ln.setValue(V,ke.setFromMatrixPosition(I.matrixWorld)),Ge.logarithmicDepthBuffer&&Nt.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Nt.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,Vs=!0,Io=!0)}if(Ze.needsLights&&(fi.state.sunShadowMap.length>0&&Nt.setValue(V,"sunShadowMap",fi.state.sunShadowMap,We),fi.state.directionalShadowMap.length>0&&Nt.setValue(V,"directionalShadowMap",fi.state.directionalShadowMap,We),fi.state.spotShadowMap.length>0&&Nt.setValue(V,"spotShadowMap",fi.state.spotShadowMap,We),fi.state.pointShadowMap.length>0&&Nt.setValue(V,"pointShadowMap",fi.state.pointShadowMap,We)),ce.isSkinnedMesh){Nt.setOptional(V,ce,"bindMatrix"),Nt.setOptional(V,ce,"bindMatrixInverse");let Qt=ce.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Nt.setValue(V,"boneTexture",Qt.boneTexture,We))}ce.isBatchedMesh&&(Nt.setOptional(V,ce,"batchingTexture"),Nt.setValue(V,"batchingTexture",ce._matricesTexture,We),Nt.setOptional(V,ce,"batchingIdTexture"),Nt.setValue(V,"batchingIdTexture",ce._indirectTexture,We),Nt.setOptional(V,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Nt.setValue(V,"batchingColorTexture",ce._colorsTexture,We));let vr=fe.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&A.update(ce,fe,$n),(Vs||Ze.receiveShadow!==ce.receiveShadow)&&(Ze.receiveShadow=ce.receiveShadow,Nt.setValue(V,"receiveShadow",ce.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&j.environment!==null&&(Bn.envMapIntensity.value=j.environmentIntensity),Bn.dfgLUT!==void 0&&(Bn.dfgLUT.value=NC()),Vs){if(Nt.setValue(V,"toneMappingExposure",R.toneMappingExposure),Ze.needsLights&&Xl(Bn,Io),Fe&&ae.fog===!0&&Ae.refreshFogUniforms(Bn,Fe),Ae.refreshMaterialUniforms(Bn,ae,ve,pe,T.state.transmissionRenderTarget[I.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Qt=v,Ln=0;for(let Or of T.state.lightProbeGridArray)Or.texture!==null&&(Qt.textures[Ln]=Or.texture,Qt.min[Ln]=Or.boundingBox.min,Qt.max[Ln]=Or.boundingBox.max,Qt.resolution[Ln]=Or.resolution,Qt.intensity[Ln]=Or.intensity,Ln++);for(let Or in Qt)Qt[Or].length=Ln;Bn.probesSH.value=Qt.textures,Bn.probesMin.value=Qt.min,Bn.probesMax.value=Qt.max,Bn.probesResolution.value=Qt.resolution,Bn.probesIntensity.value=Qt.intensity}Fl.upload(V,gn(Ze),Bn,We)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Fl.upload(V,gn(Ze),Bn,We),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Nt.setValue(V,"center",ce.center),Nt.setValue(V,"modelViewMatrix",ce.modelViewMatrix),Nt.setValue(V,"normalMatrix",ce.normalMatrix),Nt.setValue(V,"modelMatrix",ce.matrixWorld),ae.uniformsGroups!==void 0){let Qt=ae.uniformsGroups;for(let Ln=0,Or=Qt.length;Ln<Or;Ln++){let Qg=Qt[Ln];oe.update(Qg,$n),oe.bind(Qg,$n)}}return $n}function Xl(I,j){I.ambientLightColor.needsUpdate=j,I.sunLights.needsUpdate=j,I.sunLightShadows.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function ku(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(I,j,fe){let ae=Ee.get(I);ae.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Ee.get(I.texture).__webglTexture=j,Ee.get(I.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:fe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let fe=Ee.get(I);fe.__webglFramebuffer=j,fe.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,fe=0){b=I,te=j,J=fe;let ae=null,ce=!1,Fe=!1;if(I){let Be=Ee.get(I);if(Be.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(V.FRAMEBUFFER,Be.__webglFramebuffer),F.copy(I.viewport),Q.copy(I.scissor),Y=I.scissorTest,xe.viewport(F),xe.scissor(Q),xe.setScissorTest(Y),P=-1;return}else if(Be.__webglFramebuffer===void 0)We.setupRenderTarget(I);else if(Be.__hasExternalTextures)We.rebindTextures(I,Ee.get(I.texture).__webglTexture,Ee.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let st=I.depthTexture;if(Be.__boundDepthTexture!==st){if(st!==null&&Ee.has(st)&&(I.width!==st.image.width||I.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(I)}}let Ve=I.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Fe=!0);let et=Ee.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(et[j])?ae=et[j][fe]:ae=et[j],ce=!0):I.samples>0&&We.useMultisampledRTT(I)===!1?ae=Ee.get(I).__webglMultisampledFramebuffer:Array.isArray(et)?ae=et[fe]:ae=et,F.copy(I.viewport),Q.copy(I.scissor),Y=I.scissorTest}else F.copy(Le).multiplyScalar(ve).round(),Q.copy(Ue).multiplyScalar(ve).round(),Y=Te;if(fe!==0&&(ae=G),xe.bindFramebuffer(V.FRAMEBUFFER,ae)&&xe.drawBuffers(I,ae),xe.viewport(F),xe.scissor(Q),xe.setScissorTest(Y),ce){let Be=Ee.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,Be.__webglTexture,fe)}else if(Fe){let Be=j;for(let Ve=0;Ve<I.textures.length;Ve++){let et=Ee.get(I.textures[Ve]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ve,et.__webglTexture,fe,Be)}}else if(I!==null&&fe!==0){let Be=Ee.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Be.__webglTexture,fe)}P=-1};function Hs(I){let j=Ee.get(I);return(j.__readFormat!==I.format||j.__readType!==I.type)&&(j.__readFormat=I.format,j.__readType=I.type,j.__formatReadable=Ge.textureFormatReadable(I.format),j.__typeReadable=Ge.textureTypeReadable(I.type)),j}this.readRenderTargetPixels=function(I,j,fe,ae,ce,Fe,Ye,Be=0){if(!(I&&I.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ee.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ve=Ve[Ye]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let et=xe.getBoundFramebuffer(V.READ_FRAMEBUFFER);xe.bindFramebuffer(V.READ_FRAMEBUFFER,Ve);try{let st=I.textures[Be],At=st.format,Ke=st.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Be);let vt=Hs(st);if(vt.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-ae&&fe>=0&&fe<=I.height-ce&&V.readPixels(j,fe,ae,ce,se.convert(At),se.convert(Ke),Fe)}finally{xe.bindFramebuffer(V.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(I,j,fe,ae,ce,Fe,Ye,Be=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ee.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ve=Ve[Ye]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(j>=0&&j<=I.width-ae&&fe>=0&&fe<=I.height-ce){let et=xe.getBoundFramebuffer(V.READ_FRAMEBUFFER);xe.bindFramebuffer(V.READ_FRAMEBUFFER,Ve);let st=I.textures[Be],At=st.format,Ke=st.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Be);let vt=Hs(st);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,un),V.bufferData(V.PIXEL_PACK_BUFFER,Fe.byteLength,V.STREAM_READ),V.readPixels(j,fe,ae,ce,se.convert(At),se.convert(Ke),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(V.READ_FRAMEBUFFER,et);let Jt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await wv(V,Jt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,un),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Fe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(un),V.deleteSync(Jt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,fe=0){let ae=Math.pow(2,-fe),ce=Math.floor(I.image.width*ae),Fe=Math.floor(I.image.height*ae),Ye=j!==null?j.x:0,Be=j!==null?j.y:0;We.setTexture2D(I,0),xe.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,fe,0,0,Ye,Be,ce,Fe),xe.unbindTexture()},this.copyTextureToTexture=function(I,j,fe=null,ae=null,ce=0,Fe=0){let Ye,Be,Ve,et,st,At,Ke,vt,un,Jt=I.isCompressedTexture?I.mipmaps[Fe]:I.image;if(fe!==null)Ye=fe.max.x-fe.min.x,Be=fe.max.y-fe.min.y,Ve=fe.isBox3?fe.max.z-fe.min.z:1,et=fe.min.x,st=fe.min.y,At=fe.isBox3?fe.min.z:0;else{let Nt=Math.pow(2,-ce);Ye=Math.floor(I.width*Nt),Be=Math.floor(I.height*Nt),I.isDataArrayTexture?Ve=Jt.depth:I.isData3DTexture?Ve=Math.floor(Jt.depth*Nt):Ve=1,et=0,st=0,At=0}ae!==null?(Ke=ae.x,vt=ae.y,un=ae.z):(Ke=0,vt=0,un=0);let Xt=se.convert(j.format),Zn=se.convert(j.type),Ze;j.isData3DTexture?(We.setTexture3D(j,0),Ze=V.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(We.setTexture2DArray(j,0),Ze=V.TEXTURE_2D_ARRAY):(We.setTexture2D(j,0),Ze=V.TEXTURE_2D),xe.activeTexture(V.TEXTURE0),xe.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),xe.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),xe.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);let fi=xe.getParameter(V.UNPACK_ROW_LENGTH),Ft=xe.getParameter(V.UNPACK_IMAGE_HEIGHT),Po=xe.getParameter(V.UNPACK_SKIP_PIXELS),$n=xe.getParameter(V.UNPACK_SKIP_ROWS),zu=xe.getParameter(V.UNPACK_SKIP_IMAGES);xe.pixelStorei(V.UNPACK_ROW_LENGTH,Jt.width),xe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Jt.height),xe.pixelStorei(V.UNPACK_SKIP_PIXELS,et),xe.pixelStorei(V.UNPACK_SKIP_ROWS,st),xe.pixelStorei(V.UNPACK_SKIP_IMAGES,At);let Vs=I.isDataArrayTexture||I.isData3DTexture,Io=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let Nt=Ee.get(I),Bn=Ee.get(j),vr=Ee.get(Nt.__renderTarget),Qt=Ee.get(Bn.__renderTarget);xe.bindFramebuffer(V.READ_FRAMEBUFFER,vr.__webglFramebuffer),xe.bindFramebuffer(V.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Ln=0;Ln<Ve;Ln++)Vs&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ee.get(I).__webglTexture,ce,At+Ln),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ee.get(j).__webglTexture,Fe,un+Ln)),V.blitFramebuffer(et,st,et+Ye,st+Be,Ke,vt,Ke+Ye,vt+Be,V.DEPTH_BUFFER_BIT,V.NEAREST);xe.bindFramebuffer(V.READ_FRAMEBUFFER,null),xe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ce!==0||I.isRenderTargetTexture||Ee.has(I)){let Nt=Ee.get(I),Bn=Ee.get(j);xe.bindFramebuffer(V.READ_FRAMEBUFFER,q),xe.bindFramebuffer(V.DRAW_FRAMEBUFFER,$);for(let vr=0;vr<Ve;vr++)Vs?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.__webglTexture,ce,At+vr):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Nt.__webglTexture,ce),Io?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bn.__webglTexture,Fe,un+vr):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Bn.__webglTexture,Fe),ce!==0?V.blitFramebuffer(et,st,et+Ye,st+Be,Ke,vt,Ke+Ye,vt+Be,V.COLOR_BUFFER_BIT,V.NEAREST):Io?V.copyTexSubImage3D(Ze,Fe,Ke,vt,un+vr,et,st,Ye,Be):V.copyTexSubImage2D(Ze,Fe,Ke,vt,et,st,Ye,Be);xe.bindFramebuffer(V.READ_FRAMEBUFFER,null),xe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Io?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Ze,Fe,Ke,vt,un,Ye,Be,Ve,Xt,Zn,Jt.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(Ze,Fe,Ke,vt,un,Jt.width,Jt.height,Ve,Xt,Jt.data):V.texSubImage3D(Ze,Fe,Ke,vt,un,Ye,Be,Ve,Xt,Zn,Jt):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Fe,Ke,vt,Ye,Be,Xt,Zn,Jt.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Fe,Ke,vt,Jt.width,Jt.height,Xt,Jt.data):V.texSubImage2D(V.TEXTURE_2D,Fe,Ke,vt,Ye,Be,Xt,Zn,Jt);xe.pixelStorei(V.UNPACK_ROW_LENGTH,fi),xe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ft),xe.pixelStorei(V.UNPACK_SKIP_PIXELS,Po),xe.pixelStorei(V.UNPACK_SKIP_ROWS,$n),xe.pixelStorei(V.UNPACK_SKIP_IMAGES,zu),Fe===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&V.generateMipmap(Ze),xe.unbindTexture()},this.initRenderTarget=function(I){Ee.get(I).__webglFramebuffer===void 0&&We.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?We.setTextureCube(I,0):I.isData3DTexture?We.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?We.setTexture2DArray(I,0):We.setTexture2D(I,0),xe.unbindTexture()},this.resetState=function(){te=0,J=0,b=null,xe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}});function gr(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Nu.copy(e),Nu[n]=0,Nu.normalize();let c=.5*o/(o+a),u=1-Nu.angleTo(r)/l;return Math.sign(Nu[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Nu,ks,Fg=ct(()=>{Gl();Nu=new K;ks=class r extends dr{constructor(e=1,t=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new K,c=new K,u=new K(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new K,m=.5/o;for(let _=0,y=0;_<h.length;_+=3,y+=2)switch(l.fromArray(h,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[_+0]=u.x*Math.sign(l.x)+c.x*s,h[_+1]=u.y*Math.sign(l.y)+c.y*s,h[_+2]=u.z*Math.sign(l.z)+c.z*s,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/p)){case 0:g.set(1,0,0),f[y+0]=gr(g,c,"z","y",s,n),f[y+1]=1-gr(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),f[y+0]=1-gr(g,c,"z","y",s,n),f[y+1]=1-gr(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),f[y+0]=1-gr(g,c,"x","z",s,e),f[y+1]=gr(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),f[y+0]=1-gr(g,c,"x","z",s,e),f[y+1]=1-gr(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),f[y+0]=1-gr(g,c,"x","y",s,e),f[y+1]=1-gr(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),f[y+0]=gr(g,c,"x","y",s,e),f[y+1]=1-gr(g,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}}});function ip(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Kt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<r.length;++u){let h=r[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=r[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=mM(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let g=0;g<o[u].length;++g)f.push(o[u][g][d]);let p=mM(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function mM(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?wi:u.gpuType;if(i===-1&&(i=h),i!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new bn(o,t,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let g=u.getComponent(d,p);a.setComponent(d+h,p,g)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}var UC,S5,Bg=ct(()=>{Gl();UC=new Float64Array(1),S5=new Int32Array(UC.buffer)});function _M({M:r}){let e=(b,P={})=>new Os({color:b,roughness:.4,metalness:0,...P}),t=b=>e(b,{roughness:.28,clearcoat:1,clearcoatRoughness:.12}),n={black:e(1512218,{roughness:.35,clearcoat:.6}),rubber:e(1841695,{roughness:.85}),steel:e(13225686,{metalness:1,roughness:.27}),dsteel:e(7172991,{metalness:1,roughness:.38}),gold:e(14920524,{metalness:1,roughness:.22}),white:t(16249838),cream:e(15984340,{roughness:.75}),blue:t(2052003),red:t(13837103),yellow:t(16763167),green:t(3116891),navy:t(1583437),leather:e(7216938,{roughness:.6,clearcoat:.25,clearcoatRoughness:.5}),wood:e(8014379,{roughness:.55,clearcoat:.3}),paper:e(16775920,{roughness:.9}),kraft:e(13212259,{roughness:.9}),stone:e(14864305,{roughness:.8}),grass:e(5216844,{roughness:.95}),sand:e(15718830,{roughness:1}),water:e(2794424,{roughness:.08,clearcoat:1}),window:e(2576491,{roughness:.06,metalness:.55,clearcoat:1}),wine:t(9049640),felt:e(10688299,{roughness:.95,sheen:1,sheenColor:new nt(16743040),sheenRoughness:.5}),glass:e(14677503,{transparent:!0,opacity:.28,roughness:.04,clearcoat:1,depthWrite:!1,side:Tn}),liqA:e(2144164,{roughness:.1,clearcoat:1}),liqB:e(14698651,{roughness:.1,clearcoat:1}),liqC:e(15901213,{roughness:.1,clearcoat:1}),leafG:e(4164164,{roughness:.9,flatShading:!0}),leafP:e(15901629,{roughness:.9,flatShading:!0}),leafO:e(14251818,{roughness:.9,flatShading:!0}),leafW:e(16054267,{roughness:.8,flatShading:!0})},i=(b,P,M=0,F=0,Q=0,Y=0,O=0,ie=0,ye=1)=>{let pe=new zt(b,P);return pe.position.set(M,F,Q),pe.rotation.set(Y,O,ie),Array.isArray(ye)?pe.scale.set(...ye):pe.scale.setScalar(ye),pe},s=(...b)=>{let P=new ci,M=b.flat();return M.length&&P.add(...M),P},o=(b,P,M,F=.03)=>new ks(b,P,M,2,Math.min(F,b/2.1,P/2.1,M/2.1)),a=(b,P,M,F=28)=>new Di(b,P,M,F),l=(b,P=28,M=20)=>new mr(b,P,M),c=(b,P,M=Je*2,F=40)=>new Us(b,P,12,F,M),u=(b,P=36)=>new pr(gM(b),P),h=(b,P,M=40)=>new ca(new yo(OC(b)),M,P,10),d=(b,P,M=.02)=>new Ns(Array.isArray(b)?new Gn(gM(b)):b,{depth:P,bevelSize:M,bevelThickness:M,bevelSegments:3,curveSegments:20}),f=(b,P,M)=>{let F=document.createElement("canvas");F.width=b,F.height=P;let Q=F.getContext("2d"),Y=new fr(F);Y.colorSpace=pn,Y.anisotropy=8;let O=()=>{Q.clearRect(0,0,b,P),M(Q,b,P),Y.needsUpdate=!0};return O(),document.fonts?.ready.then(O),Y},p=(b,P,M,F,Q,Y={})=>i(new ln(b,P),Y.lit?new hr({map:f(M,F,Q),toneMapped:!1}):e(16777215,{map:f(M,F,Q),roughness:.7,...Y})),g=(b,P,M,F,Q=0,Y=0,O=0)=>(b.position.set(P,M,F),b.rotation.set(Q,Y,O),b),m=b=>(b.userData.keep=!0,b),_=(b,P,M,F,Q,Y,O=600,ie="left")=>{b.font=`${O} ${Q}px Alexandria,sans-serif`,b.fillStyle=Y,b.textAlign=ie,b.fillText(P,M,F)},y=(b,P,M,F,Q,Y,O)=>{b.fillStyle=O,b.beginPath(),b.roundRect(P,M,F,Q,Y),b.fill()},S=b=>{b.updateMatrixWorld(!0);let P=new Map,M=new ci,F=b.matrixWorld.clone().invert(),Q=Y=>{if(Y.userData.keep){F.clone().multiply(Y.matrixWorld).decompose(Y.position,Y.quaternion,Y.scale),M.userData.live=[...M.userData.live||[],Y];return}if(Y.isMesh){let O=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry.clone();for(let ie of Object.keys(O.attributes))["position","normal","uv"].includes(ie)||O.deleteAttribute(ie);O.applyMatrix4(F.clone().multiply(Y.matrixWorld)),(P.get(Y.material)||P.set(Y.material,[]).get(Y.material)).push(O)}Y.children.forEach(Q)};return Q(b),P.forEach((Y,O)=>{let ie=new zt(ip(Y),O);ie.castShadow=!O.transparent,ie.receiveShadow=!0,M.add(ie)}),(M.userData.live||[]).forEach(Y=>{M.add(Y),Y.traverse(O=>{O.isMesh&&(O.castShadow=!0)})}),M},v=(b,P,M,F=1)=>{let Q=s(i(h([[0,0,0],[.05,.5,0],[0,1.05,.02]],.045),n.wood));for(let Y=0;Y<9;Y++){let O=Y*Je*2/9,ie=Math.cos(O),ye=Math.sin(O);Q.add(i(h([[0,1.05,0],[ie*.28,1.2,ye*.28],[ie*.56,1.02,ye*.56],[ie*.7,.78,ye*.7]],.035,12),n.leafG,0,0,0,0,0,0,[1,1,1]))}return Q.position.set(b,P,M),Q.scale.setScalar(F),Q},E=b=>s(i(o(1.06,2.06,.13,.06),n.steel),i(o(1,2,.15,.06),n.black),g(p(.93,1.92,372,768,b,{lit:!0}),0,0,.082)),T=b=>s(i(u([[0,0],[.42,0],[.46,.06],[.17,.72],[.17,1.02],[.22,1.06]]),n.glass),i(u([[0,.03],[.4,.03],[.42,.08],[.28,.4],[0,.4]]),b)),x={headset:()=>s(i(c(.86,.085,Je),n.black,0,.1,0),i(c(.8,.06,Je*.7),n.leather,0,.12,0,0,0,Je*.15),...[-1,1].flatMap(b=>[i(o(.12,.42,.16),n.steel,b*.86,.02),i(a(.4,.4,.2),n.white,b*.93,-.28,0,0,0,Je/2),i(a(.24,.24,.03),n.blue,b*1.045,-.28,0,0,0,Je/2),i(c(.29,.11),n.rubber,b*.8,-.28,0,0,Je/2,0)]),i(h([[-.98,-.45,.1],[-.92,-.85,.4],[-.55,-1.02,.72],[-.2,-1,.8]],.035),n.steel),i(new aa(.1,.18,6,16),n.rubber,-.12,-1,.81,0,0,Je/2)),globe:()=>{let b=[[[-17,15],[-10,30],[-5,36],[10,37],[20,32],[32,31],[35,24],[43,12],[51,11],[40,-3],[40,-16],[33,-27],[20,-35],[13,-22],[12,-5],[8,4],[-8,5],[-15,10]],[[-10,37],[-9,43],[-1,44],[-4,48],[4,52],[9,55],[10,59],[6,62],[18,70],[40,67],[60,69],[100,77],[140,72],[178,68],[160,60],[140,54],[130,43],[122,38],[121,28],[108,20],[105,9],[98,16],[89,22],[80,9],[72,20],[62,25],[56,27],[48,30],[36,34],[36,37],[27,37],[23,38],[18,41],[13,46],[17,40],[12,42],[8,44],[0,39]],[[35,28],[39,21],[43,13],[55,17],[59,22],[56,26],[51,25],[48,30],[38,32]],[[-168,66],[-130,70],[-85,70],[-60,55],[-66,45],[-81,27],[-97,27],[-90,16],[-78,8],[-105,20],[-122,36],[-130,52]],[[-78,8],[-60,9],[-35,-7],[-40,-22],[-58,-38],[-70,-54],[-72,-20],[-80,-3]],[[114,-22],[131,-12],[142,-11],[153,-27],[147,-38],[130,-32],[115,-34]]],P=f(1024,512,(O,ie,ye)=>{let pe=O.createLinearGradient(0,0,0,ye);pe.addColorStop(0,"#dff1f7"),pe.addColorStop(.15,"#2c78ad"),pe.addColorStop(.5,"#1c5a97"),pe.addColorStop(.9,"#2c78ad"),pe.addColorStop(1,"#eef6fa"),O.fillStyle=pe,O.fillRect(0,0,ie,ye),O.strokeStyle="rgba(255,255,255,.14)";for(let ve=0;ve<24;ve++)O.beginPath(),O.moveTo(ve*ie/24,0),O.lineTo(ve*ie/24,ye),O.stroke(),ve<12&&(O.beginPath(),O.moveTo(0,ve*ye/12),O.lineTo(ie,ve*ye/12),O.stroke());b.forEach((ve,Re)=>{O.beginPath(),ve.forEach(([tt,Le],Ue)=>O[Ue?"lineTo":"moveTo"]((tt+180)/360*ie,(90-Le)/180*ye)),O.closePath(),O.fillStyle=Re===0||Re===2?"#d9b876":"#7fa568",O.strokeStyle="#f3e3b8",O.lineWidth=2,O.lineJoin="round",O.fill(),O.stroke()})}),M=.92,F=(O,ie,ye=M)=>{let pe=(O+180)*Je/180,ve=(90-ie)*Je/180;return[-ye*Math.cos(pe)*Math.sin(ve),ye*Math.cos(ve),ye*Math.sin(pe)*Math.sin(ve)]},Q=[31,30],Y=s(i(l(M,48,32),e(16777215,{map:P,roughness:.35,clearcoat:.8})));return[Q,[55,25],[21,52]].forEach((O,ie)=>{Y.add(i(l(.05),n.red,...F(...O,M+.05))),ie&&Y.add(i(h([F(...Q,M+.03),F((Q[0]+O[0])/2,(Q[1]+O[1])/2,M+.2),F(...O,M+.03)],.014),n.gold))}),Y.rotation.y=4.05,Y.rotation.x=.3,s(Y,i(c(1.06,.035,Je*1.15),n.gold,0,0,0,0,0,-Je*.575),i(a(.05,.05,.3),n.gold,0,-1.2),i(u([[0,0],[.55,0],[.5,.1],[.14,.18],[.08,.3]]),n.wood,0,-1.5))},bankApp:()=>E((b,P,M)=>{b.fillStyle="#f5f7fb",b.fillRect(0,0,P,M),y(b,0,0,P,250,0,"#1f4fa3"),_(b,"9:41",28,44,24,"#fff"),_(b,"Open account",28,128,40,"#fff",700),_(b,"No branch visit needed",28,178,23,"#cfe0ff",400),[["Your details",1],["ID photo",1],["Signature",1]].forEach(([F,Q],Y)=>{y(b,26,286+Y*104,P-52,86,20,"#fff"),b.beginPath(),b.arc(74,329+Y*104,22,0,7),b.fillStyle="#24a36b",b.fill(),b.strokeStyle="#fff",b.lineWidth=6,b.beginPath(),b.moveTo(64,330+Y*104),b.lineTo(72,338+Y*104),b.lineTo(86,320+Y*104),b.stroke(),_(b,F,114,338+Y*104,27,"#20304f")}),y(b,26,640,P-52,84,42,"#1f4fa3"),_(b,"Account ready",P/2,692,28,"#fff",700,"center")}),idCard:()=>s(i(o(1.9,1.2,.06,.03),n.white),g(p(1.82,1.12,728,448,(b,P,M)=>{let F=b.createLinearGradient(0,0,P,M);F.addColorStop(0,"#e9f1ff"),F.addColorStop(1,"#bcd2f7"),b.fillStyle=F,b.fillRect(0,0,P,M),y(b,0,0,P,84,0,"#1f4fa3"),_(b,"Account details",32,56,36,"#fff",700),y(b,34,122,190,236,18,"#8fb0e6"),b.fillStyle="#f7f3ee",b.beginPath(),b.arc(129,210,46,0,7),b.fill(),b.beginPath(),b.ellipse(129,330,74,62,0,Je,0),b.fill(),["Name","Phone","Address"].forEach((Q,Y)=>{_(b,Q,262,152+Y*82,22,"#5470a3",500),y(b,262,166+Y*82,330-Y*44,20,10,"#1f3d78")})}),0,0,.033),i(d([[0,0],[1.05,0],[1.05,.13],[0,.13],[-.22,.065]],.1),n.yellow,.15,-.72,.12,0,0,.62),i(a(.075,.075,.14),n.red,1.02,0,.17,0,0,-.95)),mail:()=>s(i(o(1.9,1.24,.1,.04),n.cream),i(d([[-.92,.58],[0,-.14],[.92,.58]],.02),n.white,0,0,.055),i(h([[-.92,-.58,.06],[-.3,-.02,.07],[0,-.14,.08]],.012),n.kraft),i(h([[.92,-.58,.06],[.3,-.02,.07],[0,-.14,.08]],.012),n.kraft),i(u([[0,.07],[.14,.07],[.2,.03],[.21,0]],20),n.wine,0,-.1,.09,Je/2)),scooter:()=>{let b=Q=>m(g(s(i(c(.33,.1),n.rubber),i(a(.24,.24,.09),n.steel,0,0,0,Je/2),i(a(.08,.08,.16),n.black,0,0,0,Je/2),...[0,1,2].map(Y=>i(o(.5,.05,.11),n.dsteel,0,0,0,0,0,Y*Je/3))),Q,-.72,0)),P=new Gn;P.moveTo(-1.02,-.42),P.quadraticCurveTo(-1.15,.12,-.62,.2),P.lineTo(.02,.16),P.quadraticCurveTo(.12,-.36,.3,-.42),P.lineTo(.68,-.42),P.lineTo(.72,-.56),P.lineTo(-.4,-.6),P.quadraticCurveTo(-.7,-.25,-1.02,-.42);let M=b(-.82),F=b(1.02);return M.userData.spin=F.userData.spin="z",s(M,F,i(d(P,.3,.05),n.yellow,0,0,-.15),i(d([[.62,-.5],[.78,-.52],[1.02,.42],[.86,.46]],.42,.05),n.yellow,0,0,-.21),i(h([[1.02,-.7,.14],[.98,-.2,.14],[.92,.3,.06],[.84,.72,0]],.04),n.steel),i(h([[.72,.84,-.42],[.84,.76,-.2],[.84,.74,.2],[.72,.84,.42]],.035),n.black),...[-1,1].map(Q=>i(a(.045,.045,.2),n.rubber,.7,.85,Q*.46,Je/2)),i(l(.13),n.glass,1.06,.42,0),i(l(.1),n.white,1.04,.42,0),i(o(.9,.14,.4,.06),n.black,-.35,.3,0),i(d([[.78,-.36],[1.2,-.28],[1.32,-.44],[1.26,-.46],[1.16,-.36],[.84,-.44]],.22,.02),n.black,0,0,-.11),i(o(.86,.84,.8,.06),n.yellow,-.85,.84),i(o(.9,.1,.84,.04),n.black,-.85,1.27),...[1,-1].map(Q=>g(p(.76,.3,380,150,(Y,O,ie)=>{Y.fillStyle="#ffc91f",Y.fillRect(0,0,O,ie),_(Y,"Keeta",O/2,108,104,"#17131a",800,"center")}),-.85,.84,Q*.405,0,Q>0?0:Je)),i(l(.06),n.red,-1.12,.08,0),i(a(.05,.07,.6),n.steel,-.75,-.6,.24,0,0,Je/2-.12))},chat:()=>E((b,P,M)=>{b.fillStyle="#fff8e2",b.fillRect(0,0,P,M),y(b,0,0,P,130,0,"#ffc91f"),_(b,"Live chat",30,92,40,"#17131a",700);let F=(Q,Y,O,ie)=>{y(b,O?P-ie-24:24,Q,ie,78,26,O?"#17131a":"#fff"),_(b,Y,O?P-ie/2-24:24+ie/2,Q+49,25,O?"#fff":"#17131a",500,"center")};F(168,"Where is my order?",0,284),F(264,"Checking it now",1,246),F(388,"\u0637\u0644\u0628\u064A \u0648\u0635\u0644\u060C \u0634\u0643\u0631\u0627\u064B",0,262),F(484,"\u0627\u0644\u0639\u0641\u0648\u060C \u062A\u062D\u062A \u0623\u0645\u0631\u0643",1,262),y(b,24,672,P-48,66,33,"#fff"),_(b,"Message",56,714,24,"#9b8f7c",400)}),food:()=>s(i(o(1.15,1.35,.72,.03),n.kraft,-.35,.1),i(h([[-.62,.76,0],[-.6,1.12,0],[-.1,1.12,0],[-.08,.76,0]],.03),n.kraft),g(p(.9,.9,360,360,(b,P,M)=>{b.fillStyle="#c99a63",b.fillRect(0,0,P,M),b.fillStyle="#ffc91f",b.beginPath(),b.arc(180,180,156,0,7),b.fill(),_(b,"Keeta",180,204,78,"#17131a",800,"center")},{roughness:.9}),-.35,.08,.364),i(u([[0,0],[.3,0],[.34,.05],[.6,.42],[.62,.46],[.56,.44],[.3,.1]]),n.white,.72,-.56,.36),i(u([[0,.4],[.54,.4],[.5,.32]]),n.liqC,.72,-.56,.36),...Array.from({length:9},(b,P)=>i(c(.12+P%3*.1,.026),n.cream,.72+Math.sin(P*2)*.1,-.13+P%3*.02,.36+Math.cos(P*2)*.1,Je/2+.2*Math.sin(P))),i(l(.13),n.red,.55,-.1,.52),i(l(.12),n.leafG,.92,-.1,.48),...[0,.09].map(b=>i(a(.018,.03,1.2,10),n.wood,.98+b,.22,.3,0,0,-.55))),drone:()=>{let b=s(i(o(.72,.24,.56,.1),n.white),i(o(.5,.12,.4,.05),n.black,0,.14),i(l(.12),n.black,0,-.1,.28),i(l(.05),n.window,0,-.1,.39));return[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([P,M])=>{b.add(i(h([[P*.3,.04,M*.2],[P*.85,.12,M*.6]],.05),n.dsteel),i(a(.1,.12,.2),n.black,P*.85,.16,M*.6),i(c(.38,.018),n.yellow,P*.85,.28,M*.6,Je/2));let F=m(g(s(i(o(.7,.015,.07,.006),n.dsteel)),P*.85,.29,M*.6));F.userData.spin="y",F.userData.v=26,b.add(F)}),b.add(...[-1,1].map(P=>i(h([[P*.3,-.1,0],[P*.36,-.5,0]],.02),n.black)),i(o(.8,.56,.6,.03),n.yellow,0,-.62),i(o(.82,.07,.62,.02),n.black,0,-.62)),b},sim:()=>s(i(d([[-.62,-.85],[.62,-.85],[.62,.5],[.27,.85],[-.62,.85]],.07,.03),n.red),g(p(.62,.5,310,250,(b,P,M)=>{let F=b.createLinearGradient(0,0,P,M);F.addColorStop(0,"#ffe6a0"),F.addColorStop(1,"#c48a2e"),b.fillStyle=F,b.fillRect(0,0,P,M),b.strokeStyle="#7d5416",b.lineWidth=6,b.strokeRect(105,70,100,110),[[0,70,105,70],[0,180,105,180],[205,70,310,70],[205,180,310,180],[155,0,155,70],[155,180,155,250],[0,125,105,125],[205,125,310,125]].forEach(Q=>{b.beginPath(),b.moveTo(Q[0],Q[1]),b.lineTo(Q[2],Q[3]),b.stroke()})},{metalness:.8,roughness:.3}),0,-.36,.105),g(p(.9,.34,450,170,(b,P,M)=>{b.fillStyle="#d3232f",b.fillRect(0,0,P,M),_(b,"e& UAE",P/2,118,96,"#fff",700,"center")},{roughness:.3}),-.1,.26,.104),...[.3,.5,.7].map(b=>i(c(b,.035,Je/2),n.steel,.5,.82,.05,0,0,0))),villa:()=>s(i(o(2.7,.14,1.9,.05),n.stone,0,-.7),i(o(2.6,.04,1.8,.02),n.grass,0,-.62),i(o(1.5,.62,1,.02),n.white,-.3,-.28,-.2),i(o(1.7,.07,1.2,.02),n.stone,-.25,.05,-.15),i(o(1.05,.58,.9,.02),n.white,-.1,.38,-.2),i(o(1.3,.07,1.1,.02),n.stone,-.05,.7,-.15),i(o(.5,.4,.03,.01),n.window,-.65,-.28,.31),i(o(.42,.5,.03,.01),n.window,.1,-.33,.31),i(o(.74,.38,.03,.01),n.window,-.12,.38,.26),i(o(.03,.3,.5,.01),n.window,.46,-.28,-.2),...Array.from({length:6},(b,P)=>i(o(.04,.6,.05,.01),n.wood,.36+P*.075,.38,.27)),i(o(1.5,.04,.04,.01),n.steel,-.25,.24,.44),...Array.from({length:9},(b,P)=>i(a(.008,.008,.18,6),n.steel,-1+P*.188,.15,.44)),i(o(1,.05,.46,.02),n.water,.62,-.6,.6),i(o(1.1,.04,.56,.02),n.cream,.62,-.62,.6),v(1.02,-.6,-.3,.95),v(-1.12,-.6,.5,.75),...[-.95,-.7,-.45].map(b=>i(l(.12,10,8),n.leafG,b,-.52,.5))),yacht:()=>{let b=new Gn;return b.moveTo(-1.2,.1),b.lineTo(-1.1,-.3),b.quadraticCurveTo(.4,-.42,1.4,.24),b.lineTo(-1.2,.1),s(i(a(1.5,1.5,.1,48),n.water,0,-.52,0,0,0,0,[1,1,.72]),i(a(1.54,1.54,.07,48),n.sand,0,-.57,0,0,0,0,[1,1,.74]),i(d(b,.5,.06),n.white,0,-.1,-.25),i(o(1.9,.05,.56,.02),n.navy,-.2,-.2),i(d([[-.8,0],[.5,0],[.15,.32],[-.75,.32]],.4,.03),n.white,0,.08,-.2),i(d([[-.7,.06],[.36,.06],[.14,.25],[-.7,.25]],.47,.005),n.window,0,.08,-.235),i(d([[-.62,.36],[.05,.36],[-.12,.58],[-.6,.58]],.32,.02),n.white,0,.08,-.16),i(a(.015,.02,.8),n.steel,-.35,.95,0),i(c(.09,.02),n.steel,-.35,1.05,0,Je/2),i(a(.015,.015,.6),n.wood,1.02,-.3,.72),i(new Yi(.34,.16,10),n.red,1.02,.05,.72))},golf:()=>s(i(u([[0,.2],[.5,.18],[1.05,.04],[1.4,-.18],[1.36,-.3],[0,-.62]]),n.grass,0,-.45),i(u([[0,.012],[.34,.01],[.36,0]]),n.sand,.7,-.33,.55,.25,0,-.24,[1,1,.7]),i(a(.07,.07,.02),n.black,-.2,-.24,.1),i(a(.02,.02,1.6),n.white,-.2,.55,.1),i(d([[0,0],[.72,.22],[0,.46]],.02,.005),n.red,-.18,.84,.1),i(l(.075),n.white,.2,-.2,.3),...[[-.8,-.3],[-.95,.2],[.6,-.6]].map(([b,P])=>v(b,-.42,P,.62))),homes:()=>{let b=(M,F,Q,Y=1)=>{let O=s(i(o(.5,.56,.5,.015),Q),i(new Yi(.46,.28,4),n.leather,0,.42,0,0,Je/4),i(o(.14,.16,.02,.005),n.window,-.11,.08,.255),i(o(.14,.16,.02,.005),n.window,.11,.08,.255),i(o(.13,.24,.02,.005),n.wood,0,-.16,.255));return O.position.set(M,-.12,F),O.scale.setScalar(Y),O},P=(M,F,Q)=>s(i(a(.03,.04,.3),n.wood,M,-.26,F),i(new Pl(.2*Q,1),n.leafG,M,0,F));return s(i(a(1.4,1.36,.14,44),n.stone,0,-.52),i(a(1.36,1.36,.05,44),n.grass,0,-.43),i(o(.3,.02,2.4,.005),n.cream,.28,-.4),b(-.72,.1,n.cream),b(-.2,-.6,n.white,1.1),b(.86,-.1,n.cream),b(-.35,.72,n.white,.85),P(-1.02,.62,1),P(.8,.62,1.2),P(.55,-.8,1.1),P(-.85,-.62,1.1),P(.05,.15,.8))},handset:()=>{let b=[];for(let P=0;P<90;P++){let M=P/89,F=M*Je*22;b.push([-.6+M*1.1+Math.cos(F)*.07,-.72-Math.sin(M*Je)*.35+Math.sin(F)*.07,.3+Math.sin(F)*.02])}return s(i(d([[-1,-.7],[1,-.7],[.72,.1],[-.72,.1]],.8,.07),n.wine,0,0,-.4),i(a(.46,.5,.08),n.gold,0,-.28,.5,Je/2),i(a(.38,.38,.1),n.cream,0,-.28,.52,Je/2),...Array.from({length:10},(P,M)=>{let F=M*.55+.6;return i(a(.062,.062,.12),n.black,Math.cos(F)*.27,-.28+Math.sin(F)*.27,.52,Je/2)}),i(h([[-.85,.42,.05],[-.45,.62,.05],[.45,.62,.05],[.85,.42,.05]],.12),n.wine),...[-1,1].map(P=>i(u([[0,0],[.27,0],[.3,.08],[.18,.28],[0,.32]]),n.wine,P*.85,.14,.05)),...[-1,1].map(P=>i(o(.12,.24,.3),n.gold,P*.5,.22,.05)),i(h(b,.022,500),n.black))},ledger:()=>{let b=P=>{let M=new ln(1.05,1.4,16,1),F=M.attributes.position;for(let Q=0;Q<F.count;Q++){let Y=F.getX(Q)+.525;F.setXYZ(Q,P*Y,F.getY(Q),.06+Math.sin(Y/1.05*Je)*.1+.04)}if(P<0){let Q=M.index.array;for(let O=0;O<Q.length;O+=3)[Q[O],Q[O+1]]=[Q[O+1],Q[O]];let Y=M.attributes.uv;for(let O=0;O<Y.count;O++)Y.setX(O,1-Y.getX(O))}return M.computeVertexNormals(),i(M,e(16777215,{roughness:.9,map:f(420,560,(Q,Y,O)=>{Q.fillStyle="#fffaf0",Q.fillRect(0,0,Y,O),_(Q,P<0?"Income":"Expenses",34,58,34,"#6e1f2a",700),Q.strokeStyle="#9fc0d8";for(let ie=84;ie<O-20;ie+=34)Q.beginPath(),Q.moveTo(24,ie),Q.lineTo(Y-24,ie),Q.stroke();Q.strokeStyle="#d98a8a",Q.beginPath(),Q.moveTo(290,74),Q.lineTo(290,O-20),Q.stroke();for(let ie=0;ie<12;ie++)y(Q,34,97+ie*34,110+ie*47%110,8,4,"#46506b"),y(Q,312,97+ie*34,44+ie*23%34,8,4,ie===11?"#a3172b":"#46506b")})}))};return g(s(i(o(2.25,1.55,.06,.03),n.leather),i(o(1.03,1.38,.09,.02),n.paper,-.53,0,.05),i(o(1.03,1.38,.09,.02),n.paper,.53,0,.05),b(-1),b(1),i(a(.05,.05,1.1),n.navy,.75,-.1,.3,0,0,-.7),i(a(.052,.052,.16),n.gold,.56,-.26,.3,0,0,-.7),i(new Yi(.05,.18,16),n.gold,.34,-.445,.3,0,0,2.44)),0,0,0,-.35)},till:()=>s(i(o(1.7,.42,1.3,.05),n.navy,0,-.62),i(o(1.5,.3,.04,.02),n.dsteel,0,-.62,.66),i(a(.05,.05,.06),n.gold,0,-.62,.7,Je/2),i(d([[-.6,0],[.6,0],[.6,.26],[-.6,.72]],1.5,.04),n.white,.75,-.4,0,0,-Je/2),...Array.from({length:16},(b,P)=>i(o(.19,.08,.17,.03),P%4===3?n.red:P>11?n.green:n.black,-.42+P%4*.25,.16-Math.floor(P/4)*.078,-.16+Math.floor(P/4)*.21,.36)),i(o(1.1,.46,.14,.04),n.black,0,.66,-.42,-.12),g(p(1,.36,400,144,(b,P,M)=>{b.fillStyle="#06251c",b.fillRect(0,0,P,M),_(b,"TOTAL",24,50,28,"#5de3a4",500),_(b,"PAID",P-24,108,70,"#7dffc0",700,"right")},{lit:!0}),0,.665,-.342,-.12),i(a(.04,.04,.4),n.steel,0,.35,-.45),i(h([[.58,.3,-.3],[.6,.55,-.24],[.6,.72,-.02],[.6,.66,.2]],.01),n.paper),...Array.from({length:8},(b,P)=>i(o(.3,.01,.11,.004),n.paper,.58,.34+Math.sin(P/7*Je*.62)*.42,-.32+P*.075,.9-P*.3))),seasons:()=>{let b=s(i(a(1.4,1.2,.2,44),n.wood,0,-.95),i(a(1.36,1.36,.05,44),n.grass,0,-.84));return[n.leafP,n.leafG,n.leafO,n.leafW].forEach((P,M)=>{let F=M%2?.62:-.62,Q=M>1?.5:-.5,Y=s(i(h([[0,0,0],[.04,.4,.02],[-.02,.85,0]],.07),n.wood),i(h([[.02,.5,0],[.25,.8,.06]],.035,10),n.wood),i(h([[0,.55,0],[-.24,.85,-.05]],.035,10),n.wood));[[0,1.12,0,.4],[.3,.98,.08,.29],[-.3,1,-.04,.3],[.08,.95,.28,.27],[-.05,.98,-.27,.27]].forEach(([O,ie,ye,pe])=>Y.add(i(new Pl(pe,2),P,O,ie,ye,M,O*4,0))),Y.position.set(F,-.82,Q),Y.scale.setScalar(M>1?.95:1.1),b.add(Y,...Array.from({length:7},(O,ie)=>i(l(.035,8,6),P,F+Math.sin(ie*2.3+M)*.4,-.8,Q+Math.cos(ie*2.3)*.28)))}),b},tablet:()=>s(i(o(2,1.45,.09,.06),n.steel),i(o(1.94,1.39,.11,.06),n.black),g(p(1.8,1.25,720,500,(b,P,M)=>{b.fillStyle="#fff",b.fillRect(0,0,P,M),b.fillStyle="#1d6f42",b.fillRect(0,0,P,66),_(b,"Excel",26,46,32,"#fff",700);for(let F=0;F<9;F++)for(let Q=0;Q<4;Q++)b.strokeStyle="#d4ddd7",b.strokeRect(Q*110,66+F*48,110,48),y(b,Q*110+14,84+F*48,40+(F*31+Q*17)%44,11,5,F?"#5c6b63":"#1d6f42");[90,150,118,210,176,260].forEach((F,Q)=>{y(b,470+Q*38,440-F,27,F,5,Q===5?"#ffb627":"#2f9c61")}),b.fillStyle="#c9d2cd",b.fillRect(462,442,236,3)},{lit:!0}),0,0,.062)),microscope:()=>s(i(o(1.2,.16,1.3,.06),n.navy,0,-1.05,.1),i(h([[0,-1,-.4],[0,-.5,-.62],[0,.2,-.56],[0,.62,-.25]],.14),n.white),i(o(.95,.07,.85,.03),n.black,0,-.45,.15),i(o(.42,.03,.16,.005),n.glass,0,-.4,.2),i(a(.05,.05,.24),n.steel,0,-.62,.2),i(a(.18,.18,.1),n.window,0,-.9,.2),i(a(.17,.17,.85),n.white,0,.62,.1,.42),i(a(.12,.12,.32),n.black,0,1.14,.33,.42),i(a(.14,.14,.06),n.gold,0,1.28,.395,.42),i(a(.22,.22,.13),n.dsteel,0,.22,.02),...[[0,.2],[.2,.02],[-.2,.02]].map(([b,P],M)=>s(i(a(.07,.05,.36),n.steel,b,-.02,P,0,0,M?M===1?.35:-.35:0),i(a(.073,.073,.05),[n.red,n.yellow,n.blue][M],b,.06,P))),...[-1,1].flatMap(b=>[i(a(.17,.17,.12),n.black,b*.22,-.55,-.58,0,0,Je/2),i(a(.1,.1,.1),n.steel,b*.32,-.55,-.58,0,0,Je/2)])),lab:()=>{let b=s(i(o(1.5,.1,.5,.03),n.wood,.35,-.9),i(o(1.5,.08,.42,.03),n.wood,.35,-.25),...[-1,1].map(P=>i(o(.08,.75,.42,.02),n.wood,.35+P*.7,-.56)),g(T(n.liqB),-.85,-.95,.1),g(T(n.liqA),-.55,-.95,.75));return b.children.at(-1).scale.setScalar(.75),[n.liqA,n.liqC,n.liqB,n.liqA].forEach((P,M)=>{let F=-.12+M*.31;b.add(i(a(.09,.09,1,20),n.glass,F,-.3),i(l(.09,16,10),n.glass,F,-.8),i(a(.075,.075,.38+M%2*.16,20),P,F,-.6+M%2*.08),i(c(.09,.014),n.glass,F,.2,0,Je/2))}),b},dna:()=>{let b=s(),P=l(.085,14,10);for(let F=0;F<26;F++){let Q=F*.42,Y=-1.25+F*.1,O=Math.cos(Q)*.52,ie=Math.sin(Q)*.52;b.add(i(P,n.blue,O,Y,ie),i(P,n.red,-O,Y,-ie)),F%2===0&&b.add(i(a(.028,.028,.52,8),F%4?n.yellow:n.green,O/2,Y,ie/2,0,-Q,Je/2),i(a(.028,.028,.52,8),F%4?n.green:n.yellow,-O/2,Y,-ie/2,0,-Q,Je/2))}let M=m(S(b));return M.userData.spin="y",M.userData.v=.8,s(M,i(a(.4,.5,.12),n.wood,0,-1.42))},board:()=>s(i(o(2.3,1.6,.1,.03),n.wood),g(p(2.1,1.4,840,560,(b,P,M)=>{b.fillStyle="#23483e",b.fillRect(0,0,P,M);for(let F=0;F<40;F++)b.fillStyle=`rgba(255,255,255,${.012+F%3*.008})`,b.beginPath(),b.ellipse(F*211%P,F*137%M,130,26,F,0,7),b.fill();_(b,"Science",50,92,58,"#fdf6e6",600),_(b,"H\u2082O   CO\u2082   O\u2082",50,172,42,"#ffe08a",500),_(b,"F = m \xD7 a",50,246,44,"#a9e4ff",500),_(b,"E = mc\xB2",50,320,44,"#ffb3c4",500),b.strokeStyle="#fdf6e6",b.lineWidth=5,[0,60,120].forEach(F=>{b.save(),b.translate(620,250),b.rotate(F*Je/180),b.beginPath(),b.ellipse(0,0,170,58,0,0,7),b.stroke(),b.restore()}),b.fillStyle="#ffb3c4",b.beginPath(),b.arc(620,250,24,0,7),b.fill(),_(b,"Any questions?",50,480,46,"#fdf6e6",400)},{roughness:.95}),0,0,.056),i(o(2.1,.06,.16,.02),n.wood,0,-.8,.1),i(a(.03,.03,.22),n.white,-.5,-.74,.13,0,0,Je/2),i(a(.03,.03,.2),n.yellow,-.2,-.74,.13,0,0,Je/2),i(o(.3,.1,.12,.02),n.leather,.5,-.72,.13),...[-1,1].map(b=>i(o(.09,2.5,.08,.02),n.wood,b*.85,-.3,-.1,0,0,b*.07))),cap:()=>{let b=(P,M,F,Q=1.6)=>s(i(o(Q,.05,1.1,.02),M,0,P+.13,0,0,F),i(o(Q,.05,1.1,.02),M,0,P-.13,0,0,F),i(o(Q-.08,.22,1.02,.01),n.paper,.02*Math.cos(F),P,0,0,F),i(o(.06,.3,1.1,.03),M,-Q/2*Math.cos(F),P,Q/2*Math.sin(F),0,F));return s(b(-.9,n.wine,.1),b(-.58,n.navy,-.2,1.5),b(-.26,n.green,.22,1.45),i(a(.46,.5,.32),n.black,0,.1),i(o(1.45,.06,1.45,.02),n.black,0,.3,0,0,Je/4),i(a(.06,.06,.05),n.gold,0,.35),i(h([[0,.36,0],[.4,.35,.3],[.62,.2,.48],[.62,-.1,.5]],.02),n.gold),i(new Yi(.08,.3,14),n.gold,.62,-.24,.5))},hq:()=>{let b=(M,F,Q)=>f(Q*90,330,(Y,O,ie)=>{Y.fillStyle="#dcc6a4",Y.fillRect(0,0,O,ie);for(let ye=0;ye<ie;ye+=22)Y.fillStyle=ye%44?"rgba(150,100,70,.20)":"rgba(255,245,225,.22)",Y.fillRect(0,ye,O,11);for(let ye=0;ye<Q;ye++){let pe=ye*90+24;Y.fillStyle="#f2e3c8",Y.beginPath(),Y.roundRect(pe-6,26,54,156,[27,27,2,2]),Y.fill(),Y.fillStyle="#2a3b52",Y.beginPath(),Y.roundRect(pe,34,42,142,[21,21,0,0]),Y.fill(),Y.fillStyle="#c99a4e",Y.fillRect(pe+19,40,4,136),Y.fillRect(pe,100,42,4),Y.fillStyle="#f2e3c8",Y.fillRect(pe-6,214,54,96),Y.fillStyle="#33465e",Y.fillRect(pe,220,42,84),Y.fillStyle=ye%2?"#ffd98a":"#33465e",Y.fillRect(pe,220,42,40)}}),P=s(i(o(2.9,.16,1.7,.03),n.stone,0,-1.02),i(o(2.7,.1,1.5,.03),n.cream,0,-.9),i(o(2.4,1.5,1.2,.02),n.stone,0,-.1),i(o(2.56,.12,1.36,.03),n.cream,0,.68),i(o(1.1,.42,.9,.02),n.stone,0,.92),i(o(1.2,.08,1,.02),n.cream,0,1.15));P.add(g(i(new ln(2.36,1.42),e(16777215,{map:b(2.4,1.5,7),roughness:.8})),0,-.12,.606),g(i(new ln(1.18,1.42),e(16777215,{map:b(1.2,1.5,4),roughness:.8})),1.205,-.12,0,0,Je/2),g(i(new ln(1.18,1.42),e(16777215,{map:b(1.2,1.5,4),roughness:.8})),-1.205,-.12,0,0,-Je/2));for(let M=0;M<13;M++)P.add(i(d([[-.06,0],[.06,0],[.06,.09],[0,.17],[-.06,.09]],.05,.008),n.cream,-1.14+M*.19,.74,.6));return P.add(i(o(.6,.78,.1,.02),n.cream,0,-.47,.63),i(o(.4,.62,.12,.02),n.wood,0,-.52,.64),...[-1,1].map(M=>i(a(.05,.06,.84),n.cream,M*.36,-.44,.76)),i(o(.96,.1,.34,.02),n.cream,0,.02,.72),i(a(.012,.016,.9),n.steel,0,1.6),...[n.red,n.white,n.black].map((M,F)=>i(o(.5,.1,.012,.003),M,.26,1.94-F*.1,0))),P},vault:()=>{let b=m(g(s(i(c(.36,.045),n.gold),...[0,1,2].map(P=>i(a(.03,.03,.86),n.gold,0,0,0,0,0,P*Je/3)),...Array.from({length:6},(P,M)=>i(l(.065),n.gold,Math.cos(M*Je/3)*.44,Math.sin(M*Je/3)*.44)),i(a(.11,.11,.14),n.steel,0,0,0,Je/2)),0,0,.42));return b.userData.spin="z",b.userData.v=.7,s(i(o(2.5,2.5,.3,.08),n.dsteel,0,0,-.2),i(a(1.1,1.1,.3,60),n.steel,0,0,.05,Je/2),i(c(1.1,.07,Je*2,70),n.gold,0,0,.18),i(a(.82,.82,.1,60),n.dsteel,0,0,.23,Je/2),i(a(.66,.66,.1,60),n.steel,0,0,.29,Je/2),...Array.from({length:16},(P,M)=>i(a(.05,.05,.09,16),n.steel,Math.cos(M*Je/8)*.96,Math.sin(M*Je/8)*.96,.22,Je/2)),...[-.6,.6].map(P=>i(o(.3,.4,.34,.05),n.steel,1.2,P,.08)),i(a(.05,.05,.3),n.steel,0,0,.36,Je/2),b)},tarboosh:()=>s(i(u([[0,0],[.62,0],[.66,.04],[.5,1.02],[.47,1.08],[0,1.1]],48),n.felt,0,-.32),i(a(.025,.025,.06),n.black,0,.81),i(h([[0,.82,0],[.3,.82,.2],[.5,.66,.34],[.58,.2,.42]],.022),n.black),...Array.from({length:12},(b,P)=>i(a(.008,.012,.36,6),n.black,.59+Math.cos(P)*.035,.04,.43+Math.sin(P)*.035)),i(o(1.7,.22,1.2,.03),n.leather,0,-.5),i(o(1.64,.16,1.14,.01),n.paper,.05,-.5,.03),i(u([[0,0],[1,0],[.95,.1],[.86,.14]]),n.wood,0,-.78)),treasure:()=>{let b=(M,F,Q,Y=0)=>i(d([[-.5,0],[.5,0],[.42,.24],[-.42,.24]],.34,.025),n.gold,M,F,Q,0,Y),P=f(256,256,M=>{M.fillStyle="#e9b85c",M.fillRect(0,0,256,256),M.strokeStyle="#8f5f1d",M.lineWidth=7,M.beginPath(),M.arc(128,128,108,0,7),M.stroke(),_(M,"1920",128,152,72,"#7a4d14",800,"center")});return s(b(-.56,-.8,0),b(.56,-.8,0),b(-.56,-.8,-.48),b(.56,-.8,-.48),b(0,-.52,-.2),i(a(.62,.62,.12,60),n.gold,0,.38,.1,Je/2),g(i(new Al(.55,48),e(16777215,{map:P,metalness:.85,roughness:.3})),0,.38,.165),i(c(.6,.035,Je*2,60),n.gold,0,.38,.16),...Array.from({length:6},(M,F)=>i(a(.24,.24,.06,32),n.gold,1.05+F%2*.02,-.78+F*.07,.5)),...Array.from({length:4},(M,F)=>i(a(.24,.24,.06,32),n.gold,-1.1+F%2*.03,-.78+F*.07,.5)))}},w=[[0,5.1,3,1.25],[-2.4,2.85,3.2,.92],[2.35,2.85,3.2,.92],[-2.65,6.75,2.4,.8],[2.65,6.75,2.4,.8]],D=[["headset","globe","bankApp","idCard","mail"],["scooter","chat","food","drone","sim"],["villa","yacht","golf","homes","handset"],["ledger","till","seasons","tablet"],["microscope","board","cap","lab","dna"],["hq","vault","tarboosh","treasure"]],R=[{name:"Raya CX",frame:15789812,door:[3952510,6125742,8823764,13031669],trim:n.blue,metal:.35,sign:["#1f4fa3","#fff"],glow:[10147839,10521599]},{name:"e& UAE  \xB7  Keeta",frame:16511976,door:[8147728,12091676,14723372,16765786],trim:n.red,metal:.3,sign:["#17131a","#ffc91f"],glow:[16766059,16747115]},{name:"Emaar Misr",frame:15390650,door:[2906722,4620425,7646899,12838114],trim:n.water,metal:.25,sign:["#eadcc3","#18294d"],glow:[9431792,16767392]},{name:"Mawasem Alkhair",frame:15196102,door:[3876631,5979428,8411194,11765080],trim:n.green,metal:0,sign:["#2f5b3d","#ffe9b0"],glow:[16769162,16752320]},{name:"Alnokhba",frame:15985116,door:[1982520,3039571,4950904,10474432],trim:n.yellow,metal:0,sign:["#23483e","#fdf6e6"],glow:[9433288,16757728]},{name:"Bank Misr",frame:14268838,door:[4992272,8409631,11960119,15778420],trim:n.wine,metal:.75,sign:["#8a1628","#ffe2a6"],glow:[16768922,16748431]}],H=b=>{let P=f(1024,256,(F,Q,Y)=>{let O=F.createLinearGradient(0,0,0,Y);F.fillStyle=b.sign[0],F.fillRect(0,0,Q,Y),O.addColorStop(0,"rgba(255,255,255,.22)"),O.addColorStop(.5,"rgba(255,255,255,0)"),O.addColorStop(1,"rgba(0,0,0,.24)"),F.fillStyle=O,F.fillRect(0,0,Q,Y),F.strokeStyle=b.sign[1],F.lineWidth=5,F.strokeRect(22,22,Q-44,Y-44);let ie=128;F.font=`400 ${ie}px Rakkas,serif`,ie*=Math.min(1,900/F.measureText(b.name).width),F.font=`400 ${ie}px Rakkas,serif`,F.textAlign="center",F.fillStyle="rgba(0,0,0,.45)",F.fillText(b.name,Q/2+4,Y/2+ie*.33+5),F.fillStyle=b.sign[1],F.fillText(b.name,Q/2,Y/2+ie*.33)}),M=S(s(i(o(4.4,1.2,.2,.06),n.gold),g(i(new ln(4.2,1.02),e(16777215,{map:P,roughness:.35,clearcoat:.7})),0,0,.106),...[-1.6,1.6].flatMap(F=>[i(a(.025,.025,1.6),n.gold,F*.85,1.2,0,0,0,F>0?.28:-.28),i(l(.08),n.gold,F,.62,0)])));return M.position.set(0,8.5,1.05),M},z=b=>D[b].map((P,M)=>({make:()=>S(x[P]()),p:w[M]})),G=(b,P="#8f1d30",M="#ffe9b0")=>S(s(i(a(.3,.3,.07,36),n.gold,0,0,0,Je/2),g(i(new Al(.25,32),e(16777215,{map:f(160,160,F=>{F.fillStyle=P,F.fillRect(0,0,160,160),_(F,b,80,80+(b.length>2?18:34),b.length>2?46:92,M,700,"center")}),roughness:.3,clearcoat:1})),0,0,.037))),q=(b,P)=>{let M=S(x[b]());return M.scale.setScalar(P),s(M)},$=[[()=>q("hq",.2),()=>q("treasure",.24),()=>q("vault",.2),()=>G("1920")],[()=>G("\u0639"),()=>G("A","#1f4fa3"),()=>G("\u0645\u0631\u062D\u0628\u0627","#2b7f80"),()=>G("Hello","#8a4aa0")],[()=>q("headset",.3),()=>q("chat",.28),()=>q("mail",.28),()=>q("handset",.28)],[()=>G("%","#1d6f42"),()=>G("\u03A3","#8f1d30"),()=>q("tablet",.27),()=>q("ledger",.25)],[()=>q("cap",.28),()=>G("BA","#18294d"),()=>G("2021"),()=>G("2026")],[()=>q("microscope",.26),()=>q("dna",.24),()=>q("board",.24),()=>q("lab",.28)]],te=new Map,J=$.map(b=>b.map(P=>()=>(te.has(P)||te.set(P,P()),te.get(P).clone())));return{build:z,themes:R,sign:H,charms:J,X:n}}var Je,gM,OC,kg,zg=ct(()=>{Gl();Fg();Bg();Je=Math.PI,gM=r=>r.map(e=>new Ce(...e)),OC=r=>r.map(e=>new K(...e)),kg=[[["Customer experience","Raya CX is an Egyptian customer service company, founded in 2001."],["Egypt, the Gulf and Poland","The regions Raya CX serves its customers from."],["Accounts opened online","I help customers open bank accounts without visiting a branch."],["Account details","I handle requests to update and change existing bank account details."],["Email support","I answer customers by email as well as by phone."]],[["Keeta on the road","Keeta is a food delivery app. It launched in Dubai in September 2025."],["Live chat, two languages","I supported customers by chat in English and Arabic."],["Orders sorted out","I resolved customer issues and documented every interaction."],["Food by drone","Keeta is Meituan\u2019s international brand, and it also delivers by drone in Dubai."],["e& UAE","The telecom company in the United Arab Emirates whose Keeta account I worked on."]],[["Emaar Misr","The Egyptian arm of Emaar Properties, building homes and whole communities."],["Marassi","Emaar Misr\u2019s seaside destination at Sidi Abdel Rahman on the North Coast."],["Uptown Cairo","Emaar Misr\u2019s hilltop community in Mokattam, with golf homes."],["Mivida","Emaar Misr\u2019s community in New Cairo."],["Inbound and outbound","I took customer calls and made them too."]],[["Accounting","I managed accounting tasks for the company."],["Sales","I managed sales tasks as well, so I know both sides of a deal."],["Seasons of goodness","That is what the name Mawasem Alkhair means in Arabic."],["Excel","One of my computer skills, along with Word and PowerPoint."]],[["Science class","I was a science teacher assistant here."],["Helping teachers","I assisted the teachers."],["Helping students","I assisted the students too."],["The elite","That is what the name Alnokhba means in Arabic."],["Curious by nature","Explaining things simply is useful in every customer conversation."]],[["Since 1920","Bank Misr was founded in 1920."],["Behind the vault","I learned banking operations here as a trainee."],["Talaat Harb","The economist who led the founding of the bank."],["Downtown Cairo","The bank\u2019s headquarters on Mohamed Farid Street opened in 1927."]]]});function xM({scene:r,cam:e,M:t,mat:n,mesh:i,group:s,ext:o,G:a,time:l,uB:c,archShape:u,gates:h,heroGate:d,noise:f,co:p}){let g=new Il(u,40),m=[[16758768,5562582],...p.themes.map(L=>L.glow)],_=[d,...h].map((L,B)=>{let X=new zt(g,new In({transparent:!0,depthWrite:!1,side:Tn,blending:ts,uniforms:{time:l,k:{value:0},a:{value:new nt().setHex(m[B][0],Qr)},b:{value:new nt().setHex(m[B][1],Qr)}},vertexShader:"varying vec2 p;void main(){p=position.xy-vec2(0.,5.2);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float time,k;uniform vec3 a,b;${f}
      void main(){float r=length(p*vec2(1.3,.85));float t=atan(p.y,p.x);float s=r*1.1-time*.55;
        vec2 q=vec2(cos(t+s*.55),sin(t+s*.55))*r;float n=fbm(q*.9+time*.05);
        float band=pow(.5+.5*sin(t*3.+s*2.2+n*5.),3.);float core=exp(-r*r*.16);
        float sp=step(.985,h21(floor(q*16.)))*(.5+.5*sin(time*3.+r*9.));
        vec3 c=mix(b,a,n*1.2)*(band*.38+core*.42+n*.16)+vec3(1.,.95,.85)*sp*.7;gl_FragColor=vec4(c*k,1.);}`}));return X.position.z=-.35,L.add(X),X.g=L,X}),y=170,S=new pr([[0,-.5],[.2,-.5],[.36,-.32],[.36,.16],[.2,.36]].map(L=>new Ce(...L)),6),v=new pr([[0,.82],[.05,.72],[.09,.6],[.26,.44],[.42,.34],[.38,.28],[.2,.3]].map(L=>new Ce(...L)),6),E=new Is(S,new hr({color:16777215,toneMapped:!1}),y),T=new Is(v,t.gold,y),x=new Is(new Di(.26,.3,.1,6).translate(0,-.54,0),t.gold,y),w=[16757575,16743004,16748496,6281676,16765803].map(L=>new nt(L)),D=new Float32Array(y*3),R=new Float32Array(y*3),H=[];for(let L=0;L<y;L++){let B=Math.random()<.5?-1:1,X=w[L%5];H.push({x:B*Co(8.5,30),y:Co(0,24),z:2-Math.random()*300,v:Co(.15,.5),s:Co(.55,1.25),p:Co(0,6.3)}),E.setColorAt(L,X);let A=X.clone().convertLinearToSRGB();R.set([A.r,A.g,A.b],L*3)}let z=new Kt;z.setAttribute("position",new bn(D,3)),z.setAttribute("col",new bn(R,3));let G={value:900},q=new xo(z,new In({transparent:!0,depthWrite:!1,blending:ts,uniforms:{time:l,uH:G},vertexShader:"attribute vec3 col;varying vec3 c;uniform float time,uH;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=-m.z;c=col*(.75+.25*sin(time*3.+position.x*9.))*smoothstep(100.,45.,d)*smoothstep(2.,7.,d);gl_PointSize=min(4.6*uH/d,uH*.5);gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*pow(max(0.,1.-d),2.6)*.75,1.);}"}));[E,T,x,q].forEach(L=>{L.frustumCulled=!1,r.add(L)});let $=new Ut,te=new ur,J=new Ir,b=new K,P=new K,M=0,F=n(15255970,{roughness:.85,flatShading:!0}),Q=n(7162470,{roughness:.95,flatShading:!0}),Y=n(4164992,{roughness:.9}),O=new hr({color:16767370}),ie=(()=>{let L=new Yi(3.4,5.2,11,4).rotateX(_r).translate(0,-2.6,0),B=L.attributes.position;for(let X=0;X<B.count;X++){let A=B.getY(X);if(A<-.1){let k=Math.sin(B.getX(X)*3.1+A*2)*.32;B.setXYZ(X,B.getX(X)*(1.15+k*.5),A+k*.6,B.getZ(X)*(1.15-k*.4))}}return L.computeVertexNormals(),L})(),ye=new Di(3.45,3.3,.35,22),pe=L=>new Yi(L,L*1.12,4).rotateY(_r/4).translate(0,L*.56,0),ve=[pe(1.7),pe(1.2),pe(.75)],Re=(L,B,X,A=14)=>new Di(L,B,X,A).translate(0,X/2,0),tt=new pr([[1,0],[1.08,.3],[.95,.75],[.55,1.15],[.14,1.42],[0,1.7]].map(L=>new Ce(...L)),24),Le={hall:new dr(2.6,1.3,2.2).translate(0,.65,0),sh1:Re(.26,.32,2.7),bal:Re(.46,.36,.2),sh2:Re(.18,.22,1.2),tip:new Yi(.24,.7,14),win:new ln(.24,.5),trunk:Re(.08,.13,1.7,7),leaf:(()=>{let L=new Yi(.17,1.25,4).rotateZ(-_r/2).translate(.6,0,0);return L.rotateZ(-.38),L})()},Ue=(L,B,X)=>{let A=s(i(Le.trunk,Q));for(let k=0;k<7;k++){let ee=i(Le.leaf,Y,0,1.7,0);ee.rotation.y=k*_r*2/7,A.add(ee)}return A.position.set(L,.15,B),A.scale.setScalar(X),A.rotation.z=Co(-.12,.12),A},Te=(L,B,X=1)=>{let A=s(i(Le.sh1,t.ivory),i(Le.bal,t.gold,0,2.7),i(Le.sh2,t.ivory,0,2.9),i(Le.bal,t.gold,0,4.1),i(Le.tip,t.silk,0,4.6));return A.position.set(L,.15,B),A.scale.setScalar(X),A},le=()=>s(i(ie,Q),i(ye,Y)),Me=()=>{let L=le();return L.add(i(ve[0],F,-.6,.15,-.5),i(ve[1],F,1.5,.15,.3),i(ve[2],F,.5,.15,1.7),Ue(-2.2,1.5,.8),Ue(-1.6,2,.6)),L},ge=()=>{let L=le(),B=i(tt,t.teal,0,1.45);return L.add(i(Le.hall,t.ivory,0,.15),B,Te(-1.9,.5),Te(1.9,.5,.85),Ue(2.3,1.5,.7)),[-.8,0,.8].forEach(X=>L.add(i(Le.win,O,X,.8,1.11))),L},Z=()=>{let L=le();return L.add(i(Re(.3,.5,4.4,16),t.ivory,0,.15),i(Re(.8,.4,.6,16),t.silk,0,4.4),i(Re(.5,.7,.3,16),O,0,5),i(Re(.05,.1,1.6,8),t.gold,0,5.3),Ue(-1.6,1,1),Ue(1.6,1.3,.8),Ue(1.9,-.6,1)),L},Se=[[Me,-31,3,-30,1.25],[ge,23,9,-34,1.3],[Z,-25,13,-78,1.2],[Me,27,8,-100,1.4],[ge,-26,13,-128,1.25],[Z,24,9,-158,1.3],[Me,-27,13,-188,1.35],[ge,21,9,-234,1.2],[ge,-46,22,-312,1.5],[Me,25,9,-300,1.5]].map(([L,B,X,A,k],ee)=>{let se=L();return se.position.set(B,X,A),se.scale.setScalar(k),se.rotation.y=-Math.sign(B)*.35,se.y0=X,se.ph=ee*1.7,r.add(se),se}),ke=(()=>{let L=new mr(1,24,10,0,_r*2,_r/2,_r/2),B=L.attributes.position;for(let X=0;X<B.count;X++){let A=B.getX(X);B.setXYZ(X,A*2.3,B.getY(X)*.6+A*A*.42,B.getZ(X)*.62)}return L.computeVertexNormals(),L})(),Pe=(()=>{let L=new Gn;L.moveTo(-1.7,.5),L.quadraticCurveTo(-.7,3,1.5,5.2),L.quadraticCurveTo(1.7,2.4,1.1,.4),L.quadraticCurveTo(-.2,.7,-1.7,.5);let B=new Il(L,20),X=B.attributes.position;for(let A=0;A<X.count;A++)X.setZ(A,Math.sin((X.getY(A)-.4)/4.8*_r)*.45);return B.computeVertexNormals(),B})(),De=n(16773602,{side:Tn,emissive:7024453,emissiveIntensity:.35}),Xe=n(9379120,{side:Tn}),ze=[[21,-26,.9],[14,-66,1.1],[-15,-112,1.1],[14,-146,1],[-25,-200,1.1],[-19,-238,1],[17,-292,1.2]].map(([L,B,X],A)=>{let k=s(i(ke,Xe,0,.45),i(Pe,De,0,.5),i(Re(.05,.07,3.6,8),t.gold,.3,.4));return k.position.set(L,.25,B),k.scale.setScalar(X),k.x0=L,k.ph=A*2,k.dir=A%2?1:-1,r.add(k),k}),V=(()=>{let L=document.createElement("canvas");L.width=128,L.height=512;let B=L.getContext("2d");B.beginPath(),B.moveTo(64,512),B.bezierCurveTo(14,430,6,170,58,6),B.bezierCurveTo(118,90,124,400,64,512),B.clip();let X=B.createLinearGradient(0,512,0,0);X.addColorStop(0,"#fff"),X.addColorStop(.6,"#fbf1f3"),X.addColorStop(1,"#e8c9d8"),B.fillStyle=X,B.fillRect(0,0,128,512);for(let k=-60;k<560;k+=5)for(let ee of[-1,1])B.strokeStyle=`rgba(150,100,130,${.12+Math.random()*.16})`,B.lineWidth=1.3,B.beginPath(),B.moveTo(62,k),B.quadraticCurveTo(62+ee*30,k-14,62+ee*64,k-52),B.stroke();B.globalCompositeOperation="destination-out",[[1,210],[-1,130],[1,90]].forEach(([k,ee])=>{B.beginPath(),B.moveTo(62+k*10,ee),B.lineTo(62+k*70,ee-64),B.lineTo(62+k*70,ee-48),B.fill()}),B.globalCompositeOperation="source-over",B.strokeStyle="#fff",B.lineWidth=5,B.beginPath(),B.moveTo(64,512),B.quadraticCurveTo(56,200,58,20),B.stroke(),B.strokeStyle="rgba(150,100,130,.5)",B.lineWidth=1.5,B.stroke();let A=new fr(L);return A.colorSpace=pn,A.anisotropy=8,A})(),Ne=(()=>{let L=[],B=(A,k,ee,se,de,oe)=>{let me=new ln(oe,de,2,6).translate(0,de/2,0),W=me.attributes.position;for(let re=0;re<W.count;re++){let he=W.getY(re)/de,ue=W.getX(re)/oe;W.setZ(re,-he*he*de*.16-ue*ue*oe*.5),W.setX(re,W.getX(re)+he*he*de*.1)}me.computeVertexNormals(),me.rotateZ(se).translate(A,k,ee),L.push(me)},X=A=>[A*1.02,-.1+Math.sin(A*1.9)*.52];for(let A=0;A<9;A++){let k=.56+A*.052,[ee,se]=X(k);B(ee,se,A*.006,-2.15+A*.2,.98+A*.03,.25)}for(let A=0;A<9;A++){let k=.02+A*.062,[ee,se]=X(k);B(ee,se,.02+A*.004,-2.95+A*.085,.5+A*.045,.24)}for(let A=0;A<13;A++){let k=.02+A*.078,[ee,se]=X(k);B(ee,se+.02,.07+A*.002,-2.8+A*.13,.36+A*.012,.2)}for(let A=0;A<14;A++){let k=A*.075,[ee,se]=X(k);B(ee,se+.05,.1+A*.001,-2.6+A*.12,.22,.17)}return ip(L)})(),Oe=[],Ge=()=>new Os({map:V,alphaTest:.4,side:Tn,roughness:.7,sheen:.6,sheenColor:new nt(16766704),emissive:15770596,emissiveIntensity:.12}),xe=L=>{let B=Ge(),X=s(i(Ne,B)),A=s(i(Ne,B));X.position.set(.72,.1,-.06),A.position.set(-.72,.1,-.06),X.scale.setScalar(1.1),A.scale.set(-1.1,1.1,1.1);let k=s(i(a.env,t.ivory),i(a.flap,t.silk,0,0,.07),i(a.seal,t.gold,0,-.02,.16),X,A);return k.wings=[X,A],k.wm=B,k.h=0,k.hover=0,k.charms=[],Oe.push(()=>(k.charms=L.map((ee,se)=>{let de=ee();return de.position.set(...[[.62,.12,.42],[1.3,.66,.42]][se>>1]),se%2&&(de.position.x*=-1),de.position.x+=se%2?-.72:.72,de.position.y+=.1,de.scale.setScalar(0),de.visible=!1,k.add(de),de}),k)),k},$e=(L,B,X)=>{L.h+=(L.hover-L.h)*Math.min(1,X*7),L.wm.emissiveIntensity=.12+L.h*.5;let A=1.1*(1+L.h*.16);L.wings[0].scale.setScalar(A),L.wings[1].scale.set(-A,A,A),L.charms.forEach((k,ee)=>{let se=Ao(L.h,ee*.13,.55+ee*.13);k.visible=se>.01,k.scale.setScalar(Math.max(.001,se*(1.45+.14*Math.sin(se*_r*2.5)))),k.rotation.set(0,Math.sin(B*2.2+ee*1.7)*.5,Math.sin(B*1.7+ee)*.14)})},Ee=(L,B,X=7)=>{let A=Math.sin(B*X+(L.ph||0))*.62*(1-L.h*.72)+.1*(1-L.h);L.wings[0].rotation.y=-A,L.wings[1].rotation.y=A},We=Array.from({length:9},(L,B)=>{let X=xe(p.charms[B%6]);return X.ph=B*1.3,X.s=Co(.34,.6),r.add(X),X}),N=Array.from({length:6},(L,B)=>{let X=xe(p.charms[B]);return X.ph=B*1.1,X.nx=X.ny=0,X.read=!1,X.visible=!1,r.add(X),X}),C=n(15778420,{metalness:.5,roughness:.35}),ne=320,be=[0,1,2].map(()=>{let L=new Float32Array(ne*3),B=new Float32Array(ne);for(let k=0;k<ne;k++){let ee=Math.random()*_r*2,se=Co(-1,1),de=Math.sqrt(1-se*se);L.set([Math.cos(ee)*de,se,Math.sin(ee)*de],k*3),B[k]=Math.random()}let X=new Kt;X.setAttribute("position",new bn(L,3)),X.setAttribute("r",new bn(B,1));let A=new xo(X,new In({transparent:!0,depthWrite:!1,blending:ts,uniforms:{t:{value:1},sz:{value:5},uH:G},vertexShader:"attribute float r;uniform float t,sz,uH;varying vec3 c;void main(){float k=1.-pow(1.-t,3.);vec3 p=position*sz*k*(.35+r);float a=k*2.*(r-.5);p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy;p.y-=t*t*sz*.18;c=mix(vec3(1.,.8,.45),vec3(1.,.5,.86),fract(r*7.))*(1.-t);vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=min((.12+.22*fract(r*13.))*uH/max(1.,-m.z),60.);gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 c;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;float d=length(p);float s=pow(max(0.,1.-d),2.)+.6*max(0.,1.-p.x*9.)*max(0.,1.-d)+.6*max(0.,1.-p.y*9.)*max(0.,1.-d);gl_FragColor=vec4(c*s,1.);}"}));return A.frustumCulled=!1,A.visible=!1,r.add(A),A}),_e=0,Ae=(L,B=5)=>{let X=be[_e++%3];X.position.copy(L),X.material.uniforms.t.value=0,X.material.uniforms.sz.value=B,X.visible=!0},Ie=null,U={tasks:Oe,pointer:{x:9,y:9,on:!1},letters:N,burst:Ae,onGate:null,festival:()=>{M=1},catch(L){let B=N[L];Ae(B.position,2.6),B.read||(B.read=!0,B.children[0].material=C)}};return U.update=(L,B,X,A,k)=>{G.value=A;let ee=e.position.z;if(_.forEach(W=>{let re=ee-W.g.position.z;W.material.uniforms.k.value=(W.g===d?.5*d.open:.85)*Ao(re,1,9)*(1-Ao(re,45,95))}),Ie!==null)for(let W of[d,...h])Ie>W.position.z+2!=ee>W.position.z+2&&Math.abs(Ie-ee)<6&&(Ae(b.set(W.position.x,5,W.position.z-3),9),U.onGate?.());Ie=ee,M=Math.max(0,M-B*.12);for(let W=0;W<y;W++){let re=H[W],he=(re.y+L*re.v)%24,ue=re.x+Math.sin(L*.3+re.p)*.8,we=re.z,je=re.s;if(M>0&&W<90){let lt=1-M;ue=Math.sin(W*2.4)*(3+W%13),we=ee-11-W%17*1.4,he=-4+lt*(15+W%9*2)-W%7,je*=.8}let Qe=Ao(he,0,2)*(1-Ao(he,21,24));te.setFromEuler(J.set(Math.sin(L*.7+re.p)*.1,L*.2+re.p,Math.cos(L*.6+re.p)*.1)),je*=Math.max(.001,M>0&&W<90?1:Qe),$.compose(b.set(ue,he,we),te,P.setScalar(je)),E.setMatrixAt(W,$),T.setMatrixAt(W,$),x.setMatrixAt(W,$),D.set([ue,je<.1?-99:he,we],W*3)}E.instanceMatrix.needsUpdate=T.instanceMatrix.needsUpdate=x.instanceMatrix.needsUpdate=z.attributes.position.needsUpdate=!0,Se.forEach(W=>{let re=ee-W.position.z;W.visible=re>-4&&re<100,W.position.y=W.y0+Math.sin(L*.4+W.ph)*.5}),ze.forEach(W=>{let re=ee-W.position.z;W.visible=re>-4&&re<100,W.position.x=W.x0+Math.sin(L*.07+W.ph)*2.5,W.position.y=.25+Math.sin(L*.8+W.ph)*.12,W.rotation.set(Math.sin(L*.7+W.ph)*.05,W.dir>0?.3:_r-.3,Math.sin(L*.9+W.ph)*.05)}),We.forEach((W,re)=>{let he=L*.28+re*.7,ue=k?6.5:5;W.position.set(e.position.x+(k?8:0)+Math.sin(he)*(ue+re%3*1.4),9.2+Math.sin(he*1.7+re)*1.3+re%3*.7,ee-25+Math.cos(he)*6),W.rotation.set(.1,Math.cos(he)*.9,-Math.cos(he)*.25),W.scale.setScalar(W.s*(1-Ao(X,7.2,7.7))),Ee(W,L,8),b.copy(W.position).project(e);let we=U.pointer.on&&Math.hypot((b.x-U.pointer.x)*e.aspect,b.y-U.pointer.y)<.15;W.hover=we?1:0,$e(W,L,B),W.scale.multiplyScalar(1+W.h*.9),W.h>.01&&(W.rotation.y*=1-W.h*.8)});let se=Ao(X,7.3,7.95)*(1-Ao(X,8.3,8.75)),de=14,oe=Math.tan(e.fov*_r/360)*de,me=oe*e.aspect;e.updateMatrixWorld(),N.forEach((W,re)=>{if(W.visible=se>.01,!W.visible)return;$e(W,L,B);let he=1-se;b.set(W.nx*me*(1+he*1.5),W.ny*oe+Math.sin(L*1.1+W.ph)*.13+he*5,-de-he*16).applyMatrix4(e.matrixWorld),W.position.copy(b),W.quaternion.copy(e.quaternion),W.rotateZ(Math.sin(L*.9+W.ph)*.1),W.rotateY(Math.sin(L*.6+W.ph)*.3),W.scale.setScalar((k?.84:.42)*se*(1+W.h*.22)),Ee(W,L,4)}),be.forEach(W=>{if(!W.visible)return;let re=W.material.uniforms.t;re.value+=B/1.7,re.value>=1&&(W.visible=!1)})},U}var Ao,Co,_r,yM=ct(()=>{Gl();Bg();Ao=ga.smoothstep,Co=(r,e)=>r+Math.random()*(e-r),_r=Math.PI});function xa(r,e=xr,t=Uu,n=zs,i=0){return r.moveTo(-e,i),r.lineTo(-e,t),r.bezierCurveTo(-e,t+(n-t)*.62,-e*.34,n-.85,0,n),r.bezierCurveTo(e*.34,n-.85,e,t+(n-t)*.62,e,t),r.lineTo(e,i),r.lineTo(-e,i),r}function FC(){let e=Math.round(1024*zs/(xr*2)),t=document.createElement("canvas");t.width=1024,t.height=e;let n=t.getContext("2d"),i=1024/(xr*2);n.fillStyle="#000",n.fillRect(0,0,1024,e),n.save(),n.translate(1024/2,e),n.scale(i,-i),n.beginPath(),xa(n),n.clip(),n.scale(1/i,1/i),n.strokeStyle=n.fillStyle="#fff",n.lineCap=n.lineJoin="round";let s=(c,u,h,d,f,p=1.55)=>{for(let g=0,m=70;g<m;g++){let _=g/m,y=(g+1.2)/m,S=v=>{let E=h*Math.pow(1-v,.8)+h*.1,T=d+f*v*p*Math.PI*2;return[c+Math.cos(T)*E,u+Math.sin(T)*E]};n.lineWidth=27-9*_,n.beginPath(),n.moveTo(...S(_)),n.lineTo(...S(y)),n.stroke()}n.beginPath(),n.arc(c,u,h*.17,0,7),n.fill()},o=(c,...u)=>{n.lineWidth=c,n.beginPath(),n.moveTo(u[0],u[1]),n.bezierCurveTo(...u.slice(2)),n.stroke()},a=(c,u,h,d,f=.3)=>{n.save(),n.translate(c,u),n.rotate(d),n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(h*.3,h*f,h*.7,h*f,h,0),n.bezierCurveTo(h*.7,-h*f*.5,h*.3,-h*f*.5,0,0),n.fill(),n.restore()};for(let c of[1,-1]){n.save(),n.scale(c,1);for(let u=0;u<4;u++)n.save(),n.translate(0,u*400),s(170,130,112,Math.PI*.5,1),s(370,285,104,-Math.PI*.5,1),s(400,70,78,Math.PI,-1),s(150,335,74,0,-1),o(24,0,20,90,60,150,-10,300,20),o(24,0,210,60,250,40,330,0,400),o(22,170,242,230,262,250,220,370,181),o(22,224,335,260,390,300,410,420,400),o(20,512,180,470,170,480,100,476,60),o(20,512,380,480,350,470,320,470,280),o(18,0,210,40,190,50,150,62,130),o(18,76,335,50,330,40,300,0,290),a(282,160,92,1.1),a(262,30,70,.9),a(60,60,74,1.9),a(240,300,66,2.4),n.lineWidth=18,n.beginPath(),n.moveTo(0,95),n.bezierCurveTo(46,60,40,24,0,20),n.stroke(),n.beginPath(),n.arc(0,210,20,0,7),n.arc(0,400,26,0,7),n.fill(),n.restore();n.restore()}n.fillRect(-15,0,30,e),n.scale(i,i),n.beginPath(),xa(n),n.lineWidth=.42,n.stroke(),n.fillRect(-xr,0,xr*2,.5),n.restore();let l=new fr(t);return l.anisotropy=8,l.generateMipmaps=!0,l}function vM(r,{reduced:e=!1}={}){let t=new ep({canvas:r,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Mu,t.toneMappingExposure=1.15,t.shadowMap.enabled=!0,t.shadowMap.type=ua;let n=new bl;n.fog=new jc(4162181,22,105);let i=new li(45,1,.1,400),s={value:0},o={value:Vl(0)},a={value:Vl(0)},l={value:Vl(0)},c={value:new Ce(1,1)},u=new zt(new ln(2,2),new In({depthTest:!1,depthWrite:!1,uniforms:{time:s,uA:o,uB:a,uRes:c},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform vec3 uA,uB;uniform float time;uniform vec2 uRes;varying vec2 v;${sp}
    void main(){vec2 p=vec2(v.x*uRes.x/uRes.y,v.y);
      vec3 c=mix(uB,uA,smoothstep(.12,.86,v.y));
      float n=fbm(p*vec2(1.6,2.6)+vec2(time*.012,0.));float m=fbm(p*vec2(2.2,1.4)+n*1.6-time*.01);
      c+=vec3(.80,.32,.72)*smoothstep(.48,.86,m)*.30*smoothstep(.1,.55,v.y);
      c+=uB*smoothstep(.52,.8,n)*.22;
      vec2 g=p*46.;vec2 id=floor(g);float r=h21(id);vec2 o=fract(g)-.5-.35*(vec2(h21(id+3.),h21(id+9.))-.5);
      float tw=.55+.45*sin(time*(.6+r*2.)+r*40.);
      c+=vec3(1.,.93,.86)*smoothstep(.09*r,.0,length(o))*step(.86,r)*tw*smoothstep(.3,.75,v.y);
      float cx=p.x*2.4+fbm(vec2(p.x*2.,time*.05))*1.5;float cu=pow(.5+.5*sin(cx*3.+time*.12),4.)*smoothstep(.42,.6,v.y+.07*sin(cx*2.))*smoothstep(1.02,.6,v.y);
      c+=mix(vec3(.25,.85,.75),vec3(.9,.4,.85),smoothstep(.5,.85,v.y))*cu*.2*(.7+.3*vn(vec2(p.x*60.,time*.4)));
      for(int i=0;i<2;i++){float T0=time*.13+float(i)*.47;float id=floor(T0),ft=fract(T0)*6.;vec2 a=vec2(h21(vec2(id,float(i)+2.))*uRes.x/uRes.y,.72+.26*h21(vec2(id,float(i)+5.)));vec2 dr=normalize(vec2(.9*(h21(vec2(id,9.))>.5?1.:-1.),-.42));vec2 q=p-a-dr*ft*.6;float al=dot(q,-dr);float ac=length(q+dr*al);c+=vec3(1.,.92,.85)*smoothstep(.0028,0.,ac)*smoothstep(.2,0.,al)*step(0.,al)*step(ft,1.)*(1.-ft);}
      c+=(h21(v*900.)-.5)*.012;gl_FragColor=vec4(c,1.);}`}));u.frustumCulled=!1,u.renderOrder=-10,n.add(u);let h=new zt(new ln(90,90),new In({transparent:!0,depthWrite:!1,blending:ts,uniforms:{time:s,k:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time,k;${sp}
    void main(){float d=length(v);float disc=smoothstep(.305,.299,d);float t=fbm(v*7.+3.)*.75+fbm(v*26.)*.35;for(int i=0;i<9;i++){float q=float(i);vec2 o=(vec2(h21(vec2(q,1.)),h21(vec2(q,7.)))-.5)*.44;float r=.02+.045*h21(vec2(q,3.));float e=length(v-o);t+=.22*smoothstep(r,r*.8,e)-.3*smoothstep(r*.18,0.,abs(e-r));}
      vec3 c=disc*mix(vec3(.93,.80,.86),vec3(.78,.50,.72),t*.95)*.85;
      c+=vec3(.86,.42,.76)*pow(max(0.,1.-d),2.6)*.62;
      c+=vec3(1.,.8,.9)*smoothstep(.02,.0,abs(d-.40))*.10+vec3(1.,.8,.9)*smoothstep(.008,.0,abs(d-.52))*.12;
      gl_FragColor=vec4(c*k,1.);}`}));h.renderOrder=-9,n.add(h);let d=new mu(16773610,6961758,.75);n.add(d);let f=new vu(16769220,3);f.castShadow=!0,f.shadow.mapSize.setScalar(innerWidth<800?1024:2048),Object.assign(f.shadow.camera,{left:-9,right:9,top:11,bottom:-9,near:1,far:42}),f.shadow.bias=-6e-4,f.shadow.normalBias=.03,f.shadow.radius=4,n.add(f,f.target);{let U=new bl,L=document.createElement("canvas");L.width=8,L.height=128;let B=L.getContext("2d"),X=B.createLinearGradient(0,0,0,128);[[0,"#7f8fc4"],[.42,"#e9b7cf"],[.52,"#fff0e0"],[.6,"#a06a86"],[1,"#3a2338"]].forEach(ee=>X.addColorStop(...ee)),B.fillStyle=X,B.fillRect(0,0,8,128);let A=new fr(L);A.colorSpace=pn,U.add(new zt(new mr(20,32,16),new hr({map:A,side:qn}))),[[-9,9,7,5,7,16773340,9],[11,5,5,2,9,16761062,6],[0,13,-3,9,3,14674687,5]].forEach(([ee,se,de,oe,me,W,re])=>{let he=new zt(new ln(oe,me),new hr({color:new nt(W).multiplyScalar(re),side:Tn}));he.position.set(ee,se,de),he.lookAt(0,0,0),U.add(he)});let k=new Bl(t);n.environment=k.fromScene(U,.02).texture,n.environmentIntensity=.62,k.dispose()}let p=new xu(15761368,160,40,1.8);n.add(p);let g=(U,L={})=>new vo({color:U,roughness:.45,metalness:.05,...L}),m={ivory:g(16181725),wine:g(9379120),silk:g(12795211),teal:g(2850688),orchid:g(14712784,{emissive:9056124,emissiveIntensity:.5}),gold:g(14722634,{metalness:.75,roughness:.28}),dark:g(4657182),glass:g(9429208,{transparent:!0,opacity:.4,roughness:.1})},_=_M({M:m}),y=(()=>{let L=document.createElement("canvas");L.width=L.height=384;let B=L.getContext("2d"),X=B.createImageData(384,384),A=Float32Array.from({length:4096},Math.random),k=(se,de,oe)=>{let me=Math.floor(se),W=Math.floor(de),re=se-me,he=de-W,ue=re*re*(3-2*re),we=he*he*(3-2*he),je=(Qe,lt)=>A[(Qe%oe+oe)%oe+(lt%oe+oe)%oe*64];return(je(me,W)*(1-ue)+je(me+1,W)*ue)*(1-we)+(je(me,W+1)*(1-ue)+je(me+1,W+1)*ue)*we};for(let se=0;se<384;se++)for(let de=0;de<384;de++){let oe=0,me=.5;for(let ue=0,we=4;ue<5;ue++,we*=2)oe+=me*k(de/384*we,se/384*we,we),me*=.5;let W=Math.pow(1-Math.abs(Math.sin((de/384*2+se/384*2)*Math.PI+oe*9)),7),re=236+oe*22-W*74,he=(se*384+de)*4;X.data[he]=re,X.data[he+1]=re-3-W*3,X.data[he+2]=re-7+W*8,X.data[he+3]=255}B.putImageData(X,0,0);let ee=se=>{let de=new fr(L);return de.wrapS=de.wrapT=_l,de.repeat.set(.16,.16),de.anisotropy=8,se&&(de.colorSpace=pn),de};return[ee(!0),ee(!1)]})(),S=U=>new Os({color:U,map:y[0],bumpMap:y[1],bumpScale:.6,roughness:.42,clearcoat:.45,clearcoatRoughness:.3}),v=FC(),E=U=>{let L=new ln(xr,zs);L.translate(-U*xr/2,zs/2,0);let B=L.attributes.uv;for(let X=0;X<B.count;X++)B.setX(X,B.getX(X)*.5+(U>0?.5:0));return L},T={"-1":E(-1),1:E(1)},x=(U,L=0)=>U.map((B,X)=>new vo({color:B,alphaMap:v,bumpMap:v,bumpScale:X===3?3:0,alphaTest:.5,side:Tn,roughness:.42,metalness:L})),w=xa(new Gn,xr+1.15,Uu+.35,zs+1.7,-.6);w.holes.push(xa(new Ds,xr,Uu,zs,-.01));let D=new Ns(w,{depth:.7,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:3,curveSegments:40}),R=U=>new ca(new yo(xa(new Ds,xr+U,Uu+U*.3,zs+U*1.45).getPoints(50).slice(0,-1).map(L=>Ur(L.x,L.y,.8))),260,.045,6),H=R(.38),z=R(.8),G=(()=>{let U=new Gn;for(let L=0;L<16;L++){let B=L%2?.27:.4,X=L*Math.PI/8;U[L?"lineTo":"moveTo"](Math.cos(X)*B,Math.sin(X)*B)}return new Ns(U,{depth:.1,bevelSize:.03,bevelThickness:.03,bevelSegments:2})})(),q=xa(new Ds,xr+.6,Uu+.18,zs+.85).getSpacedPoints(64).filter(U=>U.y>.5),$=(U,L,B)=>{let X=new ci;X.position.set(U,0,L);let A=x(B?B.door:[9400184,12097434,14270648,16445670],B?.metal),k=new zt(D,S(B?B.frame:16774120));k.castShadow=k.receiveShadow=!0;let ee=new Is(G,_.X.gold,q.length),se=new Ut;q.forEach((oe,me)=>ee.setMatrixAt(me,se.makeScale(.3,.3,.5).setPosition(oe.x,oe.y,.74))),X.add(k,ee,new zt(H,_.X.gold),new zt(z,B?B.trim:m.silk)),B&&X.add(_.sign(B));let de=new zt(G,m.gold);return de.position.set(0,zs+.92,.78),de.scale.setScalar(.75),X.add(de),X.doors=[-1,1].map(oe=>{let me=new ci;return me.position.set(oe*xr,0,.3),A.forEach((W,re)=>{let he=new zt(T[oe],W);he.position.z=(re-3)*.045,he.receiveShadow=re===3,he.castShadow=re===0,me.add(he)}),me.side=oe,X.add(me),me}),n.add(X),X},te=$(0,-4);te.open=0;let J=[0,5,-4,4,-5,0],b=J.map((U,L)=>$(U,-52-L*30,_.themes[L])),P=(U,L,B=0,X=0,A=0)=>{let k=new zt(U,L);return k.position.set(B,X,A),k},M=(...U)=>{let L=new ci;return L.add(...U),L},F=(U,L)=>new Ns(U,{depth:L,bevelSize:.04,bevelThickness:.04,bevelSegments:3,curveSegments:16}),Q=(U,L,B,X)=>{let A=new Gn,k=-U/2,ee=-L/2;return A.moveTo(k+B,ee),X&&(A.lineTo(k+B+.1,ee),A.lineTo(k+B-.1,ee-.34),A.lineTo(k+B+.5,ee)),A.lineTo(k+U-B,ee),A.quadraticCurveTo(k+U,ee,k+U,ee+B),A.lineTo(k+U,ee+L-B),A.quadraticCurveTo(k+U,ee+L,k+U-B,ee+L),A.lineTo(k+B,ee+L),A.quadraticCurveTo(k,ee+L,k,ee+L-B),A.lineTo(k,ee+B),A.quadraticCurveTo(k,ee,k+B,ee),A},Y=new Gn([[-.78,.5],[0,-.12],[.78,.5]].map(U=>new Ce(...U))),O={env:new ks(1.7,1.15,.16,3,.07),flap:F(Y,.03),seal:new Di(.15,.15,.08,24).rotateX(Math.PI/2),bub:F(Q(1.7,1.1,.4,!0),.2),dot:new mr(.11,16,12),arc:new Us(.72,.17,14,36,Math.PI*.8),ear:new aa(.26,.16,6,18),coin:new Di(.45,.45,.12,40).rotateX(Math.PI/2),coinRing:new Us(.36,.03,8,40),sheet:new ks(1.5,1.8,.1,3,.05),ball:new mr(.32,24,18),orbit:new Us(1,.035,8,60),e:new mr(.11,14,10),book:new ks(1.3,.28,1,3,.06),page:new dr(1.24,.18,.96),col:new Di(.12,.14,1.1,16),slab:new ks(2.3,.2,.8,2,.05),roof:F(new Gn([[-1.2,0],[0,.65],[1.2,0]].map(U=>new Ce(...U))),.6),flask:new pr([[0,0],[.55,0],[.6,.1],[.2,.85],[.2,1.2],[.26,1.25]].map(U=>new Ce(...U)),28),liq:new pr([[0,.04],[.5,.04],[.53,.12],[.36,.48],[0,.48]].map(U=>new Ce(...U)),28)},ie=(()=>{let U=document.createElement("canvas");U.width=300,U.height=360;let L=U.getContext("2d");L.fillStyle="#fbf3ea",L.fillRect(0,0,300,360),L.fillStyle="#2b7f80",L.fillRect(0,0,300,52);for(let X=0;X<7;X++)for(let A=0;A<3;A++)L.fillStyle=(X+A)%4===0?"#c33d4b":X===6?"#e07fd0":"#c9b4ae",L.fillRect(20+A*92,74+X*40,40+(X*7+A*13)%32,12);L.strokeStyle="#d9c8c0";for(let X=1;X<8;X++)L.beginPath(),L.moveTo(0,60+X*40),L.lineTo(300,60+X*40),L.stroke();let B=new fr(U);return B.colorSpace=pn,B})(),ye=new vo({map:ie,roughness:.6}),pe={mail:()=>M(P(O.env,m.ivory),P(O.flap,m.silk,0,0,.07),P(O.seal,m.gold,0,-.02,.16)),chat:(U=m.orchid)=>M(P(O.bub,U),...[-.4,0,.4].map(L=>P(O.dot,m.ivory,L,0,.26))),phone:()=>{let U=P(O.arc,m.silk);U.rotation.z=Math.PI*.1;let L=P(O.ear,m.wine,-.68,.1),B=P(O.ear,m.wine,.68,.1);return M(U,L,B)},coin:()=>M(P(O.coin,m.gold),P(O.coinRing,m.ivory,0,0,.07)),sheet:()=>M(P(O.sheet,m.ivory),P(new ln(1.36,1.64),ye,0,0,.056)),atom:()=>{let U=M(P(O.ball,m.silk));return[0,1,2].forEach(L=>{let B=M(P(O.orbit,m.gold),P(O.e,m.orchid,1,0,0));B.rotation.set(1.2,L*1.05,L*1.05),U.add(B)}),U},books:()=>{let U=[m.wine,m.teal,m.orchid].map((L,B)=>{let X=M(P(O.book,L),P(O.page,m.ivory,.05,0,.04));return X.position.y=B*.3,X.rotation.y=B*.3-.3,X});return M(...U)},flask:()=>M(P(O.liq,m.orchid),P(O.flask,m.glass)),bank:()=>M(P(O.slab,m.ivory,0,-.65),P(O.slab,m.ivory,0,.6),P(O.roof,m.silk,0,.72,-.3),...[-.85,-.28,.28,.85].map(U=>P(O.col,m.ivory,U,0,.1)))},ve=[],Re=(U,L,B,X,A,k=1,ee=null)=>{let se=L();return se.position.set(B,X,A),se.scale.setScalar(k),se.u={p:Ur(B,X,A),s:k,ph:Math.random()*6.3,ry:(Math.random()-.5)*.5,home:ee},U.add(se),ve.push(se),se},tt=()=>pe.chat(m.teal),Le=b.map(()=>[]),Ue=[];b.forEach((U,L)=>_.build(L).forEach(({make:B,p:[X,A,k,ee]},se)=>Ue.push(()=>{let de=Re(U,B,X,A,k,ee,U);return Object.assign(de.u,{ry:[.12,.3,-.3,.28,-.28][se],h:0,hover:0,calm:!0}),Le[L][se]=de,de})));let Te=new ci;n.add(Te),[[pe.mail,-8.2,8.9,0,.8],[pe.chat,6.6,9.3,0,.75],[pe.phone,-7.6,1.5,1,.65],[pe.sheet,5.9,1.9,2,.55],[pe.mail,8.8,6.6,-2,.7],[tt,-12.5,5,-4,.9]].forEach(U=>Re(Te,...U));let le=new ci;n.add(le),[[pe.mail,-9,7,-232],[pe.chat,9,6,-236],[pe.mail,7,2,-250],[pe.phone,-8,3,-252],[tt,8,8,-266],[pe.mail,10,4,-272]].forEach(U=>Re(le,...U,.9));let Me=new zt(new ln(1,1,1800,28),new In({side:Tn,transparent:!0,uniforms:{time:s,uB:a},vertexShader:`uniform float time;varying vec2 v;varying vec3 vp,vn;
    vec3 P(float z,float w){
      vec3 c=vec3(7.5*sin(z*.075+.4)+1.5*sin(z*.21+time*.25),-.35+1.35*sin(z*.11+1.)+.3*sin(z*.33+time*.5),z);
      float a=z*.16+time*.12+sin(z*.3+time*.4)*.5;
      c+=vec3(cos(a),sin(a),0.)*w*2.2;c.y+=.2*sin(w*13.+z*.9+time*.9);c.x+=.16*sin(w*9.-z*1.1+time*.6);
      c.y+=.05*sin(w*31.+z*.35);return c;}
    void main(){v=uv;float z=mix(4.,-300.,uv.x),w=uv.y-.5;vec3 c=P(z,w);
      vn=normalMatrix*normalize(cross(P(z+.05,w)-c,P(z,w+.02)-c));
      vec4 m=modelViewMatrix*vec4(c,1.);vp=m.xyz;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 uB;varying vec2 v;varying vec3 vp,vn;
    void main(){vec3 n=normalize(vn);float l=abs(n.z);float s=pow(abs(dot(n,normalize(vec3(-.5,.7,.6)))),6.);
      vec3 c=mix(vec3(.34,.05,.12),vec3(.76,.21,.28),l);c+=vec3(1.,.62,.60)*s*.5;
      float f=smoothstep(22.,95.,-vp.z);c=mix(c,uB,f);
      float e=smoothstep(0.,.03,v.y)*smoothstep(1.,.97,v.y);gl_FragColor=vec4(c,.94*e*(1.-f*.7)*smoothstep(3.,8.,-vp.z));}`}));Me.frustumCulled=!1,n.add(Me);let ge=new zt(new ln(260,200).rotateX(-Math.PI/2),new In({transparent:!0,depthWrite:!1,uniforms:{time:s,uB:a,uC:l},vertexShader:"varying vec3 w;varying float d;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;vec4 m=viewMatrix*p;d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`uniform vec3 uB,uC;uniform float time;varying vec3 w;varying float d;${sp}
    void main(){vec2 p=w.xz*.16;float n=fbm(p+vec2(time*.05,time*.02)+fbm(p*1.7-time*.03));
      vec3 c=mix(uB,uC,smoothstep(.35,.8,n));float a=smoothstep(.22,.62,n)*.85+.12;
      a*=smoothstep(2.,12.,d);c=mix(c,uB,smoothstep(30.,95.,d));gl_FragColor=vec4(c,a*smoothstep(100.,62.,d));}`}));ge.position.y=-.1,n.add(ge);let Z=900,Se=new Float32Array(Z*3),ke=new Float32Array(Z);for(let U=0;U<Z;U++)Se.set([(Math.random()-.5)*34,Math.random()*14,8-Math.random()*300],U*3),ke[U]=Math.random();let Pe=new Kt;Pe.setAttribute("position",new bn(Se,3)),Pe.setAttribute("sd",new bn(ke,1));let De={value:1},Xe=new xo(Pe,new In({transparent:!0,depthWrite:!1,blending:ts,uniforms:{time:s,uPx:De},vertexShader:"attribute float sd;uniform float time,uPx;varying float a;void main(){vec3 p=position;p.y+=sin(time*.3+sd*30.)*.7;p.x+=cos(time*.2+sd*50.)*.6;vec4 m=modelViewMatrix*vec4(p,1.);a=(.35+.65*abs(sin(time*(.4+sd)+sd*20.)))*smoothstep(60.,20.,-m.z)*smoothstep(1.,4.,-m.z);gl_PointSize=uPx*(40.+70.*sd)/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.82,.72)*pow(max(0.,1.-d*2.),2.4)*a,1.);}"}));Xe.frustumCulled=!1,n.add(Xe);let ze=xM({scene:n,cam:i,M:m,mat:g,mesh:P,group:M,ext:F,G:O,time:s,uB:a,archShape:xa(new Gn),gates:b,heroGate:te,noise:sp,co:_}),V,Ne=!0,Oe=()=>{let U=innerWidth,L=innerHeight,B=U/L;Ne=U>=900&&B>1.05,t.setPixelRatio(Math.min(devicePixelRatio,U<800?1.5:1.75)),t.setSize(U,L,!1),i.aspect=B,i.updateProjectionMatrix(),c.value.set(U,L),De.value=L/900*t.getPixelRatio();let X=Ne?Math.min(4.7,B*2.7):0,A=Ne?15.5:25,k=Ne?5.4:1.4,ee=[Ur(0,Ne?5.2:8.2,Ne?12.5:19),Ur(0,4.6,-3),Ur(0,5,-18)];b.forEach(de=>{let{x:oe,z:me}=de.position;ee.push(Ur(oe-X,k,me+A),Ur(oe,4.6,me))});let se=b[5].position.z;ee.push(Ur(0,5,se-14),Ur(0,5.4,se-28),Ur(0,5,se-42),Ur(0,5,se-58)),V=ee},Ge=new K,xe=(U,L,B,X,A)=>.5*(2*L+(B-U)*A+(2*U-5*L+4*B-X)*A*A+(3*L-U-3*B+X)*A*A*A),$e=U=>{let L;if(U<=-1)L=(U+2)*2;else if(U<=0)L=2+Hl(U,-1,0);else if(U<=6){let oe=Math.min(5,Math.floor(U));L=3+2*(oe+Hl(U-oe,.2,.86))}else L=9+U;L=Gg(L,0,V.length-1.0001);let B=Math.floor(L),X=L-B,A=oe=>V[Gg(oe,0,V.length-1)],[k,ee,se,de]=[A(B-1),A(B),A(B+1),A(B+2)];return Ge.set(xe(k.x,ee.x,se.x,de.x,X),xe(k.y,ee.y,se.y,de.y,X),ee.z+(se.z-ee.z)*X)},Ee={T:-2,target:-2,mx:0,my:0,px:0,py:0},We=U=>{let L=0;for(;L<rp.length-2&&U>rp[L+1].t;)L++;let B=rp[L],X=rp[L+1],A=Gg((U-B.t)/(X.t-B.t),0,1);o.value.copy(B.a).lerp(X.a,A),a.value.copy(B.b).lerp(X.b,A),l.value.copy(B.c).lerp(X.c,A),n.fog.color.setRGB(a.value.r,a.value.g,a.value.b,pn)};function N(U){e||(s.value+=U),Ee.T+=(Ee.target-Ee.T)*(e?1:1-Math.exp(-U*5)),Ee.px+=(Ee.mx-Ee.px)*.05,Ee.py+=(Ee.my-Ee.py)*.05;let L=$e(Ee.T),B=s.value;We(Ee.T),i.position.set(L.x+Ee.px*.45,L.y-Ee.py*.3,L.z),i.rotation.set(Ee.py*.012,-Ee.px*.022,0),h.position.set(i.position.x*.8+(Ne?34*Hl(Ee.T,8.2,8.9):0),11,i.position.z-110),h.material.uniforms.k.value=1-(Ne?.3:.75)*Hl(Ee.T,5.5,6.3),ge.position.z=i.position.z-60,ge.position.x=i.position.x,p.position.set(i.position.x+3,6,i.position.z-(Ne?20:31)),[te,...b].forEach(A=>{let k=i.position.z-A.position.z;if(A.visible=k>-2&&k<100,!A.visible)return;let ee=A===te?A.open:.1+.9*(1-Hl(k,5,Ne?13.5:20));A.o=ee,A.doors.forEach(se=>{se.rotation.y=-se.side*ee*1.62})});for(let A of ve){let k=A.u,ee=k.home?Hl(k.home.o??0,.12,.8):0,se=1+ee*1.6;A.position.set(k.p.x*se+(ee&&Math.abs(k.p.x)<1.5?ee*7*(k.p.y>4.5?1:-1):0),k.p.y+Math.sin(B*.8+k.ph)*.2,k.p.z);let de=k.calm?.45:1;k.calm&&(k.h+=(k.hover-k.h)*Math.min(1,U*8),A.position.z+=k.h*.8,A.visible=k.ready&&i.position.z-k.home.position.z<64,(A.userData.live||[]).forEach(oe=>{oe.rotation[oe.userData.spin]+=U*(oe.userData.v||5)*(1+k.h*2)*(e?0:1)})),A.rotation.set(Math.sin(B*.5+k.ph)*.12*de,k.ry*(1-(k.h||0)*.8)+Math.sin(B*.45+k.ph)*.4*de+(k.h||0)*Math.sin(B*1.6)*.35,Math.sin(B*.6+k.ph)*.1*de),A.scale.setScalar(k.s*(1-ee*.5)*(1+(k.h||0)*.22))}let X=te;for(let A of b)Math.abs(i.position.z-12-A.position.z)<Math.abs(i.position.z-12-X.position.z)&&(X=A);f.target.position.set(X.position.x,5,X.position.z),f.position.set(X.position.x-8,15,X.position.z+17),ze.update(B,U,Ee.T,innerHeight*t.getPixelRatio(),Ne),t.render(n,i)}let C=()=>new Promise(U=>window.requestIdleCallback?requestIdleCallback(U,{timeout:250}):setTimeout(U,30)),ne=(U,L)=>t.compileAsync(U,i,L).catch(()=>{}),be=ne(n),_e=async()=>{for(let U of[...Ue,...ze.tasks]){await C();let L=U();L&&(L.u&&(L.visible=!1),await ne(L,n),L.u&&(L.u.ready=!0))}},Ae=new K,Ie=U=>Le[U].map(L=>{L.getWorldPosition(Ae);let B=i.position.z-Ae.z;return Ae.project(i),{x:(Ae.x+1)/2*innerWidth,y:(1-Ae.y)/2*innerHeight,r:L.u.s*1.15/(B*Math.tan(i.fov*Math.PI/360))*innerHeight/2}});return Oe(),addEventListener("resize",Oe),{ready:be,furnish:_e,state:Ee,render:N,items:Le,spots:Ie,heroGate:te,renderer:t,magic:ze,isWide:()=>Ne}}var Ur,Vl,Hl,Gg,rp,sp,xr,Uu,zs,MM=ct(()=>{Gl();zg();yM();Fg();Ur=(r,e,t)=>new K(r,e,t),Vl=r=>new nt().setHex(r,Qr),Hl=ga.smoothstep,Gg=ga.clamp,rp=[[-2,665650,4162181,10470596],[0,1058365,6122140,11774159],[2.5,2561336,10504838,14722246],[5,3411490,10238796,13666954],[8,3346490,10108771,13994656],[9,4132908,11027274,14454144]].map(([r,e,t,n])=>({t:r,a:Vl(e),b:Vl(t),c:Vl(n)})),sp=`
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}`,xr=3.5,Uu=5.6,zs=10.4});function SM(){let r,e,t,n=!1,i=[146.83,155.56,185,196,220,233.08,261.63,293.66,311.13,369.99,392,440],s=(u,h=0,d=.16)=>{let f=r.currentTime+h,p=Math.round(r.sampleRate/u),g=r.createBuffer(1,r.sampleRate*2.2,r.sampleRate),m=g.getChannelData(0);for(let v=0;v<p;v++)m[v]=Math.random()*2-1;for(let v=p;v<m.length;v++)m[v]=(m[v-p]+m[v-p+1])*.4975;let _=r.createBufferSource(),y=r.createGain(),S=r.createBiquadFilter();_.buffer=g,S.type="lowpass",S.frequency.value=2100,y.gain.setValueAtTime(d,f),y.gain.exponentialRampToValueAtTime(.001,f+2.1),_.connect(S).connect(y).connect(e),_.start(f)},o=()=>{r=new AudioContext,e=r.createGain(),e.gain.value=0;let u=r.createDelay(1),h=r.createGain();u.delayTime.value=.38,h.gain.value=.42,e.connect(r.destination),e.connect(u),u.connect(h).connect(u),h.connect(r.destination),[73.42,110,146.83].forEach((d,f)=>{let p=r.createOscillator(),g=r.createGain();p.type="sine",p.frequency.value=d,p.detune.value=f*4,g.gain.value=.045/(f+1),p.connect(g).connect(e),p.start()})},a=5,l=()=>{let u=0;for(let h=0,d=3+Math.random()*4;h<d;h++)a=Math.min(11,Math.max(0,a+Math.floor(Math.random()*5)-2)),s(i[a],u,.1+Math.random()*.08),u+=Math.random()<.3?.6:.3;t=setTimeout(l,(u+1+Math.random()*1.6)*1e3)},c=u=>{e.gain.cancelScheduledValues(r.currentTime),e.gain.setTargetAtTime(u,r.currentTime,.3)};return{toggle(){return r||o(),n=!n,clearTimeout(t),n?(r.resume(),c(.8),l()):(c(0),setTimeout(()=>{n||r.suspend()},1600)),n},chime(u=!0){n&&[5,7,9,11].forEach((h,d)=>s(i[u?h:14-h]*2,d*.07,.07))},hush(u){n&&(clearTimeout(t),u?r.suspend():(r.resume(),l()))}}}var bM=ct(()=>{});var Hg,TM=ct(()=>{Hg=`<svg class="roaa" viewBox="0 0 900 860" role="img" aria-label="Illustration of Roaa in a burgundy hijab and headset, working at her laptop" xmlns="http://www.w3.org/2000/svg">\r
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
  <pattern id="weave" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 1.200h5M0 3.700h5" stroke="#ffd2cb" stroke-width=".5" opacity=".2"/><path d="M1.200 0v5M3.700 0v5" stroke="#4d0815" stroke-width=".5" opacity=".24"/></pattern>\r
  <linearGradient id="gSheen" x1="0" y1="0" x2="1" y2="1"><stop offset=".12" stop-color="#ffb9ad" stop-opacity="0"/><stop offset=".26" stop-color="#ffc4b8" stop-opacity=".42"/><stop offset=".42" stop-color="#ffb9ad" stop-opacity="0"/><stop offset=".7" stop-color="#2c0410" stop-opacity="0"/><stop offset="1" stop-color="#2c0410" stop-opacity=".5"/></linearGradient>\r
  <clipPath id="cFace"><path d="M-98-34C-99 18-90 58-64 94-44 122-20 137 0 137 26 137 54 120 76 92 98 60 103 14 101-34 98-100 58-146 2-146-54-146-95-100-98-34Z"/></clipPath>\r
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
  <g id="r-tail"><path d="M585 486C660 497 712 540 724 620 734 690 726 748 742 812L650 812C668 700 640 600 560 545Z" fill="url(#gTail)"/><path d="M585 486C660 497 712 540 724 620 734 690 726 748 742 812L650 812C668 700 640 600 560 545Z" fill="url(#weave)"/></g>\r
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
    <path d="M338 372C322 430 318 476 336 508 372 560 470 566 548 560 610 556 660 566 706 606 700 548 660 506 604 486 560 470 556 420 562 356 540 420 512 458 470 474 420 462 372 432 338 372Z" fill="url(#gDrape)"/><path d="M338 372C322 430 318 476 336 508 372 560 470 566 548 560 610 556 660 566 706 606 700 548 660 506 604 486 560 470 556 420 562 356 540 420 512 458 470 474 420 462 372 432 338 372Z" fill="url(#weave)"/><path d="M338 372C322 430 318 476 336 508 372 560 470 566 548 560 610 556 660 566 706 606 700 548 660 506 604 486 560 470 556 420 562 356 540 420 512 458 470 474 420 462 372 432 338 372Z" fill="url(#gSheen)"/>\r
    <path d="M562 350C556 410 520 462 456 482 410 496 366 494 330 478 326 500 336 520 356 530 430 540 520 520 590 484 566 450 562 400 562 350Z" fill="url(#gHood)"/>\r
    <g fill="none" stroke-linecap="round">\r
      <path d="M344 420C370 462 410 482 452 484M340 448C362 480 396 500 440 502M560 420C540 470 480 506 370 516M574 462C530 500 470 520 384 526" stroke="#681422" stroke-width="4.5" opacity=".6"/>\r
      <path d="M352 500C420 512 500 492 556 440M400 540C480 552 570 536 650 556M470 548C560 546 620 548 680 580" stroke="#f09a92" stroke-width="3" opacity=".45"/>\r
      <path d="M380 548C470 566 560 542 640 546M600 500C640 514 672 540 692 572" stroke="#681422" stroke-width="4" opacity=".5"/>\r
    </g>\r
  </g>\r
\r
  <path d="M352 400C400 470 500 474 552 396L560 440C510 500 400 506 346 452Z" fill="#2c0410" opacity=".42" filter="url(#soft)"/>\r
  <!-- head -->\r
  <g id="r-headPivot"><g id="r-head" transform="translate(446 268) rotate(-7)">\r
    <path d="M0-184C-88-184-136-122-134-30-132 50-122 112-84 150L92 150C128 108 140 44 138-30 136-124 88-184 0-184Z" fill="#571120"/>\r
    <!-- face -->\r
    <path id="r-face" d="M-98-34C-99 18-90 58-64 94-44 122-20 137 0 137 26 137 54 120 76 92 98 60 103 14 101-34 98-100 58-146 2-146-54-146-95-100-98-34Z" fill="url(#gSkin)"/>\r
    <path d="M76 92C98 60 103 14 101-34 99-70 88-100 70-120 84-60 84 10 58 60 40 96 16 118-20 130-8 137 6 138 14 136 40 130 60 114 76 92Z" fill="#b8694c" opacity=".28" filter="url(#soft4)"/>\r
    <ellipse cx="-62" cy="42" rx="34" ry="25" fill="url(#gBlush)"/><ellipse cx="62" cy="42" rx="36" ry="26" fill="url(#gBlush)"/>\r
    <g clip-path="url(#cFace)">\r
      <path d="M-104-60C-88-120-50-136 0-136 50-136 92-112 106-50L112-160H-112Z" fill="#8a4430" opacity=".5" filter="url(#soft)" transform="translate(0 16)"/>\r
      <g fill="#a05a40" filter="url(#soft4)"><path d="M-20-44C-26-20-22 0-16 14L-6 30-22 40C-36 20-34-20-20-44Z" opacity=".22"/><ellipse cx="-50" cy="-15" rx="34" ry="13" opacity=".3"/><ellipse cx="46" cy="-17" rx="36" ry="13" opacity=".3"/><ellipse cx="-4" cy="50" rx="24" ry="7" opacity=".32"/><ellipse cx="-3" cy="109" rx="28" ry="6" opacity=".34"/></g>\r
      <g fill="#fff1de" filter="url(#soft4)"><ellipse cx="-8" cy="-78" rx="42" ry="20" opacity=".32"/><ellipse cx="-66" cy="22" rx="17" ry="9" opacity=".5" transform="rotate(-24 -66 22)"/><ellipse cx="62" cy="21" rx="20" ry="9" opacity=".42" transform="rotate(22 62 21)"/><ellipse cx="-9" cy="30" rx="7" ry="6" opacity=".7"/><ellipse cx="0" cy="122" rx="15" ry="7" opacity=".4"/></g>\r
    </g>\r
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
      <g clip-path="url(#cEyeL)"><g class="iris"><circle cx="-50" cy="-7" r="15" fill="url(#gIris)"/><path d="M-43.0 -7.0L-36.5 -7.0M-43.2 -5.4L-36.8 -4.0M-43.7 -4.0L-37.8 -1.1M-44.5 -2.6L-39.4 1.4M-45.6 -1.5L-41.6 3.6M-47.0 -0.7L-44.1 5.2M-48.4 -0.2L-47.0 6.2M-50.0 0.0L-50.0 6.5M-51.6 -0.2L-53.0 6.2M-53.0 -0.7L-55.9 5.2M-54.4 -1.5L-58.4 3.6M-55.5 -2.6L-60.6 1.4M-56.3 -4.0L-62.2 -1.1M-56.8 -5.4L-63.2 -4.0M-57.0 -7.0L-63.5 -7.0M-56.8 -8.6L-63.2 -10.0M-56.3 -10.0L-62.2 -12.9M-55.5 -11.4L-60.6 -15.4M-54.4 -12.5L-58.4 -17.6M-53.0 -13.3L-55.9 -19.2M-51.6 -13.8L-53.0 -20.2M-50.0 -14.0L-50.0 -20.5M-48.4 -13.8L-47.0 -20.2M-47.0 -13.3L-44.1 -19.2M-45.6 -12.5L-41.6 -17.6M-44.5 -11.4L-39.4 -15.4M-43.7 -10.0L-37.8 -12.9M-43.2 -8.6L-36.8 -10.0" stroke="#b5794a" stroke-width=".9" opacity=".6"/><circle cx="-50" cy="-7" r="15" fill="none" stroke="#120604" stroke-width="2"/><circle cx="-50" cy="-7" r="6.5" fill="#0d0504"/><circle cx="-45" cy="-13" r="4.6" fill="#fff"/><circle cx="-55" cy="-1" r="2" fill="#fff" opacity=".7"/></g><path d="M-80-6C-66-25-40-26-22-4L-22-1C-40-19-64-18-80-1Z" fill="#6b3527" opacity=".4"/></g>\r
      <path d="M-90-15C-84-10-80-8-77-5-65-21-41-23-25-3-38-28-68-32-81-13Z" fill="#160a09"/>\r
      <path d="M-78-20C-66-34-42-34-28-18" stroke="#8d4a38" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>\r
      <path d="M-70 5C-58 11-40 9-28 0" stroke="#8d4a38" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>\r
    </g>\r
    <g id="r-eyeR">\r
      <path d="M20-4C34-26 62-24 74-6 62 9 34 10 20-4Z" fill="#fffaf6"/>\r
      <g clip-path="url(#cEyeR)"><g class="iris"><circle cx="46" cy="-8" r="15" fill="url(#gIris)"/><path d="M53.0 -8.0L59.5 -8.0M52.8 -6.4L59.2 -5.0M52.3 -5.0L58.2 -2.1M51.5 -3.6L56.6 0.4M50.4 -2.5L54.4 2.6M49.0 -1.7L51.9 4.2M47.6 -1.2L49.0 5.2M46.0 -1.0L46.0 5.5M44.4 -1.2L43.0 5.2M43.0 -1.7L40.1 4.2M41.6 -2.5L37.6 2.6M40.5 -3.6L35.4 0.4M39.7 -5.0L33.8 -2.1M39.2 -6.4L32.8 -5.0M39.0 -8.0L32.5 -8.0M39.2 -9.6L32.8 -11.0M39.7 -11.0L33.8 -13.9M40.5 -12.4L35.4 -16.4M41.6 -13.5L37.6 -18.6M43.0 -14.3L40.1 -20.2M44.4 -14.8L43.0 -21.2M46.0 -15.0L46.0 -21.5M47.6 -14.8L49.0 -21.2M49.0 -14.3L51.9 -20.2M50.4 -13.5L54.4 -18.6M51.5 -12.4L56.6 -16.4M52.3 -11.0L58.2 -13.9M52.8 -9.6L59.2 -11.0" stroke="#b5794a" stroke-width=".9" opacity=".6"/><circle cx="46" cy="-8" r="15" fill="none" stroke="#120604" stroke-width="2"/><circle cx="46" cy="-8" r="6.5" fill="#0d0504"/><circle cx="51" cy="-14" r="4.6" fill="#fff"/><circle cx="41" cy="-2" r="2" fill="#fff" opacity=".7"/></g><path d="M18-4C34-28 64-26 78-6L78-1C62-20 36-20 18 0Z" fill="#6b3527" opacity=".4"/></g>\r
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
      <g clip-path="url(#cMouth)"><path d="M-46 62L40 56 32 76C10 85-22 85-39 78Z" fill="#fffdf8"/><path d="M-4 58V82M-15 58V82M7 58V81M-26 58V80M18 57V79M-35 60V78M27 57V76" stroke="#d8c3b8" stroke-width="1.1" opacity=".8"/><path d="M-48 60C-20 68 14 68 42 56V50H-48Z" fill="#5c1a20" opacity=".3"/></g>\r
      <path d="M-52 63C-34 60-20 56-12 55-7 58-2 58 3 54 14 55 28 57 43 56 24 70-24 74-52 63Z" fill="url(#gLips)"/>\r
      <path d="M-43 74C-22 89 14 89 34 71 28 94 12 106-6 106-26 106-38 94-43 74Z" fill="url(#gLips)"/>\r
      <path d="M-18 97C-8 100 4 99 13 94" stroke="#ffd1c6" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>\r
    </g></g>\r
    <path d="M-56 56C-55 61-53 65-50 67M47 51C46 57 44 60 41 62" stroke="#b06a4e" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>\r
    <path d="M-14 119C-6 123 6 122 12 118" stroke="#b97355" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".5"/>\r
\r
    <!-- hood: outer silhouette minus face opening -->\r
    <path fill-rule="evenodd" fill="url(#gHood)" d="M4-192C-86-194-142-128-140-34-138 44-140 96-112 146-82 196-26 216 30 210 84 204 122 184 138 138 146 90 146 40 144-32 142-130 92-190 4-192ZM-6-150C-52-146-88-112-94-52-98 10-92 74-52 122-30 146-8 160 10 164 44 146 82 104 94 52 104 6 102-50 88-90 70-128 34-150-6-150Z"/>\r
    <path fill-rule="evenodd" fill="url(#weave)" d="M4-192C-86-194-142-128-140-34-138 44-140 96-112 146-82 196-26 216 30 210 84 204 122 184 138 138 146 90 146 40 144-32 142-130 92-190 4-192ZM-6-150C-52-146-88-112-94-52-98 10-92 74-52 122-30 146-8 160 10 164 44 146 82 104 94 52 104 6 102-50 88-90 70-128 34-150-6-150Z"/><path fill-rule="evenodd" fill="url(#gSheen)" d="M4-192C-86-194-142-128-140-34-138 44-140 96-112 146-82 196-26 216 30 210 84 204 122 184 138 138 146 90 146 40 144-32 142-130 92-190 4-192ZM-6-150C-52-146-88-112-94-52-98 10-92 74-52 122-30 146-8 160 10 164 44 146 82 104 94 52 104 6 102-50 88-90 70-128 34-150-6-150Z"/>\r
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
`});var ZC=DM(()=>{rx();Jx();oy();MM();zg();bM();TM();ut.registerPlugin(ft);var Tt=(r,e=document)=>e.querySelector(r),ls=(r,e=document)=>[...e.querySelectorAll(r)],mn=matchMedia("(prefers-reduced-motion:reduce)").matches;document.documentElement.classList.toggle("still",mn);document.body.insertAdjacentHTML("beforeend",'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="archclip" clipPathUnits="objectBoundingBox"><path d="M0 1V.42C0 .2 .34 .13 .5 0 .66 .13 1 .2 1 .42V1Z"/></clipPath></svg>');Tt("#girl").innerHTML=Hg;Tt("#girl2").innerHTML=Hg.replace(/id="/g,'id="c-').replace(/url\(#/g,"url(#c-");function EM(r,e){let t=p=>Tt(`#${e}${p}`,r),n=[t("r-eyeL"),t("r-eyeR")],i=ls(".iris",r),s=t("r-forearm"),o=t("r-person");ut.set(n[0],{svgOrigin:"-50 4"}),ut.set(n[1],{svgOrigin:"46 3"}),ut.set(s,{svgOrigin:"0 0"}),ut.set(t("r-hand"),{svgOrigin:"0 -186"}),ut.set(t("r-headPivot"),{svgOrigin:"450 430"}),ut.set(t("r-mouth"),{svgOrigin:"-4 62"});let a=!0,l=[],c,u=()=>{a&&!mn&&or(n,{scaleY:[{to:.07,duration:75,ease:"inQuad"},{to:1,duration:130,ease:"outQuad"}]}),c=setTimeout(u,2200+Math.random()*3200)};mn||(c=setTimeout(u,1500),l=[ut.to(t("r-headPivot"),{rotation:1.8,y:-3,duration:2.8,ease:"sine.inOut",yoyo:!0,repeat:-1}),ut.to([t("r-body"),t("r-drape")],{y:-2.5,duration:2.1,ease:"sine.inOut",yoyo:!0,repeat:-1}),ut.to(t("r-tail"),{skewX:1.6,svgOrigin:"590 490",duration:3.2,ease:"sine.inOut",yoyo:!0,repeat:-1}),ut.to([t("r-led"),t("r-mic")],{opacity:.25,duration:.8,yoyo:!0,repeat:-1}),ut.to(t("r-steam"),{y:-7,opacity:.15,duration:2,yoyo:!0,repeat:-1,ease:"sine.inOut"}),ut.to(t("r-screenGlow"),{opacity:.5,duration:1.7,yoyo:!0,repeat:-1,ease:"sine.inOut"}),ut.to(t("r-logo"),{rotation:360,svgOrigin:"441 668",duration:26,repeat:-1,ease:"none"})]),new IntersectionObserver(([p])=>{a=p.isIntersecting,l.forEach(g=>g.paused(!a))}).observe(r);let h=[],d=(p,g)=>ut.to(i,{x:p,y:g,duration:.45,ease:"power2.out"});return{q:t,look:d,talk:(p=8)=>{mn||h.push(ut.to(t("r-mouth"),{scaleY:.62,duration:.13,yoyo:!0,repeat:p*2-1,ease:"sine.inOut"}))},pose(p){h.forEach(_=>_.kill()),h=[];let g=mn?0:.9;ut.to(t("r-mouth"),{scaleY:1,duration:.2}),ut.to(t("r-mouse"),{x:0,y:0,duration:.3});let m=p==="call"||p==="wave";ut.to(s,{rotation:p==="call"?9:p==="wave"?-12:82,duration:g,ease:m?"back.out(1.3)":"power3.inOut",overwrite:!0,onComplete(){mn||(p==="wave"&&h.push(ut.to(s,{rotation:8,duration:.42,yoyo:!0,repeat:-1,ease:"sine.inOut"})),m||h.push(ut.to(s,{rotation:80.5,duration:.12,yoyo:!0,repeat:-1,repeatDelay:.05,ease:"sine.inOut"})))}}),d(...{mail:[3,5],chat:[4,4],call:[0,0],excel:[6,5],wave:[-4,0]}[p]),ut.to(t("r-brows"),{y:p==="excel"?3:m?-5:0,duration:.5}),p==="excel"&&!mn&&h.push(ut.to(t("r-mouse"),{x:9,y:2,duration:.7,yoyo:!0,repeat:-1,repeatDelay:.3,ease:"power2.inOut"}))}}}var Ou=EM(Tt("#girl"),""),kC=EM(Tt("#girl2"),"c-");kC.pose("wave");var Fu=Tt("#holo"),qg=ls(".keys button"),op='<p class="eg">Example only, not real customer data.</p>',Vg=(r,e,t,n=34,i)=>{let s={n:0};r.to(s,{n:t.length,duration:t.length/n,ease:"none",onUpdate(){e.textContent=t.slice(0,Math.round(s.n))}},i)},zC={mail(r){Fu.innerHTML=`<div class="pane mail"><header>Inbox <small>1 new</small></header><div class="in"><h4>Opening an account</h4><p class="from">From a new customer</p><p>Hello, can I open a bank account without visiting a branch?</p><div class="reply"><span class="t"></span><span class="caret"></span></div><span class="sent">Send</span><svg class="fly" viewBox="0 0 24 18"><path d="M1 1h22v16H1z"/><path d="M1 2l11 8 11-8"/></svg></div>${op}</div>`,r.from(".mail .in>*:not(.fly)",{y:16,opacity:0,stagger:.09,duration:.45,ease:"power3.out"}),r.add(()=>Ou.look(5,5),"+=.3"),Vg(r,Tt(".reply .t"),"Yes, you can do it all online. I\u2019ll guide you through each step, and I\u2019m one call away if you need me."),r.to(".sent",{scale:.9,duration:.12,yoyo:!0,repeat:1},"+=.35").add(()=>{Tt(".sent").textContent="Sent",mn||or(".fly",{opacity:[0,1,1,0],translateX:[0,-150,-330],translateY:[0,-150,-330],rotate:[0,-18,-8],scale:[.6,1.3,.8],duration:1300,ease:"inOutQuad"}),Ou.look(0,0)})},chat(r){Fu.innerHTML=`<div class="pane chat"><header>Live chat <small>Arabic and English</small></header><div class="in"></div>${op}</div>`;let e=Tt(".chat .in"),t=(n,i,s)=>r.add(()=>{let o=(a,l)=>{let c=document.createElement("div");return c.className=`bub ${i?"me":""} ${l||""}`,s&&!l&&(c.dir="rtl",c.lang="ar"),c.innerHTML=a,e.append(c),mn||or(c,{scale:[.6,1],opacity:[0,1],translateY:[18,0],duration:420,ease:"outBack(1.6)"}),c};if(i&&!mn){let a=o("<i></i><i></i><i></i>","dots");or(a.children,{translateY:[0,-5,0],delay:Oc(110),loop:!0,duration:600}),ut.delayedCall(.75,()=>{a.remove(),e.isConnected&&o(n)})}else o(n);Ou.look(i?4:6,i?5:1)},i?"+=.9":"+=1.4");t("\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643\u0645\u060C \u0637\u0644\u0628\u064A \u0627\u062A\u0623\u062E\u0631 \u0648\u0645\u0634 \u0639\u0627\u0631\u0641 \u0647\u0648 \u0641\u064A\u0646",0,1),t("\u0648\u0639\u0644\u064A\u0643\u0645 \u0627\u0644\u0633\u0644\u0627\u0645! \u062B\u0648\u0627\u0646\u064A \u0648\u0623\u0631\u0627\u062C\u0639 \u0627\u0644\u0637\u0644\u0628 \u0645\u0639 \u062D\u0636\u0631\u062A\u0643.",1,1),t("Thanks! Could you reply in English too?",0),t("Of course. I\u2019ve found your order and I\u2019m following it up now.",1),t("That was quick, thank you!",0)},call(r){Fu.innerHTML=`<div class="pane call"><header>On a call <small class="tm">00:00</small></header><div class="in"><div class="ring"><i></i><i></i><svg viewBox="0 0 24 24"><path d="M6 3.500 9 4l1.500 4.500-2 1.500a12 12 0 0 0 5.500 5.500l1.500-2L20 15l.5 3c0 1.500-1 2.500-2.500 2.500C10.500 20.500 3.500 13.500 3.500 6 3.500 4.500 4.500 3.500 6 3.500z"/></svg></div><div class="bars">${"<i></i>".repeat(22)}</div><p class="cap"><b></b><span></span></p></div>${op}</div>`,mn||(or(".ring i",{scale:[1,1.75],opacity:[.8,0],duration:1700,delay:Oc(700),loop:!0,ease:"outQuad"}),ls(".bars i").forEach((i,s)=>or(i,{scaleY:()=>[.12,.2+Math.random()*.8*Math.sin((s+1)/23*Math.PI)],duration:220+Math.random()*260,loop:!0,alternate:!0,ease:"inOutSine"})));let e={s:0},t=Tt(".tm");r.to(e,{s:11,duration:11,ease:"none",onUpdate(){t.textContent=`00:${String(Math.floor(e.s)).padStart(2,"0")}`}},0);let n=(i,s,o)=>{r.add(()=>{Tt(".cap b").textContent=i,i==="Roaa"&&Ou.talk(Math.round(s.length/8))},o),Vg(r,Tt(".cap span"),s,26,o)};n("Caller","Hi, I need to update the details on my account.",.6),n("Roaa","Happy to help. Let\u2019s go through it together, one detail at a time.",3.4),n("Caller","Great, that\u2019s much easier than I expected.",7.6)},excel(r){let e=[["Email",14,13],["Live chat",22,21],["Calls",18,18]];Fu.innerHTML=`<div class="pane excel"><header>sample-log.xlsx <small>Excel</small></header><div class="in"><p class="fx"><i>fx</i><span></span></p><table><tr><th>Channel</th><th>Opened</th><th>Solved</th></tr>${e.map(s=>`<tr><td>${s[0]}</td><td></td><td></td></tr>`).join("")}<tr class="sum"><td>Total</td><td></td><td></td></tr></table></div>${op}</div>`;let t=Tt(".fx span"),n=ls(".excel tr").slice(1).map(s=>[...s.cells]),i=(s,o,a)=>{r.add(()=>{ls(".sel").forEach(l=>l.classList.remove("sel")),s.classList.add("sel")},"+=.18"),Vg(r,t,a||String(o),24),r.add(()=>{s.textContent=o,mn||or(s,{backgroundColor:["#f0a3e4",a?"#dcefe8":"#fff7f0"],duration:700})})};[1,2].forEach(s=>{e.forEach((o,a)=>i(n[a][s],o[s]))}),i(n[3][1],54,"=SUM(B2:B4)"),i(n[3][2],52,"=SUM(C2:C4)")}},wM=["mail","chat","call","excel"],ap,Ro,AM=!mn,lp=!0;function cp(r){Ro&&Ro.kill(),ap=r,Ou.pose(r),qg.forEach(e=>{let t=e.dataset.ch===r;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1}),Fu.setAttribute("aria-labelledby",`tab-${r}`),Ro=ut.timeline({onComplete(){AM&&(Ro=ut.delayedCall(2.6,()=>cp(wM[(wM.indexOf(ap)+1)%4])))}}),zC[r](Ro),mn?Ro.progress(1):lp||Ro.pause()}qg.forEach((r,e)=>{r.onclick=()=>{AM=!1,cp(r.dataset.ch)},r.onkeydown=t=>{let n={ArrowRight:1,ArrowLeft:-1}[t.key];if(n){let i=qg[(e+n+4)%4];i.focus(),i.click()}}});new IntersectionObserver(([r])=>{lp=r.isIntersecting,Ro?.paused(!lp)}).observe(Tt(".hero"));var Zt=null,Yg=!1;try{Zt=vM(Tt("#world"),{reduced:mn})}catch(r){console.warn("3D background unavailable:",r.message),Tt("#world").remove()}var Wl=Zt?Zt.state:{T:-2,target:-2},ya=[],$g=()=>{let r=i=>Tt(i).getBoundingClientRect().top+scrollY,e=innerHeight,t=r("#experience"),n=t+Tt("#experience").offsetHeight;ya=[[0,-2],[r("#profile")+e*.1,-1],[t,0],[n-e,5.25],[n-e*.1,6.1],[r("#education"),7],[r("#letters"),8],[r("#letters")+Tt("#letters").offsetHeight-e*1.05,8.2],[document.documentElement.scrollHeight-e,9]]},GC=r=>{let e=0;for(;e<ya.length-2&&r>ya[e+1][0];)e++;let[t,n]=[ya[e],ya[e+1]];return n[1]===t[1]?t[1]:t[1]+(n[1]-t[1])*Math.min(1,Math.max(0,(r-t[0])/(n[0]-t[0]||1)))},Jg=ls(".roles article"),CM=Tt(".rail");CM.innerHTML=Jg.map(r=>`<button type="button" aria-label="${Tt("h3",r).textContent.replace("&","&amp;")}"><svg viewBox="0 0 34 46"><path d="M3 44V19C3 11 13 8 17 2 21 8 31 11 31 19V44Z"/></svg></button>`).join("");var RM=ls("button",CM),HC=r=>{let e=ya[2],t=ya[3];return e[0]+(t[0]-e[0])*(r/5.25)+2};RM.forEach((r,e)=>r.onclick=()=>scrollTo({top:HC(e),behavior:"smooth"}));var VC=Tt(".stage"),Kg=document.createElement("div"),as=document.createElement("div");Kg.className="hot";as.className="tip";as.setAttribute("aria-hidden","true");VC.append(Kg,as);Jg.forEach((r,e)=>r.insertAdjacentHTML("beforeend",`<dl class="facts">${kg[e].map(([t,n])=>`<dt>${t}</dt><dd>${n}</dd>`).join("")}</dl>`));var WC=!Zt||mn?[]:kg.map((r,e)=>r.map(([t,n],i)=>{let s=document.createElement("button");s.type="button",s.setAttribute("aria-label",`${t}. ${n}`),s.innerHTML="<i></i>";let o=()=>{Gs=[e,i],as.innerHTML=`<b>${t}</b>${n}`,as.classList.add("on")},a=()=>{Gs?.[0]===e&&Gs[1]===i&&(Gs=null,as.classList.remove("on"))};return s.onpointerenter=s.onfocus=s.onclick=o,s.onpointerleave=l=>{l.pointerType==="mouse"&&a()},s.onblur=a,Kg.append(s),s})),Gs=null,XC=r=>WC.forEach((e,t)=>{let n=t===r&&Math.abs(Wl.T-t)<.2&&Tt("#experience").getBoundingClientRect().top<innerHeight*.3;if(e.forEach((i,s)=>{let o=Zt.items[t][s];i.hidden=!n||!o?.u.ready,o&&(o.u.hover=n&&Gs?.[0]===t&&Gs[1]===s?1:0)}),!n){Gs?.[0]===t&&(Gs=null,as.classList.remove("on"));return}Zt.spots(t).forEach((i,s)=>{let o=e[s];if(o.style.transform=`translate(${i.x}px,${i.y}px) translate(-50%,-50%)`,o.style.width=o.style.height=`${i.r*1.7}px`,Gs?.[1]===s){let a=as.offsetWidth,l=as.offsetHeight,c=Math.min(innerWidth-a-12,Math.max(12,i.x-a/2)),u=i.y-i.r*1.2-l;as.style.transform=`translate(${c}px,${u>78?u:i.y+i.r*1.2}px)`}})}),qC=()=>{if(Wl.target=GC(scrollY),Zt||(Wl.T=Wl.target),Tt(".nav").classList.toggle("on",scrollY>60),mn)return;let r=Math.min(5,Math.max(0,Math.round(Wl.T)));Jg.forEach((e,t)=>{let n=Wl.T-t,i=Math.min(1,Math.max(0,t===0&&n<0?1:1-(Math.abs(n)-.24)/.2));e.style.opacity=i,e.style.visibility=i?"visible":"hidden",e.style.translate=`${n>0?-(1-i)*70:(1-i)*50}px 0`}),XC(r),RM.forEach((e,t)=>t===r?e.setAttribute("aria-current","step"):e.removeAttribute("aria-current"))};$g();addEventListener("resize",$g);ft.addEventListener("refresh",$g);document.fonts?.ready.then(()=>ft.refresh());ut.ticker.add((r,e)=>{qC(),Zt&&Yg&&!document.hidden&&Zt.render(Math.min(e/1e3,.05))});addEventListener("pointermove",r=>{if(!Zt||mn||r.pointerType==="touch")return;Zt.state.mx=r.clientX/innerWidth*2-1,Zt.state.my=r.clientY/innerHeight*2-1;let e=r.target.closest?.("button,a,.holo,.girl svg");Object.assign(Zt.magic.pointer,{x:Zt.state.mx,y:-Zt.state.my,on:!e})});var Bu=[["Do you know banking?","Yes. At Raya CX I support the Hawya B2B banking account, helping customers open accounts digitally and update their details. I also trained at Bank Misr."],["Which languages?","Arabic is my native language and my English is advanced. I\u2019ve handled live chat in both, and I have an English diploma from the Ministry of Defense Language Institute."],["Calls, chat or email?","All three. Calls and email at Raya CX, live chat on the Keeta account at e& UAE, and inbound and outbound calls on the Emaar Misr account."],["Good with numbers?","I managed sales and accounting tasks at Mawasem Alkhair Company, and I work with Excel, Word and PowerPoint."],["What did you study?","Business Administration at Helwan University, from 2021 to 2026."],["Ever helped students?","Yes. I was a science teacher assistant at Alnokhba Educational Center, supporting both students and teachers."]],up=SM(),YC=Tt(".note"),os=Zt?.magic;Zt||document.documentElement.classList.add("flat");Tt(".catch").innerHTML=Bu.map(([r])=>`<button type="button" aria-expanded="false"><svg viewBox="0 0 24 18" aria-hidden="true"><path d="M1 1h22v16H1zM1 2l11 8 11-8"/></svg><span>${r}</span></button>`).join("");var Zg=ls(".catch button"),Wg=new Set,PM=()=>{let r=Zt?Zt.isWide():innerWidth>899,e=r?[[-.66,.34],[.66,.34],[-.78,-.12],[.78,-.12],[-.62,-.58],[.62,-.58]]:[[-.64,.34],[0,.38],[.64,.34],[-.64,.03],[0,.07],[.64,.03]];Zg.forEach((t,n)=>{let[i,s]=e[n],o=r?.02:.01;t.style.left=`${50+i*50}%`,t.style.top=`${50-s*50}%`,os&&(os.letters[n].nx=i,os.letters[n].ny=s+o)})};PM();addEventListener("resize",PM);Zg.forEach((r,e)=>{let t=n=>()=>{os&&(os.letters[e].hover=n||r.getAttribute("aria-expanded")==="true"?1:0)};r.onpointerenter=r.onfocus=t(1),r.onpointerleave=r.onblur=t(0),r.onclick=()=>{Wg.add(e),r.classList.add("read"),Zg.forEach(i=>i.setAttribute("aria-expanded",i===r)),os?.catch(e),os?.letters.forEach((i,s)=>{i.hover=s===e?1:0}),up.chime();let n=Wg.size===Bu.length;YC.innerHTML=`<div class="paper"><h3>${Bu[e][0]}</h3><p>${Bu[e][1].replace("&","&amp;")}</p><small>${n?"You caught them all. The lanterns are for you.":`${Wg.size} of ${Bu.length} letters opened`}</small></div>`,mn||(or(".paper",{scale:[.3,1],rotate:[-9,0],opacity:[0,1],duration:750,ease:"outBack(1.5)"}),n&&os?.festival())}});Tt("#sound").onclick=r=>{let e=r.currentTarget,t=up.toggle();e.setAttribute("aria-pressed",t),Tt("span",e).textContent=t?"Pause music":"Play music"};document.addEventListener("visibilitychange",()=>up.hush(document.hidden));os&&(os.onGate=()=>up.chime());if(!mn){let r=Tt("#fx"),e=r.getContext("2d"),t=[],n=["#ffe3a8","#f0a3e4","#fff6ee","#8fe0d8"],i=!0,s=0,o=0,a=()=>{r.width=innerWidth,r.height=innerHeight};a(),addEventListener("resize",a);let l=(p,g,m,_)=>{for(let y=0;y<m&&t.length<260;y++){let S=Math.random()*6.3,v=Math.random()*_;t.push({x:p,y:g,vx:Math.cos(S)*v,vy:Math.sin(S)*v-.2,l:1,d:.012+Math.random()*.022,s:2+Math.random()*5,c:n[Math.random()*4|0],r:Math.random()*3})}};addEventListener("pointermove",p=>{p.pointerType==="mouse"&&Math.hypot(p.clientX-s,p.clientY-o)>14&&(l(p.clientX,p.clientY,2,.7),s=p.clientX,o=p.clientY)}),addEventListener("pointerdown",p=>l(p.clientX,p.clientY,26,4.5)),ut.ticker.add(()=>{if(!t.length){i||(e.clearRect(0,0,r.width,r.height),i=!0);return}i=!1,e.clearRect(0,0,r.width,r.height),e.globalCompositeOperation="lighter";for(let p=t.length-1;p>=0;p--){let g=t[p];if(g.x+=g.vx,g.y+=g.vy,g.vy+=.025,g.vx*=.985,g.l-=g.d,g.l<=0){t.splice(p,1);continue}let m=g.s*g.l*(1.1+.5*Math.sin(g.l*20+g.r)),_=m*.16;e.globalAlpha=g.l,e.fillStyle=g.c,e.beginPath(),e.moveTo(g.x,g.y-m),e.lineTo(g.x+_,g.y-_),e.lineTo(g.x+m,g.y),e.lineTo(g.x+_,g.y+_),e.lineTo(g.x,g.y+m),e.lineTo(g.x-_,g.y+_),e.lineTo(g.x-m,g.y),e.lineTo(g.x-_,g.y-_),e.fill()}e.globalAlpha=1});let c="http://www.w3.org/2000/svg",u=document.createElementNS(c,"g");Tt("#girl svg").insertBefore(u,Tt("#r-desk"));let h=1,d="M12 2l2.400 7.600L22 12l-7.600 2.400L12 22l-2.400-7.600L2 12l7.600-2.400z",f=()=>{if(lp&&ap&&!document.hidden){let p=document.createElementNS(c,"g"),g=document.createElementNS(c,"path"),m=Math.random();g.setAttribute("d",m<.55?Tt(`#tab-${ap} path`).getAttribute("d"):d),g.setAttribute("class","spell"),p.append(g),u.append(p),h*=-1;let _=h*(190+Math.random()*110),y=-(170+Math.random()*190),S=m<.55?1.9:1.1;ut.timeline({onComplete:()=>p.remove()}).fromTo(p,{x:430,y:610,scale:.2,opacity:0},{x:430+_*.75,y:560,scale:S,opacity:1,duration:1.1,ease:"power2.out"}).to(p,{x:430+_*1.15,y:600+y,rotation:h*24,duration:2.2,ease:"sine.inOut"}).to(p,{opacity:0,scale:S*1.4,duration:.7},"-=.7")}ut.delayedCall(.65,f)};ut.delayedCall(3.4,f)}var IM=()=>{};if(mn)Zt&&(Zt.heroGate.open=1),cp("mail");else{ut.set(".holo",{opacity:0});let r=ut.timeline({defaults:{ease:"power3.out"},paused:!0});Zt&&r.to(Zt.heroGate,{open:1,duration:2.6,ease:"power2.inOut"},.2),r.from("#girl svg",{y:260,opacity:0,duration:1.4},.75).from("h1 .ln>span",{yPercent:115,duration:1.1,stagger:.12},1.1).from(".role,.lead,.hero .cta",{y:22,opacity:0,stagger:.1,duration:.7},1.6).from(".keys",{y:60,opacity:0,duration:.8},1.7).fromTo(".holo",{opacity:0,scale:.7},{opacity:1,scale:1,duration:.8,ease:"back.out(1.4)",onStart:()=>cp("call")},2),IM=()=>r.play(),ut.timeline({scrollTrigger:{trigger:".hero",start:()=>innerWidth<900?"bottom 80%":"top top",end:"bottom 15%",scrub:.5}}).fromTo("#girl",{y:0},{y:150,scale:.86,opacity:0,ease:"power1.in",immediateRender:!1},0);let e=Tt(".statement"),t=n=>[...n.childNodes].forEach(i=>{if(i.nodeType===3){let s=document.createDocumentFragment();i.textContent.split(/(\s+)/).forEach(o=>{if(o.trim()){let a=document.createElement("span");a.className="w",a.textContent=o,s.append(a)}else s.append(o)}),i.replaceWith(s)}else t(i)});t(e),ut.fromTo(".w",{opacity:.16},{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:e,start:"top 78%",end:"bottom 52%",scrub:.4}}),ls(".medals li").forEach((n,i)=>{let s=Kh.createDrawable(ls("path",n));s.forEach(o=>o.setAttribute("draw","0 0")),ut.set(Tt("h3",n),{opacity:0}),ft.create({trigger:n,start:"top 82%",once:!0,onEnter(){or(s,{draw:["0 0","0 1"],duration:1700,delay:Oc(350,{start:i*160}),ease:"inOutQuad"}),ut.to(Tt("h3",n),{opacity:1,duration:.7,delay:.7+i*.16})}}),n.onpointerenter=()=>or(Tt(".st",n),{rotate:"+=45",duration:900,ease:"outBack(1.4)"})}),ut.from(".langs p,.tools li",{y:50,opacity:0,stagger:.1,duration:.9,ease:"power3.out",scrollTrigger:{trigger:".pair",start:"top 80%",once:!0}}),ut.from(".arches article",{y:130,opacity:0,stagger:.16,duration:1.1,ease:"power3.out",scrollTrigger:{trigger:".arches",start:"top 85%",once:!0}}),ut.from("#girl2 svg",{y:160,opacity:0,duration:1.2,ease:"power3.out",scrollTrigger:{trigger:"#girl2",start:"top 85%",once:!0}})}var Xg=()=>{Yg||(Yg=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>{document.documentElement.classList.remove("loading"),IM(),Zt&&setTimeout(Zt.furnish,mn?100:2600)})))};Zt?(Zt.ready.then(Xg),setTimeout(Xg,9e3)):Xg();Tt("#copy").onclick=async r=>{let e=r.currentTarget;try{await navigator.clipboard.writeText("Yasserroaa1@gmail.com"),e.textContent="Email copied"}catch{e.textContent="Select the address to copy it"}setTimeout(()=>{e.textContent="Copy email"},2400)}});ZC();})();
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

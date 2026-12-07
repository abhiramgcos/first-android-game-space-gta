import{a as Yc,b as Kc}from"./chunks/chunk-NQWY7KWC.js";import{a as Gi,b as Fc,c as tr,d as Oa,e as kc,f as Bc,g as Do,h as Gc,i as Fa,k as Ms,l as Ss,p as zc,r as Vc,s as Wc,t as Xc,u as qc}from"./chunks/chunk-RJEHNKV5.js";import{Ad as Po,Ao as xs,Ba as Mr,Bo as ia,Cd as wc,Dd as io,Dm as Io,Do as Gr,El as Ua,Fd as _t,Go as oa,Hc as yc,Hd as Ac,He as Yt,Ho as Mo,Id as Cc,Ii as wn,Je as ms,Kd as Pc,Ke as fn,Le as Qi,Md as Mi,Mr as yr,Nk as gl,Ok as Br,Qa as Sr,Sk as oo,Tk as Nc,Uk as Na,Vd as Wo,Wd as Lc,Wo as ra,Xd as Xo,Xl as Ha,Xn as Uc,Xo as Hc,Y as Sc,Z as Tc,_ as bc,aa as ll,ac as Tr,af as ta,ba as cl,be as Aa,bi as Cn,bl as li,ca as fl,cf as Ca,cg as _s,ck as vs,cp as ci,da as wa,df as vo,ea as ul,ee as Jo,ef as Pa,fa as dl,fe as Jn,ff as sr,fg as ml,fi as er,fl as zn,ga as pl,gf as gs,ht as Oc,id as hl,ie as br,j as xc,jd as $o,jf as xo,jg as Es,ji as ln,kd as Rn,ke as Rr,ko as _l,l as Mc,la as Rc,ld as Y,le as Ic,lf as $i,lk as na,md as yn,mk as si,n as ya,ni as Dc,o as Zi,oa as vr,ok as Ia,q as sl,qf as fo,r as ai,tf as La,wa as xr,wk as Da,xp as Oo,yk as Lo,za as kr,zd as Bi}from"./chunks/chunk-3T2ISKYB.js";function Vn(t){let e=t>>>0;return function(){e=e+1831565813|0;let c=Math.imul(e^e>>>15,1|e);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296}}var El=(t,e,a)=>e+Math.floor(t()*(a-e+1));function aa(t,e){let a=0;for(let f=0;f<e.length;f++)a+=e[f][1];let c=t()*a;for(let f=0;f<e.length;f++)if(c-=e[f][1],c<=0)return e[f][0];return e[e.length-1][0]}function wr(t){let e=2166136261;for(let a=0;a<t.length;a++)e^=t.charCodeAt(a),e=Math.imul(e,16777619);return e>>>0}function jc(){let t=new Map,e=0,a=[];function c(f,r){if(e>0){a.push(f,r);return}let s=t.get(f);if(!s)return;let u=s.indexOf(r);u>=0&&s.splice(u,1)}return{on(f,r){let s=t.get(f);return s||(s=[],t.set(f,s)),s.push(r),()=>c(f,r)},off:c,emit(f,r){let s=t.get(f);if(!(!s||s.length===0)){e++;try{for(let u=0;u<s.length;u++)s[u](r)}finally{if(e--,e===0&&a.length){for(let u=0;u<a.length;u+=2)c(a[u],a[u+1]);a.length=0}}}},clear(){t.clear()}}}var Ft=(t,e,a)=>t<e?e:t>a?a:t;var Si=(t,e,a,c)=>t+(e-t)*(1-Math.exp(-a*c)),ka=(t,e,a)=>{let c=Ft((a-t)/(e-t),0,1);return c*c*(3-2*c)},Fo=Math.PI*2;function Ba(t){return t=(t+Math.PI)%Fo,t<0&&(t+=Fo),t-Math.PI}function Zc(t,e){let a=t.length-1,c=t[e];return e!==a&&(t[e]=t[a]),t.length=a,c}function lr(t,e,a,c,f){let r=e.x-t.x,s=e.y-t.y,u=e.z-t.z,d=a.x*a.x+a.y*a.y+a.z*a.z-c*c,o=2*(r*a.x+s*a.y+u*a.z),m=r*r+s*s+u*u,g=-1;if(Math.abs(d)<1e-6)Math.abs(o)>1e-6&&(g=-m/o);else{let l=o*o-4*d*m;if(l>=0){let P=Math.sqrt(l),p=(-o-P)/(2*d),I=(-o+P)/(2*d);g=Math.min(p,I),g<0&&(g=Math.max(p,I))}}return g<0?(f.x=e.x,f.y=e.y,f.z=e.z,-1):(f.x=e.x+a.x*g,f.y=e.y+a.y*g,f.z=e.z+a.z*g,g)}function zr(t,e,a){let c=e.x-t.x,f=e.y-t.y,r=e.z-t.z,s=a.x-t.x,u=a.y-t.y,d=a.z-t.z,o=c*c+f*f+r*r,m=o>0?(s*c+u*f+d*r)/o:0;m=m<0?0:m>1?1:m;let g=t.x+c*m-a.x,l=t.y+f*m-a.y,P=t.z+r*m-a.z;return g*g+l*l+P*P}function Qc(t){let e=new Map,a=1/t,c=0,f=(r,s,u)=>r*73856093^s*19349663^u*83492791|0;return{insert(r){let s=r.radius,u=r.position,d=Math.floor((u.x-s)*a),o=Math.floor((u.x+s)*a),m=Math.floor((u.y-s)*a),g=Math.floor((u.y+s)*a),l=Math.floor((u.z-s)*a),P=Math.floor((u.z+s)*a);for(let p=d;p<=o;p++)for(let I=m;I<=g;I++)for(let H=l;H<=P;H++){let J=f(p,I,H),G=e.get(J);G||(G=[],e.set(J,G)),G.push(r)}r._hs=0},query(r,s,u){c++,u.length=0;let d=Math.floor((r.x-s)*a),o=Math.floor((r.x+s)*a),m=Math.floor((r.y-s)*a),g=Math.floor((r.y+s)*a),l=Math.floor((r.z-s)*a),P=Math.floor((r.z+s)*a);for(let p=d;p<=o;p++)for(let I=m;I<=g;I++)for(let H=l;H<=P;H++){let J=e.get(f(p,I,H));if(J)for(let G=0;G<J.length;G++){let ve=J[G];ve._hs!==c&&(ve._hs=c,u.push(ve))}}return u.length},remove(r){for(let s of e.values()){let u=s.indexOf(r);u>=0&&s.splice(u,1)}},clear(){e.clear()}}}var $c=.9,Jc=40,o0=22,Ts=(t,e,a)=>t<e?e:t>a?a:t;function ef(t){let e=zc(),a=null,c=!1,f=null,r=null,s=null,u=null,d=null,o=null,m=new Float64Array(Jc);function g(y,T){let R=a.createGain();return R.gain.value=y,T&&R.connect(T),R}function l(y,T,R,B){let $=a.createBiquadFilter();return $.type=y,$.frequency.value=T,$.Q.value=R||.7,B&&$.connect(B),$}function P(y,T,R,B,$,Re,qe){let ht=a.createOscillator();return ht.type=y,ht.frequency.setValueAtTime(T,B),R!==T&&ht.frequency.exponentialRampToValueAtTime(Math.max(1,R),B+(qe||$)),ht.connect(Re),ht.start(B),ht.stop(B+$+.03),ht}function p(y,T,R,B,$){let Re=a.createBufferSource();return Re.buffer=y,Re.loop=!0,$&&$!==1&&(Re.playbackRate.value=$),Re.connect(B),Re.start(T,Math.random()*(y.duration-.05)),Re.stop(T+R+.03),Re}function I(y,T,R,B,$){let Re=y.gain;return Re.setValueAtTime(1e-4,T),Re.exponentialRampToValueAtTime(Math.max(2e-4,B),T+R),Re.exponentialRampToValueAtTime(1e-4,T+$),y}function H(y,T,R,B,$){return I(g(1e-4,$),y,T,R,B)}function J(y,T,R){let B=H(y,.003,.16,.13,l("lowpass",5200,.8,R));return P("square",1650*T,260*T,y,.13,B,.11),P("sine",900*T,170*T,y,.12,H(y,.003,.13,.12,R),.1),p(d,y,.03,H(y,.001,.07,.03,l("highpass",3200,.7,R))),.14}function G(y,T,R){let B=l("lowpass",2600*T,4,R);B.frequency.setValueAtTime(2600*T,y),B.frequency.exponentialRampToValueAtTime(500*T,y+.18);let $=H(y,.004,.16,.19,B);return P("sawtooth",620*T,125*T,y,.19,$,.17),P("sawtooth",640*T,131*T,y,.19,$,.17),.2}function ve(y,T,R){let B=l("bandpass",300*T,1.2,R);return B.frequency.setValueAtTime(300*T,y),B.frequency.exponentialRampToValueAtTime(2600*T,y+.22),B.frequency.exponentialRampToValueAtTime(800*T,y+.7),p(d,y,.72,H(y,.04,.42,.72,B)),P("sawtooth",95*T,50*T,y,.55,H(y,.01,.12,.55,l("lowpass",320,.8,R))),.75}function Pe(y,T,R){return P("square",1900*T,1900*T,y,.035,H(y,.002,.07,.035,l("highpass",800,.7,R))),.04}function gt(y,T,R){return P("square",880*T,880*T,y,.09,H(y,.003,.1,.09,l("lowpass",3500,.7,R))),P("square",1320*T,1320*T,y+.11,.12,H(y+.11,.003,.1,.12,l("lowpass",3800,.7,R))),.25}function Ve(y,T,R){let B=l("lowpass",3200*T,.7,R);return B.frequency.setValueAtTime(3200*T,y),B.frequency.exponentialRampToValueAtTime(260*T,y+.55),p(d,y,.7,H(y,.004,.5,.7,B)),P("sine",140*T,42*T,y,.32,H(y,.004,.5,.32,R),.25),p(d,y,.16,H(y,.002,.12,.16,l("highpass",2e3,.7,R))),.72}function ut(y,T,R){P("sine",85*T,26*T,y,1.25,H(y,.006,.75,1.25,R),.9);let B=l("lowpass",1400*T,.8,R);B.frequency.setValueAtTime(1400*T,y),B.frequency.exponentialRampToValueAtTime(85*T,y+1.7),p(o,y,2.6,H(y,.008,.8,2.6,B)),p(d,y,.28,H(y,.002,.26,.28,l("highpass",1500,.7,R)));let $=l("lowpass",2200*T,.7,R);return $.frequency.setValueAtTime(2200*T,y),$.frequency.exponentialRampToValueAtTime(180*T,y+.9),p(d,y,.9,H(y,.005,.3,.9,$)),2.65}function He(y,T,R){return P("square",240*T,90*T,y,.11,H(y,.002,.16,.11,l("lowpass",2400,.7,R)),.1),p(d,y,.07,H(y,.001,.24,.07,l("bandpass",2500*T,2,R))),P("triangle",1250*T,760*T,y,.13,H(y,.002,.06,.13,R)),.14}function kt(y,T,R){let B=H(y,.004,.09,.42,R);return P("sine",1046*T,1046*T,y,.42,B),P("sine",1571*T,1571*T,y,.42,B),P("sine",2353*T,2353*T,y,.38,H(y,.004,.06,.38,R)),P("sine",720*T,340*T,y,.3,H(y,.003,.09,.3,R)),p(d,y,.22,H(y,.003,.09,.22,l("bandpass",6200,3,R))),.45}function Lt(y,T,R){let B=[784,1175,1568];for(let $=0;$<3;$++){let Re=y+$*.06;P("triangle",B[$]*T,B[$]*T,Re,.13,H(Re,.004,.14,.13,R))}return .27}function Ue(y,T,R){let B=[523.3,659.3,784,1046.5,1318.5];for(let $=0;$<5;$++){let Re=y+$*.07,qe=$===4?.6:.32;P("triangle",B[$]*T,B[$]*T,Re,qe,H(Re,.005,.12,qe,R)),P("sine",B[$]*2*T,B[$]*2*T,Re,qe*.8,H(Re,.005,.04,qe*.8,R))}return .95}function xt(y,T,R){let B=l("lowpass",400,2,R);B.frequency.setValueAtTime(400,y),B.frequency.exponentialRampToValueAtTime(4200,y+.45),P("sawtooth",120*T,980*T,y,.6,H(y,.01,.18,.6,B),.45);let $=l("bandpass",500,1.4,R);return $.frequency.setValueAtTime(500*T,y),$.frequency.exponentialRampToValueAtTime(3200*T,y+.45),p(d,y,.6,H(y,.02,.17,.6,$)),.62}function ot(y,T,R){return P("sine",220*T,520*T,y,.22,H(y,.005,.17,.22,R),.15),p(d,y,.16,H(y,.004,.2,.16,l("lowpass",1200*T,.7,R))),.24}function Ie(y,T,R,B){let $=B>.6?B:2.4,Re=$*.8,qe=l("lowpass",300,6,R);qe.frequency.setValueAtTime(300,y),qe.frequency.exponentialRampToValueAtTime(6e3,y+Re);let ht=g(1e-4,qe);ht.gain.setValueAtTime(1e-4,y),ht.gain.exponentialRampToValueAtTime(.16,y+Re),ht.gain.exponentialRampToValueAtTime(1e-4,y+$),P("sawtooth",70*T,1100*T,y,$,ht,Re),P("sawtooth",70.7*T,1112*T,y,$,ht,Re);let vt=l("bandpass",400,2,R);vt.frequency.setValueAtTime(400*T,y),vt.frequency.exponentialRampToValueAtTime(5e3*T,y+Re);let Ze=g(1e-4,vt);Ze.gain.setValueAtTime(1e-4,y),Ze.gain.exponentialRampToValueAtTime(.24,y+Re),Ze.gain.exponentialRampToValueAtTime(1e-4,y+$),p(d,y,$,Ze);let at=y+Re*.98,Le=l("lowpass",8e3,.7,R);return Le.frequency.setValueAtTime(8e3,at),Le.frequency.exponentialRampToValueAtTime(200,at+.9),p(d,at,.95,H(at,.02,.5,.95,Le)),P("sine",120*T,30*T,at,.85,H(at,.01,.6,.85,R),.8),Re+1}function be(y,T,R,B){let $=B>.4?B:1.9,Re=$*.5,qe=g(1,R),ht=a.createOscillator();ht.type="sine",ht.frequency.value=9;let vt=g(.28,qe.gain);ht.connect(vt),ht.start(y),ht.stop(y+$+.05);let Ze=l("lowpass",250*T,1,qe);Ze.frequency.setValueAtTime(250*T,y),Ze.frequency.exponentialRampToValueAtTime(1600*T,y+Re),Ze.frequency.exponentialRampToValueAtTime(300*T,y+$);let at=g(1e-4,Ze);at.gain.setValueAtTime(1e-4,y),at.gain.exponentialRampToValueAtTime(.6,y+Re),at.gain.exponentialRampToValueAtTime(1e-4,y+$),p(o,y,$,at);let Le=l("bandpass",900*T,.7,qe),O=g(1e-4,Le);O.gain.setValueAtTime(1e-4,y),O.gain.exponentialRampToValueAtTime(.16,y+Re),O.gain.exponentialRampToValueAtTime(1e-4,y+$),p(d,y,$,O);let Jt=g(1e-4,R);return Jt.gain.setValueAtTime(1e-4,y),Jt.gain.exponentialRampToValueAtTime(.12,y+Re),Jt.gain.exponentialRampToValueAtTime(1e-4,y+$),P("sine",50*T,50*T,y,$,Jt),$+.05}function rt(y,T,R){let B=l("lowpass",3e3,.7,R);return P("square",880*T,880*T,y,.12,H(y,.005,.11,.12,B)),P("square",660*T,660*T,y+.18,.14,H(y+.18,.005,.11,.14,B)),.35}function se(y,T,R){return P("triangle",1400*T,700*T,y,.03,H(y,.001,.13,.03,R)),.035}let Te={laser:{fn:J,gap:.045,max:6,pri:0},enemyLaser:{fn:G,gap:.08,max:5,pri:0},missile:{fn:ve,gap:.12,max:3,pri:1},lock:{fn:Pe,gap:.09,max:2,pri:0},locked:{fn:gt,gap:.3,max:1,pri:1},explosionS:{fn:Ve,gap:.06,max:5,pri:1},explosionL:{fn:ut,gap:.15,max:3,pri:2},hit:{fn:He,gap:.05,max:4,pri:0},shieldHit:{fn:kt,gap:.08,max:2,pri:1},pickup:{fn:Lt,gap:.06,max:3,pri:1},upgrade:{fn:Ue,gap:.3,max:1,pri:2},jumpPad:{fn:xt,gap:.3,max:1,pri:2},jump:{fn:ot,gap:.15,max:2,pri:1},warp:{fn:Ie,gap:1,max:1,pri:2},reentry:{fn:be,gap:1,max:1,pri:2},alarm:{fn:rt,gap:.6,max:1,pri:2},click:{fn:se,gap:.03,max:2,pri:2}};for(let y in Te)Te[y].last=-1e9,Te[y].ends=new Float64Array(Te[y].max);function Je(y){let T=0;for(let R=0;R<Jc;R++)m[R]>y&&T++;return T}function ze(y,T){let R=0;for(let B=1;B<y.length;B++)y[B]<y[R]&&(R=B);y[R]=T}function je(y,T){let R=Te[y];if(!R||!c||e.muted||a.state!=="running")return!1;let B=a.currentTime;if(B-R.last<R.gap)return!1;let $=0;for(let Ze=0;Ze<R.ends.length;Ze++)R.ends[Ze]>B&&$++;if($>=R.max||Je(B)>=o0+R.pri*4)return!1;let Re=1,qe=1,ht=0,vt=0;if(T&&(typeof T.volume=="number"&&(Re=Ts(T.volume,0,2)),T.pitch>0&&(qe=Ts(T.pitch,.25,4)),typeof T.pan=="number"&&T.pan===T.pan&&(ht=Ts(T.pan,-1,1)),T.duration>0&&(vt=Math.min(T.duration,8))),Re<.01)return!1;R.last=B;try{let Ze=g(Re,r);if(ht!==0&&a.createStereoPanner){let Le=a.createStereoPanner();Le.pan.value=ht,Le.connect(Ze),Ze=Le}let at=R.fn(B+.005,qe,Ze,vt);return ze(R.ends,B+at),ze(m,B+at),!0}catch{return!1}}let U=null,et={on:!1,th:0,boost:!1,set:!1},st={on:!1,th:-1,boost:!1,t:-1};function Ct(){let y=a.currentTime,T=g(0,s),R=l("lowpass",300,2.5,T),B=a.createOscillator();B.type="sawtooth",B.frequency.value=45;let $=a.createOscillator();$.type="sawtooth",$.frequency.value=45.6,B.connect(R),$.connect(R);let Re=a.createOscillator();Re.type="sine",Re.frequency.value=22.5,Re.connect(g(.7,T));let qe=a.createOscillator();qe.type="sine",qe.frequency.value=6.3;let ht=g(1.2,null);qe.connect(ht),ht.connect(B.frequency),ht.connect($.frequency);let vt=g(0,T),Ze=l("bandpass",900,.9,vt),at=a.createBufferSource();at.buffer=d,at.loop=!0,at.connect(Ze);let Le=g(0,T),O=l("bandpass",1800,1.5,Le),Jt=a.createOscillator();Jt.type="square",Jt.frequency.value=180,Jt.connect(O);let Kt=g(0,T),En=l("highpass",400,.7,l("lowpass",3e3,.7,Kt)),gn=a.createBufferSource();gn.buffer=d,gn.loop=!0,gn.playbackRate.value=.8,gn.connect(En);for(let kn of[B,$,Re,qe,Jt])kn.start(y);at.start(y,.3),gn.start(y,1.1),U={out:T,lp:R,o1:B,o2:$,sub:Re,hissG:vt,hissF:Ze,bG:Le,bo:Jt,rG:Kt}}function Ke(y,T,R){let B=Ts(+T||0,0,1),$=!!R;if(et.on=!!y,et.th=B,et.boost=$,et.set=!0,!c)return;U||Ct();let Re=a.currentTime;if(st.on===et.on&&st.boost===$&&Math.abs(st.th-B)<.03&&Re-st.t<.5)return;st.on=et.on,st.boost=$,st.th=B,st.t=Re;let qe=.12;if(!y){U.out.gain.setTargetAtTime(0,Re,.15),U.bG.gain.setTargetAtTime(0,Re,.1),U.rG.gain.setTargetAtTime(0,Re,.1);return}let ht=42+50*B+($?16:0);U.o1.frequency.setTargetAtTime(ht,Re,qe),U.o2.frequency.setTargetAtTime(ht*1.007+.6,Re,qe),U.sub.frequency.setTargetAtTime(ht*.5,Re,qe),U.lp.frequency.setTargetAtTime(220+900*B+($?1400:0),Re,qe),U.out.gain.setTargetAtTime(.085+.05*B+($?.02:0),Re,.2),U.hissG.gain.setTargetAtTime(.012+.035*B+($?.02:0),Re,qe),U.hissF.frequency.setTargetAtTime(700+1600*B,Re,qe),U.bo.frequency.setTargetAtTime(ht*4,Re,qe),U.bG.gain.setTargetAtTime($?.03:0,Re,.08),U.rG.gain.setTargetAtTime($?.05:0,Re,.08)}let pt={desert:1,ice:1,lava:1,jungle:1,ocean:1,crystal:1},un=null,zt=null,Ht=!1;function Bt(y){let T=a.currentTime,R={id:y,out:g(0,u),srcs:[]},B=R.out,$=Ze=>(R.srcs.push(Ze),Ze),Re=(Ze,at,Le)=>{let O=a.createBufferSource();return O.buffer=Ze,O.loop=!0,at&&(O.playbackRate.value=at),O.connect(Le),O.start(T,Math.random()*(Ze.duration-.1)),$(O)},qe=(Ze,at,Le,O)=>{let Jt=a.createOscillator();Jt.type=O||"sine",Jt.frequency.value=Ze;let Kt=g(at,null);return Jt.connect(Kt),Kt.connect(Le),Jt.start(T),$(Jt)},ht=(Ze,at,Le)=>{let O=a.createOscillator();O.type="sine",O.frequency.value=Ze;let Jt=g(at,Le);return O.connect(Jt),O.start(T),$(O),Jt},vt=.5;switch(y){case"desert":{let Ze=g(.5,B);qe(.09,.3,Ze.gain);let at=l("bandpass",520,.8,Ze);qe(.13,260,at.frequency),Re(d,.7,l("lowpass",1400,.7,at)),Re(o,1,l("lowpass",250,.7,g(.25,B))),vt=.55;break}case"ice":{let Ze=l("bandpass",680,10,g(1.3,B));qe(.21,300,Ze.frequency);let at=l("bandpass",1150,14,g(1,B));qe(.16,380,at.frequency),Re(d,1,Ze),Re(d,.9,at),Re(d,.6,l("lowpass",380,.7,g(.3,B))),vt=.5;break}case"lava":{let Ze=g(.9,B);qe(.33,.35,Ze.gain),Re(o,1,l("lowpass",120,.9,Ze)),ht(38,.06,B);let at=g(.03,B);qe(6.5,.03,at.gain,"square"),Re(d,1,l("bandpass",1800,1.5,at)),vt=.6;break}case"jungle":{let Ze=g(.6,B);qe(.27,.4,Ze.gain);let at=g(.12,Ze);qe(24,.12,at.gain,"square"),Re(d,1,l("bandpass",4700,7,at));let Le=g(.5,B);qe(.19,.35,Le.gain);let O=g(.1,Le);qe(31,.1,O.gain,"square"),Re(d,.95,l("bandpass",3300,9,O)),ht(110,.03,B),ht(164.8,.02,B),Re(o,1,l("lowpass",500,.7,g(.25,B))),vt=.5;break}case"ocean":{let Ze=g(.55,B);qe(.11,.45,Ze.gain);let at=l("lowpass",650,.7,Ze);qe(.11,250,at.frequency),Re(d,1,at);let Le=g(.06,B);qe(.11,.05,Le.gain),Re(d,1.1,l("highpass",2500,.7,Le)),Re(o,1,l("lowpass",200,.7,g(.4,B))),vt=.6;break}case"crystal":{let Ze=[1318.5,1760,2637,3520];for(let Le=0;Le<4;Le++){let O=ht(Ze[Le],.012,B);qe(.3+Le*.19,.012,O.gain)}let at=g(.05,B);qe(.23,.04,at.gain),Re(d,1,l("bandpass",6500,3,at)),ht(220,.02,B),vt=.55;break}default:{let Ze=g(.5,B);qe(.07,.2,Ze.gain),Re(o,1,l("lowpass",180,.7,Ze));let at=ht(55,.05,B);qe(.05,.02,at.gain),ht(82.5,.025,B),vt=.45}}return B.gain.setValueAtTime(0,T),B.gain.linearRampToValueAtTime(vt,T+1.5),R}function bt(y){let T=a.currentTime,R=y.out.gain;R.cancelAndHoldAtTime?R.cancelAndHoldAtTime(T):R.cancelScheduledValues(T),R.setTargetAtTime(0,T,.35);for(let $=0;$<y.srcs.length;$++)try{y.srcs[$].stop(T+2)}catch{}let B=y.out;y.srcs.length&&(y.srcs[0].onended=()=>{try{B.disconnect()}catch{}})}function Vt(y){let T=y&&pt[y]?y:y?"desert":"space";zt=T,Ht=!0,c&&(un&&un.id===T||(un&&bt(un),un=Bt(T)))}function Mt(y,T){let R=Math.max(1,Math.floor(a.sampleRate*y)),B=a.createBuffer(1,R,a.sampleRate),$=B.getChannelData(0);if(T==="brown"){let qe=0,ht=0;for(let Ze=0;Ze<R;Ze++){qe=(qe+.02*(Math.random()*2-1))/1.02,$[Ze]=qe;let at=qe<0?-qe:qe;at>ht&&(ht=at)}let vt=ht>0?.9/ht:1;for(let Ze=0;Ze<R;Ze++)$[Ze]*=vt}else for(let qe=0;qe<R;qe++)$[qe]=Math.random()*2-1;let Re=Math.min(R>>3,Math.floor(a.sampleRate*.02));for(let qe=0;qe<Re;qe++){let ht=qe/Re;$[R-Re+qe]=$[R-Re+qe]*(1-ht)+$[qe]*ht}return B}function X(){f=g(e.muted?0:$c,a.destination);let y=f;if(a.createDynamicsCompressor){let T=a.createDynamicsCompressor();T.threshold.value=-2,T.knee.value=0,T.ratio.value=20,T.attack.value=.002,T.release.value=.12,T.connect(f);let R=a.createDynamicsCompressor();R.threshold.value=-16,R.knee.value=10,R.ratio.value=3.5,R.attack.value=.004,R.release.value=.25,R.connect(T),y=R}r=g(.8,y),s=g(1,y),u=g(.5,y),d=Mt(2,"white"),o=Mt(3,"brown"),c=!0}let Q=!1;function Me(){if(Q||typeof window>"u"||!window.addEventListener)return;Q=!0;let y=()=>{a&&a.state==="suspended"&&!me&&a.resume(),(!a||a.state==="running")&&(Q=!1,window.removeEventListener("pointerdown",y,!0),window.removeEventListener("touchend",y,!0),window.removeEventListener("keydown",y,!0))};window.addEventListener("pointerdown",y,!0),window.addEventListener("touchend",y,!0),window.addEventListener("keydown",y,!0)}let me=!1;function Ne(){if(me=!1,e.init(),!c){if(a=e.ctx,!a)return;try{X()}catch{c=!1,a=null;return}}a.state!=="running"&&Me(),Ht&&Vt(zt==="space"?null:zt),et.set&&(st.t=-1,Ke(et.on,et.th,et.boost))}function lt(){let y=e.toggleMute();return f&&f.gain.setTargetAtTime(y?0:$c,a.currentTime,.02),y}function tt(){me=!0,e.suspend()}return{init:Ne,play:je,engine:Ke,ambience:Vt,toggleMute:lt,suspend:tt,get muted(){return e.muted},get ready(){return c},get context(){return a},get voices(){return c?Je(a.currentTime):0},names:Object.keys(Te)}}var tf=new Bi,bs=new Y,r0=new Rn,Rs=new Bi().makeScale(0,0,0),Ei=class{constructor(e,a,c,f={}){this.capacity=c,this.mesh=new Ic(e,a,c),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(yc),this.free_=new Int32Array(c),this.freeCount=c;for(let r=0;r<c;r++)this.free_[r]=c-1-r,this.mesh.setMatrixAt(r,Rs);if(this.live=0,f.colors){let r=new _t(1,1,1);for(let s=0;s<c;s++)this.mesh.setColorAt(s,r)}this.dirtyM=!0,this.dirtyC=!!f.colors,f.parent&&f.parent.add(this.mesh),f.name&&(this.mesh.name=f.name)}alloc(){return this.freeCount===0?-1:(this.live++,this.free_[--this.freeCount])}free(e){e<0||(this.mesh.setMatrixAt(e,Rs),this.free_[this.freeCount++]=e,this.live--,this.dirtyM=!0)}setTransform(e,a,c,f){typeof f=="number"?bs.set(f,f,f):f?bs.set(f.x,f.y,f.z):bs.set(1,1,1),tf.compose(a,c||r0.identity(),bs),this.mesh.setMatrixAt(e,tf),this.dirtyM=!0}setMatrix(e,a){this.mesh.setMatrixAt(e,a),this.dirtyM=!0}hide(e){this.mesh.setMatrixAt(e,Rs),this.dirtyM=!0}setColor(e,a){this.mesh.setColorAt(e,a),this.dirtyC=!0}commit(){this.dirtyM&&(this.mesh.instanceMatrix.needsUpdate=!0,this.dirtyM=!1),this.dirtyC&&this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0,this.dirtyC=!1)}clear(){for(let e=0;e<this.capacity;e++)this.mesh.setMatrixAt(e,Rs),this.free_[e]=this.capacity-1-e;this.freeCount=this.capacity,this.live=0,this.dirtyM=!0}dispose(){this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.mesh.dispose()}};var Fn=768,zi=256,$n=160,Ti=48,nf=72,a0=180,ws=Math.PI*2,Ga=795548221;function ro(){Ga=Ga+1831565813|0;let t=Math.imul(Ga^Ga>>>15,1|Ga);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}var en=(t,e)=>t+(e-t)*ro(),Di=0,Ni=0,Ui=0;function So(){let t=ro()*2-1,e=ro()*ws,a=Math.sqrt(1-t*t);Di=a*Math.cos(e),Ni=a*Math.sin(e),Ui=t}function af(t,e){let a=new Float32Array(e*3);for(let c=0;c<e;c++){let f=c/(e-1),r=0;for(;r<t.length-2&&t[r+1][0]<f;)r++;let s=t[r],u=t[r+1],d=Math.min(1,Math.max(0,(f-s[0])/(u[0]-s[0])));for(let o=1;o<=3;o++)a[c*3+o-1]=s[o]+(u[o]-s[o])*d}return a}var xl=64,s0=af([[0,7,6.3,5],[.07,6.2,4.4,1.7],[.2,4.4,2.1,.5],[.42,2.2,.68,.13],[.68,.75,.15,.03],[1,0,0,0]],xl),l0=af([[0,5,3.7,1.7],[.3,3.6,1.6,.32],[.7,1.7,.38,.06],[1,0,0,0]],xl);function c0(){let t=new vo(1,1),e=t.getAttribute("position"),a=new Map,c=[],f=[];for(let s=0;s<e.count;s++){let u=e.getX(s),d=e.getY(s),o=e.getZ(s),m=Math.round(u*1e4)+","+Math.round(d*1e4)+","+Math.round(o*1e4),g=a.get(m);g===void 0&&(g=c.length/3,a.set(m,g),c.push(u,d,o)),f.push(g)}t.dispose();let r=new Xo;return r.setAttribute("position",new Wo(c,3)),r.setAttribute("normal",new Wo(c.slice(),3)),r.setIndex(f),r}function f0(){let t=new vo(1,0),e=t.getAttribute("position");for(let a=0;a<e.count;a++){let c=e.getX(a),f=e.getY(a),r=e.getZ(a),s=Math.sin(c*12.9898+f*78.233+r*37.719)*43758.5453,u=.62+.5*(s-Math.floor(s));e.setXYZ(a,c*u,f*u*.62,r*u)}return t.deleteAttribute("uv"),t.computeVertexNormals(),t}function u0(){let e=[.3,.84,.95,1],a=[0,.35,1,0],c=[],f=[],r=[];for(let u=0;u<e.length;u++)for(let d=0;d<48;d++){let o=d/48*ws;c.push(Math.cos(o)*e[u],Math.sin(o)*e[u],0),f.push(a[u],a[u],a[u])}for(let u=0;u<e.length-1;u++)for(let d=0;d<48;d++){let o=u*48+d,m=u*48+(d+1)%48,g=o+48,l=m+48;r.push(o,m,l,o,l,g)}let s=new Xo;return s.setAttribute("position",new Wo(c,3)),s.setAttribute("color",new Wo(f,3)),s.setIndex(r),s}function d0(t){let e=new Uint8Array(t*t*4),a=Math.sqrt(3),c=3;for(let r=0;r<t;r++)for(let s=0;s<t;s++){let u=(s+.5)/t*a,d=(r+.5)/t*c,o=1e9,m=1e9;for(let P=-1;P<=3;P++)for(let p=-1;p<=2;p++){let I=p*a+(P&1?a/2:0),H=P*1.5,J=u-I,G=d-H,ve=J*J+G*G;ve<o?(m=o,o=ve):ve<m&&(m=ve)}let g=Math.max(0,1-(Math.sqrt(m)-Math.sqrt(o))/.26),l=(r*t+s)*4;e[l]=e[l+1]=e[l+2]=Math.round(255*g*g),e[l+3]=255}let f=new br(e,t,t,Sr,Mr);return f.colorSpace=Tr,f.wrapS=f.wrapT=vr,f.magFilter=xr,f.minFilter=kr,f.generateMipmaps=!0,f.needsUpdate=!0,f}function p0(){let t=new xo(1,40,12,0,ws,0,Math.PI*.5);t.rotateX(-Math.PI/2);let e=t.getAttribute("position"),a=t.getIndex(),c=e.count,f=nf+a0,r=c+f*4,s=new Float32Array(r*3),u=new Float32Array(r*4),d=new Float32Array(r*4);s.set(e.array.subarray(0,c*3));let o=[];for(let g=0;g<a.count;g++)o.push(a.getX(g));for(let g=0;g<f;g++){let l=g>=nf,P=ro()*ws,p=l?2+26*Math.sqrt(ro()):2.6+7*ro(),I=ro(),H=.6+.8*ro(),J=ro();for(let ve=0;ve<4;ve++){let Pe=c+g*4+ve;s[Pe*3+2]=-1,u[Pe*4]=P,u[Pe*4+1]=p,u[Pe*4+2]=I,u[Pe*4+3]=H,d[Pe*4]=ve===0||ve===3?-1:1,d[Pe*4+1]=ve>=2?1:0,d[Pe*4+2]=l?2:1,d[Pe*4+3]=J}let G=c+g*4;o.push(G,G+1,G+2,G,G+2,G+3)}t.dispose();let m=new Xo;return m.setAttribute("position",new Mi(s,3)),m.setAttribute("aA",new Mi(u,4)),m.setAttribute("aB",new Mi(d,4)),m.setIndex(o),m}function of(t,e,a,c,f,r,s,u,d,o){let m=0,g=1,l=0;(s>.9||s<-.9)&&(m=1,g=0);let P=g*u-l*s,p=l*r-m*u,I=m*s-g*r,H=1/Math.sqrt(P*P+p*p+I*I);P*=H,p*=H,I*=H;let J=s*I-u*p,G=u*P-r*I,ve=r*p-s*P;t[e]=P*d,t[e+1]=p*d,t[e+2]=I*d,t[e+3]=0,t[e+4]=J*d,t[e+5]=G*d,t[e+6]=ve*d,t[e+7]=0,t[e+8]=r*o,t[e+9]=s*o,t[e+10]=u*o,t[e+11]=0,t[e+12]=a,t[e+13]=c,t[e+14]=f,t[e+15]=1}function vl(t,e,a,c,f,r){t[e]=r,t[e+1]=0,t[e+2]=0,t[e+3]=0,t[e+4]=0,t[e+5]=r,t[e+6]=0,t[e+7]=0,t[e+8]=0,t[e+9]=0,t[e+10]=r,t[e+11]=0,t[e+12]=a,t[e+13]=c,t[e+14]=f,t[e+15]=1}function rf(t,e,a){t.clearUpdateRanges(),t.addUpdateRange(0,Math.max(1,e)*a)}var Kn=new Y,To=new Rn,ys=new _t;function sf(t){let e=t.scene,a=t.camera,c=t.isPhone?.75:1,f=new io;f.name="fx",e.add(f);let r=c0(),s=new Gi({transparent:!0,depthWrite:!1,blending:ai,fog:!1});s.colorNode=ln(Na(Lo(oo(ra,oa)),1.7));let u=new Ei(r,s,Fn,{colors:!0,parent:f,name:"fx-glow"});u.mesh.renderOrder=6;let d=new Gi({transparent:!0,depthWrite:!1});{let w=Lo(oo(ra,oa)),ae=zn(0,.9,w),Ae=yr.r.mul(Hc.y.mul(.28).add(.86)),Fe=ln(1,.42,.12).mul(yr.r.mul(4));d.fragmentNode=Dc(li(ln(Ae),Fe,yr.b),yr.g.mul(ae))}let o=new Ei(r,d,zi,{colors:!0,parent:f,name:"fx-smoke"});o.mesh.renderOrder=5;let m=new Fc({flatShading:!0});m.emissiveNode=gl(yr.sub(1),ln(0)).mul(1.5);let g=new Ei(f0(),m,$n,{colors:!0,parent:f,name:"fx-debris"}),l=new Gi({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ai,side:Zi,fog:!1}),P=new Ei(u0(),l,Ti,{colors:!0,parent:f,name:"fx-rings"});P.mesh.renderOrder=7;let p=wn(0),I=wn(0),H=wn(new Y(0,0,-1)),J=wn(new Y(1,0,0)),G=wn(new Y(0,1,0)),ve=wn(new _t(.45,1.5,3.2)),Pe=new Gi({transparent:!0,depthWrite:!1,blending:ai,side:Zi,fog:!1}),gt=d0(128);{let w=xs,ae=oo(w,H),Ae=zn(.2,1,ae),Fe=Cn(1).sub(zn(0,.17,Lo(Cn(1).sub(ae).sub(I)))),ct=er(oo(w,J).mul(5/Math.sqrt(3)),oo(w,G).mul(5/3)),fe=Oo(gt,ct).r,Ge=Na(Cn(1).sub(Lo(oo(ra,oa))),2.5),De=Ae.mul(Ae).mul(fe.mul(1.8).add(.28)).add(Fe.mul(fe.mul(.9).add(.55))).add(Ge.mul(.32));Pe.colorNode=ln(ve).mul(De.mul(p))}let Ve=new Jn(new xo(1,32,18),Pe);Ve.name="fx-shield",Ve.visible=!1,Ve.frustumCulled=!1,Ve.renderOrder=8,f.add(Ve);let ut=wn(0),He=wn(0),kt=wn(0),Lt=wn(0),Ue=wn(1),xt=wn(0),ot=wn(0),Ie=wn(3),be=wn(2),rt=wn(.05),se=wn(.05),Te=wn(Math.max(3,(a.near||.3)*8)),Je=wn(new _t(1.5,1.75,2.3)),ze=new Gi({transparent:!0,depthWrite:!1,blending:ai,side:Zi,fog:!1});{let w=Io("aA","vec4"),ae=Io("aB","vec4"),Ae=Br(.5,ae.z),Fe=Br(1.5,ae.z),ct=li(ut,He,Fe),fe=na(w.z.add(li(xt,ot,Fe).mul(w.w))),Ge=li(li(Cn(-60),Cn(-420),Fe),li(Cn(3),Cn(10),Fe),fe),De=li(Ie,be,Fe).mul(w.w.mul(.5).add(.5)),Ye=li(rt,se,Fe).mul(Br(.002,ct)).mul(ae.x),Se=Ia(w.x),ft=si(w.x),dt=ln(Se.mul(w.y).sub(ft.mul(Ye)),ft.mul(w.y).add(Se.mul(Ye)),Ge.sub(ae.y.mul(De)));ze.positionNode=li(xs.mul(Te),dt,Ae);let Et=Ua(fe,"vFxProg"),xe=Cn(1).sub(ae.y),sn=zn(0,.22,Et).mul(Cn(1).sub(zn(.9,1,Et))),vn=li(ln(2.4,.85,.24),ln(3,2.2,1.2),ae.w).mul(ut),Bn=li(ln(.5,.95,3),ln(2.4,2.7,3.2),ae.w).mul(He.mul(1.3)),ri=li(vn,Bn,Fe).mul(xe.mul(xe)).mul(Cn(1).sub(ae.x.mul(ae.x))).mul(sn),$t=xs,Xt=$t.z.negate(),hn=Cn(1).sub(Xt),Un=Da($t.y,$t.x.add(1e-4)),_i=si(Un.mul(7).add(Lt.mul(2.3))).mul(si(Un.mul(12).sub(Lt.mul(3.4)).add(hn.mul(5)))).mul(.5).add(.5),Xi=si(hn.mul(20).sub(Lt.mul(14)).add(Un.mul(3))).mul(.5).add(.5),qi=Ua(_i,"vFxTong"),Yi=Ua(Xi,"vFxFlow"),Ki=Ua(gl(Xt,0),"vFxCos"),Gn=zn(.35,1.3,Uc.sub(.5).mul(2).length()),co=li(ln(1,.3,.06),ln(1.8,1.15,.55),qi).mul(Gn.mul(qi.mul(Yi).mul(1.3).add(.4))).add(ln(.8,.42,.16).mul(Na(Ki,6).mul(.3))).mul(ut.mul(Ue)),ji=ln(.4,.7,1.5).mul(Na(Ki,14).mul(He.mul(He).mul(1.8).add(.1)).add(Gn.mul(.25))).mul(He),ea=co.add(ji).add(ln(Je).mul(kt));ze.colorNode=li(ea,ri,Ae)}let je=new Jn(p0(),ze);je.name="fx-veil",je.frustumCulled=!1,je.visible=!1,je.renderOrder=20,a.add(je);let U=w=>new Float32Array(w),et=u.mesh.instanceMatrix.array,st=u.mesh.instanceColor.array,Ct=new Int32Array(Fn),Ke=0,pt=0,un=U(Fn),zt=U(Fn),Ht=U(Fn),Bt=U(Fn),bt=U(Fn),Vt=U(Fn),Mt=U(Fn),X=U(Fn),Q=U(Fn),Me=U(Fn),me=U(Fn),Ne=U(Fn),lt=U(Fn),tt=U(Fn),y=U(Fn),T=U(Fn),R=U(Fn),B=U(Fn),$=U(Fn),Re=U(Fn),qe=U(Fn),ht=U(Fn),vt=U(Fn),Ze=new Uint8Array(Fn),at=new Uint8Array(Fn),Le=new Uint8Array(Fn),O=o.mesh.instanceMatrix.array,Jt=o.mesh.instanceColor.array,Kt=new Int32Array(zi),En=0,gn=0,kn=U(zi),qn=U(zi),Pn=U(zi),Ln=U(zi),i=U(zi),E=U(zi),L=U(zi),k=U(zi),Z=U(zi),te=U(zi),b=U(zi),D=U(zi),W=U(zi),A=U(zi),le=U(zi),de=U(zi),Ce=g.mesh.instanceMatrix.array,nt=g.mesh.instanceColor.array,z=new Int32Array($n),K=0,ie=0,ke=U($n),Oe=U($n),We=U($n),ce=U($n),N=U($n),ne=U($n),pe=U($n),_e=U($n),Xe=U($n),ue=U($n),re=U($n),Dt=U($n),Qe=U($n),Pt=U($n),qt=U($n),nn=U($n),Mn=U($n),Gt=U($n),Ut=U($n),on=U($n),Zt=U($n),an=U($n),pn=U($n),Wt=P.mesh.instanceMatrix.array,An=P.mesh.instanceColor.array,Nn=new Int32Array(Ti),jn=0,di=0,Ao=U(Ti),pi=U(Ti),mo=U(Ti),Go=U(Ti),Zo=U(Ti),Ho=U(Ti),_=U(Ti),V=U(Ti),q=U(Ti),j=U(Ti),ee=U(Ti),oe=U(Ti),ye=U(Ti),he=U(Ti),we=U(Ti),Be=U(Ti),St=U(Ti),Nt=U(Ti),Rt=U(Ti),Tt=0,Ot=0,rn=0,Tn=0,On=!1,Zn=0,Qn=0,Vi=0,ki=0,Ii=0,Co=-1,hi=0,_r=!1,go=0,mi=0,n=0,h=1,v=1,S=1,x=!1,M={glow:0,smoke:0,debris:0,rings:0,shield:!1,veil:!1};function C(){let w=a.matrixWorld.elements;Zn=w[12],Qn=w[13],Vi=w[14],ki=-w[8],Ii=-w[9],Co=-w[10];let ae=Math.sqrt(ki*ki+Ii*Ii+Co*Co)||1;ki/=ae,Ii/=ae,Co/=ae}function F(w,ae){C();let Ae=w.x-Zn,Fe=w.y-Qn,ct=w.z-Vi;hi=Math.sqrt(Ae*Ae+Fe*Fe+ct*ct),_r=Ae*ki+Fe*Ii+ct*Co<-ae}let ge=(w,ae,Ae)=>w<=ae?1:w>=Ae?.25:1-.75*(w-ae)/(Ae-ae);function Ee(w,ae){go=mi=n=0;let Ae=t.player;if(Ae&&Ae.position&&Ae.velocity&&Ae.alive!==!1){let ct=w.x-Ae.position.x,fe=w.y-Ae.position.y,Ge=w.z-Ae.position.z,De=(Ae.radius||2.6)*2.5+ae;if(ct*ct+fe*fe+Ge*Ge<De*De)return go=Ae.velocity.x,mi=Ae.velocity.y,n=Ae.velocity.z,!0}let Fe=t.enemies&&t.enemies.list;if(Fe)for(let ct=0;ct<Fe.length;ct++){let fe=Fe[ct];if(!fe||!fe.position||!fe.velocity)continue;let Ge=w.x-fe.position.x,De=w.y-fe.position.y,Ye=w.z-fe.position.z,Se=(fe.radius||3)*1.6+ae;if(Ge*Ge+De*De+Ye*Ye<Se*Se)return go=fe.velocity.x,mi=fe.velocity.y,n=fe.velocity.z,!0}return!1}function $e(w){if(x=!1,w==null||(typeof w=="number"?(ys.setHex(w),w=ys):typeof w=="string"&&(ys.set(w),w=ys),typeof w.r!="number"))return;let ae=Math.max(w.r,w.g,w.b);ae>0&&(h=w.r/ae,v=w.g/ae,S=w.b/ae,x=!0)}function it(w,ae,Ae,Fe,ct,fe){let Ge=u.alloc();return Ge<0?-1:(Ct[Ke++]=Ge,Ge>=pt&&(pt=Ge+1,u.mesh.count=pt),u.mesh.visible=!0,un[Ge]=w,zt[Ge]=ae,Ht[Ge]=Ae,Bt[Ge]=0,bt[Ge]=0,Vt[Ge]=0,Mt[Ge]=0,X[Ge]=0,Q[Ge]=0,Me[Ge]=0,me[Ge]=Fe,Ne[Ge]=ct,lt[Ge]=fe,tt[Ge]=0,y[Ge]=0,T[Ge]=1,R[Ge]=1,B[Ge]=1,$[Ge]=0,vt[Ge]=0,Ze[Ge]=0,at[Ge]=0,Le[Ge]=1,Ge)}function yt(w,ae,Ae,Fe,ct,fe,Ge){let De=o.alloc();if(De<0){if(!Ge||En===0)return-1;let Ye=0,Se=-1;for(let ft=0;ft<En;ft++){let dt=Kt[ft],Et=L[dt]/k[dt];Et>Ye&&(Ye=Et,Se=ft)}if(Se<0)return-1;De=Kt[Se],o.hide(De)}else Kt[En++]=De,De>=gn&&(gn=De+1,o.mesh.count=gn);return o.mesh.visible=!0,kn[De]=w,qn[De]=ae,Pn[De]=Ae,Ln[De]=0,i[De]=0,E[De]=0,L[De]=0,k[De]=Fe,Z[De]=ct,te[De]=fe,b[De]=.6,D[De]=0,W[De]=.14,A[De]=.26,le[De]=.55,de[De]=0,De}function wt(w,ae,Ae,Fe,ct){let fe=g.alloc();return fe<0?-1:(z[K++]=fe,fe>=ie&&(ie=fe+1,g.mesh.count=ie),g.mesh.visible=!0,ke[fe]=w,Oe[fe]=ae,We[fe]=Ae,ce[fe]=0,N[fe]=0,ne[fe]=0,pe[fe]=0,_e[fe]=0,Xe[fe]=0,ue[fe]=1,re[fe]=0,Dt[fe]=0,Qe[fe]=0,Pt[fe]=0,qt[fe]=Fe,nn[fe]=ct,Mn[fe]=1,Gt[fe]=1,Ut[fe]=1,on[fe]=.32,Zt[fe]=.33,an[fe]=.36,pn[fe]=0,fe)}function Qt(w,ae,Ae,Fe,ct,fe,Ge,De,Ye){let Se=P.alloc();if(Se<0)return-1;Nn[jn++]=Se,Se>=di&&(di=Se+1,P.mesh.count=di),P.mesh.visible=!0,Ao[Se]=w,pi[Se]=ae,mo[Se]=Ae,ye[Se]=0,he[Se]=Fe,we[Se]=ct,Be[Se]=fe,St[Se]=2.4,Nt[Se]=1.6,Rt[Se]=1;let ft=0,dt=1,Et=0;(De>.9||De<-.9)&&(ft=1,dt=0);let xe=dt*Ye-Et*De,sn=Et*Ge-ft*Ye,vn=ft*De-dt*Ge,Bn=1/Math.sqrt(xe*xe+sn*sn+vn*vn);return xe*=Bn,sn*=Bn,vn*=Bn,Go[Se]=xe,Zo[Se]=sn,Ho[Se]=vn,_[Se]=De*vn-Ye*sn,V[Se]=Ye*xe-Ge*vn,q[Se]=Ge*sn-De*xe,j[Se]=Ge,ee[Se]=De,oe[Se]=Ye,Se}function _n(w,ae,Ae,Fe,ct,fe,Ge,De,Ye){let Se,ft,dt,Et=t.world;if(On&&Et&&Et.heightAt&&ae-Et.heightAt(w,Ae)<Fe*.6+3)Se=0,ft=1,dt=0;else{Se=Zn-w,ft=Qn-ae,dt=Vi-Ae;let sn=Math.sqrt(Se*Se+ft*ft+dt*dt)||1;So(),Se=Se/sn+Di*.55,ft=ft/sn+Ni*.55,dt=dt/sn+Ui*.55;let vn=Math.sqrt(Se*Se+ft*ft+dt*dt)||1;Se/=vn,ft/=vn,dt/=vn}let xe=Qt(w,ae,Ae,ct,Fe*.25,Fe,Se,ft,dt);xe<0||(St[xe]=fe,Nt[xe]=Ge,Rt[xe]=De,ye[xe]=-(Ye||0))}function Sn(w,ae,Ae){if(!w||(ae=ae>0?Math.min(ae,40):1,F(w,0),hi>7e3))return;let Fe=Math.sqrt(ae),ct=3.2*Math.pow(ae,.85),fe=ge(hi,220+30*ae,2400)*c,Ge=.85+.15*Fe;$e(Ae),Ee(w,ct);let De=go*.4,Ye=mi*.4,Se=n*.4,ft=w.x,dt=w.y,Et=w.z,xe=it(ft,dt,Et,.14+.025*ae,ct*.9,ct*1.6);xe>=0&&(at[xe]=1,Le[xe]=2,Bt[xe]=De,bt[xe]=Ye,Vt[xe]=Se,x?(T[xe]=3.2+1.8*h,R[xe]=3.2+1.8*v,B[xe]=3.2+1.8*S):(T[xe]=5,R[xe]=4.5,B[xe]=3.6)),xe=it(ft,dt,Et,.38*Ge,ct*.35,ct*.75),xe>=0&&(Ze[xe]=1,T[xe]=1,at[xe]=1,Bt[xe]=De,bt[xe]=Ye,Vt[xe]=Se,tt[xe]=2,y[xe]=-.12);let sn=Math.max(3,Math.round((5+3*Fe)*Math.max(.5,fe)));for(let $t=0;$t<sn;$t++){So();let Xt=ct*.28*ro(),hn=ct*en(1.1,2.6);if(xe=it(ft+Di*Xt,dt+Ni*Xt,Et+Ui*Xt,en(.5,.95)*Ge,ct*en(.22,.4),ct*en(.55,.95)),xe<0)break;Ze[xe]=1,T[xe]=en(.45,.7),at[xe]=1,tt[xe]=3.5,y[xe]=-.15,Bt[xe]=Di*hn+De,bt[xe]=Ni*hn+Ye,Vt[xe]=Ui*hn+Se,Me[xe]=-en(0,.05*Fe)}if(x)for(let $t=0;$t<3;$t++){So();let Xt=ct*en(1.5,3);if(xe=it(ft,dt,Et,en(.3,.5)*Ge,ct*.3,ct*en(.7,1)),xe<0)break;T[xe]=h*2.6,R[xe]=v*2.6,B[xe]=S*2.6,at[xe]=1,Le[xe]=2,tt[xe]=4,Bt[xe]=Di*Xt+De,bt[xe]=Ni*Xt+Ye,Vt[xe]=Ui*Xt+Se}let vn=Math.round((10+6*Fe)*fe);for(let $t=0;$t<vn;$t++){So();let Xt=ct*en(3,9)*en(.6,1.2);if(xe=it(ft,dt,Et,en(.5,1.3)*Ge,en(.1,.22)*(.7+.3*Fe),.06),xe<0)break;Ze[xe]=2,T[xe]=en(.7,1.2),tt[xe]=1.2,y[xe]=.55,$[xe]=.03,Bt[xe]=Di*Xt+De,bt[xe]=Ni*Xt+Ye+(On?Xt*.25:0),Vt[xe]=Ui*Xt+Se}let Bn=Math.round((3+2*Fe)*fe*(On?1:.6));for(let $t=0;$t<Bn;$t++){So();let Xt=ct*.45*ro(),hn=yt(ft+Di*Xt,dt+Ni*Xt,Et+Ui*Xt,en(1.8,3.2)*Ge*(On?1:.6),ct*.35,ct*en(1.1,1.6),!0);if(hn<0)break;let Un=ct*en(.3,.8);Ln[hn]=Di*Un+De*.6,i[hn]=Ni*Un+Ye*.6,E[hn]=Ui*Un+Se*.6,L[hn]=-en(.08,.28),b[hn]=1.2,D[hn]=On?1.4:0,W[hn]=.1,A[hn]=en(.18,.28),le[hn]=On?.72:.42,de[hn]=1}let ri=ae>=4?Math.floor(ae/2.5):0;for(let $t=0;$t<ri;$t++){So();let Xt=ct*en(.4,1.1),hn=ft+Di*Xt,Un=dt+Ni*Xt,_i=Et+Ui*Xt,Xi=en(.12,.9),qi=ct*en(.35,.55);xe=it(hn,Un,_i,.12,qi*.9,qi*1.5),xe>=0&&(Me[xe]=-Xi,at[xe]=1,Le[xe]=2,T[xe]=5.5,R[xe]=4.8,B[xe]=3.8);for(let Yi=0;Yi<3;Yi++){So();let Ki=qi*en(1.2,2.4);if(xe=it(hn,Un,_i,en(.45,.8),qi*.3,qi*en(.6,1)),xe<0)break;Ze[xe]=1,T[xe]=en(.55,.8),at[xe]=1,tt[xe]=3.5,y[xe]=-.15,Me[xe]=-Xi,Bt[xe]=Di*Ki,bt[xe]=Ni*Ki,Vt[xe]=Ui*Ki}for(let Yi=0;Yi<Math.round(5*fe);Yi++){So();let Ki=qi*en(4,9);if(xe=it(hn,Un,_i,en(.5,1.1),en(.12,.25),.06),xe<0)break;Ze[xe]=2,T[xe]=en(.7,1.1),tt[xe]=1.2,y[xe]=.55,$[xe]=.03,Me[xe]=-Xi,Bt[xe]=Di*Ki,bt[xe]=Ni*Ki,Vt[xe]=Ui*Ki}}if(ae>=2){let $t=x?2.2:0;_n(ft,dt,Et,ct*3.2,.5+.04*ae,x?h*$t+.6:2.4,x?v*$t+.5:1.6,x?S*$t+.4:1,.02)}if(Ra.autoShake){let $t=.2*Fe/(1+hi/(25+12*ae)*(hi/(25+12*ae)));$t>.03&&rc(Math.min(.4,$t))}}function Yn(w,ae,Ae,Fe){if(!w||(F(w,20),hi>650||_r&&hi>25))return;let ct=Math.max(1,Math.round((Fe>0?Fe:8)*ge(hi,60,650)*c)),fe=4,Ge=2.8,De=1.3;$e(Ae),x&&(fe=h*3.6+.4,Ge=v*3.6+.4,De=S*3.6+.4),Ee(w,2);let Ye=0,Se=0,ft=0,dt=!1;if(ae&&(ae.x||ae.y||ae.z)){let xe=Math.sqrt(ae.x*ae.x+ae.y*ae.y+ae.z*ae.z);Ye=ae.x/xe,Se=ae.y/xe,ft=ae.z/xe,dt=!0}for(let xe=0;xe<ct;xe++){So();let sn=Di,vn=Ni,Bn=Ui;if(dt){sn=Ye+Di*.8,vn=Se+Ni*.8,Bn=ft+Ui*.8;let Xt=Math.sqrt(sn*sn+vn*vn+Bn*Bn)||1;sn/=Xt,vn/=Xt,Bn/=Xt}let ri=en(35,110),$t=it(w.x,w.y,w.z,en(.12,.32),en(.07,.14),.04);if($t<0)break;Bt[$t]=sn*ri,bt[$t]=vn*ri,Vt[$t]=Bn*ri,Mt[$t]=go,X[$t]=mi,Q[$t]=n,tt[$t]=2.5,y[$t]=.5,$[$t]=.032,T[$t]=fe,R[$t]=Ge,B[$t]=De}let Et=it(w.x,w.y,w.z,.08,en(.5,.8),1.3);Et>=0&&(T[Et]=fe*.7+.9,R[Et]=Ge*.7+.9,B[Et]=De*.7+.9,Le[Et]=2,Mt[Et]=go,X[Et]=mi,Q[Et]=n)}function gi(w,ae,Ae,Fe){if(!w||(F(w,30),hi>550||_r&&hi>30))return;$e(Ae),x||(h=.4,v=.9,S=1),Fe?(go=Fe.x,mi=Fe.y,n=Fe.z):Ee(w,3);let ct=0,fe=0,Ge=-1;if(ae&&(ae.x||ae.y||ae.z)){let Ye=Math.sqrt(ae.x*ae.x+ae.y*ae.y+ae.z*ae.z);ct=ae.x/Ye,fe=ae.y/Ye,Ge=ae.z/Ye}let De=it(w.x+ct*.9,w.y+fe*.9,w.z+Ge*.9,.065,.42,.3);De>=0&&(T[De]=h*2.6+.7,R[De]=v*2.6+.7,B[De]=S*2.6+.7,Re[De]=ct,qe[De]=fe,ht[De]=Ge,vt[De]=3.2,Mt[De]=go,X[De]=mi,Q[De]=n),De=it(w.x,w.y,w.z,.05,.55,.25),De>=0&&(T[De]=h*1.5+1.6,R[De]=v*1.5+1.6,B[De]=S*1.5+1.6,Le[De]=2,Mt[De]=go,X[De]=mi,Q[De]=n)}function bn(w,ae){if(!w||(ae=ae>0?Math.min(ae,30):1,F(w,0),hi>1600))return;let Ae=ae<1.5?1:2,Fe=.8+.2*Math.sqrt(ae);for(let ct=0;ct<Ae;ct++){So();let fe=.3*ae*ro(),Ge=yt(w.x+Di*fe,w.y+Ni*fe,w.z+Ui*fe,en(1.6,2.6)*Fe,.5*ae,en(1.6,2.2)*ae,!0);if(Ge<0)return;let De=.6*ae;Ln[Ge]=Di*De,i[Ge]=Ni*De,E[Ge]=Ui*De,D[Ge]=On?1.6:0,b[Ge]=.8,W[Ge]=en(.12,.17),A[Ge]=en(.22,.3),le[Ge]=On?.6:.4}}function Wi(w,ae,Ae,Fe){if(!w||(F(w,0),hi>950))return;let ct=Math.round((ae>0?Math.min(ae,60):6)*ge(hi,150,950)*c),fe=Fe>0?Fe:1,Ge=.32,De=.33,Ye=.36;Ae!=null&&($e(Ae),x&&(Ge=.18+h*.42,De=.18+v*.42,Ye=.18+S*.42)),Ee(w,4);for(let Se=0;Se<ct;Se++){So();let ft=wt(w.x,w.y,w.z,On?en(2.4,4):en(3,5),en(.25,.75)*fe);if(ft<0)break;let dt=en(10,34)*(.8+.2*fe);ce[ft]=Di*dt+go*.5,N[ft]=Ni*dt+mi*.5+(On?en(6,14):0),ne[ft]=Ui*dt+n*.5,So();let Et=en(2,10);re[ft]=Di*Et,Dt[ft]=Ni*Et,Qe[ft]=Ui*Et,So();let xe=ro()*Math.PI,sn=Math.sin(xe);pe[ft]=Di*sn,_e[ft]=Ni*sn,Xe[ft]=Ui*sn,ue[ft]=Math.cos(xe),Mn[ft]=en(.7,1.4),Gt[ft]=en(.6,1.3),Ut[ft]=en(.7,1.5);let vn=en(.75,1.15);on[ft]=Ge*vn,Zt[ft]=De*vn,an[ft]=Ye*vn,pn[ft]=en(.6,1)}}function _o(w,ae,Ae){if(!w||(ae=ae>0?Math.min(ae,40):1,F(w,0),hi>5e3))return;let Fe=3.2*Math.pow(ae,.85);$e(Ae);let ct=x?h*2.6+.3:2.4,fe=x?v*2.6+.3:1.6,Ge=x?S*2.6+.3:1;_n(w.x,w.y,w.z,Fe*3.4,.45+.05*ae,ct,fe,Ge,0);let De=it(w.x,w.y,w.z,.12,Fe*.6,Fe*1.1);De>=0&&(T[De]=ct*.8,R[De]=fe*.8,B[De]=Ge*.8,Le[De]=2,at[De]=1)}let Qo=0,tc=.45,nc=new Y;function zu(w,ae){let Ae=t.player,Fe=Ae&&Ae.position?Ae.position:w;if(!Fe)return;w&&(w.x!==Fe.x||w.y!==Fe.y||w.z!==Fe.z)?Kn.set(w.x-Fe.x,w.y-Fe.y,w.z-Fe.z):ae?Kn.set(-ae.x,-ae.y,-ae.z):Kn.set(0,0,-1),Kn.lengthSq()<1e-8&&Kn.set(0,0,-1),Ae&&Ae.quaternion&&Kn.applyQuaternion(To.copy(Ae.quaternion).invert());let ct=Ae&&Ae.radius||2.6;Kn.x/=ct*1.3,Kn.y/=ct*.85,Kn.z/=ct*1.6,Kn.normalize(),H.value.copy(Kn),Math.abs(Kn.y)<.9?J.value.set(0,1,0).cross(Kn).normalize():J.value.set(1,0,0).cross(Kn).normalize(),G.value.copy(Kn).cross(J.value),Qo=tc,nc.set(Fe.x,Fe.y,Fe.z),Ve.visible=!0,ic(),w&&Yn(w,ae||null,6284287,5)}function ic(){let w=t.player,ae=w&&w.radius||2.6;w&&w.position?Ve.position.copy(w.position):Ve.position.copy(nc),w&&w.quaternion&&Ve.quaternion.copy(w.quaternion),Ve.scale.set(ae*1.3,ae*.85,ae*1.6);let Ae=Qo/tc;p.value=Ae*Ae*1.15,I.value=(1-Ae)*1.7}let oc=new WeakMap;function Vu(w,ae){let Ae=oc.get(w);if(Ae)return Ae;let Fe=w.position.clone();for(let ft=w.parent;ft&&ft!==ae;ft=ft.parent)Fe.multiply(ft.scale).applyQuaternion(ft.quaternion).add(ft.position);(!w.geometry||!w.geometry.boundingSphere)&&w.geometry&&w.geometry.computeBoundingSphere&&w.geometry.computeBoundingSphere();let ct=w.geometry&&w.geometry.boundingSphere?w.geometry.boundingSphere.radius:.5,fe=.5,Ge=1.4,De=2,Ye=w.material,Se=w.geometry&&w.geometry.getAttribute?w.geometry.getAttribute("color"):null;if(Ye&&Ye.vertexColors&&Se){let ft=-1;for(let dt=0;dt<Se.count;dt++){let Et=Se.getX(dt),xe=Se.getY(dt),sn=Se.getZ(dt),vn=Et+xe+sn;vn>ft&&(ft=vn,fe=Et,Ge=xe,De=sn)}}else Ye&&Ye.color&&(fe=Ye.color.r,Ge=Ye.color.g,De=Ye.color.b);return Ae={local:Fe,sx:w.scale.x,sy:w.scale.y,sz:w.scale.z,size:Math.max(.15,ct*Math.max(w.scale.x,w.scale.y)),r:fe,g:Ge,b:De,ph:ro()*100,acc:ro()},oc.set(w,Ae),Ae}function Wu(w,ae){if(!w||!w.userData)return;let Ae=w.userData.engines;if(!Ae)return;let Fe=ae>0?Math.min(ae,2):0,ct=t.time&&t.time.dt||1/60,fe=Ae.length!==void 0?Ae.length:1,Ge=Fe>.05&&w.visible!==!1&&u.live<Fn*.7,De=0;if(Ge){let Se=w.position,ft=Se.x-Zn,dt=Se.y-Qn,Et=Se.z-Vi,xe=ft*ft+dt*dt+Et*Et;xe>700*700?Ge=!1:De=(8+14*Fe)*(xe>62500?.35:1)*c}let Ye=!w.parent||w.parent===e||w.parent.isScene;for(let Se=0;Se<fe;Se++){let ft=Ae.length!==void 0?Ae[Se]:Ae;if(!ft||!ft.scale)continue;let dt=Vu(ft,w),Et=1+.07*Math.sin(Tt*41+dt.ph)+.05*Math.sin(Tt*67.3+dt.ph*1.7),xe=(.7+.35*Fe)*Et,sn=(.55+1.1*Fe)*Et;if(ft.scale.set(dt.sx*xe,dt.sy*xe,dt.sz*sn),!!Ge)for(dt.acc+=ct*De;dt.acc>=1;){dt.acc-=1,Ye?Kn.copy(dt.local).multiply(w.scale).applyQuaternion(w.quaternion).add(w.position):Kn.copy(dt.local).applyMatrix4(w.matrixWorld),To.copy(w.quaternion);let vn=2*(To.x*To.z+To.w*To.y),Bn=2*(To.y*To.z-To.w*To.x),ri=1-2*(To.x*To.x+To.y*To.y);So();let $t=dt.size*.3,Xt=it(Kn.x+Di*$t,Kn.y+Ni*$t,Kn.z+Ui*$t,en(.25,.4),dt.size*en(.6,.9),dt.size*.12);if(Xt<0){dt.acc=0;break}let hn=4+8*Fe;Bt[Xt]=vn*hn,bt[Xt]=Bn*hn,Vt[Xt]=ri*hn,tt[Xt]=2;let Un=.32*Math.min(1,Fe);T[Xt]=dt.r*Un,R[Xt]=dt.g*Un,B[Xt]=dt.b*Un}}}let Js=0,zo=0,us=0,Eo=0,Vo=0,ds=0;function Xu(w){Js=w>0?Math.min(1,w):0}function qu(w){let ae=w>0?Math.min(1,w):0;ae>=.97&&us<.97?Vo=Math.max(Vo,1):ae===0&&ds>.8&&(Vo=Math.max(Vo,.55)),ae===0?ds=0:ds=Math.max(ds,ae),us=ae}function Yu(w,ae){w?($e(w),x&&Je.value.setRGB(h*2,v*2,S*2)):Je.value.setRGB(1.5,1.75,2.3),Vo=Math.max(Vo,ae>0?ae:1)}let Fr=0,ps=new Y,ba=new Y;function rc(w){w>0&&(Fr=Math.min(1,Fr+w))}function Ku(w,ae){if(ae&&ae!==t&&(t=ae),!(w>0))return;w>.1&&(w=.1),Tt+=w,C();let Ae=t.world;Ot=rn=Tn=0,Ae&&Ae.gravityAt&&(Kn.set(Zn,Qn,Vi),Ae.gravityAt(Kn,Kn),Ot=Kn.x||0,rn=Kn.y||0,Tn=Kn.z||0),On=Ot*Ot+rn*rn+Tn*Tn>.25,ju(w),Zu(w),Qu(w,Ae),$u(w),Ju(w),e0(w),t0(w),M.glow=Ke,M.smoke=En,M.debris=K,M.rings=jn,M.shield=Ve.visible,M.veil=je.visible}function ju(w){let ae=Ot*w,Ae=rn*w,Fe=Tn*w,ct=et,fe=st,Ge=0;for(let De=Ke-1;De>=0;De--){let Ye=Ct[De],Se=Me[Ye]+w;if(Me[Ye]=Se,Se<0){Ye>=Ge&&(Ge=Ye+1);continue}let ft=me[Ye];if(Se>=ft){u.free(Ye),Ct[De]=Ct[--Ke];continue}Ye>=Ge&&(Ge=Ye+1);let dt=Se/ft,Et=Bt[Ye],xe=bt[Ye],sn=Vt[Ye],vn=tt[Ye];if(vn!==0){let Gn=1/(1+vn*w);Et*=Gn,xe*=Gn,sn*=Gn}let Bn=y[Ye];Bn!==0&&(Et+=ae*Bn,xe+=Ae*Bn,sn+=Fe*Bn),Bt[Ye]=Et,bt[Ye]=xe,Vt[Ye]=sn;let ri=un[Ye]+=(Et+Mt[Ye])*w,$t=zt[Ye]+=(xe+X[Ye])*w,Xt=Ht[Ye]+=(sn+Q[Ye])*w,hn=dt;if(at[Ye]===1){let Gn=1-dt;hn=1-Gn*Gn*Gn}let _i=Ne[Ye]+(lt[Ye]-Ne[Ye])*hn,Xi=Ye*3,qi=Ze[Ye];if(qi===0){let Gn=1-dt,co=Le[Ye],ji=co===1?Gn:co===2?Gn*Gn:Gn*Gn*Gn;fe[Xi]=T[Ye]*ji,fe[Xi+1]=R[Ye]*ji,fe[Xi+2]=B[Ye]*ji}else{let Gn=qi===1?s0:l0,co=(dt*(xl-1)|0)*3,ji=T[Ye];fe[Xi]=Gn[co]*ji,fe[Xi+1]=Gn[co+1]*ji,fe[Xi+2]=Gn[co+2]*ji}let Yi=Ye*16,Ki=$[Ye];if(Ki!==0){let Gn=Et*Et+xe*xe+sn*sn;if(Gn>1e-6){let co=Math.sqrt(Gn),ji=1/co;of(ct,Yi,ri,$t,Xt,Et*ji,xe*ji,sn*ji,_i,_i+co*Ki)}else vl(ct,Yi,ri,$t,Xt,_i)}else vt[Ye]!==0?of(ct,Yi,ri,$t,Xt,Re[Ye],qe[Ye],ht[Ye],_i,_i*vt[Ye]):vl(ct,Yi,ri,$t,Xt,_i)}pt=Ge,Er(u,Ke,Ge)}function Zu(w){let ae=O,Ae=Jt,Fe=0;for(let ct=En-1;ct>=0;ct--){let fe=Kt[ct],Ge=L[fe]+w;if(L[fe]=Ge,Ge<0){fe>=Fe&&(Fe=fe+1);continue}let De=k[fe];if(Ge>=De){o.free(fe),Kt[ct]=Kt[--En];continue}fe>=Fe&&(Fe=fe+1);let Ye=Ge/De,Se=1/(1+b[fe]*w),ft=Ln[fe]*Se,dt=i[fe]*Se,Et=E[fe]*Se,xe=D[fe];if(xe!==0){let Un=.25*xe*w;ft-=Ot*Un,dt-=rn*Un,Et-=Tn*Un}Ln[fe]=ft,i[fe]=dt,E[fe]=Et;let sn=kn[fe]+=ft*w,vn=qn[fe]+=dt*w,Bn=Pn[fe]+=Et*w,ri=1-Ye,$t=1-ri*ri;vl(ae,fe*16,sn,vn,Bn,Z[fe]+(te[fe]-Z[fe])*$t);let Xt=fe*3,hn=de[fe]*(Ye<.22?1-Ye/.22:0);Ae[Xt]=W[fe]+(A[fe]-W[fe])*Ye,Ae[Xt+1]=le[fe]*(Ye<.1?Ye*10:1)*ri*Math.sqrt(ri),Ae[Xt+2]=hn*hn}gn=Fe,Er(o,En,Fe)}function Qu(w,ae){let Ae=Ce,Fe=nt,ct=On&&ae&&ae.heightAt,fe=ae&&ae.hazardLevel!==null&&ae.hazardLevel!==void 0?ae.hazardLevel:-1/0,Ge=1/(1+(On?.5:.15)*w),De=0;for(let Ye=K-1;Ye>=0;Ye--){let Se=z[Ye],ft=Pt[Se]+w;Pt[Se]=ft;let dt=qt[Se];if(ft>=dt){g.free(Se),z[Ye]=z[--K];continue}let Et=(ce[Se]+Ot*w)*Ge,xe=(N[Se]+rn*w)*Ge,sn=(ne[Se]+Tn*w)*Ge,vn=ke[Se]+Et*w,Bn=Oe[Se]+xe*w,ri=We[Se]+sn*w,$t=nn[Se];if(ct){let vc=ae.heightAt(vn,ri)+$t*.4;Bn<vc&&(Bn=vc,xe<0&&(xe=-xe*.35),Et*=.6,sn*=.6,re[Se]*=.7,Dt[Se]*=.7,Qe[Se]*=.7)}if(Bn<fe){g.free(Se),z[Ye]=z[--K];continue}Se>=De&&(De=Se+1),ce[Se]=Et,N[Se]=xe,ne[Se]=sn,ke[Se]=vn,Oe[Se]=Bn,We[Se]=ri;let Xt=pe[Se],hn=_e[Se],Un=Xe[Se],_i=ue[Se],Xi=re[Se]*.5*w,qi=Dt[Se]*.5*w,Yi=Qe[Se]*.5*w,Ki=Xt+Xi*_i+qi*Un-Yi*hn,Gn=hn+qi*_i+Yi*Xt-Xi*Un,co=Un+Yi*_i+Xi*hn-qi*Xt,ji=_i-Xi*Xt-qi*hn-Yi*Un,ea=1/Math.sqrt(Ki*Ki+Gn*Gn+co*co+ji*ji);Xt=Ki*ea,hn=Gn*ea,Un=co*ea,_i=ji*ea,pe[Se]=Xt,_e[Se]=hn,Xe[Se]=Un,ue[Se]=_i;let sc=ft/dt,i0=sc>.75?(1-sc)*4:1,el=$t*i0,tl=el*Mn[Se],nl=el*Gt[Se],il=el*Ut[Se],lc=Xt+Xt,ol=hn+hn,hs=Un+Un,cc=Xt*lc,fc=Xt*ol,uc=Xt*hs,dc=hn*ol,pc=hn*hs,hc=Un*hs,mc=_i*lc,gc=_i*ol,_c=_i*hs,no=Se*16;Ae[no]=(1-(dc+hc))*tl,Ae[no+1]=(fc+_c)*tl,Ae[no+2]=(uc-gc)*tl,Ae[no+3]=0,Ae[no+4]=(fc-_c)*nl,Ae[no+5]=(1-(cc+hc))*nl,Ae[no+6]=(pc+mc)*nl,Ae[no+7]=0,Ae[no+8]=(uc+gc)*il,Ae[no+9]=(pc-mc)*il,Ae[no+10]=(1-(cc+dc))*il,Ae[no+11]=0,Ae[no+12]=vn,Ae[no+13]=Bn,Ae[no+14]=ri,Ae[no+15]=1;let Ec=ft<1.1?1-ft/1.1:0,rl=pn[Se]*Ec*Ec,al=Se*3;Fe[al]=on[Se]+rl*3.2,Fe[al+1]=Zt[Se]+rl*1.15,Fe[al+2]=an[Se]+rl*.3}ie=De,Er(g,K,De)}function $u(w){let ae=Wt,Ae=An,Fe=0;for(let ct=jn-1;ct>=0;ct--){let fe=Nn[ct],Ge=ye[fe]+w;if(ye[fe]=Ge,Ge<0){fe>=Fe&&(Fe=fe+1);continue}let De=he[fe];if(Ge>=De){P.free(fe),Nn[ct]=Nn[--jn];continue}fe>=Fe&&(Fe=fe+1);let Ye=Ge/De,Se=1-Ye,ft=1-Se*Se*Se,dt=we[fe]+(Be[fe]-we[fe])*ft,Et=fe*16;ae[Et]=Go[fe]*dt,ae[Et+1]=Zo[fe]*dt,ae[Et+2]=Ho[fe]*dt,ae[Et+3]=0,ae[Et+4]=_[fe]*dt,ae[Et+5]=V[fe]*dt,ae[Et+6]=q[fe]*dt,ae[Et+7]=0,ae[Et+8]=j[fe]*dt,ae[Et+9]=ee[fe]*dt,ae[Et+10]=oe[fe]*dt,ae[Et+11]=0,ae[Et+12]=Ao[fe],ae[Et+13]=pi[fe],ae[Et+14]=mo[fe],ae[Et+15]=1;let xe=Se*Se,sn=fe*3;Ae[sn]=St[fe]*xe,Ae[sn+1]=Nt[fe]*xe,Ae[sn+2]=Rt[fe]*xe}di=Fe,Er(P,jn,Fe)}function Er(w,ae,Ae){let Fe=w.mesh;Fe.count=Math.max(1,Ae),Fe.visible=ae>0,ae>0&&(w.dirtyM=!0,w.dirtyC=!0),w.dirtyM&&rf(Fe.instanceMatrix,Ae,16),w.dirtyC&&rf(Fe.instanceColor,Ae,3),w.commit()}function Ju(w){if(Qo<=0){Ve.visible=!1;return}if(Qo-=w,Qo<=0){Qo=0,Ve.visible=!1,p.value=0;return}ic()}function e0(w){let ae=1-Math.exp(-w*10);zo+=(Js-zo)*ae,zo<.002&&Js===0&&(zo=0),Eo+=(us-Eo)*ae,Eo<.002&&us===0&&(Eo=0),Vo*=Math.exp(-w*3.2),Vo<.004&&(Vo=0);let Ae=zo>0||Eo>0||Vo>0;if(je.visible=Ae,!Ae){xt.value=0,ot.value=0;return}Lt.value=Tt,ut.value=zo,He.value=Eo,kt.value=Vo,Ue.value=.82+.12*Math.sin(Tt*37)*Math.sin(Tt*23.7)+.1*ro(),xt.value+=w*(70+150*zo)/63,ot.value+=w*(30+1900*Eo*Eo)/430,Ie.value=3+9*zo,rt.value=.05+.05*zo,be.value=1.5+110*Eo*Eo,se.value=.035+.1*Eo}function t0(w){Fr=Math.max(0,Fr-w*1.25);let ae=Math.max(zo*.34,Eo*Eo*.26),Ae=Math.max(Fr,ae),Fe=Ae*Ae;if(Fe<=0){ps.set(0,0,0),ba.set(0,0,0),Ra.shakeRoll=0;return}let ct=Math.sin(Tt*23.1+.3)*.6+Math.sin(Tt*37.7+1.9)*.4,fe=Math.sin(Tt*26.3+4.1)*.6+Math.sin(Tt*41.9+.7)*.4,Ge=Math.sin(Tt*21.7+2.6)*.6+Math.sin(Tt*33.1+5.3)*.4,De=Math.sin(Tt*19.3+3.3)*.6+Math.sin(Tt*29.9+1.1)*.4,Ye=Math.sin(Tt*24.9+5.9)*.6+Math.sin(Tt*35.3+2.2)*.4;ps.set(ct*.7*Fe,fe*.7*Fe,Ge*.7*Fe),ba.set(De*.035*Fe,Ye*.035*Fe,ct*.07*Fe),Ra.shakeRoll=ba.z}function ac(){for(let w=0;w<Ke;w++)u.free(Ct[w]);for(let w=0;w<En;w++)o.free(Kt[w]);for(let w=0;w<K;w++)g.free(z[w]);for(let w=0;w<jn;w++)P.free(Nn[w]);Ke=En=K=jn=0,pt=gn=ie=di=0,Er(u,0,0),Er(o,0,0),Er(g,0,0),Er(P,0,0),Qo=0,Ve.visible=!1,p.value=0,Fr=0,ps.set(0,0,0),ba.set(0,0,0),Ra.shakeRoll=0,M.glow=M.smoke=M.debris=M.rings=0,M.shield=!1}function n0(){ac(),u.dispose(),o.dispose(),g.dispose(),P.dispose(),f.remove(Ve),a.remove(je),e.remove(f),Ve.geometry.dispose(),je.geometry.dispose(),r.dispose(),s.dispose(),d.dispose(),m.dispose(),l.dispose(),Pe.dispose(),ze.dispose(),gt.dispose()}let Ra={explosion:Sn,sparks:Yn,muzzle:gi,smoke:bn,debris:Wi,shockwave:_o,shieldHit:zu,engineGlow:Wu,reentry:Xu,hyperspace:qu,flash:Yu,shake:rc,shakeOffset:ps,shakeRoll:0,shakeRot:ba,update:Ku,clear:ac,dispose:n0,autoShake:!0,counts:M,get live(){return Ke+En+K+jn},get trauma(){return Fr},get reentryLevel(){return zo},get hyperspaceLevel(){return Eo},_meshes:[u.mesh,o.mesh,g.mesh,P.mesh,Ve,je]};return Ra}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ed=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,od=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,rd=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fd=`PhysicalMaterial material;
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
#endif`,ud=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dd=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,hd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Td=`#if defined( USE_POINTS_UV )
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
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`#ifdef USE_MORPHTARGETS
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
#endif`,Pd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Id=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hd=`#ifdef USE_NORMALMAP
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
#endif`,Od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$d=`float getShadowMask() {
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
}`,Jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
}`,Mp=`#define DISTANCE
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
}`,Sp=`#define DISTANCE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Cp=`#define LAMBERT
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
}`,Pp=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,Ip=`#define MATCAP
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
}`,Dp=`#define NORMAL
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
}`,Np=`#define NORMAL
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
}`,Up=`#define PHONG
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
}`,Hp=`#define PHONG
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
}`,Op=`#define STANDARD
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
}`,Fp=`#define STANDARD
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
}`,kp=`#define TOON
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
}`,Bp=`#define TOON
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
}`,Gp=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Wp=`uniform vec3 color;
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
}`,Xp=`uniform float rotation;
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
}`,qp=`uniform vec3 diffuse;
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
}`,xn={alphahash_fragment:h0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:E0,alphatest_pars_fragment:v0,aomap_fragment:x0,aomap_pars_fragment:M0,batching_pars_vertex:S0,batching_vertex:T0,begin_vertex:b0,beginnormal_vertex:R0,bsdfs:y0,iridescence_fragment:w0,bumpmap_pars_fragment:A0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:I0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:H0,common:O0,defaultnormal_vertex:F0,displacementmap_pars_vertex:k0,displacementmap_vertex:B0,emissivemap_fragment:G0,emissivemap_pars_fragment:z0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:rd,envmap_vertex:j0,fog_vertex:Z0,fog_pars_vertex:Q0,fog_fragment:$0,fog_pars_fragment:J0,gradientmap_pars_fragment:ed,lightmap_pars_fragment:td,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:od,lights_toon_fragment:ad,lights_toon_pars_fragment:sd,lights_phong_fragment:ld,lights_phong_pars_fragment:cd,lights_physical_fragment:fd,lights_physical_pars_fragment:ud,lights_fragment_begin:dd,lights_fragment_maps:pd,lights_fragment_end:hd,lightprobes_pars_fragment:md,logdepthbuf_fragment:gd,logdepthbuf_pars_fragment:_d,logdepthbuf_pars_vertex:Ed,logdepthbuf_vertex:vd,map_fragment:xd,map_pars_fragment:Md,map_particle_fragment:Sd,map_particle_pars_fragment:Td,metalnessmap_fragment:bd,metalnessmap_pars_fragment:Rd,morphinstance_vertex:yd,morphcolor_vertex:wd,morphnormal_vertex:Ad,morphtarget_pars_vertex:Cd,morphtarget_vertex:Pd,normal_fragment_begin:Ld,normal_fragment_maps:Id,normal_pars_fragment:Dd,normal_pars_vertex:Nd,normal_vertex:Ud,normalmap_pars_fragment:Hd,clearcoat_normal_fragment_begin:Od,clearcoat_normal_fragment_maps:Fd,clearcoat_pars_fragment:kd,iridescence_pars_fragment:Bd,opaque_fragment:Gd,packing:zd,premultiplied_alpha_fragment:Vd,project_vertex:Wd,dithering_fragment:Xd,dithering_pars_fragment:qd,roughnessmap_fragment:Yd,roughnessmap_pars_fragment:Kd,shadowmap_pars_fragment:jd,shadowmap_pars_vertex:Zd,shadowmap_vertex:Qd,shadowmask_pars_fragment:$d,skinbase_vertex:Jd,skinning_pars_vertex:ep,skinning_vertex:tp,skinnormal_vertex:np,specularmap_fragment:ip,specularmap_pars_fragment:op,tonemapping_fragment:rp,tonemapping_pars_fragment:ap,transmission_fragment:sp,transmission_pars_fragment:lp,uv_pars_fragment:cp,uv_pars_vertex:fp,uv_vertex:up,worldpos_vertex:dp,background_vert:pp,background_frag:hp,backgroundCube_vert:mp,backgroundCube_frag:gp,cube_vert:_p,cube_frag:Ep,depth_vert:vp,depth_frag:xp,distance_vert:Mp,distance_frag:Sp,equirect_vert:Tp,equirect_frag:bp,linedashed_vert:Rp,linedashed_frag:yp,meshbasic_vert:wp,meshbasic_frag:Ap,meshlambert_vert:Cp,meshlambert_frag:Pp,meshmatcap_vert:Lp,meshmatcap_frag:Ip,meshnormal_vert:Dp,meshnormal_frag:Np,meshphong_vert:Up,meshphong_frag:Hp,meshphysical_vert:Op,meshphysical_frag:Fp,meshtoon_vert:kp,meshtoon_frag:Bp,points_vert:Gp,points_frag:zp,shadow_vert:Vp,shadow_frag:Wp,sprite_vert:Xp,sprite_frag:qp},At={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new $o(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new $o(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},lf={basic:{uniforms:fo([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:xn.meshbasic_vert,fragmentShader:xn.meshbasic_frag},lambert:{uniforms:fo([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:xn.meshlambert_vert,fragmentShader:xn.meshlambert_frag},phong:{uniforms:fo([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xn.meshphong_vert,fragmentShader:xn.meshphong_frag},standard:{uniforms:fo([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xn.meshphysical_vert,fragmentShader:xn.meshphysical_frag},toon:{uniforms:fo([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new _t(0)}}]),vertexShader:xn.meshtoon_vert,fragmentShader:xn.meshtoon_frag},matcap:{uniforms:fo([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:xn.meshmatcap_vert,fragmentShader:xn.meshmatcap_frag},points:{uniforms:fo([At.points,At.fog]),vertexShader:xn.points_vert,fragmentShader:xn.points_frag},dashed:{uniforms:fo([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xn.linedashed_vert,fragmentShader:xn.linedashed_frag},depth:{uniforms:fo([At.common,At.displacementmap]),vertexShader:xn.depth_vert,fragmentShader:xn.depth_frag},normal:{uniforms:fo([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:xn.meshnormal_vert,fragmentShader:xn.meshnormal_frag},sprite:{uniforms:fo([At.sprite,At.fog]),vertexShader:xn.sprite_vert,fragmentShader:xn.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xn.background_vert,fragmentShader:xn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:xn.backgroundCube_vert,fragmentShader:xn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xn.cube_vert,fragmentShader:xn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xn.equirect_vert,fragmentShader:xn.equirect_frag},distance:{uniforms:fo([At.common,At.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xn.distance_vert,fragmentShader:xn.distance_frag},shadow:{uniforms:fo([At.lights,At.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:xn.shadow_vert,fragmentShader:xn.shadow_frag}};lf.physical={uniforms:fo([lf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new $o(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new $o},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new $o},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:xn.meshphysical_vert,fragmentShader:xn.meshphysical_frag};var Yp=new yn;Yp.set(-1,0,0,0,1,0,0,0,1);var XE={[ll]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[fl]:"CINEON_TONE_MAPPING",[wa]:"ACES_FILMIC_TONE_MAPPING",[dl]:"AGX_TONE_MAPPING",[pl]:"NEUTRAL_TONE_MAPPING",[ul]:"CUSTOM_TONE_MAPPING"};var qE=new Float32Array(16),YE=new Float32Array(9),KE=new Float32Array(4);var jE={[ll]:"Linear",[cl]:"Reinhard",[fl]:"Cineon",[wa]:"ACESFilmic",[dl]:"AgX",[pl]:"Neutral",[ul]:"Custom"};var ZE={[xc]:"SHADOWMAP_TYPE_PCF",[Mc]:"SHADOWMAP_TYPE_VSM"};var QE={[Rc]:"ENVMAP_MODE_REFRACTION"};var $E={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[Tc]:"ENVMAP_BLENDING_MIX",[bc]:"ENVMAP_BLENDING_ADD"};var Kp=new yn;Kp.set(-1,0,0,0,1,0,0,0,1);var JE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Ci(t,e=!1){let a=t[0].index!==null,c=new Set(Object.keys(t[0].attributes)),f=new Set(Object.keys(t[0].morphAttributes)),r={},s={},u=t[0].morphTargetsRelative,d=new Xo;d.morphTargetsRelative=u;let o=0;for(let m=0;m<t.length;++m){let g=t[m],l=0,P=0;if(a!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in g.attributes){if(!c.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(g.attributes[p]),l++}if(l!==c.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(u!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in g.morphAttributes){if(!f.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[p].length!==t[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(g.morphAttributes[p]),P++}if(P!==f.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(a)p=g.index.count;else if(g.attributes.position!==void 0)p=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;d.addGroup(o,p,m),o+=p}}if(a){let m=0,g=[];for(let l=0;l<t.length;++l){let P=t[l].index;for(let p=0;p<P.count;++p)g.push(P.getX(p)+m);m+=t[l].attributes.position.count}d.setIndex(g)}for(let m in r){let g=cf(r[m]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;d.setAttribute(m,g)}for(let m in s){let g=s[m][0].length;if(g!==0){d.morphAttributes=d.morphAttributes||{},d.morphAttributes[m]=[];for(let l=0;l<g;++l){let P=[];for(let I=0;I<s[m].length;++I)P.push(s[m][I][l]);let p=cf(P);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;d.morphAttributes[m].push(p)}}}return d}function cf(t){let e,a,c,f=-1,r=0;for(let o=0;o<t.length;++o){let m=t[o];if(e===void 0&&(e=m.array.constructor),e!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(a===void 0&&(a=m.itemSize),a!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(c===void 0&&(c=m.normalized),c!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(f===-1&&(f=m.gpuType),f!==m.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=m.count*a}let s=new e(r),u=new Mi(s,a,c),d=0;for(let o=0;o<t.length;++o){let m=t[o];if(m.isInterleavedBufferAttribute){let g=d/a;for(let l=0,P=m.count;l<P;l++)for(let p=0;p<a;p++){let I=m.getComponent(l,p);u.setComponent(l+g,p,I)}}else s.set(m.array,d);d+=m.count*a}return f!==void 0&&(u.gpuType=f),u}var bi=300,Ri=40,Ml=64,jp=14,Zp=2.4,Qp=.12,$p=.25,Jp=Math.cos(40*Math.PI/180),eh=.065,th=1400*1400,nh=1.6,ih=1.7,oh=.5;function qo(t,e,a,c){let f=t.index?t.toNonIndexed():t;for(let u of Object.keys(f.attributes))u!=="position"&&u!=="normal"&&f.deleteAttribute(u);f.attributes.normal||f.computeVertexNormals();let r=f.attributes.position.count,s=new Float32Array(r*3);for(let u=0;u<r;u++)s[u*3]=e,s[u*3+1]=a,s[u*3+2]=c;return f.setAttribute("color",new Mi(s,3)),f}function ff(t,e,a,c){let f=t.attributes.position,r=t.attributes.color;for(let s=0;s<f.count;s++){let u=Math.pow(1-Ft((f.getZ(s)-e)/(a-e),0,1),c);r.setXYZ(s,r.getX(s)*u,r.getY(s)*u,r.getZ(s)*u)}return t}var cr=(t,e)=>new $o(t,e);function rh(){let t=new Pa([cr(0,-.5),cr(.075,-.3),cr(.11,.25),cr(.06,.44),cr(0,.5)],6);t.rotateX(Math.PI/2);let e=new Pa([cr(0,-.62),cr(.22,-.2),cr(.3,.2),cr(0,.64)],6);return e.rotateX(Math.PI/2),Ci([qo(t,1.45,1.45,1.45),qo(e,.3,.3,.3)])}function ah(){let t=[],e=new fn(.15,.15,1.5,8);e.rotateX(Math.PI/2),t.push(qo(e,.86,.88,.92));let a=new Qi(.15,.46,8);a.rotateX(-Math.PI/2),a.translate(0,0,-.98),t.push(qo(a,.95,.35,.12));let c=new fn(.162,.162,.16,8);c.rotateX(Math.PI/2),c.translate(0,0,-.4),t.push(qo(c,.95,.35,.12));let f=new Yt(.62,.035,.34);f.translate(0,0,.58);let r=new Yt(.035,.62,.34);r.translate(0,0,.58),t.push(qo(f,.4,.42,.46),qo(r,.4,.42,.46));let s=new fn(.15,.11,.14,8);return s.rotateX(Math.PI/2),s.translate(0,0,.82),t.push(qo(s,.2,.2,.22)),Ci(t)}function sh(){let t=new Qi(.34,1,8,1,!0);t.rotateX(Math.PI/2),t.translate(0,0,.5);let e=new Qi(.15,.7,6,1,!0);e.rotateX(Math.PI/2),e.translate(0,0,.35);let a=new vo(.3,0);return a.translate(0,0,.04),Ci([ff(qo(t,.55,.55,.55),0,1,1.4),ff(qo(e,1.3,1.3,1.3),0,.7,1.1),qo(a,1.1,1.1,1.1)])}function uf(t){let e=t.scene,a={vertexColors:!0,transparent:!0,blending:ai,depthWrite:!1,fog:!1},c=new Ei(rh(),new Jo(a),bi,{colors:!0,parent:e,name:"bolts"}),f=new Ei(ah(),new La({vertexColors:!0,metalness:.35,roughness:.45}),Ri,{colors:!0,parent:e,name:"missiles"}),r=new Jo(Object.assign({side:Zi},a)),s=new Ei(sh(),r,Ri,{colors:!0,parent:e,name:"missileTails"}),u=new Float64Array(bi*3),d=new Float64Array(bi*3),o=new Float64Array(bi*3),m=new Float64Array(bi*3),g=new Float64Array(bi*4),l=new Float64Array(bi),P=new Float64Array(bi),p=new Float64Array(bi),I=new Float64Array(bi),H=new Float64Array(bi),J=new Float64Array(bi),G=new Float64Array(bi),ve=new Float64Array(bi),Pe=new Uint8Array(bi),gt=new Uint8Array(bi),Ve=new Uint8Array(bi),ut=new Int32Array(bi),He=0,kt=new Array(bi).fill(null),Lt=new Array(bi).fill(null),Ue=new Int32Array(bi),xt=0,ot=new Float64Array(Ri*3),Ie=new Float64Array(Ri*3),be=new Float64Array(Ri*3),rt=new Float64Array(Ri),se=new Float64Array(Ri),Te=new Float64Array(Ri),Je=new Float64Array(Ri),ze=new Float64Array(Ri),je=new Float64Array(Ri),U=new Float64Array(Ri),et=new Float64Array(Ri),st=new Float64Array(Ri),Ct=new Float64Array(Ri),Ke=new Int32Array(Ri),pt=new Uint8Array(Ri),un=new Uint8Array(Ri),zt=new Array(Ri).fill(null),Ht=new Array(Ri).fill(null),Bt=new Int32Array(Ri),bt=0,Vt=0,Mt=new Y,X=new Y,Q=new Y,Me=new Y,me=new Y,Ne=new Y,lt=new Y,tt=new Y,y=new Rn,T={x:0,y:0,z:0},R={x:0,y:0,z:0},B={x:0,y:0,z:0},$={dist:0,point:new Y,normal:new Y,ref:null},Re=new Y,qe=new Y(0,0,1),ht=new Y(0,0,-1),vt=new Array(Ml).fill(null),Ze=new Float64Array(Ml),at={},Le=new _t(.35,2.4,3.2),O=new _t(3.4,.55,.45),Jt=[new _t(.7,2.3,3),new _t(1.7,1.6,3.6),new _t(3,1,.45)],Kt=new _t(3.2,1.6,.6),En=new _t(3.3,.8,.4),gn=new _t(3.1,1.9,.85),kn=new _t(3.4,.65,.35),qn=new _t(1,1,1),Pn=new _t(1,.55,.5),Ln=0,i=0,E=0;function L(K,ie,ke,Oe){let We=ie.x-K.x,ce=ie.y-K.y,N=ie.z-K.z,ne=Math.sqrt(We*We+ce*ce+N*N);if(ne<1e-9)return 0;let pe=ke.x-K.x,_e=ke.y-K.y,Xe=ke.z-K.z,ue=(pe*We+_e*ce+Xe*N)/ne,re=pe*pe+_e*_e+Xe*Xe-Oe*Oe;if(re<=0)return 0;let Dt=ue*ue-re,Qe=Dt>0?ue-Math.sqrt(Dt):ue;return Qe<0?0:Qe>ne?ne:Qe}function k(K,ie,ke,Oe,We,ce,N,ne){let pe=K*Oe+ie*We+ke*ce,_e=Math.cos(N);if(pe>=_e)return ne.set(Oe,We,ce);let Xe=Oe-K*pe,ue=We-ie*pe,re=ce-ke*pe,Dt=Math.sqrt(Xe*Xe+ue*ue+re*re);Dt<1e-6&&(Math.abs(ie)<.9?(Xe=-ke,ue=0,re=K):(Xe=0,ue=ke,re=-ie),Dt=Math.sqrt(Xe*Xe+ue*ue+re*re)||1);let Qe=Math.sin(N);return ne.set(K*_e+Xe/Dt*Qe,ie*_e+ue/Dt*Qe,ke*_e+re/Dt*Qe)}function Z(K){let ie=K*3,ke=K*4,Oe=Math.min(H[K],J[K]*P[K]+.9),We=.5*Oe/(J[K]||1);Mt.set(u[ie]-m[ie]*We,u[ie+1]-m[ie+1]*We,u[ie+2]-m[ie+2]*We),y.set(g[ke],g[ke+1],g[ke+2],g[ke+3]),Me.set(I[K],I[K],Oe),c.setTransform(K,Mt,y,Me)}function te(K,ie,ke,Oe){Q.set(ie,ke,Oe),y.setFromUnitVectors(qe,Q);let We=K*4;g[We]=y.x,g[We+1]=y.y,g[We+2]=y.z,g[We+3]=y.w}function b(K){let ie=Ue[K];if(c.free(ie),kt[ie]=null,Lt[ie]=null,Pe[ie]===0&&G[ie]>0){for(let ke=0;ke<He;ke++)if(ut[ke]===ie){ut[ke]=ut[--He];break}}Ve[ie]=0,G[ie]=0,Ue[K]=Ue[--xt]}function D(K){let ie=K*3;Q.set(be[ie],be[ie+1],be[ie+2]),y.setFromUnitVectors(ht,Q),Mt.set(ot[ie],ot[ie+1],ot[ie+2]),f.setTransform(K,Mt,y,1);let ke=.85+.3*Math.abs(Math.sin(je[K]*61+K*1.7)),Oe=(1.6+1.6*Ft(rt[K]/300,0,1))*ke;Mt.set(ot[ie]-be[ie]*.9,ot[ie+1]-be[ie+1]*.9,ot[ie+2]-be[ie+2]*.9),Me.set(1,1,Oe),s.setTransform(Ke[K],Mt,y,Me)}function W(K){let ie=Bt[K];f.free(ie),s.free(Ke[ie]),zt[ie]=null,Ht[ie]=null,Bt[K]=Bt[--bt]}function A(K,ie,ke,Oe){if(!ie||!ke)return-1;Oe=Oe||at;let We=K==="player",ce=c.alloc();if(ce<0){let re=-1,Dt=1/0;for(let Qe=0;Qe<xt;Qe++){let Pt=Ue[Qe];l[Pt]<Dt&&(Dt=l[Pt],re=Pt)}if(re<0)return-1;if(ce=re,Pe[ce]===0&&G[ce]>0){for(let Qe=0;Qe<He;Qe++)if(ut[Qe]===ce){ut[Qe]=ut[--He];break}}}else Ue[xt++]=ce;let N=ke.x,ne=ke.y,pe=ke.z,_e=Math.sqrt(N*N+ne*ne+pe*pe);_e<1e-9?(N=0,ne=0,pe=-1):(N/=_e,ne/=_e,pe/=_e);let Xe=Oe.speed>0?Oe.speed:We?450:280,ue=ce*3;return u[ue]=d[ue]=o[ue]=ie.x,u[ue+1]=d[ue+1]=o[ue+1]=ie.y,u[ue+2]=d[ue+2]=o[ue+2]=ie.z,m[ue]=N*Xe,m[ue+1]=ne*Xe,m[ue+2]=pe*Xe,J[ce]=Xe,l[ce]=Oe.life>0?Oe.life:We?1.7:2.6,P[ce]=0,ve[ce]=0,p[ce]=Oe.damage!=null?Oe.damage:We?10:8,I[ce]=Oe.size>0?Oe.size:1,H[ce]=Ft(Xe*.011,1.4,6.5)*(.7+.3*I[ce]),G[ce]=Oe.homing>0?Math.min(1,Oe.homing):0,Lt[ce]=G[ce]>0&&Oe.target?Oe.target:null,kt[ce]=K||null,Pe[ce]=We?1:0,gt[ce]=We?I[ce]>1.2?1:0:2,Ve[ce]=0,!We&&G[ce]>0&&(ut[He++]=ce),c.setColor(ce,Oe.color||(We?Le:O)),ce>=c.mesh.count&&(c.mesh.count=ce+1),te(ce,N,ne,pe),Z(ce),ce}function le(K,ie,ke,Oe,We){if(!ie||!ke)return-1;We=We||at;let ce=f.alloc();if(ce<0)return-1;let N=s.alloc();if(N<0)return f.free(ce),-1;let ne=K==="player",pe=ke.x,_e=ke.y,Xe=ke.z,ue=Math.sqrt(pe*pe+_e*_e+Xe*Xe);ue<1e-9?(pe=0,_e=0,Xe=-1):(pe/=ue,_e/=ue,Xe/=ue);let re=ce*3;return ot[re]=Ie[re]=ie.x,ot[re+1]=Ie[re+1]=ie.y,ot[re+2]=Ie[re+2]=ie.z,be[re]=pe,be[re+1]=_e,be[re+2]=Xe,rt[ce]=We.speed>0?We.speed:ne?120:90,se[ce]=We.maxSpeed>0?We.maxSpeed:ne?330:230,Te[ce]=We.accel>0?We.accel:280,Je[ce]=We.turnRate>0?We.turnRate:ne?3.3:1.9,ze[ce]=We.life>0?We.life:ne?4.5:6,U[ce]=We.damage!=null?We.damage:ne?60:22,et[ce]=We.splash>0?We.splash:ne?16:10,je[ce]=0,st[ce]=0,Ct[ce]=0,zt[ce]=K||null,Ht[ce]=Oe&&Oe.position?Oe:null,un[ce]=Ht[ce]?1:0,pt[ce]=ne?1:0,Ke[ce]=N,f.setColor(ce,ne?qn:Pn),s.setColor(N,We.color||(ne?gn:kn)),Bt[bt++]=ce,ce>=f.mesh.count&&(f.mesh.count=ce+1),N>=s.mesh.count&&(s.mesh.count=N+1),D(ce),t.audio&&t.audio.play("missile"),ce}function de(K,ie,ke,Oe,We,ce,N){let ne=N.world,pe=N.fx,_e=N.enemies,Xe=N.player,ue=U[K],re=et[K],Dt=pt[K]===1;if(tt.set(ie,ke,Oe),pe&&pe.explosion&&pe.explosion(tt,Dt?1.15:1,Dt?Kt:En),i<=0&&N.audio&&(N.audio.play("explosionS"),i=.05),Dt){ce!=null&&ne&&ne.hitObstacle&&ne.hitObstacle(ce,ue,tt);let Qe=_e&&_e.list,Pt=0;if(Qe)for(let qt=0;qt<Qe.length&&Pt<Ml;qt++){let nn=Qe[qt];if(!nn||nn.alive===!1||!nn.position)continue;if(nn===We){vt[Pt]=nn,Ze[Pt++]=ue;continue}let Mn=nn.position.x-ie,Gt=nn.position.y-ke,Ut=nn.position.z-Oe,on=Math.sqrt(Mn*Mn+Gt*Gt+Ut*Ut)-(nn.radius||2);on<re&&(vt[Pt]=nn,Ze[Pt++]=ue*.6*(1-Math.max(0,on)/re))}for(let qt=0;qt<Pt;qt++)_e.damage&&_e.damage(vt[qt],Ze[qt],tt,"player"),vt[qt]=null}else if(Xe&&Xe.alive!==!1&&Xe.position&&Xe.damage)if(We===Xe)Xe.damage(ue,tt,zt[K]);else{let Qe=Xe.position.x-ie,Pt=Xe.position.y-ke,qt=Xe.position.z-Oe,nn=Math.sqrt(Qe*Qe+Pt*Pt+qt*qt)-(Xe.radius||2.6);nn<re&&Xe.damage(ue*.6*(1-Math.max(0,nn)/re),tt,zt[K])}}function Ce(K,ie){if(ie=ie||t,!(K>0))return;E++,Ln-=K,i-=K;let ke=ie.world,Oe=ie.player,We=ie.enemies,ce=ie.fx,N=We&&We.list,ne=!!(ke&&ke.raycast),pe=!!(Oe&&Oe.alive!==!1&&Oe.position),_e=ie.camera?ie.camera.position:null;for(let Xe=0;Xe<xt;){let ue=Ue[Xe],re=ue*3;if(Ve[ue]){b(Xe);continue}if(l[ue]-=K,P[ue]+=K,G[ue]>0){let Gt=Lt[ue];if(Gt&&Gt.alive!==!1&&Gt.position){let Ut=J[ue],on=m[re]/Ut,Zt=m[re+1]/Ut,an=m[re+2]/Ut,pn=Gt.position.x-u[re],Wt=Gt.position.y-u[re+1],An=Gt.position.z-u[re+2],Nn=Math.sqrt(pn*pn+Wt*Wt+An*An);Nn>.001&&(pn/=Nn,Wt/=Nn,An/=Nn,on*pn+Zt*Wt+an*An<.2?Lt[ue]=null:(k(on,Zt,an,pn,Wt,An,G[ue]*Zp*K,Q),m[re]=Q.x*Ut,m[re+1]=Q.y*Ut,m[re+2]=Q.z*Ut,te(ue,Q.x,Q.y,Q.z)))}else Lt[ue]=null}d[re]=u[re],d[re+1]=u[re+1],d[re+2]=u[re+2],u[re]+=m[re]*K,u[re+1]+=m[re+1]*K,u[re+2]+=m[re+2]*K,ve[ue]+=J[ue]*K,T.x=d[re],T.y=d[re+1],T.z=d[re+2],R.x=u[re],R.y=u[re+1],R.z=u[re+2];let Dt=.35*I[ue],Qe=0,Pt=1/0,qt=null,nn=-1;if(Pe[ue]===1){if(N)for(let Gt=0;Gt<N.length;Gt++){let Ut=N[Gt];if(!Ut||Ut.alive===!1||!Ut.position)continue;let on=(Ut.radius||2)+Dt;if(zr(T,R,Ut.position)<=on*on){let Zt=L(T,R,Ut.position,on);Zt<Pt&&(Pt=Zt,qt=Ut,Qe=1)}}for(let Gt=0;Gt<bt;Gt++){let Ut=Bt[Gt];if(pt[Ut]===1)continue;B.x=ot[Ut*3],B.y=ot[Ut*3+1],B.z=ot[Ut*3+2];let on=ih+Dt;if(zr(T,R,B)<=on*on){let Zt=L(T,R,B,on);Zt<Pt&&(Pt=Zt,nn=Ut,qt=null,Qe=4)}}for(let Gt=0;Gt<He;Gt++){let Ut=ut[Gt];if(Ve[Ut])continue;B.x=u[Ut*3],B.y=u[Ut*3+1],B.z=u[Ut*3+2];let on=I[Ut]*oh+Dt;if(zr(T,R,B)<=on*on){let Zt=L(T,R,B,on);Zt<Pt&&(Pt=Zt,nn=Ut,qt=null,Qe=5)}}}else if(pe){let Gt=(Oe.radius||2.6)+Dt;zr(T,R,Oe.position)<=Gt*Gt&&(Pt=L(T,R,Oe.position,Gt),Qe=2)}let Mn=l[ue]<=0;if(ne&&(Qe!==0||Mn||ve[ue]>=jp)){let Gt=o[re],Ut=o[re+1],on=o[re+2],Zt=R.x-Gt,an=R.y-Ut,pn=R.z-on,Wt=Math.sqrt(Zt*Zt+an*an+pn*pn);if(Wt>1e-6&&(X.set(Gt,Ut,on),Q.set(Zt/Wt,an/Wt,pn/Wt),$.ref=null,ke.raycast(X,Q,Wt,$))){let An=!0;if(Qe!==0){let Nn=J[ue]*K||1,jn=T.x+(R.x-T.x)*Pt/Nn-Gt,di=T.y+(R.y-T.y)*Pt/Nn-Ut,Ao=T.z+(R.z-T.z)*Pt/Nn-on;An=$.dist*$.dist<jn*jn+di*di+Ao*Ao}An&&(Qe=3)}o[re]=R.x,o[re+1]=R.y,o[re+2]=R.z,ve[ue]=0}if(Qe!==0){let Gt=Jt[gt[ue]];if(Qe===3)Pe[ue]===1&&$.ref!=null&&ke.hitObstacle&&ke.hitObstacle($.ref,p[ue],$.point),ce&&ce.sparks&&ce.sparks($.point,$.normal,Gt,4);else{let Ut=Math.sqrt((R.x-T.x)**2+(R.y-T.y)**2+(R.z-T.z)**2)||1,on=Pt/Ut;if(Ne.set(T.x+(R.x-T.x)*on,T.y+(R.y-T.y)*on,T.z+(R.z-T.z)*on),Qe===1)me.subVectors(Ne,qt.position),me.lengthSq()<1e-8&&me.set(-m[re],-m[re+1],-m[re+2]),me.normalize(),We.damage&&We.damage(qt,p[ue],Ne,"player"),ce&&ce.sparks&&ce.sparks(Ne,me,Gt,5),Ln<=0&&ie.audio&&(ie.audio.play("hit"),Ln=.06);else if(Qe===2){let Zt=kt[ue];Zt&&Zt.position?X.copy(Zt.position):X.set(R.x-m[re]*.5,R.y-m[re+1]*.5,R.z-m[re+2]*.5),Oe.damage&&Oe.damage(p[ue],X,Zt)}else if(Qe===5)Ve[nn]=1,c.hide(nn),tt.set(u[nn*3],u[nn*3+1],u[nn*3+2]),ce&&ce.sparks&&ce.sparks(tt,null,Jt[2],10),Ln<=0&&ie.audio&&(ie.audio.play("hit"),Ln=.06);else if(Qe===4){for(let Zt=0;Zt<bt;Zt++)if(Bt[Zt]===nn){ce&&ce.explosion&&(tt.set(ot[nn*3],ot[nn*3+1],ot[nn*3+2]),ce.explosion(tt,.6,En)),i<=0&&ie.audio&&(ie.audio.play("explosionS"),i=.05),W(Zt);break}}}b(Xe);continue}if(Mn){b(Xe);continue}Z(ue),Xe++}Vt=0;for(let Xe=0;Xe<bt;){let ue=Bt[Xe],re=ue*3,Dt=pt[ue]===1;je[ue]+=K,ze[ue]-=K;let Qe=Ht[ue];if(Qe&&(Qe.alive===!1||!Qe.position)&&(Qe=Ht[ue]=null),!Qe&&un[ue]&&(Ct[ue]-=K,Ct[ue]<=0)){if(Ct[ue]=$p,Dt){if(We&&We.nearestInCone){X.set(ot[re],ot[re+1],ot[re+2]),Q.set(be[re],be[re+1],be[re+2]);let an=We.nearestInCone(X,Q,Jp,900);Qe=an&&an.alive!==!1?an:null}}else pe&&(Qe=Oe);Ht[ue]=Qe}if(Qe&&!Dt&&Qe===Oe&&Vt++,Qe&&je[ue]>Qp){X.set(ot[re],ot[re+1],ot[re+2]),lr(X,Qe.position,Qe.velocity||Re,Math.max(60,rt[ue]),lt);let an=lt.x-X.x,pn=lt.y-X.y,Wt=lt.z-X.z,An=Math.sqrt(an*an+pn*pn+Wt*Wt);if(An>.001){an/=An,pn/=An,Wt/=An,k(be[re],be[re+1],be[re+2],an,pn,Wt,Je[ue]*K,Q);let Nn=Math.sqrt(Q.x*Q.x+Q.y*Q.y+Q.z*Q.z)||1;be[re]=Q.x/Nn,be[re+1]=Q.y/Nn,be[re+2]=Q.z/Nn}}rt[ue]=Math.min(se[ue],rt[ue]+Te[ue]*K);let Pt=rt[ue]*K;Ie[re]=ot[re],Ie[re+1]=ot[re+1],Ie[re+2]=ot[re+2],ot[re]+=be[re]*Pt,ot[re+1]+=be[re+1]*Pt,ot[re+2]+=be[re+2]*Pt,T.x=Ie[re],T.y=Ie[re+1],T.z=Ie[re+2],R.x=ot[re],R.y=ot[re+1],R.z=ot[re+2];let qt=!1,nn=null,Mn=1/0,Gt=null;if(Dt){if(N)for(let an=0;an<N.length;an++){let pn=N[an];if(!pn||pn.alive===!1||!pn.position)continue;let Wt=(pn.radius||2)+nh;if(zr(T,R,pn.position)<=Wt*Wt){let An=L(T,R,pn.position,Wt);An<Mn&&(Mn=An,nn=pn,qt=!0)}}}else if(pe){let an=(Oe.radius||2.6)+1.2;zr(T,R,Oe.position)<=an*an&&(Mn=L(T,R,Oe.position,an),nn=Oe,qt=!0)}let Ut=0,on=0,Zt=0;if(qt){let an=Pt>1e-9?Mn/Pt:0;Ut=T.x+(R.x-T.x)*an,on=T.y+(R.y-T.y)*an,Zt=T.z+(R.z-T.z)*an}if(ne&&Pt>1e-6&&(X.set(T.x,T.y,T.z),Q.set(be[re],be[re+1],be[re+2]),$.ref=null,ke.raycast(X,Q,Pt+.6,$)&&(!qt||$.dist<Mn)&&(qt=!0,nn=null,Gt=$.ref,Ut=$.point.x,on=$.point.y,Zt=$.point.z)),!qt&&ze[ue]<=0&&(qt=!0,Ut=R.x,on=R.y,Zt=R.z),qt){de(ue,Ut,on,Zt,nn,Gt,ie),W(Xe);continue}if(st[ue]-=K,st[ue]<=0&&(st[ue]=eh,ce&&ce.smoke)){let an=!0;if(_e){let pn=_e.x-R.x,Wt=_e.y-R.y,An=_e.z-R.z;an=pn*pn+Wt*Wt+An*An<th}an&&(Mt.set(R.x-be[re]*1.3,R.y-be[re+1]*1.3,R.z-be[re+2]*1.3),ce.smoke(Mt,.55))}D(ue),Xe++}nt(),c.commit(),f.commit(),s.commit()}function nt(){let K=-1,ie=-1,ke=-1;for(let Oe=0;Oe<xt;Oe++)Ue[Oe]>K&&(K=Ue[Oe]);for(let Oe=0;Oe<bt;Oe++){let We=Bt[Oe];We>ie&&(ie=We),Ke[We]>ke&&(ke=Ke[We])}c.mesh.count=K+1,f.mesh.count=ie+1,s.mesh.count=ke+1}function z(){for(let K=0;K<xt;K++){let ie=Ue[K];kt[ie]=null,Lt[ie]=null}for(let K=0;K<bt;K++){let ie=Bt[K];zt[ie]=null,Ht[ie]=null}xt=0,bt=0,He=0,Vt=0,Ve.fill(0),G.fill(0),c.clear(),f.clear(),s.clear(),nt(),c.commit(),f.commit(),s.commit()}return nt(),{fireBolt:A,fireMissile:le,update:Ce,clear:z,get count(){return xt+bt},get boltCount(){return xt},get missileCount(){return bt},get incoming(){return Vt},meshes:[c.mesh,f.mesh,s.mesh],dispose(){c.dispose(),f.dispose(),s.dispose()}}}var Sf=Object.freeze({}),Ya=new Y,Sl=new Y,nr=new Y(0,1,0),lh=new Y(0,0,1),Tl=new _t(1,1,1),bl=new _t(5,.42,.5),df=new _t(5,1.65,.3),pf=new _t(5,.9,.25),ch=new _t(1,.31,.85),fh=new _t(.32,.27,.24),uh=new _t(1,.6,.3),sa=0,Rl=1,hf=2,yl=3,za=4,qr={drone:{radius:1.6,hp:14,score:50,credits:4,drop:.06,fx:.7,debris:4,big:!1,kind:"air",cruise:56,dash:92,turn:2.7,accel:1.6,sep:9,minAlt:15,bankK:0,spin:2.4,contact:16},fighter:{radius:2.8,hp:32,score:100,credits:10,drop:.14,fx:1,debris:6,big:!1,kind:"air",cruise:74,dash:108,turn:1.75,accel:1.1,sep:24,minAlt:15,bankK:.55,spin:0,contact:8,gun:{speed:290,damage:5,life:1.9,size:1,color:bl,cooldown:2.1,burst:3,gap:.11,range:440,inacc:.055,cone:.3}},gunship:{radius:7,hp:160,score:260,credits:26,drop:.45,fx:2.2,debris:12,big:!0,kind:"air",cruise:30,dash:46,turn:.7,accel:.7,sep:40,minAlt:22,bankK:.25,spin:0,contact:14,gun:{speed:260,damage:6,life:2.4,size:1.4,color:df,cooldown:2.9,spread:5,fan:.11,range:540,inacc:.035,cone:.45}},tank:{radius:3.5,hp:95,score:160,credits:16,drop:.35,fx:1.6,debris:8,big:!0,kind:"ground",cruise:13,dash:18,turn:.9,hover:1.75,contact:10,gun:{speed:270,damage:11,life:2.1,size:1.7,color:df,cooldown:2.7,range:480,inacc:.03,aimTurn:1.3}},turret:{radius:3.5,hp:75,score:120,credits:12,drop:.25,fx:1.4,debris:6,big:!1,kind:"static",ground:2.5,contact:0,gun:{speed:300,damage:6,life:2.2,size:1.1,color:bl,cooldown:1.8,burst:2,gap:.17,range:640,inacc:.045,aimTurn:1.6}},generator:{radius:5,hp:260,score:500,credits:50,drop:1,fx:2.6,debris:10,big:!0,kind:"static",ground:5,contact:0,objective:!0},carrier:{radius:30,hp:2e3,score:3e3,credits:250,drop:1,fx:6,debris:26,big:!0,kind:"air",cruise:15,dash:22,turn:.12,accel:.25,sep:0,minAlt:60,bankK:0,spin:0,contact:20,gun:{speed:300,damage:7,life:3.2,size:1.4,color:bl,cooldown:1.5,range:950,inacc:.06,aimTurn:1.1}}};for(let t in qr){let e=qr[t].gun;e&&(e.cosCone=Math.cos(e.cone||.3),e.cosWide=Math.cos((e.cone||.3)*1.7))}var Is=[[5.2,5.5,-12,1],[-5.2,5.5,-12,1],[5.2,5.5,17,1],[-5.2,5.5,17,1],[3,-6.2,-6,-1],[-3,-6.2,-6,-1]],mf=1.3,dh=6.2,wl=[0,.65,.4],ph=.2,gf=[0,.7,-.7,1.4,-1.4,2.2,-2.2],Ji=[.085,.088,.1],so=[.14,.135,.14],yo=[.035,.035,.04],Yr=[.32,.04,.05],tn=[0,0,0],bo=[4.2,.32,.42],or=[4.2,1.35,.2],Va=[4,.32,2.9],Ro=[.6,.08,.1],fr=[.6,.25,.05],Wa=[.6,.08,.45],ir=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],hh=new Bi,As=new Rn,mh=new Po,_f=new Y,Cs=new Y,gh=new Y;function mt(t,e,a,c,f=Sf){let r=e.index!==null?e.toNonIndexed():e;r!==e&&e.dispose();let s=Object.keys(r.attributes);for(let l=0;l<s.length;l++)s[l]!=="position"&&s[l]!=="normal"&&r.deleteAttribute(s[l]);f.dir?As.setFromUnitVectors(nr,gh.set(f.dir[0],f.dir[1],f.dir[2]).normalize()):f.r?As.setFromEuler(mh.set(f.r[0],f.r[1],f.r[2])):As.identity();let u=f.p||[0,0,0];_f.set(u[0],u[1],u[2]);let d=f.s;typeof d=="number"?Cs.set(d,d,d):d?Cs.set(d[0],d[1],d[2]):Cs.set(1,1,1),r.applyMatrix4(hh.compose(_f,As,Cs));let o=r.attributes.position.count,m=new Float32Array(o*3),g=new Float32Array(o*3);for(let l=0;l<o*3;l+=3)m[l]=a[0],m[l+1]=a[1],m[l+2]=a[2],g[l]=c[0],g[l+1]=c[1],g[l+2]=c[2];r.setAttribute("color",new Mi(m,3)),r.setAttribute("glow",new Mi(g,3)),t.push(r)}function ur(t){let e=Ci(t,!1);for(let a=0;a<t.length;a++)t[a].dispose();return e.computeBoundingSphere(),e}var Ll=Math.PI,vi=Math.PI/2;function _h(){let t=[];mt(t,new vo(.8,0),Ji,tn);let e=[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[-1,1,1],[-1,1,-1],[-1,-1,1],[-1,-1,-1],[0,1,0],[0,-1,0]];for(let a=0;a<e.length;a++){let c=new Y(e[a][0],e[a][1],e[a][2]).normalize();mt(t,new Qi(.17,.95,4),Yr,[.45,.04,.05],{p:[c.x*1.15,c.y*1.15,c.z*1.15],dir:[c.x,c.y,c.z]})}return mt(t,new sr(.34,0),Ro,bo,{p:[0,0,-.8]}),mt(t,new $i(1.02,.06,3,16),so,ir(or,.55),{r:[vi,0,0]}),ur(t)}function Eh(){let t=[];mt(t,new fn(.5,.34,3.4,6),Ji,tn,{p:[0,0,.3],r:[vi,0,0]}),mt(t,new Qi(.34,1.6,6),so,tn,{p:[0,0,-2.2],r:[-vi,0,0]}),mt(t,new xo(.3,6,4),yo,[.5,.06,.08],{p:[0,.3,-.9],s:[1,.75,2.3]});for(let e=-1;e<=1;e+=2)mt(t,new Yt(2.7,.08,.95),Ji,tn,{p:[e*1.55,-.05,.6],r:[0,e*.42,-e*.05]}),mt(t,new Yt(1,.1,.35),Yr,tn,{p:[e*1.25,-.03,.62],r:[0,e*.42,-e*.05]}),mt(t,new Yt(.16,.14,.8),Ro,bo,{p:[e*2.76,-.12,.05],r:[0,e*.42,0]}),mt(t,new Yt(.07,.85,.75),so,tn,{p:[e*.32,.5,1.55],r:[0,0,-e*.38]}),mt(t,new Yt(.26,.32,.9),yo,tn,{p:[e*.47,-.05,-.2]});return mt(t,new fn(.42,.36,.4,8),yo,tn,{p:[0,0,2.15],r:[vi,0,0]}),mt(t,new fn(.3,.3,.06,8),fr,or,{p:[0,0,2.36],r:[vi,0,0]}),ur(t)}function vh(){let t=[];mt(t,new Yt(5.2,3,9),Ji,tn,{p:[0,0,1]}),mt(t,new Yt(4.6,1.9,3.4),so,tn,{p:[0,-.55,-5]}),mt(t,new Yt(4.2,.8,3.8),Ji,tn,{p:[0,.75,-4.6],r:[-.32,0,0]}),mt(t,new Qi(1,1.8,6),yo,tn,{p:[0,-.5,-7.6],r:[-vi,0,0]}),mt(t,new sr(.3,0),Ro,bo,{p:[0,-.5,-8.5]});for(let e=-1;e<=1;e+=2)mt(t,new Yt(1.5,1.7,7),so,tn,{p:[e*3.35,-.5,-.5]}),mt(t,new fn(.22,.26,3,6),yo,tn,{p:[e*3.35,-.6,-5.4],r:[-vi,0,0]}),mt(t,new fn(.3,.3,.3,6),fr,or,{p:[e*3.35,-.6,-7],r:[-vi,0,0]}),mt(t,new Yt(.08,.22,6),Ro,bo,{p:[e*2.64,.7,1]}),mt(t,new fn(.8,.95,1.4,8),yo,tn,{p:[e*1.6,-.1,6.1],r:[vi,0,0]}),mt(t,new fn(.62,.62,.08,8),fr,or,{p:[e*1.6,-.1,6.82],r:[vi,0,0]});return mt(t,new Yt(2.2,1.2,3),so,tn,{p:[0,2.1,2.6]}),mt(t,new Yt(1.9,.26,.1),Ro,bo,{p:[0,2.2,1.06]}),mt(t,new Yt(4,.3,4.6),Yr,tn,{p:[0,1.62,-.6]}),mt(t,new Yt(3,.9,2),Ji,tn,{p:[0,-1.9,1.5]}),ur(t)}function xh(){let t=[];mt(t,new Yt(4,1.3,6.2),Ji,tn,{p:[0,.05,.1]}),mt(t,new Yt(3.9,.9,1.5),so,tn,{p:[0,-.1,-3.35],r:[.55,0,0]}),mt(t,new Yt(4.5,.55,6),yo,tn,{p:[0,-.8,.1]}),mt(t,new Yt(3.9,.06,5.4),fr,ir(or,.8),{p:[0,-1.1,.1]});for(let e=-1;e<=1;e+=2)mt(t,new Yt(.06,.16,2.4),Ro,bo,{p:[e*2.27,-.78,-.8]});return mt(t,new Yt(3,.8,.6),yo,tn,{p:[0,.2,3.45]}),mt(t,new Yt(2.4,.28,.06),fr,or,{p:[0,.2,3.78]}),mt(t,new Yt(1.1,.35,1),so,tn,{p:[-1.2,.85,2.2]}),ur(t)}function Mh(){let t=[];return mt(t,new fn(1.15,1.45,.85,8),so,tn,{p:[0,.42,.25]}),mt(t,new Yt(.95,.6,.7),Ji,tn,{p:[0,.45,-1.15]}),mt(t,new fn(.14,.17,3.4,8),yo,tn,{p:[0,.45,-2.95],r:[-vi,0,0]}),mt(t,new fn(.24,.24,.36,8),fr,ir(or,.6),{p:[0,.45,-4.7],r:[-vi,0,0]}),mt(t,new Yt(.34,.22,.34),Ro,bo,{p:[.62,.95,.45]}),mt(t,new Yt(1.6,.12,.5),Yr,tn,{p:[0,.86,.6]}),ur(t)}function Sh(){let t=[];mt(t,new fn(2.4,3,1,8),so,tn,{p:[0,-2,0]}),mt(t,new fn(1,1.35,1.9,8),Ji,tn,{p:[0,-.75,0]}),mt(t,new $i(2.5,.09,3,16),fr,ir(or,.55),{p:[0,-1.48,0],r:[vi,0,0]});for(let e=0;e<4;e++){let a=e*vi+Ll/4;mt(t,new Yt(.5,1.1,.5),Ji,tn,{p:[Math.cos(a)*1.75,-1.25,Math.sin(a)*1.75],r:[0,-a,0]})}return ur(t)}function Th(){let t=[];mt(t,new Yt(2.4,1.4,2.5),Ji,tn,{p:[0,.55,.25]}),mt(t,new Yt(1.7,.45,1.8),so,tn,{p:[0,1.45,.35]});for(let e=-1;e<=1;e+=2)mt(t,new fn(.14,.17,3,6),yo,tn,{p:[e*.55,.5,-2.45],r:[-vi,0,0]}),mt(t,new fn(.21,.21,.3,6),Ro,bo,{p:[e*.55,.5,-4.05],r:[-vi,0,0]});return mt(t,new Yt(.8,.22,.08),Ro,bo,{p:[0,.9,-1.02]}),mt(t,new Yt(2.45,.2,.6),Yr,tn,{p:[0,.2,.9]}),ur(t)}function bh(){let t=[];mt(t,new fn(3.3,4,1.4,8),Ji,tn,{p:[0,-4.3,0]}),mt(t,new $i(3.45,.1,3,20),Wa,ir(Va,.5),{p:[0,-3.55,0],r:[vi,0,0]});for(let e=0;e<4;e++){let a=Ll/4+e*vi;mt(t,new Yt(.55,8.2,.55),so,tn,{p:[Math.cos(a)*1.95,.45,Math.sin(a)*1.95],r:[0,-a,0]})}return mt(t,new vo(1.45,1),Wa,Va),mt(t,new $i(2.2,.08,3,20),Wa,ir(Va,.55),{r:[vi,0,0]}),mt(t,new $i(2.2,.08,3,20),Wa,ir(Va,.35)),mt(t,new fn(1.6,2.6,.9,8),Ji,tn,{p:[0,4.75,0]}),mt(t,new fn(.12,.12,2,4),yo,tn,{p:[0,6.2,0]}),mt(t,new sr(.38,0),Wa,Va,{p:[0,7.3,0]}),ur(t)}function Rh(){let t=[];mt(t,new Yt(13,7,42),Ji,tn,{p:[0,0,3]}),mt(t,new Yt(11,5,9),so,tn,{p:[0,-.6,-22]}),mt(t,new Yt(9.5,3,8),Ji,tn,{p:[0,2,-21],r:[-.25,0,0]}),mt(t,new Qi(3.2,5.5,6),yo,tn,{p:[0,-.8,-29],r:[-vi,0,0]}),mt(t,new sr(.7,0),Ro,bo,{p:[0,-.8,-31.6]}),mt(t,new Yt(10,1,34),so,tn,{p:[0,4,1]});for(let e=-1;e<=1;e+=2){mt(t,new Yt(3.2,5.5,26),so,tn,{p:[e*8,-.5,2]}),mt(t,new Yt(.2,2.4,7),fr,ir(or,.8),{p:[e*9.65,-1.2,-2]}),mt(t,new Yt(.15,.3,30),Ro,ir(bo,.7),{p:[e*6.58,2.6,3]}),mt(t,new Yt(.15,.3,20),Ro,ir(bo,.6),{p:[e*9.66,1.6,6]});for(let a=-1;a<=1;a+=2)mt(t,new fn(2,2.4,3.5,10),yo,tn,{p:[e*3.6,a*1.9,25.6],r:[vi,0,0]}),mt(t,new fn(1.7,1.7,.15,10),fr,or,{p:[e*3.6,a*1.9,27.4],r:[vi,0,0]})}mt(t,new Yt(4.5,6,7),Ji,tn,{p:[0,7.5,13]}),mt(t,new Yt(4.6,.5,.12),Ro,bo,{p:[0,9.4,9.44]}),mt(t,new fn(.2,.2,5,4),yo,tn,{p:[1.2,13,14]}),mt(t,new sr(.45,0),Ro,bo,{p:[1.2,15.6,14]}),mt(t,new Yt(8,2,30),so,tn,{p:[0,-4.4,1]}),mt(t,new Yt(13.1,7.1,2),Yr,tn,{p:[0,0,-10]}),mt(t,new Yt(13.1,7.1,2),Yr,tn,{p:[0,0,10]});for(let e=0;e<Is.length;e++){let a=Is[e];mt(t,new fn(1.4,1.8,1,8),Ji,tn,{p:[a[0],a[1]-a[3]*.55,a[2]],r:a[3]<0?[Ll,0,0]:void 0})}return ur(t)}function yh(){let t=new tr({vertexColors:!0,flatShading:!0,roughness:.55,metalness:.3});return t.emissiveNode=Io("glow","vec3").add(yr.sub(ln(1,1,1)).max(ln(0,0,0)).mul(.3)),t}function wh(){let t=new Gi({transparent:!0,depthWrite:!1,blending:ai}),e=Cn(1).sub(Lo(oo(ra,oa))),a=si(ia.y.mul(7).add(ci.mul(4))).mul(.25).add(.75);return t.colorNode=ln(1.6,.12,1.15).mul(e.mul(e).mul(1.3).add(.05)).mul(a),t}var mn=new Y,Ef=new Y,Al=new Y,ca=new Y,gv=new Y,ao=new Y,Cl=new Y,Ar=new Y,ei=new Y,uo=new Y,Cr=new Y,Hi=new Y,Oi=new Y,yi=new Y,Pr=new Y,Lr=new Y,Xa=new Y,fi=new Y,Vr=new Y,Wr=new Y,Ps=new Y,Ls=new Y,Ka=new Bi,vf=new Rn,la=new _t,Ah={dist:0,point:new Y,normal:new Y,ref:null},xf=[],Mf={volume:1},Pl={forward:null,tag:"escort",aggro:!0};function qa(t,e,a){let c=Ft(t.dot(e),-1,1),f=Math.acos(c);if(f<=a||f<1e-5)return t.copy(e),0;Vr.crossVectors(t,e);let r=Vr.length();return r<1e-6&&(Vr.set(0,1,0).cross(t),r=Vr.length(),r<1e-6&&(Vr.set(1,0,0),r=1)),Vr.multiplyScalar(1/r),t.applyAxisAngle(Vr,a).normalize(),f-a}function Xr(t,e,a){Math.abs(e.dot(a))>.995?(ca.set(0,0,1),Math.abs(e.z)>.9&&ca.set(1,0,0),Ka.lookAt(Ya,e,ca)):Ka.lookAt(Ya,e,a),t.setFromRotationMatrix(Ka)}function Tf(t){let e=Vn(99537381),a=[],c=1,f=0,r=0,s=null,u=!1,d=null,o=Ya,m=Sl,g=2.6,l=!1,P=10,p=-1,I=1,H=1,J=1,G=1,ve=.6,Pe=1,gt=1,Ve={};for(let i in qr){let E=qr[i].gun;E&&(Ve[i]={speed:E.speed,damage:E.damage,life:E.life,color:E.color,size:E.size,homing:0,target:null})}let ut={speed:150,damage:10,life:5.5,color:pf,size:2.2,homing:.55,target:null},He={speed:70,maxSpeed:175,accel:120,turnRate:1.5,damage:14,splash:8,life:7,color:pf};function kt(i){if(i=i>0?i:0,i!==p){p=i,I=1+.18*i,H=Math.min(1.35,1+.045*i),J=Math.min(2.2,1+.15*i),G=1/(1+.3*i),ve=Math.min(1,.6+.1*i),Pe=Math.min(1.6,1+.05*i),gt=1+.15*i;for(let E in Ve){let L=qr[E].gun,k=Ve[E];k.speed=Math.min(320,L.speed*(1+.02*i)),k.damage=L.damage*Pe}ut.damage=10*Pe,He.damage=14*Pe,He.maxSpeed=Math.min(220,175+8*i)}}let Lt=new io;Lt.name="enemies",t.scene&&t.scene.add(Lt);let Ue=yh(),xt=wh(),ot=(i,E,L,k)=>new Ei(i,E,L,{colors:!0,parent:Lt,name:k}),Ie={drone:ot(_h(),Ue,48,"enemy-drone"),fighter:ot(Eh(),Ue,32,"enemy-fighter"),gunship:ot(vh(),Ue,10,"enemy-gunship"),tank:ot(xh(),Ue,16,"enemy-tank"),tankTurret:ot(Mh(),Ue,16,"enemy-tank-turret"),turret:ot(Sh(),Ue,24,"enemy-turret-base"),turretHead:ot(Th(),Ue,36,"enemy-turret-head"),generator:ot(bh(),Ue,10,"enemy-generator"),shield:ot(new xo(1,20,14),xt,10,"enemy-shield"),carrier:ot(Rh(),Ue,2,"enemy-carrier")},be=[Ie.drone,Ie.fighter,Ie.gunship,Ie.tank,Ie.tankTurret,Ie.turret,Ie.turretHead,Ie.generator,Ie.shield,Ie.carrier],rt={tank:Ie.tankTurret,turret:Ie.turretHead,generator:Ie.shield};function se(i,E){if(!s||!s.heightAt)return-1/0;let L=s.heightAt(i,E);return L>-1e9?L:-1/0}function Te(i,E){let L=se(i,E),k=s?s.hazardLevel:null;return k!=null&&k>L&&(L=k),L}function Je(i){if(!s||!s.raycast)return!0;Ps.copy(i),Ps.y+=.6,Ls.subVectors(o,Ps);let E=Ls.length();return E<1?!0:(Ls.multiplyScalar(1/E),!s.raycast(Ps,Ls,Math.max(0,E-g-1.5),Ah))}function ze(i){return i.set(e()*2-1,e()*2-1,e()*2-1),i.lengthSq()<1e-6&&i.set(0,1,0),i.normalize()}function je(i,E){return i.x+=(e()*2-1)*E,i.y+=(e()*2-1)*E,i.z+=(e()*2-1)*E,i.normalize()}function U(i,E,L,k,Z){return Z.set(E,L,k).applyQuaternion(i.quaternion).add(i.position)}function et(i,E,L,k,Z){let te=t.weapons;te&&te.fireBolt&&te.fireBolt(i,E,L,k),Ln.shots++;let b=E.distanceToSquared(o),D=t.fx;if(D&&D.muzzle&&b<49e4&&D.muzzle(E,L,k.color),Z&&r<=0&&b<270400){let W=t.audio;W&&W.play&&(Mf.volume=1-Math.sqrt(b)/520*.7,W.play("enemyLaser",Mf)),r=.075}}function st(i,E,L,k,Z,te){Cr.copy(m).multiplyScalar(ve),lr(E,o,Cr,L.speed,Ar),ei.subVectors(Ar,E);let b=ei.length();return b<.001||(ei.multiplyScalar(1/b),Z&&ei.dot(Z)<te)?!1:(je(ei,k*G),et(i,E,ei,L,!0),!0)}function Ct(i,E){return{type:i,def:E,id:c++,position:new Y,velocity:new Y,quaternion:new Rn,radius:E.radius,hp:E.hp,maxHp:E.hp,alive:!0,isObjective:!!E.objective,static:E.kind==="static",score:E.score,credits:E.credits,tag:null,slot:-1,slot2:-1,fwd:new Y(0,0,-1),up:new Y(0,1,0),speed:0,spT:0,bank:0,yaw:0,aim:new Y(0,0,-1),headQ:new Rn,pivot:new Y,headDirty:!0,state:sa,stateT:0,dir2:new Y(0,1,0),extendDist:300,aggro:!1,fireT:1+Math.random(),burstLeft:0,burstT:0,barrel:1,volley:0,missileT:4,flash:0,smokeT:0,aiAcc:0,losT:0,los:!1,obsT:0,nearObs:!1,avoid:new Y,minAlt:E.minAlt||0,anchor:new Y,hasAnchor:!1,patrolR:110,leash:0,wanderA:0,wp:new Y,idleA:0,strafeSign:1,weave:0,bob:0,spin:0,bumpT:0,distP:0,hps:null,launchT:6,children:0,launchSide:1,parent:null,cause:null}}function Ke(i,E,L){let k=qr[i];if(!k||!E)return null;L=L||Sf,s=t.world||s,u=!!(s&&s.kind==="surface"),kt(t.difficulty);let Z=Ie[i],te=rt[i]||null,b=Z.alloc();if(b<0)return null;let D=-1;if(te&&(D=te.alloc(),D<0))return Z.free(b),null;let W=null;if(i==="carrier"){W=[];for(let Ce=0;Ce<Is.length;Ce++){let nt=Ie.turretHead.alloc();if(nt<0)break;let z=Is[Ce];W.push({local:new Y(z[0],z[1],z[2]),upSign:z[3],slot:nt,aim:new Y(0,z[3]>0?0:-.3,-1).normalize(),q:new Rn,pivot:new Y,up:new Y(0,z[3],0),fireT:1+Ce*.37,barrel:1})}}let A=Ct(i,k);if(A.slot=b,A.slot2=D,A.hps=W,Z.setColor(b,Tl),te&&te.setColor(D,Tl),W)for(let Ce=0;Ce<W.length;Ce++)Ie.turretHead.setColor(W[Ce].slot,Tl);if(A.position.copy(E),A.weave=e()*Fo,A.bob=e()*Fo,A.wanderA=e()*Fo,A.idleA=e()*Fo,A.strafeSign=e()<.5?-1:1,A.launchSide=A.strafeSign,A.fireT=(k.gun?k.gun.cooldown:2)*(.4+e()*.8),A.obsT=e()*.2,A.losT=e()*.3,A.tag=L.tag!=null?L.tag:null,A.maxHp=A.hp=Math.max(1,Math.round(k.hp*I*(L.hpScale||1))),A.score=Math.round(k.score*gt),A.credits=Math.round(k.credits*gt),A.aggro=!!L.aggro,u&&L.ground!==!1){let Ce=se(A.position.x,A.position.z);if(Ce>-1/0)if(k.kind==="ground")A.position.y=Ce+k.hover;else if(k.kind==="static")A.position.y=Ce+k.ground;else{let nt=Te(A.position.x,A.position.z);A.position.y<nt+k.minAlt+5&&(A.position.y=nt+k.minAlt+5+(L.altitude||0))}}let le=t.player&&t.player.position;L.forward?A.fwd.copy(L.forward):le&&A.fwd.subVectors(le,A.position),k.kind!=="air"&&(A.fwd.y=0),A.fwd.lengthSq()<1e-6&&A.fwd.set(0,0,-1),A.fwd.normalize();let de=L.anchor||L.guard&&(L.guard.position||L.guard);return de&&de.x!==void 0?(A.anchor.copy(de),A.hasAnchor=!0):k.kind==="ground"&&(A.anchor.copy(A.position),A.hasAnchor=!0),L.patrolRadius&&(A.patrolR=L.patrolRadius),L.leash&&(A.leash=L.leash),i==="fighter"&&A.hasAnchor&&!A.aggro&&(A.state=za),i==="tank"&&(A.yaw=Math.atan2(-A.fwd.x,-A.fwd.z),A.stateT=0),(i==="turret"||i==="tank")&&A.aim.copy(A.fwd),k.kind==="air"?(A.speed=k.cruise*H,L.velocity?A.velocity.copy(L.velocity):A.velocity.copy(A.fwd).multiplyScalar(A.speed),A.spT=A.speed,bt(A)):k.kind==="ground"?(A.up.set(0,1,0),Xr(A.quaternion,A.fwd,A.up)):(A.quaternion.identity(),i==="turret"&&(A.pivot.copy(A.position),A.pivot.y+=ph,Xr(A.headQ,A.aim,nr),Ie.turret.setTransform(A.slot,A.position,null,1))),i==="carrier"&&(A.launchT=5+e()*2),i==="generator"&&un(A),a.push(A),pt(A),Bt(),A}function pt(i){switch(i.type){case"drone":case"fighter":case"gunship":Ie[i.type].setTransform(i.slot,i.position,i.quaternion,1);break;case"tank":Ie.tank.setTransform(i.slot,i.position,i.quaternion,1),i.pivot.set(wl[0],wl[1],wl[2]).applyQuaternion(i.quaternion).add(i.position),Ie.tankTurret.setTransform(i.slot2,i.pivot,i.headQ,1);break;case"turret":i.headDirty&&(Ie.turretHead.setTransform(i.slot2,i.pivot,i.headQ,1),i.headDirty=!1);break;case"generator":Ie.generator.setTransform(i.slot,i.position,i.quaternion,1),Ie.shield.setTransform(i.slot2,i.position,null,dh*(1+.012*Math.sin(i.spin*5)));break;case"carrier":{Ie.carrier.setTransform(i.slot,i.position,i.quaternion,1);let E=i.hps;for(let L=0;L<E.length;L++){let k=E[L];k.pivot.copy(k.local).applyQuaternion(i.quaternion).add(i.position),k.up.set(0,k.upSign,0).applyQuaternion(i.quaternion),Xr(k.q,k.aim,k.up),Ie.turretHead.setTransform(k.slot,k.pivot,k.q,mf)}break}}}function un(i){let E=i.flash,L=(.35+.65*Ft(i.hp/i.maxHp,0,1))*(1+1.6*E);la.setRGB(L,L,L),Ie.shield.setColor(i.slot2,la)}function zt(i){let E=i.flash;if(la.setRGB(1+5*E,1+4.2*E,1+3.2*E),Ie[i.type].setColor(i.slot,la),i.type==="generator"?un(i):i.slot2>=0&&rt[i.type].setColor(i.slot2,la),i.hps)for(let L=0;L<i.hps.length;L++)Ie.turretHead.setColor(i.hps[L].slot,la)}function Ht(i){if(i.slot>=0&&(Ie[i.type].free(i.slot),i.slot=-1),i.slot2>=0&&(rt[i.type].free(i.slot2),i.slot2=-1),i.hps){for(let E=0;E<i.hps.length;E++)Ie.turretHead.free(i.hps[E].slot);i.hps.length=0}}function Bt(){for(let i=0;i<be.length;i++)be[i].commit()}function bt(i){Math.abs(i.fwd.y)>.95?ca.set(0,1,0).applyQuaternion(i.quaternion):ca.copy(nr),Ka.lookAt(Ya,i.fwd,ca),i.quaternion.setFromRotationMatrix(Ka),i.bank!==0&&(vf.setFromAxisAngle(lh,-i.bank),i.quaternion.multiply(vf))}function Vt(i,E){E.set(0,0,0);let L=i.def.sep;for(let k=0;k<a.length;k++){let Z=a[k];if(Z===i||Z.def.kind!=="air")continue;let te=i.position.x-Z.position.x,b=i.position.y-Z.position.y,D=i.position.z-Z.position.z,W=te*te+b*b+D*D,A=L+Z.radius;if(W>=A*A||W<1e-6)continue;let le=Math.sqrt(W),de=(1-le/A)/le;E.x+=te*de,E.y+=b*de,E.z+=D*de}return E}function Mt(i){let E=i.avoid;if(E.set(0,0,0),i.nearObs=!1,!s)return;let L=25+i.speed*1.1+i.radius;if(!s.obstaclesNear)i.nearObs=!!s.collideSphere;else{Pr.copy(i.position).addScaledVector(i.fwd,L*.5);let Z=s.obstaclesNear(Pr,L*.5+i.radius+30,xf)|0;i.nearObs=Z>0;for(let te=0;te<Z;te++){let b=xf[te];if(!b||!b.position)continue;yi.subVectors(b.position,i.position);let D=yi.dot(i.fwd),W=(b.radius||0)+i.radius+5;if(D<-W||D>L+W)continue;yi.addScaledVector(i.fwd,-D);let A=yi.length();if(A>=W)continue;A<.001&&(yi.set(0,1,0).applyQuaternion(i.quaternion),A=1);let le=(1-A/W)*(1-Ft(D/(L+W),0,1)*.6)*2.2;E.addScaledVector(yi,-le/A)}}let k=s.planet;if(k&&k.position&&k.radius){yi.subVectors(i.position,k.position);let Z=yi.length(),te=k.radius*1.12+i.radius+L;Z<te&&Z>1&&E.addScaledVector(yi,Ft((te-Z)/L,0,2)*2/Z)}}function X(i){let E=i.position,L=Te(E.x,E.z);if(L===-1/0){i.minAlt=0;return}let k=20+i.speed*.9,Z=Te(E.x+i.fwd.x*k,E.z+i.fwd.z*k),te=Te(E.x+i.fwd.x*k*.5,E.z+i.fwd.z*k*.5),b=i.def.minAlt,D=10;i.type==="drone"&&i.distP<70&&l&&(b=Ft(P-1.2,2.5,b),D=2),i.minAlt=b;let W=Math.max(L,Z,te)+b;E.y<W+D&&(mn.y+=Ft((W+D-E.y)/D,0,2)*1.2);let A=(s.exitAltitude||420)-50;E.y>A&&(mn.y-=Ft((E.y-A)/25,0,2))}function Q(i,E,L){let k=i.def;k.sep>0&&(Vt(i,Ef),mn.addScaledVector(Ef,2)),i.obsT-=E,i.obsT<=0&&(i.obsT=.18+e()*.1,Mt(i)),mn.add(i.avoid);let Z=s&&s.bounds;if(Z&&Z.radius>0){let D=i.position.x-Z.center.x,W=u?0:i.position.y-Z.center.y,A=i.position.z-Z.center.z,le=Math.sqrt(D*D+W*W+A*A),de=Z.radius-150;if(le>de&&le>1){let Ce=Ft((le-de)/150,0,2)*1.5/le;mn.x-=D*Ce,mn.y-=W*Ce,mn.z-=A*Ce}}u&&X(i);let te=mn.length();te<1e-5?mn.copy(i.fwd):mn.multiplyScalar(1/te),Al.copy(i.fwd),qa(i.fwd,L||mn,k.turn*(.85+.15*H)*E),i.speed=Si(i.speed,i.spT,k.accel*2,E);let b=i.velocity;if(L?(b.x=Si(b.x,mn.x*i.speed,1.4,E),b.y=Si(b.y,mn.y*i.speed,1.4,E),b.z=Si(b.z,mn.z*i.speed,1.4,E)):(b.x=Si(b.x,i.fwd.x*i.speed,6,E),b.y=Si(b.y,i.fwd.y*i.speed,6,E),b.z=Si(b.z,i.fwd.z*i.speed,6,E)),k.spin)i.bank=(i.bank+k.spin*E)%Fo;else if(k.bankK){let D=(Al.z*i.fwd.x-Al.x*i.fwd.z)/Math.max(E,1e-4);i.bank=Si(i.bank,Ft(-D*k.bankK,-1.15,1.15),4,E)}bt(i)}function Me(i){let E=s.collideSphere(i.position,i.radius,fi);if(E>0){i.position.addScaledVector(fi,E);let L=i.velocity.dot(fi);L<0&&i.velocity.addScaledVector(fi,-L*1.2)}}function me(i,E,L){i.hasAnchor||(i.anchor.copy(i.position),i.hasAnchor=!0),i.wanderA+=E*L/Math.max(40,i.patrolR);let k=i.wanderA+.6;mn.set(i.anchor.x+Math.cos(k)*i.patrolR-i.position.x,i.anchor.y+Math.sin(i.wanderA*.7)*10-i.position.y,i.anchor.z+Math.sin(k)*i.patrolR-i.position.z);let Z=mn.length();Z>.001&&mn.multiplyScalar(1/Z),i.spT=L}function Ne(i){ao.subVectors(o,i.position).normalize(),ze(Oi),Oi.addScaledVector(ao,-Oi.dot(ao)),Oi.lengthSq()<1e-4&&Oi.set(0,1,0),Oi.normalize(),i.dir2.copy(Oi).addScaledVector(ao,-.35).normalize(),u&&i.dir2.y<.1&&(i.dir2.y=.1+e()*.3,i.dir2.normalize()),i.state=Rl,i.stateT=1.1+e()*.8,i.burstLeft=0,i.extendDist=230+e()*160}function lt(i,E){ze(Oi),Oi.addScaledVector(i.fwd,-Oi.dot(i.fwd)),E&&E.x!==void 0&&(yi.subVectors(E,i.position),yi.addScaledVector(i.fwd,-yi.dot(i.fwd)),yi.dot(Oi)>0&&Oi.negate()),Oi.lengthSq()<1e-4&&Oi.set(0,1,0),Oi.normalize(),u&&Oi.y<0&&(Oi.y*=-.3,Oi.normalize()),i.dir2.copy(Oi),i.state=yl,i.stateT=.6+e()*.5}function tt(i,E,L){let k=i.def,Z=k.cruise*H,te=k.dash*H;if(!l){mn.copy(i.fwd),i.spT=Z*.6,Q(i,E,null);return}let b=Ft(L/(i.speed+40),0,1.5)*.8;mn.copy(o).addScaledVector(m,b).sub(i.position);let D=mn.length();D>.001&&mn.multiplyScalar(1/D);let W=Ft((L-40)/200,0,1)*.45;W>0&&(i.weave+=E*3.2,Wr.crossVectors(i.fwd,nr),Wr.lengthSq()<1e-4&&Wr.set(1,0,0),Wr.normalize(),mn.addScaledVector(Wr,Math.sin(i.weave)*W),mn.y+=Math.cos(i.weave*.7)*W*.6),i.spT=L<160?te:Z,Q(i,E,null)}function y(i,E,L,k){let Z=i.def.gun;i.fireT-=E,i.burstLeft>0?(i.burstT-=E,i.burstT<=0&&(i.burstT+=Z.gap,i.burstLeft--,i.barrel=-i.barrel,U(i,i.barrel*.95,-.1,-2.2,Hi),(!l||!st(i,Hi,Ve.fighter,Z.inacc,i.fwd,Z.cosWide))&&(i.burstLeft=0))):k&&l&&i.fireT<=0&&L<Z.range&&(yi.subVectors(o,i.position).normalize(),yi.dot(i.fwd)>Z.cosCone&&(i.burstLeft=Z.burst,i.burstT=0,i.fireT=Z.cooldown/J*(.8+e()*.4)))}function T(i,E,L){let k=i.def,Z=k.cruise*H,te=k.dash*H;i.stateT-=E;let b=!1;!l&&i.state!==za&&(i.state=za,i.aggro=!1,i.hasAnchor||(i.anchor.copy(i.position),i.hasAnchor=!0));let D=L>.001?1/L:0;switch(ao.subVectors(o,i.position).multiplyScalar(D),i.state){case za:if(l&&(i.aggro||L<480||i.hasAnchor&&o.distanceToSquared(i.anchor)<270400))i.state=sa,i.aggro=!0;else{me(i,E,Z*.75);break}case sa:{if(i.leash>0&&i.hasAnchor&&o.distanceToSquared(i.anchor)>i.leash*i.leash){i.state=za,i.aggro=!1,me(i,E,Z*.75);break}let W=Ft(L/(i.speed+80),0,2);mn.copy(o).addScaledVector(m,W).sub(i.position);let A=mn.length();A>.001&&mn.multiplyScalar(1/A),i.spT=L>220?te:Ft(m.dot(ao)+18+(L-60)*.25,Z*.8,te),L<60+i.radius?Ne(i):b=!0;break}case Rl:mn.copy(i.dir2),i.spT=te,i.stateT<=0&&(i.state=hf,i.stateT=2.2+e()*1.8);break;case hf:mn.copy(i.dir2).addScaledVector(ao,-.9),i.spT=te*.95,(i.stateT<=0||L>i.extendDist&&i.stateT<1.5)&&(i.state=sa);break;case yl:mn.copy(i.dir2).addScaledVector(i.fwd,.4),i.spT=te,i.stateT<=0&&(i.state=sa);break}Q(i,E,null),y(i,E,L,b)}function R(i){let E=i.def.gun,L=Ve.gunship;i.volley++,U(i,0,-.5,-8.6,Hi),Cr.copy(m).multiplyScalar(ve),lr(Hi,o,Cr,L.speed,Ar),uo.subVectors(Ar,Hi).normalize(),Wr.set(1,0,0).applyQuaternion(i.quaternion);let k=E.spread,Z=E.inacc*G;for(let te=0;te<k;te++)U(i,(te&1?1:-1)*3.35,-.6,-7.3,Hi),ei.copy(uo).addScaledVector(Wr,(te-(k-1)/2)*E.fan),je(ei,Z),et(i,Hi,ei,L,te===0);p>=1.2&&i.volley%3===0&&(U(i,0,-.5,-8.9,Hi),ut.target=d,et(i,Hi,uo,ut,!1))}function B(i,E,L){let k=i.def,Z=k.gun,te=k.cruise*H,b=k.dash*H;if(i.stateT-=E,i.stateT<=0&&(i.strafeSign=-i.strafeSign,i.stateT=5+e()*4),!l){mn.copy(i.fwd),i.spT=te*.5,Q(i,E,null);return}ao.subVectors(o,i.position).multiplyScalar(1/Math.max(L,.001));let D=270;L>D+90?(mn.copy(o).addScaledVector(m,Ft(L/120,0,2)).sub(i.position).normalize(),i.spT=b):L<160?(mn.copy(ao).negate(),i.spT=b):(mn.crossVectors(ao,nr),mn.lengthSq()<.001&&mn.set(1,0,0),mn.normalize().multiplyScalar(i.strafeSign).addScaledVector(ao,(L-D)/D),i.spT=te),Cl.copy(o).addScaledVector(m,Ft(L/Z.speed,0,2)*ve).sub(i.position).normalize(),Q(i,E,Cl),i.fireT-=E,i.fireT<=0&&L<Z.range&&Cl.dot(i.fwd)>Z.cosCone&&(i.fireT=Z.cooldown/J*(.85+e()*.3),R(i))}function $(i){let E=p>=.6&&e()<.35+.05*p,L=E?1+(e()<.45?1:0):2+(e()<.5?1:0);for(let k=0;k<L;k++){i.launchSide=-i.launchSide,U(i,i.launchSide*11.5,-1.2,-2+(k-(L-1)/2)*3,Lr),Xa.set(i.launchSide,0,0).applyQuaternion(i.quaternion),Pl.forward=Xa;let Z=Ke(E?"fighter":"drone",Lr,Pl);Pl.forward=null,Z&&(Z.parent=i,i.children++,Z.speed=45,Z.velocity.copy(Xa).multiplyScalar(45).add(i.velocity))}i.announced||(i.announced=!0,t.events&&t.events.emit("notice",{text:E?"Carrier launching fighters":"Carrier launching drones",color:"#ff9a3c"}))}function Re(i,E,L){let k=i.def,Z=k.gun,te=Ve.carrier,b=k.cruise*H,D=k.dash*H;i.stateT-=E,i.stateT<=0&&(i.strafeSign=-i.strafeSign,i.stateT=18+e()*10),ao.subVectors(o,i.position).multiplyScalar(1/Math.max(L,.001));let W=560;l?L>W+220?(mn.copy(ao),i.spT=D):L<W-220?(mn.copy(ao).negate(),i.spT=D):(mn.crossVectors(ao,nr),mn.lengthSq()<.001&&mn.set(1,0,0),mn.normalize().multiplyScalar(i.strafeSign).addScaledVector(ao,(L-W)/W),i.spT=b):(mn.copy(i.fwd),i.spT=b*.5),Q(i,E,null);let A=i.hps;for(let le=0;le<A.length;le++){let de=A[le];if(de.fireT-=E,!l||L>Z.range+300)continue;Cr.copy(m).multiplyScalar(ve),lr(de.pivot,o,Cr,te.speed,Ar),ei.subVectors(Ar,de.pivot).normalize();let Ce=ei.dot(de.up);Ce<-.1&&ei.addScaledVector(de.up,-.1-Ce).normalize(),qa(de.aim,ei,Z.aimTurn*E),Ce>-.1&&de.fireT<=0&&L<Z.range&&de.aim.dot(ei)>.996&&(de.fireT=Z.cooldown/J*(.8+e()*.4),de.barrel=-de.barrel,Hi.set(de.barrel*.55,.5,-4.25).multiplyScalar(mf).applyQuaternion(de.q).add(de.pivot),uo.copy(de.aim),je(uo,Z.inacc*G),et(i,Hi,uo,te,!0))}if(i.missileT-=E,i.missileT<=0&&(i.missileT=7/J*(.85+e()*.3),l&&L<1100)){let le=t.weapons;for(let de=-1;de<=1;de+=2)U(i,de*2.5,-.8,-32,Hi),uo.subVectors(o,Hi).normalize(),le&&le.fireMissile?(le.fireMissile(i,Hi,uo,d,He),Ln.shots++):(ut.target=d,et(i,Hi,uo,ut,!0))}i.launchT-=E,i.launchT<=0&&(i.launchT=8.5/J*(.8+e()*.4),l&&i.children<6+Math.floor(p)&&$(i))}function qe(i,E,L,k){return Cr.copy(m).multiplyScalar(ve),lr(i.pivot,o,Cr,L.speed,Ar),ei.subVectors(Ar,i.pivot).normalize(),u&&ei.y<-.35&&(ei.y=-.35,ei.normalize()),qa(i.aim,ei,k*E),Xr(i.headQ,i.aim,nr),i.headDirty=!0,i.aim.dot(ei)}function ht(i,E){i.idleA+=E*.35,ei.set(Math.sin(i.idleA),.12,Math.cos(i.idleA)).normalize(),qa(i.aim,ei,.6*E),Xr(i.headQ,i.aim,nr),i.headDirty=!0}function vt(i,E,L){let k=i.def.gun;if(i.fireT-=E,!(l&&L<k.range+250)){i.burstLeft=0,L<1500&&ht(i,E);return}let Z=qe(i,E,Ve.turret,k.aimTurn*(1+.08*p));i.losT-=E,i.losT<=0&&(i.losT=.28+e()*.12,i.los=L<k.range+60&&Je(i.pivot)),i.burstLeft>0?(i.burstT-=E,i.burstT<=0&&(i.burstT+=k.gap,i.burstLeft--,i.barrel=-i.barrel,Hi.set(i.barrel*.55,.5,-4.25).applyQuaternion(i.headQ).add(i.pivot),uo.copy(i.aim),je(uo,k.inacc*G),et(i,Hi,uo,Ve.turret,!0))):i.fireT<=0&&i.los&&L<k.range&&Z>.997&&(i.burstLeft=k.burst,i.burstT=0,i.fireT=k.cooldown/J*(.8+e()*.4))}function Ze(i,E,L,k){let Z=se(i.x,i.z),te=0;if(Z===-1/0)return!1;let b=s.hazardLevel;for(let W=1;W<=3;W++){let A=k*W/3,le=se(i.x+E*A,i.z+L*A);if(le===-1/0)return!1;let de=(le-Z)/(A-te);if(de>.55||de<-.9||b!=null&&le<b+.3)return!0;Z=le,te=A}let D=s.bounds;if(D&&D.radius>0){let W=i.x+E*k-D.center.x,A=i.z+L*k-D.center.z;if(W*W+A*A>(D.radius-30)*(D.radius-30))return!0}return!1}function at(i,E,L){let k=i.def,Z=k.gun,te=i.position;i.stateT-=E;let b,D,W=k.cruise*H,A=o.x-te.x,le=o.z-te.z,de=Math.sqrt(A*A+le*le);if(l&&u&&(de<560||i.aggro)&&de<1100)i.aggro=!0,de>240?(b=A,D=le):de<110?(b=-A,D=-le):(b=-le*i.strafeSign+A*.15,D=A*i.strafeSign+le*.15,W*=.7),i.stateT<=0&&(i.strafeSign=-i.strafeSign,i.stateT=5+e()*5);else{i.aggro=!1;let We=i.wp.x-te.x,ce=i.wp.z-te.z;if(i.stateT<=0||We*We+ce*ce<64){let N=e()*Fo,ne=40+e()*100;i.wp.set(i.anchor.x+Math.cos(N)*ne,0,i.anchor.z+Math.sin(N)*ne),i.stateT=8+e()*6}b=i.wp.x-te.x,D=i.wp.z-te.z,W*=.6}let Ce=Math.sqrt(b*b+D*D);Ce<.001&&(b=i.fwd.x,D=i.fwd.z,Ce=Math.sqrt(b*b+D*D)||1),b/=Ce,D/=Ce;let nt=!s;if(s){let We=12+i.speed*1.5;for(let ce=0;ce<gf.length;ce++){let N=gf[ce]*i.strafeSign,ne=Math.cos(N),pe=Math.sin(N),_e=b*ne-D*pe,Xe=b*pe+D*ne;if(!Ze(te,_e,Xe,We)){b=_e,D=Xe,nt=!0;break}}nt||(b=-b,D=-D,W=0)}let z=Math.atan2(-b,-D),K=Ba(z-i.yaw),ie=k.turn*E;i.yaw+=Ft(K,-ie,ie),Math.abs(K)>1.1&&(W*=.3),i.speed=Si(i.speed,W,1.5,E);let ke=-Math.sin(i.yaw),Oe=-Math.cos(i.yaw);if(s&&Ze(te,ke,Oe,3+i.speed*.6)&&(i.speed=0),i.velocity.set(ke*i.speed,0,Oe*i.speed),s&&s.groundNormalAt&&(s.groundNormalAt(te.x,te.z,fi),fi.lengthSq()>.01&&(fi.normalize(),i.up.lerp(fi,1-Math.exp(-6*E)).normalize())),i.fwd.set(ke,0,Oe).addScaledVector(i.up,-(ke*i.up.x+Oe*i.up.z)).normalize(),Xr(i.quaternion,i.fwd,i.up),s&&s.collideSphere&&i.distP<900){let We=s.collideSphere(te,i.radius*.8,fi);We>0&&(te.x+=fi.x*We,te.z+=fi.z*We)}if(i.fireT-=E,l&&L<Z.range+200){let We=qe(i,E,Ve.tank,Z.aimTurn);i.losT-=E,i.losT<=0&&(i.losT=.3+e()*.15,i.los=L<Z.range+60&&Je(i.pivot)),i.fireT<=0&&i.los&&L<Z.range&&We>.996&&(i.fireT=Z.cooldown/J*(.8+e()*.4),Hi.set(0,.45,-4.95).applyQuaternion(i.headQ).add(i.pivot),uo.copy(i.aim),je(uo,Z.inacc*G),et(i,Hi,uo,Ve.tank,!0))}else ei.copy(i.fwd),qa(i.aim,ei,.8*E),Xr(i.headQ,i.aim,nr)}function Le(i,E,L){switch(i.type){case"drone":tt(i,E,L);break;case"fighter":T(i,E,L);break;case"gunship":B(i,E,L);break;case"carrier":Re(i,E,L);break;case"tank":at(i,E,L);break;case"turret":vt(i,E,L);break;case"generator":i.spin+=E*.6,i.quaternion.setFromAxisAngle(nr,i.spin);break}}function O(i,E){let L=i.position,k=i.velocity;if(L.x+=k.x*E,L.y+=k.y*E,L.z+=k.z*E,i.def.kind==="ground"){if(u){let te=se(L.x,L.z);te>-1/0&&(i.bob+=E*2.6,L.y=te+i.def.hover+Math.sin(i.bob)*.07)}}else if(u){let te=Te(L.x,L.z),b=te+i.minAlt;L.y<b&&(L.y=b,k.y<0&&(k.y=0));let D=(s.exitAltitude||420)-30;L.y>D&&D>b&&(L.y=D,k.y>0&&(k.y=0))}let Z=s&&s.bounds;if(Z&&Z.radius>0){let te=L.x-Z.center.x,b=u?0:L.y-Z.center.y,D=L.z-Z.center.z,W=te*te+b*b+D*D;if(W>Z.radius*Z.radius){let A=Z.radius/Math.sqrt(W);L.x=Z.center.x+te*A,L.z=Z.center.z+D*A,u||(L.y=Z.center.y+b*A)}}}function Jt(i){let E=i.def,L=i.position.x,k=i.position.y,Z=i.position.z,te=i.radius+g;if(i.type==="carrier"){U(i,0,0,-24,Lr),U(i,0,0,22,Xa),yi.subVectors(Xa,Lr);let K=Ft(Pr.subVectors(o,Lr).dot(yi)/yi.lengthSq(),0,1);L=Lr.x+yi.x*K,k=Lr.y+yi.y*K,Z=Lr.z+yi.z*K,te=9+g}else i.type==="drone"&&(te+=1.5);let b=o.x-L,D=o.y-k,W=o.z-Z,A=b*b+D*D+W*W;if(A>=te*te)return;if(i.type==="drone"){d.damage&&d.damage(E.contact*Pe,i.position,i),En(i,!1,"contact");return}let le=Math.sqrt(A);le>1e-4?fi.set(b/le,D/le,W/le):fi.set(0,1,0);let de=te-le,Ce=d.velocity||Sl,nt=(Ce.x-i.velocity.x)*fi.x+(Ce.y-i.velocity.y)*fi.y+(Ce.z-i.velocity.z)*fi.z,z=i.static||i.type==="carrier";z?o.addScaledVector(fi,de):(i.position.addScaledVector(fi,-de*.75),o.addScaledVector(fi,de*.25)),nt<0&&(d.velocity&&d.velocity.addScaledVector(fi,-nt*(z?1.4:.7)),z||i.velocity.addScaledVector(fi,nt*.8)),i.bumpT<=0&&-nt>18&&(i.bumpT=.6,Pr.set(L,k,Z).addScaledVector(fi,te-g),t.fx&&t.fx.sparks&&t.fx.sparks(Pr,fi,uh,12),t.audio&&t.audio.play&&t.audio.play("hit"),d.damage&&d.damage(Math.min(30,-nt*.2),Pr,i),!z&&i.alive&&Kt(i,-nt*.25,Pr,"contact")),i.alive&&i.type==="fighter"&&i.state===sa&&Ne(i)}function Kt(i,E,L,k){if(!(!i||!i.alive||!(E>0))){if(i.hp-=E,i.flash=1,i.hp<=0){En(i,!0,k==="contact"?"contact":null);return}zt(i),i.aggro=!0,i.type==="fighter"&&i.state!==yl&&i.state!==Rl&&e()<.5&&lt(i,L),(i.type==="turret"||i.type==="tank")&&(i.losT=0)}}function En(i,E,L){if(!i||!i.alive)return;i.alive=!1,i.hp=0,i.cause=L||null;let k=a.indexOf(i);if(k>=0&&Zc(a,k),Ht(i),Bt(),i.parent&&(i.parent.children--,i.parent=null),i.type==="carrier")for(let de=0;de<a.length;de++)a[de].parent===i&&(a[de].parent=null);let Z=i.def,te=t.fx,b=i.position,D=b.distanceTo(o);if(te){let de=i.type==="generator"?ch:void 0;if(te.explosion&&te.explosion(b,Z.fx,de),te.debris&&te.debris(b,Z.debris,fh),Z.big&&te.shockwave&&te.shockwave(b,Z.fx,de),i.type==="carrier"&&te.explosion)for(let Ce=-2;Ce<=2;Ce++)Ce!==0&&te.explosion(U(i,Ce&1?5:-5,2,Ce*11,Pr),3.2);te.shake&&D<400&&te.shake(Math.min(1,Z.fx*.18*(1-D/400)))}t.audio&&t.audio.play&&D<1400&&t.audio.play(Z.big?"explosionL":"explosionS");let W=E?i.score:0,A=E?i.credits:0;t.events&&t.events.emit("enemyKilled",{enemy:i,type:i.type,position:b,score:W,credits:A,isObjective:i.isObjective,cause:i.cause});let le=t.pickups;if(E&&le&&le.drop)if(i.type==="carrier")for(let de=0;de<3;de++)le.drop(U(i,(de-1)*8,4,(de-1)*14,new Y));else e()<Z.drop&&le.drop(b.clone())}function gn(i,E,L,k){let Z=null,te=1/0,b=null,D=1/0,W=Ft(L,-1,1),A=W>1e-4?Math.sqrt(1-W*W)/W:1e4;for(let le=0;le<a.length;le++){let de=a[le];if(!de.alive)continue;let Ce=de.position.x-i.x,nt=de.position.y-i.y,z=de.position.z-i.z,K=Ce*Ce+nt*nt+z*z,ie=k+de.radius;if(K>ie*ie)continue;let ke=Ce*E.x+nt*E.y+z*E.z;if(ke<=0)continue;let Oe=Math.max(0,K-ke*ke),We=ke*A+de.radius;if(Oe>We*We)continue;let ce=Math.sqrt(K);de.type==="generator"?ce<D&&(D=ce,b=de):ce<te&&(te=ce,Z=de)}return Z||b}function kn(i,E){let L=E||t;if(s=L.world||null,u=!!(s&&s.kind==="surface"),kt(L.difficulty),f++,r>0&&(r-=i),d=L.player||null,o=d&&d.position?d.position:Ya,m=d&&d.velocity?d.velocity:Sl,g=d&&d.radius?d.radius:2.6,l=!!d&&d.alive!==!1&&L.phase!=="transition",u&&l){let Z=Te(o.x,o.z);P=Z>-1/0?o.y-Z:50}let k=L.fx;for(let Z=a.length-1;Z>=0;Z--){if(Z>=a.length)continue;let te=a[Z],b=te.position.x-o.x,D=te.position.y-o.y,W=te.position.z-o.z,A=Math.sqrt(b*b+D*D+W*W);te.distP=A;let le=A<450?1:A<900?2:A<1600?3:4;if(te.aiAcc+=i,le===1||(f+te.id)%le===0){let de=Math.min(te.aiAcc,.1);if(te.aiAcc=0,Le(te,de,A),!te.alive)continue}te.static||(O(te,i),te.nearObs&&s&&s.collideSphere&&te.def.kind==="air"&&Me(te)),!(l&&A<te.radius+g+45&&(Jt(te),!te.alive))&&(te.bumpT>0&&(te.bumpT-=i),te.flash>0&&(te.flash=Math.max(0,te.flash-i*7),zt(te)),te.hp<te.maxHp*.35&&(te.smokeT-=i,te.smokeT<=0&&(te.smokeT=.25+e()*.2,A<900&&k&&k.smoke&&k.smoke(te.position,te.def.fx*.7))),pt(te))}Bt()}function qn(){for(let i=0;i<a.length;i++)a[i].alive=!1,a[i].slot=-1,a[i].slot2=-1;a.length=0;for(let i=0;i<be.length;i++)be[i].clear();Bt(),t.rng&&(e=Vn(t.rng()*4294967296>>>0))}function Pn(i,E){let L=0;for(let k=0;k<a.length;k++){let Z=a[k];(i==null||Z.type===i)&&(E==null||Z.tag===E)&&L++}return L}let Ln={list:a,group:Lt,types:qr,spawn:Ke,damage:Kt,update:kn,nearestInCone:gn,clear:qn,kill(i){En(i,!0,null)},count:Pn,shots:0,drawCalls:be.length};return Ln}var Ds=[{id:"rapid",name:"Rapid Fire",desc:"+20% blaster fire rate",maxLevel:4,color:"#ffd166",weight:10},{id:"power",name:"Overcharge",desc:"+15% blaster damage",maxLevel:4,color:"#ff6b6b",weight:9},{id:"twin",name:"Twin Cannons",desc:"Both wing guns fire (II: + nose gun)",maxLevel:2,color:"#5fe3ff",weight:7},{id:"spread",name:"Spread Shot",desc:"+2 angled side bolts",maxLevel:2,color:"#ff9a3c",weight:7},{id:"plasma",name:"Plasma Bolts",desc:"Bigger bolts, +35% damage",maxLevel:3,color:"#b58cff",weight:6},{id:"homing",name:"Seeker Bolts",desc:"Bolts curve toward your target",maxLevel:3,color:"#7dffb0",weight:6},{id:"missiles",name:"Missile Rack",desc:"+2 missiles, +25% missile damage",maxLevel:3,color:"#ff7a3c",weight:8},{id:"shield",name:"Shield Matrix",desc:"+25 max shield",maxLevel:4,color:"#4fa8ff",weight:9},{id:"hull",name:"Reinforced Hull",desc:"+25 max hull and a quick repair",maxLevel:4,color:"#5dff7a",weight:9},{id:"regen",name:"Shield Recharge",desc:"Shields recharge faster and sooner",maxLevel:3,color:"#6fd3ff",weight:7},{id:"engine",name:"Afterburners",desc:"+speed, +turn rate, cheaper boost",maxLevel:3,color:"#9ef0ff",weight:8},{id:"magnet",name:"Tractor Beam",desc:"+25 pickup magnet range",maxLevel:3,color:"#e0a3ff",weight:6},{id:"armor",name:"Ablative Armor",desc:"-10% damage taken",maxLevel:3,color:"#c8d2e0",weight:6}],fa={};for(let t of Ds)fa[t.id]=t;var Ch=["","I","II","III","IV","V","VI","VII","VIII"];function bf(t,e){let a=fa[t];return a?e>1?a.name+" "+(Ch[e]||e):a.name:String(t).toUpperCase()}function Ns(t,e,a=3){let c=typeof t=="function"?t:Math.random,f=e||{},r=[];for(let u of Ds){let d=f[u.id]|0;d>=u.maxLevel||r.push([u.id,u.weight*(d===0?1:1-.12*d)])}let s=[];for(;s.length<a&&r.length;){let u=0;for(let m=0;m<r.length;m++)u+=r[m][1];let d=c()*u,o=r.length-1;for(let m=0;m<r.length;m++)if(d-=r[m][1],d<=0){o=m;break}s.push(r[o][0]),r.splice(o,1)}return s}var ko=["repair","shield","missiles","energy","credits","core","upgrade"],ja={repair:{color:"#5dff7a",glow:[.45,2.6,.7],cap:24,size:1.3},shield:{color:"#4fa8ff",glow:[.5,1.4,3.4],cap:24,size:1.3},missiles:{color:"#ff9a3c",glow:[3,1.3,.3],cap:24,size:1.3},energy:{color:"#5fe3ff",glow:[.4,2.4,3.2],cap:24,size:1.3},credits:{color:"#ffe14f",glow:[2.8,2.2,.4],cap:64,size:1.15},core:{color:"#ff4fd8",glow:[3.2,.6,2.7],cap:16,size:1.6,beacon:!0},upgrade:{color:"#ffc83c",glow:[3,2,.35],cap:16,size:1.6,beacon:!0}},Ph=160,Rf=5,Lh=30,Ih=4,Il=2.2,Dh=32;function Wn(t,e,a,c){let f=t.index?t.toNonIndexed():t;for(let u of Object.keys(f.attributes))u!=="position"&&u!=="normal"&&f.deleteAttribute(u);f.attributes.normal||f.computeVertexNormals();let r=f.attributes.position.count,s=new Float32Array(r*3);for(let u=0;u<r;u++)s[u*3]=e,s[u*3+1]=a,s[u*3+2]=c;return f.setAttribute("color",new Mi(s,3)),f}var rr=(t,e,a,c)=>(t.translate(e,a,c),t),Yo=(t,e,a)=>new Yt(t,e,a);function Nh(t){let e=new ta;e.moveTo(t[0],t[1]);for(let a=2;a<t.length;a+=2)e.lineTo(t[a],t[a+1]);return e.closePath(),e}function Dl(t,e,a){let c=new Ca(t,{depth:e,bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelSegments:1,curveSegments:6});return c.translate(0,0,-e/2),c}function Uh(){return Ci([Wn(Yo(1.7,.52,.5),.45,2.6,.7),Wn(Yo(.52,1.7,.5),.45,2.6,.7),Wn(new $i(1.18,.075,5,20),.8,1.6,.9)])}function Hh(){let t=new ta;t.moveTo(0,1.05),t.quadraticCurveTo(.55,.98,.88,.78),t.lineTo(.8,0),t.quadraticCurveTo(.62,-.68,0,-1.08),t.quadraticCurveTo(-.62,-.68,-.8,0),t.lineTo(-.88,.78),t.quadraticCurveTo(-.55,.98,0,1.05);let e=new ta;return e.moveTo(0,.68),e.lineTo(.48,.5),e.lineTo(.43,-.02),e.quadraticCurveTo(.33,-.42,0,-.68),e.quadraticCurveTo(-.33,-.42,-.43,-.02),e.lineTo(-.48,.5),e.lineTo(0,.68),Ci([Wn(Dl(t,.28,.06),.3,.8,2.4),Wn(Dl(e,.5,.03),.9,1.9,3.8)])}function Oh(){let t=[];for(let a=0;a<3;a++){let c=a*Math.PI*2/3,f=Math.cos(c)*.34,r=Math.sin(c)*.34;t.push(Wn(rr(new fn(.18,.18,1.3,8),f,-.1,r),1,.95,.9)),t.push(Wn(rr(new Qi(.18,.42,8),f,.76,r),3,1.25,.28)),t.push(Wn(rr(Yo(.5,.26,.04),f,-.68,r),.5,.45,.4))}let e=new $i(.6,.075,5,16);return e.rotateX(Math.PI/2),e.translate(0,.1,0),t.push(Wn(e,2.6,1.1,.22)),Ci(t)}function Fh(){let t=Nh([-.1,1.15,.45,1.15,.1,.2,.5,.2,-.35,-1.2,-.05,-.15,-.45,-.15]);return Ci([Wn(Dl(t,.3,.05),.5,2.4,3.2),Wn(new $i(1.2,.06,4,20),.25,.9,1.2)])}function kh(){let t=new fn(.85,.85,.2,14);t.rotateX(Math.PI/2);let e=new sr(.4,0);return e.scale(1,1,.5),Ci([Wn(t,1.9,1.45,.25),Wn(new $i(.85,.075,4,18),3,2.4,.5),Wn(e,3.2,2.6,.8)])}function Bh(){let t=new sr(.8,0);t.scale(1,1.45,1);let e=new $i(1.2,.06,4,22);e.rotateX(Math.PI/2);let a=new $i(1.05,.05,4,20);return a.rotateX(Math.PI/2+.9),a.rotateY(.6),Ci([Wn(t,3.2,.6,2.8),Wn(e,2.2,.8,2.2),Wn(a,1.6,.5,1.8)])}function Gh(){let t=[Wn(Yo(1.42,1.42,1.42),.32,.22,.06)],e=.76,a=.17,c=1.68;for(let f of[-e,e])for(let r of[-e,e])t.push(Wn(rr(Yo(c,a,a),0,f,r),2.8,1.9,.35)),t.push(Wn(rr(Yo(a,c,a),f,0,r),2.8,1.9,.35)),t.push(Wn(rr(Yo(a,a,c),f,r,0),2.8,1.9,.35));for(let f of[-1,1])t.push(Wn(rr(Yo(.7,.18,.06),0,0,f*.73),3.2,2.6,1),Wn(rr(Yo(.18,.7,.06),0,0,f*.73),3.2,2.6,1)),t.push(Wn(rr(Yo(.06,.18,.7),f*.73,0,0),3.2,2.6,1),Wn(rr(Yo(.06,.7,.18),f*.73,0,0),3.2,2.6,1));return Ci(t)}function zh(){let t=(c,f)=>{let r=c.attributes.position,s=c.attributes.color;for(let u=0;u<r.count;u++){let d=f*Math.pow(1-Ft(r.getY(u),0,1),1.6);s.setXYZ(u,d,d,d)}return c},e=new fn(1,1,1,10,1,!0);e.translate(0,.5,0);let a=new fn(.32,.32,1,6,1,!0);return a.translate(0,.5,0),Ci([t(Wn(e,1,1,1),.55),t(Wn(a,1,1,1),1.4)])}var Vh={repair:Uh,shield:Hh,missiles:Oh,energy:Fh,credits:kh,core:Bh,upgrade:Gh};function yf(t){let e=t.scene,a=new Jo({vertexColors:!0}),c={};for(let se of ko)c[se]=new Ei(Vh[se](),a,ja[se].cap,{colors:!0,parent:e,name:"pickup_"+se});let f=new Jo({vertexColors:!0,transparent:!0,blending:ai,depthWrite:!1,fog:!1,side:Zi}),r=new Ei(zh(),f,Dh,{colors:!0,parent:e,name:"pickupBeacons"}),s={},u={};for(let se of ko){let Te=ja[se].glow;s[se]=new _t(Te[0],Te[1],Te[2]),u[se]=new _t(Te[0]*.2,Te[1]*.2,Te[2]*.2)}let d=[],o=[];for(let se=0;se<Ph;se++)o.push({kind:"",position:new Y,velocity:new Y,life:1/0,age:0,phase:0,slot:-1,beacon:-1,pull:0,attracted:!1,settled:!1,ground:-1/0});let m=new Y,g=new Y,l=new Rn,P=new Po,p=new _t,I=new Y(0,1,0),H=new Y(0,0,0),J=[["credits",46],["energy",12],["missiles",11],["shield",11],["repair",9],["upgrade",3]],G=[];for(let se=0;se<4;se++)G.push({kind:"",position:new Y,label:"",color:"",credits:0,score:0});let ve=0,Pe=0,gt=()=>typeof t.rng=="function"?t.rng():Math.random();function Ve(se,Te,Je){if(!se||se.kind!=="surface"||!se.heightAt)return-1/0;let ze=se.heightAt(Te,Je);if(!Number.isFinite(ze))return-1/0;let je=se.hazardLevel;return je!=null&&Number.isFinite(je)&&ze<je&&(ze=je),ze}function ut(se){let Te=d[se];c[Te.kind].free(Te.slot),Te.beacon>=0&&r.free(Te.beacon),Te.slot=-1,Te.beacon=-1,Te.kind="";let Je=d.length-1;se!==Je&&(d[se]=d[Je]),d.length=Je,o.push(Te)}function He(se){let Te=-1,Je=1/0;for(let ze=0;ze<d.length;ze++){let je=d[ze];if(se&&je.kind!==se)continue;let U=(je.life===1/0?1e6:je.life)+(je.kind==="core"?1e7:0);U<Je&&(Je=U,Te=ze)}return Te}function kt(se,Te,Je){let ze=c[se];if(!ze||!Te)return null;let je=ze.alloc();if(je<0){let st=He(se);if(st<0||(ut(st),je=ze.alloc(),je<0))return null}if(!o.length){let st=He(null);st>=0&&ut(st)}let U=o.pop();if(!U)return ze.free(je),null;U.kind=se,U.slot=je,U.position.set(Te.x,Te.y,Te.z),Je&&Je.velocity?U.velocity.copy(Je.velocity):U.velocity.set(0,0,0),U.life=Je&&Je.life>0?Je.life:1/0,U.age=0,U.phase=gt()*Math.PI*2,U.pull=0,U.attracted=!1,U.settled=!1,U.beacon=ja[se].beacon?r.alloc():-1,U.beacon>=0&&(r.setColor(U.beacon,u[se]),U.beacon>=r.mesh.count&&(r.mesh.count=U.beacon+1)),je>=ze.mesh.count&&(ze.mesh.count=je+1);let et=Ve(t.world,U.position.x,U.position.z);return U.ground=et,Number.isFinite(et)&&U.position.y<et+Il&&(U.position.y=et+Il),d.push(U),Ue(U,t.player),U}function Lt(se){if(!se)return null;let Te=t.player,Je=1,ze=1,je=1,U=1;Te&&(Je=Te.maxHull?Te.hull/Te.maxHull:1,ze=Te.maxShield?Te.shield/Te.maxShield:1,je=Te.maxMissiles?Te.missiles/Te.maxMissiles:1,U=Te.energy!=null?Te.energy:1),J[0][1]=46,J[1][1]=12*(U<.4?1.6:1),J[2][1]=11*(je<.35?2:1),J[3][1]=11*(ze<.4?1.6:1),J[4][1]=9*(1+2*(1-Ft(Je,0,1))),J[5][1]=3;let et=aa(gt,J),st=kt(et,se,null);if(!st)return null;st.life=Lh;let Ct=gt()*Math.PI*2,Ke=3+gt()*6;return st.velocity.set(Math.cos(Ct)*Ke,Number.isFinite(st.ground)?9+gt()*5:(gt()-.5)*Ke,Math.sin(Ct)*Ke),st}function Ue(se,Te){let ze=ja[se.kind].size;if(se.age<.35){let st=se.age/.35;ze*=.2+.8*(1+2.2*(st-1)**3+1.2*(st-1)**2)}se.life<Ih&&Math.sin(se.life*16)<-.2&&(ze=1e-4);let je=Pe*(se.kind==="credits"?2.8:se.kind==="core"?.9:1.5)+se.phase,U=se.kind==="credits"?0:.22*Math.sin(Pe*1.3+se.phase);P.set(U,je,0),l.setFromEuler(P),m.copy(se.position),se.attracted||(m.y+=Math.sin(Pe*2.4+se.phase)*.35),c[se.kind].setTransform(se.slot,m,l,ze);let et=(.82+.25*Math.sin(Pe*4+se.phase))*(se.attracted?1.4:1);if(c[se.kind].setColor(se.slot,p.setRGB(et,et,et)),se.beacon>=0){let st=2.2;if(Te&&Te.position){let Ke=Te.position.x-se.position.x,pt=Te.position.z-se.position.z;st=.35+1.85*Ft((Math.sqrt(Ke*Ke+pt*pt)-15)/60,0,1)}let Ct=Number.isFinite(se.ground)?se.ground:se.position.y-40;m.set(se.position.x,Ct,se.position.z),g.set(st,Number.isFinite(se.ground)?220:120,st),r.setTransform(se.beacon,m,null,ze>.001?g:H)}}function xt(se,Te){let Je=Te.player,ze=Je&&Je.applyPickup?Je.applyPickup(se.kind):null,je="",U=ja[se.kind].color,et=0;switch(se.kind){case"repair":je=ze>0?"+"+Math.round(ze)+" HULL":"HULL REPAIRED";break;case"shield":je="SHIELDS RECHARGED";break;case"missiles":je=ze>0?"+"+Math.round(ze)+" MISSILES":"MISSILES FULL";break;case"energy":je="ENERGY RESTORED";break;case"credits":et=Math.round((20+8*(Te.difficulty||0))/5)*5,je="+"+et+" CREDITS";break;case"core":je="DATA CORE SECURED";break;case"upgrade":{let Ke=typeof ze=="string"?fa[ze]:null;Ke?(je=bf(Ke.id,Je.upgrades&&Je.upgrades[Ke.id]||1).toUpperCase(),U=Ke.color):je="SYSTEMS RESTORED";break}}Te.audio&&Te.audio.play(se.kind==="upgrade"||se.kind==="core"?"upgrade":"pickup");let st=Te.fx;st&&(st.sparks&&st.sparks(se.position,I,s[se.kind],se.kind==="credits"?8:14),(se.kind==="upgrade"||se.kind==="core")&&st.shockwave&&st.shockwave(se.position,.8,s[se.kind]));let Ct=G[ve=ve+1&3];Ct.kind=se.kind,Ct.position.copy(se.position),Ct.label=je,Ct.color=U,Ct.credits=et,Ct.score=se.kind==="core"?100:se.kind==="upgrade"?50:20,Te.events&&Te.events.emit("pickupCollected",Ct)}function ot(se,Te){if(Te=Te||t,!(se>0))return;Pe+=se;let Je=Te.player,ze=Te.world,je=!!(Je&&Je.alive!==!1&&Je.position),U=je?Je.stats&&Je.stats.magnetRadius||30:0,et=U*U,st=Rf*Rf,Ct=Math.exp(-1.6*se);for(let Ke=d.length-1;Ke>=0;Ke--){let pt=d[Ke];if(pt.age+=se,pt.life!==1/0&&(pt.life-=se,pt.life<=0)){ut(Ke);continue}let un=0,zt=0,Ht=0,Bt=1/0;if(je){if(un=Je.position.x-pt.position.x,zt=Je.position.y-pt.position.y,Ht=Je.position.z-pt.position.z,Bt=un*un+zt*zt+Ht*Ht,Bt<st){xt(pt,Te),ut(Ke);continue}!pt.attracted&&Bt<et&&(pt.attracted=!0,pt.pull=25)}if(pt.attracted&&je){let bt=Math.sqrt(Bt);pt.pull=Math.min(pt.pull+170*se,(Je.speed||0)+95);let Vt=Math.min(bt,pt.pull*se);pt.position.x+=un/bt*Vt,pt.position.y+=zt/bt*Vt,pt.position.z+=Ht/bt*Vt;let Mt=Je.position.x-pt.position.x,X=Je.position.y-pt.position.y,Q=Je.position.z-pt.position.z;if(Mt*Mt+X*X+Q*Q<st){xt(pt,Te),ut(Ke);continue}}else if(!pt.settled){pt.position.addScaledVector(pt.velocity,se),pt.velocity.multiplyScalar(Ct);let bt=Ve(ze,pt.position.x,pt.position.z);if(pt.ground=bt,Number.isFinite(bt)){let Vt=bt+Il;pt.position.y>Vt+.02?pt.velocity.y-=28*se:(pt.position.y=Vt,pt.velocity.y<0&&(pt.velocity.y=0),pt.velocity.lengthSq()<.05&&(pt.settled=!0))}else pt.velocity.lengthSq()<4e-4&&(pt.settled=!0)}Ue(pt,je?Je:null)}be();for(let Ke=0;Ke<ko.length;Ke++)c[ko[Ke]].commit();r.commit()}let Ie={};function be(){let se=-1;for(let Te=0;Te<ko.length;Te++)Ie[ko[Te]]=-1;for(let Te=0;Te<d.length;Te++){let Je=d[Te];Je.slot>Ie[Je.kind]&&(Ie[Je.kind]=Je.slot),Je.beacon>se&&(se=Je.beacon)}for(let Te=0;Te<ko.length;Te++)c[ko[Te]].mesh.count=Ie[ko[Te]]+1;r.mesh.count=se+1}function rt(){for(;d.length;)ut(d.length-1);for(let se of ko)c[se].clear(),c[se].commit();r.clear(),r.commit(),be()}return be(),{spawn:kt,drop:Lt,update:ot,clear:rt,list:d,meshes:ko.map(se=>c[se].mesh).concat([r.mesh]),dispose(){for(let se of ko)c[se].dispose();r.dispose()}}}var Ko={desert:{id:"desert",name:"DUNE WASTES",skyTop:11034682,skyHorizon:15843466,fogColor:14656622,fogNear:150,fogFar:1250,sunColor:16769200,sunIntensity:3.1,sunElevation:.7,sunAzimuth:2.3,ambientSky:16764828,ambientGround:8010786,ambientIntensity:1.05,gravity:9,traction:1,terrain:{style:"dunes",scale:.002380952380952381,height:110,roughness:.45,ridges:.15,plateaus:.8,rim:235},palette:{height:[[-30,7220244],[6,11094047],[24,13134127],[48,14190410],[70,13072964],[100,10902068],[150,10113586],[260,12749926]],slope:9059360,slope2:6170132,slopeLo:.16,slopeHi:.42,strata:1,jitter:.07,noise:9,crater:3021328,shore:null,glow:null},hazard:null,weather:{kind:"dust",color:15250556,count:240,size:2.6,opacity:.2,box:190,wind:[17,.6,7],flutter:1.5},clouds:{color:16043938,opacity:.4,height:345,cover:.5,scale:1500},skyBody:{dir:[-.55,.32,-.77],size:.085,color:14732216},wall:16752736,propColors:{rock:10902068,sandbags:11573868,concrete:10127986,foliage:6978106,accent:16736448},props:{bunker:3,barricade:5,sandbags:5,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:5,hoodoo:4,cactus:3},planetLook:{paint:"mars",stops:[[0,5118988],[.35,10239771],[.6,13597242],[.82,15117678],[1,16177574]],atmo:{c:[1,.6,.32],p:2.4,s:1.5,k:1.035},clouds:!1,emissive:null,moon:[[0,3813418],[.6,8023136],[1,11049612]]}},ice:{id:"ice",name:"FROZEN REACH",skyTop:5211844,skyHorizon:14478584,fogColor:13032426,fogNear:90,fogFar:980,sunColor:15398143,sunIntensity:2.7,sunElevation:.32,sunAzimuth:.6,ambientSky:13822207,ambientGround:5929624,ambientIntensity:1.25,gravity:8,traction:.35,terrain:{style:"glacier",scale:.0025,height:170,roughness:.55,ridges:.8,plateaus:.1,rim:270},palette:{height:[[-30,6200516],[2.5,8832226],[5,13625076],[12,15397624],[60,15922938],[120,14543090],[260,16777215]],slope:6981286,slope2:9225958,slopeLo:.2,slopeHi:.5,strata:0,jitter:.05,noise:6,crater:4872810,lake:8175844,shore:null,glow:null},hazard:null,weather:{kind:"snow",color:16777215,count:300,size:.5,opacity:.9,box:120,wind:[-7,-11,4],flutter:1.2},clouds:{color:16054527,opacity:.62,height:340,cover:.46,scale:1300},skyBody:{dir:[.4,.5,-.76],size:.06,color:13162736},wall:8446207,propColors:{rock:6979220,sandbags:10134696,concrete:11055284,foliage:2775626,accent:8450303},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:4,iceSpike:6,pine:4},planetLook:{paint:"earth",sea:.5,clouds:!0,emissive:null,ocean:[[0,10803442],[.5,7515352],[1,3959964]],land:[[0,15266554],[.4,13294829],[.7,10927311],[1,16777215]],desert:14214898,atmo:{c:[.62,.86,1],p:2.2,s:1.8,k:1.035},moon:[[0,6055024],[.5,11187392],[1,15265524]]}},lava:{id:"lava",name:"MAGMA FIELDS",skyTop:1836292,skyHorizon:9185806,fogColor:6167050,fogNear:70,fogFar:900,sunColor:16752752,sunIntensity:1.9,sunElevation:.36,sunAzimuth:4.1,ambientSky:16738874,ambientGround:3804164,ambientIntensity:.95,gravity:11,traction:1,terrain:{style:"volcanic",scale:.0025,height:150,roughness:.8,ridges:.6,plateaus:.2,rim:245},palette:{height:[[-30,2755076],[1.5,3805192],[4,2367004],[30,3024934],[70,3814450],[120,4866624],[260,6971482]],slope:1446418,slope2:2234904,slopeLo:.2,slopeHi:.5,strata:0,jitter:.09,noise:8,crater:920072,shore:null,glow:16734740},hazard:{type:"lava",damagePerSec:40},weather:{kind:"ash",color:16747066,count:260,size:.42,opacity:1,box:130,wind:[5,4,-3],flutter:1.6,additive:!0},clouds:{color:3807764,opacity:.6,height:330,cover:.44,scale:1200,under:16734752},skyBody:null,sunSize:2.2,wall:16736288,propColors:{rock:2893348,sandbags:6969930,concrete:5919824,foliage:2763298,accent:16738848},props:{bunker:3,barricade:4,sandbags:4,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:4,basalt:6,vent:3},planetLook:{paint:"rocky",clouds:!1,emissive:[1,.42,.12],stops:[[0,16756800],[.12,14700558],[.22,3936264],[.36,1840660],[.7,3024934],[1,4998208]],atmo:{c:[1,.34,.14],p:2.8,s:1.3,k:1.03},moon:[[0,2235418],[.6,5129280],[1,8023654]]}},jungle:{id:"jungle",name:"TOXIC JUNGLE",skyTop:3110534,skyHorizon:12376238,fogColor:8824964,fogNear:70,fogFar:860,sunColor:16773828,sunIntensity:2.8,sunElevation:.95,sunAzimuth:5.3,ambientSky:13431492,ambientGround:2640410,ambientIntensity:1.1,gravity:10,traction:1,terrain:{style:"hills",scale:.002631578947368421,height:120,roughness:.6,ridges:.4,plateaus:.1,rim:210},palette:{height:[[-30,2763282],[.5,3947544],[3,3825178],[18,2913314],[45,3436582],[80,5138996],[120,6975058],[260,9079414]],slope:4867638,slope2:3824170,slopeLo:.22,slopeHi:.52,strata:0,jitter:.08,noise:7,crater:1972752,shore:5921316,glow:null},hazard:{type:"toxic",damagePerSec:15},weather:{kind:"spores",color:12124010,count:200,size:.34,opacity:1,box:120,wind:[2,1.2,-1.5],flutter:2.2,additive:!0},clouds:{color:14477522,opacity:.55,height:340,cover:.48,scale:1300},skyBody:{dir:[-.35,.42,.84],size:.16,color:14081220},wall:10157920,propColors:{rock:5921352,sandbags:9079386,concrete:8027248,foliage:3115580,accent:4259792},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:2,alienTree:7,fern:5,mushroom:3},planetLook:{paint:"earth",sea:.47,clouds:!0,emissive:null,ocean:[[0,3963470],[.5,2248762],[1,797214]],land:[[0,4099628],[.35,2780190],[.6,4880938],[.85,6978122],[1,13686976]],desert:6983228,atmo:{c:[.55,.92,.6],p:2.2,s:1.8,k:1.035},moon:[[0,3815988],[.5,9079420],[1,13158584]]}},ocean:{id:"ocean",name:"ARCHIPELAGO",skyTop:2582204,skyHorizon:12772086,fogColor:11194600,fogNear:220,fogFar:1550,sunColor:16775920,sunIntensity:3.2,sunElevation:1,sunAzimuth:1.4,ambientSky:12903167,ambientGround:2775674,ambientIntensity:1,gravity:9,traction:1,terrain:{style:"islands",scale:.002777777777777778,height:120,roughness:.5,ridges:.3,plateaus:.2,rim:165},palette:{height:[[-45,664640],[-18,1592940],[-4,3837080],[-.5,12103816],[.5,15259810],[4,14469264],[9,6202422],[40,3835946],[80,6978134],[140,9342076],[260,11052186]],slope:5920328,slope2:7236184,slopeLo:.22,slopeHi:.5,strata:0,jitter:.06,noise:5,crater:2762272,shore:null,glow:null},hazard:{type:"water",damagePerSec:0,slow:.45},weather:{kind:"mist",color:16777215,count:110,size:3.2,opacity:.12,box:200,wind:[9,.5,5],flutter:1},clouds:{color:16777215,opacity:.75,height:350,cover:.52,scale:1500},skyBody:{dir:[.62,.22,-.75],size:.22,color:11059432},wall:6351103,propColors:{rock:6973018,sandbags:11839108,concrete:10132114,foliage:3840570,accent:16769120},props:{bunker:3,barricade:4,sandbags:4,tankWreck:3,crashedHull:1,commTower:2,fuelTank:3,rock:4,palm:7},planetLook:{paint:"earth",sea:.6,clouds:!0,emissive:null,ocean:[[0,2788048],[.5,1401e3],[1,404064]],land:[[0,4889146],[.4,3832362],[.7,9075280],[1,14737616]],desert:14207120,atmo:{c:[.35,.62,1],p:2.2,s:2.2,k:1.035},moon:[[0,3815998],[.5,9211024],[1,14737632]]}},crystal:{id:"crystal",name:"CRYSTAL SPIRES",skyTop:1706556,skyHorizon:10510540,fogColor:6040702,fogNear:110,fogFar:1050,sunColor:13955839,sunIntensity:2.4,sunElevation:.6,sunAzimuth:3.3,ambientSky:13279999,ambientGround:3414614,ambientIntensity:1.15,gravity:5,traction:1,terrain:{style:"plateaus",scale:.002380952380952381,height:150,roughness:.5,ridges:.5,plateaus:1,rim:240},palette:{height:[[-30,1970230],[5,2890316],[30,4597870],[64,6175888],[100,8149682],[140,10124496],[260,13152496]],slope:2758206,slope2:4202586,slopeLo:.2,slopeHi:.48,strata:.6,jitter:.08,noise:6,crater:1182236,shore:null,glow:11559167,glow2:5300479},hazard:null,weather:{kind:"glitter",color:10547455,count:220,size:.3,opacity:1,box:120,wind:[1.5,.8,1],flutter:1.8,additive:!0,twinkle:3},clouds:{color:12884712,opacity:.38,height:345,cover:.52,scale:1400},skyBody:{dir:[.5,.36,.79],size:.2,color:14708928},wall:13664511,propColors:{rock:4863078,sandbags:9075354,concrete:8024200,foliage:8014512,accent:6353151},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:3,crystal:7,spire:3},planetLook:{paint:"rocky",clouds:!1,emissive:[.5,.28,.85],stops:[[0,1378344],[.3,3807850],[.55,6961834],[.75,10514656],[.9,14201087],[1,8450303]],atmo:{c:[.78,.48,1],p:2.4,s:1.7,k:1.035},moon:[[0,2761272],[.5,6969990],[1,12101848]]}}};var ua=Math.PI/180,lo={cruise:70,boostSpeed:150,brakeSpeed:25,turnRate:1.8,boostDrain:.24,fireRate:7,damage:10,boltSpeed:450,boltLife:1.7,maxHull:100,maxShield:100,shieldRegen:14,shieldRegenDelay:3,maxMissiles:6,missileDamage:60,magnetRadius:30},Wh=.13,Xh=.6,qh=.3,Yh=6,Kh=2.4,wf=1.9,Za=4,jh=1.7,Zh=.7,Af=40,Qh=10,Cf=9,$h=3,Jh=.1,em=3.2,tm=2,nm=24,Pf=1.1,im=75,Lf=27,om=.45,rm=.05,am=.2,sm=1,lm=.4,cm=900,If=700,Df=900,fm=1050,Nf=.6,um=Math.cos(4*ua),Uf=Math.cos(6*ua),Hf=Math.cos(18*ua),dm=Math.cos(25*ua),pm=Math.cos(9*ua),Nl=320,Of=5*ua,hm=.3,Ff=new Y(-2,-.08,-1.95),kf=new Y(2,-.08,-1.95),Bf=new Y(0,-.42,-3.05),mm=new Y(-1.3,-.55,-.5),gm=new Y(1.3,-.55,-.5),Gf=new _t(.35,2.4,3.2),_m=new _t(1.1,1.7,4.4),Ul=new _t(.37,.89,1),zf=new _t(3,1.5,.5),Em=new _t(1.6,2.2,2.6),vm=new _t(2.4,2.6,3.2),xm=new _t(.6,.65,.75);function Kr(t,e,a,c){let f=t.index?t.toNonIndexed():t;for(let u of Object.keys(f.attributes))u!=="position"&&u!=="normal"&&f.deleteAttribute(u);f.attributes.normal||f.computeVertexNormals();let r=f.attributes.position.count,s=new Float32Array(r*3);for(let u=0;u<r;u++)s[u*3]=e,s[u*3+1]=a,s[u*3+2]=c;return f.setAttribute("color",new Mi(s,3)),f}function Vf(t,e,a,c){let f=t.attributes.position,r=t.attributes.color;for(let s=0;s<f.count;s++){let u=Math.pow(1-Ft((f.getZ(s)-e)/(a-e),0,1),c);r.setXYZ(s,r.getX(s)*u,r.getY(s)*u,r.getZ(s)*u)}return t}var xi=(t,e,a,c)=>(t.translate(e,a,c),t),Ir=t=>(t.rotateX(Math.PI/2),t),Bo=(t,e,a)=>new Yt(t,e,a);function Wf(t){let e=new ta;e.moveTo(t[0],t[1]);for(let a=2;a<t.length;a+=2)e.lineTo(t[a],t[a+1]);return e.closePath(),e}function Mm(t,e,a,c,f,r,s,u){let d=new Y(t,e,a),o=new Y(c,f,r),m=new Y().subVectors(o,d),g=Bo(s,u,m.length());return g.applyQuaternion(new Rn().setFromUnitVectors(new Y(0,0,1),m.normalize())),xi(g,(t+c)/2,(e+f)/2,(a+r)/2)}function Sm(){let t=[],e=[],a=[],c=(be,rt)=>t.push(Kr(be,rt[0],rt[1],rt[2])),f=(be,rt)=>e.push(Kr(be,rt[0],rt[1],rt[2])),r=[.8,.82,.88],s=[.6,.63,.7],u=[.2,.22,.26],d=[.14,.15,.18],o=[.12,.52,.7],m=[.95,.42,.12],g=[.85,.86,.9],l=[.35,2,2.8],P=[.3,1.5,2.1],p=[1.2,2.6,3.2],I=[[0,-2.95],[.42,-2.9],[.6,-2.55],[.74,-1.6],[.78,-.5],[.72,.6],[.6,1.5],[.44,2.3],[.26,2.85],[.08,3.2],[0,3.28]],H=new Pa(I.map(be=>new $o(be[0],be[1])),10);H.rotateX(-Math.PI/2),H.scale(1,.72,1),c(H,r),c(xi(Bo(.34,.26,2.3),0,.5,1.15),s),c(xi(Bo(.5,.16,.8),0,-.4,-1.1),u),c(xi(Ir(new fn(.06,.06,.8,6)),0,-.42,-2.6),d),c(xi(Bo(.05,.4,.05),0,.82,1.7),u);for(let be of[-1,1]){let rt=new Ca(Wf([be*.55,-.5,be*3.75,1.25,be*3.95,1.95,be*.55,2.35]),{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.05,bevelSegments:1});rt.rotateX(Math.PI/2),rt.translate(0,-.06,0),c(rt,s),c(xi(Bo(.9,.04,.42),be*3.2,0,1.62),o),f(Mm(be*.62,0,-.53,be*3.74,0,1.2,.07,.05),l),c(xi(Ir(new fn(.46,.5,2.7,12)),be*.98,-.1,1.6),s),c(xi(Ir(new fn(.53,.53,.2,12)),be*.98,-.1,.22),u),c(xi(Ir(new fn(.41,.47,.42,12)),be*.98,-.1,3.13),u),f(xi(new $i(.42,.045,5,14),be*.98,-.1,3.35),l),c(xi(Ir(new fn(.17,.2,1.4,8)),be*2,-.08,.35),u),c(xi(Ir(new fn(.06,.07,1.5,6)),be*2,-.08,-1.05),d),f(xi(Ir(new fn(.085,.085,.12,6)),be*2,-.08,-1.82),p);let se=new Ca(Wf([0,0,1.35,0,1.5,1.15,1.05,1.18]),{depth:.08,bevelEnabled:!1});se.translate(0,0,-.04),se.rotateY(-Math.PI/2),se.rotateZ(-be*.3),se.translate(be*.98,.3,1.45),c(se,o),f(xi(Bo(.07,.05,.42),be*1.32,1.42,2.72),l);let Te=Bo(.95,.05,.42);Te.rotateY(be*.35),Te.translate(be*.62,-.02,-1.7),c(Te,s),c(xi(Bo(.08,.22,.7),be*1.3,-.28,-.1),u),c(xi(Ir(new fn(.11,.11,1.3,8)),be*1.3,-.5,-.2),g);let Je=new Qi(.11,.3,8);Je.rotateX(-Math.PI/2),Je.translate(be*1.3,-.5,-1),c(Je,m),c(xi(Bo(.16,.12,.85),be*3.88,-.12,1.6),u),a.push(Kr(xi(new vo(.13,0),be*3.9,-.06,1.15),be<0?3:.3,be<0?.25:3,be<0?.2:.55)),f(xi(Bo(.04,.05,2.2),be*.78,.02,.2),P),f(xi(Bo(.035,.035,2),be*.54,.36,-.95),P)}f(xi(Bo(.06,.035,1.9),0,.64,1.15),P),a.push(Kr(xi(new vo(.1,0),0,.7,2.3),2.6,2.6,2.6));let J=new La({vertexColors:!0,metalness:.5,roughness:.42,flatShading:!0}),G=new La({color:729650,metalness:.9,roughness:.1,emissive:new _t(.03,.2,.3)}),ve=new Jo({vertexColors:!0}),Pe=new Jo({vertexColors:!0}),gt=new Jo({vertexColors:!0,transparent:!0,blending:ai,depthWrite:!1,side:Zi,fog:!1}),Ve=new xo(.5,14,7,0,Math.PI*2,0,Math.PI/2);Ve.scale(1.12,.95,2.5),Ve.translate(0,.33,-.95);let ut=new Qi(.38,1,12,1,!0);ut.rotateX(Math.PI/2),ut.translate(0,0,.5);let He=new Qi(.2,.7,10,1,!0);He.rotateX(Math.PI/2),He.translate(0,0,.35);let kt=new ms(.37,14),Lt=Ci([Vf(Kr(ut,.45,1.8,2.8),0,1,1.3),Vf(Kr(He,1.6,2.5,3.2),0,.7,1),Kr(kt,1.1,2,2.8)]),Ue=new io,xt=[new Jn(Ci(t),J),new Jn(Ve,G),new Jn(Ci(e),ve),new Jn(Ci(a),Pe)];for(let be of xt)Ue.add(be);let ot=[];for(let be of[-1,1]){let rt=new Jn(Lt,gt);rt.position.set(be*.98,-.1,3.35),rt.renderOrder=2,Ue.add(rt),ot.push(rt)}let Ie=0;return Ue.traverse(be=>{be.isMesh&&(Ie+=(be.geometry.index?be.geometry.index.count:be.geometry.attributes.position.count)/3)}),{group:Ue,engines:ot,hullMat:J,engineMat:gt,navMat:Pe,tris:Ie}}function Xf(t){let e=Sm(),a=new io;a.name="player";let c=new io;c.name="player-visual",c.add(e.group),a.add(c),a.userData.engines=e.engines,a.userData.visual=c,a.userData.bank=0,a.userData.triangles=e.tris,t.scene&&t.scene.add(a);let f=a.position,r=a.quaternion,s=new Y,u={},d={},o=t,m=0,g=0,l=0,P=0,p=0,I=0,H=!1,J=0,G=0,ve=0,Pe=0,gt=0,Ve=0,ut=0,He=0,kt=0,Lt=0,Ue=0,xt=0,ot=1,Ie=0,be=0,rt=0,se=0,Te=0,Je=0,ze=0,je=0,U=0,et=0,st=!0,Ct=!1,Ke=new Y,pt=new Y,un=new Y,zt=new Y,Ht=new Y,Bt=new Y,bt=new Y,Vt=new Y,Mt=new Y,X=new Y,Q=new Y,Me=new Y,me=new Y,Ne=new Y,lt=new Y,tt=new Y,y=new Rn,T=new Rn,R=new Po,B=new Bi,$=new Y,Re=new Y(0,1,0),qe=new Y(0,0,1),ht={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1},vt={speed:450,damage:10,life:1.7,color:Gf,size:1,homing:0,target:null},Ze={speed:120,maxSpeed:330,accel:280,turnRate:3.3,damage:60,splash:16,life:4.5,color:null},at=[];for(let N=0;N<8;N++)at.push({amount:0,dir:new Y,shieldOnly:!1,source:null});let Le=0,O={object:a,position:f,velocity:s,quaternion:r,radius:2.6,alive:!0,hull:100,maxHull:100,shield:100,maxShield:100,energy:1,missiles:6,maxMissiles:6,speed:0,throttle01:0,boosting:!1,mode:"space",altitude:0,weaponName:"BLASTER",lockTarget:null,lockProgress:0,locked:!1,aimTarget:null,aimPoint:new Y,stats:u,upgrades:d,lastUpgrade:null,bank:0,boundaryWarning:0,hazard:null,invuln:0,jumpReady:1,forward(N){return(N||new Y).set(0,0,-1).applyQuaternion(r)},up(N){return(N||new Y).set(0,1,0).applyQuaternion(r)},right(N){return(N||new Y).set(1,0,0).applyQuaternion(r)},update:K,setMode:ke,placeAt:Oe,damage:Pn,applyPickup:qn,applyUpgrade:kn,setVisible:We,reset:ce};function Jt(N){let ne=o.audio;ne&&ne.play&&ne.play(N)}let Kt=N=>d[N]|0;function En(){let N=Kt("engine"),ne=Kt("plasma"),pe=Kt("regen"),_e=Kt("missiles");u.cruise=lo.cruise*(1+.07*N),u.boostSpeed=lo.boostSpeed*(1+.08*N),u.brakeSpeed=lo.brakeSpeed,u.turnRate=lo.turnRate*(1+.06*N),u.boostDrain=lo.boostDrain*(1-.15*N),u.fireRate=lo.fireRate*(1+.2*Kt("rapid")),u.plasma=ne,u.damage=lo.damage*(1+.15*Kt("power"))*(1+.35*ne),u.boltSpeed=lo.boltSpeed,u.boltSize=1+.3*ne,u.boltLife=lo.boltLife,u.spread=Kt("spread"),u.twin=Kt("twin"),u.homing=.15*Kt("homing"),u.maxHull=lo.maxHull+25*Kt("hull"),u.maxShield=lo.maxShield+25*Kt("shield"),u.shieldRegen=lo.shieldRegen*(1+.4*pe),u.shieldRegenDelay=lo.shieldRegenDelay-.6*pe,u.maxMissiles=lo.maxMissiles+2*_e,u.missileDamage=lo.missileDamage*(1+.25*_e),u.magnetRadius=lo.magnetRadius+25*Kt("magnet"),u.armor=.1*Kt("armor"),O.maxHull=u.maxHull,O.maxShield=u.maxShield,O.maxMissiles=u.maxMissiles}function gn(){let N=Kt("twin"),ne=Kt("plasma")>0?"PLASMA":"BLASTER";N>=2?ne="TRI "+ne:N===1&&(ne="TWIN "+ne),Kt("spread")>0&&(ne+=" + SPREAD"),Kt("homing")>0&&(ne="SEEKER "+ne),O.weaponName=ne}function kn(N){let ne=fa[N];if(!ne)return!1;let pe=d[N]|0;if(pe>=ne.maxLevel)return!1;d[N]=pe+1;let _e=O.maxHull,Xe=O.maxShield,ue=O.maxMissiles;return En(),O.hull=Math.min(O.maxHull,O.hull+(O.maxHull-_e)+(N==="hull"?25:0)),O.shield=N==="shield"?O.maxShield:Math.min(O.maxShield,O.shield+(O.maxShield-Xe)),O.missiles=N==="missiles"?O.maxMissiles:Math.min(O.maxMissiles,O.missiles+(O.maxMissiles-ue)),O.lastUpgrade=N,gn(),!0}function qn(N){switch(N){case"repair":{let ne=Math.max(0,Math.min(O.maxHull-O.hull,Math.max(30,O.maxHull*.35)));return O.hull+=ne,ne}case"shield":{let ne=Math.max(0,O.maxShield-O.shield);return O.shield=O.maxShield,He=0,ne}case"missiles":{let ne=Math.max(0,Math.min(O.maxMissiles-O.missiles,4));return O.missiles+=ne,ne}case"energy":return O.energy=1,H=!1,1;case"upgrade":{let ne=Ns(o.rng,d,1);return ne.length&&kn(ne[0])?ne[0]:(O.hull=O.maxHull,O.shield=O.maxShield,O.missiles=O.maxMissiles,null)}default:return 0}}function Pn(N,ne,pe){if(!O.alive||!(N>0))return 0;let _e=pe==="hazard";if(!_e&&O.invuln>0)return 0;N*=1-(u.armor||0),ne&&typeof ne.x=="number"?me.set(ne.x-f.x,ne.y-f.y,ne.z-f.z):pe&&pe.position?me.subVectors(pe.position,f):_e?me.set(0,-1,0):me.set(0,0,-1).applyQuaternion(r),me.lengthSq()<1e-8&&me.set(0,0,-1).applyQuaternion(r),me.normalize();let Xe=Math.min(Math.max(0,O.shield),N);O.shield-=Xe;let ue=N-Xe;O.hull-=ue,He=u.shieldRegenDelay;let re=ue<=1e-6;_e||(O.invuln=re?rm:am);let Dt=o.fx;Ne.copy(f).addScaledVector(me,O.radius*1.15),Dt&&(Xe>0&&Dt.shieldHit&&Dt.shieldHit(Ne,me),ue>0&&Dt.sparks&&Dt.sparks(Ne,me,zf,10)),ue>0&&(et=1),(!_e||Ue<=0)&&(Jt(re?"shieldHit":"hit"),_e&&(Ue=.8));let Qe=at[Le=Le+1&7];return Qe.amount=N,Qe.dir.copy(me),Qe.shieldOnly=re,Qe.source=pe||null,o.events&&o.events.emit("playerHit",Qe),O.hull<=0?Ln():O.hull<O.maxHull*.25&&Ie<=0&&(Jt("alarm"),Ie=5),N}function Ln(){if(!O.alive)return;O.alive=!1,O.hull=0,O.boosting=!1,W(),O.aimTarget=null;let N=o.fx;N&&(N.explosion&&N.explosion(f,3.2,vm),N.debris&&N.debris(f,26,xm),N.shockwave&&N.shockwave(f,2.4,Ul)),Jt("explosionL"),a.visible=!1,o.events&&o.events.emit("playerDied",{position:f.clone()})}function i(N,ne,pe){let _e=u;O.boosting=!!ne.boost&&!H&&O.energy>0,O.boosting?(O.energy-=_e.boostDrain*N,O.energy<=0&&(O.energy=0,H=!0),J=0):(J+=N,J>Xh&&(O.energy=Math.min(1,O.energy+Wh*N)),H&&O.energy>=qh&&(H=!1));let Xe=(O.boosting?_e.boostSpeed:ne.brake?_e.brakeSpeed:_e.cruise)*pe;I=Si(I,Xe,Xe>I?O.boosting?2.2:1.3:2.6,N)}function E(N,ne){let pe=u;i(N,ne,1),Ke.set(0,0,-1).applyQuaternion(r),pt.set(0,1,0).applyQuaternion(r),un.set(1,0,0).applyQuaternion(r);let _e=pe.turnRate*(O.boosting?.82:ne.brake?1.2:1),Xe=Ft(ne.steerY||0,-1,1)*_e,ue=-Ft(ne.steerX||0,-1,1)*_e;O.boundaryWarning=0;let re=o.world;if(re&&re.bounds&&re.bounds.radius>0){let nn=re.bounds.center||$,Mn=re.bounds.radius;Ht.subVectors(nn,f);let Gt=Ht.length();if(O.boundaryWarning=ka(Mn*.9,Mn,Gt),Gt>Mn){let Ut=Ft((Gt-Mn)/180,.15,1);Ht.multiplyScalar(1/Gt);let on=Ht.dot(un),Zt=Ht.dot(pt),an=Ht.dot(Ke),pn=Math.atan2(-on,an),Wt=Math.atan2(Zt,Math.sqrt(on*on+an*an));ue=ue*(1-.75*Ut)+Ft(pn*1.6,-1,1)*_e*Ut,Xe=Xe*(1-.75*Ut)+Ft(Wt*1.6,-1,1)*_e*Ut}}m=Si(m,Xe,10,N),g=Si(g,ue,10,N);let Dt=Math.sqrt(Math.max(0,1-Ke.y*Ke.y)),Qe=Math.atan2(un.y,pt.y);l=Si(l,Ft(-Kh*Qe,-wf,wf)*Dt,6,N),R.set(m*N,g*N,l*N,"YXZ"),r.multiply(y.setFromEuler(R)).normalize(),Ke.set(0,0,-1).applyQuaternion(r);let Pt=1-Math.exp(-Yh*N);s.x+=(Ke.x*I-s.x)*Pt,s.y+=(Ke.y*I-s.y)*Pt,s.z+=(Ke.z*I-s.z)*Pt,f.addScaledVector(s,N);let qt=re&&re.planet;O.altitude=qt&&qt.position?Math.max(0,f.distanceTo(qt.position)-(qt.radius||0)):0}function L(N,ne){let pe=u,_e=o.world;i(N,ne,ot);let Xe=pe.turnRate*(O.boosting?.85:1),ue=-Ft(ne.steerX||0,-1,1)*Xe;if(O.boundaryWarning=0,_e&&_e.bounds&&_e.bounds.radius>0){let pi=_e.bounds.center||$,mo=_e.bounds.radius,Go=pi.x-f.x,Zo=pi.z-f.z,Ho=Math.sqrt(Go*Go+Zo*Zo);if(O.boundaryWarning=ka(mo*.9,mo,Ho),Ho>mo){let _=Ft((Ho-mo)/120,.15,1),V=Ba(Math.atan2(-Go,-Zo)-P);ue=ue*(1-.75*_)+Ft(V*1.6,-1,1)*Xe*_}}g=Si(g,ue,9,N),P=Ba(P+g*N),p=Si(p,Ft(ne.steerY||0,-1,1)*Zh,4.5,N),m=0,l=0,R.set(p,P,0,"YXZ"),r.setFromEuler(R);let re=-1/0,Dt=-1/0;_e&&_e.heightAt&&(re=_e.heightAt(f.x,f.z),Dt=_e.heightAt(f.x+s.x*.25,f.z+s.z*.25),Number.isFinite(re)||(re=-1/0),Number.isFinite(Dt)||(Dt=re));let Qe=Math.max(re,Dt),Pt=Number.isFinite(re)&&Number.isFinite(Dt)?Ft((Dt-re)/.25,-80,80):0,qt=!1;Ct=!1;let nn=_e?_e.hazardLevel:null;if(nn!=null&&Number.isFinite(nn)&&Qe<nn&&(Ct=!0,Qe=nn,Pt=0,_e.hazardAt)){lt.set(f.x,nn-.5,f.z);let pi=_e.hazardAt(lt);qt=!!(pi&&pi.damagePerSec>0)}let Mn=qt?jh:Za,Gt=f.y-Qe,Ut=Math.cos(p),on=-Math.sin(P)*Ut,Zt=-Math.cos(P)*Ut,an=1-Math.exp(-em*k(_e)*N);if(s.x+=(on*I-s.x)*an,s.z+=(Zt*I-s.z)*an,ne.jump&&Pe<=0){s.y=Math.max(s.y,0)+nm,Pe=Pf,gt=.35,Jt("jump");let pi=o.fx;pi&&pi.shockwave&&Number.isFinite(Qe)&&Gt<12&&(zt.set(f.x,Qe+.3,f.z),pi.shockwave(zt,.45,Ul))}let pn=-9;_e&&_e.gravityAt&&(_e.gravityAt(f,Mt),pn=Mt.y),pn*=tm;let Wt=pn,An=s.y,Nn=An-Pt,jn=I*Math.sin(p),di=p>.06;if(di&&(Wt-=pn*Math.min(1,p/.3),jn>An&&(Wt+=(jn-An)*$h)),gt>0||di||Gt>Mn+9||Nn>4&&Gt>Mn+.8)p<-.06&&An>jn&&(Wt+=(jn-An)*2.2),Gt<Mn+3&&Nn<0&&(Wt+=Af*Math.max(0,Mn-Gt)-Cf*1.2*Nn);else{Wt-=pn;let pi=Mn-Gt;Wt+=(pi>0?Af:Qh)*pi-Cf*Nn}if(Wt-=An*Jh,s.y+=Wt*N,f.addScaledVector(s,N),Number.isFinite(Qe)){let pi=Qe+(qt?-.4:.9);f.y<pi&&(f.y=pi,s.y<Pt&&(s.y=Math.max(0,Pt)))}O.altitude=Number.isFinite(Qe)?f.y-Qe:0,rt-=N,Ct&&!qt&&O.altitude<Mn+2.5&&I>35&&rt<=0&&o.fx&&o.fx.sparks&&(rt=.06,zt.set(f.x,Qe+.15,f.z),o.fx.sparks(zt,Re,Em,3))}function k(N){if(!N)return 1;if(typeof N.traction=="number")return N.traction;let ne=N.envId&&Ko[N.envId];return ne&&typeof ne.traction=="number"?ne.traction:1}function Z(N){if(!O.alive||O.mode!=="hover"||Ve>0||!N)return;let ne=N.strength>0?N.strength:1,pe=ne<6?ne*im:ne,_e=0,Xe=1,ue=0,re=N.dir;if(re&&(re.x||re.y||re.z)){let Qe=Math.sqrt(re.x*re.x+re.y*re.y+re.z*re.z);_e=re.x/Qe,Xe=re.y/Qe,ue=re.z/Qe}s.y<0&&(s.y=0),s.x+=_e*pe,s.y+=Xe*pe,s.z+=ue*pe,gt=1.2,Ve=.6,Jt("jumpPad");let Dt=o.fx;Dt&&Dt.shockwave&&Dt.shockwave(N.position||f,1.2,Ul)}t.events&&t.events.on&&t.events.on("jumpPad",Z);function te(){let N=o.world;if(!(!N||!N.collideSphere))for(let ne=0;ne<3;ne++){let pe=N.collideSphere(f,O.radius,bt);if(!(pe>0))break;bt.lengthSq()<1e-8&&(s.lengthSq()>1e-6?bt.copy(s).negate():bt.set(0,1,0)),bt.normalize(),f.addScaledVector(bt,Math.min(pe,20)+.02);let _e=s.dot(bt);if(_e>=0)continue;let Xe=-_e;if(!(O.mode==="hover"&&bt.y>.62)&&Xe>Lf){if(s.addScaledVector(bt,-_e*(1+om)),I*=.55,O.mode==="space"?(un.set(1,0,0).applyQuaternion(r),pt.set(0,1,0).applyQuaternion(r),g-=bt.dot(un)*2.6,m+=bt.dot(pt)*2.6):g-=(bt.x*Math.cos(P)-bt.z*Math.sin(P))*2.6,ut<=0&&(ut=.4,Vt.copy(f).addScaledVector(bt,-O.radius),O.damage((Xe-Lf)*.55+3,Vt,"collision"),o.fx&&o.fx.sparks&&o.fx.sparks(Vt,bt,zf,16),!O.alive))return}else s.addScaledVector(bt,-_e)}}function b(N){ot=1,O.hazard=null;let ne=o.world;if(!ne||!ne.hazardAt){kt=0;return}lt.copy(f),O.mode==="hover"&&(lt.y-=O.radius*.85);let pe=ne.hazardAt(lt);if(!pe){kt=0,Lt=0;return}O.hazard=pe.type||"hazard",(pe.slow>0||pe.type==="water")&&(ot=1-Ft(pe.slow>0?pe.slow:.45,0,.9));let _e=pe.damagePerSec||0;if(_e>0){if(kt+=_e*N,Lt-=N,Lt<=0){Lt=lm;let Xe=kt;kt=0,O.damage(Xe,null,"hazard")}xt-=N,xt<=0&&o.fx&&o.fx.smoke&&(xt=.15,o.fx.smoke(f,.9))}}function D(N,ne,pe){let _e=N.radius||0,Xe=N.position.x-f.x,ue=N.position.y-f.y,re=N.position.z-f.z,Dt=Xe*Xe+ue*ue+re*re,Qe=pe+_e;if(Dt>Qe*Qe)return!1;let Pt=Xe*Ke.x+ue*Ke.y+re*Ke.z;if(Pt<=0)return!1;let qt=Pt*Math.sqrt(Math.max(0,1-ne*ne))/ne+_e*.75;return Dt-Pt*Pt<=qt*qt}function W(){O.lockTarget=null,O.locked=!1,O.lockProgress=0,Je=0}function A(N,ne){be-=N;let pe=O.lockTarget;pe&&(pe.alive===!1||!pe.position||!D(pe,O.locked?dm:Hf,O.locked?fm:Df))&&(pe=null),!pe&&ne&&(pe=ne.nearestInCone(f,Ke,Hf,Df),pe&&(pe.alive===!1||!pe.position)&&(pe=null)),pe!==O.lockTarget&&(O.lockTarget=pe,O.locked=!1,Je=0,pe&&be<=0&&(Jt("lock"),be=.3)),pe&&!O.locked&&(Je+=N,Je>=Nf&&(O.locked=!0,Jt("locked"))),O.lockProgress=pe?O.locked?1:Je/Nf:0}function le(N,ne,pe){Q.copy(pe).applyQuaternion(T).add(f),Ht.subVectors(X,Q),Ht.lengthSq()<1e-6&&Ht.copy(Ke),Ht.normalize(),N.fireBolt("player",Q,Ht,vt),ne&&ne.muzzle&&ne.muzzle(Q,Ht,vt.color,s)}function de(N,ne,pe){let _e=u,Xe=o.fx;if(T.copy(r).multiply(c.quaternion),vt.speed=pe,vt.life=_e.boltLife,vt.size=_e.boltSize,vt.homing=_e.homing,vt.target=_e.homing>0?ne||(O.locked?O.lockTarget:null):null,vt.color=_e.plasma>0?_m:Gf,vt.damage=_e.damage*(_e.twin>=2?.75:_e.twin===1?.8:1),_e.twin>=1?(le(N,Xe,Ff),le(N,Xe,kf),_e.twin>=2&&le(N,Xe,Bf)):(se^=1,le(N,Xe,se?kf:Ff)),_e.spread>0){vt.damage=_e.damage*.55,vt.life=_e.boltLife*.65,vt.size=_e.boltSize*.85,vt.homing=0,vt.target=null,Q.copy(Bf).applyQuaternion(T).add(f),Ht.subVectors(X,Q).normalize(),Me.set(0,1,0).applyQuaternion(T);for(let ue=1;ue<=_e.spread;ue++)zt.copy(Ht).applyAxisAngle(Me,ue*Of),N.fireBolt("player",Q,zt,vt),zt.copy(Ht).applyAxisAngle(Me,-ue*Of),N.fireBolt("player",Q,zt,vt)}G+=1/_e.fireRate,Jt("laser")}function Ce(N){if(ve=hm,O.missiles<=0||!N||!N.fireMissile){Jt("click");return}T.copy(r).multiply(c.quaternion),Te^=1,Q.copy(Te?gm:mm).applyQuaternion(T).add(f);let ne=O.locked&&O.lockTarget&&O.lockTarget.alive!==!1?O.lockTarget:null;Ze.speed=Math.max(60,I)+45,Ze.damage=u.missileDamage,N.fireMissile("player",Q,Ke,ne,Ze),O.missiles--}function nt(N,ne){G-=N,ve-=N,G<-N&&(G=-N),Ke.set(0,0,-1).applyQuaternion(r);let pe=o.enemies,_e=o.weapons,Xe=!!(pe&&pe.nearestInCone);A(N,Xe?pe:null);let ue=Xe?pe.nearestInCone(f,Ke,um,cm):null;ue&&(ue.alive===!1||!ue.position)&&(ue=null);let re=u.boltSpeed+Math.max(0,s.dot(Ke)),Dt=!1;if(ue){lr(f,ue.position,ue.velocity||$,re,X),Ht.subVectors(X,f);let Pt=Ht.length();Dt=Pt>1&&Ht.dot(Ke)>=Pt*pm}Dt||(ue=null,X.copy(f).addScaledVector(Ke,Nl)),O.aimTarget=ue,O.aimPoint.copy(X);let Qe=!!ne.fire;if(!Qe&&Xe&&G<=0&&o.settings&&o.settings.autoFire){let Pt=ue&&D(ue,Uf,If)?ue:pe.nearestInCone(f,Ke,Uf,If);Qe=!!(Pt&&Pt.alive!==!1)}Qe&&G<=0&&_e&&_e.fireBolt&&de(_e,ue,re),ne.missile&&ve<=0&&Ce(_e)}function z(N){let ne=u,pe=ne.turnRate||1,_e=Ft(I/ne.boostSpeed,0,1),Xe=.93+.07*Math.sin(U*53)*Math.sin(U*37),ue=(.55+_e*.7+(O.boosting?.55:0))*Xe;O.boosting?e.engineMat.color.setRGB(ue*1.3,ue*1.1,ue*.95):e.engineMat.color.setRGB(ue,ue,ue);let re=o.fx;if(re&&re.engineGlow)re.engineGlow(a,.35+_e*.75+(O.boosting?.6:0));else{let qt=(.5+_e*1.1+(O.boosting?.9:0))*Xe;e.engines[0].scale.set(1,1,qt),e.engines[1].scale.set(1,1,qt)}let Dt,Qe=0;if(O.mode==="hover"){let qt=Math.cos(P),nn=-Math.sin(P),Mn=s.x*qt+s.z*nn;Dt=Ft(g/pe,-1.2,1.2)*.62-Ft(Mn/45,-.3,.3);let Gt=o.world;if(Gt&&Gt.groundNormalAt&&!Ct&&O.altitude<Za+7){Gt.groundNormalAt(f.x,f.z,Bt);let Ut=1-Ft((O.altitude-Za)/7,0,1),on=Math.max(.25,Bt.y),Zt=-Math.sin(P),an=-Math.cos(P);Qe=Math.atan(-(Bt.x*Zt+Bt.z*an)/on)*.75*Ut,Dt+=Math.atan(-(Bt.x*qt+Bt.z*nn)/on)*.75*Ut}}else Dt=Ft(g/pe,-1.2,1.2)*.75,Qe=Ft(m/pe,-1,1)*.07;ze=Si(ze,Dt,7,N),je=Si(je,Qe,6,N),c.rotation.set(je,0,ze),a.userData.bank=ze,O.bank=ze;let Pt=U%1.4;e.navMat.color.setScalar(Pt<.09||Pt>.2&&Pt<.27?2.2:.45),et>0&&(et=Math.max(0,et-N*5),e.hullMat.emissive.setRGB(et*1.6,et*.2,et*.12))}function K(N,ne,pe){if(pe&&(o=pe),!(N>0))return;N>.05&&(N=.05);let _e=ne||ht;if(U+=N,!O.alive){O.boosting=!1;return}O.invuln>0&&(O.invuln=Math.max(0,O.invuln-N)),Pe-=N,gt-=N,Ve-=N,ut-=N,Ie-=N,Ue-=N,O.jumpReady=Pe<=0?1:1-Pe/Pf,O.mode==="hover"?L(N,_e):E(N,_e),te(),O.alive&&(b(N),O.alive&&(He-=N,He<=0&&O.shield<O.maxShield&&(O.shield=Math.min(O.maxShield,O.shield+u.shieldRegen*N)),nt(N,_e),z(N),O.speed=s.length(),O.throttle01=Ft(I/u.boostSpeed,0,1)))}function ie(){m=g=l=0,ze=je=0,c.rotation.set(0,0,0),a.userData.bank=0,O.bank=0,gt=0,Pe=0,Ve=0,ut=0,kt=0,Lt=0,ot=1,Ct=!1}function ke(N){let ne=N==="hover"?"hover":"space";tt.set(0,0,-1).applyQuaternion(r),O.mode=ne,ne==="hover"&&(P=Math.atan2(-tt.x,-tt.z),p=0,R.set(0,P,0,"YXZ"),r.setFromEuler(R)),m=g=l=0,gt=0}function Oe(N,ne){if(N&&f.set(N.x,N.y,N.z),ne&&(ne.x||ne.y||ne.z)?tt.set(ne.x,ne.y,ne.z).normalize():tt.set(0,0,-1).applyQuaternion(r),I=u.cruise*.5,O.mode==="hover"){P=Math.atan2(-tt.x,-tt.z),p=0,R.set(0,P,0,"YXZ"),r.setFromEuler(R),s.set(-Math.sin(P)*I,0,-Math.cos(P)*I);let pe=o.world;if(pe&&pe.heightAt){let _e=pe.heightAt(f.x,f.z);pe.hazardLevel!=null&&Number.isFinite(pe.hazardLevel)&&_e<pe.hazardLevel&&(_e=pe.hazardLevel),Number.isFinite(_e)&&(f.y<_e+Za&&(f.y=_e+Za),O.altitude=f.y-_e)}}else B.lookAt($,tt,Math.abs(tt.y)>.99?qe:Re),r.setFromRotationMatrix(B),s.copy(tt).multiplyScalar(I);ie(),W(),O.aimTarget=null,O.invuln=sm,O.speed=I,O.throttle01=Ft(I/u.boostSpeed,0,1),Ke.set(0,0,-1).applyQuaternion(r),O.aimPoint.copy(f).addScaledVector(Ke,Nl),a.updateMatrixWorld(!0)}function We(N){st=!!N,a.visible=st&&O.alive}function ce(){for(let N in d)delete d[N];En(),O.hull=O.maxHull,O.shield=O.maxShield,O.energy=1,O.missiles=O.maxMissiles,O.alive=!0,O.mode="space",O.boosting=!1,O.invuln=0,O.hazard=null,O.lastUpgrade=null,f.set(0,0,0),r.identity(),s.set(0,0,0),I=0,P=0,p=0,H=!1,J=0,G=0,ve=0,He=0,Ie=0,be=0,Ue=0,xt=0,rt=0,et=0,e.hullMat.emissive.setRGB(0,0,0),ie(),W(),O.aimTarget=null,O.aimPoint.set(0,0,-Nl),O.speed=0,O.throttle01=0,O.altitude=0,O.boundaryWarning=0,O.jumpReady=1,a.visible=st,gn()}return ce(),O}var Hl=["desert","ice","lava","jungle","ocean","crystal"],qf=["VEGA","ALTAIR","RIGEL","DENEB","KEPLER","SIRIUS","ANTARES","POLLUX","CASTOR","MIRA","LYRA","CYGNI","HYDRA","ORION","TAURI","SPICA","ARCTURUS","CAPELLA","PROCYON","BELLATRIX","MINTAKA","ACHERNAR","FOMALHAUT","REGULUS","ALDEBARAN","ELNATH","MERAK","DUBHE","ZETA","KAPPA","SIGMA","NOVA"],Tm=[["yellow",3],["white",2],["blue",2],["red-dwarf",2],["orange",1.2]],bm={yellow:[1,.86,.62],white:[1,.97,.93],blue:[.62,.76,1],"red-dwarf":[1,.42,.28],orange:[1,.66,.38]},Rm=["I","II","III","IV","V","VI","VII"],da={info:"#5fe3ff",warn:"#ff9a3c",danger:"#ff4a5a",objective:"#ff4fd8",gold:"#ffd24a"},ym=[["upgrade",35],["repair",25],["missiles",20],["shield",20]],wm=20,Am=500,Cm=750,Yf=0,Ol=1,Kf=2,jf=3,Zf=4,Qf=5,$f=6,Jf=7;function Fl(t,e){for(let a=t.length-1;a>0;a--){let c=Math.floor(e()*(a+1)),f=t[a];t[a]=t[c],t[c]=f}return t}function Qa(t,e){let a=(t^Math.imul(e+2654435769|0,2246822507))>>>0;return a=Math.imul(a^a>>>16,2146121005),a=Math.imul(a^a>>>15,2221713035),(a^a>>>16)>>>0}function eu(t){let e=1,a=null,c=[],f=new Map,r=null,s=null,u=null,d=!1,o=-1,m={text:"",progress:0,done:!1},g=new Y,l=new Y,P=new Y,p=[],I=[["drone",4],["fighter",5],["gunship",0]],H={objective:m,hint:"",sectorIndex:0,sectorComplete:!1,runKills:0,plan:null,phase:null,startRun:Pe,planSector:ut,enterPhase:kt,update:Vt,upgradeOffers:Mt,get state(){return r}},J=(X,Q)=>{t.events&&t.events.emit("notice",{text:X,color:Q||da.info})},G=(X,Q)=>{t.events&&t.events.emit("banner",{text:X,sub:Q||""})};function ve(){d||!t.events||(d=!0,t.events.on("enemyKilled",zt),t.events.on("pickupCollected",Ht))}ve();function Pe(X){ve(),e=X>>>0||1,a=Fl(qf.slice(),Vn(Qa(e,77))),c=[],f.clear(),H.runKills=0,s=null,u=null,H.phase=null,He(0),t.difficulty=0}function gt(X){let Q=Math.floor(X/Hl.length);for(;c.length<=Q;){let Me=Vn(Qa(e,1e3+c.length)),me=Fl(Hl.slice(),Me),Ne=c[c.length-1];if(Ne&&me[0]===Ne[Ne.length-1]){let lt=1+Math.floor(Me()*(me.length-1)),tt=me[0];me[0]=me[lt],me[lt]=tt}c.push(me)}return c[Q][X%Hl.length]}function Ve(X){let Q=f.get(X);if(Q)return Q;a||(a=Fl(qf.slice(),Vn(Qa(e,77))));let Me=Qa(e,X+1),me=Vn(Me),Ne=a[X%a.length],lt=Ne+"-"+El(me,100,999),tt=aa(me,Tm),y=bm[tt],T=Ne+" "+Rm[El(me,1,5)];return Q={index:X,seed:Me,name:lt,starColor:new _t(y[0],y[1],y[2]),starType:tt,envId:gt(X),planetName:T,difficulty:Math.round(X*6)/10,boss:X%3===2},f.set(X,Q),Q}function ut(X){X=Math.max(0,Math.floor(X)||0);let Q=Ve(X);return(!r||X!==r.index)&&He(X),Q}function He(X){let Q=Ve(X);r={index:X,plan:Q,rng:Vn(Qa(Q.seed,859847)),target:8+3*X,kills:0,spawned:0,wave:0,waveSize:0,waveT:-1,waveTimer:0,spaceVisited:!1,spaceDone:!1,boss:X%3===2,bossSpawned:!1,bossDone:!1,bossT:3.5,bossEnemy:null,bossHp:1,surfaceVisited:!1,surfaceDone:!1,genTotal:3+Math.floor(X/2),genDone:0,gens:[],guards:[],tanks:[],patrols:[],crates:[],cores:[],coresTaken:0,reinforceT:30,exitAlt:420,gateOpen:!1,gateWorld:null,gatePos:null,gateT:0},H.sectorIndex=X,H.sectorComplete=!1,H.plan=Q,o=-1,bt()}function kt(X,Q){ve(),r||He(H.sectorIndex||0),Lt(),s=X,u=Q||t.world||null,H.phase=X,t.difficulty=Math.round(r.index*6)/10+(X==="surface"?.2:0),t.enemies&&t.enemies.clear&&t.enemies.clear(),X==="space"?Ue(u):X==="surface"&&xt(u),o=-1,bt()}function Lt(){let X=r.bossEnemy;X&&!r.bossDone&&X.maxHp>0&&(r.bossHp=Ft(X.hp/X.maxHp,.05,1));for(let Q=0;Q<r.gens.length;Q++){let Me=r.gens[Q];Me.alive&&Me.ref&&Me.ref.maxHp>0&&(Me.hp=Ft(Me.ref.hp/Me.ref.maxHp,.05,1)),Me.ref=null}r.bossEnemy=null}function Ue(X){r.spaceVisited?(r.spawned=r.kills,!r.spaceDone&&r.kills<r.target&&(r.waveT=3),r.bossSpawned&&!r.bossDone&&(r.bossSpawned=!1,r.bossT=2.5)):(r.spaceVisited=!0,r.waveT=4.5),r.gateOpen&&X&&X!==r.gateWorld&&(r.gateOpen=!1),r.spaceDone&&r.surfaceDone&&!r.gateOpen&&(r.gateT=Math.max(r.gateT,2.5))}function xt(X){X&&X.exitAltitude>0&&(r.exitAlt=Math.round(X.exitAltitude));let Q=!r.surfaceVisited;Q&&(r.surfaceVisited=!0,st(X)),Ct(),Ke(),r.reinforceT=28;let Me=r.genTotal-r.genDone;r.surfaceDone||J(Q?"Destroy "+r.genTotal+" shield generators":Me+" shield generator"+(Me===1?"":"s")+" remaining",da.objective)}function ot(){return t.player&&t.player.position?t.player.position:P.set(0,0,0)}function Ie(X,Q,Me){if(!X||X.kind!=="surface"||!X.heightAt)return NaN;let me=X.heightAt(Q,Me);return Number.isFinite(me)?me:NaN}function be(X,Q,Me){let me=[];if(Me<=0)return me;p.length=0;let Ne=X&&X.spawnPoints?X.spawnPoints(Q,Me,p):null,lt=Array.isArray(Ne)?Ne:p;for(let R=0;R<lt.length&&me.length<Me;R++){let B=lt[R];B&&Number.isFinite(B.x)&&Number.isFinite(B.z)&&me.push(new Y(B.x,Number.isFinite(B.y)?B.y:0,B.z))}let tt=r.rng,y=X&&X.kind==="surface",T=y?X.bounds&&X.bounds.center||l.set(0,0,0):ot();for(;me.length<Me;){let R=tt()*Fo,B=y?150+tt()*550:600+tt()*300,$=new Y(T.x+Math.cos(R)*B,T.y+(y?0:(tt()-.5)*200),T.z+Math.sin(R)*B),Re=Ie(X,$.x,$.z);y&&($.y=(Number.isFinite(Re)?Re:0)+(Q==="air"?80:0)),me.push($)}return me}function rt(X,Q,Me,me,Ne){let lt=ot(),tt=r.rng;l.subVectors(Q||lt,lt);let y=l.length();y<1&&(l.set(tt()-.5,(tt()-.5)*.4,tt()-.5),y=l.length()||1),Ne.copy(lt).addScaledVector(l,Ft(y,Me,me)/y),Ne.x+=(tt()-.5)*60,Ne.y+=(tt()-.5)*24,Ne.z+=(tt()-.5)*60;let T=X&&X.planet;if(T&&T.position&&T.radius){l.subVectors(Ne,T.position);let $=l.length(),Re=T.radius*1.15+60;$<Re&&Ne.copy(T.position).addScaledVector(l,Re/Math.max($,1))}let R=X&&X.kind==="surface";if(R){let $=Ie(X,Ne.x,Ne.z);Number.isFinite($)&&Ne.y<$+50&&(Ne.y=$+50+tt()*40);let Re=(X.exitAltitude||420)-80;Ne.y>Re&&(Ne.y=Re)}let B=X&&X.bounds;if(B&&B.radius>0){l.subVectors(Ne,B.center),R&&(l.y=0);let $=l.length(),Re=B.radius-80;$>Re&&Re>0&&(Ne.x=B.center.x+l.x*Re/$,Ne.z=B.center.z+l.z*Re/$,R||(Ne.y=B.center.y+l.y*Re/$))}return Ne}function se(X){return new Y().subVectors(ot(),X).normalize()}function Te(X){let Q=t.enemies&&t.enemies.list;if(!Q)return 0;let Me=0;for(let me=0;me<Q.length;me++)Q[me].tag===X&&Q[me].alive!==!1&&Me++;return Me}function Je(){let X=t.enemies&&t.enemies.list;if(!X)return 0;let Q=0;for(let Me=0;Me<X.length;Me++){let me=X[Me].type;(me==="fighter"||me==="drone"||me==="gunship")&&Q++}return Q}function ze(X){let Q=t.enemies;if(!Q||!Q.spawn)return;let Me=r.target-r.spawned;if(Me<=0)return;let me=r.index,Ne=r.rng,lt=Math.min(Me,3+Math.floor(me*.5)+r.wave*(1+Math.floor(me/3)));Me-lt<Math.max(3,Math.ceil(lt*.35))&&(lt=Me),lt=Math.min(lt,wm);let tt=be(X,"air",Math.ceil(lt/3)),y=me>=1?1+Math.floor(me/3):0,T=0,R=0;for(let B=0;B<lt;B++){rt(X,tt[Math.floor(B/3)%tt.length],480,850,g),I[1][1]=5+me*.4,I[2][1]=T<y?.8+me*.35:0;let $=aa(Ne,I);Q.spawn($,g,{tag:"wave",forward:se(g),aggro:!0})&&(R++,$==="gunship"&&T++)}r.spawned+=R,r.wave++,r.waveSize=R,r.waveTimer=0,r.waveT=-1,R>0&&G(r.spawned>=r.target&&r.wave>1?"FINAL WAVE":"WAVE "+r.wave+" INCOMING",R+" hostiles inbound")}function je(X){let Q=t.enemies;if(!Q||!Q.spawn)return;let Me=be(X,"air",1);rt(X,Me[0],900,1e3,g);let me=Q.spawn("carrier",g,{tag:"boss",forward:se(g),aggro:!0});if(!me){r.bossT=2;return}r.bossHp<1&&(me.hp=Math.max(1,Math.round(me.maxHp*r.bossHp))),r.bossEnemy=me,r.bossSpawned=!0;let Ne=2+Math.floor(r.index/3);for(let lt=0;lt<Ne;lt++)l.set((r.rng()-.5)*120,15+r.rng()*30,(r.rng()-.5)*120).add(me.position),Q.spawn("fighter",l,{tag:"escort",forward:se(l),aggro:!0});G("WARNING: CARRIER INBOUND","Destroy the carrier"),t.audio&&t.audio.play&&t.audio.play("alarm")}function U(X,Q){if(!r.spaceDone){if(r.kills<r.target)if(r.waveT>0)r.waveT-=X,r.waveT<=0&&ze(Q);else{r.waveTimer+=X;let Me=Te("wave");r.spawned<r.target?(Me<=Math.max(1,Math.floor(r.waveSize*.25))||r.waveTimer>45)&&(r.waveT=Me===0?2:3):Me===0&&(r.spawned=r.kills,r.waveT=2)}else r.boss&&!r.bossDone&&(r.bossSpawned?(!r.bossEnemy||!r.bossEnemy.alive)&&(r.bossSpawned=!1,r.bossT=2.5):(r.bossT-=X,r.bossT<=0&&je(Q)));r.kills>=r.target&&(!r.boss||r.bossDone)&&et()}}function et(){r.spaceDone||(r.spaceDone=!0,t.events&&t.events.emit("objectiveComplete",{phase:"space",text:r.boss?"Carrier destroyed":"Hostile waves cleared",score:Am}),r.surfaceDone?(H.sectorComplete=!0,r.gateT=2.5,G(r.boss?"CARRIER DESTROYED":"HOSTILES CLEARED","Sector secured")):G(r.boss?"CARRIER DESTROYED":"HOSTILES CLEARED","Descend to "+r.plan.planetName+" \u2014 destroy the shield generators"))}function st(X){let Q=r.rng,Me=r.index,me=be(X,"generator",r.genTotal);r.gens=[];for(let R=0;R<me.length;R++){let B=Ie(X,me[R].x,me[R].z);Number.isFinite(B)&&(me[R].y=B),r.gens.push({pos:me[R],alive:!0,hp:1,ref:null})}r.genTotal=r.gens.length,r.guards=[];let Ne=X&&X.hazardLevel;for(let R=0;R<r.gens.length;R++){let B=r.gens[R],$=1+(Q()<.35+.08*Me?1:0),Re=Q()*Fo;for(let qe=0;qe<$;qe++)for(let ht=0;ht<8;ht++){let vt=Re+qe*Math.PI*(.85+Q()*.3)+ht*.9,Ze=16+Q()*10,at=B.pos.x+Math.cos(vt)*Ze,Le=B.pos.z+Math.sin(vt)*Ze,O=Ie(X,at,Le);if(Number.isFinite(O)||(O=B.pos.y),!(Ne!=null&&O<Ne+.5&&ht<7)&&!(Math.abs(O-B.pos.y)>14&&ht<7)){r.guards.push({pos:new Y(at,O,Le),alive:!0,ref:null});break}}}r.tanks=[];let lt=be(X,"ground",2+Me);for(let R=0;R<lt.length;R++)r.tanks.push({pos:lt[R],alive:!0,ref:null});r.patrols=[];let tt=2+Math.floor(Me/2);for(let R=0;R<tt&&r.gens.length;R++){let B=r.gens[R%r.gens.length],$=Ie(X,B.pos.x,B.pos.z);r.patrols.push({anchor:new Y(B.pos.x,(Number.isFinite($)?$:B.pos.y)+55+Q()*35,B.pos.z),r:90+Q()*60,alive:!0,ref:null})}r.crates=[];let y=be(X,"crate",6+Math.floor(Q()*5));for(let R=0;R<y.length;R++)r.crates.push({kind:aa(Q,ym),pos:y[R],taken:!1,ref:null});r.cores=[];let T=be(X,"core",2+(Q()<.5?1:0));for(let R=0;R<T.length;R++)r.cores.push({kind:"core",pos:T[R],taken:!1,ref:null});r.coresTaken=0}function Ct(){let X=t.enemies;if(!(!X||!X.spawn)){for(let Q=0;Q<r.gens.length;Q++){let Me=r.gens[Q];if(!Me.alive)continue;let me=X.spawn("generator",Me.pos,{tag:"gen"});me&&(me.dirIndex=Q,Me.hp<1&&(me.hp=Math.max(1,Math.round(me.maxHp*Me.hp))),Me.ref=me)}for(let Q=0;Q<r.guards.length;Q++){let Me=r.guards[Q];if(!Me.alive)continue;let me=X.spawn("turret",Me.pos,{tag:"guard"});me&&(me.dirIndex=Q,Me.ref=me)}for(let Q=0;Q<r.tanks.length;Q++){let Me=r.tanks[Q];if(!Me.alive)continue;let me=X.spawn("tank",Me.pos,{tag:"tank"});me&&(me.dirIndex=Q,Me.ref=me)}for(let Q=0;Q<r.patrols.length;Q++){let Me=r.patrols[Q];if(!Me.alive)continue;g.set(Me.anchor.x+(r.rng()-.5)*60,Me.anchor.y,Me.anchor.z+(r.rng()-.5)*60);let me=X.spawn("fighter",g,{tag:"patrol",anchor:Me.anchor,patrolRadius:Me.r,leash:900});me&&(me.dirIndex=Q,Me.ref=me)}}}function Ke(){let X=t.pickups;if(!X||!X.spawn)return;let Q=X.list||null;for(let Me=0;Me<2;Me++){let me=Me===0?r.crates:r.cores;for(let Ne=0;Ne<me.length;Ne++){let lt=me[Ne];lt.taken||lt.ref&&Q&&Q.indexOf(lt.ref)>=0&&lt.ref.kind===lt.kind||(lt.ref=X.spawn(lt.kind,lt.pos)||null)}}}function pt(X,Q){if(!r.surfaceDone&&r.genDone>=r.genTotal&&un(),!r.surfaceDone&&(r.reinforceT-=X,r.reinforceT<=0)){r.reinforceT=Math.max(20,36-r.index*2);let Me=Je(),me=3+Math.floor(r.index/2),Ne=t.enemies;if(Me<me&&Ne&&Ne.spawn){let lt=Math.min(2+(r.index>=4?1:0),me-Me),tt=be(Q,"air",1),y=0;for(let T=0;T<lt;T++)rt(Q,tt[0],420,650,g),Ne.spawn("fighter",g,{tag:"reinf",forward:se(g),aggro:!0})&&y++;y&&J("Enemy reinforcements inbound",da.warn)}}}function un(){if(r.surfaceDone)return;r.surfaceDone=!0,t.events&&t.events.emit("objectiveComplete",{phase:"surface",text:"Shield generators destroyed",score:Cm}),G("SHIELD GRID DOWN","Climb above "+r.exitAlt+" m to return to orbit");let X=r.cores.length-r.coresTaken;X>0&&J("Bonus: "+X+" data core"+(X>1?"s":"")+" still on the surface",da.gold),r.spaceDone&&(H.sectorComplete=!0,r.gateT=2.5)}function zt(X){if(!r||!X)return;let Q=X.enemy,Me=Q?Q.tag:null,me=Q&&Q.dirIndex!=null?Q.dirIndex:-1;switch(X.score>0&&H.runKills++,Me){case"wave":if(!r.spaceDone&&r.kills<r.target){r.kills++;let Ne=r.target-r.kills;Ne>0&&Ne<=3&&r.spawned>=r.target&&J(Ne+(Ne===1?" hostile":" hostiles")+" remaining",da.warn),Ne===0&&r.boss&&(r.bossT=3.5)}break;case"boss":r.bossDone||(r.bossDone=!0,r.bossEnemy=null,r.bossHp=0);break;case"gen":{let Ne=r.gens[me];Ne&&Ne.alive&&Ne.ref===Q&&(Ne.alive=!1,Ne.ref=null,r.genDone++,r.genDone<r.genTotal&&G("GENERATOR DESTROYED",r.genDone+" / "+r.genTotal));break}case"guard":{let Ne=r.guards[me];Ne&&Ne.ref===Q&&(Ne.alive=!1,Ne.ref=null);break}case"tank":{let Ne=r.tanks[me];Ne&&Ne.ref===Q&&(Ne.alive=!1,Ne.ref=null);break}case"patrol":{let Ne=r.patrols[me];Ne&&Ne.ref===Q&&(Ne.alive=!1,Ne.ref=null);break}}bt()}function Ht(X){if(!r||!X||s!=="surface"||!X.position)return;let Q=X.kind,Me=Q==="core"?r.cores:r.crates,me=-1,Ne=3600;for(let lt=0;lt<Me.length;lt++){let tt=Me[lt];if(tt.taken||tt.kind!==Q)continue;if(tt.ref&&tt.ref.kind===Q&&tt.ref.position&&tt.ref.position.distanceToSquared(X.position)<.01){me=lt;break}let y=tt.pos.x-X.position.x,T=tt.pos.z-X.position.z,R=y*y+T*T;R<Ne&&(Ne=R,me=lt)}me<0||(Me[me].taken=!0,Me[me].ref=null,Q==="core"&&(r.coresTaken++,J(r.coresTaken>=r.cores.length?"All data cores recovered":"Data cores "+r.coresTaken+" / "+r.cores.length,da.gold)))}function Bt(){let X=s==="surface";return r.spaceDone&&r.surfaceDone?X?Qf:r.gateOpen?Jf:$f:X?r.surfaceDone?Zf:jf:r.spaceDone?Kf:r.kills>=r.target&&r.boss?Ol:Yf}function bt(){if(!r)return;let X=Bt(),Q=X*1e7+r.kills*1e4+r.genDone*100+r.genTotal+(r.spawned>=r.target?.5:0);if(X===Ol){let me=r.bossEnemy;m.progress=me&&me.maxHp>0?Ft(1-me.hp/me.maxHp,0,1):0}if(Q===o)return;o=Q;let Me=r.plan.planetName;switch(X){case Yf:m.text="Destroy the hostile fighters "+r.kills+"/"+r.target,m.progress=r.target?r.kills/r.target:1,m.done=!1,H.hint=r.surfaceDone?"Clear the remaining hostiles to open the jump gate":"Clear the waves, then descend to "+Me;break;case Ol:m.text="Destroy the carrier",m.done=!1,H.hint="Hit the carrier hull \u2014 shoot down its drones";break;case Kf:m.text="Destroy the shield generators "+r.genDone+"/"+r.genTotal,m.progress=r.genTotal?r.genDone/r.genTotal:0,m.done=!1,H.hint="Descend to "+Me+" \u2014 destroy the shield generators";break;case jf:m.text="Destroy the shield generators "+r.genDone+"/"+r.genTotal,m.progress=r.genTotal?r.genDone/r.genTotal:0,m.done=!1,H.hint="Follow the magenta markers \u2014 turrets guard each generator";break;case Zf:m.text="Shield generators destroyed",m.progress=1,m.done=!0,H.hint="Climb above "+r.exitAlt+" m to return to orbit";break;case Qf:m.text="Sector secured",m.progress=1,m.done=!0,H.hint="Climb above "+r.exitAlt+" m to return to orbit";break;case $f:m.text="Sector secured",m.progress=1,m.done=!0,H.hint="Jump gate powering up\u2026";break;case Jf:m.text="Jump gate open",m.progress=1,m.done=!0,H.hint="Jump gate open \u2014 fly through it";break}}function Vt(X,Q){if(!r||!s)return;let Me=Q||t;if(Me.phase&&Me.phase!==s)return;let me=Me.world||u;s==="space"?U(X,me):s==="surface"&&pt(X,me),r.spaceDone&&r.surfaceDone&&(H.sectorComplete=!0),s==="space"&&H.sectorComplete&&!r.gateOpen&&(r.gateT-=X,r.gateT<=0&&me&&me.activateJumpGate&&(r.gateOpen=!0,r.gateWorld=me,r.gatePos=me.activateJumpGate()||null,G("JUMP GATE OPEN","Fly through the gate to jump"))),bt()}function Mt(){let X=t.player;return Ns(typeof t.rng=="function"?t.rng:Math.random,X&&X.upgrades||{},3)}return H}var In=Math.PI*2,kl=new Bi,Bl=new Bi,jr=new Rn,Gl=new Po,Us=new Y,Hs=new Y,jo=new Y,$a=new _t,Dn=class{constructor(e){this.pos=[],this.col=[],this.glow=[],this.rng=e||Math.random,this.hasBase=!1}setBase(e,a,c){return Bl.compose(Us.set(e[0],e[1],e[2]),jr.setFromEuler(Gl.set(a[0],a[1],a[2])),Hs.setScalar(c||1)),this.hasBase=!0,this}clearBase(){return this.hasBase=!1,this}baseMatrix(e){return this.hasBase?e.copy(Bl):e.identity()}add(e,a={}){let c=e.index?e.toNonIndexed():e,f=a.s===void 0?1:a.s;typeof f=="number"?Hs.set(f,f,f):Hs.set(f[0],f[1],f[2]),a.q?jr.copy(a.q):a.r?jr.setFromEuler(Gl.set(a.r[0],a.r[1],a.r[2])):jr.identity(),a.p?Us.set(a.p[0],a.p[1],a.p[2]):Us.set(0,0,0),kl.compose(Us,jr,Hs),this.hasBase&&kl.premultiply(Bl),a.c&&a.c.isColor?$a.copy(a.c):$a.set(a.c===void 0?8947848:a.c);let r=c.attributes.position,s=r.count-r.count%3,u=a.j===void 0?.07:a.j,d=a.g||0;for(let o=0;o<s;o+=3){let m=1+(this.rng()-.5)*2*u;for(let g=0;g<3;g++)jo.fromBufferAttribute(r,o+g).applyMatrix4(kl),this.pos.push(jo.x,jo.y,jo.z),this.col.push($a.r*m,$a.g*m,$a.b*m),this.glow.push(d)}return c!==e&&c.dispose(),e.dispose(),this}get triangles(){return this.pos.length/9}build(){let e=new Xo;return e.setAttribute("position",new Wo(this.pos,3)),e.setAttribute("color",new Wo(this.col,3)),e.setAttribute("glow",new Wo(this.glow,1)),e.computeVertexNormals(),e.computeBoundingSphere(),this.pos=this.col=this.glow=null,e}},It=(t,e,a)=>new Yt(t,e,a),dn=(t,e,a,c=8,f=!1)=>new fn(t,e,a,c,1,f),Ai=(t,e=10,a=7)=>new xo(t,e,a),tu=(t,e=0)=>new vo(t,e),to=(t,e,a=6,c=24,f=In)=>new $i(t,e,a,c,f),No=(t,e,a=6)=>new Qi(t,e,a);function ha(t,e=1,a={}){let c=Vn((t*9973^1540483477)>>>0),f=new vo(1,e),r=f.attributes.position,s=c()*In,u=c()*In,d=c()*In,o=c()*In,m=a.sx||.85+c()*.4,g=a.sy||.68+c()*.36,l=a.sz||.85+c()*.4,P=a.amp===void 0?.2:a.amp,p=[],I=a.cuts===void 0?3:a.cuts;for(let J=0;J<I;J++){let G=c()*2-1,ve=c()*In,Pe=Math.sqrt(1-G*G);p.push(Pe*Math.cos(ve),G,Pe*Math.sin(ve),.55+c()*.3)}let H=0;for(let J=0;J<r.count;J++){let G=r.getX(J),ve=r.getY(J),Pe=r.getZ(J),gt=1+P*Math.sin(G*3.1+s)*Math.sin(ve*2.7+u)*Math.sin(Pe*3.3+d)+P*.4*Math.sin(G*7.3+ve*5.1+Pe*6.2+o);G*=gt,ve*=gt,Pe*=gt;for(let ut=0;ut<p.length;ut+=4){let He=G*p[ut]+ve*p[ut+1]+Pe*p[ut+2]-p[ut+3];He>0&&(G-=p[ut]*He*.9,ve-=p[ut+1]*He*.9,Pe-=p[ut+2]*He*.9)}G*=m,ve*=g,Pe*=l,r.setXYZ(J,G,ve,Pe);let Ve=Math.sqrt(G*G+ve*ve+Pe*Pe);Ve>H&&(H=Ve)}return f.scale(1/H,1/H,1/H),f}function Bs(t={}){let e=new tr({vertexColors:!0,flatShading:!0,roughness:t.roughness??.78,metalness:t.metalness??.15}),a=Io("glow","float"),c=Gr.x.mul(.23).add(Gr.z.mul(.17)).add(Gr.y.mul(.11)),f=Br(.6,si(ci.mul(t.blinkRate??3.2).add(c))),r=a.max(0).add(a.negate().max(0).mul(f));return e.emissiveNode=Io("color","vec3").mul(r),e}function nu(t={}){let e=new tr({vertexColors:!0,flatShading:!0,roughness:t.roughness??.94,metalness:t.metalness??.05});if(t.spin){let a=Io("spin","vec4"),c=Io("ctr","vec3"),f=ci.mul(a.w),r=Ia(f),s=si(f),u=ia.sub(c),d=a.xyz;e.positionNode=c.add(u.mul(r)).add(Nc(d,u).mul(s)).add(d.mul(oo(d,u)).mul(r.oneMinus()))}return e}function Gs(t){let e=t.count,a=t.box,c=t.rng||Math.random,f=new Float32Array(e*4);for(let ve=0;ve<e*4;ve++)f[ve]=c();let r=Ha(new Rr(f,4)),s=wn(new Y),u=wn(new _t(t.color)),d=wn(t.opacity??1),o=t.flutter||0,m=r.w.mul(In),g=na(r.xyz.add(s.div(a)).sub(_l.div(a))).sub(.5).mul(a),l=ln(si(ci.mul(1.3).add(m)),si(ci.mul(.9).add(m.mul(1.7))).mul(.5),Ia(ci.mul(1.1).add(m.mul(2.3)))).mul(o),P=new Oa({transparent:!0,depthWrite:!1,blending:t.additive?ai:sl});P.positionNode=_l.add(g).add(l),P.scaleNode=Cn(t.size).mul(r.w.mul(.8).add(.6));let p=Cn(1).sub(zn(.62,.98,g.length().div(a*.5))),I=Mo().sub(.5).length().mul(2),H=Cn(1).sub(zn(.15,1,I)),J=u;t.twinkle&&(J=u.mul(si(ci.mul(2.6).add(r.w.mul(57))).mul(.5).add(.5).pow(5).mul(t.twinkle).add(.3))),t.embers&&(J=u.mul(Br(1-t.embers,r.y).mul(3.2).add(.35))),P.colorNode=J,P.opacityNode=H.mul(p).mul(d),P.fog=!!t.fog;let G=new Aa(P);return G.count=e,G.frustumCulled=!1,G.renderOrder=5,{object:G,uDrift:s,uColor:u,uOpacity:d,update(ve,Pe,gt,Ve){s.value.x+=Pe*ve,s.value.y+=gt*ve,s.value.z+=Ve*ve},dispose(){P.dispose()}}}var ma=0,ga=1,zl=2;function Vl(t,e,a,c,f,r,s,u,d,o,m,g,l){let P={position:new Y,radius:0,type:t,r:u,ax:e,ay:a,az:c,bx:f,by:r,bz:s,nx:d,ny:o,nz:m,R:g||0,ref:l||null,active:!0,_hs:0};return t===ga?(P.position.set((e+f)/2,(a+r)/2,(c+s)/2),P.radius=Math.hypot(f-e,r-a,s-c)/2+u):(P.position.set(e,a,c),P.radius=t===zl?g+u:u),P}var _a=(t,e,a,c,f)=>Vl(ma,t,e,a,t,e,a,c,0,1,0,0,f),Pm=(t,e,a,c,f,r,s,u)=>Vl(ga,t,e,a,c,f,r,s,0,1,0,0,u),Wl=(t,e,a,c,f,r,s,u,d)=>Vl(zl,t,e,a,t,e,a,u,c,f,r,s,d),wi={x:0,y:0,z:0};function Fs(t,e,a,c){if(t.type===ma){wi.x=t.ax,wi.y=t.ay,wi.z=t.az;return}if(t.type===ga){let l=t.bx-t.ax,P=t.by-t.ay,p=t.bz-t.az,I=l*l+P*P+p*p,H=I>0?((e-t.ax)*l+(a-t.ay)*P+(c-t.az)*p)/I:0;H=H<0?0:H>1?1:H,wi.x=t.ax+l*H,wi.y=t.ay+P*H,wi.z=t.az+p*H;return}let f=e-t.ax,r=a-t.ay,s=c-t.az,u=f*t.nx+r*t.ny+s*t.nz,d=f-t.nx*u,o=r-t.ny*u,m=s-t.nz*u,g=Math.sqrt(d*d+o*o+m*m);g<1e-6&&(Math.abs(t.nx)<.9?(d=0,o=-t.nz,m=t.ny):(d=t.nz,o=0,m=-t.nx),g=Math.sqrt(d*d+o*o+m*m)),wi.x=t.ax+d/g*t.R,wi.y=t.ay+o/g*t.R,wi.z=t.az+m/g*t.R}function ks(t,e,a,c,f,r){Fs(t,e,a,c);let s=e-wi.x,u=a-wi.y,d=c-wi.z,o=s*s+u*u+d*d,m=t.r+f;if(o>=m*m)return 0;let g=Math.sqrt(o);return g>1e-6?r.set(s/g,u/g,d/g):r.set(0,1,0),m-g}function Xl(t,e,a,c,f,r,s,u,d){let o=-1;if(t.type===ma)o=es(e,a,c,f,r,s,t.ax,t.ay,t.az,t.r);else if(t.type===ga)o=Lm(e,a,c,f,r,s,t);else{let J=es(e,a,c,f,r,s,t.ax,t.ay,t.az,t.R+t.r);if(J<0||J>u)return-1;for(let G=0;G<48&&J<=u;G++){let ve=e+f*J,Pe=a+r*J,gt=c+s*J;Fs(t,ve,Pe,gt);let Ve=Math.hypot(ve-wi.x,Pe-wi.y,gt-wi.z)-t.r;if(Ve<.03){o=J;break}J+=Ve}}if(o<0||o>u)return-1;let m=e+f*o,g=a+r*o,l=c+s*o;Fs(t,m,g,l);let P=m-wi.x,p=g-wi.y,I=l-wi.z,H=Math.sqrt(P*P+p*p+I*I);return H>1e-6?d.set(P/H,p/H,I/H):d.set(-f,-r,-s),o}function es(t,e,a,c,f,r,s,u,d,o){let m=t-s,g=e-u,l=a-d,P=m*c+g*f+l*r,p=m*m+g*g+l*l-o*o;if(p<=0)return 0;let I=P*P-p;return I<0||P>0?-1:-P-Math.sqrt(I)}function Lm(t,e,a,c,f,r,s){let u=s.bx-s.ax,d=s.by-s.ay,o=s.bz-s.az,m=t-s.ax,g=e-s.ay,l=a-s.az,P=u*u+d*d+o*o,p=u*c+d*f+o*r,I=u*m+d*g+o*l,H=c*m+f*g+r*l,J=m*m+g*g+l*l,G=s.r;if(Fs(s,t,e,a),(t-wi.x)**2+(e-wi.y)**2+(a-wi.z)**2<=G*G)return 0;let ve=P-p*p;if(ve>1e-9){let Ve=P*H-I*p,ut=P*J-I*I-G*G*P,He=Ve*Ve-ve*ut;if(He<0)return-1;let kt=(-Ve-Math.sqrt(He))/ve,Lt=I+kt*p;if(Lt>0&&Lt<P)return kt>=0?kt:-1;let Ue=Lt<=0?s.ax:s.bx,xt=Lt<=0?s.ay:s.by,ot=Lt<=0?s.az:s.bz;return es(t,e,a,c,f,r,Ue,xt,ot,G)}let Pe=es(t,e,a,c,f,r,s.ax,s.ay,s.az,G),gt=es(t,e,a,c,f,r,s.bx,s.by,s.bz,G);return Pe<0?gt:gt<0?Pe:Math.min(Pe,gt)}function zs(t){let e=Qc(t),a=[],c=[],f=new Y,r=new Y,s={t:-1,collider:null,normal:new Y};return{list:a,hit:s,add(u){return a.push(u),e.insert(u),u},collide(u,d,o,m,g,l){f.set(u,d,o),e.query(f,m,c);let P=0;for(let p=0;p<c.length;p++){let I=c[p];if(!I.active||I===l)continue;let H=ks(I,u,d,o,m,r);H>P&&(P=H,g.copy(r),s.collider=I)}return P},raycast(u,d,o,m,g,l,P){s.t=-1,s.collider=null;let p=1/0,I=t;for(let H=0;H<P;H+=I){let J=Math.min(P,H+I),G=(H+J)*.5;f.set(u+m*G,d+g*G,o+l*G),e.query(f,(J-H)*.5+.01,c);for(let ve=0;ve<c.length;ve++){let Pe=c[ve];if(!Pe.active)continue;let gt=Xl(Pe,u,d,o,m,g,l,P,r);gt>=0&&gt<p&&(p=gt,s.t=gt,s.collider=Pe,s.normal.copy(r))}if(p<=J)break}return s.t>=0},near(u,d,o,m){e.query(u,d,c);let g=m;for(let l=0;l<c.length;l++){let P=c[l];if(!P.active)continue;let p=d+P.radius;P.position.distanceToSquared(u)<p*p&&(o[g++]=P)}return g},overlaps(u,d,o,m){f.set(u,d,o),e.query(f,m,c);for(let g=0;g<c.length;g++){let l=c[g];if(l.active&&ks(l,u,d,o,m,r)>0)return!0}return!1},clear(){e.clear(),a.length=0}}}var Pi=(t,e,a,c)=>({t:ma,a:[t,e,a],r:c}),ui=(t,e,a,c,f,r,s)=>({t:ga,a:[t,e,a],b:[c,f,r],r:s}),Im=(t,e,a,c,f,r,s,u)=>({t:zl,a:[t,e,a],n:[c,f,r],R:s,r:u}),eo=new Y,Nr=new Y,Os=new Y,Uv=new Bi;function Vs(t,e,a,c,f){for(let r=0;r<t.length;r++){let s=t[r];eo.set(s.a[0],s.a[1],s.a[2]).applyMatrix4(e);let u;s.t===ma?u=_a(eo.x,eo.y,eo.z,s.r*a,c):s.t===ga?(Nr.set(s.b[0],s.b[1],s.b[2]).applyMatrix4(e),u=Pm(eo.x,eo.y,eo.z,Nr.x,Nr.y,Nr.z,s.r*a,c)):(Os.set(s.n[0],s.n[1],s.n[2]).transformDirection(e),u=Wl(eo.x,eo.y,eo.z,Os.x,Os.y,Os.z,s.R*a,s.r*a,c)),f.push(u)}return f}var pa=11844808,dr=9081502,pr=4870748,Dm=1846362,Dr=16766106,Ja=8382207,hr=16725032,Nm=4259696,Ur=16742950;function iu(t){let e=new Dn(t),a=new Dn(t);e.add(dn(7,7,124,10),{c:dr});for(let f of[-30,-18,18,30])e.add(dn(9,9,4,10),{p:[0,f,0],c:pr});e.add(Ai(18,16,10),{c:pa}),e.add(to(18.05,.75,4,40),{r:[Math.PI/2,0,0],c:Dr,g:2.4,j:0});for(let f of[-8.5,8.5])e.add(to(16,.6,4,36),{p:[0,f,0],r:[Math.PI/2,0,0],c:Dr,g:2,j:0});e.add(dn(13,13,16,12),{p:[0,46,0],c:pa}),e.add(to(13.1,.5,4,30),{p:[0,49,0],r:[Math.PI/2,0,0],c:Dr,g:2.2,j:0}),e.add(to(13.1,.5,4,30),{p:[0,44,0],r:[Math.PI/2,0,0],c:Ja,g:1.8,j:0}),e.add(No(13,9,12),{p:[0,58.5,0],c:dr}),e.add(dn(.6,.6,30,5),{p:[0,76,0],c:pr}),e.add(No(6,2.6,12),{p:[6,70,0],r:[0,0,2.2],c:pa}),e.add(Ai(1.2,6,4),{p:[0,91.5,0],c:hr,g:-5,j:0}),e.add(dn(10,11,20,10),{p:[0,-48,0],c:pa}),e.add(No(11,8,10),{p:[0,-62,0],r:[Math.PI,0,0],c:dr}),e.add(to(10.6,.45,4,26),{p:[0,-44,0],r:[Math.PI/2,0,0],c:Dr,g:2,j:0});for(let f of[-1,1])e.add(It(44,4,4),{p:[f*32,-40,0],c:dr}),e.add(It(7,9,9),{p:[f*56,-40,0],c:pa}),e.add(It(.6,5,5),{p:[f*59.8,-40,0],c:Ja,g:1.6,j:0}),e.add(Ai(.9,6,4),{p:[f*56,-34.6,0],c:f>0?Nm:hr,g:-4,j:0});for(let f of[-1,1]){e.add(It(2.4,2.4,74),{p:[0,32,f*44],c:pr});for(let r=0;r<3;r++){let s=f*(21+r*22);e.add(It(32,.5,19),{p:[0,32,s],c:Dm,j:.15}),e.add(It(32.6,.7,.7),{p:[0,32,s-9.6],c:dr}),e.add(It(32.6,.7,.7),{p:[0,32,s+9.6],c:dr})}e.add(Ai(.8,6,4),{p:[0,33.5,f*81],c:Dr,g:-3.5,j:0})}for(let f=0;f<9;f++)e.add(It(.8,.8,.8),{p:[7.3,-27+f*6.6,0],c:f%2?Ja:Dr,g:-2.6,j:0});a.add(to(62,5.6,8,72),{r:[Math.PI/2,0,0],c:pa}),a.add(to(67.4,.65,4,72),{r:[Math.PI/2,0,0],c:Dr,g:2.3,j:0}),a.add(to(62,.55,4,72),{p:[0,5.5,0],r:[Math.PI/2,0,0],c:Ja,g:1.5,j:0});for(let f=0;f<4;f++){let r=f*Math.PI/2;a.add(dn(1.9,1.9,40,6),{p:[Math.cos(r)*37,0,Math.sin(r)*37],r:[0,-r,Math.PI/2],c:dr})}for(let f=0;f<12;f++){let r=f*In/12+.26;a.add(It(9,8,11),{p:[Math.cos(r)*62,0,Math.sin(r)*62],r:[0,-r,0],c:f%3?dr:pr}),a.add(Ai(.7,6,4),{p:[Math.cos(r)*67,4.5,Math.sin(r)*67],c:f%2?hr:Ja,g:-3,j:0})}let c=[ui(0,-66,0,0,62,0,10),Pi(0,0,0,19),Pi(0,47,0,14),Pi(0,-50,0,12),ui(-60,-40,0,60,-40,0,5),ui(0,32,-78,0,32,-12,10),ui(0,32,12,0,32,78,10),Im(0,0,0,0,1,0,62,7.5)];return{hull:e.build(),ring:a.build(),colliders:c,radius:100}}function ou(t){let e=new Dn(t),a=5922664,c=4541010,f=3027512,r=9054756,s=3814964,u=(g,l,P,p,I,H)=>e.add(dn(p,P,l-g,6),{p:[0,0,(g+l)/2],r:[Math.PI/2,0,0],s:[1,1,I],c:H});u(-150,-95,5,15,.55,a),u(-95,-16,15,24,.58,a),e.add(It(6,6,120),{p:[0,12,-80],c}),e.add(It(46,2,40),{p:[0,-2,-45],c}),e.add(It(48,.8,4),{p:[0,-.6,-64],c:r});for(let g of[-118,-70,-38]){e.add(It(8,3,8),{p:[0,16,g],c:f}),e.add(dn(3.6,4,3,8),{p:[0,19,g],c});for(let l of[-1,1])e.add(dn(.6,.6,12,5),{p:[l*1.4,19.6,g-6],r:[Math.PI/2+(g===-70?.25:0),0,0],c:f})}for(let g=0;g<10;g++){let l=-140+t()*120,P=t()<.5?-1:1;e.add(It(2+t()*3,1.5+t()*2,2+t()*4),{p:[P*(6+(l+150)*.12),(t()-.3)*8,l],c:Ur,g:2.6+t()*1.5,j:0})}for(let g=0;g<5;g++)e.add(to(19-g*1.2,.7,4,10,Math.PI*(.9+t()*.4)),{p:[0,0,-14+g*2.2],r:[0,0,t()*2],s:[1,.62,1],c:s});e.add(It(10,6,6),{p:[3,-2,-13],c:Ur,g:3.4,j:0}),e.add(Ai(1.1,6,4),{p:[0,8,-150],c:hr,g:-5,j:0}),e.setBase([10,-8,36],[.12,.32,.55],1),u(0,108,24,26,.6,a),e.add(It(54,2.2,46),{p:[0,-3,50],c}),e.add(It(56,.9,4),{p:[0,-1.6,30],c:r}),e.add(It(13,22,18),{p:[0,22,66],c}),e.add(It(20,5,11),{p:[0,34,64],c:a}),e.add(It(18,1.1,.4),{p:[0,34.6,58.4],c:Dr,g:1.1,j:0}),e.add(dn(.5,.5,14,5),{p:[4,43,66],c:f}),e.add(Ai(.9,6,4),{p:[4,50.5,66],c:hr,g:-4.5,j:0});for(let[g,l,P]of[[-12,0,1],[12,0,0],[0,10,1]])e.add(dn(8,7,14,10),{p:[g,l,113],r:[Math.PI/2,0,0],c:f}),e.add(dn(5.6,5.6,.6,10),{p:[g,l,120.2],r:[Math.PI/2,0,0],c:P?5943551:1711136,g:P?1.4:0,j:0});for(let g=0;g<6;g++)e.add(It(2.5,2,3),{p:[(t()-.5)*40,6+t()*8,10+t()*90],c:Ur,g:2.4+t(),j:0});for(let g=0;g<4;g++)e.add(to(21-g*1.4,.8,4,10,Math.PI*(.8+t()*.5)),{p:[0,0,1+g*2],r:[0,0,1+t()*2],s:[1,.6,1],c:s});let d=e.baseMatrix(new Bi);e.clearBase();let o=[ui(0,0,-146,0,0,-95,9),ui(0,0,-95,0,0,-18,17),Pi(0,14,-80,8)],m=[ui(0,0,4,0,0,106,19),Pi(0,24,66,13),Pi(0,2,114,15)];return Um(m,d,o),{hull:e.build(),colliders:o,radius:160}}function Um(t,e,a){for(let c of t)eo.set(c.a[0],c.a[1],c.a[2]).applyMatrix4(e),c.t===ma?a.push(Pi(eo.x,eo.y,eo.z,c.r)):(Nr.set(c.b[0],c.b[1],c.b[2]).applyMatrix4(e),a.push(ui(eo.x,eo.y,eo.z,Nr.x,Nr.y,Nr.z,c.r)))}function ru(t,e,a,c,f,r){let s=Math.floor(e()*6);t.setBase([a,c,f],[e()*In,e()*In,e()*In],r);let u=[dr,pr,5922664,6965818][Math.floor(e()*4)],d;switch(s){case 0:t.add(It(14,.9,8),{c:u}),t.add(It(14.2,1.2,.8),{p:[0,.2,3.6],c:9054756}),d=7.5;break;case 1:t.add(It(1.4,1.4,24),{c:pr}),t.add(It(1.4,1.4,24),{p:[4,0,0],c:pr});for(let o=-2;o<=2;o++)t.add(It(4,.6,.6),{p:[2,0,o*5],r:[0,.6,0],c:pr});d=12;break;case 2:t.add(It(6,6,13),{c:[13134378,2779848,14211280][Math.floor(e()*3)]}),t.add(It(6.2,1,13.2),{p:[0,1.5,0],c:3159098}),d=7.5;break;case 3:t.add(ha(Math.floor(e()*1e6),0,{amp:.35}),{s:5,c:5132888,j:.2}),d=4.5;break;case 4:t.add(dn(2.2,2.2,12,8),{c:u}),t.add(dn(2.5,2.5,1,8),{p:[0,4,0],c:pr}),d=6.5;break;default:t.add(It(8,5,8),{c:u}),t.add(It(3,2,3),{p:[1,2.8,1],c:Ur,g:2.6,j:0}),d=6;break}return t.clearBase(),d*r}function au(t,e=45){let a=new Dn(t),c=new Dn(t),f=9214122,r=3818064,s=7334143;a.add(to(e,3,10,80),{c:f}),a.add(to(e+3.3,1,6,80),{c:r}),a.add(to(e-2.7,.5,4,80),{c:s,g:2.6,j:0});for(let u=0;u<12;u++){let d=u*In/12,o=Math.cos(d),m=Math.sin(d);a.add(It(7,9,10),{p:[o*e,m*e,0],r:[0,0,d],c:u%3===0?12897496:f}),a.add(It(.6,7.6,10.5),{p:[o*(e+3.6),m*(e+3.6),0],r:[0,0,d],c:s,g:2.3,j:0})}for(let u=0;u<4;u++){let d=u*In/4+In/8,o=Math.cos(d),m=Math.sin(d);a.add(It(16,4,4),{p:[o*(e+10),m*(e+10),0],r:[0,0,d],c:r}),a.add(No(3.2,7,6),{p:[o*(e+17),m*(e+17),0],r:[0,0,d-Math.PI/2],c:f}),a.add(Ai(1.6,8,6),{p:[o*(e+21),m*(e+21),0],c:s,g:4,j:0})}c.add(to(e-5.5,.6,4,72),{c:s,g:3,j:0});for(let u=0;u<24;u++){let d=u*In/24,o=Math.cos(d),m=Math.sin(d);c.add(It(2.2,.8,.8),{p:[o*(e-5.5),m*(e-5.5),0],r:[0,0,d],c:u%2?16777215:s,g:2.5,j:0})}return{frame:a.build(),inner:c.build(),R:e,innerR:e-3}}function su(t){let e=new Dn(t),a=6287584;e.add(dn(7.6,8.6,1.4,6),{p:[0,.4,0],c:3818576}),e.add(dn(6.6,6.6,.3,6),{p:[0,1.2,0],c:2304562}),e.add(to(6.9,.32,4,6),{p:[0,1.25,0],r:[Math.PI/2,0,Math.PI/6],c:a,g:2.6,j:0}),e.add(to(3.2,.25,4,6),{p:[0,1.3,0],r:[Math.PI/2,0,Math.PI/6],c:a,g:2.2,j:0});for(let c=0;c<6;c++){let f=c*In/6+In/12,r=Math.cos(f),s=Math.sin(f);e.add(It(.6,.6,.6),{p:[r*7.9,1.25,s*7.9],c:a,g:-3,j:0}),e.add(It(1.6,.2,.5),{p:[r*5,1.32,s*5],r:[0,-f,0],c:a,g:1.8,j:0})}return{geometry:e.build(),colliders:[]}}function Hm(t,e){let a=new Dn(t),c=e.concrete;a.add(It(12,3.8,9),{p:[0,1.6,0],c}),a.add(It(13,.9,10),{p:[0,3.9,0],c:5591626}),a.add(It(12.4,2.6,2.4),{p:[0,.9,5],r:[-.55,0,0],c}),a.add(It(7.5,.55,.3),{p:[0,2.7,4.62],c:16762976,g:1.3,j:0}),a.add(It(2.3,2.8,.4),{p:[4,1.4,-4.62],c:3815990}),a.add(dn(.9,1.1,1.3,6),{p:[-3.5,4.9,-1.5],c:5591626}),a.add(It(.3,.3,.3),{p:[-3.5,5.7,-1.5],c:hr,g:-3,j:0}),a.add(dn(.12,.12,4,4),{p:[4.5,6,2],c:3158060});for(let f=0;f<4;f++)a.add(It(1.6,.7,1),{p:[-6.6+f*1.5*(f%2?1:.6),.35,5.6+f%2*.3],r:[0,t()*.4,0],c:e.sandbags,j:.12});return{geometry:a.build(),colliders:[Pi(-3,1.6,0,5.3),Pi(3,1.6,0,5.3)]}}function Om(t){let e=new Dn(t),a=6179390;return e.add(It(.45,.45,4.6),{p:[0,1.25,0],r:[.6,0,0],c:a}),e.add(It(.45,.45,4.6),{p:[0,1.25,0],r:[-.6,0,0],c:a}),e.add(It(4.6,.45,.45),{p:[0,1.25,0],r:[0,0,.6],c:5127732}),{geometry:e.build(),colliders:[Pi(0,1.2,0,2)]}}function Fm(t,e){let a=new Dn(t);for(let c=0;c<2;c++)for(let f=0;f<5-c;f++){let r=-3.4+f*1.7+c*.85,s=Math.abs(r)*Math.abs(r)*.06;a.add(It(1.65,.72,.95),{p:[r,.36+c*.7,s],r:[0,-r*.12+(t()-.5)*.15,(t()-.5)*.08],c:e.sandbags,j:.12})}return{geometry:a.build(),colliders:[Pi(-2.6,.7,.4,1.3),Pi(0,.7,0,1.3),Pi(2.6,.7,.4,1.3)]}}function km(t){let e=new Dn(t),a=4078132,c=2762532,f=5917242;e.add(It(4.2,1.6,7),{p:[0,1.4,0],c:a}),e.add(It(3.8,1.1,2),{p:[0,1.25,-4.2],r:[.5,0,0],c:a});for(let r of[-1,1]){e.add(It(1.1,1.3,7.6),{p:[r*2.5,.7,0],c});for(let s=0;s<4;s++)e.add(dn(.55,.55,.3,8),{p:[r*3.1,.65,-2.7+s*1.8],r:[0,0,Math.PI/2],c:1973274})}return e.add(dn(1.5,1.8,1.1,8),{p:[.4,2.7,.6],r:[.15,0,.22],c:f}),e.add(dn(.22,.25,4.6,6),{p:[.6,2.4,-2.4],r:[Math.PI/2+.35,.3,0],c}),e.add(It(.8,.5,.8),{p:[-1,2.2,2.4],c:Ur,g:1.6,j:0}),e.add(It(.5,.4,.6),{p:[1.4,2.1,-1.5],c:Ur,g:1.2,j:0}),{geometry:e.build(),colliders:[Pi(0,1.6,-1.8,2.8),Pi(0,1.6,1.8,2.8)]}}function Bm(t){let e=new Dn(t),a=6975094,c=4869718,f=2788040;e.add(dn(8.5,4,46,6),{p:[0,0,0],r:[Math.PI/2,0,0],s:[1,1,.62],c:a}),e.add(No(4,12,6),{p:[0,0,-29],r:[-Math.PI/2,0,0],s:[1,1,.62],c}),e.add(It(30,1.4,12),{p:[-4,-1.5,8],r:[0,0,.18],c}),e.add(It(12,1.2,9),{p:[11,-3,12],r:[.3,.4,-.5],c}),e.add(It(1.4,10,8),{p:[0,7,18],r:[-.3,0,0],c:a}),e.add(It(17,.6,1.2),{p:[0,2.8,-6],c:f}),e.add(It(4.5,1.2,3),{p:[0,3.6,-16],c:8378623,g:.9,j:0});for(let r=0;r<4;r++)e.add(to(7.4-r*.5,.45,4,8,Math.PI*1.1),{p:[0,0,23+r*1.6],r:[0,0,.4+t()],s:[1,.64,1],c:3814964});return e.add(It(3,2,2.4),{p:[2.5,2.4,4],c:Ur,g:2.6,j:0}),e.add(It(2,1.4,2),{p:[-3.5,1,20],c:Ur,g:3,j:0}),e.add(Ai(.6,6,4),{p:[0,12,21],c:hr,g:-4,j:0}),{geometry:e.build(),colliders:[ui(0,.5,-30,0,.5,-6,5.6),ui(0,.5,-6,0,.5,23,7.5),ui(-18,-1.2,8,8,-1.2,8,3.2)]}}function Gm(t){let e=new Dn(t),a=7238264,c=4869716,f=34;for(let r=0;r<4;r++){let s=r*In/4+In/8,u=Math.cos(s),d=Math.sin(s);e.add(dn(.22,.3,f,4),{p:[u*1.2,f/2,d*1.2],r:[d*.06,0,-u*.06],c:a})}for(let r=3;r<f-2;r+=4.5){let s=2.6-r*.035;e.add(It(s*1.9,.18,.18),{p:[0,r,s*.95*.72],c}),e.add(It(s*1.9,.18,.18),{p:[0,r,-s*.95*.72],c}),e.add(It(.18,.18,s*1.9),{p:[s*.95*.72,r,0],c}),e.add(It(.18,.18,s*1.9),{p:[-s*.95*.72,r,0],c})}return e.add(No(2.6,1.1,10),{p:[1.8,f*.72,0],r:[0,0,-1.9],c:13685976}),e.add(No(1.8,.8,10),{p:[-1.5,f*.55,.6],r:[.3,0,1.8],c:13685976}),e.add(It(2.2,1.6,2.2),{p:[0,1,0],c}),e.add(dn(.12,.12,6,4),{p:[0,f+3,0],c:a}),e.add(Ai(.55,6,4),{p:[0,f+6.2,0],c:hr,g:-5,j:0}),e.add(Ai(.35,6,4),{p:[1.1,f*.5,1.1],c:hr,g:-3.5,j:0}),{geometry:e.build(),colliders:[ui(0,0,0,0,f+5,0,1.9)]}}function zm(t){let e=new Dn(t),a=14725152,c=1973790;e.add(dn(2.2,2.2,5,12),{p:[0,3,0],c:13158076}),e.add(Ai(2.2,12,5),{p:[0,5.5,0],s:[1,.45,1],c:13158076}),e.add(dn(2.26,2.26,.6,12,!0),{p:[0,2,0],c:a}),e.add(dn(2.26,2.26,.6,12,!0),{p:[0,2.6,0],c}),e.add(dn(2.26,2.26,.6,12,!0),{p:[0,3.2,0],c:a}),e.add(dn(.35,.35,1,6),{p:[.9,6.2,0],c:5921370}),e.add(Ai(.3,6,4),{p:[.9,6.8,0],c:16747040,g:-4,j:0});for(let f=0;f<4;f++){let r=f*In/4+.4;e.add(It(.3,1.2,.3),{p:[Math.cos(r)*1.8,.6,Math.sin(r)*1.8],c:5921370})}return{geometry:e.build(),colliders:[ui(0,1.9,0,0,4.6,0,2.4)]}}function Vm(t,e){let a=new Dn(t);return a.add(ha(Math.floor(t()*1e6),1),{p:[0,.35,0],c:e.rock,j:.1}),{geometry:a.build(),colliders:[Pi(0,.35,0,.82)]}}function Wm(t,e){let a=new Dn(t),c=0,f=[10901551,12611644,9061414,12085306];for(let r=0;r<4;r++){let s=2.6-r*.45,u=3.4+t()*1.4;a.add(ha(Math.floor(t()*1e6),0,{sy:1}),{p:[0,c+u/2,0],s:[s,u*.62,s],c:f[r],j:.08}),c+=u*.92}return a.add(ha(Math.floor(t()*1e6),0),{p:[.3,c+.8,0],s:[3.4,1.3,3],c:8010272,j:.08}),{geometry:a.build(),colliders:[ui(0,0,0,0,c,0,2.2),Pi(.3,c+.8,0,3)]}}function Xm(t,e){let a=new Dn(t),c=5929530,f=4876850;a.add(dn(.55,.7,6.5,7),{p:[0,3.25,0],c}),a.add(Ai(.55,7,4),{p:[0,6.5,0],c});for(let[r,s,u]of[[1,2.6,2.4],[-1,3.6,1.8]])a.add(dn(.36,.36,1.4,6),{p:[r*.9,s,0],r:[0,0,Math.PI/2],c:f}),a.add(dn(.36,.4,u,6),{p:[r*1.55,s+u/2,0],c:f}),a.add(Ai(.28,6,4),{p:[r*1.55,s+u+.1,0],c:e.accent,g:1.6,j:0});return a.add(Ai(.35,6,4),{p:[0,7,0],c:e.accent,g:1.8,j:0}),{geometry:a.build(),colliders:[ui(0,0,0,0,6.5,0,.9)]}}function qm(t){let e=new Dn(t),a=4+Math.floor(t()*3);for(let c=0;c<a;c++){let f=c*In/a+t(),r=c===0?0:.25+t()*.35,s=c===0?11:5+t()*5,u=c===0?1.6:.8+t()*.6;e.add(No(u,s,5),{p:[Math.cos(f)*(c?1.4:0),s/2-.3,Math.sin(f)*(c?1.4:0)],r:[Math.sin(f)*r,t()*In,-Math.cos(f)*r],c:t()<.5?12577018:9097456,g:.12,j:.12})}return{geometry:e.build(),colliders:[ui(0,0,0,0,9,0,1.6)]}}function Ym(t){let e=new Dn(t);e.add(dn(.35,.5,4,6),{p:[0,2,0],c:4864558});for(let a=0;a<4;a++){let c=3.4-a*.7,f=3+a*2.4;e.add(No(c,3.6,7),{p:[0,f+1.8,0],r:[0,t(),0],c:2381898}),e.add(No(c*.82,1.3,7),{p:[0,f+3,0],r:[0,t(),0],c:15660280})}return{geometry:e.build(),colliders:[ui(0,0,0,0,12,0,1.4)]}}function Km(t){let e=new Dn(t),a=5+Math.floor(t()*4),c=0;for(let f=0;f<a;f++){let r=t()*In,s=f===0?0:1.2+t()*1.6,u=3+t()*7;c=Math.max(c,u),e.add(dn(.85,.9,u,6),{p:[Math.cos(r)*s,u/2,Math.sin(r)*s],c:t()<.5?2367518:3156520,j:.1})}return e.add(It(3.2,.25,.3),{p:[.4,.15,1.6],r:[0,t()*3,0],c:16734740,g:2.2,j:0}),{geometry:e.build(),colliders:[ui(0,0,0,0,c,0,2.4)]}}function jm(t){let e=new Dn(t);e.add(dn(1.6,4.2,3.2,8),{p:[0,1.6,0],c:2761762,j:.12}),e.add(dn(1.5,1.5,.3,8),{p:[0,3.15,0],c:16738842,g:2.8,j:0});for(let a=0;a<5;a++){let c=t()*In;e.add(It(.25,.2,2.4),{p:[Math.cos(c)*2.4,1.5,Math.sin(c)*2.4],r:[.6,-c,0],c:16734740,g:1.8,j:0})}return{geometry:e.build(),colliders:[Pi(0,1.2,0,3.2)]}}function Zm(t,e){let a=new Dn(t),c=5916214,f=e.foliage,r=4104288,s=e.accent,u=26;a.add(dn(1.3,2.4,u,7,!0),{p:[0,u/2,0],c});for(let d=0;d<3;d++){let o=d*In/3+t();a.add(No(1.1,6,5),{p:[Math.cos(o)*2.2,1.6,Math.sin(o)*2.2],r:[Math.sin(o)*1,0,-Math.cos(o)*1],c})}for(let d=0;d<3;d++){let o=d*In/3+t(),m=Math.cos(o),g=Math.sin(o),l=u-6+d*2.5;a.add(dn(.4,.6,7,5,!0),{p:[m*3,l,g*3],r:[g*.9,0,-m*.9],c}),a.add(Ai(5.5-d*.6,8,4),{p:[m*5.6,l+3,g*5.6],s:[1,.36,1],c:d%2?r:f,j:.1});for(let P=0;P<2;P++)a.add(tu(.5,0),{p:[m*5.6+(t()-.5)*6,l+1.2,g*5.6+(t()-.5)*6],c:s,g:2.2,j:0})}return a.add(Ai(8,9,4),{p:[0,u+2,0],s:[1,.34,1],c:f,j:.1}),a.add(Ai(5,8,4),{p:[.8,u+4.2,-.5],s:[1,.4,1],c:r,j:.1}),{geometry:a.build(),colliders:[ui(0,0,0,0,u,0,2.6),Pi(0,u+2.5,0,8.5)]}}function Qm(t){let e=new Dn(t),a=7+Math.floor(t()*3);for(let c=0;c<a;c++){let f=c*In/a+t()*.4,r=Math.cos(f),s=Math.sin(f),u=2.2+t()*1.2;e.add(It(.7,.08,u),{p:[r*u*.45,.6+t()*.3,s*u*.45],r:[.5,-f+Math.PI/2,0],c:t()<.5?3836464:2781236})}return{geometry:e.build(),colliders:[]}}function $m(t,e){let a=new Dn(t),c=7;a.add(dn(.7,1.1,c,7),{p:[0,c/2,0],c:14209216}),a.add(Ai(4.6,12,5,0),{p:[0,c,0],s:[1,.42,1],c:11553440,j:.1}),a.add(dn(4.1,4.1,.25,12),{p:[0,c-.25,0],c:e.accent,g:1.4,j:0});for(let f=0;f<6;f++){let r=t()*In,s=t()*3;a.add(Ai(.35,5,3),{p:[Math.cos(r)*s,c+1.75,Math.sin(r)*s],c:15786224})}return{geometry:a.build(),colliders:[ui(0,0,0,0,c,0,1.2),Pi(0,c+.5,0,4.4)]}}function Jm(t){let e=new Dn(t),a=9071174,c=0,f=0,r=.12+t()*.18,s=6,u=2.4;for(let d=0;d<s;d++){let o=r*(1+d*.35);e.add(dn(.36-d*.025,.42-d*.025,u,6,!0),{p:[c+Math.sin(o)*u/2,f+Math.cos(o)*u/2,0],r:[0,0,-o],c:d%2?a:8019004}),c+=Math.sin(o)*u,f+=Math.cos(o)*u}for(let d=0;d<8;d++){let o=d*In/8+t()*.3;e.add(It(5.6,.1,1.1),{p:[c+Math.cos(o)*2.6,f-.6,Math.sin(o)*2.6],r:[0,-o,-.42],c:d%2?4102706:3046954})}for(let d=0;d<3;d++)e.add(tu(.34,0),{p:[c+(t()-.5)*.8,f-.5,(t()-.5)*.8],c:5917226});return{geometry:e.build(),colliders:[ui(0,0,0,c,f,0,.9)]}}function eg(t,e){let a=new Dn(t),c=4+Math.floor(t()*4),f=[11563263,7399679,14708944,10125567],r=0;for(let s=0;s<c;s++){let u=s*In/c+t(),d=s===0?.05:.3+t()*.4,o=s===0?7+t()*3:2.5+t()*4,m=s===0?1.1:.5+t()*.4,g=Math.cos(u),l=Math.sin(u),P=f[Math.floor(t()*f.length)],p=l*d,I=-g*d;jr.setFromEuler(Gl.set(p,0,I)),jo.set(0,1,0).applyQuaternion(jr);let H=g*(s?.9:0),J=l*(s?.9:0);a.add(dn(m,m*1.05,o,6),{p:[H+jo.x*o/2,jo.y*o/2-.2,J+jo.z*o/2],r:[p,0,I],c:P,g:.35,j:.12}),a.add(No(m,m*2.2,6),{p:[H+jo.x*(o+m*1.1),jo.y*(o+m*1.1)-.2,J+jo.z*(o+m*1.1)],r:[p,0,I],c:P,g:1.6,j:0}),r=Math.max(r,o)}return{geometry:a.build(),colliders:[ui(0,0,0,0,r*.8,0,1.6)]}}function tg(t){let e=new Dn(t),a=40;e.add(dn(3.2,3.8,a,6),{p:[0,a/2,0],c:9067224,g:.22,j:.1}),e.add(No(3.2,8,6),{p:[0,a+4,0],c:13148415,g:1.8,j:0});for(let c=0;c<3;c++){let f=c*In/3+t(),r=Math.cos(f),s=Math.sin(f),u=10+t()*10;e.add(dn(1.3,1.5,u,6),{p:[r*3.4,u/2-.5,s*3.4],r:[s*.25,0,-r*.25],c:5951728,g:.3,j:.1})}return{geometry:e.build(),colliders:[ui(0,0,0,0,a+6,0,3.8)]}}var ts={bunker:{build:Hm,battle:!0,scale:[.95,1.15],spacing:9,align:.25,sink:.3,colors:!1},barricade:{build:Om,battle:!0,scale:[.9,1.25],spacing:2.6,align:.6,sink:.15,hp:45,kind:"barricade"},sandbags:{build:Fm,battle:!0,scale:[.95,1.2],spacing:4.2,align:.7,sink:.12},tankWreck:{build:km,battle:!0,scale:[.95,1.2],spacing:5,align:.8,sink:.25},crashedHull:{build:Bm,battle:!0,scale:[1,1.25],spacing:26,align:.6,sink:2.2},commTower:{build:Gm,battle:!0,scale:[.9,1.2],spacing:4,align:0,sink:.2},fuelTank:{build:zm,battle:!0,scale:[.9,1.1],spacing:3,align:0,sink:.1,hp:25,kind:"fuelTank",explosive:!0},rock:{build:Vm,scale:[1.6,7.5],spacing:.9,align:.7,sink:.3,place:{minH:-1,maxSlope:.9}},hoodoo:{build:Wm,scale:[.9,1.6],spacing:3,align:.1,sink:.2,place:{minH:0,maxSlope:.35}},cactus:{build:Xm,scale:[.8,1.3],spacing:1.5,align:0,sink:.1,place:{minH:0,maxSlope:.3}},iceSpike:{build:qm,scale:[.8,1.8],spacing:2.4,align:.4,sink:.3,place:{minH:4,maxSlope:.8}},pine:{build:Ym,scale:[.8,1.4],spacing:3,align:0,sink:.2,place:{minH:6,maxSlope:.4}},basalt:{build:Km,scale:[.8,1.6],spacing:3,align:.2,sink:.4,place:{minH:2,maxSlope:.6}},vent:{build:jm,scale:[.9,1.6],spacing:4,align:.6,sink:.4,place:{minH:2,maxSlope:.35}},alienTree:{build:Zm,scale:[.8,1.5],spacing:7,align:0,sink:.4,place:{minH:2,maxSlope:.4}},fern:{build:Qm,scale:[.8,1.6],spacing:1.5,align:.6,sink:.1,place:{minH:.5,maxSlope:.6}},mushroom:{build:$m,scale:[.7,1.5],spacing:4.5,align:.2,sink:.2,place:{minH:.5,maxSlope:.45}},palm:{build:Jm,scale:[.85,1.35],spacing:2.5,align:.1,sink:.3,place:{minH:.8,maxH:30,maxSlope:.4}},crystal:{build:eg,scale:[.7,1.8],spacing:2.4,align:.5,sink:.2,place:{minH:-5,maxSlope:.9}},spire:{build:tg,scale:[.6,1.3],spacing:5,align:.1,sink:.6,place:{minH:0,maxSlope:.5}}};var ho=Math.PI*2,po=700,ng=1800,Zr=2500,lu=45,Ws=()=>typeof performance<"u"?performance.now():Date.now(),ql=null,ns=192,Ks=96,xa=new Y(.28,.92,-.27).normalize();function ig(){let t=new Uint8Array(ns*Ks*4);for(let e=0;e<Ks;e++){let a=(e+.5)/Ks*Math.PI,c=Math.sin(a),f=-Math.cos(a);for(let r=0;r<ns;r++){let s=(r+.5)/ns*ho,u=-Math.cos(s)*c,d=Math.sin(s)*c,o=u*xa.x+f*xa.y+d*xa.z,m=Math.exp(-o*o*9),g=Ms(u*2.1+3.7,f*2.1,d*2.1,4),l=Ms(u*3.3+11,f*3.3+7,d*3.3,3),P=Ms(u*5.5-4,f*5.5,d*5.5+9,2),p=(e*ns+r)*4;t[p]=Math.min(255,(Ss(.44,.74,g)*(.45+.75*m)+m*.12)*255),t[p+1]=Ss(.5,.74,l)*255,t[p+2]=Ss(.5,.68,P)*m*255,t[p+3]=255}}return t}var Ea=null;function og(){if(!Ea){let e=Vn(14580241),a=64;Ea=new Uint8Array(a*a*4);for(let c=0;c<a*a;c++){let f=(e()*.7+e()*.3)*255;Ea[c*4]=f,Ea[c*4+1]=e()*255,Ea[c*4+3]=255}}let t=new br(Ea,64,64,Sr,Mr);return t.wrapS=t.wrapT=vr,t.magFilter=xr,t.minFilter=kr,t.generateMipmaps=!0,t.colorSpace=Tr,t.needsUpdate=!0,t}var fu=t=>[t>>16&255,t>>8&255,t&255],Xs=t=>t?t.map(([e,a])=>[e,fu(a)]):void 0,qs=new Y,Yl=new Y,jt=new Y,va=new Y,Wv=new Rn,cu=new Bi,Ys=new _t,rg=new Y(0,0,1);function uu(t,e){e=e||{};let a=Ws(),c=Ko[e.envId]?e.envId:"desert",f=Ko[c],r=((e.seed|0)>>>0^wr("space:"+(e.index||0)))>>>0,s=Vn(r),u=!!(t&&t.isPhone),d=e.starColor&&e.starColor.isColor?e.starColor.clone():new _t(1,.92,.8),o=new io;o.name="world:space";let m=[],g=[],l=[],P=[],p=t&&t.camera&&t.camera.far?t.camera.far:3e4,I=Math.max(7e3,Math.min(2e4,p*.66)),H=s()*ho,J=b=>b.applyAxisAngle(wc.DEFAULT_UP,H),G=J(new Y(0,-160,-1790).setLength(ng)),ve=J(new Y(170,90,640)),Pe=J(new Y(.88+(s()-.5)*.3,.36+(s()-.5)*.3,.22+(s()-.5)*.3).normalize()),gt=80+s()*40,Ve=J(new Y(.85,.48+(s()-.5)*.3,.25).normalize().multiplyScalar(po+560)).add(G),ut=new Y().subVectors(G,ve).normalize(),He=new Es(d,3.1);He.position.copy(Pe).multiplyScalar(1e3),He.target.position.set(0,0,0);let kt=d.clone().lerp(new _t(6979839),.6),Lt=new _t(2363930),Ue=new _s(kt,Lt,.42);o.add(He,He.target,Ue);let xt=new io;xt.name="sky";let ot=new io;ot.quaternion.setFromEuler(new Po(s()*ho,s()*ho,s()*ho)),xt.add(ot),o.add(xt);{ql||(ql=ig());let b=new br(ql,ns,Ks,Sr,Mr);b.wrapS=vr,b.magFilter=b.minFilter=xr,b.colorSpace=Tr,b.needsUpdate=!0,l.push(b);let D=(()=>{let z={};return d.getHSL(z),z.h})(),W=new _t().setHSL((D+.55+s()*.15)%1,.75,.42),A=new _t().setHSL((D+.85+s()*.2)%1,.65,.36),le=new Gi({side:ya,depthWrite:!1,fog:!1}),de=Oo(b,Mo());le.colorNode=ln(.0025,.003,.009).add(ln(W.r,W.g,W.b).mul(de.r.mul(.34))).add(ln(A.r,A.g,A.b).mul(de.g.mul(.2))).mul(Cn(1).sub(de.b.mul(.7)));let Ce=new xo(I,48,24),nt=new Jn(Ce,le);nt.renderOrder=20,nt.frustumCulled=!1,nt.name="nebula",ot.add(nt),m.push(Ce),g.push(le)}{let b=u?1300:2e3,D=I*.9,W=new Float32Array(b*4),A=new Float32Array(b*4);for(let K=0;K<b;){let ie=s()*2-1,ke=s()*ho,Oe=Math.sqrt(1-ie*ie),We=Oe*Math.cos(ke),ce=ie,N=Oe*Math.sin(ke),ne=We*xa.x+ce*xa.y+N*xa.z;if(s()>.3+.7*Math.exp(-ne*ne*12))continue;let pe=s()<.045,_e=K*4;W[_e]=We*D,W[_e+1]=ce*D,W[_e+2]=N*D,W[_e+3]=D*.0034*(pe?1.7+s()*.8:.55+s()*.9),Ys.setHSL(.55+s()*.17-(s()<.25?.5:0),.2+s()*.45,.8).multiplyScalar(pe?3+s()*2:.35+s()*.9),A[_e]=Ys.r,A[_e+1]=Ys.g,A[_e+2]=Ys.b,A[_e+3]=s(),K++}let le=Ha(new Rr(W,4)),de=Ha(new Rr(A,4)),Ce=new Oa({transparent:!0,depthWrite:!1,blending:ai,fog:!1});Ce.positionNode=le.xyz,Ce.scaleNode=le.w;let nt=Mo().sub(.5).length().mul(2);Ce.colorNode=de.rgb.mul(si(ci.mul(2.2).add(de.a.mul(60))).mul(.15).add(.85)),Ce.opacityNode=Cn(1).sub(zn(0,1,nt)).pow(2);let z=new Aa(Ce);z.count=b,z.frustumCulled=!1,z.renderOrder=15,z.name="stars",ot.add(z),g.push(Ce)}{let b=new Oa({transparent:!0,depthWrite:!1,blending:ai,fog:!1}),D=Mo().sub(.5).mul(2),W=D.length(),A=Cn(1).sub(zn(.035,.06,W)),le=vs(W.mul(-9)).mul(1.7).add(vs(W.mul(-3.2)).mul(.32)),de=Lo(si(Da(D.y,D.x).mul(3))).pow(28).mul(vs(W.mul(-5))).mul(.55),Ce=d,nt=d.clone().lerp(new _t(1,1,1),.65);b.colorNode=ln(nt.r,nt.g,nt.b).mul(A.mul(9)).add(ln(Ce.r,Ce.g,Ce.b).mul(le.add(de))),b.opacityNode=Cn(1);let z=new Aa(b);z.position.copy(Pe).multiplyScalar(I*.8),z.scale.setScalar(I*.5),z.frustumCulled=!1,z.renderOrder=16,z.name="sun",xt.add(z),g.push(b)}let Ie=f.planetLook,be=wn(Pe.clone()),rt=Yc({scene:o,uSunDir:be,isPhone:u}),se=r>>>5&1,Je={key:"frontier-"+c+"-"+se+":planet",name:e.planetName||"PLANET",type:"rocky",paint:Ie.paint,r:po,seed:7+se*31+wr(c)%40,tilt:.2+s()*.35,spin:.004,stops:Xs(Ie.stops),ocean:Xs(Ie.ocean),land:Xs(Ie.land),desert:Ie.desert!==void 0?fu(Ie.desert):void 0,sea:Ie.sea,clouds:!!Ie.clouds,atmo:Ie.atmo,moons:[{r:gt,stops:Xs(Ie.moon)}]},ze=rt.create(Je,{x:1,y:0});ze.group.position.copy(G),rt.runBakes(u?320:400);let je=[],U=null,et=null;if(ze.group.traverse(b=>{if(!b.isMesh)return;b.material&&b.material.map&&je.push(b.material.map);let D=b.geometry&&b.geometry.parameters?b.geometry.parameters.radius:0;Math.abs(D-po)<.001&&b.material&&b.material.map?U=b:Math.abs(D-gt)<.001&&(et=b)}),et&&et.position.subVectors(Ve,G),U){let b=og();l.push(b);let D=new tr({roughness:1,metalness:0}),W=Oo(U.material.map,Mo()),A=Oo(b,Mo().mul(er(96,48))).r.mul(.6).add(Oo(b,Mo().mul(er(331,165))).g.mul(.4));if(D.colorNode=W.rgb.mul(A.mul(.42).add(.79)),Ie.emissive){let le=Ie.emissive;D.emissiveNode=W.rgb.mul(W.rgb).mul(ln(le[0],le[1],le[2]).mul(1.6))}U.material=D,g.push(D)}let st={position:G,radius:po,name:e.planetName||Je.name,envId:c},Ct=_a(G.x,G.y,G.z,po,null),Ke=_a(Ve.x,Ve.y,Ve.z,gt*.98,null),pt=[Ct,Ke],un=Ws(),zt=zs(64),Ht=[];{let b=[[-900,120,-300,330],[950,-80,200,300],[-300,260,1300,260],[600,300,1150,240]],D=s()<.6?3:2,W=[0,1,s()<.5?2:3];for(let A=0;A<D;A++){let le=b[W[A]];for(let de=0;de<20;de++){let Ce=J(new Y(le[0]+(s()-.5)*300,le[1]+(s()-.5)*200,le[2]+(s()-.5)*300)),nt=le[3]*(.85+s()*.3);if(Ce.length()+nt*.5>Zr-200||Ce.distanceTo(ve)<nt+260||Ce.distanceTo(G)<po+nt+180)continue;jt.subVectors(G,ve);let z=jt.length();jt.multiplyScalar(1/z);let K=Math.max(0,Math.min(z,va.subVectors(Ce,ve).dot(jt)));if(va.copy(ve).addScaledVector(jt,K).distanceTo(Ce)<nt+200||Ht.some(ke=>ke.center.distanceTo(Ce)<ke.radius+nt+150))continue;let ie=new Rn().setFromEuler(new Po((s()-.5)*1.2,s()*ho,(s()-.5)*1.2));Ht.push({center:Ce,radius:nt,flat:.32+s()*.2,q:ie});break}}}let Bt=4,bt=2,Vt=[],Mt={desert:[.06,.32],ice:[.58,.12],lava:[.02,.28],jungle:[.09,.2],ocean:[.08,.15],crystal:[.74,.22]}[c]||[.07,.2];function X(b,D,W,A,le){if(zt.overlaps(b,D,W,A*.95+4)||jt.set(b,D,W).distanceTo(ve)<A+120)return!1;let de={kind:"asteroid",position:new Y(b,D,W),r:A,size:A,hp:A*7,alive:!0,destructible:A<12,variant:le?Bt+Math.floor(s()*bt):Math.floor(s()*Bt),pool:null,idx:-1,color:new _t,collider:null,q:new Rn().setFromEuler(new Po(s()*ho,s()*ho,s()*ho)),axis:new Y(s()-.5,s()-.5,s()-.5).normalize(),rate:(.06+s()*.32)*Math.min(1,14/A)*(s()<.5?-1:1)};return s()<.12?de.color.setHSL(Mt[0]+(s()-.5)*.05,Mt[1]+.15,.36+s()*.2):de.color.setHSL(.06+s()*.05,.06+s()*.16,.26+s()*.26),de.collider=zt.add(_a(b,D,W,A*.86,de)),Vt.push(de),!0}{let b=u?72:96;for(let D of Ht){let W=2+(s()<.5?1:0);for(let A=0,le=0;A<W&&le<40;le++)jt.set((s()-.5)*1.1,(s()-.5)*1.1*D.flat,(s()-.5)*1.1).multiplyScalar(D.radius).applyQuaternion(D.q).add(D.center),X(jt.x,jt.y,jt.z,60+s()*60,!0)&&A++;for(let A=0,le=0;A<b&&le<b*8;le++){let de=s()*2-1,Ce=s()*ho,nt=Math.sqrt(1-de*de),z=Math.cbrt(s())*D.radius;jt.set(nt*Math.cos(Ce)*z,de*z*D.flat,nt*Math.sin(Ce)*z).applyQuaternion(D.q).add(D.center);let K=3+37*Math.pow(s(),2.3);X(jt.x,jt.y,jt.z,K,K>30)&&A++}}}let Q=nu({spin:!0});g.push(Q);let Me=[];for(let b=0;b<Bt+bt;b++){let D=Vt.filter(z=>z.variant===b);if(!D.length){Me.push(null);continue}let W=b>=Bt,A=new Dn(Vn(r^b*7919));A.add(ha(r%9973+b*131,W?2:1,{amp:W?.24:.2,cuts:W?4:3}),{c:16777215,j:.14});let le=A.build(),de=new Rr(new Float32Array(D.length*3),3),Ce=new Rr(new Float32Array(D.length*4),4);le.setAttribute("ctr",de),le.setAttribute("spin",Ce);let nt=new Ei(le,Q,D.length,{colors:!0,parent:o,name:"rocks"+b});for(let z of D)z.pool=nt,z.idx=nt.alloc(),nt.setTransform(z.idx,z.position,z.q,z.r),nt.setColor(z.idx,z.color),de.setXYZ(z.idx,z.position.x,z.position.y,z.position.z),Ce.setXYZW(z.idx,z.axis.x,z.axis.y,z.axis.z,z.rate);nt.commit(),Me.push(nt),P.push(nt),m.push(le)}let me=Ws(),Ne=Bs({roughness:.55,metalness:.42});g.push(Ne);let lt=null,tt=null,y="station",T={kind:"structure",destructible:!1,alive:!0};{let b=((e.index||0)+(r&1))%2===0;y=b?"station":"wreck";let D=null;for(let ie=0;ie<30&&!D;ie++){let ke=J(new Y(650+(s()-.5)*400,220+(s()-.5)*200,-900+(s()-.5)*400));ie>15&&ke.set((s()-.5)*2600,(s()-.5)*800,(s()-.5)*2600),!(ke.length()>Zr-450||ke.distanceTo(G)<po+420||ke.distanceTo(ve)<450)&&(Ht.some(Oe=>Oe.center.distanceTo(ke)<Oe.radius+330)||(D=ke))}lt=D||J(new Y(650,220,-900));let W=new Rn().setFromEuler(new Po((s()-.5)*.7,s()*ho,(s()-.5)*.7)),A=b?iu(Vn(r^22439)):ou(Vn(r^16068)),le=new Jn(A.hull,Ne);le.position.copy(lt),le.quaternion.copy(W),le.name=y,o.add(le),m.push(A.hull),A.ring&&(tt=new Jn(A.ring,Ne),tt.position.copy(lt),tt.quaternion.copy(W),tt.name="stationRing",o.add(tt),m.push(A.ring)),cu.compose(lt,W,jt.set(1,1,1));let de=[];Vs(A.colliders,cu,1,T,de);for(let ie of de)zt.add(ie);let Ce=new Dn(Vn(r^3563)),nt=u?40:55;for(let ie=0,ke=0;ie<nt&&ke<nt*6;ke++){let Oe=s()*2-1,We=s()*ho,ce=Math.sqrt(1-Oe*Oe),N=95+Math.pow(s(),.8)*240;jt.set(ce*Math.cos(We)*N,Oe*N*.45,ce*Math.sin(We)*N).applyQuaternion(W).add(lt);let ne=.6+s()*.9;if(zt.overlaps(jt.x,jt.y,jt.z,9*ne+3))continue;let pe=ru(Ce,s,jt.x,jt.y,jt.z,ne);zt.add(_a(jt.x,jt.y,jt.z,pe*.75,T)),ie++}let z=Ce.build(),K=new Jn(z,Ne);K.name="debris",K.frustumCulled=!1,o.add(K),m.push(z)}let R=au(Vn(r^27262),lu),B=new io;B.name="jumpGate",B.visible=!1;let $;{let b=null,D=-1e9,W=96,A=Math.PI*(3-Math.sqrt(5));for(let le=0;le<W;le++){let de=1-(le+.5)/W*2,Ce=Math.sqrt(1-de*de),nt=le*A,z=jt.set(Math.cos(nt)*Ce,de,Math.sin(nt)*Ce).multiplyScalar(po+560).add(G),K=z.length();if(K>Zr-400)continue;let ie=z.distanceTo(lt)>420&&z.distanceTo(Ve)>gt+320&&z.distanceTo(ve)>280;for(let Oe of Ht)z.distanceTo(Oe.center)<Oe.radius+240&&(ie=!1);if(!ie)continue;let ke=-K+s()*150;ke>D&&(D=ke,b=z.clone())}$=b||G.clone().addScaledVector(jt.subVectors(ve,G).normalize(),po+560)}B.position.copy($);let Re=new Jn(R.frame,Ne),qe=new Jn(R.inner,Ne);m.push(R.frame,R.inner);let ht=wn(0),vt;{let b=new ms(R.innerR,64),D=new Gi({transparent:!0,depthWrite:!1,blending:ai,side:Zi,fog:!1}),W=Mo().sub(.5).mul(2),A=W.length(),le=Da(W.y,W.x),de=si(le.mul(5).add(A.mul(14)).sub(ci.mul(3.2))).mul(.5).add(.5),Ce=si(A.mul(26).sub(ci.mul(5))).mul(.5).add(.5).pow(4),nt=zn(.6,1,A),z=Cn(1).sub(zn(0,.35,A));D.colorNode=ln(.22,.9,1.35).mul(de.mul(.3).add(Ce.mul(.35)).add(nt.mul(.9)).add(z.mul(.5)).mul(ht)),vt=new Jn(b,D),vt.renderOrder=8,m.push(b),g.push(D)}B.add(Re,qe,vt),o.add(B);let Ze=zt.add(Wl($.x,$.y,$.z,0,0,1,lu,3.4,T));Ze.active=!1;let at=new Y(0,0,1),Le=Gs({count:u?140:200,box:240,size:.5,color:11058400,opacity:.5,additive:!0,rng:s});o.add(Le.object),g.push(Le.object.material);let O=Ws();console.log("[frontier/world] space "+c+": sky+planet "+(un-a).toFixed(1)+" ms, rocks "+(me-un).toFixed(1)+" ms, total "+(O-a).toFixed(1)+" ms; "+Vt.length+" asteroids in "+Ht.length+" fields, "+y+", baking "+rt.baking);let Jt=!0,Kt=!1,En=!1,gn=0,kn=!0,qn=0,Pn=!1,Ln=new Y,i={planet:st},E={};function L(b,D){t&&t.events&&t.events.emit&&t.events.emit(b,D)}function k(b){if(!b.alive)return;b.alive=!1,b.hp=0,b.collider.active=!1,b.pool.free(b.idx);let D=t&&t.fx;D&&(D.explosion&&D.explosion(b.position,Math.max(.6,b.r/4),16752736),D.debris&&D.debris(b.position,Math.round(6+b.r*1.2),b.color,Math.max(.6,b.r/6))),L("obstacleDestroyed",{position:b.position.clone(),size:b.r,kind:"asteroid"})}let Z={kind:"space",group:o,sunDir:Pe,envId:c,name:e.name||"SECTOR",planet:st,landmark:y,bounds:{center:new Y(0,0,0),radius:Zr},spawn:{position:ve,forward:ut},hazardLevel:null,jumpGatePosition:null,asteroidFields:Ht,update(b,D){let W=D||t;W&&W.scene&&W.scene.fog&&(W.scene.fog=null);let A=W&&W.camera;A&&xt.position.copy(A.position),ze.update(b,A),rt.baking&&rt.runBakes(u?2.5:4),tt&&tt.rotateY(b*.045);let le=W&&W.player,de=le&&le.position;if(Kt){if(gn<1){gn=Math.min(1,gn+b/1.6);let Ce=gn*gn*(3-2*gn);B.scale.setScalar(.05+.95*Ce),ht.value=Ce}qe.rotation.z-=b*.9,Re.rotation.z+=b*.08}if(de&&le.alive!==!1){let Ce=de.distanceTo(G);if(Jt&&Ce<po*1.06?(Jt=!1,L("enterAtmosphere",i)):!Jt&&Ce>po*1.12&&(Jt=!0),Kt&&!En){let nt=jt.subVectors(de,$).dot(at);if(Pn&&nt>0!=qn>0){let z=qn/(qn-nt||1e-6);va.lerpVectors(Ln,de,z).sub($),va.addScaledVector(at,-va.dot(at)),va.length()<R.innerR+1&&(En=!0,L("jumpGate",E))}qn=nt,Ln.copy(de),Pn=!0}}for(let Ce=0;Ce<Me.length;Ce++)Me[Ce]&&Me[Ce].commit()},gravityAt(b,D){jt.subVectors(G,b);let W=jt.length(),A=po*2.5;if(W>=A||W<1)return D.set(0,0,0);let le=1-(W-po)/(A-po);return D.copy(jt).multiplyScalar(3*Math.min(1,le)*le/W)},heightAt(){return-1/0},groundNormalAt(b,D,W){return W.set(0,1,0)},hazardAt(){return null},collideSphere(b,D,W){let A=zt.collide(b.x,b.y,b.z,D,W);for(let le=0;le<pt.length;le++){let de=ks(pt[le],b.x,b.y,b.z,D,qs);de>A&&(A=de,W.copy(qs))}return A},raycast(b,D,W,A){if(!(W>0))return!1;let le=1/0,de=null;zt.raycast(b.x,b.y,b.z,D.x,D.y,D.z,W)&&(le=zt.hit.t,de=zt.hit.collider.ref,Yl.copy(zt.hit.normal));for(let Ce=0;Ce<pt.length;Ce++){let nt=Xl(pt[Ce],b.x,b.y,b.z,D.x,D.y,D.z,Math.min(W,le),qs);nt>=0&&nt<le&&(le=nt,de=null,Yl.copy(qs))}return le===1/0?!1:(A&&(A.dist=le,A.point&&A.point.set(b.x+D.x*le,b.y+D.y*le,b.z+D.z*le),A.normal&&A.normal.copy(Yl),A.ref=de&&de.destructible||de&&de.kind==="asteroid"?de:null),!0)},obstaclesNear(b,D,W){let A=zt.near(b,D,W,0);for(let le=0;le<pt.length;le++){let de=pt[le],Ce=D+de.radius;de.position.distanceToSquared(b)<Ce*Ce&&(W[A++]=de)}return W.length>A&&(W.length=A),A},hitObstacle(b,D,W){!b||b.kind!=="asteroid"||!b.destructible||!b.alive||!(D>0)||(b.hp-=D,b.hp<=0&&k(b))},spawnPoints(b,D,W){W=W||[],D=Math.max(0,D|0);let A=Vn((r^wr(b||"air")^Math.imul(++te,2654435761))>>>0),le=(z,K)=>{(!W[z]||!W[z].isVector3)&&(W[z]=new Y),W[z].copy(K)},de=t&&t.player,Ce=de&&de.position?de.position:ve,nt=0;if(b==="crate"||b==="core"){let z=Ht.map(K=>({c:K.center,r:K.radius*.9,flat:K.flat,q:K.q})).concat([{c:lt,r:300,flat:.5,q:null}]);for(let K=0;K<D*80&&nt<D;K++){let ie=z[Math.floor(A()*z.length)],ke=A()*2-1,Oe=A()*ho,We=Math.sqrt(1-ke*ke),ce=(.25+.75*Math.cbrt(A()))*ie.r;if(jt.set(We*Math.cos(Oe)*ce,ke*ce*ie.flat,We*Math.sin(Oe)*ce),ie.q&&jt.applyQuaternion(ie.q),jt.add(ie.c),jt.length()>Zr-150||zt.overlaps(jt.x,jt.y,jt.z,9))continue;let N=!0;for(let ne=0;ne<nt;ne++)if(W[ne].distanceTo(jt)<(K<D*40?110:50)){N=!1;break}N&&le(nt++,jt)}}for(let z=0;nt<D&&z<D*120;z++){let K=A()*2-1,ie=A()*ho,ke=Math.sqrt(1-K*K),Oe=400+A()*800;if(jt.set(ke*Math.cos(ie),K*.6,ke*Math.sin(ie)).normalize().multiplyScalar(Oe).add(Ce),jt.length()>Zr-200&&jt.setLength(Zr-200-A()*300),jt.distanceTo(G)<po*1.15+80||jt.distanceTo(Ve)<gt+80||zt.overlaps(jt.x,jt.y,jt.z,30))continue;let We=!0,ce=z<D*60?260:120;for(let N=0;N<nt;N++)if(W[N].distanceTo(jt)<ce){We=!1;break}We&&le(nt++,jt)}return W.length=nt,W},activateJumpGate(){if(!Kt){Kt=!0,gn=0,Pn=!1,En=!1;let b=t&&t.player;jt.copy(b&&b.position?b.position:ve).sub($),jt.lengthSq()<1&&jt.set(0,0,1),at.copy(jt.normalize()),B.quaternion.setFromUnitVectors(rg,at),B.scale.setScalar(.05),B.visible=!0,Ze.nx=at.x,Ze.ny=at.y,Ze.nz=at.z,Ze.active=!0,Z.jumpGatePosition=$}return $},dispose(){if(kn){kn=!1,o.parent&&o.parent.remove(o),ze.dispose();for(let b of je)b.dispose();for(let b of P)b.dispose();for(let b of m)b.dispose();for(let b of g)b.dispose();for(let b of l)b.dispose();zt.clear()}},_debug:{rockRecs:Vt,fields:Ht,cols:zt,gatePos:$,moonPos:Ve,moonR:gt,landmarkPos:lt,bodies:rt,body:ze,timings:{sky:un-a,rocks:me-un,total:O-a}}},te=0;return Z}var Hn=Math.PI*2,cn=161,vu=2e3,ti=vu/2,wo=vu/(cn-1),ar=1/wo,ag=900,Kl=420,du=945,Fi=(t,e,a)=>{let c=Math.min(1,Math.max(0,(a-t)/(e-t)));return c*c*(3-2*c)},mr=()=>typeof performance<"u"?performance.now():Date.now();function xu(t){let e=new Float32Array(65536),a=t>>>0||2654435769;for(let m=0;m<65536;m++)a^=a<<13,a^=a>>>17,a^=a<<5,e[m]=(a>>>0)/4294967296;let c=Math.cos(.65),f=Math.sin(.65);function r(m,g){let l=Math.floor(m),P=Math.floor(g),p=m-l,I=g-P;p=p*p*(3-2*p),I=I*I*(3-2*I);let H=l&255,J=H+1&255,G=(P&255)<<8,ve=(P+1&255)<<8,Pe=e[G|H],gt=e[G|J],Ve=e[ve|H],ut=e[ve|J];return Pe+(gt-Pe)*p+(Ve-Pe)*I+(Pe-gt-Ve+ut)*p*I}function s(m,g,l){let P=0,p=.5,I=0;for(let H=0;H<l;H++){P+=p*r(m,g),I+=p,p*=.5;let J=(m*c-g*f)*2.03+17.3;g=(m*f+g*c)*2.03-9.1,m=J}return P/I}function u(m,g,l){let P=0,p=.5,I=0,H=1;for(let J=0;J<l;J++){let G=1-Math.abs(r(m,g)*2-1);G*=G,G*=H,H=Math.min(1,G*2),P+=p*G,I+=p,p*=.5;let ve=(m*c-g*f)*2.03+17.3;g=(m*f+g*c)*2.03-9.1,m=ve}return P/I}function d(m,g,l){let P=Math.floor(m),p=Math.floor(g),I=m-P,H=g-p;I=I*I*(3-2*I),H=H*H*(3-2*H);let J=(P%l+l)%l,G=(J+1)%l,ve=(p%l+l)%l<<8,Pe=((p+1)%l+l)%l<<8,gt=e[ve|J],Ve=e[ve|G],ut=e[Pe|J],He=e[Pe|G];return gt+(Ve-gt)*I+(ut-gt)*H+(gt-Ve-ut+He)*I*H}function o(m,g,l,P){let p=0,I=.5,H=0,J=l;for(let G=0;G<P;G++)p+=I*d(m*J,g*J,J),H+=I,I*=.5,J*=2;return p/H}return{n2:r,fbm:s,ridged:u,pfbm:o}}var pu=new Map,hu=null;function mu(t,e,a){let c=t+":"+e+":"+a,f=pu.get(c);f||(f=sg(t,e,a),pu.set(c,f));let r=new br(f,t,t,Sr,Mr);return r.wrapS=r.wrapT=vr,r.magFilter=xr,r.minFilter=kr,r.generateMipmaps=!0,r.colorSpace=Tr,r.needsUpdate=!0,r}function sg(t,e,a){let c=hu||(hu=xu(5369127)),f=new Uint8Array(t*t*4);for(let r=0;r<t;r++)for(let s=0;s<t;s++){let u=s/t,d=r/t,o=(r*t+s)*4,m=c.pfbm(u,d,e,a),g=c.pfbm(u+.37,d+.71,e*2,a-1);f[o]=Math.min(255,Math.max(0,(m-.5)*2.2*255+128)),f[o+1]=Math.min(255,Math.max(0,(g-.5)*2.2*255+128)),f[o+2]=0,f[o+3]=255}return f}var gu={dunes(t,e){let a=e()*Math.PI,c=Math.cos(a),f=Math.sin(a);return{h(r,s){let u=(t.fbm(r/560,s/560,4)-.5)*60+14,d=(r*c+s*f)/46+t.fbm(r/310+11.3,s/310-5.1,2)*7,o=d-Math.floor(d),m=o<.72?o/.72:(1-o)/.28;u+=m*m*12*Fi(.36,.64,t.n2(r/650-3.7,s/650+8.2))+(t.n2(r/45,s/45)-.5)*2.5;let g=t.fbm(r/370+3.1,s/370-1.7,3),l=Fi(.585,.61,g);if(l>0){let P=68+Fi(.665,.685,g)*30+(t.n2(r/60,s/60)-.5)*3;u+=(Math.max(u,P)-u)*l}return u}}},glacier(t){return{h(e,a){let c=(t.fbm(e/470,a/470,4)-.42)*120,f=t.ridged(e/360,a/360,4);return c+=Math.pow(f,2.2)*170*Fi(.42,.62,t.fbm(e/720+5.5,a/720-2.2,3)),c<9&&(c+=(2-c)*Fi(9,3.5,c)),c}}},volcanic(t,e){let a=[];for(let c=0;c<3;c++){let f=e()*Hn+c*2.1,r=280+e()*380;a.push({x:Math.cos(f)*r,z:Math.sin(f)*r,r:150+e()*80,h:105+e()*50})}return{h(c,f){let r=(t.fbm(c/420,f/420,4)-.45)*80+22+(t.fbm(c/55,f/55,2)-.5)*9,s=0;for(let o=0;o<a.length;o++){let m=a[o],g=Math.hypot(c-m.x,f-m.z)/m.r;if(g<1){let l=1-g;s=Math.max(s,l),r+=Math.pow(l,1.6)*m.h-(g<.17?(1-g/.17)*m.h*.33:0)}}let u=Math.abs(t.fbm(c/520+7.7,f/520+1.3,3)-.5),d=Fi(.05,.012,u)*(1-Fi(.05,.4,s));return r+(-9-r)*d*.95},glow(c,f){for(let r=0;r<a.length;r++){let s=a[r],u=Math.hypot(c-s.x,f-s.z)/s.r;if(u<.12)return 1-u/.12}return 0}}},hills(t){return{h(e,a){let c=(t.fbm(e/400,a/400,4)-.44)*140;return c+=Math.pow(t.ridged(e/280+3,a/280-7,4),3)*60*Fi(.45,.65,t.fbm(e/600,a/600+4,2)),c<2&&(c=2+(c-2)*.25),c}}},islands(t){return{h(e,a){let c=t.fbm(e/380,a/380,4),f=(c-.53)*240;return f>0?(f=f*.5+Math.pow(Math.max(0,c-.62)*5,2)*55,f+=(t.fbm(e/70,a/70,2)-.5)*6*Fi(0,10,f),f<3.5&&(f*=.6)):f=Math.max(f*.7,-42),f}}},plateaus(t){return{h(e,a){let c=t.fbm(e/430,a/430,4),f=(c-.28)*7.5,r=Math.floor(f),s=f-r,u=(r+Fi(.7,.95,s))*30-6+(t.n2(e/60,a/60)-.5)*3;return u+=Math.pow(t.ridged(e/110+9,a/110-4,2),8)*60*Fi(.5,.7,t.fbm(e/500-2,a/500+6,2)),u}}}};function lg(t){let e=new _t;return t.map(([a,c])=>(e.set(c),[a,e.r,e.g,e.b]))}function cg(t,e,a){if(a<=e[0][0]){let f=e[0];t[0]=f[1],t[1]=f[2],t[2]=f[3];return}for(let f=1;f<e.length;f++){let r=e[f];if(a<=r[0]){let s=e[f-1],u=(a-s[0])/(r[0]-s[0]||1);t[0]=s[1]+(r[1]-s[1])*u,t[1]=s[2]+(r[2]-s[2])*u,t[2]=s[3]+(r[3]-s[3])*u;return}}let c=e[e.length-1];t[0]=c[1],t[1]=c[2],t[2]=c[3]}var Qr=t=>{let e=new _t(t);return[e.r,e.g,e.b]};function js(t,e,a){t[0]+=(e[0]-t[0])*a,t[1]+=(e[1]-t[1])*a,t[2]+=(e[2]-t[2])*a}var $r=new Y,Hr=new Y,Ma=new Rn,Zs=new Rn,_u=new Bi,is=new Y,Eu=new Y(0,1,0),fg=new Rn,Li=[0,0,0],ug=new _t;function Mu(t,e){e=e||{};let a=mr(),c=Ko[e.envId]||Ko.desert,f=((e.seed|0)>>>0^wr("surface:"+c.id))>>>0,r=Vn(f),s=!!(t&&t.isPhone),u=xu(f),d=new io;d.name="world:surface:"+c.id;let o=[],m=[],g=[],l=[],P=c.hazard?0:null,p=P===null?-1e9:P+2.5,I=new Float32Array(cn*cn),H=(gu[c.terrain.style]||gu.hills)(u,r),J=c.terrain.rim||220;for(let _=0,V=0;_<cn;_++){let q=-ti+_*wo;for(let j=0;j<cn;j++,V++){let ee=-ti+j*wo,oe=Math.sqrt(ee*ee+q*q);if(oe>845){let ye=J+(u.fbm(ee/150+40.5,q/150-12.5,2)-.5)*150+Math.max(0,oe-985)*.35;if(oe>=985){I[V]=ye;continue}let he=H.h(ee,q);I[V]=he+(Math.max(he,ye)-he)*Fi(850,985,oe)}else I[V]=H.h(ee,q)}}function G(_,V){let q=(_+ti)*ar,j=(V+ti)*ar;q>=0?q>cn-1.0001&&(q=cn-1.0001):q=0,j>=0?j>cn-1.0001&&(j=cn-1.0001):j=0;let ee=q|0,oe=j|0,ye=q-ee,he=j-oe,we=oe*cn+ee;if(ye+he<=1)return I[we]+(I[we+1]-I[we])*ye+(I[we+cn]-I[we])*he;let Be=I[we+cn+1];return Be+(I[we+cn]-Be)*(1-ye)+(I[we+1]-Be)*(1-he)}function ve(_,V,q){return q.set(G(_-2.5,V)-G(_+2.5,V),2*2.5,G(_,V-2.5)-G(_,V+2.5)),q.normalize()}function Pe(_,V,q){let j=G(_,V),ee=0;for(let oe=0;oe<8;oe++){let ye=oe*Hn/8,he=Math.cos(ye),we=Math.sin(ye);ee=Math.max(ee,Math.abs(G(_+he*q,V+we*q)-j),Math.abs(G(_+he*q*.5,V+we*q*.5)-j))}return ee}function gt(_,V,q,j,ee){let oe=q+j,ye=Math.max(0,Math.floor((_-oe+ti)*ar)),he=Math.min(cn-1,Math.ceil((_+oe+ti)*ar)),we=Math.max(0,Math.floor((V-oe+ti)*ar)),Be=Math.min(cn-1,Math.ceil((V+oe+ti)*ar));for(let St=we;St<=Be;St++)for(let Nt=ye;Nt<=he;Nt++){let Rt=Math.hypot(-ti+Nt*wo-_,-ti+St*wo-V);if(Rt>=oe)continue;let Tt=St*cn+Nt;I[Tt]+=(ee-I[Tt])*(Rt<=q?1:Fi(oe,q,Rt))}}let Ve=mr(),ut=(c.sunAzimuth||0)+(r()-.5)*1.1,He=Math.sin(ut)*640,kt=Math.cos(ut)*640,Lt=[];for(let _=-780;_<=780;_+=34)for(let V=-780;V<=780;V+=34){let q=V+(r()-.5)*28,j=_+(r()-.5)*28;if(q*q+j*j>770*770)continue;let ee=G(q,j);ee<p+1||Lt.push({x:q,z:j,h:ee,f:Pe(q,j,16)})}let Ue=(_,V,q,j)=>(_-q)*(_-q)+(V-j)*(V-j);function xt(_,V,q,j,ee,oe,ye,he){let we=_.filter(Nt=>Nt.f<=ee&&Ue(Nt.x,Nt.z,He,kt)>=j*j&&(!oe||oe.every(Rt=>Ue(Nt.x,Nt.z,Rt.x,Rt.z)>=ye*ye)));for(let Nt=we.length-1;Nt>0;Nt--){let Rt=Math.floor(he()*(Nt+1)),Tt=we[Nt];we[Nt]=we[Rt],we[Rt]=Tt}let Be=[],St=q;for(let Nt=0;Nt<5&&Be.length<V;Nt++,St*=.78)for(let Rt=0;Rt<we.length&&Be.length<V;Rt++){let Tt=we[Rt];if(Be.indexOf(Tt)>=0)continue;let Ot=!0;for(let rn=0;rn<Be.length;rn++)if(Ue(Tt.x,Tt.z,Be[rn].x,Be[rn].z)<St*St){Ot=!1;break}Ot&&Be.push(Tt)}return Be}let ot=Math.min(9,3+Math.floor((e.index||0)/2)+2),Ie=xt(Lt,ot,260,300,7,null,0,r);Ie.length<ot&&(Ie=Ie.concat(xt(Lt,ot-Ie.length,200,260,16,Ie,200,r))),Ie=Ie.map(_=>({x:_.x,z:_.z}));let be=[];{let _=Math.atan2(-kt,-He),V=null,q=1e9;for(let oe=0;oe<40;oe++){let ye=_+(r()-.5)*1.2,he=120+r()*110,we=He+Math.cos(ye)*he,Be=kt+Math.sin(ye)*he;if(G(we,Be)<p+1)continue;let St=Pe(we,Be,10);St<q&&(q=St,V={x:we,z:Be,f:St})}V&&be.push(V);let j=7+(r()<.5?1:0),ee=xt(Lt.filter(oe=>!be.some(ye=>Ue(oe.x,oe.z,ye.x,ye.z)<28900)),j-be.length,190,100,9,Ie,70,r);for(let oe of ee)be.push({x:oe.x,z:oe.z,f:oe.f})}for(let _ of Ie){let V=(G(_.x,_.z)*2+G(_.x+12,_.z)+G(_.x-12,_.z)+G(_.x,_.z+12)+G(_.x,_.z-12))/6;_.y=Math.max(V,p+.5),gt(_.x,_.z,20,14,_.y)}for(let _ of be)_.y=Math.max(G(_.x,_.z),p+.5),gt(_.x,_.z,11,8,_.y);let rt=mr(),se=new Float32Array(cn*cn),Te=[],Je=14+Math.floor(r()*9);for(let _=0;_<Je*4&&Te.length<Je;_++){let V=r()*Hn,q=Math.sqrt(r())*790,j=Math.cos(V)*q,ee=Math.sin(V)*q;if(G(j,ee)<p+1.5||Ie.some(Tt=>Ue(j,ee,Tt.x,Tt.z)<3025)||be.some(Tt=>Ue(j,ee,Tt.x,Tt.z)<1600))continue;let oe=10+r()*18;Te.push({x:j,z:ee,r:oe});let ye=oe*.34,he=oe*.1,we=oe*1.9,Be=Math.max(0,Math.floor((j-we+ti)*ar)),St=Math.min(cn-1,Math.ceil((j+we+ti)*ar)),Nt=Math.max(0,Math.floor((ee-we+ti)*ar)),Rt=Math.min(cn-1,Math.ceil((ee+we+ti)*ar));for(let Tt=Nt;Tt<=Rt;Tt++)for(let Ot=Be;Ot<=St;Ot++){let rn=Math.hypot(-ti+Ot*wo-j,-ti+Tt*wo-ee)/oe;if(rn>1.9)continue;let Tn=Tt*cn+Ot,On=(rn-1)/.4;I[Tn]+=rn<1?-ye*(1-rn*rn)+he*rn*rn*rn*rn:he*Math.exp(-On*On),se[Tn]=Math.max(se[Tn],1-Fi(.5,1.6,rn))}}let ze=-1e9;for(let _=0;_<cn*cn;_++)I[_]>ze&&(ze=I[_]);let je=mr(),U=c.palette,et=lg(U.height),st=new Float32Array(1024*3);for(let _=0;_<1024;_++)cg(Li,et,-64+_*.5),st[_*3]=Li[0],st[_*3+1]=Li[1],st[_*3+2]=Li[2];let Ct=Qr(U.slope),Ke=Qr(U.slope2||U.slope),pt=Qr(U.crater),un=U.lake?Qr(U.lake):null,zt=U.shore?Qr(U.shore):null,Ht=U.glow?Qr(U.glow):null,Bt=U.glow2?Qr(U.glow2):Ht,bt=c.terrain.style==="volcanic",Vt=c.terrain.style==="plateaus",Mt=c.terrain.style==="glacier",X=(cn-1)*(cn-1)*2,Q=X*3,Me=new Float32Array(Q*3),me=new Float32Array(Q*3),Ne=new Float32Array(Q*3),lt=Ht?new Float32Array(Q):null,tt=0,y=U.jitter||.06,T=U.noise||6,R=U.strata||0,B=new Float32Array(cn*cn),$=R?new Float32Array(cn*cn):null;for(let _=0,V=0;_<cn;_++)for(let q=0;q<cn;q++,V++){let j=-ti+q*wo,ee=-ti+_*wo;B[V]=u.n2(j/37,ee/37)-.5,$&&($[V]=u.n2(j/50,ee/50)*4)}function Re(_,V,q,j,ee,oe,ye,he,we,Be,St,Nt,Rt){let Tt=(ee-V)*(we-q)-(oe-q)*(he-V),Ot=(oe-q)*(ye-_)-(j-_)*(we-q),rn=(j-_)*(he-V)-(ee-V)*(ye-_),Tn=Math.sqrt(Tt*Tt+Ot*Ot+rn*rn)||1;Tt/=Tn,Ot/=Tn,rn/=Tn;let On=(_+j+ye)/3,Zn=(V+ee+he)/3,Qn=(q+oe+we)/3,Vi=(Zn+Nt*T+64)*2|0;Vi=Vi<0?0:Vi>1023?3069:Vi*3,Li[0]=st[Vi],Li[1]=st[Vi+1],Li[2]=st[Vi+2];let ki=Fi(U.slopeLo,U.slopeHi,1-Ot);if(Mt&&un&&Math.abs(Zn-2)<.35&&Ot>.995&&js(Li,un,.85),ki>0){let n=0;R&&(n=R*(.5+.5*Math.sin(Zn*.62+Rt)));let h=Ct[0]+(Ke[0]-Ct[0])*n,v=Ct[1]+(Ke[1]-Ct[1])*n,S=Ct[2]+(Ke[2]-Ct[2])*n;Li[0]+=(h-Li[0])*ki,Li[1]+=(v-Li[1])*ki,Li[2]+=(S-Li[2])*ki}zt&&P!==null&&Zn<P+2.5&&js(Li,zt,Fi(P+2.5,P+.3,Zn)*.8),Be>.02&&js(Li,pt,Be*.85);let Ii=0;if(Ht){if(bt){if(Ii=Fi(1.8,-.4,Zn)*.85,H.glow&&Zn>40){let n=H.glow(On,Qn);n>Ii&&(Ii=n)}Ii<.3&&ki>.5&&u.n2(On/9,Qn/9)>.82&&(Ii=.55)}else if(Vt&&ki>.35){let n=u.ridged(On/40+3,Qn/40-1,1);n>.82&&(Ii=(n-.82)/.18*.9)}Ii>0&&js(Li,Vt&&u.n2(On/70,Qn/70)>.5?Bt:Ht,Math.min(1,Ii*1.1))}let Co=1+(St-.5)*2*y,hi=Li[0]*Co,_r=Li[1]*Co,go=Li[2]*Co;for(let n=0;n<3;n++){let h=tt*3;me[h]=Tt,me[h+1]=Ot,me[h+2]=rn,Ne[h]=hi,Ne[h+1]=_r,Ne[h+2]=go,lt&&(lt[tt]=Ii),tt++}let mi=(tt-3)*3;Me[mi]=_,Me[mi+1]=V,Me[mi+2]=q,Me[mi+3]=j,Me[mi+4]=ee,Me[mi+5]=oe,Me[mi+6]=ye,Me[mi+7]=he,Me[mi+8]=we}let qe=f;for(let _=0;_<cn-1;_++){let V=-ti+_*wo,q=V+wo;for(let j=0;j<cn-1;j++){let ee=_*cn+j,oe=-ti+j*wo,ye=oe+wo,he=I[ee],we=I[ee+1],Be=I[ee+cn],St=I[ee+cn+1],Nt=(se[ee]+se[ee+1]+se[ee+cn])/3,Rt=(se[ee+1]+se[ee+cn]+se[ee+cn+1])/3;qe=Math.imul(qe^qe>>>15,2246822507)+2654435769>>>0;let Tt=(B[ee]+B[ee+1]+B[ee+cn])/3,Ot=(B[ee+1]+B[ee+cn]+B[ee+cn+1])/3,rn=$?($[ee]+$[ee+1]+$[ee+cn])/3:0,Tn=$?($[ee+1]+$[ee+cn]+$[ee+cn+1])/3:0;Re(oe,he,V,oe,Be,q,ye,we,V,Nt,(qe&1023)/1023,Tt,rn),qe=Math.imul(qe^qe>>>13,3266489909)+2135587861>>>0,Re(ye,we,V,oe,Be,q,ye,St,q,Rt,(qe&1023)/1023,Ot,Tn)}}let ht=new Xo;ht.setAttribute("position",new Mi(Me,3)),ht.setAttribute("normal",new Mi(me,3)),ht.setAttribute("color",new Mi(Ne,3)),lt&&ht.setAttribute("glow",new Mi(lt,1)),ht.boundingSphere=new Lc(new Y(0,60,0),1500),ht.boundingBox=new Pc(new Y(-ti,-60,-ti),new Y(ti,ze+1,ti));let vt=new tr({vertexColors:!0,flatShading:!0,roughness:Mt?.6:.93,metalness:0});lt&&(vt.emissiveNode=Io("color","vec3").mul(Io("glow","float")));let Ze=new Jn(ht,vt);Ze.name="terrain",d.add(Ze),o.push(ht),m.push(vt);let at=mr(),Le=c.sunElevation,O=c.sunAzimuth||0,Jt=new Y(Math.cos(Le)*Math.sin(O),Math.sin(Le),Math.cos(Le)*Math.cos(O)).normalize(),Kt=new Es(c.sunColor,c.sunIntensity||2.8);Kt.position.copy(Jt).multiplyScalar(800),Kt.target.position.set(0,0,0);let En=new _s(c.ambientSky||16777215,c.ambientGround||4473924,c.ambientIntensity||1);d.add(Kt,Kt.target,En);let gn=new io;gn.name="sky",d.add(gn);{let _=new xo(1,40,20),V=new Gi({side:ya,depthWrite:!1,fog:!1}),q=wn(new _t(c.skyTop)),j=wn(new _t(c.skyHorizon)),ee=wn(new _t(c.fogColor)),oe=wn(new _t(c.sunColor)),ye=wn(Jt.clone()),he=ia.normalize(),we=he.y,Be=li(j,q,we.max(0).pow(.55));if(Be=li(Be,ee,Cn(1).sub(zn(-.06,.1,we))),c.skyBody){let Ot=c.skyBody,rn=new Y(Ot.dir[0],Ot.dir[1],Ot.dir[2]).normalize(),Tn=Math.sin(Ot.size),On=Math.cos(Ot.size),Zn=ln(rn.x,rn.y,rn.z),Qn=oo(he,Zn),Vi=zn(On,On+.0012,Qn),ki=he.sub(Zn.mul(Qn)).div(Tn),Ii=Cn(1).sub(oo(ki,ki)).max(0).sqrt(),Co=oo(ki.sub(Zn.mul(Ii)),ye).max(0).mul(.9).add(.07),hi=new _t(Ot.color);Be=li(Be,ln(hi.r,hi.g,hi.b).mul(Co).add(Be.mul(.3)),Vi)}let St=oo(he,ye).max(0),Nt=c.sunSize||1,Rt=zn(Math.cos(.024*Nt),Math.cos(.017*Nt),St);Be=Be.add(oe.mul(Rt.mul(7).add(St.pow(48).mul(.55)).add(St.pow(7).mul(.16)))),V.colorNode=Be;let Tt=new Jn(_,V);Tt.scale.setScalar(5e3),Tt.renderOrder=20,Tt.frustumCulled=!1,gn.add(Tt),o.push(_),m.push(V)}let kn=c.fogNear,qn=c.fogFar,Pn=new Ac(c.fogColor,kn,qn);t&&t.scene&&(t.scene.fog=Pn);let Ln=c.weather&&(c.weather.kind==="dust"||c.weather.kind==="snow"),i=r()*Hn,E=null,L=c.hazard?{type:c.hazard.type,damagePerSec:c.hazard.damagePerSec,slow:c.hazard.slow||0}:null;if(c.hazard){let _=mu(128,8,4);g.push(_);let V=new gs(2800,2800,1,1);V.rotateX(-Math.PI/2);let q=Gr.xz.div(110),j=Oo(_,q.add(er(ci.mul(.01),ci.mul(.004)))).r,ee=Oo(_,q.mul(1.9).add(er(ci.mul(-.007),ci.mul(.011)))).g,oe=j.mul(.6).add(ee.mul(.4)),ye=si(ci.mul(1.3).add(oe.mul(9))).mul(.12).add(.88),he;if(c.hazard.type==="lava"){he=new Gi;let we=Cn(1).sub(zn(0,.05,Lo(oe.sub(.5))));he.colorNode=li(ln(.15,.028,.01),ln(.95,.3,.05),zn(.45,.78,oe)).mul(ye).add(ln(2.2,.72,.15).mul(we))}else if(c.hazard.type==="toxic"){he=new Gi;let we=zn(.72,.8,ee);he.colorNode=li(ln(.04,.09,.015),ln(.2,.46,.06),oe).add(ln(.5,1.25,.22).mul(we).mul(ye))}else he=new tr({transparent:!0,roughness:.16,metalness:0}),he.colorNode=li(ln(.015,.09,.16),ln(.06,.28,.38),oe),he.opacityNode=Cn(.8),he.emissiveNode=ln(.45,.55,.6).mul(zn(.8,.88,ee));E=new Jn(V,he),E.position.y=P,E.name="hazard",E.frustumCulled=!1,d.add(E),o.push(V),m.push(he)}let k=mr();if(c.clouds){let _=c.clouds,V=mu(128,4,5);g.push(V);let q=new gs(5200,5200,1,1);q.rotateX(-Math.PI/2);let j=new Gi({transparent:!0,depthWrite:!1,side:Zi}),ee=Gr.xz.div(_.scale||1400).add(er(ci.mul(.004),ci.mul(.0025))),oe=Oo(V,ee).r,ye=Oo(V,ee.mul(2.3).add(er(.37,.61))).g,he=oe.mul(.72).add(ye.mul(.28)),we=new _t(_.color),Be=new _t(_.under||_.color).multiplyScalar(_.under?.5:.62);j.colorNode=li(ln(Be.r,Be.g,Be.b),ln(we.r,we.g,we.b),zn(.35,.8,he)),j.opacityNode=zn(_.cover,_.cover+.2,he).mul(_.opacity);let St=new Jn(q,j);St.position.y=_.height||340,St.renderOrder=6,St.frustumCulled=!1,St.name="clouds",d.add(St),o.push(q),m.push(j)}let Z=wn(0),te;{let _=new fn(du,du,700,128,1,!0);_.translate(0,250,0);let V=new Gi({transparent:!0,depthWrite:!1,blending:ai,side:Zi,fog:!1}),q=Mo().x.mul(240),j=Mo().y,ee=Cn(1).sub(Lo(si(q.mul(Math.PI)))).pow(24),oe=Cn(1).sub(Lo(si(j.mul(70*Math.PI)))).pow(24),ye=zn(.93,1,na(j.mul(3).sub(ci.mul(.08)))),he=zn(0,.08,j).mul(Cn(1).sub(zn(.4,1,j))),we=new _t(c.wall||6349055);V.colorNode=ln(we.r,we.g,we.b).mul(ee.add(oe).mul(.55).add(ye.mul(.7)).add(.05)).mul(he).mul(Z),te=new Jn(_,V),te.visible=!1,te.renderOrder=7,te.frustumCulled=!1,te.name="boundary",d.add(te),o.push(_),m.push(V)}let b=null,D=c.weather;D&&(b=Gs({count:Math.round(D.count*(s?.75:1)),box:D.box||130,size:D.size,color:D.color,opacity:D.opacity,additive:!!D.additive,flutter:D.flutter||0,twinkle:D.twinkle||0,embers:D.kind==="ash"?.2:0,rng:r}),d.add(b.object),m.push(b.object.material));let W=mr(),A=zs(32),le=Bs({roughness:.8,metalness:.12});m.push(le);let de=c.propColors||{},Ce=new Map,nt=new Map,z=[],K=[],ie=[[He,kt,45]];for(let _ of be)ie.push([_.x,_.z,13]);for(let _ of Ie)ie.push([_.x,_.z,10]);function ke(_,V){let q=Ce.get(_);return q||(q=ts[V].build(Vn(f^wr(_)),de),Ce.set(_,q)),q}function Oe(_,V,q){for(let j=0;j<ie.length;j++){let ee=ie[j],oe=ee[2]+q;if(Ue(_,V,ee[0],ee[1])<oe*oe)return!1}return!0}let We=new Y;function ce(_,V,q,j,ee,oe){let ye=ts[_];if(!ye||V*V+q*q>(ye.battle?870*870:975*975))return null;let we=G(V,q),Be=ye.place?ye.place.minH:.6;if((P!==null||ye.place)&&we<(P??0)+Be||ye.place&&ye.place.maxH!==void 0&&we>ye.place.maxH)return null;ve(V,q,$r);let St=ye.place?ye.place.maxSlope:.45;if(1-$r.y>St)return null;let Nt=ye.spacing*ee;if(!(oe&&oe.force)&&!Oe(V,q,Nt)||A.overlaps(V,we+Nt*.5,q,Nt))return null;let Rt=_==="rock"?"rock#"+z.length%2:_,Tt=ke(Rt,_);Ma.setFromUnitVectors(Eu,$r),Zs.copy(fg).slerp(Ma,ye.align),Ma.setFromAxisAngle(Eu,j),Zs.multiply(Ma),oe&&oe.tilt&&(Ma.setFromAxisAngle(is.set(Math.cos(j),0,-Math.sin(j)),oe.tilt),Zs.premultiply(Ma));let Ot={type:_,key:Rt,position:new Y(V,we-ye.sink*ee,q),quaternion:Zs.clone(),scale:ee,center:new Y,size:0,colliders:[],pool:null,idx:-1,alive:!0,destructible:!!ye.hp,hp:ye.hp?ye.hp*ee:0,kind:ye.kind||_,explosive:!!ye.explosive,chainT:0};_u.compose(Ot.position,Ot.quaternion,is.set(ee,ee,ee)),Vs(Tt.colliders,_u,ee,Ot,Ot.colliders);for(let Tn=0;Tn<Ot.colliders.length;Tn++)A.add(Ot.colliders[Tn]);Ot.colliders.length?(Ot.center.copy(Ot.colliders[0].position),Ot.size=Ot.colliders[0].radius):(Ot.center.copy(Ot.position),Ot.size=ee),z.push(Ot);let rn=nt.get(Rt);return rn||(rn=[],nt.set(Rt,rn)),rn.push(Ot),Ot.explosive&&K.push(Ot),Ot}let N=_=>_.scale[0]+r()*(_.scale[1]-_.scale[0]),ne=_=>N(ts[_]);for(let _ of Ie){let V=r()*Hn,q=3+Math.floor(r()*2);for(let Be=0;Be<q;Be++){let St=V+Be*(Hn/q)+(r()-.5)*.3,Nt=15+r()*2.5,Rt=_.x+Math.cos(St)*Nt,Tt=_.z+Math.sin(St)*Nt;ce("sandbags",Rt,Tt,Math.atan2(-Math.cos(St),-Math.sin(St)),ne("sandbags"),{force:!0})}let j=V+Hn/q/2,ee=30+r()*8,oe=_.x+Math.cos(j)*ee,ye=_.z+Math.sin(j)*ee;if(ce("bunker",oe,ye,Math.atan2(Math.cos(j),Math.sin(j)),ne("bunker"))){let Be=2+Math.floor(r()*2);for(let St=0;St<Be;St++){let Nt=j+Math.PI/2+(r()-.5)*.8,Rt=9+r()*4;ce("fuelTank",oe+Math.cos(Nt)*Rt+(r()-.5)*4,ye+Math.sin(Nt)*Rt+(r()-.5)*4,r()*Hn,ne("fuelTank"))}}let he=V+Math.PI+(r()-.5),we=3+Math.floor(r()*3);for(let Be=0;Be<we;Be++){let St=he+(Be-we/2)*.22,Nt=26+r()*4;ce("barricade",_.x+Math.cos(St)*Nt,_.z+Math.sin(St)*Nt,r()*Hn,ne("barricade"))}}let pe=[];for(let _=-800;_<=800;_+=30)for(let V=-800;V<=800;V+=30){let q=V+(r()-.5)*20,j=_+(r()-.5)*20;if(q*q+j*j>800*800)continue;let ee=G(q,j);if(ee<p+3)continue;let oe=!0,ye=0;for(let he=0;he<8&&oe;he++){let we=G(q+Math.cos(he*Hn/8)*34,j+Math.sin(he*Hn/8)*34);we>ee+.5&&(oe=!1),ye+=we}oe&&1-ve(q,j,$r).y<.3&&pe.push({x:q,z:j,h:ee,f:0,score:ee+(ee-ye/8)*3})}pe.sort((_,V)=>V.score-_.score);{let _=0;for(let V=0;V<pe.length&&_<(s?2:3);V++){let q=pe[V];Ie.some(j=>Ue(q.x,q.z,j.x,j.z)<3600)||ce("commTower",q.x+6,q.z+4,r()*Hn,ne("commTower"))&&_++}}let _e=xt(Lt,s?2:3,220,200,9,Ie,150,r);for(let _ of _e){let V=r()*Hn;ce("bunker",_.x,_.z,V,ne("bunker"));for(let q=0;q<3;q++){let j=V+q*2.1,ee=16+r()*5;ce("sandbags",_.x+Math.sin(j)*ee,_.z+Math.cos(j)*ee,j+Math.PI,ne("sandbags"))}for(let q=0;q<2;q++){let j=V+1+q*.5;ce("fuelTank",_.x+Math.sin(j)*11,_.z+Math.cos(j)*11,r()*Hn,ne("fuelTank"))}ce("commTower",_.x+14*Math.cos(V),_.z-14*Math.sin(V),r()*Hn,ne("commTower"))}{let _=s?1:2,V=0;for(let q=0;q<60&&V<_;q++){let j=Lt[Math.floor(r()*Lt.length)];if(!(!j||j.f>10||Ie.some(ee=>Ue(j.x,j.z,ee.x,ee.z)<14400)||Ue(j.x,j.z,He,kt)<25600)&&ce("crashedHull",j.x,j.z,r()*Hn,ne("crashedHull"),{tilt:.12+r()*.18})){V++;for(let ee=0;ee<5;ee++)ce("tankWreck",j.x+(r()-.5)*70,j.z+(r()-.5)*70,r()*Hn,ne("tankWreck")*.8)}}}for(let _ of Te)if(r()<.6){let V=r()*Hn;ce("tankWreck",_.x+Math.cos(V)*_.r*1.05,_.z+Math.sin(V)*_.r*1.05,r()*Hn,ne("tankWreck"))}for(let _=0;_<3;_++){let V=Lt[Math.floor(r()*Lt.length)];if(!V)break;let q=r()*Hn,j=4+Math.floor(r()*4);for(let ee=0;ee<j;ee++)ce("barricade",V.x+Math.cos(q)*ee*5.5,V.z+Math.sin(q)*ee*5.5,r()*Hn,ne("barricade"))}let Xe=s?62:80,ue=s?150:210,re=c.props||{},Dt=[],Qe=[];for(let _ in re){let V=ts[_];!V||!(re[_]>0)||(V.battle?Dt:Qe).push([_,re[_]])}let Pt=_=>{let V=0;for(let j of _)V+=j[1];let q=r()*V;for(let j of _)if(q-=j[1],q<=0)return j[0];return _[_.length-1][0]},qt=z.length;for(let _=0;_<Xe*6&&qt<Xe&&Dt.length;_++){let V=Pt(Dt);if(V==="crashedHull")continue;let q=r()*Hn,j=Math.sqrt(r())*820;ce(V,Math.cos(q)*j,Math.sin(q)*j,r()*Hn,ne(V))&&qt++}let nn=0;if(Qe.length){let _=[];for(let V=0;V<26;V++){let q=r()*Hn,j=Math.sqrt(r())*900;_.push([Math.cos(q)*j,Math.sin(q)*j,25+r()*60])}for(let V=0;V<ue*8&&nn<ue;V++){let q=Pt(Qe),j,ee;if(r()<.7){let oe=_[Math.floor(r()*_.length)],ye=r()*Hn,he=r()*oe[2];j=oe[0]+Math.cos(ye)*he,ee=oe[1]+Math.sin(ye)*he}else{let oe=r()*Hn,ye=Math.sqrt(r())*960;j=Math.cos(oe)*ye,ee=Math.sin(oe)*ye}ce(q,j,ee,r()*Hn,ne(q))&&nn++}}let Mn=0;for(let[_,V]of nt){let q=Ce.get(_),j=new Ei(q.geometry,le,V.length,{colors:!0,parent:d,name:"props:"+_});l.push(j),o.push(q.geometry),Mn+=q.geometry.attributes.position.count/3*V.length;for(let ee of V){ee.pool=j,ee.idx=j.alloc(),j.setTransform(ee.idx,ee.position,ee.quaternion,ee.scale);let oe=.86+r()*.26;j.setColor(ee.idx,ug.setRGB(oe,oe*(.97+r()*.06),oe*(.97+r()*.06)))}j.commit()}for(let[_,V]of Ce)nt.has(_)||V.geometry.dispose();let Gt=mr(),Ut=[],on=null;{let _=su(Vn(f^2477));o.push(_.geometry);let V=new Ei(_.geometry,le,Math.max(1,be.length),{colors:!0,parent:d,name:"pads"}),q=new fn(6.2,6.2,18,24,1,!0);q.translate(0,9+1.3,0),o.push(q);let j=new Gi({transparent:!0,depthWrite:!1,blending:ai,side:Zi}),ee=Mo().y,oe=si(ee.mul(26).sub(ci.mul(9))).mul(.5).add(.5).pow(3);j.colorNode=ln(.22,1.25,1.1).mul(Cn(1).sub(ee).pow(1.7)).mul(oe.mul(.75).add(.25)),m.push(j);let ye=new Ei(q,j,Math.max(1,be.length),{colors:!0,parent:d,name:"padBeams"});l.push(V,ye);for(let he of be){let we=G(he.x,he.z),Be=-he.x,St=-he.z,Nt=Math.hypot(Be,St)||1;Be/=Nt,St/=Nt;let Rt={x:he.x,y:we,z:he.z,fx:Be,fz:St,cd:0,flash:0,bi:V.alloc(),mi:ye.alloc(),top:new Y(he.x,we+1.3,he.z),dir:new Y(0,1,0),strength:76+r()*30,payload:null};Rt.payload={position:Rt.top,strength:Rt.strength,dir:Rt.dir},is.set(he.x,we,he.z),V.setTransform(Rt.bi,is,null,1),ye.setTransform(Rt.mi,is,null,1),Ut.push(Rt)}V.commit(),ye.commit(),on=ye}let Zt=[];for(let _=-790;_<=790;_+=34)for(let V=-790;V<=790;V+=34){let q=V+(r()-.5)*26,j=_+(r()-.5)*26;if(q*q+j*j>800*800)continue;let ee=G(q,j);ee<p+.5||1-ve(q,j,$r).y>.08||A.overlaps(q,ee+3,j,7)||Ut.some(oe=>Ue(q,j,oe.x,oe.z)<324)||Zt.push({x:q,z:j,h:ee,f:0})}let an=Math.max(180,G(He,kt)+110),pn={position:new Y(He,an,kt),forward:new Y(-He,-.1*Math.hypot(He,kt),-kt).normalize()},Wt=mr(),An=X+Mn;console.log("[frontier/world] surface "+c.id+": terrain "+(je-a).toFixed(1)+" ms, mesh "+(at-je).toFixed(1)+" ms, total "+(Wt-a).toFixed(1)+" ms; "+z.length+" props, "+Ut.length+" pads, "+Ie.length+" sites, ~"+Math.round(An/1e3)+"k tris");let Nn=!0,jn=0,di=!0,Ao={},pi=new _t;function mo(_,V){t&&t.events&&t.events.emit&&t.events.emit(_,V)}function Go(_,V){if(!_.alive)return;_.alive=!1,_.hp=0;for(let ee=0;ee<_.colliders.length;ee++)_.colliders[ee].active=!1;_.pool&&_.pool.free(_.idx);let q=t&&t.fx,j=_.explosive;if(q&&(q.explosion&&q.explosion(_.center,j?2.6:.9,j?16747056:void 0),q.debris&&q.debris(_.center,j?14:8,j?9079428:6179390),j&&q.shockwave&&q.shockwave(_.center,2.2,16752720),j&&q.smoke&&q.smoke(_.center,2)),j){let ee=t&&t.player,oe=t&&t.enemies;if(oe&&oe.list&&oe.damage)for(let ye=oe.list.length-1;ye>=0;ye--){let he=oe.list[ye];if(!he||he.alive===!1)continue;let we=he.position.distanceTo(_.center)-(he.radius||0);we<24&&oe.damage(he,90*(1-Math.max(0,we)/24)+10,_.center,"player")}if(ee&&ee.position&&ee.damage&&ee.alive!==!1){let ye=ee.position.distanceTo(_.center)-(ee.radius||2.6);ye<16&&ee.damage(26*(1-Math.max(0,ye)/16)+4,_.center,"explosion"),ye<60&&q&&q.shake&&q.shake(.35*(1-ye/60))}for(let ye=0;ye<K.length;ye++){let he=K[ye];he.alive&&he.chainT<=0&&he.center.distanceToSquared(_.center)<256&&(he.chainT=.14+r()*.14)}}mo("obstacleDestroyed",{position:_.center.clone(),size:_.size,kind:_.kind})}let Zo={kind:"surface",group:d,sunDir:Jt,envId:c.id,name:c.name,env:c,traction:c.traction??1,planetName:e.planetName||"",bounds:{center:new Y(0,0,0),radius:ag},spawn:pn,hazardLevel:P,exitAltitude:Kl,gravity:c.gravity,jumpPads:Ut,update(_,V){let q=V||t;q&&q.scene&&q.scene.fog!==Pn&&(q.scene.fog=Pn);let j=q&&q.camera;j&&gn.position.copy(j.position);let ee=0;if(Ln&&(jn+=_,ee=Fi(.5,.92,.5+.5*Math.sin(jn*Hn/75+i)),Pn.near=kn*(1-ee*.6),Pn.far=qn-(qn-Math.max(kn+150,qn*.45))*ee),b){let we=1+ee*1.6,Be=c.weather.wind;b.update(_,Be[0]*we,Be[1]*(ee>0&&Be[1]<0?we:1),Be[2]*we),b.uOpacity.value=(c.weather.opacity??1)*(1+ee*1.8)}let oe=q&&q.player,ye=oe&&oe.position,he=!1;for(let we=0;we<Ut.length;we++){let Be=Ut[we];if(Be.cd>0&&(Be.cd-=_),Be.flash>0){Be.flash=Math.max(0,Be.flash-_*2.2);let Rt=1+Be.flash*2.5;on.setColor(Be.mi,pi.setRGB(Rt,Rt,Rt)),he=!0}if(!ye||oe.alive===!1||Be.cd>0)continue;let St=ye.x-Be.x,Nt=ye.z-Be.z;if(St*St+Nt*Nt<81){let Rt=ye.y-Be.y;if(Rt>-3&&Rt<14){let Tt=oe.velocity,Ot=Tt?Tt.x:0,rn=Tt?Tt.z:0,Tn=Math.hypot(Ot,rn);Tn>4?(Ot/=Tn,rn/=Tn):(Ot=Be.fx,rn=Be.fz),Be.dir.set(Ot*.32,1,rn*.32).normalize(),Be.cd=1.4,Be.flash=1,mo("jumpPad",Be.payload)}}}if(he&&on.commit(),ye&&oe.alive!==!1){Nn&&ye.y>Kl?(Nn=!1,mo("exitAtmosphere",Ao)):!Nn&&ye.y<Kl-25&&(Nn=!0);let we=Math.sqrt(ye.x*ye.x+ye.z*ye.z),Be=Fi(680,880,we);Z.value=Be,te.visible=Be>.001}for(let we=0;we<K.length;we++){let Be=K[we];Be.chainT>0&&(Be.chainT-=_,Be.chainT<=0&&Be.alive&&Go(Be,!0))}for(let we=0;we<l.length;we++)l[we].commit()},gravityAt(_,V){return V.set(0,-c.gravity,0)},heightAt:G,groundNormalAt:ve,hazardAt(_){return!L||!_||_.y>P+.8?null:G(_.x,_.z)<P?L:null},collideSphere(_,V,q){let j=0,ee=G(_.x,_.z),oe=_.y-ee;if(oe<V+2){ve(_.x,_.z,Hr);let ye=V-oe*Hr.y;ye>0&&(j=ye,q.copy(Hr))}if(_.y-V<ze+60){let ye=A.collide(_.x,_.y,_.z,V,$r);ye>j&&(j=ye,q.copy($r))}return j},raycast(_,V,q,j){if(!(q>0))return!1;let ee=1/0,oe=null;Math.min(_.y,_.y+V.y*q)<ze+70&&A.raycast(_.x,_.y,_.z,V.x,V.y,V.z,q)&&(ee=A.hit.t,oe=A.hit.collider.ref,Hr.copy(A.hit.normal));let ye=Math.min(q,ee);if(Math.min(_.y,_.y+V.y*ye)<=ze){let he=0,we=_.y-G(_.x,_.z);if(we<0)ee=0,oe=null,ve(_.x,_.z,Hr);else for(;he<ye;){let Be=Math.min(ye,he+Math.min(6,Math.max(.75,we*.5))),St=_.y+V.y*Be,Nt=St-G(_.x+V.x*Be,_.z+V.z*Be);if(Nt<0){let Rt=he,Tt=Be,Ot=we,rn=Nt;for(let On=0;On<6;On++){let Zn=(Rt+Tt)*.5,Qn=_.y+V.y*Zn-G(_.x+V.x*Zn,_.z+V.z*Zn);Qn<0?(Tt=Zn,rn=Qn):(Rt=Zn,Ot=Qn)}let Tn=Rt+(Tt-Rt)*(Ot/(Ot-rn||1));Tn<ee&&(ee=Tn,oe=null,ve(_.x+V.x*Tn,_.z+V.z*Tn,Hr));break}if(St>ze&&V.y>=0)break;he=Be,we=Nt}}if(P!==null&&V.y<-1e-4&&_.y>P){let he=(P-_.y)/V.y;he>=0&&he<ee&&he<=q&&G(_.x+V.x*he,_.z+V.z*he)<P&&(ee=he,oe=null,Hr.set(0,1,0))}return ee===1/0||ee>q?!1:(j&&(j.dist=ee,j.point&&j.point.set(_.x+V.x*ee,_.y+V.y*ee,_.z+V.z*ee),j.normal&&j.normal.copy(Hr),j.ref=oe),!0)},obstaclesNear(_,V,q){let j=A.near(_,V,q,0);return q.length>j&&(q.length=j),j},hitObstacle(_,V,q){!_||!_.destructible||!_.alive||!(V>0)||(_.hp-=V,_.hp<=0&&Go(_,!1))},spawnPoints(_,V,q){q=q||[],V=Math.max(0,V|0);let j=Vn((f^wr(_||"air")^Math.imul(++Ho,2654435761))>>>0),ee=(he,we,Be,St)=>{(!q[he]||!q[he].isVector3)&&(q[he]=new Y),q[he].set(we,Be,St)},oe;if(_==="generator"){oe=Ie.slice(0,V),oe.length<V&&(oe=oe.concat(xt(Zt,V-oe.length,220,260,1,oe,200,j)));for(let he=0;he<oe.length;he++)ee(he,oe[he].x,G(oe[he].x,oe[he].z),oe[he].z)}else if(_==="turret"){oe=[];let he=Math.ceil(V/2);for(let we=0;we<Ie.length&&oe.length<he;we++){let Be=Ie[(we+Ho)%Ie.length],St=null;for(let Nt=0;Nt<pe.length;Nt++){let Rt=pe[Nt],Tt=Ue(Rt.x,Rt.z,Be.x,Be.z);Tt<1600||Tt>22500||oe.some(Ot=>Ue(Ot.x,Ot.z,Rt.x,Rt.z)<4900)||(!St||Rt.score>St.score)&&(St=Rt)}St&&oe.push(St)}oe=oe.concat(xt(pe.slice(0,160),V-oe.length,120,220,1,oe,90,j)),oe.length<V&&(oe=oe.concat(xt(Zt,V-oe.length,100,220,1,oe,80,j)));for(let we=0;we<oe.length;we++)ee(we,oe[we].x,G(oe[we].x,oe[we].z),oe[we].z)}else if(_==="ground"){oe=xt(Zt,V,95,220,1,Ie,30,j);for(let he=0;he<oe.length;he++)ee(he,oe[he].x,G(oe[he].x,oe[he].z),oe[he].z)}else if(_==="crate"||_==="core"){oe=xt(Zt,V,_==="core"?110:85,120,1,be,15,j);for(let he=0;he<oe.length;he++)ee(he,oe[he].x,G(oe[he].x,oe[he].z)+2.5,oe[he].z)}else{oe=[];for(let he=0;he<V*40&&oe.length<V;he++){let we=j()*Hn,Be=120+Math.sqrt(j())*660,St=Math.cos(we)*Be,Nt=Math.sin(we)*Be;if(Ue(St,Nt,He,kt)<62500)continue;let Rt=oe.length<V*.6?150:90;oe.some(Tt=>Ue(Tt.x,Tt.z,St,Nt)<Rt*Rt)||oe.push({x:St,z:Nt})}for(let he=0;he<oe.length;he++){let we=Math.max(G(oe[he].x,oe[he].z),P===null?-1e9:P);ee(he,oe[he].x,we+60+j()*90,oe[he].z)}}let ye=oe.length;for(let he=0;ye<V&&he<V*60;he++){let we=j()*Hn,Be=100+Math.sqrt(j())*680,St=Math.cos(we)*Be,Nt=Math.sin(we)*Be,Rt=G(St,Nt);if(_!=="air"&&Rt<p)continue;let Tt=_==="air"?Math.max(Rt,P??-1e9)+60+j()*90:Rt+(_==="crate"||_==="core"?2.5:0);ee(ye++,St,Tt,Nt)}return q.length=ye,q},dispose(){if(di){di=!1,d.parent&&d.parent.remove(d),t&&t.scene&&t.scene.fog===Pn&&(t.scene.fog=null);for(let _ of l)_.dispose();for(let _ of o)_.dispose();for(let _ of m)_.dispose();for(let _ of g)_.dispose();A.clear(),z.length=0}},_debug:{H:I,N:cn,CELL:wo,maxH:ze,genSites:Ie,padSites:be,craters:Te,highs:pe,flatSpots:Zt,cols:A,allRecs:z,recsByKey:nt,timings:{heights:Ve-a,sites:rt-Ve,terrain:je-a,mesh:at-je,hazard:k-at,clouds:W-k,props:Gt-W,rest:Wt-Gt,total:Wt-a},triCount:An}},Ho=0;return Zo}var ni="#5fe3ff",ii="#ffd25a",Ta="#ff4a5a",os="#ff9a3c",ls="#ff4fd8",Qs="#6dff9a",dg="#58b6ff",pg="#a8dcff",rs='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',Xn=Math.PI*2,Su={space:1,surface:1,transition:1},hg={planet:0,pickup:1,gate:2,enemy:3,objective:4},mg=["rgba(95,227,255,0.55)",ii,ni,Ta,ls],jl=[Ta,ls,ii],Tu=["upgrade0","upgrade1","upgrade2"],Zl=["toggleTilt","toggleInvert","toggleAutoFire"],bu=["TILT STEERING","INVERT Y","AUTO-FIRE"],gg=["Steer by tilting the phone","Stick up points the nose down","Fires when an enemy is in your sights"],Ru=["fire","missile","boost","brake","jump","cam","pause","mute","start","toggleTilt","toggleInvert","toggleAutoFire","home","resume","retry","upgrade0","upgrade1","upgrade2"],Or=["fire","fireA","boost","missile","missileE","brake","jump","cam","mute","muted","pause"],ss={};for(let t=0;t<Or.length;t++)ss[Or[t]]=["f:"+Or[t]+":0","f:"+Or[t]+":1"];var yu=["perf0","perf1","perf2","perf3","perf4","perf5","perf6"],_g=["mc0","mc1","mc2","mc3","mc4","mc5","mc6","mc7"],Eg=/HYPER|JUMP|WARP/i,vg=/ATMOS|DESCEN|RE-?ENTRY|LANDING|ENTERING/i,xg=/HULL|SHIELD|MISSILE|LOCK|CRITICAL|DANGER|HAZARD|INCOMING/i,Mg={brake:!0,jump:!1},Ql={tilt:!1,invertY:!1,autoFire:!1,cameraMode:"chase"},Sa=[["LEFT THUMB","drag to steer"],["FIRE","hold to shoot"],["MISSILE","keep a target in sight to lock, then tap"],["BOOST \xB7 BRAKE","hold   (JUMP on planets)"],["KEYS","WASD steer \xB7 SPACE fire \xB7 E missile \xB7 SHIFT boost"],["","X brake \xB7 Q jump \xB7 C camera \xB7 P pause \xB7 ENTER start"]],oi=(t,e,a)=>t<e?e:t>a?a:t,wu=[];function Jr(t){return t=Math.round(t),t>=0&&t<5e3?wu[t]||(wu[t]=""+t):""+t}var Au=[],Cu=[];function $l(t){if(!(t>0))return"";if(t<995){let a=Math.round(t/10);return Au[a]||(Au[a]=a*10+" m")}let e=Math.min(9999,Math.round(t/100));return Cu[e]||(Cu[e]=(e/10).toFixed(1)+" km")}var as=t=>Math.round(t||0).toLocaleString("en-US"),Pu=new Map;function Lu(t,e){if(typeof t=="string")return t||e;let a;if(typeof t=="number")a=t&16777215;else if(t&&typeof t.r=="number")a=oi(Math.round(t.r*255),0,255)<<16|oi(Math.round(t.g*255),0,255)<<8|oi(Math.round(t.b*255),0,255);else return e;let c=Pu.get(a);return c===void 0&&(c="#"+a.toString(16).padStart(6,"0"),Pu.set(a,c)),c}function gr(t,e){let a=t.charAt(0)==="#"?t.slice(1):t;a.length===3&&(a=a[0]+a[0]+a[1]+a[1]+a[2]+a[2]);let c=parseInt(a,16);return a.length!==6||isNaN(c)?t:"rgba("+(c>>16&255)+","+(c>>8&255)+","+(c&255)+","+e+")"}function Uo(t,e,a,c,f,r){r=Math.max(0,Math.min(r,c/2,f/2)),t.beginPath(),t.roundRect?t.roundRect(e,a,c,f,r):(t.moveTo(e+r,a),t.arcTo(e+c,a,e+c,a+f,r),t.arcTo(e+c,a+f,e,a+f,r),t.arcTo(e,a+f,e,a,r),t.arcTo(e,a,e+c,a,r),t.closePath())}var cs=44,Jl=new Float32Array(cs),Iu=new Float32Array(cs),Du=new Float32Array(cs);{let t=1234567,e=()=>(t=t*1103515245+12345&2147483647)/2147483647;for(let a=0;a<cs;a++)Jl[a]=e()*Xn,Iu[a]=.7+e()*1.1,Du[a]=e()}function Nu(t){let e=t.getContext("2d"),a=document.createElement("canvas");a.width=a.height=4;let c=a.getContext("2d"),f="letterSpacing"in e,r=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,s=1,u=1,d=1,o=1,m=0,g=0,l={boost:{x:0,y:0},missile:{x:0,y:0},sit:{x:0,y:0},sit2:{x:0,y:0}},P=new Map,p={};for(let n=0;n<Ru.length;n++)p[Ru[n]]=0;let I={resize:Bt,draw:mi,hit:un,mode:"",W:1,H:1,pressed:p,focus:-1,screenAge:0,drawMs:0};function H(n,h,v,S,x,M,C){return{size:n,weight:h,color:v,spacing:S||0,outline:!!x,upper:!!M,font:"",cache:new Map,max:C||48}}let J={title:H(50,900,"#ffffff",11),eyebrow:H(10.5,800,ni,5,!1,!0),sub:H(10,700,"rgba(230,242,255,0.75)",2.6,!1,!0),best:H(12.5,800,ii,2.5),newBest:H(16,900,ii,4),h1:H(30,900,"#ffffff",8,!0,!0),h2:H(20,900,"#ffffff",6,!1,!0),h2red:H(20,900,"#ff5a6e",6,!1,!0),big:H(46,900,"#ffffff",1),label:H(8.5,800,"rgba(255,255,255,0.58)",1.6,!1,!0),sector:H(9,800,ni,3,!1,!0),obj:H(12.5,800,"#ffffff",.5,!1,!0),objS:H(10.5,800,"#ffffff",.3,!1,!0),hint:H(10.5,600,"rgba(225,240,255,0.9)",.3),notice:H(11,700,"#ffffff",.4),weapon:H(9,800,ni,1.4,!1,!0),locked:H(8.5,900,ii,3,!0),tag:H(7.5,900,ii,1.5),alt:H(8.5,800,"rgba(255,255,255,0.58)",1.6),tileV:H(19,900,"#ffffff",1),steer:H(9,800,"rgba(200,240,255,0.85)",3,!0),trans:H(26,900,"#ffffff",9,!0,!0),transSub:H(10.5,800,"rgba(200,236,255,0.9)",5,!0,!0),tiny:H(8,700,"rgba(160,230,255,0.8)",1)},G=[];for(let n in J)G.push(J[n]);let ve={fps:"",perf:"",perfS:"",score:"",credits:"",val:"",num:"",tiny:"",btnNum:""},Pe=(n,h)=>n+" "+Math.round(h*o*10)/10+"px "+rs;function gt(){ve.fps=Pe(800,15),ve.perf=Pe(600,9.5),ve.perfS=Pe(600,9),ve.score=Pe(800,16),ve.credits=Pe(700,11),ve.val=Pe(700,10),ve.num=Pe(800,15),ve.tiny=Pe(700,8.5),ve.btnNum=Pe(900,12.5);for(let n=0;n<G.length;n++){let h=G[n];h.font=Pe(h.weight,h.size),h.cache.clear()}}let Ve=n=>Math.round(n*d)/d;function ut(n,h){let v=document.createElement("canvas");v.width=Math.max(1,Math.ceil(n*d)),v.height=Math.max(1,Math.ceil(h*d));let S=v.getContext("2d");return S.setTransform(d,0,0,d,0,0),{c:v,g:S,w:v.width/d,h:v.height/d,tw:0,pad:0,used:0}}function He(n,h,v,S,x,M){let C=P.get(n);return C===void 0&&(C=ut(h,v),S(C.g,h,v,x,M),P.set(n,C)),C}function kt(n,h){n.font=h.font,f&&(n.letterSpacing=(h.spacing*o).toFixed(2)+"px")}function Lt(n,h){let v=n.cache.get(h);if(v===void 0){let S=n.upper?h.toUpperCase():h;kt(c,n);let x=f?n.spacing*o:0,M=Math.max(1,c.measureText(S).width-x),C=Math.ceil((n.outline?3:1.5)*o),F=Math.ceil(n.size*o*1.45)+C*2;v=ut(M+C*2+x,F);let ge=v.g;kt(ge,n),ge.textBaseline="middle",ge.textAlign="left",n.outline&&(ge.lineJoin="round",ge.lineWidth=3*o,ge.strokeStyle="rgba(0,0,0,0.5)",ge.strokeText(S,C,F/2)),ge.fillStyle=n.color,ge.fillText(S,C,F/2),v.tw=M,v.pad=C,n.cache.size>=n.max&&Ue(n.cache),n.cache.set(h,v)}return v.used=m,v}function Ue(n){for(let[h,v]of n)m-v.used>60&&n.delete(h);n.size>120&&n.clear()}function xt(n,h,v,S,x,M){if(!h)return 0;let C=Lt(n,h);return e.globalAlpha=M,e.drawImage(C.c,Ve(v-C.pad-C.tw*x),Ve(S-C.h/2),C.w,C.h),C.tw}function ot(n,h,v,S,x,M,C){if(!h)return 0;let F=Lt(n,h),ge=F.tw>C?C/F.tw:1;return e.globalAlpha=M,e.drawImage(F.c,Ve(v-(F.pad+F.tw*x)*ge),Ve(S-F.h/2),F.w*ge,F.h),F.tw*ge}let Ie="",be=null,rt=null,se="",Te=-1;function Je(){Ie="",be=null,rt=null,se="",Te=-1,e.textBaseline="middle",e.lineCap="round",e.lineJoin="round",e.globalAlpha=1}function ze(n){n!==be&&(e.fillStyle=n,be=n)}function je(n){n!==rt&&(e.strokeStyle=n,rt=n)}function U(n){n!==Te&&(e.lineWidth=n,Te=n)}function et(n,h,v,S,x,M){S!==Ie&&(e.font=S,Ie=S),M!==se&&(e.textAlign=M,se=M),ze(x),e.fillText(n,h,v)}let st=[];for(let n=0;n<32;n++)st.push({id:"",x:0,y:0,w:0,h:0,cx:0,cy:0,r:0});let Ct=0;function Ke(n,h,v,S,x){if(Ct>=st.length)return;let M=st[Ct++];M.id=n,M.x=h,M.y=v,M.w=S,M.h=x,M.cx=h+S/2,M.cy=v+x/2,M.r=0}function pt(n,h,v,S){if(Ct>=st.length)return;let x=st[Ct++];x.id=n,x.cx=h,x.cy=v,x.r=S,x.x=h-S,x.y=v-S,x.w=x.h=2*S}function un(n,h){let v=null,S=1e9,x=10*o,M=5*o;for(let C=Ct-1;C>=0;C--){let F=st[C],ge;if(F.r>0){let Ee=n-F.cx,$e=h-F.cy;ge=Math.sqrt(Ee*Ee+$e*$e)/(F.r+x)}else ge=Math.max(Math.abs(n-F.cx)/(F.w/2+M),Math.abs(h-F.cy)/(F.h/2+M));ge<=1&&ge<S&&(S=ge,v=F.id)}return v}function zt(n,h,v){let S=h*Math.PI/180;n.x=l.fx+Math.cos(S)*v,n.y=l.fy+Math.sin(S)*v}function Ht(){let n=o;l.perfX=6*n,l.perfY=6*n,l.perfW=160*n,l.tb=38*n,l.tbY=10*n,l.pauseX=s-10*n-l.tb,l.muteX=l.pauseX-l.tb-7*n,l.camX=l.muteX-l.tb-7*n,l.scW=124*n,l.scH=l.tb,l.scR=l.camX-10*n,l.scX=l.scR-l.scW,l.scY=l.tbY;let h=l.perfX+l.perfW+10*n,v=l.scX-10*n;l.obW=Math.max(150*n,Math.min(310*n,v-h)),l.obH=66*n,l.obY=4*n;let S=s/2;S-l.obW/2<h&&(S=h+l.obW/2),S+l.obW/2>v&&(S=v-l.obW/2),l.obCx=S,l.obX=S-l.obW/2,l.obBarX=l.obX+l.obW*.12,l.obBarW=l.obW*.76,l.obBarY=42*n,l.fr=46*n,l.sr=30*n,l.fx=s-82*n,l.fy=u-78*n,zt(l.boost,180,92*n),zt(l.missile,228,92*n),zt(l.sit,276,92*n),zt(l.sit2,230,170*n),l.radR=46*n,l.wingW=150*n,l.wingH=58*n;let x=l.radR+8*n+l.wingW;l.dcx=Math.min(s/2,l.boost.x-l.sr-14*n-x),l.dashB=u-8*n,l.radCx=l.dcx,l.radCy=l.dashB-l.radR,l.lwX=l.dcx-x,l.rwX=l.dcx+l.radR+8*n,l.wY=l.dashB-l.wingH,l.segGap=2*n,l.segH=7*n,l.segW=(l.wingW-24*n-9*l.segGap)/10,l.dmgR=Math.min(s,u)*.31,l.arrL=s*.4,l.arrR=oi(l.missile.x-l.sr-18*n-s/2,s*.2,s*.4),l.arrU=oi(u/2-l.obY-l.obH-10*n,u*.2,u*.4),l.arrD=oi(l.radCy-l.radR-12*n-u/2,u*.15,u*.4),l.noteX=l.perfX,l.noteW=250*n,l.noteH=20*n,l.warnY=l.obY+l.obH+15*n,l.ghostX=Math.max(96*n,s*.15),l.ghostY=u-112*n,l.wide=s/u>=1.5,l.wide?(l.mCardW=Math.min(360*n,s*.42),l.mCardX=s-16*n-l.mCardW,l.mCardH=300*n,l.mCardY=Math.max(l.tbY+l.tb+8*n,(u-l.mCardH)/2+12*n),l.mCardY+l.mCardH>u-8*n&&(l.mCardH=u-8*n-l.mCardY),l.mLX=l.mCardX/2+4*n,l.mY=Math.max(96*n,u*.27)):(l.mLX=s/2,l.mY=Math.max(92*n,u*.16)),l.mStartW=240*n,l.mStartH=52*n,l.mStartY=l.mY+116*n,l.upY0=26*n,l.upCardY=90*n,l.obGrad=e.createLinearGradient(l.obBarX,0,l.obBarX+l.obBarW,0),l.obGrad.addColorStop(0,ls),l.obGrad.addColorStop(1,ni),l.noteGrad=e.createLinearGradient(l.noteX,0,l.noteX+l.noteW,0),l.noteGrad.addColorStop(0,"rgba(6,12,24,0.78)"),l.noteGrad.addColorStop(.6,"rgba(6,12,24,0.5)"),l.noteGrad.addColorStop(1,"rgba(6,12,24,0)");let M=Math.min(s,u),C=Math.hypot(s,u);l.vig=e.createRadialGradient(s/2,u/2,M*.32,s/2,u/2,C*.58),l.vig.addColorStop(0,"rgba(255,30,50,0)"),l.vig.addColorStop(1,"rgba(255,30,50,0.7)"),l.trGrad=[];let F=["rgba(60,120,255,","rgba(95,227,255,","rgba(255,120,40,"];for(let ge=0;ge<3;ge++){let Ee=e.createRadialGradient(s/2,u/2,0,s/2,u/2,C*.6);Ee.addColorStop(0,F[ge]+"0.42)"),Ee.addColorStop(.5,F[ge]+"0.14)"),Ee.addColorStop(1,F[ge]+"0)"),l.trGrad.push(Ee)}l.menuGrad=e.createLinearGradient(0,0,0,u),l.menuGrad.addColorStop(0,"rgba(2,3,10,0.6)"),l.menuGrad.addColorStop(.55,"rgba(2,3,10,0.2)"),l.menuGrad.addColorStop(1,"rgba(2,3,10,0.65)")}function Bt(n,h,v){let S=Math.max(1,n),x=Math.max(1,h),M=Math.min(v||1,r?1.5:2);if(!(S===s&&x===u&&M===d&&g>0)){s=S,u=x,d=M,t.width=Math.round(s*d),t.height=Math.round(u*d),o=oi(Math.min(u/393,s/800),.7,1.7),I.W=s,I.H=u,g++,P.clear(),Zt.clear(),pe=null,Dt=-1,Qe=-1;for(let C=0;C<3;C++)pn[C].gen=-1;gt(),Ht(),bt()}}function bt(){He(yu[3],l.perfW,72*o,Me),He("obj",l.obW,l.obH,me),He("score",l.scW,l.scH,Ne),He("wingL",l.wingW,l.wingH,Re),He("wingR",l.wingW,l.wingH,qe),He("radar",2*l.radR+4*o,2*l.radR+4*o,B),He("ret",48*o,48*o,ht),He("glowG",96*o,96*o,R,ii),He("glowC",96*o,96*o,R,ni);for(let h=0;h<2;h++){for(let v=7;v<Or.length;v++)He(ss[Or[v]][h],l.tb,l.tb,tt,Or[v],h);for(let v=0;v<7;v++){let S=Or[v],x=2*(v<2?l.fr:l.sr)+16*o;He(ss[S][h],x,x,T,S,h)}}let n=Math.min(70,u*.16);Dt=Qe=n,He("stickB",2*n+8*o,2*n+8*o,vt,n),He("stickG",2*n+8*o,2*n+8*o,vt,n),He("stickK",n*.84+6*o,n*.84+6*o,Ze,n),Lt(J.locked,"LOCKED"),Lt(J.tag,"LOCK"),Lt(J.alt,"ALT"),Lt(J.steer,"DRAG TO STEER")}function Vt(n,h,v,S,x,M,C,F){let ge=n.createLinearGradient(0,v,0,v+x);if(ge.addColorStop(0,F?"rgba(16,30,54,0.86)":"rgba(14,27,48,0.62)"),ge.addColorStop(1,F?"rgba(6,12,26,0.84)":"rgba(5,10,22,0.55)"),Uo(n,h,v,S,x,M),n.fillStyle=ge,n.fill(),n.lineWidth=1,n.strokeStyle="rgba(170,225,255,0.17)",n.stroke(),n.beginPath(),n.moveTo(h+M,v+1.5),n.lineTo(h+S-M,v+1.5),n.strokeStyle="rgba(255,255,255,0.08)",n.stroke(),C){let Ee=Math.min(12*o,S*.25,x*.45),$e=.75;n.strokeStyle=C,n.lineWidth=1.6*o,n.lineCap="round",n.beginPath(),n.moveTo(h+$e,v+M+Ee),n.lineTo(h+$e,v+M),n.arcTo(h+$e,v+$e,h+M,v+$e,M-$e),n.lineTo(h+M+Ee,v+$e),n.moveTo(h+S-$e,v+x-M-Ee),n.lineTo(h+S-$e,v+x-M),n.arcTo(h+S-$e,v+x-$e,h+S-M,v+x-$e,M-$e),n.lineTo(h+S-M-Ee,v+x-$e),n.stroke()}}function Mt(n,h,v,S,x,M,C,F,ge){n.font=M+" "+x*o+"px "+rs;let Ee=f&&ge?ge*o:0;f&&(n.letterSpacing=Ee+"px"),n.fillStyle=C,n.textAlign=F,n.textBaseline="middle",n.fillText(h,v+(F==="center"?Ee/2:F==="right"?Ee:0),S),f&&(n.letterSpacing="0px")}function X(n,h,v,S,x){n.font=S+" "+v*o+"px "+rs;let M=f&&x?x*o:0;f&&(n.letterSpacing=M+"px");let C=n.measureText(h).width-M;return f&&(n.letterSpacing="0px"),C}function Q(n,h,v,S){n.beginPath(),n.moveTo(h,v-S),n.lineTo(h+S,v),n.lineTo(h,v+S),n.lineTo(h-S,v),n.closePath()}function Me(n,h,v){Uo(n,0,0,h,v,8*o),n.fillStyle="rgba(4,8,16,0.52)",n.fill(),n.fillStyle="rgba(95,227,255,0.6)",n.fillRect(0,9*o,2*o,v-18*o)}function me(n,h,v){Vt(n,.5,.5,h-1,v-1,11*o,"rgba(95,227,255,0.55)"),Uo(n,h*.12,l.obBarY,h*.76,4*o,2*o),n.fillStyle="rgba(255,255,255,0.13)",n.fill()}function Ne(n,h,v){Vt(n,.5,.5,h-1,v-1,10*o,null),Mt(n,"SCORE",9*o,13*o,8,800,"rgba(255,255,255,0.55)","left",1.6);let S=X(n,"CREDITS",8,800,1.6);Mt(n,"CREDITS",9*o,28*o,8,800,"rgba(255,255,255,0.55)","left",1.6),n.fillStyle=ii,Q(n,9*o+S+7*o,28*o,3*o),n.fill()}function lt(n,h,v,S,x,M){if(n.save(),n.translate(v,S),n.scale(x,x),n.strokeStyle=M,n.fillStyle=M,n.lineCap="round",n.lineJoin="round",n.lineWidth=2,n.beginPath(),h==="cross")n.lineWidth=1.9,n.arc(0,0,8.5,0,Xn),n.stroke(),n.beginPath(),n.moveTo(-14,0),n.lineTo(-5,0),n.moveTo(5,0),n.lineTo(14,0),n.moveTo(0,-14),n.lineTo(0,-5),n.moveTo(0,5),n.lineTo(0,14),n.stroke(),n.beginPath(),n.arc(0,0,2,0,Xn),n.fill();else if(h==="up2"||h==="down2"){let C=h==="up2"?1:-1;n.lineWidth=2.6;for(let F=0;F<2;F++){let ge=(F*7-3.5)*C;n.moveTo(-7,ge+4*C),n.lineTo(0,ge-3*C),n.lineTo(7,ge+4*C)}n.stroke()}else h==="rocket"?(n.rotate(Math.PI/4),n.moveTo(0,-11),n.quadraticCurveTo(4.6,-6,4,3),n.lineTo(4,6),n.lineTo(-4,6),n.lineTo(-4,3),n.quadraticCurveTo(-4.6,-6,0,-11),n.fill(),n.beginPath(),n.moveTo(4,0),n.lineTo(8,8),n.lineTo(4,6),n.closePath(),n.moveTo(-4,0),n.lineTo(-8,8),n.lineTo(-4,6),n.closePath(),n.fill(),n.globalAlpha*=.7,n.beginPath(),n.moveTo(-2.5,7.5),n.lineTo(0,12.5),n.lineTo(2.5,7.5),n.fill()):h==="jump"?(n.lineWidth=2.4,n.moveTo(-7,-2),n.lineTo(0,-9),n.lineTo(7,-2),n.moveTo(0,-9),n.lineTo(0,5),n.moveTo(-9,10),n.lineTo(9,10),n.stroke()):h==="cam"?(Uo(n,-10,-6,20,14,3.5),n.lineWidth=1.9,n.stroke(),n.beginPath(),n.arc(0,1,4,0,Xn),n.stroke(),n.fillRect(-4,-9.5,8,3.5)):h==="pause"?(n.fillRect(-6.5,-8.5,4.6,17),n.fillRect(1.9,-8.5,4.6,17)):(h==="mute"||h==="muted")&&(n.moveTo(-10,-4),n.lineTo(-5,-4),n.lineTo(1,-9),n.lineTo(1,9),n.lineTo(-5,4),n.lineTo(-10,4),n.closePath(),n.fill(),n.lineWidth=2,n.beginPath(),h==="muted"?(n.moveTo(4.5,-4.5),n.lineTo(11.5,4.5),n.moveTo(11.5,-4.5),n.lineTo(4.5,4.5),n.stroke()):(n.arc(2,0,5.5,-.85,.85),n.stroke(),n.beginPath(),n.arc(2,0,10,-.85,.85),n.stroke()));n.restore()}function tt(n,h,v,S,x){Uo(n,.5,.5,h-1,v-1,11*o),n.fillStyle=x?"rgba(95,227,255,0.3)":"rgba(8,16,30,0.5)",n.fill(),n.lineWidth=1,n.strokeStyle=x?"rgba(170,240,255,0.95)":"rgba(170,225,255,0.26)",n.stroke(),lt(n,S==="muted"?"muted":S,h/2,v/2,o*.95,x?"#ffffff":"rgba(235,248,255,0.9)")}let y={fire:{col:ni,ic:"cross",label:"FIRE"},fireA:{col:ni,ic:"cross",label:"FIRE",tag:"AUTO"},boost:{col:ii,ic:"up2",label:"BOOST",track:!0},missile:{col:os,ic:"rocket",label:"",track:!0},missileE:{col:os,ic:"rocket",label:"",track:!0,dim:!0},brake:{col:pg,ic:"down2",label:"BRAKE"},jump:{col:Qs,ic:"jump",label:"JUMP"}};function T(n,h,v,S,x){let M=y[S],C=h/2,F=v/2,ge=S==="fire"||S==="fireA",Ee=ge?l.fr:l.sr,$e=M.col;M.dim&&(n.globalAlpha=.5);let it=n.createRadialGradient(C,F-Ee*.35,Ee*.1,C,F,Ee);if(it.addColorStop(0,x?gr($e,.5):"rgba(34,54,84,0.6)"),it.addColorStop(1,x?gr($e,.24):"rgba(6,12,26,0.55)"),n.beginPath(),n.arc(C,F,Ee,0,Xn),n.fillStyle=it,n.fill(),n.lineWidth=(x?2.4:1.7)*o,n.strokeStyle=gr($e,x?1:.75),n.beginPath(),n.arc(C,F,Ee-n.lineWidth/2,0,Xn),n.stroke(),n.lineWidth=1,n.strokeStyle="rgba(255,255,255,0.1)",n.beginPath(),n.arc(C,F,Ee-5*o,0,Xn),n.stroke(),M.track&&(n.lineWidth=3*o,n.strokeStyle="rgba(255,255,255,0.1)",n.beginPath(),n.arc(C,F,Ee+4.5*o,0,Xn),n.stroke()),ge){n.strokeStyle=gr($e,.6),n.lineWidth=2*o,n.beginPath();for(let wt=0;wt<4;wt++){let Qt=wt*Math.PI/2+Math.PI/4;n.moveTo(C+Math.cos(Qt)*(Ee-1*o),F+Math.sin(Qt)*(Ee-1*o)),n.lineTo(C+Math.cos(Qt)*(Ee-6*o),F+Math.sin(Qt)*(Ee-6*o))}n.stroke()}let yt=x?"#ffffff":gr($e===ni?"#e8fbff":$e,.95);ge?(lt(n,M.ic,C,F-6*o,o*1.2,yt),Mt(n,M.label,C,F+22*o,10,900,x?"#ffffff":"rgba(235,250,255,0.92)","center",2.5),M.tag&&Mt(n,M.tag,C,F-31*o,7.5,900,ii,"center",1.5)):M.label?(lt(n,M.ic,C,F-5*o,o*.95,yt),Mt(n,M.label,C,F+15*o,7.5,900,x?"#ffffff":"rgba(235,250,255,0.85)","center",1.2)):lt(n,M.ic,C,F-6*o,o*.85,yt),n.globalAlpha=1}function R(n,h,v,S){let x=h/2,M=n.createRadialGradient(x,x,0,x,x,x);M.addColorStop(0,gr(S,.5)),M.addColorStop(.5,gr(S,.18)),M.addColorStop(1,gr(S,0)),n.fillStyle=M,n.fillRect(0,0,h,v)}function B(n,h,v){let S=h/2,x=v/2,M=l.radR,C=n.createRadialGradient(S,x,0,S,x,M);C.addColorStop(0,"rgba(10,30,50,0.72)"),C.addColorStop(1,"rgba(4,10,22,0.62)"),n.beginPath(),n.arc(S,x,M,0,Xn),n.fillStyle=C,n.fill(),n.beginPath(),n.moveTo(S,x),n.arc(S,x,M-2*o,-Math.PI/2-.6,-Math.PI/2+.6),n.closePath(),n.fillStyle="rgba(95,227,255,0.08)",n.fill(),n.lineWidth=1,n.strokeStyle="rgba(95,227,255,0.14)",n.beginPath(),n.arc(S,x,M*.5,0,Xn),n.stroke(),n.beginPath(),n.moveTo(S-M+3*o,x),n.lineTo(S+M-3*o,x),n.moveTo(S,x-M+3*o),n.lineTo(S,x+M-3*o),n.stroke(),n.strokeStyle="rgba(95,227,255,0.55)",n.lineWidth=1.5*o,n.beginPath(),n.arc(S,x,M-.75*o,0,Xn),n.stroke(),n.lineWidth=1.2*o,n.strokeStyle="rgba(95,227,255,0.45)",n.beginPath();for(let F=0;F<12;F++){let ge=F*Xn/12,Ee=F%3===0?6:3;n.moveTo(S+Math.cos(ge)*(M-1.5*o),x+Math.sin(ge)*(M-1.5*o)),n.lineTo(S+Math.cos(ge)*(M-Ee*o),x+Math.sin(ge)*(M-Ee*o))}n.stroke(),n.fillStyle=ni,n.beginPath(),n.moveTo(S,x-6*o),n.lineTo(S+4.5*o,x+4.5*o),n.lineTo(S,x+2*o),n.lineTo(S-4.5*o,x+4.5*o),n.closePath(),n.fill()}function $(n,h,v){n.fillStyle="rgba(255,255,255,0.1)";for(let S=0;S<10;S++)n.fillRect(h+S*(l.segW+l.segGap),v,l.segW,l.segH)}function Re(n,h,v){Vt(n,.5,.5,h-1,v-1,10*o,"rgba(95,227,255,0.5)"),Mt(n,"SHIELD",12*o,11*o,8,800,"rgba(170,215,255,0.75)","left",1.6),Mt(n,"HULL",12*o,33*o,8,800,"rgba(190,255,205,0.7)","left",1.6),$(n,12*o,17*o),$(n,12*o,39*o)}function qe(n,h,v){Vt(n,.5,.5,h-1,v-1,10*o,"rgba(95,227,255,0.5)"),Mt(n,"SPD",12*o,13*o,8,800,"rgba(255,255,255,0.55)","left",1.6),Mt(n,"m/s",69*o,14*o,8,700,"rgba(255,255,255,0.45)","left",.5),Mt(n,"BOOST",12*o,30*o,8,800,"rgba(255,225,150,0.7)","left",1.6),Uo(n,50*o,27*o,h-62*o,6*o,3*o),n.fillStyle="rgba(255,255,255,0.1)",n.fill()}function ht(n,h,v){let S=h/2,x=v/2,M=10*o;for(let C=0;C<2;C++)n.lineCap="round",n.strokeStyle=C?"rgba(170,245,255,0.85)":"rgba(0,0,0,0.35)",n.lineWidth=(C?1.5:3.5)*o,n.beginPath(),n.arc(S,x,M,-Math.PI*.42,Math.PI*.42),n.stroke(),n.beginPath(),n.arc(S,x,M,Math.PI*.58,Math.PI*1.42),n.stroke(),n.beginPath(),n.moveTo(S-M-9*o,x),n.lineTo(S-M-3*o,x),n.moveTo(S+M+3*o,x),n.lineTo(S+M+9*o,x),n.moveTo(S,x+M+3*o),n.lineTo(S,x+M+7*o),n.stroke();n.fillStyle="rgba(170,245,255,0.95)",n.beginPath(),n.arc(S,x,1.4*o,0,Xn),n.fill()}function vt(n,h,v,S){let x=h/2,M=v/2,C=n.createRadialGradient(x,M,S*.2,x,M,S);C.addColorStop(0,"rgba(95,227,255,0.03)"),C.addColorStop(1,"rgba(95,227,255,0.13)"),n.beginPath(),n.arc(x,M,S,0,Xn),n.fillStyle=C,n.fill(),n.lineWidth=1.6*o,n.strokeStyle="rgba(160,240,255,0.55)",n.stroke(),n.fillStyle="rgba(160,240,255,0.55)";for(let F=0;F<4;F++){let ge=F*Math.PI/2,Ee=Math.cos(ge),$e=Math.sin(ge),it=S-9*o;n.beginPath(),n.moveTo(x+Ee*(it+4*o),M+$e*(it+4*o)),n.lineTo(x+Ee*it-$e*4*o,M+$e*it+Ee*4*o),n.lineTo(x+Ee*it+$e*4*o,M+$e*it-Ee*4*o),n.closePath(),n.fill()}}function Ze(n,h,v,S){let x=h/2,M=v/2,C=S*.42,F=n.createRadialGradient(x,M-C*.4,C*.1,x,M,C);F.addColorStop(0,"rgba(200,250,255,0.75)"),F.addColorStop(1,"rgba(95,227,255,0.38)"),n.beginPath(),n.arc(x,M,C,0,Xn),n.fillStyle=F,n.fill(),n.lineWidth=1.5*o,n.strokeStyle="rgba(255,255,255,0.8)",n.stroke()}function at(n,h,v,S,x,M){let C=Math.min(v/2,14*o);if(x>0){let F=n.createLinearGradient(0,0,h,v);F.addColorStop(0,M?"rgba(95,227,255,0.62)":"rgba(95,227,255,0.40)"),F.addColorStop(1,M?"rgba(130,95,255,0.52)":"rgba(120,80,255,0.30)"),Uo(n,1,1,h-2,v-2,C),n.fillStyle=F,n.fill(),n.strokeStyle=M?"#c8f6ff":"rgba(95,227,255,0.9)",n.lineWidth=1.5*o,n.stroke(),n.save(),Uo(n,1,1,h-2,v-2,C),n.clip();let ge=n.createLinearGradient(0,0,0,v*.55);ge.addColorStop(0,"rgba(255,255,255,0.18)"),ge.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=ge,n.fillRect(0,0,h,v*.55),n.restore()}else Uo(n,1,1,h-2,v-2,C),n.fillStyle=M?"rgba(95,227,255,0.24)":"rgba(10,18,32,0.55)",n.fill(),n.strokeStyle=M?"rgba(170,240,255,0.95)":"rgba(255,255,255,0.26)",n.lineWidth=1,n.stroke();x===2?Mt(n,S,h/2,v/2+1,19,900,"#ffffff","center",6):x===1?Mt(n,S,h/2,v/2+1,16,900,"#ffffff","center",4):Mt(n,S,h/2,v/2+1,12.5,800,"rgba(240,248,255,0.95)","center",2)}function Le(n,h,v,S){let x=42*o,M=22*o;Uo(n,h,v,x,M,M/2),n.fillStyle=S?"rgba(95,227,255,0.35)":"rgba(255,255,255,0.07)",n.fill(),n.lineWidth=1.2*o,n.strokeStyle=S?ni:"rgba(255,255,255,0.28)",n.stroke(),n.beginPath(),n.arc(S?h+x-M/2:h+M/2,v+M/2,M/2-3.5*o,0,Xn),n.fillStyle=S?"#ffffff":"rgba(255,255,255,0.45)",n.fill(),Mt(n,S?"ON":"OFF",h-8*o,v+M/2,9,900,S?ni:"rgba(255,255,255,0.4)","right",1.5)}function O(n){return 36*o+n*42*o}function Jt(n,h,v,S){Vt(n,.5,.5,h-1,v-1,16*o,"rgba(95,227,255,0.6)",!0),Mt(n,"PILOT SETTINGS",18*o,20*o,9.5,800,ni,"left",4);for(let C=0;C<3;C++){let F=O(C),ge=!!(S&1<<C);C&&(n.fillStyle="rgba(255,255,255,0.07)",n.fillRect(16*o,F-3*o,h-32*o,1)),Mt(n,bu[C],18*o,F+12*o,12,800,"#ffffff","left",1.5),Mt(n,gg[C],18*o,F+27*o,9,600,"rgba(220,235,255,0.55)","left",.2),Le(n,h-18*o-42*o,F+9*o,ge)}let x=O(3)+6*o;n.fillStyle="rgba(95,227,255,0.22)",n.fillRect(16*o,x-8*o,h-32*o,1),Mt(n,"CONTROLS",18*o,x+6*o,9.5,800,ni,"left",4);let M=112*o;for(let C=0;C<Sa.length;C++){let F=x+24*o+C*15*o;if(F>v-8*o)break;Sa[C][0]&&Mt(n,Sa[C][0],18*o,F,8.5,900,"rgba(160,235,255,0.95)","left",1.2),Mt(n,Sa[C][1],Sa[C][0]==="KEYS"||!Sa[C][0]?54*o:M,F,9,600,"rgba(230,240,255,0.78)","left",.2)}}function Kt(n,h,v){let S=h/2;n.save(),n.translate(S,v*.5),n.scale(1,v*.5/(h*.5));let x=n.createRadialGradient(0,0,0,0,0,h*.5);x.addColorStop(0,"rgba(95,227,255,0.16)"),x.addColorStop(.6,"rgba(95,227,255,0.06)"),x.addColorStop(1,"rgba(95,227,255,0)"),n.fillStyle=x,n.fillRect(-h*.5,-h*.5,h,h),n.restore(),Mt(n,"ORBIT DASH",S,12*o,10.5,800,ni,"center",6);let M=X(n,"ORBIT DASH",10.5,800,6)/2+12*o;n.fillStyle="rgba(95,227,255,0.5)",n.fillRect(S-M-40*o,12*o,40*o,1),n.fillRect(S+M,12*o,40*o,1),Mt(n,"FRONTIER",S,48*o,50,900,"#ffffff","center",11),Mt(n,"DOGFIGHTS  \xB7  PLANETFALL  \xB7  HYPERSPACE",S,84*o,10,700,"rgba(230,242,255,0.75)","center",2.6)}function En(n,h,v,S,x){let M=x?"#ff5a6e":ii;Uo(n,1,1,h-2,v-2,v/2),n.fillStyle=x?"rgba(60,4,12,0.62)":"rgba(50,36,4,0.6)",n.fill(),n.lineWidth=1.2*o,n.strokeStyle=gr(M,.85),n.stroke();let C=14*o,F=v/2;n.fillStyle=M,n.beginPath(),n.moveTo(C,F-6*o),n.lineTo(C+7*o,F+6*o),n.lineTo(C-7*o,F+6*o),n.closePath(),n.fill(),n.fillStyle="rgba(0,0,0,0.85)",n.fillRect(C-.9*o,F-2.5*o,1.8*o,4.6*o),n.fillRect(C-.9*o,F+3*o,1.8*o,1.6*o),Mt(n,S,26*o,v/2+.5,11.5,900,M,"left",2.5)}function gn(n,h,v,S,x){let M=h/2;if(x){Mt(n,x,M,11*o,11,800,ni,"center",6);let ge=X(n,x,11,800,6)/2+14*o,Ee=n.createLinearGradient(M-ge-70*o,0,M-ge,0);Ee.addColorStop(0,"rgba(95,227,255,0)"),Ee.addColorStop(1,"rgba(95,227,255,0.8)"),n.fillStyle=Ee,n.fillRect(M-ge-70*o,11*o,70*o,1.2*o);let $e=n.createLinearGradient(M+ge,0,M+ge+70*o,0);$e.addColorStop(0,"rgba(95,227,255,0.8)"),$e.addColorStop(1,"rgba(95,227,255,0)"),n.fillStyle=$e,n.fillRect(M+ge,11*o,70*o,1.2*o)}n.font="900 "+30*o+"px "+rs;let C=f?8*o:0;f&&(n.letterSpacing=C+"px"),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=4*o,n.strokeStyle="rgba(0,0,0,0.45)",n.strokeText(S,M+C/2,38*o),n.fillStyle="#ffffff",n.fillText(S,M+C/2,38*o),f&&(n.letterSpacing="0px");let F=n.createLinearGradient(M-80*o,0,M+80*o,0);F.addColorStop(0,"rgba(95,227,255,0)"),F.addColorStop(.5,"rgba(95,227,255,0.9)"),F.addColorStop(1,"rgba(95,227,255,0)"),n.fillStyle=F,n.fillRect(M-80*o,58*o,160*o,2*o)}function kn(n,h,v,S){Vt(n,.5,.5,h-1,v-1,10*o,null,!0),Mt(n,S,h/2,12*o,8,800,"rgba(255,255,255,0.55)","center",2)}function qn(n,h,v,S,x,M){switch(n.save(),n.translate(v,S),n.scale(x,x),n.strokeStyle=M,n.fillStyle=M,n.lineWidth=2.3,n.lineCap="round",n.lineJoin="round",n.beginPath(),h){case"rapid":for(let C=-1;C<=1;C++)n.moveTo(C*6-2.5,9),n.lineTo(C*6+2.5,-9);n.stroke();break;case"power":n.moveTo(3,-12),n.lineTo(-6,1),n.lineTo(0,1),n.lineTo(-3,12),n.lineTo(6,-1),n.lineTo(0,-1),n.closePath(),n.fill();break;case"twin":n.moveTo(-4.5,10),n.lineTo(-4.5,-9),n.moveTo(4.5,10),n.lineTo(4.5,-9),n.stroke(),n.beginPath(),n.arc(-4.5,-11,2.2,0,Xn),n.arc(4.5,-11,2.2,0,Xn),n.fill();break;case"spread":for(let C=-1;C<=1;C++)n.moveTo(0,10),n.lineTo(C*9,-8);n.stroke();break;case"plasma":n.arc(0,0,5.5,0,Xn),n.fill(),n.beginPath(),n.lineWidth=1.6,n.arc(0,0,10.5,0,Xn),n.stroke();break;case"homing":n.moveTo(-10,9),n.quadraticCurveTo(-8,-7,8,-7),n.stroke(),n.beginPath(),n.moveTo(3,-12),n.lineTo(9,-7),n.lineTo(3,-2),n.stroke();break;case"missiles":n.restore(),lt(n,"rocket",v,S,x*1.05,M);return;case"shield":case"regen":n.moveTo(0,-11),n.lineTo(9,-7),n.lineTo(8.5,2),n.quadraticCurveTo(6,9,0,12),n.quadraticCurveTo(-6,9,-8.5,2),n.lineTo(-9,-7),n.closePath(),n.stroke(),h==="regen"&&(n.beginPath(),n.moveTo(1.5,-6.5),n.lineTo(-3.5,1),n.lineTo(.5,1),n.lineTo(-1.5,7.5),n.lineTo(3.5,-.5),n.lineTo(-.5,-.5),n.closePath(),n.fill());break;case"hull":for(let C=0;C<6;C++){let F=C*Math.PI/3+Math.PI/6;C?n.lineTo(Math.cos(F)*11,Math.sin(F)*11):n.moveTo(Math.cos(F)*11,Math.sin(F)*11)}n.closePath(),n.stroke(),n.beginPath(),n.moveTo(0,-5),n.lineTo(0,5),n.moveTo(-5,0),n.lineTo(5,0),n.stroke();break;case"engine":for(let C=0;C<3;C++){let F=8-C*7;n.moveTo(-8,F+3),n.lineTo(0,F-4),n.lineTo(8,F+3)}n.stroke();break;case"magnet":n.lineWidth=4,n.arc(0,0,7.5,Math.PI,0),n.lineTo(7.5,9),n.moveTo(-7.5,0),n.lineTo(-7.5,9),n.stroke();break;case"armor":n.moveTo(-10,-8),n.lineTo(10,-8),n.moveTo(-10,-1),n.lineTo(10,-1),n.moveTo(-8,6),n.lineTo(8,6),n.moveTo(-5,12),n.lineTo(5,12),n.stroke();break;default:n.moveTo(0,-12),n.lineTo(3.5,-3.5),n.lineTo(12,0),n.lineTo(3.5,3.5),n.lineTo(0,12),n.lineTo(-3.5,3.5),n.lineTo(-12,0),n.lineTo(-3.5,-3.5),n.closePath(),n.fill()}n.restore()}function Pn(n,h,v,S){S.length=0;let x=String(h||"").split(/\s+/),M="";for(let C=0;C<x.length;C++){let F=M?M+" "+x[C]:x[C];M&&n.measureText(F).width>v?(S.push(M),M=x[C]):M=F}return M&&S.push(M),S}let Ln=[];function i(n,h,v,S){let x=Lu(S.color,ni),M=14*o;Vt(n,.5,.5,h-1,v-1,M,null,!0),n.save(),Uo(n,.5,.5,h-1,v-1,M),n.clip();let C=n.createLinearGradient(0,0,0,v*.62);C.addColorStop(0,x),C.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=.26,n.fillStyle=C,n.fillRect(0,0,h,v*.62),n.globalAlpha=1,n.fillStyle=x,n.fillRect(0,0,h,4*o),n.restore(),n.globalAlpha=.5,n.strokeStyle=x,n.lineWidth=1.2*o,Uo(n,.5,.5,h-1,v-1,M),n.stroke(),n.globalAlpha=1;let F=h/2,ge=46*o,Ee=23*o;n.beginPath(),n.arc(F,ge,Ee,0,Xn),n.fillStyle="rgba(0,0,0,0.38)",n.fill(),n.lineWidth=2*o,n.strokeStyle=x,n.stroke(),n.globalAlpha=.3,n.lineWidth=1*o,n.beginPath(),n.arc(F,ge,Ee+5*o,0,Xn),n.stroke(),n.globalAlpha=1,qn(n,String(S.id||""),F,ge,o*1.05,x);let $e=String(S.name||S.id||"").toUpperCase(),it=16.5;for(;it>10&&X(n,$e,it,900,1.2)>h-22*o;)it-=.5;Mt(n,$e,h/2,88*o,it,900,"#ffffff","center",1.2),n.font="500 "+11.5*o+"px "+rs,f&&(n.letterSpacing="0px");let yt=Pn(n,S.desc,h-30*o,Ln);for(let Sn=0;Sn<yt.length&&Sn<4;Sn++)Mt(n,yt[Sn],h/2,110*o+Sn*15*o,11.5,500,"rgba(230,240,255,0.82)","center",0);let wt=S.level|0,Qt=S.maxLevel|0,_n=wt>0?"LEVEL "+wt+"  \u2192  "+(wt+1):"NEW SYSTEM";if(n.fillStyle="rgba(255,255,255,0.08)",n.fillRect(18*o,v-52*o,h-36*o,1),Mt(n,_n,h/2,v-37*o,9.5,900,x,"center",2),Qt>0&&Qt<=10){let Sn=14*o,Yn=4*o,gi=Qt*Sn+(Qt-1)*Yn;for(let bn=0;bn<Qt;bn++){let Wi=h/2-gi/2+bn*(Sn+Yn);n.globalAlpha=bn<wt?1:bn===wt?.9:.25,n.fillStyle=bn<wt?x:bn===wt?"#ffffff":"rgba(255,255,255,0.6)",n.fillRect(Wi,v-24*o,Sn,4*o)}n.globalAlpha=1}else Mt(n,"TAP TO INSTALL",h/2,v-20*o,8,800,"rgba(255,255,255,0.42)","center",2)}let E=-1,L="",k=null,Z=null,te="",b="",D=0,W=NaN,A="0",le=NaN,de="0",Ce=NaN,nt="",z=NaN,K=null,ie=null,ke=null,Oe="",We=NaN,ce="",N=null,ne="",pe=null,_e=null,Xe=null,ue=null,re=0,Dt=-1,Qe=-1,Pt="",qt=0,nn=-1e9,Mn=NaN,Gt="",Ut=NaN,on="",Zt=new Map,an={},pn=[];for(let n=0;n<3;n++)pn.push({id:null,name:null,desc:null,color:null,level:-1,maxLevel:-1,w:0,h:0,gen:-1,s:null});function Wt(n,h,v,S){e.globalAlpha=S,e.drawImage(n.c,Ve(h),Ve(v),n.w,n.h)}function An(n){let h=n.perfLines,v=h?Math.min(h.length,6):0,S=He(yu[v],l.perfW,(36+v*12)*o,Me);Wt(S,l.perfX,l.perfY,1);let x=n.fps|0;x!==E&&(E=x,L=x+" FPS");let M=l.perfX+9*o;et(L,M,l.perfY+13*o,ve.fps,x>=55?Qs:x>=40?ii:Ta,"left"),(n.backend!==k||n.quality!==Z||D<=0)&&(k=n.backend,Z=n.quality,D=30,b=(n.backend||"\u2014")+" \xB7 "+(n.quality||1)+"x \xB7 HUD "+I.drawMs.toFixed(2)+" ms"),D--,et(b,M,l.perfY+27*o,ve.perf,"rgba(255,255,255,0.62)","left");for(let C=0;C<v;C++)et(h[C],M,l.perfY+(40+C*12)*o,ve.perfS,"rgba(200,230,255,0.78)","left");return l.perfY+(36+v*12)*o}function Nn(n,h){Wt(He("obj",l.obW,l.obH,me),l.obX,l.obY,1),(n.sector!==z||n.sectorName!==K||n.envName!==ie||n.mode!==ke)&&(z=n.sector,K=n.sectorName,ie=n.envName,ke=n.mode,Oe="SECTOR "+(n.sector||1)+(n.sectorName?"  \xB7  "+n.sectorName:"")+(n.mode==="surface"&&n.envName?"  \xB7  "+n.envName:"")),ot(J.sector,Oe,l.obCx,l.obY+13*o,.5,1,l.obW-20*o);let v=n.objective,S=v&&v.text?v.text:"";if(S){let x=l.obW-36*o,M=Lt(J.obj,S).tw>x?J.objS:J.obj,C=Math.min(Lt(M,S).tw,x),F=l.obCx-(C+13*o)/2,ge=l.obY+28*o;e.globalAlpha=1,ze(ls),e.beginPath(),e.moveTo(F+4*o,ge-4.5*o),e.lineTo(F+8.5*o,ge),e.lineTo(F+4*o,ge+4.5*o),e.lineTo(F-.5*o,ge),e.closePath(),e.fill(),ot(M,S,F+13*o,ge,0,1,x);let Ee=oi(v.progress||0,0,1);Ee>0&&(ze(l.obGrad),e.fillRect(l.obBarX,l.obY+l.obBarY,l.obBarW*Ee,4*o))}if(n.hint){let x=.78+.22*Math.sin(h*3),M=Lt(J.hint,n.hint),C=Math.min(M.tw,l.obW-30*o),F=l.obCx-(C+10*o)/2,ge=l.obY+56*o;e.globalAlpha=x,U(1.8*o),je(ni),e.beginPath(),e.moveTo(F,ge-3.5*o),e.lineTo(F+3.5*o,ge),e.lineTo(F,ge+3.5*o),e.stroke(),ot(J.hint,n.hint,F+10*o,ge,0,x,l.obW-30*o)}Wt(He("score",l.scW,l.scH,Ne),l.scX,l.scY,1),n.score!==W&&(W=n.score,A=as(n.score)),n.credits!==le&&(le=n.credits,de=as(n.credits)),e.globalAlpha=1,et(A,l.scR-9*o,l.scY+13.5*o,ve.score,"#ffffff","right"),et(de,l.scR-9*o,l.scY+28*o,ve.credits,ii,"right")}function jn(n,h,v){let S=p[n]>0?1:0;Wt(He(ss[v][S],l.tb,l.tb,tt,v,S),h,l.tbY,1),Ke(n,h,l.tbY,l.tb,l.tb)}function di(n,h,v,S,x,M){let C=M?1:0,F=2*x+16*o,ge=He(ss[h][C],F,F,T,h,C);Wt(ge,v-ge.w/2,S-ge.h/2,1),pt(n,v,S,x)}function Ao(n,h,v,S,x){let M=He(n===ii?"glowG":n===Ta?"glowR":"glowC",96*o,96*o,R,n);e.globalAlpha=x,e.drawImage(M.c,h-S/2,v-S/2,S,S)}function pi(n,h){let v=n.showControls||Mg,S=n.settings||Ql;p.fire>0&&Ao(ni,l.fx,l.fy,l.fr*3,.8),di("fire",S.autoFire?"fireA":"fire",l.fx,l.fy,l.fr,p.fire>0);let x=oi(n.energy||0,0,1),M=n.boosting!==void 0?!!n.boosting:p.boost>0&&x>.02,C=l.boost.x,F=l.boost.y;M&&Ao(ii,C,F,l.sr*3.4,.6+.4*Math.sin(h*14)),di("boost","boost",C,F,l.sr,M||p.boost>0),x>.005&&(e.globalAlpha=.95,U(3*o),je(x<.2?"#ff7a4a":ii),e.beginPath(),e.arc(C,F,l.sr+4.5*o,-Math.PI/2,-Math.PI/2+Xn*x),e.stroke());let ge=n.missiles|0,Ee=n.lock,$e=Ee?oi(Ee.progress||0,0,1):0,it=$e>=1&&ge>0,yt=l.missile.x,wt=l.missile.y;it&&Ao(ii,yt,wt,l.sr*3.4,.55+.35*Math.sin(h*10)),di("missile",ge>0?"missile":"missileE",yt,wt,l.sr,p.missile>0),$e>0&&ge>0&&(e.globalAlpha=it?1:.9,U(3*o),je(ii),e.beginPath(),e.arc(yt,wt,l.sr+4.5*o,-Math.PI/2,-Math.PI/2+Xn*$e),e.stroke()),e.globalAlpha=1,et(Jr(ge),yt,wt+13*o,ve.btnNum,ge>0?"#ffffff":"rgba(255,255,255,0.4)","center"),it&&xt(J.tag,"LOCK",yt,wt-l.sr-11*o,.5,1),v.brake&&v.jump?(di("brake","brake",l.sit.x,l.sit.y,l.sr,p.brake>0),di("jump","jump",l.sit2.x,l.sit2.y,l.sr,p.jump>0)):v.jump?di("jump","jump",l.sit.x,l.sit.y,l.sr,p.jump>0):v.brake&&di("brake","brake",l.sit.x,l.sit.y,l.sr,p.brake>0)}function mo(n,h,v,S,x){if(v>0){e.globalAlpha=x,ze(S),e.beginPath();for(let M=0;M<10;M++){let C=M/10;if(v<=C)break;e.rect(n+M*(l.segW+l.segGap),h,Math.min(1,(v-C)*10)*l.segW,l.segH)}e.fill()}}function Go(n,h){let v=He("wingL",l.wingW,l.wingH,Re),S=He("wingR",l.wingW,l.wingH,qe);Wt(v,l.lwX,l.wY,1),Wt(S,l.rwX,l.wY,1);let x=n.maxShield>0?oi((n.shield||0)/n.maxShield,0,1):0,M=n.maxHull>0?oi((n.hull||0)/n.maxHull,0,1):0;mo(l.lwX+12*o,l.wY+17*o,x,dg,1);let C=M<=.28;mo(l.lwX+12*o,l.wY+39*o,M,M>.55?Qs:C?Ta:ii,C?.55+.45*Math.sin(h*9):1),e.globalAlpha=1;let F=l.lwX+l.wingW-12*o;et(Jr(Math.ceil(n.shield||0)),F,l.wY+11*o,ve.val,x>0?"#d6ebff":"rgba(255,120,130,0.9)","right"),et(Jr(Math.ceil(n.hull||0)),F,l.wY+33*o,ve.val,C?"#ff8a96":"#e4ffe9","right");let ge=l.rwX,Ee=l.wY;if(et(Jr(n.speed||0),ge+66*o,Ee+13.5*o,ve.num,"#ffffff","right"),n.altitude!=null){xt(J.alt,"ALT",ge+94*o,Ee+13*o,0,1),e.globalAlpha=1,et(Jr(Math.max(0,n.altitude)),ge+l.wingW-12*o,Ee+13.5*o,ve.val,"#ffffff","right");let Qt=n.exitAltitude||420,_n=oi(n.altitude/Qt,0,1);ze("rgba(255,255,255,0.12)"),e.fillRect(ge+94*o,Ee+20*o,l.wingW-106*o,2*o),ze(_n>=1?Qs:ni),e.fillRect(ge+94*o,Ee+20*o,(l.wingW-106*o)*_n,2*o)}let $e=oi(n.energy||0,0,1);if($e>0){let Qt=n.boosting!==void 0?!!n.boosting:p.boost>0&&$e>.02;e.globalAlpha=1,ze(Qt?"#fff0b8":$e<.2?"#ff7a4a":ii),e.fillRect(ge+50*o,Ee+27*o,(l.wingW-62*o)*$e,6*o)}let it=n.maxMissiles|0,yt=n.missiles|0,wt=0;if(it>0&&it<=10){let Qt=4*o,_n=2.5*o,Sn=ge+l.wingW-12*o;wt=it*Qt+(it-1)*_n;let Yn=Sn-wt,gi=Ee+41.5*o;e.globalAlpha=1,ze("rgba(255,255,255,0.15)"),e.beginPath();for(let bn=yt;bn<it;bn++)e.rect(Yn+bn*(Qt+_n),gi,Qt,9*o);if(e.fill(),yt>0){ze(os),e.beginPath();for(let bn=0;bn<yt&&bn<it;bn++)e.rect(Yn+bn*(Qt+_n),gi,Qt,9*o);e.fill()}}else it>0&&(e.globalAlpha=1,et(Jr(yt),ge+l.wingW-12*o,Ee+46*o,ve.val,os,"right"),wt=20*o);n.weaponName&&ot(J.weapon,n.weaponName,ge+12*o,Ee+46*o,0,1,l.wingW-30*o-wt),Zo(n)}function Zo(n){let h=l.radR,v=l.radCx,S=l.radCy,x=He("radar",2*h+4*o,2*h+4*o,B);Wt(x,v-x.w/2,S-x.h/2,1);let M=n.radar,C=M&&M.blips,F=C?C.length:0;if(F){let ge=h-6*o,Ee=1.6*o,$e=2.2*o,it=4*o;for(let yt=0;yt<5;yt++){let wt=!1;e.beginPath();for(let Qt=0;Qt<F;Qt++){let _n=C[Qt],Sn=hg[_n.kind];if(Sn===void 0&&(Sn=1),Sn!==yt)continue;let Yn=_n.x||0,gi=_n.y||0,bn=Yn*Yn+gi*gi;if(bn>1){let Qo=1/Math.sqrt(bn);Yn*=Qo,gi*=Qo}let Wi=v+Yn*ge,_o=S-gi*ge;yt===0?(e.moveTo(Wi+5*o,_o),e.arc(Wi,_o,5*o,0,Xn)):yt===1?e.rect(Wi-Ee,_o-Ee,2*Ee,2*Ee):yt===2?(e.moveTo(Wi+3.5*o,_o),e.arc(Wi,_o,3.5*o,0,Xn)):yt===3?e.rect(Wi-$e,_o-$e,2*$e,2*$e):(e.moveTo(Wi,_o-it),e.lineTo(Wi+it,_o),e.lineTo(Wi,_o+it),e.lineTo(Wi-it,_o),e.closePath()),wt=!0}wt&&(e.globalAlpha=1,yt===2?(U(1.6*o),je(ni),e.stroke()):(ze(mg[yt]),e.fill()))}}M&&M.range!==We&&(We=M.range,ce=$l(M.range)),ce&&xt(J.tiny,ce,v,S+h-11*o,.5,.85)}function Ho(n){return oi((n.size||10)+4*o,10*o,120*o)}function _(n){let h=n.targets,v=h?h.length:0;if(!v)return;for(let x=0;x<3;x++){let M=!1;e.beginPath();for(let C=0;C<v;C++){let F=h[C];if(!F.onScreen)continue;let ge=F.locked?2:F.isObjective?1:0;if(ge!==x)continue;let Ee=Ho(F),$e=Math.max(4*o,Ee*.36),it=F.x-Ee,yt=F.x+Ee,wt=F.y-Ee,Qt=F.y+Ee;if(e.moveTo(it,wt+$e),e.lineTo(it,wt),e.lineTo(it+$e,wt),e.moveTo(yt-$e,wt),e.lineTo(yt,wt),e.lineTo(yt,wt+$e),e.moveTo(yt,Qt-$e),e.lineTo(yt,Qt),e.lineTo(yt-$e,Qt),e.moveTo(it+$e,Qt),e.lineTo(it,Qt),e.lineTo(it,Qt-$e),ge===1){let _n=wt-8*o;e.moveTo(F.x,_n-4*o),e.lineTo(F.x+4*o,_n),e.lineTo(F.x,_n+4*o),e.lineTo(F.x-4*o,_n),e.closePath()}M=!0}M&&(e.globalAlpha=1,U(3.6*o),je("rgba(0,0,0,0.38)"),e.stroke(),U((x===2?2.2:1.6)*o),je(jl[x]),e.stroke(),x===1&&(ze(ls),e.fill()))}let S=0;for(let x=0;x<v;x++){let M=h[x];if(!M.onScreen)continue;let C=Ho(M),F=M.locked?2:M.isObjective?1:0,ge=M.y+C+5*o,Ee=M.hpFrac;if(Ee>=0&&Ee<.999){let $e=Math.max(20*o,C*1.3),it=M.x-$e/2;e.globalAlpha=.9,ze("rgba(0,0,0,0.55)"),e.fillRect(it-1,ge-1,$e+2,3.5*o+2),ze(F===0?"#ff6a78":jl[F]),e.fillRect(it,ge,$e*Ee,3.5*o),ge+=5*o}M.dist>0&&S<V&&(C>11*o||F>0)&&(q[S]=M.x,j[S]=ge+6*o,ee[S]=$l(M.dist),S++)}oe(S)}let V=16,q=new Float32Array(V),j=new Float32Array(V),ee=[];for(let n=0;n<V;n++)ee.push("");function oe(n){if(!n)return;let h=11*o,v=5.1*o,S=7*o;e.globalAlpha=1,e.beginPath();for(let x=0;x<n;x++){let M=ee[x].length*v+S,C=q[x]-M/2,F=j[x]-h/2;e.roundRect?e.roundRect(C,F,M,h,h/2):e.rect(C,F,M,h)}ze("rgba(4,8,18,0.55)"),e.fill();for(let x=0;x<n;x++)et(ee[x],q[x],j[x]+.5,ve.tiny,"rgba(255,240,250,0.95)","center")}function ye(n){let h=n.targets,v=h?h.length:0;if(!v)return;let S=s/2,x=u/2,M=10*o,C=4*o,F=6.5*o;for(let Ee=0;Ee<3;Ee++){let $e=!1;e.beginPath();for(let it=0;it<v;it++){let yt=h[it];if(yt.onScreen||(yt.locked?2:yt.isObjective?1:0)!==Ee)continue;let Qt=yt.angle||0,_n=Math.cos(Qt),Sn=Math.sin(Qt),Yn=he(_n,Sn),gi=S+_n*Yn,bn=x+Sn*Yn;e.moveTo(gi+_n*M,bn+Sn*M),e.lineTo(gi-_n*C-Sn*F,bn-Sn*C+_n*F),e.lineTo(gi-_n*1*o,bn-Sn*1*o),e.lineTo(gi-_n*C+Sn*F,bn-Sn*C-_n*F),e.closePath(),$e=!0}$e&&(e.globalAlpha=.95,U(3*o),je("rgba(0,0,0,0.4)"),e.stroke(),ze(jl[Ee]),e.fill())}let ge=0;for(let Ee=0;Ee<v&&ge<V;Ee++){let $e=h[Ee];if($e.onScreen||!($e.isObjective||$e.locked)||!($e.dist>0))continue;let it=$e.angle||0,yt=Math.cos(it),wt=Math.sin(it),Qt=he(yt,wt)-18*o;q[ge]=S+yt*Qt,j[ge]=x+wt*Qt,ee[ge]=$l($e.dist),ge++}oe(ge)}function he(n,h){let v=n>=0?l.arrR:l.arrL,S=h>=0?l.arrD:l.arrU;return 1/Math.sqrt(n*n/(v*v)+h*h/(S*S))}function we(n,h,v,S){let x=Math.cos(S)*v,M=Math.sin(S)*v;e.beginPath(),e.moveTo(n+M,h-x),e.lineTo(n+x,h+M),e.lineTo(n-M,h+x),e.lineTo(n-x,h-M),e.closePath()}function Be(n,h){let v=n.lock;if(!v)return;let S=oi(v.progress||0,0,1),x=S>=1,M=v.x,C=v.y,F=x?(15+1.6*Math.sin(h*12))*o:(42-25*S)*o,ge=x?0:(1-S)*2.6;we(M,C,F,ge),e.globalAlpha=x?1:.5+.5*S,U(4.2*o),je("rgba(0,0,0,0.35)"),e.stroke(),U((x?2.4:1.7)*o),je(ii),e.stroke(),x?(we(M,C,F*.42,0),e.globalAlpha=.45,ze(ii),e.fill(),xt(J.locked,"LOCKED",M,C-F-9*o,.5,1)):(e.globalAlpha=.85,U(2.2*o),je(ii),e.beginPath(),e.arc(M,C,F+6*o,-Math.PI/2,-Math.PI/2+Xn*S),e.stroke())}function St(n){let h=n.damageDirs,v=h?h.length:0;if(!v)return;let S=s/2,x=u/2,M=l.dmgR;e.lineCap="butt";for(let C=0;C<v;C++){let F=h[C],ge=oi(F.alpha||0,0,1);if(ge<=.01)continue;let Ee=(F.angle||0)-Math.PI/2;e.beginPath(),e.arc(S,x,M,Ee-.34,Ee+.34),e.globalAlpha=ge*.22,U(9*o),je(Ta),e.stroke(),e.globalAlpha=ge*.95,U(2.6*o),je("#ff5a6e"),e.stroke(),e.beginPath(),e.arc(S,x,M,Ee-.15,Ee+.15),U(5*o),e.stroke(),e.beginPath(),e.arc(S,x,M-5.5*o,Ee-.1,Ee+.1),e.globalAlpha=ge*.9,U(1.4*o),je("#ffd6dc"),e.stroke()}e.lineCap="round"}function Nt(n,h){let v=n.maxHull>0?(n.hull||0)/n.maxHull:1,S=0;v>0&&v<.3&&(S=.2+.6*(.3-v)+.14*Math.sin(h*6));let x=n.damageDirs;if(x)for(let M=0;M<x.length;M++){let C=x[M].alpha||0,F=C*C*.45;F>S&&(S=F)}S>.01&&(e.globalAlpha=oi(S,0,1),ze(l.vig),e.fillRect(0,0,s,u))}function Rt(n,h){let v=n.joystick;if(v&&v.radius>0){let Ee=v.radius;Math.abs(Ee-Dt)>.5&&(Dt=Ee,P.delete("stickB"),P.delete("stickK"));let $e=He("stickB",2*Ee+8*o,2*Ee+8*o,vt,Ee),it=He("stickK",Ee*.84+6*o,Ee*.84+6*o,Ze,Ee);Wt($e,v.ox-$e.w/2,v.oy-$e.h/2,.95);let yt=v.x-v.ox,wt=v.y-v.oy,Qt=Math.sqrt(yt*yt+wt*wt);if(Qt>Ee&&(yt*=Ee/Qt,wt*=Ee/Qt),Qt>3){let _n=Math.atan2(wt,yt);e.globalAlpha=Math.min(1,Qt/Ee)*.9,U(3*o),je(ni),e.beginPath(),e.arc(v.ox,v.oy,Ee,_n-.45,_n+.45),e.stroke()}Wt(it,v.ox+yt-it.w/2,v.oy+wt-it.h/2,1);return}let S=n.settings||Ql,x=(n.t||0)-nn;if(S.tilt||x>8||n.mode==="transition")return;let M=x<6.5?1:(8-x)/1.5,C=Math.min(70,u*.16);Math.abs(C-Qe)>.5&&(Qe=C,P.delete("stickG"));let F=He("stickG",2*C+8*o,2*C+8*o,vt,C),ge=.3+.12*Math.sin(h*4);Wt(F,l.ghostX-F.w/2,l.ghostY-F.h/2,ge*M),xt(J.steer,"DRAG TO STEER",l.ghostX,l.ghostY+C+14*o,.5,.85*M)}function Tt(n,h){let v=n.notices,S=v?Math.min(v.length,5):0,x=h;for(let M=0;M<S;M++){let C=v[M],F=oi(C.alpha==null?1:C.alpha,0,1);F<=.01||!C.text||(e.globalAlpha=F,ze(l.noteGrad),e.fillRect(l.noteX,x,l.noteW,l.noteH),ze(Lu(C.color,ni)),e.fillRect(l.noteX,x,3*o,l.noteH),ot(J.notice,C.text,l.noteX+11*o,x+l.noteH/2,0,F,l.noteW-24*o),x+=l.noteH+4*o)}}function Ot(n){let h=Zt.get(n);if(h===void 0){let v=xg.test(n),S=X(c,n.toUpperCase(),11.5,900,2.5);h=ut(S+40*o,24*o),En(h.g,S+40*o,24*o,n.toUpperCase(),v),Zt.size>=24&&Zt.clear(),Zt.set(n,h)}return h}function rn(n,h){let v=n.warnings,S=n.banner,x=v?Math.min(v.length,S&&S.alpha>.01&&S.text?1:3):0;if(!x)return;let M=.62+.38*Math.sin(h*7);for(let C=0;C<x;C++){if(!v[C])continue;let F=Ot(v[C]);Wt(F,s/2-F.w/2,l.warnY+C*27*o-F.h/2,M)}}function Tn(n){let h=n.banner;if(!h||!(h.alpha>.01)||!h.text)return;if(h.text!==pe||(h.sub||"")!==_e||!Xe){pe=h.text,_e=h.sub||"";let S=String(pe).toUpperCase(),x=String(_e).toUpperCase(),M=Math.min(s-20*o,Math.max(X(c,S,30,900,8)+40*o,X(c,x,11,800,6)+200*o));Xe=ut(M,64*o),gn(Xe.g,M,64*o,S,x)}let v=n.warnings&&n.warnings.length?l.warnY+14*o:l.warnY-8*o;Wt(Xe,s/2-Xe.w/2,v,oi(h.alpha,0,1))}function On(n){let h=He("ret",48*o,48*o,ht),v=n.aim&&n.aim.x>0?n.aim.x:s/2,S=n.aim&&n.aim.y>0?n.aim.y:u/2;Wt(h,v-h.w/2,S-h.h/2,1)}function Zn(n){let h=n.transition,v=oi(h.alpha||0,0,1),S=n.t||0;if(!(v<=.003)){if(h.text!==ue&&(ue=h.text,re=ue?Eg.test(ue)?1:vg.test(ue)?2:0:0),e.globalAlpha=v*.9,ze("#02040b"),e.fillRect(0,0,s,u),e.globalAlpha=v,ze(l.trGrad[re]),e.fillRect(0,0,s,u),re===1){let x=s/2,M=u/2,C=Math.sqrt(x*x+M*M);e.beginPath();for(let F=0;F<cs;F++){let ge=(S*Iu[F]*.8+Du[F])%1,Ee=C*(.06+ge*ge*1.05),$e=Ee+C*(.04+ge*.32),it=Math.cos(Jl[F]),yt=Math.sin(Jl[F]);e.moveTo(x+it*Ee,M+yt*Ee),e.lineTo(x+it*$e,M+yt*$e)}e.globalAlpha=v*.75,U(1.6*o),je("rgba(200,245,255,0.9)"),e.stroke()}if(h.text){let x=u*.46;xt(J.trans,h.text,s/2,x,.5,v);let M=220*o*(.35+.65*v);e.globalAlpha=v*.85,ze(re===2?os:ni),e.fillRect(s/2-M/2,x+22*o,M,2*o);let C=re===2?n.envName:re===0?n.sectorName:"";C&&xt(J.transSub,C,s/2,x+38*o,.5,v*.9)}}}function Qn(n,h,v,S,x,M,C,F,ge){let Ee=an[n];Ee||(Ee=an[n]={label:"",w:0,h:0,kind:-1,gen:-1,s0:null,s1:null}),(Ee.label!==M||Ee.w!==S||Ee.h!==x||Ee.kind!==C||Ee.gen!==g)&&(Ee.label=M,Ee.w=S,Ee.h=x,Ee.kind=C,Ee.gen=g,Ee.s0=Ee.s1=null);let $e=p[n]>0,it=$e?Ee.s1:Ee.s0;it||(it=ut(S,x),at(it.g,S,x,M,C,$e),$e?Ee.s1=it:Ee.s0=it),Wt(it,h,v,F),ge&&Ke(n,h,v,S,x)}function Vi(n){let h=n.settings||Ql;e.globalAlpha=1,ze(l.menuGrad),e.fillRect(0,0,s,u);let v=l.mLX,S=He("title",440*o,100*o,Kt);if(Wt(S,v-S.w/2,l.mY-12*o,1),n.best>0&&(n.best!==Ce&&(Ce=n.best,nt="BEST  "+as(n.best)),xt(J.best,nt,v,l.mY+94*o,.5,1)),Qn("start",v-l.mStartW/2,l.mStartY,l.mStartW,l.mStartH,"START",2,1,!0),l.wide){let x=(h.tilt?1:0)|(h.invertY?2:0)|(h.autoFire?4:0);Wt(He(_g[x],l.mCardW,l.mCardH,Jt,x),l.mCardX,l.mCardY,1);for(let M=0;M<3;M++){let C=l.mCardY+O(M)-2*o,F=l.mCardX+8*o,ge=l.mCardW-16*o,Ee=40*o;p[Zl[M]]>0&&(e.globalAlpha=1,ze("rgba(95,227,255,0.16)"),e.fillRect(F,C,ge,Ee)),Ke(Zl[M],F,C,ge,Ee)}}else{let x=Math.min(260*o,s-40*o),M=34*o;for(let C=0;C<3;C++){let F=C===0?h.tilt:C===1?h.invertY:h.autoFire;Qn(Zl[C],s/2-x/2,l.mStartY+l.mStartH+14*o+C*(M+8*o),x,M,bu[C]+(F?":  ON":":  OFF"),0,1,!0)}}Qn("home",12*o,u-48*o,108*o,36*o,"\u25C0 MENU",0,1,!0),jn("mute",s-10*o-l.tb,n.muted?"muted":"mute")}function ki(n){e.globalAlpha=.66,ze("#02040a"),e.fillRect(0,0,s,u),xt(J.h1,"PAUSED",s/2,u*.27,.5,1),n.sector!==N&&(N=n.sector,ne="SECTOR "+(n.sector||1)+(n.sectorName?"  \xB7  "+n.sectorName:"")),xt(J.sub,ne,s/2,u*.27+30*o,.5,1);let h=230*o,v=u*.27+56*o;Qn("resume",s/2-h/2,v,h,50*o,"RESUME",1,1,!0),Qn("home",s/2-h/2,v+62*o,h,40*o,"\u25C0 MENU",0,1,!0),jn("mute",s-10*o-l.tb,n.muted?"muted":"mute")}function Ii(n){let h=n.over||n,v=n.t||0,S=I.screenAge,x=oi(S/.5,0,1),M=1-(1-x)*(1-x)*(1-x),C=(1-M)*16*o;e.globalAlpha=.64*M,ze("#02030a"),e.fillRect(0,0,s,u);let F=Math.max(42*o,u*.14);xt(J.h2red,"SHIP DESTROYED",s/2,F+C,.5,M),h.score!==Mn&&(Mn=h.score,Gt=as(h.score)),xt(J.big,Gt,s/2,F+44*o+C,.5,M),h.newBest?xt(J.newBest,"NEW BEST!",s/2,F+82*o+C,.5,M*(.65+.35*Math.sin(v*6))):(h.best!==Ut&&(Ut=h.best,on="BEST  "+as(h.best)),xt(J.best,on,s/2,F+82*o+C,.5,M*.95));let ge=104*o,Ee=48*o,$e=10*o,it=F+102*o+C,yt=Co;for(let bn=0;bn<3;bn++){let Wi=s/2-(3*ge+2*$e)/2+bn*(ge+$e);Wt(He(yt[bn],ge,Ee,kn,yt[bn]),Wi,it,M);let _o=bn===0?h.sector||n.sector||1:bn===1?h.kills!=null?h.kills:n.kills||0:n.credits||0;xt(J.tileV,Jr(_o),Wi+ge/2,it+31*o,.5,M)}let wt=180*o,Qt=48*o,_n=14*o,Sn=Math.min(u-Qt-14*o,it+Ee+22*o),Yn=S>.7,gi=M*(Yn?1:.55);Qn("retry",s/2-wt-_n/2,Sn,wt,Qt,"RETRY",1,gi,Yn),Qn("home",s/2+_n/2,Sn,wt,Qt,"\u25C0 MENU",0,gi,Yn)}let Co=["SECTOR","KILLS","CREDITS"];function hi(n){let h=I.screenAge,v=oi(h/.3,0,1);e.globalAlpha=.6*v,ze("#02040c"),e.fillRect(0,0,s,u),xt(J.eyebrow,"HYPERSPACE JUMP COMPLETE",s/2,l.upY0,.5,v),xt(J.h2,"CHOOSE AN UPGRADE",s/2,l.upY0+24*o,.5,v);let S=n.upgrade&&n.upgrade.offers,x=S?Math.min(3,S.length):0;if(!x)return;let M=16*o,C=Math.min(232*o,(s-40*o-M*(x-1))/x),F=Math.min(214*o,u-l.upCardY-34*o),ge=x*C+(x-1)*M,Ee=s/2-ge/2,$e=h>.55;for(let it=0;it<x;it++){let yt=S[it],wt=pn[it];(wt.id!==yt.id||wt.name!==yt.name||wt.desc!==yt.desc||wt.color!==yt.color||wt.level!==(yt.level|0)||wt.maxLevel!==(yt.maxLevel|0)||wt.w!==C||wt.h!==F||wt.gen!==g)&&(wt.id=yt.id,wt.name=yt.name,wt.desc=yt.desc,wt.color=yt.color,wt.level=yt.level|0,wt.maxLevel=yt.maxLevel|0,wt.w=C,wt.h=F,wt.gen=g,wt.s=ut(C,F),i(wt.s.g,C,F,yt));let Qt=oi((h-.06-it*.08)/.35,0,1),_n=1-(1-Qt)*(1-Qt)*(1-Qt),Sn=Ee+it*(C+M),Yn=l.upCardY+(1-_n)*22*o,gi=p[Tu[it]]>0||I.focus===it;gi&&Ao(ii,Sn+C/2,Yn+F/2,F*1.5,.35*_n),Wt(wt.s,Sn,Yn,_n),gi&&(e.globalAlpha=_n,U(2.2*o),je("#ffffff"),e.beginPath(),e.roundRect?e.roundRect(Sn-2*o,Yn-2*o,C+4*o,F+4*o,16*o):e.rect(Sn-2*o,Yn-2*o,C+4*o,F+4*o),e.stroke()),$e&&Ke(Tu[it],Sn,Yn,C,F)}xt(J.label,"TAP A CARD TO INSTALL",s/2,Math.min(u-12*o,l.upCardY+F+18*o),.5,$e?.85:.4)}function _r(n,h){Nt(n,h),_(n),Be(n,h),On(n),St(n),Rt(n,h),Go(n,h),ye(n),pi(n,h),jn("cam",l.camX,"cam"),jn("mute",l.muteX,n.muted?"muted":"mute"),jn("pause",l.pauseX,"pause"),Nn(n,h),rn(n,h),Tn(n)}function go(n){let h=n.t||0,v=n.mode||"menu";if(v!==Pt){let S=Pt;Pt=v,qt=h,Su[v]&&(S===""||S==="menu"||S==="over")&&(nn=h),v==="upgrade"&&(I.focus=-1)}I.mode=Pt,I.screenAge=h-qt}function mi(n){let h=performance.now();m++,go(n),Ct=0,e.setTransform(d,0,0,d,0,0),e.clearRect(0,0,s,u),Je();let v=n.t||0,S=Pt;S==="menu"?Vi(n):S==="paused"?(_r(n,v),Ct=0,ki(n)):S==="over"?Ii(n):S==="upgrade"?hi(n):_r(n,v),n.transition&&Zn(n);let x=An(n);Su[S]&&Tt(n,x+8*o),e.globalAlpha=1;let M=performance.now()-h;I.drawMs=I.drawMs?I.drawMs*.95+M*.05:M}return I}var Sg={fire:1,boost:1,brake:1},Tg={missile:1,jump:1,cam:1,pause:1},bg={space:1,surface:1,transition:1},Uu=["upgrade0","upgrade1","upgrade2"],Rg={Space:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Tab:1},yg={invertY:!1,tilt:!1,autoFire:!1},wg=600,Ag=.08,Cg=.35,Pg=.15,Lg=.35,Ig=.06,Dg=.3,Ng=7,Ug=12,Hg=Math.PI/180,fs=(t,e,a)=>t<e?e:t>a?a:t;function ec(t,e,a){if(t<=e)return 0;let c=Math.min(1,(t-e)/(1-e));return(1-a)*c+a*c*c*c}var Hu=()=>(typeof performance<"u"?performance.now():Date.now())||1;function Ou(t,e,a){let c={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1,cam:!1,pause:!1,taps:[]},f=e&&e.pressed?e.pressed:null,r=typeof window<"u"?window:null,s=typeof document<"u"?document:null,u=typeof navigator<"u"?navigator:null,d=[];for(let i=0;i<12;i++)d.push({pid:-1,id:"",kind:0,sx:0,sy:0});let o={fire:0,boost:0,brake:0},m={missile:0,jump:0,cam:0,pause:0},g=[],l={ox:0,oy:0,x:0,y:0,radius:60},P=-1,p=Object.create(null),I={fire:!1,boost:!1,brake:!1},H=0,J=0,G=!1,ve=0,Pe=0,gt=0,Ve=new Uint8Array(20),ut={fire:!1,boost:!1,brake:!1},He=!1,kt=!1,Lt=0,Ue=0,xt=0,ot=4.9,Ie=!1,be=!1,rt=0,se=0,Te=()=>t.settings||yg,Je=()=>e&&e.mode||"",ze=()=>e&&e.W||(r?r.innerWidth:800),je=()=>e&&e.H||(r?r.innerHeight:400),U=i=>!(e&&e.screenAge<i);function et(i,E){if(f&&f[i]!==void 0){let L=f[i]+E;f[i]=L>0?L:0}}function st(i){m[i]=Hu()}function Ct(i,E){let L=m[i];return L?(m[i]=0,E-L<wg):!1}function Ke(i){for(let E=0;E<g.length;E++)if(g[E]===i)return;g.length<16&&g.push(i)}function pt(i){e&&(e.focus=i)}function un(i){let E=e&&e.focus>=0?e.focus:-1;pt(E<0?i>0?0:2:fs(E+i,0,2))}function zt(){let i=e&&e.focus>=0?e.focus:-1;i<0?pt(1):Ke(Uu[i])}function Ht(){let i=Je();i==="menu"?Ke("start"):i==="over"?U(.7)&&Ke("retry"):i==="paused"?Ke("resume"):i==="upgrade"&&U(.55)&&zt()}function Bt(){if(a&&a.getBoundingClientRect){let i=a.getBoundingClientRect();rt=i.left||0,se=i.top||0}}function bt(i){try{a.setPointerCapture&&a.setPointerCapture(i.pointerId)}catch{}}function Vt(i){if(i.cancelable&&i.preventDefault(),i.pointerType==="mouse"&&i.button!==0)return;Bt(),at();let E=i.clientX-rt,L=i.clientY-se,k=e&&e.hit?e.hit(E,L):null;if(k){let Z=null;for(let te=0;te<d.length;te++)if(d[te].pid===-1){Z=d[te];break}if(!Z)return;Z.pid=i.pointerId,Z.id=k,Z.sx=E,Z.sy=L,Sg[k]?(Z.kind=1,o[k]++):Tg[k]?(Z.kind=2,st(k)):Z.kind=3,et(k,1),bt(i);return}P<0&&bg[Je()]&&E<ze()*.45&&(P=i.pointerId,l.radius=Math.min(70,je()*.16),l.ox=l.x=E,l.oy=l.y=L,bt(i))}function Mt(i){if(i.pointerId!==P)return;let E=i.clientX-rt,L=i.clientY-se;l.x=E,l.y=L;let k=E-l.ox,Z=L-l.oy,te=Math.sqrt(k*k+Z*Z),b=l.radius*1.15;if(te>b){let D=(te-b)/te;l.ox+=k*D,l.oy+=Z*D}}function X(i,E){let L=i.pointerId;if(L===P){P=-1;return}for(let k=0;k<d.length;k++){let Z=d[k];if(Z.pid===L){if(et(Z.id,-1),Z.kind===1)o[Z.id]=Math.max(0,o[Z.id]-1);else if(Z.kind===3&&E){let te=i.clientX-rt,b=i.clientY-se,D=te-Z.sx,W=b-Z.sy;(e&&e.hit&&e.hit(te,b)===Z.id||D*D+W*W<400)&&Ke(Z.id)}Z.pid=-1,Z.id="",Z.kind=0}}}let Q=i=>X(i,!0),Me=i=>X(i,!1);function me(i,E){I[i]!==E&&(I[i]=E,et(i,E?1:-1))}function Ne(){me("fire",!!p.Space),me("boost",!!(p.ShiftLeft||p.ShiftRight)),me("brake",!!p.KeyX)}function lt(i){if(i.ctrlKey||i.metaKey||i.altKey)return;let E=i.code;Rg[E]&&i.cancelable&&i.preventDefault();let L=!p[E]&&!i.repeat;if(p[E]=!0,L){let k=Je();switch(E){case"KeyE":st("missile"),et("missile",1);break;case"KeyQ":st("jump"),et("jump",1);break;case"KeyC":st("cam"),et("cam",1);break;case"KeyP":case"Escape":st("pause");break;case"Enter":case"NumpadEnter":Ht();break;case"KeyM":Ke("mute");break;case"Digit1":case"Digit2":case"Digit3":case"Numpad1":case"Numpad2":case"Numpad3":k==="upgrade"&&U(.55)&&Ke(Uu[E.charCodeAt(E.length-1)-49]);break;case"ArrowLeft":case"KeyA":k==="upgrade"&&un(-1);break;case"ArrowRight":case"KeyD":k==="upgrade"&&un(1);break}}Ne()}function tt(i){let E=i.code;p[E]&&(p[E]=!1,E==="KeyE"?et("missile",-1):E==="KeyQ"?et("jump",-1):E==="KeyC"&&et("cam",-1),Ne())}function y(i,E,L){if(E===0){let te=Ug*L;return Math.abs(i)<=te?0:i-(i>0?te:-te)}i*E<0&&(i=0);let k=Ng*L,Z=E-i;return Math.abs(Z)<=k?E:i+(Z>0?k:-k)}function T(){if(!u||!u.getGamepads)return!1;let i=u.getGamepads();if(i){for(let E=0;E<i.length;E++)if(i[E]&&i[E].connected!==!1)return!0}return!1}let R=(i,E)=>{let L=i[E];return!!L&&(L.pressed||L.value>.5)};function B(i,E){ut[i]!==E&&(ut[i]=E,et(i,E?1:-1))}let $=["jump","missile","","cam","","missile","","","","pause"];function Re(i){let E=Je();if(E==="menu"||E==="over"||E==="paused"||E==="upgrade"){i===0||i===9?E==="paused"&&i===9?st("pause"):Ht():E==="upgrade"&&(i===14||i===15)&&un(i===14?-1:1);return}let L=$[i];L&&(st(L),et(L,1))}function qe(i){let E=i<$.length?$[i]:"";E&&f&&f[E]>0&&et(E,-1)}function ht(){if(ve=0,Pe=0,!G||!u||!u.getGamepads)return;let i=u.getGamepads(),E=null;if(i){for(let W=0;W<i.length;W++)if(i[W]&&i[W].connected!==!1){E=i[W];break}}if(!E){B("fire",!1),B("boost",!1),B("brake",!1);return}let L=E.buttons||[],k=E.axes||[],Z=k.length>0?k[0]:0,te=k.length>1?k[1]:0;R(L,14)?Z=-1:R(L,15)&&(Z=1),R(L,12)?te=-1:R(L,13)&&(te=1);let b=Math.sqrt(Z*Z+te*te);if(b>0){let W=ec(Math.min(1,b),Pg,Lg)/b;ve=Z*W,Pe=-te*W}let D=Math.min(L.length,Ve.length);for(let W=0;W<D;W++){let A=R(L,W)?1:0,le=Ve[W];Ve[W]=A,A&&!le?Re(W):!A&&le&&qe(W)}Je()==="upgrade"&&Math.abs(Z)>.6&&Math.abs(gt)<=.6&&un(Z>0?1:-1),gt=Z,B("fire",R(L,7)),B("boost",R(L,4)),B("brake",R(L,2)||R(L,6))}function vt(i){let E=i.accelerationIncludingGravity;if(!E||E.x==null)return;let L=typeof screen<"u"?screen.orientation:null,k=(L&&L.angle||r&&r.orientation||0)*Hg,Z=Math.cos(k),te=Math.sin(k),b=E.x*Z-E.y*te,D=E.z||0;kt?(Lt+=(b-Lt)*.35,Ue+=(D-Ue)*.35):(Lt=b,Ue=D,kt=!0),Ie&&(Ie=!1,xt=fs(Lt,-3,3),ot=Ue)}function Ze(i){i===He||!r||(He=i,i?r.addEventListener("devicemotion",vt):(r.removeEventListener("devicemotion",vt),kt=!1))}function at(){if(be||!Te().tilt)return;let i=typeof DeviceMotionEvent<"u"?DeviceMotionEvent:null;i&&typeof i.requestPermission=="function"&&(be=!0,i.requestPermission().catch(()=>{}))}function Le(){kt?(xt=fs(Lt,-3,3),ot=Ue):Ie=!0}function O(){for(let i=0;i<d.length;i++){let E=d[i];E.pid=-1,E.id="",E.kind=0}o.fire=o.boost=o.brake=0,P=-1;for(let i in p)p[i]=!1;if(I.fire=I.boost=I.brake=!1,ut.fire=ut.boost=ut.brake=!1,H=J=0,f)for(let i in f)f[i]=0}function Jt(){O(),m.missile=m.jump=m.cam=m.pause=0,g.length=0,c.taps.length=0,c.steerX=c.steerY=0,c.fire=c.boost=c.brake=c.missile=c.jump=c.cam=c.pause=!1}function Kt(){let i=Hu(),E=Te();Ze(!!E.tilt),ht();let L=0,k=0,Z=t.time&&t.time.dt>0?Math.min(t.time.dt,.1):1/60,te=(p.ArrowRight||p.KeyD?1:0)-(p.ArrowLeft||p.KeyA?1:0),b=(p.ArrowUp||p.KeyW?1:0)-(p.ArrowDown||p.KeyS?1:0);if(H=y(H,te,Z),J=y(J,b,Z),P>=0){let W=l.radius>0?l.radius:60,A=(l.x-l.ox)/W,le=-(l.y-l.oy)/W,de=Math.sqrt(A*A+le*le);if(de>1e-6){let Ce=ec(Math.min(1,de),Ag,Cg)/de;L=A*Ce,k=le*Ce}}else if(H!==0||J!==0)L=H,k=J;else if(ve!==0||Pe!==0)L=ve,k=Pe;else if(E.tilt&&kt){let W=-(Lt-xt)/4.1202,A=-(Ue-ot)/(9.81*.35),le=Math.sqrt(W*W+A*A);if(le>1e-6){let de=ec(Math.min(1,le),Ig,Dg)/le;L=W*de,k=A*de}}E.invertY&&(k=-k),c.steerX=fs(L,-1,1),c.steerY=fs(k,-1,1),c.fire=o.fire>0||I.fire||ut.fire,c.boost=o.boost>0||I.boost||ut.boost,c.brake=o.brake>0||I.brake||ut.brake,c.missile=Ct("missile",i),c.jump=Ct("jump",i),c.cam=Ct("cam",i),c.pause=Ct("pause",i);let D=c.taps;D.length=0;for(let W=0;W<g.length;W++)D.push(g[W]);return g.length=0,c}let En=()=>O(),gn=()=>{s&&s.hidden&&O()},kn=()=>{G=!0},qn=()=>{G=T()},Pn=i=>{i.cancelable&&i.preventDefault()};a&&(a.style&&(a.style.touchAction="none"),a.addEventListener("pointerdown",Vt,{passive:!1}),a.addEventListener("pointermove",Mt),a.addEventListener("pointerup",Q),a.addEventListener("pointercancel",Me),a.addEventListener("contextmenu",Pn)),r&&(r.addEventListener("keydown",lt),r.addEventListener("keyup",tt),r.addEventListener("blur",En),r.addEventListener("resize",Bt),r.addEventListener("gamepadconnected",kn),r.addEventListener("gamepaddisconnected",qn)),s&&s.addEventListener("visibilitychange",gn),G=T(),Bt();function Ln(){Ze(!1),a&&(a.removeEventListener("pointerdown",Vt),a.removeEventListener("pointermove",Mt),a.removeEventListener("pointerup",Q),a.removeEventListener("pointercancel",Me),a.removeEventListener("contextmenu",Pn)),r&&(r.removeEventListener("keydown",lt),r.removeEventListener("keyup",tt),r.removeEventListener("blur",En),r.removeEventListener("resize",Bt),r.removeEventListener("gamepadconnected",kn),r.removeEventListener("gamepaddisconnected",qn)),s&&s.removeEventListener("visibilitychange",gn)}return{read:Kt,calibrateTilt:Le,reset:Jt,dispose:Ln,get joystick(){return P>=0?l:null}}}function Fu(t,e){let a=t.camera,c=new Y,f=new Y,r=new Y,s=new Y,u=new Y,d=new Y(0,1,0),o=new Rn,m=!0,g=66,l=0,P=!1,p=1;function I(H){H!==P&&(P=H,e&&(H?a.add(e.group):a.remove(e.group)),t.player&&t.player.setVisible&&t.player.setVisible(!H))}return{snap(){m=!0},setAspect(H){p=H},get cockpit(){return P},update(H,J){let G=t.player;if(!G)return;G.forward(s),G.up(u);let ve=t.settings.cameraMode==="cockpit"&&J!=="menu"&&J!=="over"&&G.alive!==!1;if(I(ve),J==="menu")l+=H*.1,a.position.set(G.position.x+Math.cos(l)*15,G.position.y+4+Math.sin(l*.7)*2,G.position.z+Math.sin(l)*15),a.up.set(0,1,0),a.lookAt(G.position.x-s.x*6,G.position.y+1,G.position.z-s.z*6);else if(P)c.set(0,.62,-.9).applyQuaternion(G.quaternion),a.position.copy(G.position).add(c),a.quaternion.copy(G.quaternion),G.object&&G.object.userData&&G.object.userData.bank&&a.rotateZ(G.object.userData.bank*.6);else{let Ve=G.mode==="hover",ut=(Ve?14:12.5)+(G.boosting?4:0)+Ft((G.speed||0)/150,0,1)*2;if(f.set(0,Ve?4.4:3.4,ut).applyQuaternion(G.quaternion),Ve&&(f.y=Math.max(f.y,3.6)),m?c.copy(f):c.lerp(f,1-Math.exp(-H*(Ve?6:7))),a.position.copy(G.position).add(c),Ve&&t.world&&t.world.heightAt){let He=t.world.heightAt(a.position.x,a.position.z)+2.5;a.position.y<He&&(a.position.y=He)}Ve?d.set(0,1,0):(d.lerp(u,m?1:1-Math.exp(-H*3)),d.lengthSq()<1e-6&&d.set(0,1,0),d.normalize()),r.copy(G.position).addScaledVector(s,24).addScaledVector(u,1.8),a.up.copy(d),a.lookAt(r)}let Pe=(P?74:66)+(G.boosting?9:0)+Ft(((G.speed||70)-70)/80,-.5,1)*4;p<1&&(Pe=Math.min(100,Pe/Math.max(.55,p)*.75)),g=m?Pe:Si(g,Pe,4,H),Math.abs(a.fov-g)>.05&&(a.fov=g,a.updateProjectionMatrix());let gt=t.fx;gt&&gt.shakeOffset&&(a.position.add(gt.shakeOffset),gt.shakeRoll&&a.rotateZ(gt.shakeRoll)),m=!1}}}Vc("landscape");var ku=new URLSearchParams(location.search),$s=1/60,Bu="fr_best",Gu="fr_settings";function Og(){let t={invertY:!1,tilt:!1,autoFire:!0,cameraMode:"chase"};try{return Object.assign(t,JSON.parse(Fa.get(Gu,"{}")))}catch{return t}}async function Fg(){let t=(window.devicePixelRatio||1)>=2&&matchMedia("(pointer: coarse)").matches,e=new kc({antialias:!t,reversedDepthBuffer:!0,trackTimestamp:!0,forceWebGL:ku.has("webgl")});e.toneMapping=wa,e.setClearColor(66056),document.getElementById("app").appendChild(e.domElement),await e.init();let a=e.backend&&e.backend.isWebGPUBackend?"WebGPU":"WebGL2";console.log("Frontier renderer backend: "+a);let c=Xc(e),f=[2,1.75,1.5,1.25,1,.85,.7],r=0;for(;r<f.length-1&&f[r]>Math.min(window.devicePixelRatio||1,t?1.5:2);)r++;let s=new Cc,u=new ml(66,1,.3,3e4);s.add(u);let d=new Bc(e),m=Oc(s,u).getTextureNode("output"),g=Gc(m,.8,.45,.62);t&&(g.setResolutionScale(.25),g._nMips=2),d.outputNode=m.add(g);let l=Og(),P=jc(),p={THREE:Do,renderer:e,scene:s,camera:u,isPhone:t,settings:l,time:{now:0,dt:$s},rng:Vn(1),events:P,audio:null,fx:null,world:null,phase:"space",player:null,weapons:null,enemies:null,pickups:null,director:null,difficulty:0,stats:{score:0,credits:0,kills:0}};p.audio=ef(p),p.fx=sf(p),p.weapons=uf(p),p.enemies=Tf(p),p.pickups=yf(p),p.player=Xf(p),p.director=eu(p);let{player:I,director:H,audio:J,fx:G}=p,ve=Kc(),Pe=Fu(p,ve),gt=document.getElementById("hud"),Ve=Nu(gt),ut=Ou(p,Ve,gt),He=1,kt=1;function Lt(){He=window.innerWidth,kt=window.innerHeight,e.setPixelRatio(f[r]),e.setSize(He,kt),u.aspect=He/kt,u.updateProjectionMatrix(),Pe.setAspect(He/kt),Ve.resize(He,kt,Math.min(window.devicePixelRatio||1,2))}window.addEventListener("resize",Lt),Lt();let Ue="menu",xt="play",ot=0,Ie=+Fa.get(Bu,0)||0,be=!1,rt=null,se=null,Te=null,Je=0,ze=0,je=!1,U=null,et=null,st=null,Ct=[],Ke=[],pt=ku.has("god"),un=new Y,zt=new Rn;function Ht(z){z&&!z.group.parent&&s.add(z.group),p.world=z}function Bt(z){z&&z.group.parent&&z.group.parent.remove(z.group)}function bt(){se&&(Bt(se),se.dispose(),se=null),rt&&(Bt(rt),rt.dispose(),rt=null),p.world=null}function Vt(){p.enemies.clear(),p.weapons.clear(),p.pickups.clear(),G.clear()}function Mt(z){bt(),Je=z,Te=H.planSector(z),p.difficulty=Te.difficulty!=null?Te.difficulty:z*.6,rt=uu(p,Te),Ht(rt),p.phase="space"}function X(){let z=p.phase==="surface"&&se?se.envId:Te&&Te.envId;return z&&Ko[z]?Ko[z].name:""}function Q(){ze=Math.random()*2147483647|0,p.rng=Vn(ze),H.startRun(ze)}function Me(){Q(),Vt(),Mt(0),I.reset(),I.setMode("space"),I.placeAt(rt.spawn.position,rt.spawn.forward),Ue="menu",ot=0,je=!1,J.ambience(null)}function me(){J.init(),(je||!rt)&&(Q(),Vt(),Mt(0)),je=!0,p.stats.score=0,p.stats.credits=0,p.stats.kills=0,be=!1,I.reset(),I.setMode("space"),I.placeAt(rt.spawn.position,rt.spawn.forward),H.enterPhase("space",rt),Ue="play",ot=0,U=null,et=null,Ct.length=0,Ke.length=0,ut.reset(),ut.calibrateTilt(),Pe.snap(),Ne(Te.name,"SECTOR "+(Je+1)),J.ambience(null)}function Ne(z,K){st={text:z,sub:K,life:3.2}}function lt(z,K){Ct.length>=4&&Ct.shift(),Ct.push({text:z,color:K||"#ffffff",life:2.6})}function tt(){Fa.set(Gu,JSON.stringify(l))}function y(z){U||(U={kind:z,t:0,dur:z==="jump"?2.4:1.8,swapped:!1},Ue="transition",J.play(z==="jump"?"warp":"reentry"),z!=="jump"&&G.shake(.5))}function T(){if(U.kind==="down")Vt(),Bt(rt),se||(se=Mu(p,Object.assign({},Te,{envId:rt.planet.envId}))),Ht(se),p.phase="surface",p.difficulty=(Te.difficulty!=null?Te.difficulty:Je*.6)+.2,I.setMode("hover"),I.placeAt(se.spawn.position,se.spawn.forward),H.enterPhase("surface",se),J.ambience(se.envId),Pe.snap();else if(U.kind==="up"){Vt(),Bt(se),Ht(rt),p.phase="space",p.difficulty=Te.difficulty!=null?Te.difficulty:Je*.6;let z=rt.planet,K=new Y().subVectors(rt.spawn.position,z.position).normalize();I.setMode("space"),I.placeAt(K.clone().multiplyScalar(z.radius*1.25).add(z.position),K),H.enterPhase("space",rt),J.ambience(null),Pe.snap()}}function R(z){U.t+=z;let K=U.t/U.dur;U.kind==="jump"?G.hyperspace(Ft(K*1.25,0,1)):G.reentry(K<.55?K/.55:Math.max(0,1-(K-.55)/.45)),!U.swapped&&K>=.55&&U.kind!=="jump"&&(U.swapped=!0,T()),K>=1&&(U.kind==="jump"?(G.hyperspace(0),et=(H.upgradeOffers?H.upgradeOffers():[]).map(ke=>{let Oe=Ds.find(We=>We.id===ke)||{id:ke,name:ke,desc:"",color:"#ffd25a"};return{id:Oe.id,name:Oe.name,desc:Oe.desc,color:Oe.color,level:I.upgrades&&I.upgrades[Oe.id]||0}}),U=null,et.length?(Ue="upgrade",ot=0):$()):(G.reentry(0),U=null,Ue="play",Ne(p.phase==="surface"?X()||"SURFACE":"ORBIT",p.phase==="surface"?Te.planetName||"":Te.name||"")))}function B(z){!et||!et[z]||(I.applyUpgrade(et[z].id),J.play("upgrade"),lt(et[z].name+" installed",et[z].color),et=null,$())}function $(){Vt(),Mt(Je+1),I.setMode("space"),I.placeAt(rt.spawn.position,rt.spawn.forward),H.enterPhase("space",rt),Ue="play",ot=0,Pe.snap(),Ne(Te.name,"SECTOR "+(Je+1))}P.on("enemyKilled",z=>{p.stats.kills++,p.stats.score+=z.score||0,p.stats.credits+=z.credits||0}),P.on("obstacleDestroyed",z=>{p.stats.score+=Math.round(5+(z.size||1))}),P.on("pickupCollected",z=>{p.stats.score+=20,z.label&&lt(z.label,z.color)}),P.on("notice",z=>lt(z.text,z.color)),P.on("banner",z=>Ne(z.text,z.sub)),P.on("playerHit",z=>{if(z.dir){let K=un.copy(z.dir).applyQuaternion(zt.copy(u.quaternion).invert());Ke.length>=6&&Ke.shift(),Ke.push({angle:Math.atan2(K.x,K.y),alpha:1})}G.shake(Math.min(.8,.15+(z.amount||0)*.02))}),P.on("playerDied",()=>{if(Ue!=="play")return;Ue="dying",ot=0,J.engine(!1,0,!1);let z=Math.round(p.stats.score);z>Ie&&(Ie=z,be=!0,Fa.set(Bu,Ie))}),P.on("enterAtmosphere",()=>{Ue==="play"&&p.phase==="space"&&y("down")}),P.on("exitAtmosphere",()=>{Ue==="play"&&p.phase==="surface"&&y("up")}),P.on("jumpGate",()=>{Ue==="play"&&p.phase==="space"&&y("jump")});let Re=I.damage.bind(I);I.damage=(...z)=>pt?void 0:Re(...z);function qe(z){switch(z){case"start":case"retry":J.play("click"),me();break;case"home":J.play("click"),Wc();break;case"resume":Ue=xt,J.init(),ut.calibrateTilt();break;case"mute":J.toggleMute();break;case"toggleTilt":l.tilt=!l.tilt,tt(),ut.calibrateTilt();break;case"toggleInvert":l.invertY=!l.invertY,tt();break;case"toggleAutoFire":l.autoFire=!l.autoFire,tt();break;case"upgrade0":B(0);break;case"upgrade1":B(1);break;case"upgrade2":B(2);break;case"pause":vt();break;case"cam":ht();break}}function ht(){l.cameraMode=l.cameraMode==="chase"?"cockpit":"chase",tt(),Pe.snap()}function vt(){(Ue==="play"||Ue==="transition")&&(xt=Ue,Ue="paused",J.engine(!1,0,!1),J.suspend())}window.onAppPause=vt,document.addEventListener("visibilitychange",()=>{document.hidden&&vt()});let Ze=()=>{Ue!=="paused"&&J.init()};gt.addEventListener("pointerdown",Ze,{capture:!0}),window.addEventListener("keydown",Ze,{capture:!0});function at(z){p.time.dt=z,p.time.now+=z,ot+=z;let K=ut.read();if(K.taps)for(let ie=0;ie<K.taps.length;ie++)qe(K.taps[ie]);K.pause&&(Ue==="paused"?qe("resume"):vt()),K.cam&&(Ue==="play"||Ue==="transition")&&ht(),Ue==="play"?(I.update(z,K,p),p.enemies.update(z,p),p.weapons.update(z,p),p.pickups.update(z,p),p.world&&p.world.update(z,p),H.update(z,p),J.engine(!0,I.throttle01!=null?I.throttle01:.5,!!I.boosting)):Ue==="dying"?(p.enemies.update(z,p),p.weapons.update(z,p),p.world&&p.world.update(z,p),ot>1.8&&(Ue="over",ot=0)):Ue==="transition"?(p.world&&p.world.update(z,p),R(z)):(Ue==="menu"||Ue==="upgrade"||Ue==="over")&&p.world&&p.world.update(z,p),Ue!=="paused"&&G.update(z,p),st&&(st.life-=z,st.life<=0&&(st=null));for(let ie=Ct.length-1;ie>=0;ie--)Ct[ie].life-=z,Ct[ie].life<=0&&Ct.splice(ie,1);for(let ie=Ke.length-1;ie>=0;ie--)Ke[ie].alpha-=z*.9,Ke[ie].alpha<=0&&Ke.splice(ie,1)}let Le={mode:"menu",t:0,fps:0,backend:a,quality:1,perfLines:[],hull:0,maxHull:1,shield:0,maxShield:1,energy:0,missiles:0,maxMissiles:0,weaponName:"",speed:0,altitude:null,score:0,best:0,credits:0,kills:0,sector:1,sectorName:"",envName:"",objective:{text:"",progress:0},hint:"",aim:{x:0,y:0},targets:[],lock:null,radar:{range:1200,blips:[]},damageDirs:Ke,notices:[],banner:null,warnings:[],transition:null,joystick:null,settings:l,muted:!1,showControls:{brake:!0,jump:!1},upgrade:null,over:null},O=[],Jt=[],Kt=[],En={progress:0,x:0,y:0},gn={alpha:0,text:""},kn={text:"",sub:"",alpha:0},qn={offers:null},Pn={score:0,best:0,newBest:!1,sector:1,kills:0},Ln=new Y,i=new Y,E=new Y,L=new Rn,k={x:0,y:0,behind:!1};function Z(z,K){return Ln.copy(z).project(u),K.behind=Ln.z>1,K.x=(Ln.x+1)/2*He,K.y=(1-Ln.y)/2*kt,K.behind&&(K.x=He-K.x,K.y=kt-K.y),K}function te(z,K,ie){E.subVectors(z,I.position).applyQuaternion(L);let ke=E.x/ie,Oe=-E.z/ie,We=Math.hypot(ke,Oe);We>1&&(ke/=We,Oe/=We);let ce=Jt[Le.radar.blips.length];ce||(ce={x:0,y:0,kind:""},Jt.push(ce)),ce.x=ke,ce.y=Oe,ce.kind=K,Le.radar.blips.push(ce)}let b=()=>Math.tan(hl.degToRad(u.fov/2)),D=0;function W(){let z=Ue==="play"||Ue==="dying"||Ue==="transition";Le.mode=Ue==="play"||Ue==="dying"?p.phase:Ue,Le.t=p.time.now,Le.fps=D,Le.quality=f[r],Le.perfLines=qc(c.stats),Le.hull=Math.max(0,I.hull||0),Le.maxHull=I.maxHull||1,Le.shield=Math.max(0,I.shield||0),Le.maxShield=I.maxShield||1,Le.energy=I.energy||0,Le.missiles=I.missiles||0,Le.maxMissiles=I.maxMissiles||0,Le.weaponName=I.weaponName||"",Le.speed=I.speed||0,Le.altitude=p.phase==="surface"&&p.world?Math.round(I.position.y):null,Le.score=Math.round(p.stats.score),Le.best=Ie,Le.credits=p.stats.credits,Le.kills=p.stats.kills,Le.sector=Je+1,Le.sectorName=Te?Te.name:"",Le.envName=X();let K=H.objective||null;if(Le.objective.text=K?K.text:"",Le.objective.progress=K&&K.progress||0,Le.hint=H.hint||"",Le.muted=J.muted,Le.joystick=ut.joystick||null,Le.showControls.brake=p.phase==="space",Le.showControls.jump=p.phase==="surface",Le.targets.length=0,Le.radar.blips.length=0,Le.lock=null,z&&I){I.forward(i),Z(E.copy(I.position).addScaledVector(i,300),k),Le.aim.x=k.x,Le.aim.y=k.y;let ie=p.phase==="surface"?700:1300;if(Le.radar.range=ie,p.phase==="surface"){let ce=Math.atan2(-i.x,-i.z);L.setFromAxisAngle(E.set(0,1,0),-ce)}else L.copy(I.quaternion).invert();let ke=b(),Oe=p.enemies.list||[];for(let ce=0;ce<Oe.length;ce++){let N=Oe[ce];if(!N.alive&&N.alive!==void 0)continue;let ne=N.position.distanceTo(I.position);if(te(N.position,N.isObjective?"objective":"enemy",ie),ne>2600||Le.targets.length>=18)continue;Z(N.position,k);let pe=O[Le.targets.length];pe||(pe={},O.push(pe)),pe.x=k.x,pe.y=k.y,pe.dist=ne,pe.onScreen=!k.behind&&k.x>0&&k.x<He&&k.y>0&&k.y<kt,pe.size=Ft((N.radius||3)/Math.max(1,ne*ke)*kt*.5,9,140),pe.hpFrac=N.maxHp?Ft(N.hp/N.maxHp,0,1):1,pe.locked=I.lockTarget===N,pe.isObjective=!!N.isObjective,pe.angle=Math.atan2(k.y-kt/2,k.x-He/2),Le.targets.push(pe)}let We=p.pickups.list||[];for(let ce=0;ce<We.length&&Le.radar.blips.length<40;ce++)te(We[ce].position,We[ce].kind==="core"?"objective":"pickup",ie);p.phase==="space"&&rt&&(te(rt.planet.position,"planet",ie),rt.jumpGatePosition&&te(rt.jumpGatePosition,"gate",ie)),I.lockTarget&&I.lockTarget.position&&(Z(I.lockTarget.position,k),En.progress=I.lockProgress||0,En.x=k.x,En.y=k.y,Le.lock=En)}Kt.length=0;for(let ie=0;ie<Ct.length;ie++){let ke=Ct[ie];ke.alpha=Math.min(1,ke.life*1.5),Kt.push(ke)}if(Le.notices=Kt,st?(kn.text=st.text,kn.sub=st.sub,kn.alpha=Math.min(1,st.life*1.4,(3.2-st.life)*3),Le.banner=kn):Le.banner=null,Le.warnings.length=0,z&&(I.hull/(I.maxHull||1)<.3&&Le.warnings.push("HULL CRITICAL"),p.world&&p.world.bounds&&p.phase==="space"&&I.position.distanceTo(p.world.bounds.center)>p.world.bounds.radius*.92&&Le.warnings.push("LEAVING COMBAT ZONE"),p.world&&p.world.hazardAt&&p.world.hazardAt(I.position)&&Le.warnings.push("HAZARD")),U){let ie=U.t/U.dur;gn.alpha=U.kind==="jump"?ka(.6,1,ie):Ft(1-Math.abs(ie-.55)/.32,0,1),gn.text=U.kind==="down"?"ENTERING ATMOSPHERE":U.kind==="up"?"RETURNING TO ORBIT":"HYPERSPACE JUMP",Le.transition=gn}else Le.transition=null;return Ue==="upgrade"?(qn.offers=et,Le.upgrade=qn):Le.upgrade=null,Ue==="over"?(Pn.score=Math.round(p.stats.score),Pn.best=Ie,Pn.newBest=be,Pn.sector=Je+1,Pn.kills=p.stats.kills,Le.over=Pn):Le.over=null,Le}window.__fr={ctx:p,get state(){return Ue},get sector(){return Je},get fps(){return D},get perf(){return c.stats},start:me,tap:qe,god(z=!0){pt=z},get hudMs(){return Ve.drawMs},setBloom(z){d.outputNode=z?m.add(g):m,d.needsUpdate=!0},setBloomMips(z){g._nMips=Math.max(1,Math.min(5,z))},enterSurface(){Ue==="play"&&p.phase==="space"&&y("down")},exitSurface(){Ue==="play"&&p.phase==="surface"&&y("up")},jump(){Ue==="play"&&p.phase==="space"&&y("jump")},openGate(){return rt&&rt.activateJumpGate()},killAll(){let z=p.enemies.list.slice();for(let K of z)p.enemies.damage(K,1e6,K.position,"player")}},Me();let A=performance.now(),le=0,de=0,Ce=0,nt=0;e.setAnimationLoop(()=>{let z=performance.now(),K=Math.max(0,(z-A)/1e3);A=z,de++,Ce+=K,Ce>=.5&&(D=Math.round(de/Ce),c.sample(D),D<52&&p.time.now>5&&!document.hidden&&Ue==="play"?nt+=Ce:nt=0,nt>=2.5&&r<f.length-1&&(r++,nt=0,Lt()),de=0,Ce=0),c.begin(),le+=Math.min(K,.1);let ie=0;for(;le>=$s&&ie<4;)at($s),le-=$s,ie++;ie===4&&(le=0),Pe.update(K,Ue==="menu"?"menu":Ue==="over"?"over":"play"),Pe.cockpit&&ve.update(K,{boost:!!I.boosting,hull:Math.ceil(3*(I.hull||0)/(I.maxHull||1)),speedFrac:Ft(((I.speed||0)-25)/125,0,1),t:p.time.now,damageFlash:Ke.length?Ke[Ke.length-1].alpha:0}),d.render(),Ve.draw(W()),c.end()})}Fg().catch(t=>{console.error(t);let e=document.createElement("div");e.style.cssText="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:600 16px system-ui;text-align:center;padding:24px;background:#02030a;z-index:9",e.textContent="Could not start Frontier: "+(t&&t.message?t.message:t),document.body.appendChild(e)});

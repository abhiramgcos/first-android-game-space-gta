import{a as dl}from"./chunk-BIYHXGW4.js";import{a as to,b as fl,c as Yr,d as Kr,k as xa,l as Sa,p as ul}from"./chunk-AVPX4OXU.js";import{Ad as Vi,Ao as va,Ba as sr,Bo as ll,Cd as tl,Dd as Qi,Dm as Lo,Do as Ea,El as Xr,Fd as Je,Go as dr,Hc as el,He as Wi,Ho as lo,Ii as hn,Je as ma,Ke as Cn,Le as Xi,Md as Ti,Mr as hr,Nk as os,Ok as jo,Qa as lr,Sk as vo,Tk as al,Uk as Wr,Vd as $i,Wo as pr,Xd as _o,Xl as qr,Xn as sl,Xo as cl,Y as Zs,Z as Qs,_ as $s,aa as Qa,ac as cr,af as ur,ba as $a,be as Or,bi as Tn,bl as Ri,ca as Ja,cf as Fr,cg as il,ck as ga,cp as eo,da as es,df as Pi,ea as ts,ee as zi,ef as Hr,fa as ns,fe as wn,ff as Br,fi as kr,fl as Ai,ga as is,ie as fr,j as Ks,jd as so,jf as Ji,jg as ol,ji as dn,kd as Nn,ke as Po,ko as rs,l as js,la as Js,ld as oe,le as nl,lf as Bn,lk as _a,md as Jt,mk as gi,n as ja,ni as rl,o as Mi,oa as rr,ok as Vr,q as Za,qf as bi,r as Hn,tf as Gr,wa as ar,wk as zr,xp as Zo,yk as Ko,za as Ur,zd as Fi}from"./chunk-URPBWP3O.js";function qi(n){let t=n>>>0;return function(){t=t+1831565813|0;let l=Math.imul(t^t>>>15,1|t);return l=l+Math.imul(l^l>>>7,61|l)^l,((l^l>>>14)>>>0)/4294967296}}var rh=(n,t,o)=>t+Math.floor(n()*(o-t+1));function hl(n,t){let o=0;for(let a=0;a<t.length;a++)o+=t[a][1];let l=n()*o;for(let a=0;a<t.length;a++)if(l-=t[a][1],l<=0)return t[a][0];return t[t.length-1][0]}function mr(n){let t=2166136261;for(let o=0;o<n.length;o++)t^=n.charCodeAt(o),t=Math.imul(t,16777619);return t>>>0}function ah(){let n=new Map,t=0,o=[];function l(a,f){if(t>0){o.push(a,f);return}let c=n.get(a);if(!c)return;let r=c.indexOf(f);r>=0&&c.splice(r,1)}return{on(a,f){let c=n.get(a);return c||(c=[],n.set(a,c)),c.push(f),()=>l(a,f)},off:l,emit(a,f){let c=n.get(a);if(!(!c||c.length===0)){t++;try{for(let r=0;r<c.length;r++)c[r](f)}finally{if(t--,t===0&&o.length){for(let r=0;r<o.length;r+=2)l(o[r],o[r+1]);o.length=0}}}},clear(){n.clear()}}}var Vt=(n,t,o)=>n<t?t:n>o?o:n;var no=(n,t,o,l)=>n+(t-n)*(1-Math.exp(-o*l)),as=(n,t,o)=>{let l=Vt((o-n)/(t-n),0,1);return l*l*(3-2*l)},pl=Math.PI*2;function ss(n){return n=(n+Math.PI)%pl,n<0&&(n+=pl),n-Math.PI}function sh(n,t){let o=n.length-1,l=n[t];return t!==o&&(n[t]=n[o]),n.length=o,l}function Ma(n,t,o,l,a){let f=t.x-n.x,c=t.y-n.y,r=t.z-n.z,m=o.x*o.x+o.y*o.y+o.z*o.z-l*l,i=2*(f*o.x+c*o.y+r*o.z),_=f*f+c*c+r*r,E=-1;if(Math.abs(m)<1e-6)Math.abs(i)>1e-6&&(E=-_/i);else{let y=i*i-4*m*_;if(y>=0){let s=Math.sqrt(y),C=(-i-s)/(2*m),te=(-i+s)/(2*m);E=Math.min(C,te),E<0&&(E=Math.max(C,te))}}return E<0?(a.x=t.x,a.y=t.y,a.z=t.z,-1):(a.x=t.x+o.x*E,a.y=t.y+o.y*E,a.z=t.z+o.z*E,E)}function Qo(n,t,o){let l=t.x-n.x,a=t.y-n.y,f=t.z-n.z,c=o.x-n.x,r=o.y-n.y,m=o.z-n.z,i=l*l+a*a+f*f,_=i>0?(c*l+r*a+m*f)/i:0;_=_<0?0:_>1?1:_;let E=n.x+l*_-o.x,y=n.y+a*_-o.y,s=n.z+f*_-o.z;return E*E+y*y+s*s}function ml(n){let t=new Map,o=1/n,l=0,a=(f,c,r)=>f*73856093^c*19349663^r*83492791|0;return{insert(f){let c=f.radius,r=f.position,m=Math.floor((r.x-c)*o),i=Math.floor((r.x+c)*o),_=Math.floor((r.y-c)*o),E=Math.floor((r.y+c)*o),y=Math.floor((r.z-c)*o),s=Math.floor((r.z+c)*o);for(let C=m;C<=i;C++)for(let te=_;te<=E;te++)for(let B=y;B<=s;B++){let Me=a(C,te,B),Y=t.get(Me);Y||(Y=[],t.set(Me,Y)),Y.push(f)}f._hs=0},query(f,c,r){l++,r.length=0;let m=Math.floor((f.x-c)*o),i=Math.floor((f.x+c)*o),_=Math.floor((f.y-c)*o),E=Math.floor((f.y+c)*o),y=Math.floor((f.z-c)*o),s=Math.floor((f.z+c)*o);for(let C=m;C<=i;C++)for(let te=_;te<=E;te++)for(let B=y;B<=s;B++){let Me=t.get(a(C,te,B));if(Me)for(let Y=0;Y<Me.length;Y++){let ee=Me[Y];ee._hs!==l&&(ee._hs=l,r.push(ee))}}return r.length},remove(f){for(let c of t.values()){let r=c.indexOf(f);r>=0&&c.splice(r,1)}},clear(){t.clear()}}}var gl=.9,_l=40,Gc=22,Ta=(n,t,o)=>n<t?t:n>o?o:n;function fh(n){let t=ul(),o=null,l=!1,a=null,f=null,c=null,r=null,m=null,i=null,_=new Float64Array(_l);function E(x,S){let A=o.createGain();return A.gain.value=x,S&&A.connect(S),A}function y(x,S,A,P){let O=o.createBiquadFilter();return O.type=x,O.frequency.value=S,O.Q.value=A||.7,P&&O.connect(P),O}function s(x,S,A,P,O,G,Pe){let Oe=o.createOscillator();return Oe.type=x,Oe.frequency.setValueAtTime(S,P),A!==S&&Oe.frequency.exponentialRampToValueAtTime(Math.max(1,A),P+(Pe||O)),Oe.connect(G),Oe.start(P),Oe.stop(P+O+.03),Oe}function C(x,S,A,P,O){let G=o.createBufferSource();return G.buffer=x,G.loop=!0,O&&O!==1&&(G.playbackRate.value=O),G.connect(P),G.start(S,Math.random()*(x.duration-.05)),G.stop(S+A+.03),G}function te(x,S,A,P,O){let G=x.gain;return G.setValueAtTime(1e-4,S),G.exponentialRampToValueAtTime(Math.max(2e-4,P),S+A),G.exponentialRampToValueAtTime(1e-4,S+O),x}function B(x,S,A,P,O){return te(E(1e-4,O),x,S,A,P)}function Me(x,S,A){let P=B(x,.003,.16,.13,y("lowpass",5200,.8,A));return s("square",1650*S,260*S,x,.13,P,.11),s("sine",900*S,170*S,x,.12,B(x,.003,.13,.12,A),.1),C(m,x,.03,B(x,.001,.07,.03,y("highpass",3200,.7,A))),.14}function Y(x,S,A){let P=y("lowpass",2600*S,4,A);P.frequency.setValueAtTime(2600*S,x),P.frequency.exponentialRampToValueAtTime(500*S,x+.18);let O=B(x,.004,.16,.19,P);return s("sawtooth",620*S,125*S,x,.19,O,.17),s("sawtooth",640*S,131*S,x,.19,O,.17),.2}function ee(x,S,A){let P=y("bandpass",300*S,1.2,A);return P.frequency.setValueAtTime(300*S,x),P.frequency.exponentialRampToValueAtTime(2600*S,x+.22),P.frequency.exponentialRampToValueAtTime(800*S,x+.7),C(m,x,.72,B(x,.04,.42,.72,P)),s("sawtooth",95*S,50*S,x,.55,B(x,.01,.12,.55,y("lowpass",320,.8,A))),.75}function Te(x,S,A){return s("square",1900*S,1900*S,x,.035,B(x,.002,.07,.035,y("highpass",800,.7,A))),.04}function Ce(x,S,A){return s("square",880*S,880*S,x,.09,B(x,.003,.1,.09,y("lowpass",3500,.7,A))),s("square",1320*S,1320*S,x+.11,.12,B(x+.11,.003,.1,.12,y("lowpass",3800,.7,A))),.25}function Fe(x,S,A){let P=y("lowpass",3200*S,.7,A);return P.frequency.setValueAtTime(3200*S,x),P.frequency.exponentialRampToValueAtTime(260*S,x+.55),C(m,x,.7,B(x,.004,.5,.7,P)),s("sine",140*S,42*S,x,.32,B(x,.004,.5,.32,A),.25),C(m,x,.16,B(x,.002,.12,.16,y("highpass",2e3,.7,A))),.72}function nt(x,S,A){s("sine",85*S,26*S,x,1.25,B(x,.006,.75,1.25,A),.9);let P=y("lowpass",1400*S,.8,A);P.frequency.setValueAtTime(1400*S,x),P.frequency.exponentialRampToValueAtTime(85*S,x+1.7),C(i,x,2.6,B(x,.008,.8,2.6,P)),C(m,x,.28,B(x,.002,.26,.28,y("highpass",1500,.7,A)));let O=y("lowpass",2200*S,.7,A);return O.frequency.setValueAtTime(2200*S,x),O.frequency.exponentialRampToValueAtTime(180*S,x+.9),C(m,x,.9,B(x,.005,.3,.9,O)),2.65}function ut(x,S,A){return s("square",240*S,90*S,x,.11,B(x,.002,.16,.11,y("lowpass",2400,.7,A)),.1),C(m,x,.07,B(x,.001,.24,.07,y("bandpass",2500*S,2,A))),s("triangle",1250*S,760*S,x,.13,B(x,.002,.06,.13,A)),.14}function Nt(x,S,A){let P=B(x,.004,.09,.42,A);return s("sine",1046*S,1046*S,x,.42,P),s("sine",1571*S,1571*S,x,.42,P),s("sine",2353*S,2353*S,x,.38,B(x,.004,.06,.38,A)),s("sine",720*S,340*S,x,.3,B(x,.003,.09,.3,A)),C(m,x,.22,B(x,.003,.09,.22,y("bandpass",6200,3,A))),.45}function We(x,S,A){let P=[784,1175,1568];for(let O=0;O<3;O++){let G=x+O*.06;s("triangle",P[O]*S,P[O]*S,G,.13,B(G,.004,.14,.13,A))}return .27}function Bt(x,S,A){let P=[523.3,659.3,784,1046.5,1318.5];for(let O=0;O<5;O++){let G=x+O*.07,Pe=O===4?.6:.32;s("triangle",P[O]*S,P[O]*S,G,Pe,B(G,.005,.12,Pe,A)),s("sine",P[O]*2*S,P[O]*2*S,G,Pe*.8,B(G,.005,.04,Pe*.8,A))}return .95}function Ft(x,S,A){let P=y("lowpass",400,2,A);P.frequency.setValueAtTime(400,x),P.frequency.exponentialRampToValueAtTime(4200,x+.45),s("sawtooth",120*S,980*S,x,.6,B(x,.01,.18,.6,P),.45);let O=y("bandpass",500,1.4,A);return O.frequency.setValueAtTime(500*S,x),O.frequency.exponentialRampToValueAtTime(3200*S,x+.45),C(m,x,.6,B(x,.02,.17,.6,O)),.62}function zt(x,S,A){return s("sine",220*S,520*S,x,.22,B(x,.005,.17,.22,A),.15),C(m,x,.16,B(x,.004,.2,.16,y("lowpass",1200*S,.7,A))),.24}function rt(x,S,A,P){let O=P>.6?P:2.4,G=O*.8,Pe=y("lowpass",300,6,A);Pe.frequency.setValueAtTime(300,x),Pe.frequency.exponentialRampToValueAtTime(6e3,x+G);let Oe=E(1e-4,Pe);Oe.gain.setValueAtTime(1e-4,x),Oe.gain.exponentialRampToValueAtTime(.16,x+G),Oe.gain.exponentialRampToValueAtTime(1e-4,x+O),s("sawtooth",70*S,1100*S,x,O,Oe,G),s("sawtooth",70.7*S,1112*S,x,O,Oe,G);let At=y("bandpass",400,2,A);At.frequency.setValueAtTime(400*S,x),At.frequency.exponentialRampToValueAtTime(5e3*S,x+G);let ge=E(1e-4,At);ge.gain.setValueAtTime(1e-4,x),ge.gain.exponentialRampToValueAtTime(.24,x+G),ge.gain.exponentialRampToValueAtTime(1e-4,x+O),C(m,x,O,ge);let Ve=x+G*.98,Et=y("lowpass",8e3,.7,A);return Et.frequency.setValueAtTime(8e3,Ve),Et.frequency.exponentialRampToValueAtTime(200,Ve+.9),C(m,Ve,.95,B(Ve,.02,.5,.95,Et)),s("sine",120*S,30*S,Ve,.85,B(Ve,.01,.6,.85,A),.8),G+1}function ue(x,S,A,P){let O=P>.4?P:1.9,G=O*.5,Pe=E(1,A),Oe=o.createOscillator();Oe.type="sine",Oe.frequency.value=9;let At=E(.28,Pe.gain);Oe.connect(At),Oe.start(x),Oe.stop(x+O+.05);let ge=y("lowpass",250*S,1,Pe);ge.frequency.setValueAtTime(250*S,x),ge.frequency.exponentialRampToValueAtTime(1600*S,x+G),ge.frequency.exponentialRampToValueAtTime(300*S,x+O);let Ve=E(1e-4,ge);Ve.gain.setValueAtTime(1e-4,x),Ve.gain.exponentialRampToValueAtTime(.6,x+G),Ve.gain.exponentialRampToValueAtTime(1e-4,x+O),C(i,x,O,Ve);let Et=y("bandpass",900*S,.7,Pe),Ut=E(1e-4,Et);Ut.gain.setValueAtTime(1e-4,x),Ut.gain.exponentialRampToValueAtTime(.16,x+G),Ut.gain.exponentialRampToValueAtTime(1e-4,x+O),C(m,x,O,Ut);let T=E(1e-4,A);return T.gain.setValueAtTime(1e-4,x),T.gain.exponentialRampToValueAtTime(.12,x+G),T.gain.exponentialRampToValueAtTime(1e-4,x+O),s("sine",50*S,50*S,x,O,T),O+.05}function it(x,S,A){let P=y("lowpass",3e3,.7,A);return s("square",880*S,880*S,x,.12,B(x,.005,.11,.12,P)),s("square",660*S,660*S,x+.18,.14,B(x+.18,.005,.11,.14,P)),.35}function st(x,S,A){return s("triangle",1400*S,700*S,x,.03,B(x,.001,.13,.03,A)),.035}let kt={laser:{fn:Me,gap:.045,max:6,pri:0},enemyLaser:{fn:Y,gap:.08,max:5,pri:0},missile:{fn:ee,gap:.12,max:3,pri:1},lock:{fn:Te,gap:.09,max:2,pri:0},locked:{fn:Ce,gap:.3,max:1,pri:1},explosionS:{fn:Fe,gap:.06,max:5,pri:1},explosionL:{fn:nt,gap:.15,max:3,pri:2},hit:{fn:ut,gap:.05,max:4,pri:0},shieldHit:{fn:Nt,gap:.08,max:2,pri:1},pickup:{fn:We,gap:.06,max:3,pri:1},upgrade:{fn:Bt,gap:.3,max:1,pri:2},jumpPad:{fn:Ft,gap:.3,max:1,pri:2},jump:{fn:zt,gap:.15,max:2,pri:1},warp:{fn:rt,gap:1,max:1,pri:2},reentry:{fn:ue,gap:1,max:1,pri:2},alarm:{fn:it,gap:.6,max:1,pri:2},click:{fn:st,gap:.03,max:2,pri:2}};for(let x in kt)kt[x].last=-1e9,kt[x].ends=new Float64Array(kt[x].max);function F(x){let S=0;for(let A=0;A<_l;A++)_[A]>x&&S++;return S}function J(x,S){let A=0;for(let P=1;P<x.length;P++)x[P]<x[A]&&(A=P);x[A]=S}function Ee(x,S){let A=kt[x];if(!A||!l||t.muted||o.state!=="running")return!1;let P=o.currentTime;if(P-A.last<A.gap)return!1;let O=0;for(let ge=0;ge<A.ends.length;ge++)A.ends[ge]>P&&O++;if(O>=A.max||F(P)>=Gc+A.pri*4)return!1;let G=1,Pe=1,Oe=0,At=0;if(S&&(typeof S.volume=="number"&&(G=Ta(S.volume,0,2)),S.pitch>0&&(Pe=Ta(S.pitch,.25,4)),typeof S.pan=="number"&&S.pan===S.pan&&(Oe=Ta(S.pan,-1,1)),S.duration>0&&(At=Math.min(S.duration,8))),G<.01)return!1;A.last=P;try{let ge=E(G,f);if(Oe!==0&&o.createStereoPanner){let Et=o.createStereoPanner();Et.pan.value=Oe,Et.connect(ge),ge=Et}let Ve=A.fn(P+.005,Pe,ge,At);return J(A.ends,P+Ve),J(_,P+Ve),!0}catch{return!1}}let L=null,be={on:!1,th:0,boost:!1,set:!1},ne={on:!1,th:-1,boost:!1,t:-1};function _t(){let x=o.currentTime,S=E(0,c),A=y("lowpass",300,2.5,S),P=o.createOscillator();P.type="sawtooth",P.frequency.value=45;let O=o.createOscillator();O.type="sawtooth",O.frequency.value=45.6,P.connect(A),O.connect(A);let G=o.createOscillator();G.type="sine",G.frequency.value=22.5,G.connect(E(.7,S));let Pe=o.createOscillator();Pe.type="sine",Pe.frequency.value=6.3;let Oe=E(1.2,null);Pe.connect(Oe),Oe.connect(P.frequency),Oe.connect(O.frequency);let At=E(0,S),ge=y("bandpass",900,.9,At),Ve=o.createBufferSource();Ve.buffer=m,Ve.loop=!0,Ve.connect(ge);let Et=E(0,S),Ut=y("bandpass",1800,1.5,Et),T=o.createOscillator();T.type="square",T.frequency.value=180,T.connect(Ut);let Yt=E(0,S),Lt=y("highpass",400,.7,y("lowpass",3e3,.7,Yt)),En=o.createBufferSource();En.buffer=m,En.loop=!0,En.playbackRate.value=.8,En.connect(Lt);for(let Kn of[P,O,G,Pe,T])Kn.start(x);Ve.start(x,.3),En.start(x,1.1),L={out:S,lp:A,o1:P,o2:O,sub:G,hissG:At,hissF:ge,bG:Et,bo:T,rG:Yt}}function Ge(x,S,A){let P=Ta(+S||0,0,1),O=!!A;if(be.on=!!x,be.th=P,be.boost=O,be.set=!0,!l)return;L||_t();let G=o.currentTime;if(ne.on===be.on&&ne.boost===O&&Math.abs(ne.th-P)<.03&&G-ne.t<.5)return;ne.on=be.on,ne.boost=O,ne.th=P,ne.t=G;let Pe=.12;if(!x){L.out.gain.setTargetAtTime(0,G,.15),L.bG.gain.setTargetAtTime(0,G,.1),L.rG.gain.setTargetAtTime(0,G,.1);return}let Oe=42+50*P+(O?16:0);L.o1.frequency.setTargetAtTime(Oe,G,Pe),L.o2.frequency.setTargetAtTime(Oe*1.007+.6,G,Pe),L.sub.frequency.setTargetAtTime(Oe*.5,G,Pe),L.lp.frequency.setTargetAtTime(220+900*P+(O?1400:0),G,Pe),L.out.gain.setTargetAtTime(.085+.05*P+(O?.02:0),G,.2),L.hissG.gain.setTargetAtTime(.012+.035*P+(O?.02:0),G,Pe),L.hissF.frequency.setTargetAtTime(700+1600*P,G,Pe),L.bo.frequency.setTargetAtTime(Oe*4,G,Pe),L.bG.gain.setTargetAtTime(O?.03:0,G,.08),L.rG.gain.setTargetAtTime(O?.05:0,G,.08)}let Ye={desert:1,ice:1,lava:1,jungle:1,ocean:1,crystal:1},Ke=null,we=null,Qt=!1;function ot(x){let S=o.currentTime,A={id:x,out:E(0,r),srcs:[]},P=A.out,O=ge=>(A.srcs.push(ge),ge),G=(ge,Ve,Et)=>{let Ut=o.createBufferSource();return Ut.buffer=ge,Ut.loop=!0,Ve&&(Ut.playbackRate.value=Ve),Ut.connect(Et),Ut.start(S,Math.random()*(ge.duration-.1)),O(Ut)},Pe=(ge,Ve,Et,Ut)=>{let T=o.createOscillator();T.type=Ut||"sine",T.frequency.value=ge;let Yt=E(Ve,null);return T.connect(Yt),Yt.connect(Et),T.start(S),O(T)},Oe=(ge,Ve,Et)=>{let Ut=o.createOscillator();Ut.type="sine",Ut.frequency.value=ge;let T=E(Ve,Et);return Ut.connect(T),Ut.start(S),O(Ut),T},At=.5;switch(x){case"desert":{let ge=E(.5,P);Pe(.09,.3,ge.gain);let Ve=y("bandpass",520,.8,ge);Pe(.13,260,Ve.frequency),G(m,.7,y("lowpass",1400,.7,Ve)),G(i,1,y("lowpass",250,.7,E(.25,P))),At=.55;break}case"ice":{let ge=y("bandpass",680,10,E(1.3,P));Pe(.21,300,ge.frequency);let Ve=y("bandpass",1150,14,E(1,P));Pe(.16,380,Ve.frequency),G(m,1,ge),G(m,.9,Ve),G(m,.6,y("lowpass",380,.7,E(.3,P))),At=.5;break}case"lava":{let ge=E(.9,P);Pe(.33,.35,ge.gain),G(i,1,y("lowpass",120,.9,ge)),Oe(38,.06,P);let Ve=E(.03,P);Pe(6.5,.03,Ve.gain,"square"),G(m,1,y("bandpass",1800,1.5,Ve)),At=.6;break}case"jungle":{let ge=E(.6,P);Pe(.27,.4,ge.gain);let Ve=E(.12,ge);Pe(24,.12,Ve.gain,"square"),G(m,1,y("bandpass",4700,7,Ve));let Et=E(.5,P);Pe(.19,.35,Et.gain);let Ut=E(.1,Et);Pe(31,.1,Ut.gain,"square"),G(m,.95,y("bandpass",3300,9,Ut)),Oe(110,.03,P),Oe(164.8,.02,P),G(i,1,y("lowpass",500,.7,E(.25,P))),At=.5;break}case"ocean":{let ge=E(.55,P);Pe(.11,.45,ge.gain);let Ve=y("lowpass",650,.7,ge);Pe(.11,250,Ve.frequency),G(m,1,Ve);let Et=E(.06,P);Pe(.11,.05,Et.gain),G(m,1.1,y("highpass",2500,.7,Et)),G(i,1,y("lowpass",200,.7,E(.4,P))),At=.6;break}case"crystal":{let ge=[1318.5,1760,2637,3520];for(let Et=0;Et<4;Et++){let Ut=Oe(ge[Et],.012,P);Pe(.3+Et*.19,.012,Ut.gain)}let Ve=E(.05,P);Pe(.23,.04,Ve.gain),G(m,1,y("bandpass",6500,3,Ve)),Oe(220,.02,P),At=.55;break}default:{let ge=E(.5,P);Pe(.07,.2,ge.gain),G(i,1,y("lowpass",180,.7,ge));let Ve=Oe(55,.05,P);Pe(.05,.02,Ve.gain),Oe(82.5,.025,P),At=.45}}return P.gain.setValueAtTime(0,S),P.gain.linearRampToValueAtTime(At,S+1.5),A}function bt(x){let S=o.currentTime,A=x.out.gain;A.cancelAndHoldAtTime?A.cancelAndHoldAtTime(S):A.cancelScheduledValues(S),A.setTargetAtTime(0,S,.35);for(let O=0;O<x.srcs.length;O++)try{x.srcs[O].stop(S+2)}catch{}let P=x.out;x.srcs.length&&(x.srcs[0].onended=()=>{try{P.disconnect()}catch{}})}function at(x){let S=x&&Ye[x]?x:x?"desert":"space";we=S,Qt=!0,l&&(Ke&&Ke.id===S||(Ke&&bt(Ke),Ke=ot(S)))}function mt(x,S){let A=Math.max(1,Math.floor(o.sampleRate*x)),P=o.createBuffer(1,A,o.sampleRate),O=P.getChannelData(0);if(S==="brown"){let Pe=0,Oe=0;for(let ge=0;ge<A;ge++){Pe=(Pe+.02*(Math.random()*2-1))/1.02,O[ge]=Pe;let Ve=Pe<0?-Pe:Pe;Ve>Oe&&(Oe=Ve)}let At=Oe>0?.9/Oe:1;for(let ge=0;ge<A;ge++)O[ge]*=At}else for(let Pe=0;Pe<A;Pe++)O[Pe]=Math.random()*2-1;let G=Math.min(A>>3,Math.floor(o.sampleRate*.02));for(let Pe=0;Pe<G;Pe++){let Oe=Pe/G;O[A-G+Pe]=O[A-G+Pe]*(1-Oe)+O[Pe]*Oe}return P}function St(){a=E(t.muted?0:gl,o.destination);let x=a;if(o.createDynamicsCompressor){let S=o.createDynamicsCompressor();S.threshold.value=-2,S.knee.value=0,S.ratio.value=20,S.attack.value=.002,S.release.value=.12,S.connect(a);let A=o.createDynamicsCompressor();A.threshold.value=-16,A.knee.value=10,A.ratio.value=3.5,A.attack.value=.004,A.release.value=.25,A.connect(S),x=A}f=E(.8,x),c=E(1,x),r=E(.5,x),m=mt(2,"white"),i=mt(3,"brown"),l=!0}let X=!1;function de(){if(X||typeof window>"u"||!window.addEventListener)return;X=!0;let x=()=>{o&&o.state==="suspended"&&!Ne&&o.resume(),(!o||o.state==="running")&&(X=!1,window.removeEventListener("pointerdown",x,!0),window.removeEventListener("touchend",x,!0),window.removeEventListener("keydown",x,!0))};window.addEventListener("pointerdown",x,!0),window.addEventListener("touchend",x,!0),window.addEventListener("keydown",x,!0)}let Ne=!1;function re(){if(Ne=!1,t.init(),!l){if(o=t.ctx,!o)return;try{St()}catch{l=!1,o=null;return}}o.state!=="running"&&de(),Qt&&at(we==="space"?null:we),be.set&&(ne.t=-1,Ge(be.on,be.th,be.boost))}function Xe(){let x=t.toggleMute();return a&&a.gain.setTargetAtTime(x?0:gl,o.currentTime,.02),x}function ke(){Ne=!0,t.suspend()}return{init:re,play:Ee,engine:Ge,ambience:at,toggleMute:Xe,suspend:ke,get muted(){return t.muted},get ready(){return l},get context(){return o},get voices(){return l?F(o.currentTime):0},names:Object.keys(kt)}}var vl=new Fi,ba=new oe,kc=new Nn,Ra=new Fi().makeScale(0,0,0),_i=class{constructor(t,o,l,a={}){this.capacity=l,this.mesh=new nl(t,o,l),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(el),this.free_=new Int32Array(l),this.freeCount=l;for(let f=0;f<l;f++)this.free_[f]=l-1-f,this.mesh.setMatrixAt(f,Ra);if(this.live=0,this.trim=!!a.trim,this.trim&&(this.used=new Uint8Array(l),this.maxIdx=-1,this.mesh.count=0),a.colors){let f=new Je(1,1,1);for(let c=0;c<l;c++)this.mesh.setColorAt(c,f)}this.dirtyM=!0,this.dirtyC=!!a.colors,a.parent&&a.parent.add(this.mesh),a.name&&(this.mesh.name=a.name)}alloc(){if(this.freeCount===0)return-1;this.live++;let t=this.free_[--this.freeCount];return this.trim&&(this.used[t]=1,t>this.maxIdx&&(this.maxIdx=t)),t}free(t){t<0||(this.mesh.setMatrixAt(t,Ra),this.free_[this.freeCount++]=t,this.live--,this.dirtyM=!0,this.trim&&(this.used[t]=0))}setTransform(t,o,l,a){typeof a=="number"?ba.set(a,a,a):a?ba.set(a.x,a.y,a.z):ba.set(1,1,1),vl.compose(o,l||kc.identity(),ba),this.mesh.setMatrixAt(t,vl),this.dirtyM=!0}setMatrix(t,o){this.mesh.setMatrixAt(t,o),this.dirtyM=!0}hide(t){this.mesh.setMatrixAt(t,Ra),this.dirtyM=!0}setColor(t,o){this.mesh.setColorAt(t,o),this.dirtyC=!0}commit(){if(this.trim){let t=this.maxIdx;for(;t>=0&&!this.used[t];)t--;this.maxIdx=t,this.mesh.count=t+1}this.dirtyM&&(this.mesh.instanceMatrix.needsUpdate=!0,this.dirtyM=!1),this.dirtyC&&this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0,this.dirtyC=!1)}clear(){for(let t=0;t<this.capacity;t++)this.mesh.setMatrixAt(t,Ra),this.free_[t]=this.capacity-1-t;this.freeCount=this.capacity,this.live=0,this.dirtyM=!0,this.trim&&(this.used.fill(0),this.maxIdx=-1,this.mesh.count=0)}dispose(){this.mesh.parent&&this.mesh.parent.remove(this.mesh),this.mesh.dispose()}};var cn=768,ei=256,xn=160,Gn=48,El=72,Vc=180,ya=Math.PI*2,jr=795548221;function vi(){jr=jr+1831565813|0;let n=Math.imul(jr^jr>>>15,1|jr);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}var Tt=(n,t)=>n+(t-n)*vi(),Xn=0,qn=0,Yn=0;function Li(){let n=vi()*2-1,t=vi()*ya,o=Math.sqrt(1-n*n);Xn=o*Math.cos(t),qn=o*Math.sin(t),Yn=n}function Ml(n,t){let o=new Float32Array(t*3);for(let l=0;l<t;l++){let a=l/(t-1),f=0;for(;f<n.length-2&&n[f+1][0]<a;)f++;let c=n[f],r=n[f+1],m=Math.min(1,Math.max(0,(a-c[0])/(r[0]-c[0])));for(let i=1;i<=3;i++)o[l*3+i-1]=c[i]+(r[i]-c[i])*m}return o}var cs=64,zc=Ml([[0,7,6.3,5],[.07,6.2,4.4,1.7],[.2,4.4,2.1,.5],[.42,2.2,.68,.13],[.68,.75,.15,.03],[1,0,0,0]],cs),Wc=Ml([[0,5,3.7,1.7],[.3,3.6,1.6,.32],[.7,1.7,.38,.06],[1,0,0,0]],cs);function Xc(){let n=new Pi(1,1),t=n.getAttribute("position"),o=new Map,l=[],a=[];for(let c=0;c<t.count;c++){let r=t.getX(c),m=t.getY(c),i=t.getZ(c),_=Math.round(r*1e4)+","+Math.round(m*1e4)+","+Math.round(i*1e4),E=o.get(_);E===void 0&&(E=l.length/3,o.set(_,E),l.push(r,m,i)),a.push(E)}n.dispose();let f=new _o;return f.setAttribute("position",new $i(l,3)),f.setAttribute("normal",new $i(l.slice(),3)),f.setIndex(a),f}function qc(){let n=new Pi(1,0),t=n.getAttribute("position");for(let o=0;o<t.count;o++){let l=t.getX(o),a=t.getY(o),f=t.getZ(o),c=Math.sin(l*12.9898+a*78.233+f*37.719)*43758.5453,r=.62+.5*(c-Math.floor(c));t.setXYZ(o,l*r,a*r*.62,f*r)}return n.deleteAttribute("uv"),n.computeVertexNormals(),n}function Yc(){let t=[.3,.84,.95,1],o=[0,.35,1,0],l=[],a=[],f=[];for(let r=0;r<t.length;r++)for(let m=0;m<48;m++){let i=m/48*ya;l.push(Math.cos(i)*t[r],Math.sin(i)*t[r],0),a.push(o[r],o[r],o[r])}for(let r=0;r<t.length-1;r++)for(let m=0;m<48;m++){let i=r*48+m,_=r*48+(m+1)%48,E=i+48,y=_+48;f.push(i,_,y,i,y,E)}let c=new _o;return c.setAttribute("position",new $i(l,3)),c.setAttribute("color",new $i(a,3)),c.setIndex(f),c}function Kc(n){let t=new Uint8Array(n*n*4),o=Math.sqrt(3),l=3;for(let f=0;f<n;f++)for(let c=0;c<n;c++){let r=(c+.5)/n*o,m=(f+.5)/n*l,i=1e9,_=1e9;for(let s=-1;s<=3;s++)for(let C=-1;C<=2;C++){let te=C*o+(s&1?o/2:0),B=s*1.5,Me=r-te,Y=m-B,ee=Me*Me+Y*Y;ee<i?(_=i,i=ee):ee<_&&(_=ee)}let E=Math.max(0,1-(Math.sqrt(_)-Math.sqrt(i))/.26),y=(f*n+c)*4;t[y]=t[y+1]=t[y+2]=Math.round(255*E*E),t[y+3]=255}let a=new fr(t,n,n,lr,sr);return a.colorSpace=cr,a.wrapS=a.wrapT=rr,a.magFilter=ar,a.minFilter=Ur,a.generateMipmaps=!0,a.needsUpdate=!0,a}function jc(){let n=new Ji(1,40,12,0,ya,0,Math.PI*.5);n.rotateX(-Math.PI/2);let t=n.getAttribute("position"),o=n.getIndex(),l=t.count,a=El+Vc,f=l+a*4,c=new Float32Array(f*3),r=new Float32Array(f*4),m=new Float32Array(f*4);c.set(t.array.subarray(0,l*3));let i=[];for(let E=0;E<o.count;E++)i.push(o.getX(E));for(let E=0;E<a;E++){let y=E>=El,s=vi()*ya,C=y?2+26*Math.sqrt(vi()):2.6+7*vi(),te=vi(),B=.6+.8*vi(),Me=vi();for(let ee=0;ee<4;ee++){let Te=l+E*4+ee;c[Te*3+2]=-1,r[Te*4]=s,r[Te*4+1]=C,r[Te*4+2]=te,r[Te*4+3]=B,m[Te*4]=ee===0||ee===3?-1:1,m[Te*4+1]=ee>=2?1:0,m[Te*4+2]=y?2:1,m[Te*4+3]=Me}let Y=l+E*4;i.push(Y,Y+1,Y+2,Y,Y+2,Y+3)}n.dispose();let _=new _o;return _.setAttribute("position",new Ti(c,3)),_.setAttribute("aA",new Ti(r,4)),_.setAttribute("aB",new Ti(m,4)),_.setIndex(i),_}function xl(n,t,o,l,a,f,c,r,m,i){let _=0,E=1,y=0;(c>.9||c<-.9)&&(_=1,E=0);let s=E*r-y*c,C=y*f-_*r,te=_*c-E*f,B=1/Math.sqrt(s*s+C*C+te*te);s*=B,C*=B,te*=B;let Me=c*te-r*C,Y=r*s-f*te,ee=f*C-c*s;n[t]=s*m,n[t+1]=C*m,n[t+2]=te*m,n[t+3]=0,n[t+4]=Me*m,n[t+5]=Y*m,n[t+6]=ee*m,n[t+7]=0,n[t+8]=f*i,n[t+9]=c*i,n[t+10]=r*i,n[t+11]=0,n[t+12]=o,n[t+13]=l,n[t+14]=a,n[t+15]=1}function ls(n,t,o,l,a,f){n[t]=f,n[t+1]=0,n[t+2]=0,n[t+3]=0,n[t+4]=0,n[t+5]=f,n[t+6]=0,n[t+7]=0,n[t+8]=0,n[t+9]=0,n[t+10]=f,n[t+11]=0,n[t+12]=o,n[t+13]=l,n[t+14]=a,n[t+15]=1}function Sl(n,t,o){n.clearUpdateRanges(),n.addUpdateRange(0,Math.max(1,t)*o)}var _n=new oe,Ii=new Nn,Aa=new Je;function mh(n){let t=n.scene,o=n.camera,l=n.isPhone?.75:1,a=new Qi;a.name="fx",t.add(a);let f=Xc(),c=new to({transparent:!0,depthWrite:!1,blending:Hn,fog:!1});c.colorNode=dn(Wr(Ko(vo(pr,dr)),1.7));let r=new _i(f,c,cn,{colors:!0,parent:a,name:"fx-glow"});r.mesh.renderOrder=6;let m=new to({transparent:!0,depthWrite:!1});{let M=Ko(vo(pr,dr)),U=Ai(0,.9,M),se=hr.r.mul(cl.y.mul(.28).add(.86)),pe=dn(1,.42,.12).mul(hr.r.mul(4));m.fragmentNode=rl(Ri(dn(se),pe,hr.b),hr.g.mul(U))}let i=new _i(f,m,ei,{colors:!0,parent:a,name:"fx-smoke"});i.mesh.renderOrder=5;let _=new fl({flatShading:!0});_.emissiveNode=os(hr.sub(1),dn(0)).mul(1.5);let E=new _i(qc(),_,xn,{colors:!0,parent:a,name:"fx-debris"}),y=new to({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Hn,side:Mi,fog:!1}),s=new _i(Yc(),y,Gn,{colors:!0,parent:a,name:"fx-rings"});s.mesh.renderOrder=7;let C=hn(0),te=hn(0),B=hn(new oe(0,0,-1)),Me=hn(new oe(1,0,0)),Y=hn(new oe(0,1,0)),ee=hn(new Je(.45,1.5,3.2)),Te=new to({transparent:!0,depthWrite:!1,blending:Hn,side:Mi,fog:!1}),Ce=Kc(128);{let M=va,U=vo(M,B),se=Ai(.2,1,U),pe=Tn(1).sub(Ai(0,.17,Ko(Tn(1).sub(U).sub(te)))),Ie=kr(vo(M,Me).mul(5/Math.sqrt(3)),vo(M,Y).mul(5/3)),W=Zo(Ce,Ie).r,he=Wr(Tn(1).sub(Ko(vo(pr,dr))),2.5),ce=se.mul(se).mul(W.mul(1.8).add(.28)).add(pe.mul(W.mul(.9).add(.55))).add(he.mul(.32));Te.colorNode=dn(ee).mul(ce.mul(C))}let Fe=new wn(new Ji(1,32,18),Te);Fe.name="fx-shield",Fe.visible=!1,Fe.frustumCulled=!1,Fe.renderOrder=8,a.add(Fe);let nt=hn(0),ut=hn(0),Nt=hn(0),We=hn(0),Bt=hn(1),Ft=hn(0),zt=hn(0),rt=hn(3),ue=hn(2),it=hn(.05),st=hn(.05),kt=hn(Math.max(3,(o.near||.3)*8)),F=hn(new Je(1.5,1.75,2.3)),J=new to({transparent:!0,depthWrite:!1,blending:Hn,side:Mi,fog:!1});{let M=Lo("aA","vec4"),U=Lo("aB","vec4"),se=jo(.5,U.z),pe=jo(1.5,U.z),Ie=Ri(nt,ut,pe),W=_a(M.z.add(Ri(Ft,zt,pe).mul(M.w))),he=Ri(Ri(Tn(-60),Tn(-420),pe),Ri(Tn(3),Tn(10),pe),W),ce=Ri(rt,ue,pe).mul(M.w.mul(.5).add(.5)),xe=Ri(it,st,pe).mul(jo(.002,Ie)).mul(U.x),$=Vr(M.x),De=gi(M.x),Ue=dn($.mul(M.y).sub(De.mul(xe)),De.mul(M.y).add($.mul(xe)),he.sub(U.y.mul(ce)));J.positionNode=Ri(va.mul(kt),Ue,se);let qe=Xr(W,"vFxProg"),Q=Tn(1).sub(U.y),Pt=Ai(0,.22,qe).mul(Tn(1).sub(Ai(.9,1,qe))),qt=Ri(dn(2.4,.85,.24),dn(3,2.2,1.2),U.w).mul(nt),fn=Ri(dn(.5,.95,3),dn(2.4,2.7,3.2),U.w).mul(ut.mul(1.3)),yn=Ri(qt,fn,pe).mul(Q.mul(Q)).mul(Tn(1).sub(U.x.mul(U.x))).mul(Pt),Mt=va,gt=Mt.z.negate(),Ht=Tn(1).sub(gt),rn=zr(Mt.y,Mt.x.add(1e-4)),Dn=gi(rn.mul(7).add(We.mul(2.3))).mul(gi(rn.mul(12).sub(We.mul(3.4)).add(Ht.mul(5)))).mul(.5).add(.5),ri=gi(Ht.mul(20).sub(We.mul(14)).add(rn.mul(3))).mul(.5).add(.5),ai=Xr(Dn,"vFxTong"),si=Xr(ri,"vFxFlow"),li=Xr(os(gt,0),"vFxCos"),un=Ai(.35,1.3,sl.sub(.5).mul(2).length()),Si=Ri(dn(1,.3,.06),dn(1.8,1.15,.55),ai).mul(un.mul(ai.mul(si).mul(1.3).add(.4))).add(dn(.8,.42,.16).mul(Wr(li,6).mul(.3))).mul(nt.mul(Bt)),ci=dn(.4,.7,1.5).mul(Wr(li,14).mul(ut.mul(ut).mul(1.8).add(.1)).add(un.mul(.25))).mul(ut),or=Si.add(ci).add(dn(F).mul(Nt));J.colorNode=Ri(or,yn,se)}let Ee=new wn(jc(),J);Ee.name="fx-veil",Ee.frustumCulled=!1,Ee.visible=!1,Ee.renderOrder=20,o.add(Ee);let L=M=>new Float32Array(M),be=r.mesh.instanceMatrix.array,ne=r.mesh.instanceColor.array,_t=new Int32Array(cn),Ge=0,Ye=0,Ke=L(cn),we=L(cn),Qt=L(cn),ot=L(cn),bt=L(cn),at=L(cn),mt=L(cn),St=L(cn),X=L(cn),de=L(cn),Ne=L(cn),re=L(cn),Xe=L(cn),ke=L(cn),x=L(cn),S=L(cn),A=L(cn),P=L(cn),O=L(cn),G=L(cn),Pe=L(cn),Oe=L(cn),At=L(cn),ge=new Uint8Array(cn),Ve=new Uint8Array(cn),Et=new Uint8Array(cn),Ut=i.mesh.instanceMatrix.array,T=i.mesh.instanceColor.array,Yt=new Int32Array(ei),Lt=0,En=0,Kn=L(ei),jn=L(ei),Zn=L(ei),Qn=L(ei),q=L(ei),Se=L(ei),Qe=L(ei),ct=L(ei),pt=L(ei),Gt=L(ei),an=L(ei),sn=L(ei),It=L(ei),ln=L(ei),mn=L(ei),I=L(ei),fe=E.mesh.instanceMatrix.array,_e=E.mesh.instanceColor.array,le=new Int32Array(xn),Re=0,Be=0,Le=L(xn),K=L(xn),D=L(xn),Ae=L(xn),me=L(xn),ie=L(xn),z=L(xn),b=L(xn),H=L(xn),j=L(xn),V=L(xn),ae=L(xn),w=L(xn),N=L(xn),lt=L(xn),ye=L(xn),$e=L(xn),ft=L(xn),Rt=L(xn),en=L(xn),ht=L(xn),dt=L(xn),Dt=L(xn),yt=s.mesh.instanceMatrix.array,wt=s.mesh.instanceColor.array,Ct=new Int32Array(Gn),tt=0,$t=0,In=L(Gn),$n=L(Gn),di=L(Gn),ji=L(Gn),zn=L(Gn),ro=L(Gn),bo=L(Gn),Ro=L(Gn),uo=L(Gn),Go=L(Gn),ao=L(Gn),ko=L(Gn),po=L(Gn),Ao=L(Gn),tr=L(Gn),ua=L(Gn),nr=L(Gn),ir=L(Gn),Cr=L(Gn),Jn=0,ho=0,mo=0,go=0,xi=!1,Vo=0,zo=0,Wo=0,Xo=0,Fn=0,qo=-1,pi=0,Pr=!1,Gi=0,ki=0,Ni=0,hi=1,Ui=1,Oi=1,ni=!1,Ci={glow:0,smoke:0,debris:0,rings:0,shield:!1,veil:!1};function Lr(){let M=o.matrixWorld.elements;Vo=M[12],zo=M[13],Wo=M[14],Xo=-M[8],Fn=-M[9],qo=-M[10];let U=Math.sqrt(Xo*Xo+Fn*Fn+qo*qo)||1;Xo/=U,Fn/=U,qo/=U}function yo(M,U){Lr();let se=M.x-Vo,pe=M.y-zo,Ie=M.z-Wo;pi=Math.sqrt(se*se+pe*pe+Ie*Ie),Pr=se*Xo+pe*Fn+Ie*qo<-U}let Ir=(M,U,se)=>M<=U?1:M>=se?.25:1-.75*(M-U)/(se-U);function e(M,U){Gi=ki=Ni=0;let se=n.player;if(se&&se.position&&se.velocity&&se.alive!==!1){let Ie=M.x-se.position.x,W=M.y-se.position.y,he=M.z-se.position.z,ce=(se.radius||2.6)*2.5+U;if(Ie*Ie+W*W+he*he<ce*ce)return Gi=se.velocity.x,ki=se.velocity.y,Ni=se.velocity.z,!0}let pe=n.enemies&&n.enemies.list;if(pe)for(let Ie=0;Ie<pe.length;Ie++){let W=pe[Ie];if(!W||!W.position||!W.velocity)continue;let he=M.x-W.position.x,ce=M.y-W.position.y,xe=M.z-W.position.z,$=(W.radius||3)*1.6+U;if(he*he+ce*ce+xe*xe<$*$)return Gi=W.velocity.x,ki=W.velocity.y,Ni=W.velocity.z,!0}return!1}function u(M){if(ni=!1,M==null||(typeof M=="number"?(Aa.setHex(M),M=Aa):typeof M=="string"&&(Aa.set(M),M=Aa),typeof M.r!="number"))return;let U=Math.max(M.r,M.g,M.b);U>0&&(hi=M.r/U,Ui=M.g/U,Oi=M.b/U,ni=!0)}function d(M,U,se,pe,Ie,W){let he=r.alloc();return he<0?-1:(_t[Ge++]=he,he>=Ye&&(Ye=he+1,r.mesh.count=Ye),r.mesh.visible=!0,Ke[he]=M,we[he]=U,Qt[he]=se,ot[he]=0,bt[he]=0,at[he]=0,mt[he]=0,St[he]=0,X[he]=0,de[he]=0,Ne[he]=pe,re[he]=Ie,Xe[he]=W,ke[he]=0,x[he]=0,S[he]=1,A[he]=1,P[he]=1,O[he]=0,At[he]=0,ge[he]=0,Ve[he]=0,Et[he]=1,he)}function g(M,U,se,pe,Ie,W,he){let ce=i.alloc();if(ce<0){if(!he||Lt===0)return-1;let xe=0,$=-1;for(let De=0;De<Lt;De++){let Ue=Yt[De],qe=Qe[Ue]/ct[Ue];qe>xe&&(xe=qe,$=De)}if($<0)return-1;ce=Yt[$],i.hide(ce)}else Yt[Lt++]=ce,ce>=En&&(En=ce+1,i.mesh.count=En);return i.mesh.visible=!0,Kn[ce]=M,jn[ce]=U,Zn[ce]=se,Qn[ce]=0,q[ce]=0,Se[ce]=0,Qe[ce]=0,ct[ce]=pe,pt[ce]=Ie,Gt[ce]=W,an[ce]=.6,sn[ce]=0,It[ce]=.14,ln[ce]=.26,mn[ce]=.55,I[ce]=0,ce}function h(M,U,se,pe,Ie){let W=E.alloc();return W<0?-1:(le[Re++]=W,W>=Be&&(Be=W+1,E.mesh.count=Be),E.mesh.visible=!0,Le[W]=M,K[W]=U,D[W]=se,Ae[W]=0,me[W]=0,ie[W]=0,z[W]=0,b[W]=0,H[W]=0,j[W]=1,V[W]=0,ae[W]=0,w[W]=0,N[W]=0,lt[W]=pe,ye[W]=Ie,$e[W]=1,ft[W]=1,Rt[W]=1,en[W]=.32,ht[W]=.33,dt[W]=.36,Dt[W]=0,W)}function p(M,U,se,pe,Ie,W,he,ce,xe){let $=s.alloc();if($<0)return-1;Ct[tt++]=$,$>=$t&&($t=$+1,s.mesh.count=$t),s.mesh.visible=!0,In[$]=M,$n[$]=U,di[$]=se,po[$]=0,Ao[$]=pe,tr[$]=Ie,ua[$]=W,nr[$]=2.4,ir[$]=1.6,Cr[$]=1;let De=0,Ue=1,qe=0;(ce>.9||ce<-.9)&&(De=1,Ue=0);let Q=Ue*xe-qe*ce,Pt=qe*he-De*xe,qt=De*ce-Ue*he,fn=1/Math.sqrt(Q*Q+Pt*Pt+qt*qt);return Q*=fn,Pt*=fn,qt*=fn,ji[$]=Q,zn[$]=Pt,ro[$]=qt,bo[$]=ce*qt-xe*Pt,Ro[$]=xe*Q-he*qt,uo[$]=he*Pt-ce*Q,Go[$]=he,ao[$]=ce,ko[$]=xe,$}function v(M,U,se,pe,Ie,W,he,ce,xe){let $,De,Ue,qe=n.world;if(xi&&qe&&qe.heightAt&&U-qe.heightAt(M,se)<pe*.6+3)$=0,De=1,Ue=0;else{$=Vo-M,De=zo-U,Ue=Wo-se;let Pt=Math.sqrt($*$+De*De+Ue*Ue)||1;Li(),$=$/Pt+Xn*.55,De=De/Pt+qn*.55,Ue=Ue/Pt+Yn*.55;let qt=Math.sqrt($*$+De*De+Ue*Ue)||1;$/=qt,De/=qt,Ue/=qt}let Q=p(M,U,se,Ie,pe*.25,pe,$,De,Ue);Q<0||(nr[Q]=W,ir[Q]=he,Cr[Q]=ce,po[Q]=-(xe||0))}function R(M,U,se){if(!M||(U=U>0?Math.min(U,40):1,yo(M,0),pi>7e3))return;let pe=Math.sqrt(U),Ie=3.2*Math.pow(U,.85),W=Ir(pi,220+30*U,2400)*l,he=.85+.15*pe;u(se),e(M,Ie);let ce=Gi*.4,xe=ki*.4,$=Ni*.4,De=M.x,Ue=M.y,qe=M.z,Q=d(De,Ue,qe,.14+.025*U,Ie*.9,Ie*1.6);Q>=0&&(Ve[Q]=1,Et[Q]=2,ot[Q]=ce,bt[Q]=xe,at[Q]=$,ni?(S[Q]=3.2+1.8*hi,A[Q]=3.2+1.8*Ui,P[Q]=3.2+1.8*Oi):(S[Q]=5,A[Q]=4.5,P[Q]=3.6)),Q=d(De,Ue,qe,.38*he,Ie*.35,Ie*.75),Q>=0&&(ge[Q]=1,S[Q]=1,Ve[Q]=1,ot[Q]=ce,bt[Q]=xe,at[Q]=$,ke[Q]=2,x[Q]=-.12);let Pt=Math.max(3,Math.round((5+3*pe)*Math.max(.5,W)));for(let Mt=0;Mt<Pt;Mt++){Li();let gt=Ie*.28*vi(),Ht=Ie*Tt(1.1,2.6);if(Q=d(De+Xn*gt,Ue+qn*gt,qe+Yn*gt,Tt(.5,.95)*he,Ie*Tt(.22,.4),Ie*Tt(.55,.95)),Q<0)break;ge[Q]=1,S[Q]=Tt(.45,.7),Ve[Q]=1,ke[Q]=3.5,x[Q]=-.15,ot[Q]=Xn*Ht+ce,bt[Q]=qn*Ht+xe,at[Q]=Yn*Ht+$,de[Q]=-Tt(0,.05*pe)}if(ni)for(let Mt=0;Mt<3;Mt++){Li();let gt=Ie*Tt(1.5,3);if(Q=d(De,Ue,qe,Tt(.3,.5)*he,Ie*.3,Ie*Tt(.7,1)),Q<0)break;S[Q]=hi*2.6,A[Q]=Ui*2.6,P[Q]=Oi*2.6,Ve[Q]=1,Et[Q]=2,ke[Q]=4,ot[Q]=Xn*gt+ce,bt[Q]=qn*gt+xe,at[Q]=Yn*gt+$}let qt=Math.round((10+6*pe)*W);for(let Mt=0;Mt<qt;Mt++){Li();let gt=Ie*Tt(3,9)*Tt(.6,1.2);if(Q=d(De,Ue,qe,Tt(.5,1.3)*he,Tt(.1,.22)*(.7+.3*pe),.06),Q<0)break;ge[Q]=2,S[Q]=Tt(.7,1.2),ke[Q]=1.2,x[Q]=.55,O[Q]=.03,ot[Q]=Xn*gt+ce,bt[Q]=qn*gt+xe+(xi?gt*.25:0),at[Q]=Yn*gt+$}let fn=Math.round((3+2*pe)*W*(xi?1:.6));for(let Mt=0;Mt<fn;Mt++){Li();let gt=Ie*.45*vi(),Ht=g(De+Xn*gt,Ue+qn*gt,qe+Yn*gt,Tt(1.8,3.2)*he*(xi?1:.6),Ie*.35,Ie*Tt(1.1,1.6),!0);if(Ht<0)break;let rn=Ie*Tt(.3,.8);Qn[Ht]=Xn*rn+ce*.6,q[Ht]=qn*rn+xe*.6,Se[Ht]=Yn*rn+$*.6,Qe[Ht]=-Tt(.08,.28),an[Ht]=1.2,sn[Ht]=xi?1.4:0,It[Ht]=.1,ln[Ht]=Tt(.18,.28),mn[Ht]=xi?.72:.42,I[Ht]=1}let yn=U>=4?Math.floor(U/2.5):0;for(let Mt=0;Mt<yn;Mt++){Li();let gt=Ie*Tt(.4,1.1),Ht=De+Xn*gt,rn=Ue+qn*gt,Dn=qe+Yn*gt,ri=Tt(.12,.9),ai=Ie*Tt(.35,.55);Q=d(Ht,rn,Dn,.12,ai*.9,ai*1.5),Q>=0&&(de[Q]=-ri,Ve[Q]=1,Et[Q]=2,S[Q]=5.5,A[Q]=4.8,P[Q]=3.8);for(let si=0;si<3;si++){Li();let li=ai*Tt(1.2,2.4);if(Q=d(Ht,rn,Dn,Tt(.45,.8),ai*.3,ai*Tt(.6,1)),Q<0)break;ge[Q]=1,S[Q]=Tt(.55,.8),Ve[Q]=1,ke[Q]=3.5,x[Q]=-.15,de[Q]=-ri,ot[Q]=Xn*li,bt[Q]=qn*li,at[Q]=Yn*li}for(let si=0;si<Math.round(5*W);si++){Li();let li=ai*Tt(4,9);if(Q=d(Ht,rn,Dn,Tt(.5,1.1),Tt(.12,.25),.06),Q<0)break;ge[Q]=2,S[Q]=Tt(.7,1.1),ke[Q]=1.2,x[Q]=.55,O[Q]=.03,de[Q]=-ri,ot[Q]=Xn*li,bt[Q]=qn*li,at[Q]=Yn*li}}if(U>=2){let Mt=ni?2.2:0;v(De,Ue,qe,Ie*3.2,.5+.04*U,ni?hi*Mt+.6:2.4,ni?Ui*Mt+.5:1.6,ni?Oi*Mt+.4:1,.02)}if(Nr.autoShake){let Mt=.2*pe/(1+pi/(25+12*U)*(pi/(25+12*U)));Mt>.03&&Ds(Math.min(.4,Mt))}}function k(M,U,se,pe){if(!M||(yo(M,20),pi>650||Pr&&pi>25))return;let Ie=Math.max(1,Math.round((pe>0?pe:8)*Ir(pi,60,650)*l)),W=4,he=2.8,ce=1.3;u(se),ni&&(W=hi*3.6+.4,he=Ui*3.6+.4,ce=Oi*3.6+.4),e(M,2);let xe=0,$=0,De=0,Ue=!1;if(U&&(U.x||U.y||U.z)){let Q=Math.sqrt(U.x*U.x+U.y*U.y+U.z*U.z);xe=U.x/Q,$=U.y/Q,De=U.z/Q,Ue=!0}for(let Q=0;Q<Ie;Q++){Li();let Pt=Xn,qt=qn,fn=Yn;if(Ue){Pt=xe+Xn*.8,qt=$+qn*.8,fn=De+Yn*.8;let gt=Math.sqrt(Pt*Pt+qt*qt+fn*fn)||1;Pt/=gt,qt/=gt,fn/=gt}let yn=Tt(35,110),Mt=d(M.x,M.y,M.z,Tt(.12,.32),Tt(.07,.14),.04);if(Mt<0)break;ot[Mt]=Pt*yn,bt[Mt]=qt*yn,at[Mt]=fn*yn,mt[Mt]=Gi,St[Mt]=ki,X[Mt]=Ni,ke[Mt]=2.5,x[Mt]=.5,O[Mt]=.032,S[Mt]=W,A[Mt]=he,P[Mt]=ce}let qe=d(M.x,M.y,M.z,.08,Tt(.5,.8),1.3);qe>=0&&(S[qe]=W*.7+.9,A[qe]=he*.7+.9,P[qe]=ce*.7+.9,Et[qe]=2,mt[qe]=Gi,St[qe]=ki,X[qe]=Ni)}function Z(M,U,se,pe){if(!M||(yo(M,30),pi>550||Pr&&pi>30))return;u(se),ni||(hi=.4,Ui=.9,Oi=1),pe?(Gi=pe.x,ki=pe.y,Ni=pe.z):e(M,3);let Ie=0,W=0,he=-1;if(U&&(U.x||U.y||U.z)){let xe=Math.sqrt(U.x*U.x+U.y*U.y+U.z*U.z);Ie=U.x/xe,W=U.y/xe,he=U.z/xe}let ce=d(M.x+Ie*.9,M.y+W*.9,M.z+he*.9,.065,.42,.3);ce>=0&&(S[ce]=hi*2.6+.7,A[ce]=Ui*2.6+.7,P[ce]=Oi*2.6+.7,G[ce]=Ie,Pe[ce]=W,Oe[ce]=he,At[ce]=3.2,mt[ce]=Gi,St[ce]=ki,X[ce]=Ni),ce=d(M.x,M.y,M.z,.05,.55,.25),ce>=0&&(S[ce]=hi*1.5+1.6,A[ce]=Ui*1.5+1.6,P[ce]=Oi*1.5+1.6,Et[ce]=2,mt[ce]=Gi,St[ce]=ki,X[ce]=Ni)}function ve(M,U){if(!M||(U=U>0?Math.min(U,30):1,yo(M,0),pi>1600))return;let se=U<1.5?1:2,pe=.8+.2*Math.sqrt(U);for(let Ie=0;Ie<se;Ie++){Li();let W=.3*U*vi(),he=g(M.x+Xn*W,M.y+qn*W,M.z+Yn*W,Tt(1.6,2.6)*pe,.5*U,Tt(1.6,2.2)*U,!0);if(he<0)return;let ce=.6*U;Qn[he]=Xn*ce,q[he]=qn*ce,Se[he]=Yn*ce,sn[he]=xi?1.6:0,an[he]=.8,It[he]=Tt(.12,.17),ln[he]=Tt(.22,.3),mn[he]=xi?.6:.4}}function He(M,U,se,pe){if(!M||(yo(M,0),pi>950))return;let Ie=Math.round((U>0?Math.min(U,60):6)*Ir(pi,150,950)*l),W=pe>0?pe:1,he=.32,ce=.33,xe=.36;se!=null&&(u(se),ni&&(he=.18+hi*.42,ce=.18+Ui*.42,xe=.18+Oi*.42)),e(M,4);for(let $=0;$<Ie;$++){Li();let De=h(M.x,M.y,M.z,xi?Tt(2.4,4):Tt(3,5),Tt(.25,.75)*W);if(De<0)break;let Ue=Tt(10,34)*(.8+.2*W);Ae[De]=Xn*Ue+Gi*.5,me[De]=qn*Ue+ki*.5+(xi?Tt(6,14):0),ie[De]=Yn*Ue+Ni*.5,Li();let qe=Tt(2,10);V[De]=Xn*qe,ae[De]=qn*qe,w[De]=Yn*qe,Li();let Q=vi()*Math.PI,Pt=Math.sin(Q);z[De]=Xn*Pt,b[De]=qn*Pt,H[De]=Yn*Pt,j[De]=Math.cos(Q),$e[De]=Tt(.7,1.4),ft[De]=Tt(.6,1.3),Rt[De]=Tt(.7,1.5);let qt=Tt(.75,1.15);en[De]=he*qt,ht[De]=ce*qt,dt[De]=xe*qt,Dt[De]=Tt(.6,1)}}function je(M,U,se){if(!M||(U=U>0?Math.min(U,40):1,yo(M,0),pi>5e3))return;let pe=3.2*Math.pow(U,.85);u(se);let Ie=ni?hi*2.6+.3:2.4,W=ni?Ui*2.6+.3:1.6,he=ni?Oi*2.6+.3:1;v(M.x,M.y,M.z,pe*3.4,.45+.05*U,Ie,W,he,0);let ce=d(M.x,M.y,M.z,.12,pe*.6,pe*1.1);ce>=0&&(S[ce]=Ie*.8,A[ce]=W*.8,P[ce]=he*.8,Et[ce]=2,Ve[ce]=1)}let ze=0,xt=.45,Wt=new oe;function Zt(M,U){let se=n.player,pe=se&&se.position?se.position:M;if(!pe)return;M&&(M.x!==pe.x||M.y!==pe.y||M.z!==pe.z)?_n.set(M.x-pe.x,M.y-pe.y,M.z-pe.z):U?_n.set(-U.x,-U.y,-U.z):_n.set(0,0,-1),_n.lengthSq()<1e-8&&_n.set(0,0,-1),se&&se.quaternion&&_n.applyQuaternion(Ii.copy(se.quaternion).invert());let Ie=se&&se.radius||2.6;_n.x/=Ie*1.3,_n.y/=Ie*.85,_n.z/=Ie*1.6,_n.normalize(),B.value.copy(_n),Math.abs(_n.y)<.9?Me.value.set(0,1,0).cross(_n).normalize():Me.value.set(1,0,0).cross(_n).normalize(),Y.value.copy(_n).cross(Me.value),ze=xt,Wt.set(pe.x,pe.y,pe.z),Fe.visible=!0,gn(),M&&k(M,U||null,6284287,5)}function gn(){let M=n.player,U=M&&M.radius||2.6;M&&M.position?Fe.position.copy(M.position):Fe.position.copy(Wt),M&&M.quaternion&&Fe.quaternion.copy(M.quaternion),Fe.scale.set(U*1.3,U*.85,U*1.6);let se=ze/xt;C.value=se*se*1.15,te.value=(1-se)*1.7}let Rn=new WeakMap;function Xt(M,U){let se=Rn.get(M);if(se)return se;let pe=M.position.clone();for(let De=M.parent;De&&De!==U;De=De.parent)pe.multiply(De.scale).applyQuaternion(De.quaternion).add(De.position);(!M.geometry||!M.geometry.boundingSphere)&&M.geometry&&M.geometry.computeBoundingSphere&&M.geometry.computeBoundingSphere();let Ie=M.geometry&&M.geometry.boundingSphere?M.geometry.boundingSphere.radius:.5,W=.5,he=1.4,ce=2,xe=M.material,$=M.geometry&&M.geometry.getAttribute?M.geometry.getAttribute("color"):null;if(xe&&xe.vertexColors&&$){let De=-1;for(let Ue=0;Ue<$.count;Ue++){let qe=$.getX(Ue),Q=$.getY(Ue),Pt=$.getZ(Ue),qt=qe+Q+Pt;qt>De&&(De=qt,W=qe,he=Q,ce=Pt)}}else xe&&xe.color&&(W=xe.color.r,he=xe.color.g,ce=xe.color.b);return se={local:pe,sx:M.scale.x,sy:M.scale.y,sz:M.scale.z,size:Math.max(.15,Ie*Math.max(M.scale.x,M.scale.y)),r:W,g:he,b:ce,ph:vi()*100,acc:vi()},Rn.set(M,se),se}function Mn(M,U){if(!M||!M.userData)return;let se=M.userData.engines;if(!se)return;let pe=U>0?Math.min(U,2):0,Ie=n.time&&n.time.dt||1/60,W=se.length!==void 0?se.length:1,he=pe>.05&&M.visible!==!1&&r.live<cn*.7,ce=0;if(he){let $=M.position,De=$.x-Vo,Ue=$.y-zo,qe=$.z-Wo,Q=De*De+Ue*Ue+qe*qe;Q>700*700?he=!1:ce=(8+14*pe)*(Q>62500?.35:1)*l}let xe=!M.parent||M.parent===t||M.parent.isScene;for(let $=0;$<W;$++){let De=se.length!==void 0?se[$]:se;if(!De||!De.scale)continue;let Ue=Xt(De,M),qe=1+.07*Math.sin(Jn*41+Ue.ph)+.05*Math.sin(Jn*67.3+Ue.ph*1.7),Q=(.7+.35*pe)*qe,Pt=(.55+1.1*pe)*qe;if(De.scale.set(Ue.sx*Q,Ue.sy*Q,Ue.sz*Pt),!!he)for(Ue.acc+=Ie*ce;Ue.acc>=1;){Ue.acc-=1,xe?_n.copy(Ue.local).multiply(M.scale).applyQuaternion(M.quaternion).add(M.position):_n.copy(Ue.local).applyMatrix4(M.matrixWorld),Ii.copy(M.quaternion);let qt=2*(Ii.x*Ii.z+Ii.w*Ii.y),fn=2*(Ii.y*Ii.z-Ii.w*Ii.x),yn=1-2*(Ii.x*Ii.x+Ii.y*Ii.y);Li();let Mt=Ue.size*.3,gt=d(_n.x+Xn*Mt,_n.y+qn*Mt,_n.z+Yn*Mt,Tt(.25,.4),Ue.size*Tt(.6,.9),Ue.size*.12);if(gt<0){Ue.acc=0;break}let Ht=4+8*pe;ot[gt]=qt*Ht,bt[gt]=fn*Ht,at[gt]=yn*Ht,ke[gt]=2;let rn=.32*Math.min(1,pe);S[gt]=Ue.r*rn,A[gt]=Ue.g*rn,P[gt]=Ue.b*rn}}}let An=0,ii=0,wo=0,oi=0,Zi=0,da=0;function yc(M){An=M>0?Math.min(1,M):0}function wc(M){let U=M>0?Math.min(1,M):0;U>=.97&&wo<.97?Zi=Math.max(Zi,1):U===0&&da>.8&&(Zi=Math.max(Zi,.55)),U===0?da=0:da=Math.max(da,U),wo=U}function Cc(M,U){M?(u(M),ni&&F.value.setRGB(hi*2,Ui*2,Oi*2)):F.value.setRGB(1.5,1.75,2.3),Zi=Math.max(Zi,U>0?U:1)}let Yo=0,pa=new oe,Dr=new oe;function Ds(M){M>0&&(Yo=Math.min(1,Yo+M))}function Pc(M,U){if(U&&U!==n&&(n=U),!(M>0))return;M>.1&&(M=.1),Jn+=M,Lr();let se=n.world;ho=mo=go=0,se&&se.gravityAt&&(_n.set(Vo,zo,Wo),se.gravityAt(_n,_n),ho=_n.x||0,mo=_n.y||0,go=_n.z||0),xi=ho*ho+mo*mo+go*go>.25,Lc(M),Ic(M),Dc(M,se),Nc(M),Uc(M),Oc(M),Fc(M),Ci.glow=Ge,Ci.smoke=Lt,Ci.debris=Re,Ci.rings=tt,Ci.shield=Fe.visible,Ci.veil=Ee.visible}function Lc(M){let U=ho*M,se=mo*M,pe=go*M,Ie=be,W=ne,he=0;for(let ce=Ge-1;ce>=0;ce--){let xe=_t[ce],$=de[xe]+M;if(de[xe]=$,$<0){xe>=he&&(he=xe+1);continue}let De=Ne[xe];if($>=De){r.free(xe),_t[ce]=_t[--Ge];continue}xe>=he&&(he=xe+1);let Ue=$/De,qe=ot[xe],Q=bt[xe],Pt=at[xe],qt=ke[xe];if(qt!==0){let un=1/(1+qt*M);qe*=un,Q*=un,Pt*=un}let fn=x[xe];fn!==0&&(qe+=U*fn,Q+=se*fn,Pt+=pe*fn),ot[xe]=qe,bt[xe]=Q,at[xe]=Pt;let yn=Ke[xe]+=(qe+mt[xe])*M,Mt=we[xe]+=(Q+St[xe])*M,gt=Qt[xe]+=(Pt+X[xe])*M,Ht=Ue;if(Ve[xe]===1){let un=1-Ue;Ht=1-un*un*un}let Dn=re[xe]+(Xe[xe]-re[xe])*Ht,ri=xe*3,ai=ge[xe];if(ai===0){let un=1-Ue,Si=Et[xe],ci=Si===1?un:Si===2?un*un:un*un*un;W[ri]=S[xe]*ci,W[ri+1]=A[xe]*ci,W[ri+2]=P[xe]*ci}else{let un=ai===1?zc:Wc,Si=(Ue*(cs-1)|0)*3,ci=S[xe];W[ri]=un[Si]*ci,W[ri+1]=un[Si+1]*ci,W[ri+2]=un[Si+2]*ci}let si=xe*16,li=O[xe];if(li!==0){let un=qe*qe+Q*Q+Pt*Pt;if(un>1e-6){let Si=Math.sqrt(un),ci=1/Si;xl(Ie,si,yn,Mt,gt,qe*ci,Q*ci,Pt*ci,Dn,Dn+Si*li)}else ls(Ie,si,yn,Mt,gt,Dn)}else At[xe]!==0?xl(Ie,si,yn,Mt,gt,G[xe],Pe[xe],Oe[xe],Dn,Dn*At[xe]):ls(Ie,si,yn,Mt,gt,Dn)}Ye=he,Co(r,Ge,he)}function Ic(M){let U=Ut,se=T,pe=0;for(let Ie=Lt-1;Ie>=0;Ie--){let W=Yt[Ie],he=Qe[W]+M;if(Qe[W]=he,he<0){W>=pe&&(pe=W+1);continue}let ce=ct[W];if(he>=ce){i.free(W),Yt[Ie]=Yt[--Lt];continue}W>=pe&&(pe=W+1);let xe=he/ce,$=1/(1+an[W]*M),De=Qn[W]*$,Ue=q[W]*$,qe=Se[W]*$,Q=sn[W];if(Q!==0){let rn=.25*Q*M;De-=ho*rn,Ue-=mo*rn,qe-=go*rn}Qn[W]=De,q[W]=Ue,Se[W]=qe;let Pt=Kn[W]+=De*M,qt=jn[W]+=Ue*M,fn=Zn[W]+=qe*M,yn=1-xe,Mt=1-yn*yn;ls(U,W*16,Pt,qt,fn,pt[W]+(Gt[W]-pt[W])*Mt);let gt=W*3,Ht=I[W]*(xe<.22?1-xe/.22:0);se[gt]=It[W]+(ln[W]-It[W])*xe,se[gt+1]=mn[W]*(xe<.1?xe*10:1)*yn*Math.sqrt(yn),se[gt+2]=Ht*Ht}En=pe,Co(i,Lt,pe)}function Dc(M,U){let se=fe,pe=_e,Ie=xi&&U&&U.heightAt,W=U&&U.hazardLevel!==null&&U.hazardLevel!==void 0?U.hazardLevel:-1/0,he=1/(1+(xi?.5:.15)*M),ce=0;for(let xe=Re-1;xe>=0;xe--){let $=le[xe],De=N[$]+M;N[$]=De;let Ue=lt[$];if(De>=Ue){E.free($),le[xe]=le[--Re];continue}let qe=(Ae[$]+ho*M)*he,Q=(me[$]+mo*M)*he,Pt=(ie[$]+go*M)*he,qt=Le[$]+qe*M,fn=K[$]+Q*M,yn=D[$]+Pt*M,Mt=ye[$];if(Ie){let Ys=U.heightAt(qt,yn)+Mt*.4;fn<Ys&&(fn=Ys,Q<0&&(Q=-Q*.35),qe*=.6,Pt*=.6,V[$]*=.7,ae[$]*=.7,w[$]*=.7)}if(fn<W){E.free($),le[xe]=le[--Re];continue}$>=ce&&(ce=$+1),Ae[$]=qe,me[$]=Q,ie[$]=Pt,Le[$]=qt,K[$]=fn,D[$]=yn;let gt=z[$],Ht=b[$],rn=H[$],Dn=j[$],ri=V[$]*.5*M,ai=ae[$]*.5*M,si=w[$]*.5*M,li=gt+ri*Dn+ai*rn-si*Ht,un=Ht+ai*Dn+si*gt-ri*rn,Si=rn+si*Dn+ri*Ht-ai*gt,ci=Dn-ri*gt-ai*Ht-si*rn,or=1/Math.sqrt(li*li+un*un+Si*Si+ci*ci);gt=li*or,Ht=un*or,rn=Si*or,Dn=ci*or,z[$]=gt,b[$]=Ht,H[$]=rn,j[$]=Dn;let Us=De/Ue,Bc=Us>.75?(1-Us)*4:1,Va=Mt*Bc,za=Va*$e[$],Wa=Va*ft[$],Xa=Va*Rt[$],Os=gt+gt,qa=Ht+Ht,ha=rn+rn,Fs=gt*Os,Hs=gt*qa,Bs=gt*ha,Gs=Ht*qa,ks=Ht*ha,Vs=rn*ha,zs=Dn*Os,Ws=Dn*qa,Xs=Dn*ha,mi=$*16;se[mi]=(1-(Gs+Vs))*za,se[mi+1]=(Hs+Xs)*za,se[mi+2]=(Bs-Ws)*za,se[mi+3]=0,se[mi+4]=(Hs-Xs)*Wa,se[mi+5]=(1-(Fs+Vs))*Wa,se[mi+6]=(ks+zs)*Wa,se[mi+7]=0,se[mi+8]=(Bs+Ws)*Xa,se[mi+9]=(ks-zs)*Xa,se[mi+10]=(1-(Fs+Gs))*Xa,se[mi+11]=0,se[mi+12]=qt,se[mi+13]=fn,se[mi+14]=yn,se[mi+15]=1;let qs=De<1.1?1-De/1.1:0,Ya=Dt[$]*qs*qs,Ka=$*3;pe[Ka]=en[$]+Ya*3.2,pe[Ka+1]=ht[$]+Ya*1.15,pe[Ka+2]=dt[$]+Ya*.3}Be=ce,Co(E,Re,ce)}function Nc(M){let U=yt,se=wt,pe=0;for(let Ie=tt-1;Ie>=0;Ie--){let W=Ct[Ie],he=po[W]+M;if(po[W]=he,he<0){W>=pe&&(pe=W+1);continue}let ce=Ao[W];if(he>=ce){s.free(W),Ct[Ie]=Ct[--tt];continue}W>=pe&&(pe=W+1);let xe=he/ce,$=1-xe,De=1-$*$*$,Ue=tr[W]+(ua[W]-tr[W])*De,qe=W*16;U[qe]=ji[W]*Ue,U[qe+1]=zn[W]*Ue,U[qe+2]=ro[W]*Ue,U[qe+3]=0,U[qe+4]=bo[W]*Ue,U[qe+5]=Ro[W]*Ue,U[qe+6]=uo[W]*Ue,U[qe+7]=0,U[qe+8]=Go[W]*Ue,U[qe+9]=ao[W]*Ue,U[qe+10]=ko[W]*Ue,U[qe+11]=0,U[qe+12]=In[W],U[qe+13]=$n[W],U[qe+14]=di[W],U[qe+15]=1;let Q=$*$,Pt=W*3;se[Pt]=nr[W]*Q,se[Pt+1]=ir[W]*Q,se[Pt+2]=Cr[W]*Q}$t=pe,Co(s,tt,pe)}function Co(M,U,se){let pe=M.mesh;pe.count=Math.max(1,se),pe.visible=U>0,U>0&&(M.dirtyM=!0,M.dirtyC=!0),M.dirtyM&&Sl(pe.instanceMatrix,se,16),M.dirtyC&&Sl(pe.instanceColor,se,3),M.commit()}function Uc(M){if(ze<=0){Fe.visible=!1;return}if(ze-=M,ze<=0){ze=0,Fe.visible=!1,C.value=0;return}gn()}function Oc(M){let U=1-Math.exp(-M*10);ii+=(An-ii)*U,ii<.002&&An===0&&(ii=0),oi+=(wo-oi)*U,oi<.002&&wo===0&&(oi=0),Zi*=Math.exp(-M*3.2),Zi<.004&&(Zi=0);let se=ii>0||oi>0||Zi>0;if(Ee.visible=se,!se){Ft.value=0,zt.value=0;return}We.value=Jn,nt.value=ii,ut.value=oi,Nt.value=Zi,Bt.value=.82+.12*Math.sin(Jn*37)*Math.sin(Jn*23.7)+.1*vi(),Ft.value+=M*(70+150*ii)/63,zt.value+=M*(30+1900*oi*oi)/430,rt.value=3+9*ii,it.value=.05+.05*ii,ue.value=1.5+110*oi*oi,st.value=.035+.1*oi}function Fc(M){Yo=Math.max(0,Yo-M*1.25);let U=Math.max(ii*.34,oi*oi*.26),se=Math.max(Yo,U),pe=se*se;if(pe<=0){pa.set(0,0,0),Dr.set(0,0,0),Nr.shakeRoll=0;return}let Ie=Math.sin(Jn*23.1+.3)*.6+Math.sin(Jn*37.7+1.9)*.4,W=Math.sin(Jn*26.3+4.1)*.6+Math.sin(Jn*41.9+.7)*.4,he=Math.sin(Jn*21.7+2.6)*.6+Math.sin(Jn*33.1+5.3)*.4,ce=Math.sin(Jn*19.3+3.3)*.6+Math.sin(Jn*29.9+1.1)*.4,xe=Math.sin(Jn*24.9+5.9)*.6+Math.sin(Jn*35.3+2.2)*.4;pa.set(Ie*.7*pe,W*.7*pe,he*.7*pe),Dr.set(ce*.035*pe,xe*.035*pe,Ie*.07*pe),Nr.shakeRoll=Dr.z}function Ns(){for(let M=0;M<Ge;M++)r.free(_t[M]);for(let M=0;M<Lt;M++)i.free(Yt[M]);for(let M=0;M<Re;M++)E.free(le[M]);for(let M=0;M<tt;M++)s.free(Ct[M]);Ge=Lt=Re=tt=0,Ye=En=Be=$t=0,Co(r,0,0),Co(i,0,0),Co(E,0,0),Co(s,0,0),ze=0,Fe.visible=!1,C.value=0,Yo=0,pa.set(0,0,0),Dr.set(0,0,0),Nr.shakeRoll=0,Ci.glow=Ci.smoke=Ci.debris=Ci.rings=0,Ci.shield=!1}function Hc(){Ns(),r.dispose(),i.dispose(),E.dispose(),s.dispose(),a.remove(Fe),o.remove(Ee),t.remove(a),Fe.geometry.dispose(),Ee.geometry.dispose(),f.dispose(),c.dispose(),m.dispose(),_.dispose(),y.dispose(),Te.dispose(),J.dispose(),Ce.dispose()}let Nr={explosion:R,sparks:k,muzzle:Z,smoke:ve,debris:He,shockwave:je,shieldHit:Zt,engineGlow:Mn,reentry:yc,hyperspace:wc,flash:Cc,shake:Ds,shakeOffset:pa,shakeRoll:0,shakeRot:Dr,update:Pc,clear:Ns,dispose:Hc,autoShake:!0,counts:Ci,get live(){return Ge+Lt+Re+tt},get trauma(){return Yo},get reentryLevel(){return ii},get hyperspaceLevel(){return oi},_meshes:[r.mesh,i.mesh,E.mesh,s.mesh,Fe,Ee]};return Nr}var Zc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qc=`#ifdef USE_ALPHAHASH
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
#endif`,$c=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nf=`#ifdef USE_AOMAP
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
#endif`,of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rf=`#ifdef USE_BATCHING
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
#endif`,af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,Sf=`vec3 transformedNormal = objectNormal;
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
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Af="gl_FragColor = linearToOutputTexel( gl_FragColor );",yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ff=`#ifdef USE_GRADIENTMAP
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
}`,Hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vf=`#ifdef USE_ENVMAP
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
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yf=`PhysicalMaterial material;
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
#endif`,Kf=`uniform sampler2D dfgLUT;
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
}`,jf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ou=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ru=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,au=`#if defined( USE_POINTS_UV )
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
#endif`,su=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fu=`#if defined( USE_MORPHCOLORS )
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
#endif`,uu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,du=`#ifdef USE_MORPHTARGETS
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
#endif`,pu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_u=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eu=`#ifdef USE_NORMALMAP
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
#endif`,xu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Su=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ru=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Au=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Du=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uu=`float getShadowMask() {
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
}`,Ou=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fu=`#ifdef USE_SKINNING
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
#endif`,Hu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bu=`#ifdef USE_SKINNING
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
#endif`,Gu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ku=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wu=`#ifdef USE_TRANSMISSION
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
#endif`,Xu=`#ifdef USE_TRANSMISSION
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
#endif`,qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ju=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qu=`uniform sampler2D t2D;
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
}`,$u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ju=`uniform float backgroundBlurriness;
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
}`,ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,td=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nd=`#include <common>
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
}`,id=`#if DEPTH_PACKING == 3200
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
}`,od=`#define DISTANCE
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
}`,rd=`#define DISTANCE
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
}`,ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ld=`uniform float scale;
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
}`,cd=`uniform vec3 diffuse;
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
}`,fd=`#include <common>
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
}`,ud=`uniform vec3 diffuse;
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
}`,dd=`#define LAMBERT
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
}`,pd=`#define LAMBERT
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
}`,hd=`#define MATCAP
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
}`,md=`#define MATCAP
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
}`,gd=`#define NORMAL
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
}`,_d=`#define NORMAL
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
}`,vd=`#define PHONG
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
}`,Ed=`#define PHONG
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
}`,xd=`#define STANDARD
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
}`,Sd=`#define STANDARD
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
}`,Md=`#define TOON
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
}`,Td=`#define TOON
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
}`,bd=`uniform float size;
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
}`,Rd=`uniform vec3 diffuse;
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
}`,Ad=`#include <common>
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
}`,yd=`uniform vec3 color;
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
}`,wd=`uniform float rotation;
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
}`,Cd=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Zc,alphahash_pars_fragment:Qc,alphamap_fragment:$c,alphamap_pars_fragment:Jc,alphatest_fragment:ef,alphatest_pars_fragment:tf,aomap_fragment:nf,aomap_pars_fragment:of,batching_pars_vertex:rf,batching_vertex:af,begin_vertex:sf,beginnormal_vertex:lf,bsdfs:cf,iridescence_fragment:ff,bumpmap_pars_fragment:uf,clipping_planes_fragment:df,clipping_planes_pars_fragment:pf,clipping_planes_pars_vertex:hf,clipping_planes_vertex:mf,color_fragment:gf,color_pars_fragment:_f,color_pars_vertex:vf,color_vertex:Ef,common:xf,defaultnormal_vertex:Sf,displacementmap_pars_vertex:Mf,displacementmap_vertex:Tf,emissivemap_fragment:bf,emissivemap_pars_fragment:Rf,colorspace_fragment:Af,colorspace_pars_fragment:yf,envmap_fragment:wf,envmap_common_pars_fragment:Cf,envmap_pars_fragment:Pf,envmap_pars_vertex:Lf,envmap_physical_pars_fragment:Vf,envmap_vertex:If,fog_vertex:Df,fog_pars_vertex:Nf,fog_fragment:Uf,fog_pars_fragment:Of,gradientmap_pars_fragment:Ff,lightmap_pars_fragment:Hf,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:Gf,lights_pars_begin:kf,lights_toon_fragment:zf,lights_toon_pars_fragment:Wf,lights_phong_fragment:Xf,lights_phong_pars_fragment:qf,lights_physical_fragment:Yf,lights_physical_pars_fragment:Kf,lights_fragment_begin:jf,lights_fragment_maps:Zf,lights_fragment_end:Qf,lightprobes_pars_fragment:$f,logdepthbuf_fragment:Jf,logdepthbuf_pars_fragment:eu,logdepthbuf_pars_vertex:tu,logdepthbuf_vertex:nu,map_fragment:iu,map_pars_fragment:ou,map_particle_fragment:ru,map_particle_pars_fragment:au,metalnessmap_fragment:su,metalnessmap_pars_fragment:lu,morphinstance_vertex:cu,morphcolor_vertex:fu,morphnormal_vertex:uu,morphtarget_pars_vertex:du,morphtarget_vertex:pu,normal_fragment_begin:hu,normal_fragment_maps:mu,normal_pars_fragment:gu,normal_pars_vertex:_u,normal_vertex:vu,normalmap_pars_fragment:Eu,clearcoat_normal_fragment_begin:xu,clearcoat_normal_fragment_maps:Su,clearcoat_pars_fragment:Mu,iridescence_pars_fragment:Tu,opaque_fragment:bu,packing:Ru,premultiplied_alpha_fragment:Au,project_vertex:yu,dithering_fragment:wu,dithering_pars_fragment:Cu,roughnessmap_fragment:Pu,roughnessmap_pars_fragment:Lu,shadowmap_pars_fragment:Iu,shadowmap_pars_vertex:Du,shadowmap_vertex:Nu,shadowmask_pars_fragment:Uu,skinbase_vertex:Ou,skinning_pars_vertex:Fu,skinning_vertex:Hu,skinnormal_vertex:Bu,specularmap_fragment:Gu,specularmap_pars_fragment:ku,tonemapping_fragment:Vu,tonemapping_pars_fragment:zu,transmission_fragment:Wu,transmission_pars_fragment:Xu,uv_pars_fragment:qu,uv_pars_vertex:Yu,uv_vertex:Ku,worldpos_vertex:ju,background_vert:Zu,background_frag:Qu,backgroundCube_vert:$u,backgroundCube_frag:Ju,cube_vert:ed,cube_frag:td,depth_vert:nd,depth_frag:id,distance_vert:od,distance_frag:rd,equirect_vert:ad,equirect_frag:sd,linedashed_vert:ld,linedashed_frag:cd,meshbasic_vert:fd,meshbasic_frag:ud,meshlambert_vert:dd,meshlambert_frag:pd,meshmatcap_vert:hd,meshmatcap_frag:md,meshnormal_vert:gd,meshnormal_frag:_d,meshphong_vert:vd,meshphong_frag:Ed,meshphysical_vert:xd,meshphysical_frag:Sd,meshtoon_vert:Md,meshtoon_frag:Td,points_vert:bd,points_frag:Rd,shadow_vert:Ad,shadow_frag:yd,sprite_vert:wd,sprite_frag:Cd},Ze={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new so(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new so(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Tl={basic:{uniforms:bi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:bi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:bi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:bi([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:bi([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:bi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:bi([Ze.points,Ze.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:bi([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:bi([Ze.common,Ze.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:bi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:bi([Ze.sprite,Ze.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:bi([Ze.common,Ze.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:bi([Ze.lights,Ze.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Tl.physical={uniforms:bi([Tl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new so(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new so},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new so},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Pd=new Jt;Pd.set(-1,0,0,0,1,0,0,0,1);var v_={[Qa]:"LINEAR_TONE_MAPPING",[$a]:"REINHARD_TONE_MAPPING",[Ja]:"CINEON_TONE_MAPPING",[es]:"ACES_FILMIC_TONE_MAPPING",[ns]:"AGX_TONE_MAPPING",[is]:"NEUTRAL_TONE_MAPPING",[ts]:"CUSTOM_TONE_MAPPING"};var E_=new Float32Array(16),x_=new Float32Array(9),S_=new Float32Array(4);var M_={[Qa]:"Linear",[$a]:"Reinhard",[Ja]:"Cineon",[es]:"ACESFilmic",[ns]:"AgX",[is]:"Neutral",[ts]:"Custom"};var T_={[Ks]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};var b_={[Js]:"ENVMAP_MODE_REFRACTION"};var R_={[Zs]:"ENVMAP_BLENDING_MULTIPLY",[Qs]:"ENVMAP_BLENDING_MIX",[$s]:"ENVMAP_BLENDING_ADD"};var Ld=new Jt;Ld.set(-1,0,0,0,1,0,0,0,1);var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function bn(n,t=!1){let o=n[0].index!==null,l=new Set(Object.keys(n[0].attributes)),a=new Set(Object.keys(n[0].morphAttributes)),f={},c={},r=n[0].morphTargetsRelative,m=new _o;m.morphTargetsRelative=r;let i=0;for(let _=0;_<n.length;++_){let E=n[_],y=0,s=0;if(o!==(E.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let C in E.attributes){if(!l.has(C))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+'. All geometries must have compatible attributes; make sure "'+C+'" attribute exists among all geometries, or in none of them.'),null;f[C]===void 0&&(f[C]=[]),f[C].push(E.attributes[C]),y++}if(y!==l.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". Make sure all geometries have the same number of attributes."),null;if(r!==E.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let C in E.morphAttributes){if(!a.has(C))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+".  .morphAttributes must be consistent throughout all geometries."),null;if(E.morphAttributes[C].length!==n[0].morphAttributes[C].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+'. All geometries must have the same number of morph targets for the "'+C+'" morph attribute.'),null;c[C]===void 0&&(c[C]=[]),c[C].push(E.morphAttributes[C]),s++}if(s!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". Make sure all geometries have the same number of morph attributes."),null;if(t){let C;if(o)C=E.index.count;else if(E.attributes.position!==void 0)C=E.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". The geometry must have either an index or a position attribute"),null;m.addGroup(i,C,_),i+=C}}if(o){let _=0,E=[];for(let y=0;y<n.length;++y){let s=n[y].index;for(let C=0;C<s.count;++C)E.push(s.getX(C)+_);_+=n[y].attributes.position.count}m.setIndex(E)}for(let _ in f){let E=bl(f[_]);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" attribute."),null;m.setAttribute(_,E)}for(let _ in c){let E=c[_][0].length;if(E!==0){m.morphAttributes=m.morphAttributes||{},m.morphAttributes[_]=[];for(let y=0;y<E;++y){let s=[];for(let te=0;te<c[_].length;++te)s.push(c[_][te][y]);let C=bl(s);if(!C)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" morphAttribute."),null;m.morphAttributes[_].push(C)}}}return m}function bl(n){let t,o,l,a=-1,f=0;for(let i=0;i<n.length;++i){let _=n[i];if(t===void 0&&(t=_.array.constructor),t!==_.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=_.itemSize),o!==_.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(l===void 0&&(l=_.normalized),l!==_.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=_.gpuType),a!==_.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;f+=_.count*o}let c=new t(f),r=new Ti(c,o,l),m=0;for(let i=0;i<n.length;++i){let _=n[i];if(_.isInterleavedBufferAttribute){let E=m/o;for(let y=0,s=_.count;y<s;y++)for(let C=0;C<o;C++){let te=_.getComponent(y,C);r.setComponent(y+E,C,te)}}else c.set(_.array,m);m+=_.count*o}return a!==void 0&&(r.gpuType=a),r}var Pn=300,Un=40,fs=64,Id=14,Dd=2.4,Nd=.12,Ud=.25,Od=Math.cos(40*Math.PI/180),Fd=.065,Hd=1400*1400,Bd=1.6,Gd=1.7,kd=.5;function io(n,t,o,l){let a=n.index?n.toNonIndexed():n;for(let r of Object.keys(a.attributes))r!=="position"&&r!=="normal"&&a.deleteAttribute(r);a.attributes.normal||a.computeVertexNormals();let f=a.attributes.position.count,c=new Float32Array(f*3);for(let r=0;r<f;r++)c[r*3]=t,c[r*3+1]=o,c[r*3+2]=l;return a.setAttribute("color",new Ti(c,3)),a}function Rl(n,t,o,l){let a=n.attributes.position,f=n.attributes.color;for(let c=0;c<a.count;c++){let r=Math.pow(1-Vt((a.getZ(c)-t)/(o-t),0,1),l);f.setXYZ(c,f.getX(c)*r,f.getY(c)*r,f.getZ(c)*r)}return n}var Eo=(n,t)=>new so(n,t);function Vd(){let n=new Hr([Eo(0,-.5),Eo(.075,-.3),Eo(.11,.25),Eo(.06,.44),Eo(0,.5)],6);n.rotateX(Math.PI/2);let t=new Hr([Eo(0,-.62),Eo(.22,-.2),Eo(.3,.2),Eo(0,.64)],6);return t.rotateX(Math.PI/2),bn([io(n,1.45,1.45,1.45),io(t,.3,.3,.3)])}function zd(){let n=[],t=new Cn(.15,.15,1.5,8);t.rotateX(Math.PI/2),n.push(io(t,.86,.88,.92));let o=new Xi(.15,.46,8);o.rotateX(-Math.PI/2),o.translate(0,0,-.98),n.push(io(o,.95,.35,.12));let l=new Cn(.162,.162,.16,8);l.rotateX(Math.PI/2),l.translate(0,0,-.4),n.push(io(l,.95,.35,.12));let a=new Wi(.62,.035,.34);a.translate(0,0,.58);let f=new Wi(.035,.62,.34);f.translate(0,0,.58),n.push(io(a,.4,.42,.46),io(f,.4,.42,.46));let c=new Cn(.15,.11,.14,8);return c.rotateX(Math.PI/2),c.translate(0,0,.82),n.push(io(c,.2,.2,.22)),bn(n)}function Wd(){let n=new Xi(.34,1,8,1,!0);n.rotateX(Math.PI/2),n.translate(0,0,.5);let t=new Xi(.15,.7,6,1,!0);t.rotateX(Math.PI/2),t.translate(0,0,.35);let o=new Pi(.3,0);return o.translate(0,0,.04),bn([Rl(io(n,.55,.55,.55),0,1,1.4),Rl(io(t,1.3,1.3,1.3),0,.7,1.1),io(o,1.1,1.1,1.1)])}function B_(n){let t=n.scene,o={vertexColors:!0,transparent:!0,blending:Hn,depthWrite:!1,fog:!1},l=new _i(Vd(),new zi(o),Pn,{colors:!0,parent:t,name:"bolts"}),a=new _i(zd(),new Gr({vertexColors:!0,metalness:.35,roughness:.45}),Un,{colors:!0,parent:t,name:"missiles"}),f=new zi(Object.assign({side:Mi},o)),c=new _i(Wd(),f,Un,{colors:!0,parent:t,name:"missileTails"}),r=new Float64Array(Pn*3),m=new Float64Array(Pn*3),i=new Float64Array(Pn*3),_=new Float64Array(Pn*3),E=new Float64Array(Pn*4),y=new Float64Array(Pn),s=new Float64Array(Pn),C=new Float64Array(Pn),te=new Float64Array(Pn),B=new Float64Array(Pn),Me=new Float64Array(Pn),Y=new Float64Array(Pn),ee=new Float64Array(Pn),Te=new Uint8Array(Pn),Ce=new Uint8Array(Pn),Fe=new Uint8Array(Pn),nt=new Uint8Array(Pn),ut=new Array(Pn).fill(null),Nt=new Int32Array(Pn),We=0,Bt=new Array(Pn).fill(null),Ft=new Array(Pn).fill(null),zt=new Int32Array(Pn),rt=0,ue=new Float64Array(Un*3),it=new Float64Array(Un*3),st=new Float64Array(Un*3),kt=new Float64Array(Un),F=new Float64Array(Un),J=new Float64Array(Un),Ee=new Float64Array(Un),L=new Float64Array(Un),be=new Float64Array(Un),ne=new Float64Array(Un),_t=new Float64Array(Un),Ge=new Float64Array(Un),Ye=new Float64Array(Un),Ke=new Int32Array(Un),we=new Uint8Array(Un),Qt=new Uint8Array(Un),ot=new Uint8Array(Un),bt=new Array(Un).fill(null),at=new Array(Un).fill(null),mt=new Int32Array(Un),St=0,X=0,de=new oe,Ne=new oe,re=new oe,Xe=new oe,ke=new oe,x=new oe,S=new oe,A=new oe,P=new Nn,O={x:0,y:0,z:0},G={x:0,y:0,z:0},Pe={x:0,y:0,z:0},Oe={dist:0,point:new oe,normal:new oe,ref:null},At=new oe,ge=new oe(0,0,1),Ve=new oe(0,0,-1),Et=new Array(fs).fill(null),Ut=new Float64Array(fs),T={},Yt=new Je(.35,2.4,3.2),Lt=new Je(3.4,.55,.45),En=[new Je(.7,2.3,3),new Je(1.7,1.6,3.6),new Je(3,1,.45)],Kn=new Je(3.2,1.6,.6),jn=new Je(3.3,.8,.4),Zn=new Je(3.1,1.9,.85),Qn=new Je(3.4,.65,.35),q=new Je(1,1,1),Se=new Je(1,.55,.5),Qe=0,ct=0,pt=0;function Gt(K,D,Ae,me){let ie=D.x-K.x,z=D.y-K.y,b=D.z-K.z,H=Math.sqrt(ie*ie+z*z+b*b);if(H<1e-9)return 0;let j=Ae.x-K.x,V=Ae.y-K.y,ae=Ae.z-K.z,w=(j*ie+V*z+ae*b)/H,N=j*j+V*V+ae*ae-me*me;if(N<=0)return 0;let lt=w*w-N,ye=lt>0?w-Math.sqrt(lt):w;return ye<0?0:ye>H?H:ye}function an(K,D,Ae,me,ie,z,b,H){let j=K*me+D*ie+Ae*z,V=Math.cos(b);if(j>=V)return H.set(me,ie,z);let ae=me-K*j,w=ie-D*j,N=z-Ae*j,lt=Math.sqrt(ae*ae+w*w+N*N);lt<1e-6&&(Math.abs(D)<.9?(ae=-Ae,w=0,N=K):(ae=0,w=Ae,N=-D),lt=Math.sqrt(ae*ae+w*w+N*N)||1);let ye=Math.sin(b);return H.set(K*V+ae/lt*ye,D*V+w/lt*ye,Ae*V+N/lt*ye)}function sn(K){let D=K*3,Ae=K*4,me=Math.min(B[K],Me[K]*s[K]+.9),ie=.5*me/(Me[K]||1);de.set(r[D]-_[D]*ie,r[D+1]-_[D+1]*ie,r[D+2]-_[D+2]*ie),P.set(E[Ae],E[Ae+1],E[Ae+2],E[Ae+3]),Xe.set(te[K],te[K],me),l.setTransform(K,de,P,Xe)}function It(K,D,Ae,me){re.set(D,Ae,me),P.setFromUnitVectors(ge,re);let ie=K*4;E[ie]=P.x,E[ie+1]=P.y,E[ie+2]=P.z,E[ie+3]=P.w}function ln(K){let D=zt[K];if(l.free(D),Bt[D]=null,Ft[D]=null,ut[D]=null,nt[D]=0,Te[D]===0&&Y[D]>0){for(let Ae=0;Ae<We;Ae++)if(Nt[Ae]===D){Nt[Ae]=Nt[--We];break}}Fe[D]=0,Y[D]=0,zt[K]=zt[--rt]}function mn(K){let D=K*3;re.set(st[D],st[D+1],st[D+2]),P.setFromUnitVectors(Ve,re),de.set(ue[D],ue[D+1],ue[D+2]),a.setTransform(K,de,P,1);let Ae=.85+.3*Math.abs(Math.sin(be[K]*61+K*1.7)),me=(1.6+1.6*Vt(kt[K]/300,0,1))*Ae;de.set(ue[D]-st[D]*.9,ue[D+1]-st[D+1]*.9,ue[D+2]-st[D+2]*.9),Xe.set(1,1,me),c.setTransform(Ke[K],de,P,Xe)}function I(K){let D=mt[K];a.free(D),c.free(Ke[D]),bt[D]=null,at[D]=null,mt[K]=mt[--St]}function fe(K,D,Ae,me){if(!D||!Ae)return-1;me=me||T;let ie=K==="player",z=l.alloc();if(z<0){let N=-1,lt=1/0;for(let ye=0;ye<rt;ye++){let $e=zt[ye];y[$e]<lt&&(lt=y[$e],N=$e)}if(N<0)return-1;if(z=N,Te[z]===0&&Y[z]>0){for(let ye=0;ye<We;ye++)if(Nt[ye]===z){Nt[ye]=Nt[--We];break}}}else zt[rt++]=z;let b=Ae.x,H=Ae.y,j=Ae.z,V=Math.sqrt(b*b+H*H+j*j);V<1e-9?(b=0,H=0,j=-1):(b/=V,H/=V,j/=V);let ae=me.speed>0?me.speed:ie?450:280,w=z*3;return r[w]=m[w]=i[w]=D.x,r[w+1]=m[w+1]=i[w+1]=D.y,r[w+2]=m[w+2]=i[w+2]=D.z,_[w]=b*ae,_[w+1]=H*ae,_[w+2]=j*ae,Me[z]=ae,y[z]=me.life>0?me.life:ie?1.7:2.6,s[z]=0,ee[z]=0,C[z]=me.damage!=null?me.damage:ie?10:8,te[z]=me.size>0?me.size:1,B[z]=Vt(ae*.011,1.4,6.5)*(.7+.3*te[z]),Y[z]=me.homing>0?Math.min(1,me.homing):0,Ft[z]=Y[z]>0&&me.target?me.target:null,Bt[z]=K||null,Te[z]=ie?1:0,Ce[z]=ie?te[z]>1.2?1:0:2,Fe[z]=0,ut[z]=null,nt[z]=ie&&n.gear?Math.min(8,n.gear.K.pierce|0):0,!ie&&Y[z]>0&&(Nt[We++]=z),l.setColor(z,me.color||(ie?Yt:Lt)),z>=l.mesh.count&&(l.mesh.count=z+1),It(z,b,H,j),sn(z),z}function _e(K,D,Ae,me,ie){if(!D||!Ae)return-1;ie=ie||T;let z=a.alloc();if(z<0)return-1;let b=c.alloc();if(b<0)return a.free(z),-1;let H=K==="player",j=Ae.x,V=Ae.y,ae=Ae.z,w=Math.sqrt(j*j+V*V+ae*ae);w<1e-9?(j=0,V=0,ae=-1):(j/=w,V/=w,ae/=w);let N=z*3;return ue[N]=it[N]=D.x,ue[N+1]=it[N+1]=D.y,ue[N+2]=it[N+2]=D.z,st[N]=j,st[N+1]=V,st[N+2]=ae,kt[z]=ie.speed>0?ie.speed:H?120:90,F[z]=ie.maxSpeed>0?ie.maxSpeed:H?330:230,J[z]=ie.accel>0?ie.accel:280,Ee[z]=ie.turnRate>0?ie.turnRate:H?3.3:1.9,L[z]=ie.life>0?ie.life:H?4.5:6,ne[z]=ie.damage!=null?ie.damage:H?60:22,_t[z]=ie.splash>0?ie.splash:H?16:10,be[z]=0,Ge[z]=0,Ye[z]=0,bt[z]=K||null,at[z]=me&&me.position?me:null,Qt[z]=at[z]?1:0,we[z]=H?1:0,ot[z]=0,Ke[z]=b,a.setColor(z,H?q:Se),c.setColor(b,ie.color||(H?Zn:Qn)),mt[St++]=z,z>=a.mesh.count&&(a.mesh.count=z+1),b>=c.mesh.count&&(c.mesh.count=b+1),mn(z),n.audio&&n.audio.play("missile"),z}function le(K,D,Ae,me,ie,z,b){let H=b.world,j=b.fx,V=b.enemies,ae=b.player,w=ne[K],N=_t[K],lt=we[K]===1;if(A.set(D,Ae,me),j&&j.explosion&&j.explosion(A,lt?1.15:1,lt?Kn:jn),ct<=0&&b.audio&&(b.audio.play("explosionS"),ct=.05),lt){z!=null&&H&&H.hitObstacle&&H.hitObstacle(z,w,A);let ye=V&&V.list,$e=0;if(ye)for(let ft=0;ft<ye.length&&$e<fs;ft++){let Rt=ye[ft];if(!Rt||Rt.alive===!1||!Rt.position)continue;if(Rt===ie){Et[$e]=Rt,Ut[$e++]=w;continue}let en=Rt.position.x-D,ht=Rt.position.y-Ae,dt=Rt.position.z-me,Dt=Math.sqrt(en*en+ht*ht+dt*dt)-(Rt.radius||2);Dt<N&&(Et[$e]=Rt,Ut[$e++]=w*.6*(1-Math.max(0,Dt)/N))}for(let ft=0;ft<$e;ft++)V.damage&&V.damage(Et[ft],Ut[ft],A,"player"),Et[ft]=null;b.gear&&b.gear.onMissileExplode(A,w,N)}else if(ae&&ae.alive!==!1&&ae.position&&ae.damage){if(b.gear&&(b.gear.incomingKind="missile"),ie===ae)ae.damage(w,A,bt[K]);else{let ye=ae.position.x-D,$e=ae.position.y-Ae,ft=ae.position.z-me,Rt=Math.sqrt(ye*ye+$e*$e+ft*ft)-(ae.radius||2.6);Rt<N&&ae.damage(w*.6*(1-Math.max(0,Rt)/N),A,bt[K])}b.gear&&(b.gear.incomingKind=null)}}function Re(K,D){if(D=D||n,!(K>0))return;pt++,Qe-=K,ct-=K;let Ae=D.world,me=D.player,ie=D.enemies,z=D.fx,b=ie&&ie.list,H=!!(Ae&&Ae.raycast),j=!!(me&&me.alive!==!1&&me.position),V=D.camera?D.camera.position:null;for(let ae=0;ae<rt;){let w=zt[ae],N=w*3;if(Fe[w]){ln(ae);continue}if(y[w]-=K,s[w]+=K,Y[w]>0){let ht=Ft[w];if(ht&&ht.alive!==!1&&ht.position){let dt=Me[w],Dt=_[N]/dt,yt=_[N+1]/dt,wt=_[N+2]/dt,Ct=ht.position.x-r[N],tt=ht.position.y-r[N+1],$t=ht.position.z-r[N+2],In=Math.sqrt(Ct*Ct+tt*tt+$t*$t);In>.001&&(Ct/=In,tt/=In,$t/=In,Dt*Ct+yt*tt+wt*$t<.2?Ft[w]=null:(an(Dt,yt,wt,Ct,tt,$t,Y[w]*Dd*K,re),_[N]=re.x*dt,_[N+1]=re.y*dt,_[N+2]=re.z*dt,It(w,re.x,re.y,re.z)))}else Ft[w]=null}m[N]=r[N],m[N+1]=r[N+1],m[N+2]=r[N+2],r[N]+=_[N]*K,r[N+1]+=_[N+1]*K,r[N+2]+=_[N+2]*K,ee[w]+=Me[w]*K,O.x=m[N],O.y=m[N+1],O.z=m[N+2],G.x=r[N],G.y=r[N+1],G.z=r[N+2];let lt=.35*te[w],ye=0,$e=1/0,ft=null,Rt=-1;if(Te[w]===1){if(b)for(let ht=0;ht<b.length;ht++){let dt=b[ht];if(!dt||dt.alive===!1||!dt.position||dt===ut[w])continue;let Dt=(dt.radius||2)+lt;if(Qo(O,G,dt.position)<=Dt*Dt){let yt=Gt(O,G,dt.position,Dt);yt<$e&&($e=yt,ft=dt,ye=1)}}for(let ht=0;ht<St;ht++){let dt=mt[ht];if(we[dt]===1)continue;Pe.x=ue[dt*3],Pe.y=ue[dt*3+1],Pe.z=ue[dt*3+2];let Dt=Gd+lt;if(Qo(O,G,Pe)<=Dt*Dt){let yt=Gt(O,G,Pe,Dt);yt<$e&&($e=yt,Rt=dt,ft=null,ye=4)}}for(let ht=0;ht<We;ht++){let dt=Nt[ht];if(Fe[dt])continue;Pe.x=r[dt*3],Pe.y=r[dt*3+1],Pe.z=r[dt*3+2];let Dt=te[dt]*kd+lt;if(Qo(O,G,Pe)<=Dt*Dt){let yt=Gt(O,G,Pe,Dt);yt<$e&&($e=yt,Rt=dt,ft=null,ye=5)}}}else if(j){let ht=(me.radius||2.6)+lt;Qo(O,G,me.position)<=ht*ht&&($e=Gt(O,G,me.position,ht),ye=2)}let en=y[w]<=0;if(H&&(ye!==0||en||ee[w]>=Id)){let ht=i[N],dt=i[N+1],Dt=i[N+2],yt=G.x-ht,wt=G.y-dt,Ct=G.z-Dt,tt=Math.sqrt(yt*yt+wt*wt+Ct*Ct);if(tt>1e-6&&(Ne.set(ht,dt,Dt),re.set(yt/tt,wt/tt,Ct/tt),Oe.ref=null,Ae.raycast(Ne,re,tt,Oe))){let $t=!0;if(ye!==0){let In=Me[w]*K||1,$n=O.x+(G.x-O.x)*$e/In-ht,di=O.y+(G.y-O.y)*$e/In-dt,ji=O.z+(G.z-O.z)*$e/In-Dt;$t=Oe.dist*Oe.dist<$n*$n+di*di+ji*ji}$t&&(ye=3)}i[N]=G.x,i[N+1]=G.y,i[N+2]=G.z,ee[w]=0}if(ye!==0){let ht=En[Ce[w]];if(ye===3)Te[w]===1&&Oe.ref!=null&&Ae.hitObstacle&&Ae.hitObstacle(Oe.ref,C[w],Oe.point),Te[w]===1&&D.gear&&D.gear.onBoltWorld(Oe.point,C[w]),z&&z.sparks&&z.sparks(Oe.point,Oe.normal,ht,4);else{let dt=Math.sqrt((G.x-O.x)**2+(G.y-O.y)**2+(G.z-O.z)**2)||1,Dt=$e/dt;if(x.set(O.x+(G.x-O.x)*Dt,O.y+(G.y-O.y)*Dt,O.z+(G.z-O.z)*Dt),ye===1){ke.subVectors(x,ft.position),ke.lengthSq()<1e-8&&ke.set(-_[N],-_[N+1],-_[N+2]),ke.normalize();let yt=D.gear?D.gear.onBoltHit(ft,C[w],x):C[w];if(ie.damage&&ie.damage(ft,yt,x,"player"),z&&z.sparks&&z.sparks(x,ke,ht,5),Qe<=0&&D.audio&&(D.audio.play("hit"),Qe=.06),nt[w]>0){nt[w]--,ut[w]=ft,sn(w),ae++;continue}}else if(ye===2){let yt=Bt[w];yt&&yt.position?Ne.copy(yt.position):Ne.set(G.x-_[N]*.5,G.y-_[N+1]*.5,G.z-_[N+2]*.5),me.damage&&me.damage(C[w],Ne,yt)}else if(ye===5)Fe[Rt]=1,l.hide(Rt),A.set(r[Rt*3],r[Rt*3+1],r[Rt*3+2]),z&&z.sparks&&z.sparks(A,null,En[2],10),Qe<=0&&D.audio&&(D.audio.play("hit"),Qe=.06);else if(ye===4){for(let yt=0;yt<St;yt++)if(mt[yt]===Rt){z&&z.explosion&&(A.set(ue[Rt*3],ue[Rt*3+1],ue[Rt*3+2]),z.explosion(A,.6,jn)),ct<=0&&D.audio&&(D.audio.play("explosionS"),ct=.05),I(yt);break}}}ln(ae);continue}if(en){ln(ae);continue}sn(w),ae++}X=0;for(let ae=0;ae<St;){let w=mt[ae],N=w*3,lt=we[w]===1;be[w]+=K,L[w]-=K;let ye=at[w];if(ye&&(ye.alive===!1||!ye.position)&&(ye=at[w]=null),!ye&&Qt[w]&&(Ye[w]-=K,Ye[w]<=0)){if(Ye[w]=Ud,lt){if(ie&&ie.nearestInCone){Ne.set(ue[N],ue[N+1],ue[N+2]),re.set(st[N],st[N+1],st[N+2]);let wt=ie.nearestInCone(Ne,re,Od,900);ye=wt&&wt.alive!==!1?wt:null}}else j&&(ye=me);at[w]=ye}if(ye&&!lt&&ye===me&&(X++,D.gear&&!ot[w]&&j)){let wt=ue[N]-me.position.x,Ct=ue[N+1]-me.position.y,tt=ue[N+2]-me.position.z;if(wt*wt+Ct*Ct+tt*tt<8100&&(ot[w]=1,D.gear.interceptRoll())){A.set(ue[N],ue[N+1],ue[N+2]),z&&z.explosion&&z.explosion(A,.5,jn),z&&z.sparks&&z.sparks(A,null,En[0],8),ct<=0&&D.audio&&(D.audio.play("explosionS"),ct=.05),I(ae);continue}}if(ye&&be[w]>Nd){Ne.set(ue[N],ue[N+1],ue[N+2]),Ma(Ne,ye.position,ye.velocity||At,Math.max(60,kt[w]),S);let wt=S.x-Ne.x,Ct=S.y-Ne.y,tt=S.z-Ne.z,$t=Math.sqrt(wt*wt+Ct*Ct+tt*tt);if($t>.001){wt/=$t,Ct/=$t,tt/=$t,an(st[N],st[N+1],st[N+2],wt,Ct,tt,Ee[w]*K,re);let In=Math.sqrt(re.x*re.x+re.y*re.y+re.z*re.z)||1;st[N]=re.x/In,st[N+1]=re.y/In,st[N+2]=re.z/In}}kt[w]=Math.min(F[w],kt[w]+J[w]*K);let $e=kt[w]*K;it[N]=ue[N],it[N+1]=ue[N+1],it[N+2]=ue[N+2],ue[N]+=st[N]*$e,ue[N+1]+=st[N+1]*$e,ue[N+2]+=st[N+2]*$e,O.x=it[N],O.y=it[N+1],O.z=it[N+2],G.x=ue[N],G.y=ue[N+1],G.z=ue[N+2];let ft=!1,Rt=null,en=1/0,ht=null;if(lt){if(b)for(let wt=0;wt<b.length;wt++){let Ct=b[wt];if(!Ct||Ct.alive===!1||!Ct.position)continue;let tt=(Ct.radius||2)+Bd;if(Qo(O,G,Ct.position)<=tt*tt){let $t=Gt(O,G,Ct.position,tt);$t<en&&(en=$t,Rt=Ct,ft=!0)}}}else if(j){let wt=(me.radius||2.6)+1.2;Qo(O,G,me.position)<=wt*wt&&(en=Gt(O,G,me.position,wt),Rt=me,ft=!0)}let dt=0,Dt=0,yt=0;if(ft){let wt=$e>1e-9?en/$e:0;dt=O.x+(G.x-O.x)*wt,Dt=O.y+(G.y-O.y)*wt,yt=O.z+(G.z-O.z)*wt}if(H&&$e>1e-6&&(Ne.set(O.x,O.y,O.z),re.set(st[N],st[N+1],st[N+2]),Oe.ref=null,Ae.raycast(Ne,re,$e+.6,Oe)&&(!ft||Oe.dist<en)&&(ft=!0,Rt=null,ht=Oe.ref,dt=Oe.point.x,Dt=Oe.point.y,yt=Oe.point.z)),!ft&&L[w]<=0&&(ft=!0,dt=G.x,Dt=G.y,yt=G.z),ft){le(w,dt,Dt,yt,Rt,ht,D),I(ae);continue}if(Ge[w]-=K,Ge[w]<=0&&(Ge[w]=Fd,z&&z.smoke)){let wt=!0;if(V){let Ct=V.x-G.x,tt=V.y-G.y,$t=V.z-G.z;wt=Ct*Ct+tt*tt+$t*$t<Hd}wt&&(de.set(G.x-st[N]*1.3,G.y-st[N+1]*1.3,G.z-st[N+2]*1.3),z.smoke(de,.55))}mn(w),ae++}Be(),l.commit(),a.commit(),c.commit()}function Be(){let K=-1,D=-1,Ae=-1;for(let me=0;me<rt;me++)zt[me]>K&&(K=zt[me]);for(let me=0;me<St;me++){let ie=mt[me];ie>D&&(D=ie),Ke[ie]>Ae&&(Ae=Ke[ie])}l.mesh.count=K+1,a.mesh.count=D+1,c.mesh.count=Ae+1}function Le(){for(let K=0;K<rt;K++){let D=zt[K];Bt[D]=null,Ft[D]=null}for(let K=0;K<St;K++){let D=mt[K];bt[D]=null,at[D]=null}rt=0,St=0,We=0,X=0,Fe.fill(0),Y.fill(0),l.clear(),a.clear(),c.clear(),Be(),l.commit(),a.commit(),c.commit()}return Be(),{fireBolt:fe,fireMissile:_e,update:Re,clear:Le,get count(){return rt+St},get boltCount(){return rt},get missileCount(){return St},get incoming(){return X},meshes:[l.mesh,a.mesh,c.mesh],dispose(){l.dispose(),a.dispose(),c.dispose()}}}var Al=[{id:"rapid",name:"Rapid Fire",desc:"+20% blaster fire rate",maxLevel:4,color:"#ffd166",weight:10},{id:"power",name:"Overcharge",desc:"+15% blaster damage",maxLevel:4,color:"#ff6b6b",weight:9},{id:"twin",name:"Twin Cannons",desc:"Both wing guns fire (II: + nose gun)",maxLevel:2,color:"#5fe3ff",weight:7},{id:"spread",name:"Spread Shot",desc:"+2 angled side bolts",maxLevel:2,color:"#ff9a3c",weight:7},{id:"plasma",name:"Plasma Bolts",desc:"Bigger bolts, +35% damage",maxLevel:3,color:"#b58cff",weight:6},{id:"homing",name:"Seeker Bolts",desc:"Bolts curve toward your target",maxLevel:3,color:"#7dffb0",weight:6},{id:"missiles",name:"Missile Rack",desc:"+2 missiles, +25% missile damage",maxLevel:3,color:"#ff7a3c",weight:8},{id:"shield",name:"Shield Matrix",desc:"+25 max shield",maxLevel:4,color:"#4fa8ff",weight:9},{id:"hull",name:"Reinforced Hull",desc:"+25 max hull and a quick repair",maxLevel:4,color:"#5dff7a",weight:9},{id:"regen",name:"Shield Recharge",desc:"Shields recharge faster and sooner",maxLevel:3,color:"#6fd3ff",weight:7},{id:"engine",name:"Afterburners",desc:"+speed, +turn rate, cheaper boost",maxLevel:3,color:"#9ef0ff",weight:8},{id:"magnet",name:"Tractor Beam",desc:"+25 pickup magnet range",maxLevel:3,color:"#e0a3ff",weight:6},{id:"armor",name:"Ablative Armor",desc:"-10% damage taken",maxLevel:3,color:"#c8d2e0",weight:6}],gr={};for(let n of Al)gr[n.id]=n;var Xd=["","I","II","III","IV","V","VI","VII","VIII"];function yl(n,t){let o=gr[n];return o?t>1?o.name+" "+(Xd[t]||t):o.name:String(n).toUpperCase()}function wl(n,t,o=3){let l=typeof n=="function"?n:Math.random,a=t||{},f=[];for(let r of Al){let m=a[r.id]|0;m>=r.maxLevel||f.push([r.id,r.weight*(m===0?1:1-.12*m)])}let c=[];for(;c.length<o&&f.length;){let r=0;for(let _=0;_<f.length;_++)r+=f[_][1];let m=l()*r,i=f.length-1;for(let _=0;_<f.length;_++)if(m-=f[_][1],m<=0){i=_;break}c.push(f[i][0]),f.splice(i,1)}return c}var wa=[{id:"laser",name:"LASER BEAM",short:"LASER",dur:14,color:"#ff5a86",glow:[3.6,.7,1.4],desc:"Hold FIRE for a continuous beam"},{id:"aegis",name:"AEGIS SHIELD",short:"AEGIS",dur:8,color:"#7fdcff",glow:[.8,2.6,3.8],desc:"Invulnerable bubble"},{id:"net",name:"NET LAUNCHER",short:"NETS",dur:45,color:"#9dff6a",glow:[1.3,3.6,.8],desc:"MISSILE fires nets that trap ships",charges:3},{id:"infinity",name:"INFINITY BOOST",short:"INFINITY",dur:300,color:"#ffe14f",glow:[3.6,3,.6],desc:"Unlimited, faster boost for 5 minutes"},{id:"overdrive",name:"OVERDRIVE",short:"OVERDRIVE",dur:15,color:"#ffa43c",glow:[3.8,1.7,.4],desc:"Double fire rate"},{id:"damage",name:"DOUBLE DAMAGE",short:"2\xD7 DAMAGE",dur:15,color:"#ff4fd8",glow:[3.6,.7,3.2],desc:"Every weapon hits twice as hard"},{id:"emp",name:"EMP NOVA",short:"EMP",dur:0,color:"#b58cff",glow:[2,1.2,4],desc:"Shockwave: damages and stuns everything nearby"},{id:"storm",name:"MISSILE STORM",short:"STORM",dur:12,color:"#ff6a3c",glow:[3.8,1,.3],desc:"Unlimited rapid missiles"},{id:"nano",name:"NANO REPAIR",short:"NANO",dur:12,color:"#5dff7a",glow:[.8,3.6,1],desc:"Hull repairs itself"}],Do={};for(let n of wa)Do[n.id]=n;var qd={laser:8,aegis:8,net:8,infinity:6,overdrive:9,damage:7,emp:6,storm:7,nano:8},Yd={desert:{infinity:3,storm:2,overdrive:1.4},ice:{aegis:2.2,net:2,laser:1.5},lava:{damage:3,overdrive:2,storm:1.4},jungle:{net:3,nano:2.2},ocean:{aegis:3,nano:2,infinity:1.4},crystal:{laser:3,emp:2.2}};function Kd(n,t){let o=Yd[n]||{},l=t==="surface"?1.7:1;return wa.map(a=>[a.id,qd[a.id]*(o[a.id]?1+(o[a.id]-1)*l:1)])}function Ca(n,t,o){let l=Kd(t,o),a=0;for(let c of l)a+=c[1];let f=(typeof n=="function"?n():Math.random())*a;for(let c of l)if(f-=c[1],f<=0)return c[0];return l[l.length-1][0]}var Yi=["repair","shield","missiles","energy","credits","core","upgrade","power","loot"],Zr={loot:{color:"#ffffff",glow:[2.5,2.5,2.5],cap:40,size:1.9,beacon:!0},repair:{color:"#5dff7a",glow:[.45,2.6,.7],cap:24,size:1.3},shield:{color:"#4fa8ff",glow:[.5,1.4,3.4],cap:24,size:1.3},missiles:{color:"#ff9a3c",glow:[3,1.3,.3],cap:24,size:1.3},energy:{color:"#5fe3ff",glow:[.4,2.4,3.2],cap:24,size:1.3},credits:{color:"#ffe14f",glow:[2.8,2.2,.4],cap:64,size:1.15},core:{color:"#ff4fd8",glow:[3.2,.6,2.7],cap:16,size:1.6,beacon:!0},upgrade:{color:"#ffc83c",glow:[3,2,.35],cap:16,size:1.6,beacon:!0},power:{color:"#ffffff",glow:[2.5,2.5,2.5],cap:24,size:2.1,beacon:!0}},jd=160,Cl=5,Zd=30,Qd=4,us=2.2,$d=32;function Kt(n,t,o,l){let a=n.index?n.toNonIndexed():n;for(let r of Object.keys(a.attributes))r!=="position"&&r!=="normal"&&a.deleteAttribute(r);a.attributes.normal||a.computeVertexNormals();let f=a.attributes.position.count,c=new Float32Array(f*3);for(let r=0;r<f;r++)c[r*3]=t,c[r*3+1]=o,c[r*3+2]=l;return a.setAttribute("color",new Ti(c,3)),a}var Di=(n,t,o,l)=>(n.translate(t,o,l),n),yi=(n,t,o)=>new Wi(n,t,o);function Jd(n){let t=new ur;t.moveTo(n[0],n[1]);for(let o=2;o<n.length;o+=2)t.lineTo(n[o],n[o+1]);return t.closePath(),t}function ds(n,t,o){let l=new Fr(n,{depth:t,bevelEnabled:o>0,bevelThickness:o,bevelSize:o,bevelSegments:1,curveSegments:6});return l.translate(0,0,-t/2),l}function e0(){return bn([Kt(yi(1.7,.52,.5),.45,2.6,.7),Kt(yi(.52,1.7,.5),.45,2.6,.7),Kt(new Bn(1.18,.075,5,20),.8,1.6,.9)])}function t0(){let n=new ur;n.moveTo(0,1.05),n.quadraticCurveTo(.55,.98,.88,.78),n.lineTo(.8,0),n.quadraticCurveTo(.62,-.68,0,-1.08),n.quadraticCurveTo(-.62,-.68,-.8,0),n.lineTo(-.88,.78),n.quadraticCurveTo(-.55,.98,0,1.05);let t=new ur;return t.moveTo(0,.68),t.lineTo(.48,.5),t.lineTo(.43,-.02),t.quadraticCurveTo(.33,-.42,0,-.68),t.quadraticCurveTo(-.33,-.42,-.43,-.02),t.lineTo(-.48,.5),t.lineTo(0,.68),bn([Kt(ds(n,.28,.06),.3,.8,2.4),Kt(ds(t,.5,.03),.9,1.9,3.8)])}function n0(){let n=[];for(let o=0;o<3;o++){let l=o*Math.PI*2/3,a=Math.cos(l)*.34,f=Math.sin(l)*.34;n.push(Kt(Di(new Cn(.18,.18,1.3,8),a,-.1,f),1,.95,.9)),n.push(Kt(Di(new Xi(.18,.42,8),a,.76,f),3,1.25,.28)),n.push(Kt(Di(yi(.5,.26,.04),a,-.68,f),.5,.45,.4))}let t=new Bn(.6,.075,5,16);return t.rotateX(Math.PI/2),t.translate(0,.1,0),n.push(Kt(t,2.6,1.1,.22)),bn(n)}function i0(){let n=Jd([-.1,1.15,.45,1.15,.1,.2,.5,.2,-.35,-1.2,-.05,-.15,-.45,-.15]);return bn([Kt(ds(n,.3,.05),.5,2.4,3.2),Kt(new Bn(1.2,.06,4,20),.25,.9,1.2)])}function o0(){let n=new Cn(.85,.85,.2,14);n.rotateX(Math.PI/2);let t=new Br(.4,0);return t.scale(1,1,.5),bn([Kt(n,1.9,1.45,.25),Kt(new Bn(.85,.075,4,18),3,2.4,.5),Kt(t,3.2,2.6,.8)])}function r0(){let n=new Br(.8,0);n.scale(1,1.45,1);let t=new Bn(1.2,.06,4,22);t.rotateX(Math.PI/2);let o=new Bn(1.05,.05,4,20);return o.rotateX(Math.PI/2+.9),o.rotateY(.6),bn([Kt(n,3.2,.6,2.8),Kt(t,2.2,.8,2.2),Kt(o,1.6,.5,1.8)])}function a0(){let n=[Kt(yi(1.42,1.42,1.42),.32,.22,.06)],t=.76,o=.17,l=1.68;for(let a of[-t,t])for(let f of[-t,t])n.push(Kt(Di(yi(l,o,o),0,a,f),2.8,1.9,.35)),n.push(Kt(Di(yi(o,l,o),a,0,f),2.8,1.9,.35)),n.push(Kt(Di(yi(o,o,l),a,f,0),2.8,1.9,.35));for(let a of[-1,1])n.push(Kt(Di(yi(.7,.18,.06),0,0,a*.73),3.2,2.6,1),Kt(Di(yi(.18,.7,.06),0,0,a*.73),3.2,2.6,1)),n.push(Kt(Di(yi(.06,.18,.7),a*.73,0,0),3.2,2.6,1),Kt(Di(yi(.06,.7,.18),a*.73,0,0),3.2,2.6,1));return bn(n)}function s0(){let n=(l,a)=>{let f=l.attributes.position,c=l.attributes.color;for(let r=0;r<f.count;r++){let m=a*Math.pow(1-Vt(f.getY(r),0,1),1.6);c.setXYZ(r,m,m,m)}return l},t=new Cn(1,1,1,10,1,!0);t.translate(0,.5,0);let o=new Cn(.32,.32,1,6,1,!0);return o.translate(0,.5,0),bn([n(Kt(t,1,1,1),.55),n(Kt(o,1,1,1),1.4)])}function l0(){let n=new Pi(.62,0),t=new Pi(.9,0),o=new Bn(1.25,.07,4,24);o.rotateX(Math.PI/2);let l=new Bn(1.08,.06,4,22);l.rotateX(Math.PI/2+1);let a=[Kt(n,1.6,1.6,1.6),Kt(o,1.25,1.25,1.25),Kt(l,.95,.95,.95)],f=Kt(t,.22,.22,.22);a.push(f);for(let c=0;c<4;c++){let r=c*Math.PI/2,m=new Br(.2,0);m.scale(1,2.2,1),m.translate(Math.cos(r)*1.25,0,Math.sin(r)*1.25),a.push(Kt(m,1.4,1.4,1.4))}return bn(a)}function c0(){let n=new Br(.62,0);n.scale(1,1.35,1);let t=[Kt(n,1.7,1.7,1.7)],o=.82,l=.07,a=1.64;for(let f of[-o,o])for(let c of[-o,o]){t.push(Kt(Di(yi(a,l,l),0,f,c),.9,.9,.9)),t.push(Kt(Di(yi(l,a,l),f,0,c),.9,.9,.9)),t.push(Kt(Di(yi(l,l,a),f,c,0),.9,.9,.9));for(let r of[-o,o])t.push(Kt(Di(yi(.2,.2,.2),f,c,r),1.3,1.3,1.3))}return bn(t)}var f0={repair:e0,shield:t0,missiles:n0,energy:i0,credits:o0,core:r0,upgrade:a0,power:l0,loot:c0};function K_(n){let t=n.scene,o=new zi({vertexColors:!0}),l={};for(let F of Yi)l[F]=new _i(f0[F](),o,Zr[F].cap,{colors:!0,parent:t,name:"pickup_"+F});let a=new zi({vertexColors:!0,transparent:!0,blending:Hn,depthWrite:!1,fog:!1,side:Mi}),f=new _i(s0(),a,$d,{colors:!0,parent:t,name:"pickupBeacons"}),c={},r={};for(let F of Yi){let J=Zr[F].glow;c[F]=new Je(J[0],J[1],J[2]),r[F]=new Je(J[0]*.2,J[1]*.2,J[2]*.2)}let m=[],i=[];for(let F=0;F<jd;F++)i.push({kind:"",position:new oe,velocity:new oe,life:1/0,age:0,phase:0,slot:-1,beacon:-1,pull:0,attracted:!1,settled:!1,ground:-1/0,power:"",netId:0,claimT:0,tint:new Je(1,1,1),item:"",mat:"",n:0,label:""});let _=new oe,E=new oe,y=new Nn,s=new Vi,C=new Je,te=new oe(0,1,0),B=new oe(0,0,0),Me=[["credits",46],["energy",12],["missiles",11],["shield",11],["repair",9],["upgrade",3],["power",6]],Y=[];for(let F=0;F<4;F++)Y.push({kind:"",position:new oe,label:"",color:"",credits:0,score:0});let ee=0,Te=0,Ce=()=>typeof n.rng=="function"?n.rng():Math.random();function Fe(F,J,Ee){if(!F||F.kind!=="surface"||!F.heightAt)return-1/0;let L=F.heightAt(J,Ee);if(!Number.isFinite(L))return-1/0;let be=F.hazardLevel;return be!=null&&Number.isFinite(be)&&L<be&&(L=be),L}function nt(F){let J=m[F];l[J.kind].free(J.slot),J.beacon>=0&&f.free(J.beacon),J.slot=-1,J.beacon=-1,J.kind="";let Ee=m.length-1;F!==Ee&&(m[F]=m[Ee]),m.length=Ee,i.push(J)}function ut(F){let J=-1,Ee=1/0;for(let L=0;L<m.length;L++){let be=m[L];if(F&&be.kind!==F)continue;let ne=(be.life===1/0?1e6:be.life)+(be.kind==="core"?1e7:0);ne<Ee&&(Ee=ne,J=L)}return J}function Nt(F,J,Ee){let L=l[F];if(!L||!J)return null;let be=L.alloc();if(be<0){let Ge=ut(F);if(Ge<0||(nt(Ge),be=L.alloc(),be<0))return null}if(!i.length){let Ge=ut(null);Ge>=0&&nt(Ge)}let ne=i.pop();if(!ne)return L.free(be),null;if(ne.kind=F,ne.slot=be,ne.position.set(J.x,J.y,J.z),Ee&&Ee.velocity?ne.velocity.copy(Ee.velocity):ne.velocity.set(0,0,0),ne.life=Ee&&Ee.life>0?Ee.life:1/0,ne.age=0,ne.phase=Ce()*Math.PI*2,ne.pull=0,ne.attracted=!1,ne.settled=!1,Ee&&Ee.attract&&(ne.attracted=!0,ne.pull=12),ne.netId=Ee&&Ee.netId?Ee.netId:0,ne.claimT=0,ne.power="",ne.item="",ne.mat="",ne.n=0,ne.label="",F==="power"){let Ge=n.world;ne.power=Ee&&Do[Ee.power]?Ee.power:Ca(Ce,Ge&&Ge.envId,Ge&&Ge.kind==="surface"?"surface":"space");let Ye=Do[ne.power].glow;ne.tint.setRGB(Ye[0]*.55,Ye[1]*.55,Ye[2]*.55)}else F==="loot"?(ne.item=Ee&&Ee.item||"",ne.mat=Ee&&Ee.mat||"",ne.n=Ee&&Ee.n||1,ne.label=Ee&&Ee.label||"",C.set(Ee&&Ee.color||"#ffffff"),ne.tint.setRGB(.25+C.r*1.6,.25+C.g*1.6,.25+C.b*1.6)):ne.tint.setRGB(1,1,1);ne.beacon=Zr[F].beacon?f.alloc():-1,ne.beacon>=0&&(f.setColor(ne.beacon,F==="power"||F==="loot"?C.copy(ne.tint).multiplyScalar(.36):r[F]),ne.beacon>=f.mesh.count&&(f.mesh.count=ne.beacon+1)),be>=L.mesh.count&&(L.mesh.count=be+1);let _t=Fe(n.world,ne.position.x,ne.position.z);return ne.ground=_t,Number.isFinite(_t)&&ne.position.y<_t+us&&(ne.position.y=_t+us),m.push(ne),Bt(ne,n.player),ne}function We(F){if(!F)return null;let J=n.player,Ee=1,L=1,be=1,ne=1;J&&(Ee=J.maxHull?J.hull/J.maxHull:1,L=J.maxShield?J.shield/J.maxShield:1,be=J.maxMissiles?J.missiles/J.maxMissiles:1,ne=J.energy!=null?J.energy:1),Me[0][1]=46,Me[1][1]=12*(ne<.4?1.6:1),Me[2][1]=11*(be<.35?2:1),Me[3][1]=11*(L<.4?1.6:1),Me[4][1]=9*(1+2*(1-Vt(Ee,0,1))),Me[5][1]=3;let _t=hl(Ce,Me),Ge=Nt(_t,F,null);if(!Ge)return null;Ge.life=Zd;let Ye=Ce()*Math.PI*2,Ke=3+Ce()*6;return Ge.velocity.set(Math.cos(Ye)*Ke,Number.isFinite(Ge.ground)?9+Ce()*5:(Ce()-.5)*Ke,Math.sin(Ye)*Ke),Ge}function Bt(F,J){let L=Zr[F.kind].size;if(F.age<.35){let Ge=F.age/.35;L*=.2+.8*(1+2.2*(Ge-1)**3+1.2*(Ge-1)**2)}F.life<Qd&&Math.sin(F.life*16)<-.2&&(L=1e-4),F.claimT>0&&(L=1e-4);let be=Te*(F.kind==="credits"?2.8:F.kind==="core"?.9:1.5)+F.phase,ne=F.kind==="credits"?0:.22*Math.sin(Te*1.3+F.phase);s.set(ne,be,0),y.setFromEuler(s),_.copy(F.position),F.attracted||(_.y+=Math.sin(Te*2.4+F.phase)*.35),l[F.kind].setTransform(F.slot,_,y,L);let _t=(.82+.25*Math.sin(Te*4+F.phase))*(F.attracted?1.4:1);if(l[F.kind].setColor(F.slot,C.copy(F.tint).multiplyScalar(_t)),F.beacon>=0){let Ge=2.2;if(J&&J.position){let Ke=J.position.x-F.position.x,we=J.position.z-F.position.z;Ge=.35+1.85*Vt((Math.sqrt(Ke*Ke+we*we)-15)/60,0,1)}let Ye=Number.isFinite(F.ground)?F.ground:F.position.y-40;_.set(F.position.x,Ye,F.position.z),E.set(Ge,Number.isFinite(F.ground)?220:120,Ge),f.setTransform(F.beacon,_,null,L>.001?E:B)}}function Ft(F,J){let Ee=J.player;if(F.kind==="loot"||F.kind==="upgrade"&&J.campaign){let Ke=J.campaign?J.campaign.collectLoot(F):null;J.audio&&J.audio.play("upgrade"),J.fx&&J.fx.sparks&&J.fx.sparks(F.position,te,C.copy(F.tint),16),J.fx&&J.fx.shockwave&&J.fx.shockwave(F.position,.7,C.copy(F.tint));let we=Y[ee=ee+1&3];we.kind=F.kind,we.position.copy(F.position),we.label=Ke?Ke.label:"",we.color=Ke?Ke.color:"#ffffff",we.credits=0,we.score=60,J.events&&J.events.emit("pickupCollected",we);return}if(F.kind==="power"){let Ke=Do[F.power];if(F.netId){J.onClaimItem&&J.onClaimItem(F.netId);return}J.powers&&J.powers.activate(F.power);let we=Y[ee=ee+1&3];we.kind="power",we.position.copy(F.position),we.label=Ke?Ke.name+(Ke.desc?" \xB7 "+Ke.desc.toUpperCase():""):"POWER-UP",we.color=Ke?Ke.color:"#fff",we.credits=0,we.score=40,J.fx&&J.fx.sparks&&J.fx.sparks(F.position,te,c.power,18),J.events&&J.events.emit("pickupCollected",we);return}let L=Ee&&Ee.applyPickup?Ee.applyPickup(F.kind):null,be="",ne=Zr[F.kind].color,_t=0;switch(F.kind){case"repair":be=L>0?"+"+Math.round(L)+" HULL":"HULL REPAIRED";break;case"shield":be="SHIELDS RECHARGED";break;case"missiles":be=L>0?"+"+Math.round(L)+" MISSILES":"MISSILES FULL";break;case"energy":be="ENERGY RESTORED";break;case"credits":_t=Math.round((20+8*(J.difficulty||0))/5)*5,be="+"+_t+" CREDITS";break;case"core":be="DATA CORE SECURED";break;case"upgrade":{let Ke=typeof L=="string"?gr[L]:null;Ke?(be=yl(Ke.id,Ee.upgrades&&Ee.upgrades[Ke.id]||1).toUpperCase(),ne=Ke.color):be="SYSTEMS RESTORED";break}}J.audio&&J.audio.play(F.kind==="upgrade"||F.kind==="core"?"upgrade":"pickup");let Ge=J.fx;Ge&&(Ge.sparks&&Ge.sparks(F.position,te,c[F.kind],F.kind==="credits"?8:14),(F.kind==="upgrade"||F.kind==="core")&&Ge.shockwave&&Ge.shockwave(F.position,.8,c[F.kind]));let Ye=Y[ee=ee+1&3];Ye.kind=F.kind,Ye.position.copy(F.position),Ye.label=be,Ye.color=ne,Ye.credits=_t,Ye.score=F.kind==="core"?100:F.kind==="upgrade"?50:20,J.events&&J.events.emit("pickupCollected",Ye)}function zt(F,J){return Ft(F,J),F.netId?(F.claimT=1.5,F.attracted=!1,F.velocity.set(0,0,0),!1):!0}function rt(F){for(let J=m.length-1;J>=0;J--)if(m[J].netId===F)return nt(J),!0;return!1}function ue(F,J){if(J=J||n,!(F>0))return;Te+=F;let Ee=J.player,L=J.world,be=!!(Ee&&Ee.alive!==!1&&Ee.position),ne=be?Ee.stats&&Ee.stats.magnetRadius||30:0,_t=ne*ne,Ge=Cl*Cl,Ye=Math.exp(-1.6*F);for(let Ke=m.length-1;Ke>=0;Ke--){let we=m[Ke];if(we.age+=F,we.life!==1/0&&(we.life-=F,we.life<=0)){nt(Ke);continue}if(we.claimT>0){we.claimT-=F,Bt(we,null);continue}let Qt=0,ot=0,bt=0,at=1/0;if(be){if(Qt=Ee.position.x-we.position.x,ot=Ee.position.y-we.position.y,bt=Ee.position.z-we.position.z,at=Qt*Qt+ot*ot+bt*bt,at<Ge){zt(we,J)&&nt(Ke);continue}!we.attracted&&at<_t&&(we.attracted=!0,we.pull=25)}if(we.attracted&&be){let mt=Math.sqrt(at);we.pull=Math.min(we.pull+170*F,(Ee.speed||0)+95);let St=Math.min(mt,we.pull*F);we.position.x+=Qt/mt*St,we.position.y+=ot/mt*St,we.position.z+=bt/mt*St;let X=Ee.position.x-we.position.x,de=Ee.position.y-we.position.y,Ne=Ee.position.z-we.position.z;if(X*X+de*de+Ne*Ne<Ge){zt(we,J)&&nt(Ke);continue}}else if(!we.settled){we.position.addScaledVector(we.velocity,F),we.velocity.multiplyScalar(Ye);let mt=Fe(L,we.position.x,we.position.z);if(we.ground=mt,Number.isFinite(mt)){let St=mt+us;we.position.y>St+.02?we.velocity.y-=28*F:(we.position.y=St,we.velocity.y<0&&(we.velocity.y=0),we.velocity.lengthSq()<.05&&(we.settled=!0))}else we.velocity.lengthSq()<4e-4&&(we.settled=!0)}Bt(we,be?Ee:null)}st();for(let Ke=0;Ke<Yi.length;Ke++)l[Yi[Ke]].commit();f.commit()}let it={};function st(){let F=-1;for(let J=0;J<Yi.length;J++)it[Yi[J]]=-1;for(let J=0;J<m.length;J++){let Ee=m[J];Ee.slot>it[Ee.kind]&&(it[Ee.kind]=Ee.slot),Ee.beacon>F&&(F=Ee.beacon)}for(let J=0;J<Yi.length;J++)l[Yi[J]].mesh.count=it[Yi[J]]+1;f.mesh.count=F+1}function kt(){for(;m.length;)nt(m.length-1);for(let F of Yi)l[F].clear(),l[F].commit();f.clear(),f.commit(),st()}return st(),{spawn:Nt,drop:We,update:ue,clear:kt,list:m,removeNet:rt,meshes:Yi.map(F=>l[F].mesh).concat([f.mesh]),dispose(){for(let F of Yi)l[F].dispose();f.dispose()}}}var Z_=["desert","ice","lava","jungle","ocean","crystal"];function Ll(n){let t=(n>>16&255)/255,o=(n>>8&255)/255,l=(n&255)/255,a=Math.max(t,o,l),f=Math.min(t,o,l),c=(a+f)/2,r=0,m=0;if(a!==f){let i=a-f;m=c>.5?i/(2-a-f):i/(a+f),r=a===t?(o-l)/i+(o<l?6:0):a===o?(l-t)/i+2:(t-o)/i+4,r/=6}return[r,m,c]}function Il(n,t,o){if(t===0)return[o,o,o];let l=o<.5?o*(1+t):o+t-o*t,a=2*o-l,f=c=>(c=(c%1+1)%1,c<1/6?a+(l-a)*6*c:c<.5?l:c<2/3?a+(l-a)*(2/3-c)*6:a);return[f(n+1/3),f(n),f(n-1/3)]}function u0(n,t,o,l){let a=Math.max(n,t,o,1e-6),f=a>1?a:1,c=Math.round(Math.min(1,n/f)*255)<<16|Math.round(Math.min(1,t/f)*255)<<8|Math.round(Math.min(1,o/f)*255),[r,m,i]=Ll(c),_=Il(r+(l.hue||0)/360,Math.min(1,m*(l.sat??1)),Math.min(1,i*(l.light??1)));return[_[0]*f,_[1]*f,_[2]*f]}function Pl(n,t){let[o,l,a]=Ll(n),f=Il(o+(t.hue||0)/360,Math.min(1,l*(t.sat??1)),Math.min(1,a*(t.light??1)));return Math.round(f[0]*255)<<16|Math.round(f[1]*255)<<8|Math.round(f[2]*255)}var d0={skyTop:1,skyHorizon:1,fogColor:1,ambientSky:1,ambientGround:1,wall:1,slope:1,slope2:1,crater:1,lake:1,shore:1,glow:1,glow2:1,color:1,under:1,desert:1,rock:1,sandbags:1,concrete:1,foliage:1,accent:1},p0={height:1,stops:1,ocean:1,land:1,moon:1},h0={props:1,terrain:1,hazard:1};function ps(n,t){if(Array.isArray(n))return n.map(l=>ps(l,t));if(!n||typeof n!="object")return n;let o={};for(let l in n){let a=n[l];h0[l]?o[l]=a&&typeof a=="object"?JSON.parse(JSON.stringify(a)):a:d0[l]&&typeof a=="number"?o[l]=Pl(a,t):p0[l]&&Array.isArray(a)?o[l]=a.map(([f,c])=>[f,typeof c=="number"?Pl(c,t):c]):(l==="c"||l==="emissive")&&Array.isArray(a)&&a.length===3?o[l]=u0(a[0],a[1],a[2],t):o[l]=ps(a,t)}return o}function Q_(n,t,o){let l=co[n]||co.desert,a=t||{},c=!a.hue&&(a.sat??1)===1&&(a.light??1)===1?JSON.parse(JSON.stringify(l)):ps(l,a);if(c.sunColor=l.sunColor,c.id=l.id,o)for(let r in o)o[r]!=null&&(c[r]=o[r]);return c}var co={desert:{id:"desert",name:"DUNE WASTES",skyTop:11034682,skyHorizon:15843466,fogColor:14656622,fogNear:150,fogFar:1250,sunColor:16769200,sunIntensity:3.1,sunElevation:.7,sunAzimuth:2.3,ambientSky:16764828,ambientGround:8010786,ambientIntensity:1.05,gravity:9,traction:1,terrain:{style:"dunes",scale:1/420,height:110,roughness:.45,ridges:.15,plateaus:.8,rim:235},palette:{height:[[-30,7220244],[6,11094047],[24,13134127],[48,14190410],[70,13072964],[100,10902068],[150,10113586],[260,12749926]],slope:9059360,slope2:6170132,slopeLo:.16,slopeHi:.42,strata:1,jitter:.07,noise:9,crater:3021328,shore:null,glow:null},hazard:null,weather:{kind:"dust",color:15250556,count:240,size:2.6,opacity:.2,box:190,wind:[17,.6,7],flutter:1.5},clouds:{color:16043938,opacity:.4,height:345,cover:.5,scale:1500},skyBody:{dir:[-.55,.32,-.77],size:.085,color:14732216},wall:16752736,propColors:{rock:10902068,sandbags:11573868,concrete:10127986,foliage:6978106,accent:16736448},props:{bunker:3,barricade:5,sandbags:5,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:5,hoodoo:4,cactus:3},planetLook:{paint:"mars",stops:[[0,5118988],[.35,10239771],[.6,13597242],[.82,15117678],[1,16177574]],atmo:{c:[1,.6,.32],p:2.4,s:1.5,k:1.035},clouds:!1,emissive:null,moon:[[0,3813418],[.6,8023136],[1,11049612]]}},ice:{id:"ice",name:"FROZEN REACH",skyTop:5211844,skyHorizon:14478584,fogColor:13032426,fogNear:90,fogFar:980,sunColor:15398143,sunIntensity:2.7,sunElevation:.32,sunAzimuth:.6,ambientSky:13822207,ambientGround:5929624,ambientIntensity:1.25,gravity:8,traction:.35,terrain:{style:"glacier",scale:1/400,height:170,roughness:.55,ridges:.8,plateaus:.1,rim:270},palette:{height:[[-30,6200516],[2.5,8832226],[5,13625076],[12,15397624],[60,15922938],[120,14543090],[260,16777215]],slope:6981286,slope2:9225958,slopeLo:.2,slopeHi:.5,strata:0,jitter:.05,noise:6,crater:4872810,lake:8175844,shore:null,glow:null},hazard:null,weather:{kind:"snow",color:16777215,count:300,size:.5,opacity:.9,box:120,wind:[-7,-11,4],flutter:1.2},clouds:{color:16054527,opacity:.62,height:340,cover:.46,scale:1300},skyBody:{dir:[.4,.5,-.76],size:.06,color:13162736},wall:8446207,propColors:{rock:6979220,sandbags:10134696,concrete:11055284,foliage:2775626,accent:8450303},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:4,iceSpike:6,pine:4},planetLook:{paint:"earth",sea:.5,clouds:!0,emissive:null,ocean:[[0,10803442],[.5,7515352],[1,3959964]],land:[[0,15266554],[.4,13294829],[.7,10927311],[1,16777215]],desert:14214898,atmo:{c:[.62,.86,1],p:2.2,s:1.8,k:1.035},moon:[[0,6055024],[.5,11187392],[1,15265524]]}},lava:{id:"lava",name:"MAGMA FIELDS",skyTop:1836292,skyHorizon:9185806,fogColor:6167050,fogNear:70,fogFar:900,sunColor:16752752,sunIntensity:1.9,sunElevation:.36,sunAzimuth:4.1,ambientSky:16738874,ambientGround:3804164,ambientIntensity:.95,gravity:11,traction:1,terrain:{style:"volcanic",scale:1/400,height:150,roughness:.8,ridges:.6,plateaus:.2,rim:245},palette:{height:[[-30,2755076],[1.5,3805192],[4,2367004],[30,3024934],[70,3814450],[120,4866624],[260,6971482]],slope:1446418,slope2:2234904,slopeLo:.2,slopeHi:.5,strata:0,jitter:.09,noise:8,crater:920072,shore:null,glow:16734740},hazard:{type:"lava",damagePerSec:40},weather:{kind:"ash",color:16747066,count:260,size:.42,opacity:1,box:130,wind:[5,4,-3],flutter:1.6,additive:!0},clouds:{color:3807764,opacity:.6,height:330,cover:.44,scale:1200,under:16734752},skyBody:null,sunSize:2.2,wall:16736288,propColors:{rock:2893348,sandbags:6969930,concrete:5919824,foliage:2763298,accent:16738848},props:{bunker:3,barricade:4,sandbags:4,tankWreck:5,crashedHull:1,commTower:2,fuelTank:4,rock:4,basalt:6,vent:3},planetLook:{paint:"rocky",clouds:!1,emissive:[1,.42,.12],stops:[[0,16756800],[.12,14700558],[.22,3936264],[.36,1840660],[.7,3024934],[1,4998208]],atmo:{c:[1,.34,.14],p:2.8,s:1.3,k:1.03},moon:[[0,2235418],[.6,5129280],[1,8023654]]}},jungle:{id:"jungle",name:"TOXIC JUNGLE",skyTop:3110534,skyHorizon:12376238,fogColor:8824964,fogNear:70,fogFar:860,sunColor:16773828,sunIntensity:2.8,sunElevation:.95,sunAzimuth:5.3,ambientSky:13431492,ambientGround:2640410,ambientIntensity:1.1,gravity:10,traction:1,terrain:{style:"hills",scale:1/380,height:120,roughness:.6,ridges:.4,plateaus:.1,rim:210},palette:{height:[[-30,2763282],[.5,3947544],[3,3825178],[18,2913314],[45,3436582],[80,5138996],[120,6975058],[260,9079414]],slope:4867638,slope2:3824170,slopeLo:.22,slopeHi:.52,strata:0,jitter:.08,noise:7,crater:1972752,shore:5921316,glow:null},hazard:{type:"toxic",damagePerSec:15},weather:{kind:"spores",color:12124010,count:200,size:.34,opacity:1,box:120,wind:[2,1.2,-1.5],flutter:2.2,additive:!0},clouds:{color:14477522,opacity:.55,height:340,cover:.48,scale:1300},skyBody:{dir:[-.35,.42,.84],size:.16,color:14081220},wall:10157920,propColors:{rock:5921352,sandbags:9079386,concrete:8027248,foliage:3115580,accent:4259792},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:2,alienTree:7,fern:5,mushroom:3},planetLook:{paint:"earth",sea:.47,clouds:!0,emissive:null,ocean:[[0,3963470],[.5,2248762],[1,797214]],land:[[0,4099628],[.35,2780190],[.6,4880938],[.85,6978122],[1,13686976]],desert:6983228,atmo:{c:[.55,.92,.6],p:2.2,s:1.8,k:1.035},moon:[[0,3815988],[.5,9079420],[1,13158584]]}},ocean:{id:"ocean",name:"ARCHIPELAGO",skyTop:2582204,skyHorizon:12772086,fogColor:11194600,fogNear:220,fogFar:1550,sunColor:16775920,sunIntensity:3.2,sunElevation:1,sunAzimuth:1.4,ambientSky:12903167,ambientGround:2775674,ambientIntensity:1,gravity:9,traction:1,terrain:{style:"islands",scale:1/360,height:120,roughness:.5,ridges:.3,plateaus:.2,rim:165},palette:{height:[[-45,664640],[-18,1592940],[-4,3837080],[-.5,12103816],[.5,15259810],[4,14469264],[9,6202422],[40,3835946],[80,6978134],[140,9342076],[260,11052186]],slope:5920328,slope2:7236184,slopeLo:.22,slopeHi:.5,strata:0,jitter:.06,noise:5,crater:2762272,shore:null,glow:null},hazard:{type:"water",damagePerSec:0,slow:.45},weather:{kind:"mist",color:16777215,count:110,size:3.2,opacity:.12,box:200,wind:[9,.5,5],flutter:1},clouds:{color:16777215,opacity:.75,height:350,cover:.52,scale:1500},skyBody:{dir:[.62,.22,-.75],size:.22,color:11059432},wall:6351103,propColors:{rock:6973018,sandbags:11839108,concrete:10132114,foliage:3840570,accent:16769120},props:{bunker:3,barricade:4,sandbags:4,tankWreck:3,crashedHull:1,commTower:2,fuelTank:3,rock:4,palm:7},planetLook:{paint:"earth",sea:.6,clouds:!0,emissive:null,ocean:[[0,2788048],[.5,1401e3],[1,404064]],land:[[0,4889146],[.4,3832362],[.7,9075280],[1,14737616]],desert:14207120,atmo:{c:[.35,.62,1],p:2.2,s:2.2,k:1.035},moon:[[0,3815998],[.5,9211024],[1,14737632]]}},crystal:{id:"crystal",name:"CRYSTAL SPIRES",skyTop:1706556,skyHorizon:10510540,fogColor:6040702,fogNear:110,fogFar:1050,sunColor:13955839,sunIntensity:2.4,sunElevation:.6,sunAzimuth:3.3,ambientSky:13279999,ambientGround:3414614,ambientIntensity:1.15,gravity:5,traction:1,terrain:{style:"plateaus",scale:1/420,height:150,roughness:.5,ridges:.5,plateaus:1,rim:240},palette:{height:[[-30,1970230],[5,2890316],[30,4597870],[64,6175888],[100,8149682],[140,10124496],[260,13152496]],slope:2758206,slope2:4202586,slopeLo:.2,slopeHi:.48,strata:.6,jitter:.08,noise:6,crater:1182236,shore:null,glow:11559167,glow2:5300479},hazard:null,weather:{kind:"glitter",color:10547455,count:220,size:.3,opacity:1,box:120,wind:[1.5,.8,1],flutter:1.8,additive:!0,twinkle:3},clouds:{color:12884712,opacity:.38,height:345,cover:.52,scale:1400},skyBody:{dir:[.5,.36,.79],size:.2,color:14708928},wall:13664511,propColors:{rock:4863078,sandbags:9075354,concrete:8024200,foliage:8014512,accent:6353151},props:{bunker:3,barricade:4,sandbags:4,tankWreck:4,crashedHull:1,commTower:2,fuelTank:3,rock:3,crystal:7,spire:3},planetLook:{paint:"rocky",clouds:!1,emissive:[.5,.28,.85],stops:[[0,1378344],[.3,3807850],[.55,6961834],[.75,10514656],[.9,14201087],[1,8450303]],atmo:{c:[.78,.48,1],p:2.4,s:1.7,k:1.035},moon:[[0,2761272],[.5,6969990],[1,12101848]]}}};var _r=Math.PI/180,Ei={cruise:70,boostSpeed:150,brakeSpeed:25,turnRate:1.8,boostDrain:.24,fireRate:7,damage:10,boltSpeed:450,boltLife:1.7,maxHull:100,maxShield:100,shieldRegen:14,shieldRegenDelay:3,maxMissiles:6,missileDamage:60,magnetRadius:30},Dl=.13,m0=.6,g0=.3,_0=6,v0=2.4,Nl=1.9,Qr=4,E0=1.7,x0=.7,Ul=40,S0=10,Ol=9,M0=3,T0=.1,b0=3.2,R0=2,A0=24,Fl=1.1,y0=75,Hl=27,w0=.45,C0=.05,P0=.2,L0=1,I0=.4,D0=900,Bl=700,Gl=900,N0=1050,kl=.6,U0=Math.cos(4*_r),Vl=Math.cos(6*_r),zl=Math.cos(18*_r),O0=Math.cos(25*_r),F0=Math.cos(9*_r),hs=320,Wl=5*_r,H0=.3,Xl=new oe(-2,-.08,-1.95),ql=new oe(2,-.08,-1.95),Pa=new oe(0,-.42,-3.05),B0=new oe(-1.3,-.55,-.5),G0=new oe(1.3,-.55,-.5),Yl=new Je(.35,2.4,3.2),k0=new Je(1.1,1.7,4.4),ms=new Je(.37,.89,1),Kl=new Je(3,1.5,.5),V0=new Je(1.6,2.2,2.6),z0=new Je(2.4,2.6,3.2),W0=new Je(.6,.65,.75);function $o(n,t,o,l){let a=n.index?n.toNonIndexed():n;for(let r of Object.keys(a.attributes))r!=="position"&&r!=="normal"&&a.deleteAttribute(r);a.attributes.normal||a.computeVertexNormals();let f=a.attributes.position.count,c=new Float32Array(f*3);for(let r=0;r<f;r++)c[r*3]=t,c[r*3+1]=o,c[r*3+2]=l;return a.setAttribute("color",new Ti(c,3)),a}function jl(n,t,o,l){let a=n.attributes.position,f=n.attributes.color;for(let c=0;c<a.count;c++){let r=Math.pow(1-Vt((a.getZ(c)-t)/(o-t),0,1),l);f.setXYZ(c,f.getX(c)*r,f.getY(c)*r,f.getZ(c)*r)}return n}var On=(n,t,o,l)=>(n.translate(t,o,l),n),No=n=>(n.rotateX(Math.PI/2),n),Ki=(n,t,o)=>new Wi(n,t,o);function Zl(n){let t=new ur;t.moveTo(n[0],n[1]);for(let o=2;o<n.length;o+=2)t.lineTo(n[o],n[o+1]);return t.closePath(),t}function X0(n,t,o,l,a,f,c,r){let m=new oe(n,t,o),i=new oe(l,a,f),_=new oe().subVectors(i,m),E=Ki(c,r,_.length());return E.applyQuaternion(new Nn().setFromUnitVectors(new oe(0,0,1),_.normalize())),On(E,(n+l)/2,(t+a)/2,(o+f)/2)}function q0(){let n=[],t=[],o=[],l=(ue,it)=>n.push($o(ue,it[0],it[1],it[2])),a=(ue,it)=>t.push($o(ue,it[0],it[1],it[2])),f=[.8,.82,.88],c=[.6,.63,.7],r=[.2,.22,.26],m=[.14,.15,.18],i=[.12,.52,.7],_=[.95,.42,.12],E=[.85,.86,.9],y=[.35,2,2.8],s=[.3,1.5,2.1],C=[1.2,2.6,3.2],te=[[0,-2.95],[.42,-2.9],[.6,-2.55],[.74,-1.6],[.78,-.5],[.72,.6],[.6,1.5],[.44,2.3],[.26,2.85],[.08,3.2],[0,3.28]],B=new Hr(te.map(ue=>new so(ue[0],ue[1])),10);B.rotateX(-Math.PI/2),B.scale(1,.72,1),l(B,f),l(On(Ki(.34,.26,2.3),0,.5,1.15),c),l(On(Ki(.5,.16,.8),0,-.4,-1.1),r),l(On(No(new Cn(.06,.06,.8,6)),0,-.42,-2.6),m),l(On(Ki(.05,.4,.05),0,.82,1.7),r);for(let ue of[-1,1]){let it=new Fr(Zl([ue*.55,-.5,ue*3.75,1.25,ue*3.95,1.95,ue*.55,2.35]),{depth:.12,bevelEnabled:!0,bevelThickness:.035,bevelSize:.05,bevelSegments:1});it.rotateX(Math.PI/2),it.translate(0,-.06,0),l(it,c),l(On(Ki(.9,.04,.42),ue*3.2,0,1.62),i),a(X0(ue*.62,0,-.53,ue*3.74,0,1.2,.07,.05),y),l(On(No(new Cn(.46,.5,2.7,12)),ue*.98,-.1,1.6),c),l(On(No(new Cn(.53,.53,.2,12)),ue*.98,-.1,.22),r),l(On(No(new Cn(.41,.47,.42,12)),ue*.98,-.1,3.13),r),a(On(new Bn(.42,.045,5,14),ue*.98,-.1,3.35),y),l(On(No(new Cn(.17,.2,1.4,8)),ue*2,-.08,.35),r),l(On(No(new Cn(.06,.07,1.5,6)),ue*2,-.08,-1.05),m),a(On(No(new Cn(.085,.085,.12,6)),ue*2,-.08,-1.82),C);let st=new Fr(Zl([0,0,1.35,0,1.5,1.15,1.05,1.18]),{depth:.08,bevelEnabled:!1});st.translate(0,0,-.04),st.rotateY(-Math.PI/2),st.rotateZ(-ue*.3),st.translate(ue*.98,.3,1.45),l(st,i),a(On(Ki(.07,.05,.42),ue*1.32,1.42,2.72),y);let kt=Ki(.95,.05,.42);kt.rotateY(ue*.35),kt.translate(ue*.62,-.02,-1.7),l(kt,c),l(On(Ki(.08,.22,.7),ue*1.3,-.28,-.1),r),l(On(No(new Cn(.11,.11,1.3,8)),ue*1.3,-.5,-.2),E);let F=new Xi(.11,.3,8);F.rotateX(-Math.PI/2),F.translate(ue*1.3,-.5,-1),l(F,_),l(On(Ki(.16,.12,.85),ue*3.88,-.12,1.6),r),o.push($o(On(new Pi(.13,0),ue*3.9,-.06,1.15),ue<0?3:.3,ue<0?.25:3,ue<0?.2:.55)),a(On(Ki(.04,.05,2.2),ue*.78,.02,.2),s),a(On(Ki(.035,.035,2),ue*.54,.36,-.95),s)}a(On(Ki(.06,.035,1.9),0,.64,1.15),s),o.push($o(On(new Pi(.1,0),0,.7,2.3),2.6,2.6,2.6));let Me=new Gr({vertexColors:!0,metalness:.5,roughness:.42,flatShading:!0}),Y=new Gr({color:729650,metalness:.9,roughness:.1,emissive:new Je(.03,.2,.3)}),ee=new zi({vertexColors:!0}),Te=new zi({vertexColors:!0}),Ce=new zi({vertexColors:!0,transparent:!0,blending:Hn,depthWrite:!1,side:Mi,fog:!1}),Fe=new Ji(.5,14,7,0,Math.PI*2,0,Math.PI/2);Fe.scale(1.12,.95,2.5),Fe.translate(0,.33,-.95);let nt=new Xi(.38,1,12,1,!0);nt.rotateX(Math.PI/2),nt.translate(0,0,.5);let ut=new Xi(.2,.7,10,1,!0);ut.rotateX(Math.PI/2),ut.translate(0,0,.35);let Nt=new ma(.37,14),We=bn([jl($o(nt,.45,1.8,2.8),0,1,1.3),jl($o(ut,1.6,2.5,3.2),0,.7,1),$o(Nt,1.1,2,2.8)]),Bt=new Qi,Ft=[new wn(bn(n),Me),new wn(Fe,Y),new wn(bn(t),ee),new wn(bn(o),Te)];for(let ue of Ft)Bt.add(ue);let zt=[];for(let ue of[-1,1]){let it=new wn(We,Ce);it.position.set(ue*.98,-.1,3.35),it.renderOrder=2,Bt.add(it),zt.push(it)}let rt=0;return Bt.traverse(ue=>{ue.isMesh&&(rt+=(ue.geometry.index?ue.geometry.index.count:ue.geometry.attributes.position.count)/3)}),{group:Bt,engines:zt,hullMat:Me,engineMat:Ce,navMat:Te,tris:rt}}function iv(n){let t=q0(),o=new Qi;o.name="player";let l=new Qi;l.name="player-visual",l.add(t.group),o.add(l),o.userData.engines=t.engines,o.userData.visual=l,o.userData.bank=0,o.userData.triangles=t.tris,n.scene&&n.scene.add(o);let a=o.position,f=o.quaternion,c=new oe,r={},m={},i=null,_=n,E=0,y=0,s=0,C=0,te=0,B=0,Me=!1,Y=0,ee=0,Te=0,Ce=0,Fe=0,nt=0,ut=0,Nt=0,We=0,Bt=0,Ft=0,zt=0,rt=1,ue=0,it=0,st=0,kt=0,F=0,J=0,Ee=0,L=0,be=0,ne=0,_t=!0,Ge=!1,Ye=new oe,Ke=new oe,we=new oe,Qt=new oe,ot=new oe,bt=new oe,at=new oe,mt=new oe,St=new oe,X=new oe,de=new oe,Ne=new oe,re=new oe,Xe=new oe,ke=new oe,x=new oe,S=new Nn,A=new Nn,P=new Vi,O=new Fi,G=new oe,Pe=new oe(0,1,0),Oe=new oe(0,0,1),At={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1},ge={speed:450,damage:10,life:1.7,color:Yl,size:1,homing:0,target:null},Ve={speed:120,maxSpeed:330,accel:280,turnRate:3.3,damage:60,splash:16,life:4.5,color:null},Et=[];for(let b=0;b<8;b++)Et.push({amount:0,dir:new oe,shieldOnly:!1,source:null});let Ut=0,T={object:o,position:a,velocity:c,quaternion:f,radius:2.6,alive:!0,hull:100,maxHull:100,shield:100,maxShield:100,energy:1,missiles:6,maxMissiles:6,speed:0,throttle01:0,boosting:!1,mode:"space",altitude:0,weaponName:"BLASTER",lockTarget:null,lockProgress:0,locked:!1,aimTarget:null,aimPoint:new oe,stats:r,upgrades:m,lastUpgrade:null,bank:0,boundaryWarning:0,hazard:null,invuln:0,jumpReady:1,pw:{laser:0,aegis:0,net:0,nets:0,infinity:0,overdrive:0,damage:0,storm:0,nano:0,netted:0},forward(b){return(b||new oe).set(0,0,-1).applyQuaternion(f)},up(b){return(b||new oe).set(0,1,0).applyQuaternion(f)},right(b){return(b||new oe).set(1,0,0).applyQuaternion(f)},update:K,setMode:Ae,placeAt:me,damage:Se,applyPickup:q,applyUpgrade:Qn,setVisible:ie,reset:z,setGear:jn,gearName:""};function Yt(b){let H=_.audio;H&&H.play&&H.play(b)}let Lt=b=>m[b]|0,En={};function Kn(){let b=Lt("engine"),H=Lt("plasma"),j=Lt("regen"),V=Lt("missiles"),ae=i||En,w=N=>+ae[N]||0;r.cruise=Ei.cruise*(1+.07*b)*Math.max(.5,1+w("cruise")),r.boostSpeed=Ei.boostSpeed*(1+.08*b)*Math.max(.5,1+w("boost")),r.brakeSpeed=Ei.brakeSpeed,r.turnRate=Ei.turnRate*(1+.06*b)*Math.max(.5,1+w("turn")),r.boostDrain=Ei.boostDrain*(1-.15*b)*Math.max(.1,1-w("drain")),r.energyRegen=Dl*Math.max(.3,1+w("eregen")),r.infBoost=w("infboost")>0,r.fireRate=Ei.fireRate*(1+.2*Lt("rapid"))*Math.max(.25,1+w("rof")),r.plasma=H,r.damage=Ei.damage*(1+.15*Lt("power"))*(1+.35*H)*Math.max(.25,1+w("dmg")),r.boltSpeed=Ei.boltSpeed*Math.max(.5,1+w("bspd")),r.boltSize=1+.3*H+w("bsize"),r.boltLife=Ei.boltLife*Math.max(.5,1+w("blife")),r.spread=Lt("spread")+Math.round(w("spread")),r.twin=Math.max(Lt("twin"),Math.round(w("twin"))),r.homing=Math.min(1,.15*Lt("homing")+w("homing")),r.maxHull=Math.max(30,Ei.maxHull+25*Lt("hull")+w("hull")),r.maxShield=Math.max(10,Ei.maxShield+25*Lt("shield")+w("shield")),r.shieldRegen=Ei.shieldRegen*(1+.4*j)*Math.max(.2,1+w("sregen")),r.shieldRegenDelay=Math.max(.4,Ei.shieldRegenDelay-.6*j-w("sdelay")),r.maxMissiles=Math.max(1,Ei.maxMissiles+2*V+Math.round(w("mis"))),r.missileDamage=Ei.missileDamage*(1+.25*V)*Math.max(.3,1+w("misdmg")),r.missileSpeedK=Math.max(.5,1+w("misspd")),r.missileSplash=16*Math.max(.3,1+w("missplash")),r.magnetRadius=Ei.magnetRadius+25*Lt("magnet")+w("magnet"),r.armor=Math.min(.6,.1*Lt("armor")+w("armor")),r.lockTime=kl*Math.max(.25,1-w("lock")-w("mislock")),r.hullRegen=w("regen"),r.jumpK=1+w("jump"),r.hoverK=Math.max(.5,1+w("hover")),r.hazardResist=Vt(w("hazard"),0,1),r.boltColor=_&&_.gear&&_.gear.boltColor?_.gear.boltColor:null,T.maxHull=r.maxHull,T.maxShield=r.maxShield,T.maxMissiles=r.maxMissiles}function jn(b){let H=T.maxHull>0?T.hull/T.maxHull:1,j=T.maxShield>0?T.shield/T.maxShield:1,V=T.maxMissiles>0?T.missiles/T.maxMissiles:1;i=b&&Object.keys(b).length?b:null,Kn(),T.alive&&(T.hull=Math.max(1,Math.round(T.maxHull*H)),T.shield=Math.round(T.maxShield*j),T.missiles=Math.round(T.maxMissiles*V)),Zn()}function Zn(){if(T.gearName){T.weaponName=T.gearName;return}let b=Lt("twin"),H=Lt("plasma")>0?"PLASMA":"BLASTER";b>=2?H="TRI "+H:b===1&&(H="TWIN "+H),Lt("spread")>0&&(H+=" + SPREAD"),Lt("homing")>0&&(H="SEEKER "+H),T.weaponName=H}function Qn(b){let H=gr[b];if(!H)return!1;let j=m[b]|0;if(j>=H.maxLevel)return!1;m[b]=j+1;let V=T.maxHull,ae=T.maxShield,w=T.maxMissiles;return Kn(),T.hull=Math.min(T.maxHull,T.hull+(T.maxHull-V)+(b==="hull"?25:0)),T.shield=b==="shield"?T.maxShield:Math.min(T.maxShield,T.shield+(T.maxShield-ae)),T.missiles=b==="missiles"?T.maxMissiles:Math.min(T.maxMissiles,T.missiles+(T.maxMissiles-w)),T.lastUpgrade=b,Zn(),!0}function q(b){switch(b){case"repair":{let H=Math.max(0,Math.min(T.maxHull-T.hull,Math.max(30,T.maxHull*.35)));return T.hull+=H,H}case"shield":{let H=Math.max(0,T.maxShield-T.shield);return T.shield=T.maxShield,Nt=0,H}case"missiles":{let H=Math.max(0,Math.min(T.maxMissiles-T.missiles,4));return T.missiles+=H,H}case"energy":return T.energy=1,Me=!1,1;case"upgrade":{let H=wl(_.rng,m,1);return H.length&&Qn(H[0])?H[0]:(T.hull=T.maxHull,T.shield=T.maxShield,T.missiles=T.maxMissiles,null)}default:return 0}}function Se(b,H,j){if(!T.alive||!(b>0))return 0;let V=j==="hazard";if(!V&&T.invuln>0)return 0;if(T.pw.aegis>0)return!V&&_.fx&&_.fx.shieldHit&&(H&&typeof H.x=="number"?re.subVectors(H,a):re.set(0,0,-1).applyQuaternion(f),re.normalize(),Xe.copy(a).addScaledVector(re,T.radius*2.2),_.fx.shieldHit(Xe,re)),0;if(_.gear&&(b=_.gear.onPlayerDamage(b,j,H),!(b>0)))return 0;V&&r.hazardResist>0&&(b*=1-r.hazardResist),b*=1-(r.armor||0),H&&typeof H.x=="number"?re.set(H.x-a.x,H.y-a.y,H.z-a.z):j&&j.position?re.subVectors(j.position,a):V?re.set(0,-1,0):re.set(0,0,-1).applyQuaternion(f),re.lengthSq()<1e-8&&re.set(0,0,-1).applyQuaternion(f),re.normalize();let ae=Math.min(Math.max(0,T.shield),b);T.shield-=ae;let w=b-ae;T.hull-=w,Nt=r.shieldRegenDelay;let N=w<=1e-6;V||(T.invuln=N?C0:P0);let lt=_.fx;Xe.copy(a).addScaledVector(re,T.radius*1.15),lt&&(ae>0&&lt.shieldHit&&lt.shieldHit(Xe,re),w>0&&lt.sparks&&lt.sparks(Xe,re,Kl,10)),w>0&&(ne=1),(!V||Ft<=0)&&(Yt(N?"shieldHit":"hit"),V&&(Ft=.8));let ye=Et[Ut=Ut+1&7];if(ye.amount=b,ye.dir.copy(re),ye.shieldOnly=N,ye.source=j||null,_.events&&_.events.emit("playerHit",ye),T.hull<=0&&_.gear){let $e=_.gear.tryPhoenix();if($e>0)return T.hull=Math.max(1,T.maxHull*$e),T.shield=T.maxShield,T.invuln=2,b}return T.hull<=0?Qe():T.hull<T.maxHull*.25&&ue<=0&&(Yt("alarm"),ue=5),b}function Qe(){if(!T.alive)return;T.alive=!1,T.hull=0,T.boosting=!1,I(),T.aimTarget=null;let b=_.fx;b&&(b.explosion&&b.explosion(a,3.2,z0),b.debris&&b.debris(a,26,W0),b.shockwave&&b.shockwave(a,2.4,ms)),Yt("explosionL"),o.visible=!1,_.events&&_.events.emit("playerDied",{position:a.clone()})}function ct(b,H,j){let V=r,ae=T.pw.infinity>0||V.infBoost;T.pw.netted>0&&(j*=.3),T.mode==="hover"&&(j*=V.hoverK||1),T.boosting=!!H.boost&&(ae||!Me&&T.energy>0),T.boosting?(ae?(T.energy=1,Me=!1):(T.energy-=V.boostDrain*b,T.energy<=0&&(T.energy=0,Me=!0)),Y=0):(Y+=b,Y>m0&&(T.energy=Math.min(1,T.energy+(V.energyRegen||Dl)*b)),Me&&T.energy>=g0&&(Me=!1));let w=(T.boosting?V.boostSpeed*(ae?1.22:1):H.brake?V.brakeSpeed:V.cruise)*j;B=no(B,w,w>B?T.boosting?2.2:1.3:2.6,b)}function pt(b,H){let j=r;ct(b,H,1),Ye.set(0,0,-1).applyQuaternion(f),Ke.set(0,1,0).applyQuaternion(f),we.set(1,0,0).applyQuaternion(f);let V=j.turnRate*(T.boosting?.82:H.brake?1.2:1),ae=Vt(H.steerY||0,-1,1)*V,w=-Vt(H.steerX||0,-1,1)*V;T.boundaryWarning=0;let N=_.world;if(N&&N.bounds&&N.bounds.radius>0){let Rt=N.bounds.center||G,en=N.bounds.radius;ot.subVectors(Rt,a);let ht=ot.length();if(T.boundaryWarning=as(en*.9,en,ht),ht>en){let dt=Vt((ht-en)/180,.15,1);ot.multiplyScalar(1/ht);let Dt=ot.dot(we),yt=ot.dot(Ke),wt=ot.dot(Ye),Ct=Math.atan2(-Dt,wt),tt=Math.atan2(yt,Math.sqrt(Dt*Dt+wt*wt));w=w*(1-.75*dt)+Vt(Ct*1.6,-1,1)*V*dt,ae=ae*(1-.75*dt)+Vt(tt*1.6,-1,1)*V*dt}}E=no(E,ae,10,b),y=no(y,w,10,b);let lt=Math.sqrt(Math.max(0,1-Ye.y*Ye.y)),ye=Math.atan2(we.y,Ke.y);s=no(s,Vt(-v0*ye,-Nl,Nl)*lt,6,b),P.set(E*b,y*b,s*b,"YXZ"),f.multiply(S.setFromEuler(P)).normalize(),Ye.set(0,0,-1).applyQuaternion(f);let $e=1-Math.exp(-_0*b);c.x+=(Ye.x*B-c.x)*$e,c.y+=(Ye.y*B-c.y)*$e,c.z+=(Ye.z*B-c.z)*$e,a.addScaledVector(c,b);let ft=N&&N.planet;T.altitude=ft&&ft.position?Math.max(0,a.distanceTo(ft.position)-(ft.radius||0)):0}function Gt(b,H){let j=r,V=_.world;ct(b,H,rt);let ae=j.turnRate*(T.boosting?.85:1),w=-Vt(H.steerX||0,-1,1)*ae;if(T.boundaryWarning=0,V&&V.bounds&&V.bounds.radius>0){let zn=V.bounds.center||G,ro=V.bounds.radius,bo=zn.x-a.x,Ro=zn.z-a.z,uo=Math.sqrt(bo*bo+Ro*Ro);if(T.boundaryWarning=as(ro*.9,ro,uo),uo>ro){let Go=Vt((uo-ro)/120,.15,1),ao=ss(Math.atan2(-bo,-Ro)-C);w=w*(1-.75*Go)+Vt(ao*1.6,-1,1)*ae*Go}}y=no(y,w,9,b),C=ss(C+y*b),te=no(te,Vt(H.steerY||0,-1,1)*x0,4.5,b),E=0,s=0,P.set(te,C,0,"YXZ"),f.setFromEuler(P);let N=-1/0,lt=-1/0;V&&V.heightAt&&(N=V.heightAt(a.x,a.z),lt=V.heightAt(a.x+c.x*.25,a.z+c.z*.25),Number.isFinite(N)||(N=-1/0),Number.isFinite(lt)||(lt=N));let ye=Math.max(N,lt),$e=Number.isFinite(N)&&Number.isFinite(lt)?Vt((lt-N)/.25,-80,80):0,ft=!1;Ge=!1;let Rt=V?V.hazardLevel:null;if(Rt!=null&&Number.isFinite(Rt)&&ye<Rt&&(Ge=!0,ye=Rt,$e=0,V.hazardAt)){ke.set(a.x,Rt-.5,a.z);let zn=V.hazardAt(ke);ft=!!(zn&&zn.damagePerSec>0)}let en=ft?E0:Qr,ht=a.y-ye,dt=Math.cos(te),Dt=-Math.sin(C)*dt,yt=-Math.cos(C)*dt,wt=1-Math.exp(-b0*an(V)*b);if(c.x+=(Dt*B-c.x)*wt,c.z+=(yt*B-c.z)*wt,H.jump&&Ce<=0){c.y=Math.max(c.y,0)+A0*(j.jumpK||1),Ce=Fl,Fe=.35,Yt("jump");let zn=_.fx;zn&&zn.shockwave&&Number.isFinite(ye)&&ht<12&&(Qt.set(a.x,ye+.3,a.z),zn.shockwave(Qt,.45,ms))}let Ct=-9;V&&V.gravityAt&&(V.gravityAt(a,St),Ct=St.y),Ct*=R0;let tt=Ct,$t=c.y,In=$t-$e,$n=B*Math.sin(te),di=te>.06;if(di&&(tt-=Ct*Math.min(1,te/.3),$n>$t&&(tt+=($n-$t)*M0)),Fe>0||di||ht>en+9||In>4&&ht>en+.8)te<-.06&&$t>$n&&(tt+=($n-$t)*2.2),ht<en+3&&In<0&&(tt+=Ul*Math.max(0,en-ht)-Ol*1.2*In);else{tt-=Ct;let zn=en-ht;tt+=(zn>0?Ul:S0)*zn-Ol*In}if(tt-=$t*T0,c.y+=tt*b,a.addScaledVector(c,b),Number.isFinite(ye)){let zn=ye+(ft?-.4:.9);a.y<zn&&(a.y=zn,c.y<$e&&(c.y=Math.max(0,$e)))}T.altitude=Number.isFinite(ye)?a.y-ye:0,st-=b,Ge&&!ft&&T.altitude<en+2.5&&B>35&&st<=0&&_.fx&&_.fx.sparks&&(st=.06,Qt.set(a.x,ye+.15,a.z),_.fx.sparks(Qt,Pe,V0,3))}function an(b){if(!b)return 1;if(typeof b.traction=="number")return b.traction;let H=b.envId&&co[b.envId];return H&&typeof H.traction=="number"?H.traction:1}function sn(b){if(!T.alive||T.mode!=="hover"||nt>0||!b)return;let H=b.strength>0?b.strength:1,j=H<6?H*y0:H,V=0,ae=1,w=0,N=b.dir;if(N&&(N.x||N.y||N.z)){let ye=Math.sqrt(N.x*N.x+N.y*N.y+N.z*N.z);V=N.x/ye,ae=N.y/ye,w=N.z/ye}c.y<0&&(c.y=0),c.x+=V*j,c.y+=ae*j,c.z+=w*j,Fe=1.2,nt=.6,Yt("jumpPad");let lt=_.fx;lt&&lt.shockwave&&lt.shockwave(b.position||a,1.2,ms)}n.events&&n.events.on&&n.events.on("jumpPad",sn);function It(){let b=_.world;if(!(!b||!b.collideSphere))for(let H=0;H<3;H++){let j=b.collideSphere(a,T.radius,at);if(!(j>0))break;at.lengthSq()<1e-8&&(c.lengthSq()>1e-6?at.copy(c).negate():at.set(0,1,0)),at.normalize(),a.addScaledVector(at,Math.min(j,20)+.02);let V=c.dot(at);if(V>=0)continue;let ae=-V;if(!(T.mode==="hover"&&at.y>.62)&&ae>Hl){if(c.addScaledVector(at,-V*(1+w0)),B*=.55,T.mode==="space"?(we.set(1,0,0).applyQuaternion(f),Ke.set(0,1,0).applyQuaternion(f),y-=at.dot(we)*2.6,E+=at.dot(Ke)*2.6):y-=(at.x*Math.cos(C)-at.z*Math.sin(C))*2.6,ut<=0&&(ut=.4,mt.copy(a).addScaledVector(at,-T.radius),T.damage((ae-Hl)*.55+3,mt,"collision"),_.fx&&_.fx.sparks&&_.fx.sparks(mt,at,Kl,16),!T.alive))return}else c.addScaledVector(at,-V)}}function ln(b){rt=1,T.hazard=null;let H=_.world;if(!H||!H.hazardAt){We=0;return}ke.copy(a),T.mode==="hover"&&(ke.y-=T.radius*.85);let j=H.hazardAt(ke);if(!j){We=0,Bt=0;return}T.hazard=j.type||"hazard",(j.slow>0||j.type==="water")&&(rt=1-Vt(j.slow>0?j.slow:.45,0,.9));let V=j.damagePerSec||0;if(V>0){if(We+=V*b,Bt-=b,Bt<=0){Bt=I0;let ae=We;We=0,T.damage(ae,null,"hazard")}zt-=b,zt<=0&&_.fx&&_.fx.smoke&&(zt=.15,_.fx.smoke(a,.9))}}function mn(b,H,j){let V=b.radius||0,ae=b.position.x-a.x,w=b.position.y-a.y,N=b.position.z-a.z,lt=ae*ae+w*w+N*N,ye=j+V;if(lt>ye*ye)return!1;let $e=ae*Ye.x+w*Ye.y+N*Ye.z;if($e<=0)return!1;let ft=$e*Math.sqrt(Math.max(0,1-H*H))/H+V*.75;return lt-$e*$e<=ft*ft}function I(){T.lockTarget=null,T.locked=!1,T.lockProgress=0,J=0}function fe(b,H){it-=b;let j=T.lockTarget;j&&(j.alive===!1||!j.position||!mn(j,T.locked?O0:zl,T.locked?N0:Gl))&&(j=null),!j&&H&&(j=H.nearestInCone(a,Ye,zl,Gl),j&&(j.alive===!1||!j.position)&&(j=null)),j!==T.lockTarget&&(T.lockTarget=j,T.locked=!1,J=0,j&&it<=0&&(Yt("lock"),it=.3));let V=r.lockTime||kl;j&&!T.locked&&(J+=b,J>=V&&(T.locked=!0,Yt("locked"))),T.lockProgress=j?T.locked?1:J/V:0}function _e(b,H,j){de.copy(j).applyQuaternion(A).add(a),ot.subVectors(X,de),ot.lengthSq()<1e-6&&ot.copy(Ye),ot.normalize(),b.fireBolt("player",de,ot,ge),H&&H.muzzle&&H.muzzle(de,ot,ge.color,c)}function le(b,H,j){let V=r,ae=_.fx;A.copy(f).multiply(l.quaternion),ge.speed=j,ge.life=V.boltLife,ge.size=V.boltSize,ge.homing=V.homing,ge.target=V.homing>0?H||(T.locked?T.lockTarget:null):null,ge.color=V.boltColor||(V.plasma>0?k0:Yl);let w=T.pw.damage>0?2:1;if(ge.damage=V.damage*w*(V.twin>=2?.75:V.twin===1?.8:1),V.twin>=1?(_e(b,ae,Xl),_e(b,ae,ql),V.twin>=2&&_e(b,ae,Pa)):(kt^=1,_e(b,ae,kt?ql:Xl)),V.spread>0){ge.damage=V.damage*.55*w,ge.life=V.boltLife*.65,ge.size=V.boltSize*.85,ge.homing=0,ge.target=null,de.copy(Pa).applyQuaternion(A).add(a),ot.subVectors(X,de).normalize(),Ne.set(0,1,0).applyQuaternion(A);for(let N=1;N<=V.spread;N++)Qt.copy(ot).applyAxisAngle(Ne,N*Wl),b.fireBolt("player",de,Qt,ge),Qt.copy(ot).applyAxisAngle(Ne,-N*Wl),b.fireBolt("player",de,Qt,ge)}ee+=1/(V.fireRate*(T.pw.overdrive>0?2:1)),Yt("laser")}function Re(b){let H=T.pw,j=_.powers,V=T.locked&&T.lockTarget&&T.lockTarget.alive!==!1?T.lockTarget:null;if(A.copy(f).multiply(l.quaternion),H.nets>0&&j&&j.launchNet){Te=.6,de.copy(Pa).applyQuaternion(A).add(a),j.launchNet(de,Ye,V||T.aimTarget,Math.max(60,B)),--H.nets<=0&&(H.net=0);return}let ae=H.storm>0;if(Te=ae?.13:H0,!ae&&T.missiles<=0||!b||!b.fireMissile){Yt("click");return}F^=1,de.copy(F?G0:B0).applyQuaternion(A).add(a);let w=r.missileSpeedK||1;Ve.speed=(Math.max(60,B)+45)*w,Ve.maxSpeed=330*w,Ve.turnRate=3.3*(.5+.5*w),Ve.splash=r.missileSplash||16,Ve.damage=r.missileDamage*(H.damage>0?2:1),b.fireMissile("player",de,Ye,V||(ae?T.aimTarget:null),Ve),ae||T.missiles--}function Be(b,H){ee-=b,Te-=b,ee<-b&&(ee=-b),Ye.set(0,0,-1).applyQuaternion(f);let j=_.enemies,V=_.weapons,ae=!!(j&&j.nearestInCone);fe(b,ae?j:null);let w=ae?j.nearestInCone(a,Ye,U0,D0):null;w&&(w.alive===!1||!w.position)&&(w=null);let N=r.boltSpeed+Math.max(0,c.dot(Ye)),lt=!1;if(w){Ma(a,w.position,w.velocity||G,N,X),ot.subVectors(X,a);let ft=ot.length();lt=ft>1&&ot.dot(Ye)>=ft*F0}lt||(w=null,X.copy(a).addScaledVector(Ye,hs)),T.aimTarget=w,T.aimPoint.copy(X);let ye=!!H.fire;if(!ye&&ae&&ee<=0&&_.settings&&_.settings.autoFire){let ft=w&&mn(w,Vl,Bl)?w:j.nearestInCone(a,Ye,Vl,Bl);ye=!!(ft&&ft.alive!==!1)}let $e=_.powers;T.pw.laser>0&&$e&&$e.laser?ye?(A.copy(f).multiply(l.quaternion),de.copy(Pa).applyQuaternion(A).add(a),ot.subVectors(X,de),ot.lengthSq()<1e-6&&ot.copy(Ye),ot.normalize(),$e.laser(b,de,ot,T.pw.damage>0?2:1)):$e.laser(b,null):ye&&ee<=0&&V&&V.fireBolt&&le(V,w,N),H.missile&&Te<=0&&Re(V)}function Le(b){let H=r,j=H.turnRate||1,V=Vt(B/H.boostSpeed,0,1),ae=.93+.07*Math.sin(be*53)*Math.sin(be*37),w=(.55+V*.7+(T.boosting?.55:0))*ae;T.boosting?t.engineMat.color.setRGB(w*1.3,w*1.1,w*.95):t.engineMat.color.setRGB(w,w,w);let N=_.fx;if(N&&N.engineGlow)N.engineGlow(o,.35+V*.75+(T.boosting?.6:0));else{let ft=(.5+V*1.1+(T.boosting?.9:0))*ae;t.engines[0].scale.set(1,1,ft),t.engines[1].scale.set(1,1,ft)}let lt,ye=0;if(T.mode==="hover"){let ft=Math.cos(C),Rt=-Math.sin(C),en=c.x*ft+c.z*Rt;lt=Vt(y/j,-1.2,1.2)*.62-Vt(en/45,-.3,.3);let ht=_.world;if(ht&&ht.groundNormalAt&&!Ge&&T.altitude<Qr+7){ht.groundNormalAt(a.x,a.z,bt);let dt=1-Vt((T.altitude-Qr)/7,0,1),Dt=Math.max(.25,bt.y),yt=-Math.sin(C),wt=-Math.cos(C);ye=Math.atan(-(bt.x*yt+bt.z*wt)/Dt)*.75*dt,lt+=Math.atan(-(bt.x*ft+bt.z*Rt)/Dt)*.75*dt}}else lt=Vt(y/j,-1.2,1.2)*.75,ye=Vt(E/j,-1,1)*.07;Ee=no(Ee,lt,7,b),L=no(L,ye,6,b),l.rotation.set(L,0,Ee),o.userData.bank=Ee,T.bank=Ee;let $e=be%1.4;t.navMat.color.setScalar($e<.09||$e>.2&&$e<.27?2.2:.45),ne>0&&(ne=Math.max(0,ne-b*5),t.hullMat.emissive.setRGB(ne*1.6,ne*.2,ne*.12))}function K(b,H,j){if(j&&(_=j),!(b>0))return;b>.05&&(b=.05);let V=H||At;if(be+=b,!T.alive){T.boosting=!1;return}T.invuln>0&&(T.invuln=Math.max(0,T.invuln-b));let ae=T.pw;for(let w in ae)w!=="nets"&&ae[w]>0&&(ae[w]=Math.max(0,ae[w]-b));ae.net<=0&&(ae.nets=0),ae.nano>0&&!_.netAuthority&&T.hull<T.maxHull&&(T.hull=Math.min(T.maxHull,T.hull+9*b)),r.hullRegen>0&&!_.netAuthority&&T.hull<T.maxHull&&(T.hull=Math.min(T.maxHull,T.hull+r.hullRegen*b)),Ce-=b,Fe-=b,nt-=b,ut-=b,ue-=b,Ft-=b,T.jumpReady=Ce<=0?1:1-Ce/Fl,T.mode==="hover"?Gt(b,V):pt(b,V),It(),T.alive&&(ln(b),T.alive&&(Nt-=b,Nt<=0&&T.shield<T.maxShield&&(T.shield=Math.min(T.maxShield,T.shield+r.shieldRegen*b)),Be(b,V),Le(b),T.speed=c.length(),T.throttle01=Vt(B/r.boostSpeed,0,1)))}function D(){E=y=s=0,Ee=L=0,l.rotation.set(0,0,0),o.userData.bank=0,T.bank=0,Fe=0,Ce=0,nt=0,ut=0,We=0,Bt=0,rt=1,Ge=!1}function Ae(b){let H=b==="hover"?"hover":"space";x.set(0,0,-1).applyQuaternion(f),T.mode=H,H==="hover"&&(C=Math.atan2(-x.x,-x.z),te=0,P.set(0,C,0,"YXZ"),f.setFromEuler(P)),E=y=s=0,Fe=0}function me(b,H){if(b&&a.set(b.x,b.y,b.z),H&&(H.x||H.y||H.z)?x.set(H.x,H.y,H.z).normalize():x.set(0,0,-1).applyQuaternion(f),B=r.cruise*.5,T.mode==="hover"){C=Math.atan2(-x.x,-x.z),te=0,P.set(0,C,0,"YXZ"),f.setFromEuler(P),c.set(-Math.sin(C)*B,0,-Math.cos(C)*B);let j=_.world;if(j&&j.heightAt){let V=j.heightAt(a.x,a.z);j.hazardLevel!=null&&Number.isFinite(j.hazardLevel)&&V<j.hazardLevel&&(V=j.hazardLevel),Number.isFinite(V)&&(a.y<V+Qr&&(a.y=V+Qr),T.altitude=a.y-V)}}else O.lookAt(G,x,Math.abs(x.y)>.99?Oe:Pe),f.setFromRotationMatrix(O),c.copy(x).multiplyScalar(B);D(),I(),T.aimTarget=null,T.invuln=L0,T.speed=B,T.throttle01=Vt(B/r.boostSpeed,0,1),Ye.set(0,0,-1).applyQuaternion(f),T.aimPoint.copy(a).addScaledVector(Ye,hs),o.updateMatrixWorld(!0)}function ie(b){_t=!!b,o.visible=_t&&T.alive}function z(){for(let b in m)delete m[b];for(let b in T.pw)T.pw[b]=0;Kn(),T.hull=T.maxHull,T.shield=T.maxShield,T.energy=1,T.missiles=T.maxMissiles,T.alive=!0,T.mode="space",T.boosting=!1,T.invuln=0,T.hazard=null,T.lastUpgrade=null,a.set(0,0,0),f.identity(),c.set(0,0,0),B=0,C=0,te=0,Me=!1,Y=0,ee=0,Te=0,Nt=0,ue=0,it=0,Ft=0,zt=0,st=0,ne=0,t.hullMat.emissive.setRGB(0,0,0),D(),I(),T.aimTarget=null,T.aimPoint.set(0,0,-hs),T.speed=0,T.throttle01=0,T.altitude=0,T.boundaryWarning=0,T.jumpReady=1,o.visible=_t,Zn()}return z(),T}var tn=Math.PI*2,gs=new Fi,_s=new Fi,Jo=new Nn,vs=new Vi,La=new oe,Ia=new oe,oo=new oe,$r=new Je,nn=class{constructor(t){this.pos=[],this.col=[],this.glow=[],this.rng=t||Math.random,this.hasBase=!1}setBase(t,o,l){return _s.compose(La.set(t[0],t[1],t[2]),Jo.setFromEuler(vs.set(o[0],o[1],o[2])),Ia.setScalar(l||1)),this.hasBase=!0,this}clearBase(){return this.hasBase=!1,this}baseMatrix(t){return this.hasBase?t.copy(_s):t.identity()}add(t,o={}){let l=t.index?t.toNonIndexed():t,a=o.s===void 0?1:o.s;typeof a=="number"?Ia.set(a,a,a):Ia.set(a[0],a[1],a[2]),o.q?Jo.copy(o.q):o.r?Jo.setFromEuler(vs.set(o.r[0],o.r[1],o.r[2])):Jo.identity(),o.p?La.set(o.p[0],o.p[1],o.p[2]):La.set(0,0,0),gs.compose(La,Jo,Ia),this.hasBase&&gs.premultiply(_s),o.c&&o.c.isColor?$r.copy(o.c):$r.set(o.c===void 0?8947848:o.c);let f=l.attributes.position,c=f.count-f.count%3,r=o.j===void 0?.07:o.j,m=o.g||0;for(let i=0;i<c;i+=3){let _=1+(this.rng()-.5)*2*r;for(let E=0;E<3;E++)oo.fromBufferAttribute(f,i+E).applyMatrix4(gs),this.pos.push(oo.x,oo.y,oo.z),this.col.push($r.r*_,$r.g*_,$r.b*_),this.glow.push(m)}return l!==t&&l.dispose(),t.dispose(),this}get triangles(){return this.pos.length/9}build(){let t=new _o;return t.setAttribute("position",new $i(this.pos,3)),t.setAttribute("color",new $i(this.col,3)),t.setAttribute("glow",new $i(this.glow,1)),t.computeVertexNormals(),t.computeBoundingSphere(),this.pos=this.col=this.glow=null,t}},et=(n,t,o)=>new Wi(n,t,o),Ot=(n,t,o,l=8,a=!1)=>new Cn(n,t,o,l,1,a),Vn=(n,t=10,o=7)=>new Ji(n,t,o),Ql=(n,t=0)=>new Pi(n,t),ui=(n,t,o=6,l=24,a=tn)=>new Bn(n,t,o,l,a),Hi=(n,t,o=6)=>new Xi(n,t,o);function Er(n,t=1,o={}){let l=qi((n*9973^1540483477)>>>0),a=new Pi(1,t),f=a.attributes.position,c=l()*tn,r=l()*tn,m=l()*tn,i=l()*tn,_=o.sx||.85+l()*.4,E=o.sy||.68+l()*.36,y=o.sz||.85+l()*.4,s=o.amp===void 0?.2:o.amp,C=[],te=o.cuts===void 0?3:o.cuts;for(let Me=0;Me<te;Me++){let Y=l()*2-1,ee=l()*tn,Te=Math.sqrt(1-Y*Y);C.push(Te*Math.cos(ee),Y,Te*Math.sin(ee),.55+l()*.3)}let B=0;for(let Me=0;Me<f.count;Me++){let Y=f.getX(Me),ee=f.getY(Me),Te=f.getZ(Me),Ce=1+s*Math.sin(Y*3.1+c)*Math.sin(ee*2.7+r)*Math.sin(Te*3.3+m)+s*.4*Math.sin(Y*7.3+ee*5.1+Te*6.2+i);Y*=Ce,ee*=Ce,Te*=Ce;for(let nt=0;nt<C.length;nt+=4){let ut=Y*C[nt]+ee*C[nt+1]+Te*C[nt+2]-C[nt+3];ut>0&&(Y-=C[nt]*ut*.9,ee-=C[nt+1]*ut*.9,Te-=C[nt+2]*ut*.9)}Y*=_,ee*=E,Te*=y,f.setXYZ(Me,Y,ee,Te);let Fe=Math.sqrt(Y*Y+ee*ee+Te*Te);Fe>B&&(B=Fe)}return a.scale(1/B,1/B,1/B),a}function $l(n={}){let t=new Yr({vertexColors:!0,flatShading:!0,roughness:n.roughness??.78,metalness:n.metalness??.15}),o=Lo("glow","float"),l=Ea.x.mul(.23).add(Ea.z.mul(.17)).add(Ea.y.mul(.11)),a=jo(.6,gi(eo.mul(n.blinkRate??3.2).add(l))),f=o.max(0).add(o.negate().max(0).mul(a));return t.emissiveNode=Lo("color","vec3").mul(f),t}function Jl(n={}){let t=new Yr({vertexColors:!0,flatShading:!0,roughness:n.roughness??.94,metalness:n.metalness??.05});if(n.spin){let o=Lo("spin","vec4"),l=Lo("ctr","vec3"),a=eo.mul(o.w),f=Vr(a),c=gi(a),r=ll.sub(l),m=o.xyz;t.positionNode=l.add(r.mul(f)).add(al(m,r).mul(c)).add(m.mul(vo(m,r)).mul(f.oneMinus()))}return t}function ec(n){let t=n.count,o=n.box,l=n.rng||Math.random,a=new Float32Array(t*4);for(let ee=0;ee<t*4;ee++)a[ee]=l();let f=qr(new Po(a,4)),c=hn(new oe),r=hn(new Je(n.color)),m=hn(n.opacity??1),i=n.flutter||0,_=f.w.mul(tn),E=_a(f.xyz.add(c.div(o)).sub(rs.div(o))).sub(.5).mul(o),y=dn(gi(eo.mul(1.3).add(_)),gi(eo.mul(.9).add(_.mul(1.7))).mul(.5),Vr(eo.mul(1.1).add(_.mul(2.3)))).mul(i),s=new Kr({transparent:!0,depthWrite:!1,blending:n.additive?Hn:Za});s.positionNode=rs.add(E).add(y),s.scaleNode=Tn(n.size).mul(f.w.mul(.8).add(.6));let C=Tn(1).sub(Ai(.62,.98,E.length().div(o*.5))),te=lo().sub(.5).length().mul(2),B=Tn(1).sub(Ai(.15,1,te)),Me=r;n.twinkle&&(Me=r.mul(gi(eo.mul(2.6).add(f.w.mul(57))).mul(.5).add(.5).pow(5).mul(n.twinkle).add(.3))),n.embers&&(Me=r.mul(jo(1-n.embers,f.y).mul(3.2).add(.35))),s.colorNode=Me,s.opacityNode=B.mul(C).mul(m),s.fog=!!n.fog;let Y=new Or(s);return Y.count=t,Y.frustumCulled=!1,Y.renderOrder=5,{object:Y,uDrift:c,uColor:r,uOpacity:m,update(ee,Te,Ce,Fe){c.value.x+=Te*ee,c.value.y+=Ce*ee,c.value.z+=Fe*ee},dispose(){s.dispose()}}}var xr=0,Sr=1,Es=2;function xs(n,t,o,l,a,f,c,r,m,i,_,E,y){let s={position:new oe,radius:0,type:n,r,ax:t,ay:o,az:l,bx:a,by:f,bz:c,nx:m,ny:i,nz:_,R:E||0,ref:y||null,active:!0,_hs:0};return n===Sr?(s.position.set((t+a)/2,(o+f)/2,(l+c)/2),s.radius=Math.hypot(a-t,f-o,c-l)/2+r):(s.position.set(t,o,l),s.radius=n===Es?E+r:r),s}var Mr=(n,t,o,l,a)=>xs(xr,n,t,o,n,t,o,l,0,1,0,0,a),Y0=(n,t,o,l,a,f,c,r)=>xs(Sr,n,t,o,l,a,f,c,0,1,0,0,r),Ss=(n,t,o,l,a,f,c,r,m)=>xs(Es,n,t,o,n,t,o,r,l,a,f,c,m),kn={x:0,y:0,z:0};function Na(n,t,o,l){if(n.type===xr){kn.x=n.ax,kn.y=n.ay,kn.z=n.az;return}if(n.type===Sr){let y=n.bx-n.ax,s=n.by-n.ay,C=n.bz-n.az,te=y*y+s*s+C*C,B=te>0?((t-n.ax)*y+(o-n.ay)*s+(l-n.az)*C)/te:0;B=B<0?0:B>1?1:B,kn.x=n.ax+y*B,kn.y=n.ay+s*B,kn.z=n.az+C*B;return}let a=t-n.ax,f=o-n.ay,c=l-n.az,r=a*n.nx+f*n.ny+c*n.nz,m=a-n.nx*r,i=f-n.ny*r,_=c-n.nz*r,E=Math.sqrt(m*m+i*i+_*_);E<1e-6&&(Math.abs(n.nx)<.9?(m=0,i=-n.nz,_=n.ny):(m=n.nz,i=0,_=-n.nx),E=Math.sqrt(m*m+i*i+_*_)),kn.x=n.ax+m/E*n.R,kn.y=n.ay+i/E*n.R,kn.z=n.az+_/E*n.R}function Ua(n,t,o,l,a,f){Na(n,t,o,l);let c=t-kn.x,r=o-kn.y,m=l-kn.z,i=c*c+r*r+m*m,_=n.r+a;if(i>=_*_)return 0;let E=Math.sqrt(i);return E>1e-6?f.set(c/E,r/E,m/E):f.set(0,1,0),_-E}function Ms(n,t,o,l,a,f,c,r,m){let i=-1;if(n.type===xr)i=ea(t,o,l,a,f,c,n.ax,n.ay,n.az,n.r);else if(n.type===Sr)i=K0(t,o,l,a,f,c,n);else{let Me=ea(t,o,l,a,f,c,n.ax,n.ay,n.az,n.R+n.r);if(Me<0||Me>r)return-1;for(let Y=0;Y<48&&Me<=r;Y++){let ee=t+a*Me,Te=o+f*Me,Ce=l+c*Me;Na(n,ee,Te,Ce);let Fe=Math.hypot(ee-kn.x,Te-kn.y,Ce-kn.z)-n.r;if(Fe<.03){i=Me;break}Me+=Fe}}if(i<0||i>r)return-1;let _=t+a*i,E=o+f*i,y=l+c*i;Na(n,_,E,y);let s=_-kn.x,C=E-kn.y,te=y-kn.z,B=Math.sqrt(s*s+C*C+te*te);return B>1e-6?m.set(s/B,C/B,te/B):m.set(-a,-f,-c),i}function ea(n,t,o,l,a,f,c,r,m,i){let _=n-c,E=t-r,y=o-m,s=_*l+E*a+y*f,C=_*_+E*E+y*y-i*i;if(C<=0)return 0;let te=s*s-C;return te<0||s>0?-1:-s-Math.sqrt(te)}function K0(n,t,o,l,a,f,c){let r=c.bx-c.ax,m=c.by-c.ay,i=c.bz-c.az,_=n-c.ax,E=t-c.ay,y=o-c.az,s=r*r+m*m+i*i,C=r*l+m*a+i*f,te=r*_+m*E+i*y,B=l*_+a*E+f*y,Me=_*_+E*E+y*y,Y=c.r;if(Na(c,n,t,o),(n-kn.x)**2+(t-kn.y)**2+(o-kn.z)**2<=Y*Y)return 0;let ee=s-C*C;if(ee>1e-9){let Fe=s*B-te*C,nt=s*Me-te*te-Y*Y*s,ut=Fe*Fe-ee*nt;if(ut<0)return-1;let Nt=(-Fe-Math.sqrt(ut))/ee,We=te+Nt*C;if(We>0&&We<s)return Nt>=0?Nt:-1;let Bt=We<=0?c.ax:c.bx,Ft=We<=0?c.ay:c.by,zt=We<=0?c.az:c.bz;return ea(n,t,o,l,a,f,Bt,Ft,zt,Y)}let Te=ea(n,t,o,l,a,f,c.ax,c.ay,c.az,Y),Ce=ea(n,t,o,l,a,f,c.bx,c.by,c.bz,Y);return Te<0?Ce:Ce<0?Te:Math.min(Te,Ce)}function tc(n){let t=ml(n),o=[],l=[],a=new oe,f=new oe,c={t:-1,collider:null,normal:new oe};return{list:o,hit:c,add(r){return o.push(r),t.insert(r),r},collide(r,m,i,_,E,y){a.set(r,m,i),t.query(a,_,l);let s=0;for(let C=0;C<l.length;C++){let te=l[C];if(!te.active||te===y)continue;let B=Ua(te,r,m,i,_,f);B>s&&(s=B,E.copy(f),c.collider=te)}return s},raycast(r,m,i,_,E,y,s){c.t=-1,c.collider=null;let C=1/0,te=n;for(let B=0;B<s;B+=te){let Me=Math.min(s,B+te),Y=(B+Me)*.5;a.set(r+_*Y,m+E*Y,i+y*Y),t.query(a,(Me-B)*.5+.01,l);for(let ee=0;ee<l.length;ee++){let Te=l[ee];if(!Te.active)continue;let Ce=Ms(Te,r,m,i,_,E,y,s,f);Ce>=0&&Ce<C&&(C=Ce,c.t=Ce,c.collider=Te,c.normal.copy(f))}if(C<=Me)break}return c.t>=0},near(r,m,i,_){t.query(r,m,l);let E=_;for(let y=0;y<l.length;y++){let s=l[y];if(!s.active)continue;let C=m+s.radius;s.position.distanceToSquared(r)<C*C&&(i[E++]=s)}return E},overlaps(r,m,i,_){a.set(r,m,i),t.query(a,_,l);for(let E=0;E<l.length;E++){let y=l[E];if(y.active&&Ua(y,r,m,i,_,f)>0)return!0}return!1},clear(){t.clear(),o.length=0}}}var Wn=(n,t,o,l)=>({t:xr,a:[n,t,o],r:l}),Ln=(n,t,o,l,a,f,c)=>({t:Sr,a:[n,t,o],b:[l,a,f],r:c}),j0=(n,t,o,l,a,f,c,r)=>({t:Es,a:[n,t,o],n:[l,a,f],R:c,r}),fi=new oe,Oo=new oe,Da=new oe,sv=new Fi;function nc(n,t,o,l,a){for(let f=0;f<n.length;f++){let c=n[f];fi.set(c.a[0],c.a[1],c.a[2]).applyMatrix4(t);let r;c.t===xr?r=Mr(fi.x,fi.y,fi.z,c.r*o,l):c.t===Sr?(Oo.set(c.b[0],c.b[1],c.b[2]).applyMatrix4(t),r=Y0(fi.x,fi.y,fi.z,Oo.x,Oo.y,Oo.z,c.r*o,l)):(Da.set(c.n[0],c.n[1],c.n[2]).transformDirection(t),r=Ss(fi.x,fi.y,fi.z,Da.x,Da.y,Da.z,c.R*o,c.r*o,l)),a.push(r)}return a}var vr=11844808,xo=9081502,So=4870748,Z0=1846362,Uo=16766106,Jr=8382207,Mo=16725032,Q0=4259696,Fo=16742950;function ic(n){let t=new nn(n),o=new nn(n);t.add(Ot(7,7,124,10),{c:xo});for(let a of[-30,-18,18,30])t.add(Ot(9,9,4,10),{p:[0,a,0],c:So});t.add(Vn(18,16,10),{c:vr}),t.add(ui(18.05,.75,4,40),{r:[Math.PI/2,0,0],c:Uo,g:2.4,j:0});for(let a of[-8.5,8.5])t.add(ui(16,.6,4,36),{p:[0,a,0],r:[Math.PI/2,0,0],c:Uo,g:2,j:0});t.add(Ot(13,13,16,12),{p:[0,46,0],c:vr}),t.add(ui(13.1,.5,4,30),{p:[0,49,0],r:[Math.PI/2,0,0],c:Uo,g:2.2,j:0}),t.add(ui(13.1,.5,4,30),{p:[0,44,0],r:[Math.PI/2,0,0],c:Jr,g:1.8,j:0}),t.add(Hi(13,9,12),{p:[0,58.5,0],c:xo}),t.add(Ot(.6,.6,30,5),{p:[0,76,0],c:So}),t.add(Hi(6,2.6,12),{p:[6,70,0],r:[0,0,2.2],c:vr}),t.add(Vn(1.2,6,4),{p:[0,91.5,0],c:Mo,g:-5,j:0}),t.add(Ot(10,11,20,10),{p:[0,-48,0],c:vr}),t.add(Hi(11,8,10),{p:[0,-62,0],r:[Math.PI,0,0],c:xo}),t.add(ui(10.6,.45,4,26),{p:[0,-44,0],r:[Math.PI/2,0,0],c:Uo,g:2,j:0});for(let a of[-1,1])t.add(et(44,4,4),{p:[a*32,-40,0],c:xo}),t.add(et(7,9,9),{p:[a*56,-40,0],c:vr}),t.add(et(.6,5,5),{p:[a*59.8,-40,0],c:Jr,g:1.6,j:0}),t.add(Vn(.9,6,4),{p:[a*56,-34.6,0],c:a>0?Q0:Mo,g:-4,j:0});for(let a of[-1,1]){t.add(et(2.4,2.4,74),{p:[0,32,a*44],c:So});for(let f=0;f<3;f++){let c=a*(21+f*22);t.add(et(32,.5,19),{p:[0,32,c],c:Z0,j:.15}),t.add(et(32.6,.7,.7),{p:[0,32,c-9.6],c:xo}),t.add(et(32.6,.7,.7),{p:[0,32,c+9.6],c:xo})}t.add(Vn(.8,6,4),{p:[0,33.5,a*81],c:Uo,g:-3.5,j:0})}for(let a=0;a<9;a++)t.add(et(.8,.8,.8),{p:[7.3,-27+a*6.6,0],c:a%2?Jr:Uo,g:-2.6,j:0});o.add(ui(62,5.6,8,72),{r:[Math.PI/2,0,0],c:vr}),o.add(ui(67.4,.65,4,72),{r:[Math.PI/2,0,0],c:Uo,g:2.3,j:0}),o.add(ui(62,.55,4,72),{p:[0,5.5,0],r:[Math.PI/2,0,0],c:Jr,g:1.5,j:0});for(let a=0;a<4;a++){let f=a*Math.PI/2;o.add(Ot(1.9,1.9,40,6),{p:[Math.cos(f)*37,0,Math.sin(f)*37],r:[0,-f,Math.PI/2],c:xo})}for(let a=0;a<12;a++){let f=a*tn/12+.26;o.add(et(9,8,11),{p:[Math.cos(f)*62,0,Math.sin(f)*62],r:[0,-f,0],c:a%3?xo:So}),o.add(Vn(.7,6,4),{p:[Math.cos(f)*67,4.5,Math.sin(f)*67],c:a%2?Mo:Jr,g:-3,j:0})}let l=[Ln(0,-66,0,0,62,0,10),Wn(0,0,0,19),Wn(0,47,0,14),Wn(0,-50,0,12),Ln(-60,-40,0,60,-40,0,5),Ln(0,32,-78,0,32,-12,10),Ln(0,32,12,0,32,78,10),j0(0,0,0,0,1,0,62,7.5)];return{hull:t.build(),ring:o.build(),colliders:l,radius:100}}function oc(n){let t=new nn(n),o=5922664,l=4541010,a=3027512,f=9054756,c=3814964,r=(E,y,s,C,te,B)=>t.add(Ot(C,s,y-E,6),{p:[0,0,(E+y)/2],r:[Math.PI/2,0,0],s:[1,1,te],c:B});r(-150,-95,5,15,.55,o),r(-95,-16,15,24,.58,o),t.add(et(6,6,120),{p:[0,12,-80],c:l}),t.add(et(46,2,40),{p:[0,-2,-45],c:l}),t.add(et(48,.8,4),{p:[0,-.6,-64],c:f});for(let E of[-118,-70,-38]){t.add(et(8,3,8),{p:[0,16,E],c:a}),t.add(Ot(3.6,4,3,8),{p:[0,19,E],c:l});for(let y of[-1,1])t.add(Ot(.6,.6,12,5),{p:[y*1.4,19.6,E-6],r:[Math.PI/2+(E===-70?.25:0),0,0],c:a})}for(let E=0;E<10;E++){let y=-140+n()*120,s=n()<.5?-1:1;t.add(et(2+n()*3,1.5+n()*2,2+n()*4),{p:[s*(6+(y+150)*.12),(n()-.3)*8,y],c:Fo,g:2.6+n()*1.5,j:0})}for(let E=0;E<5;E++)t.add(ui(19-E*1.2,.7,4,10,Math.PI*(.9+n()*.4)),{p:[0,0,-14+E*2.2],r:[0,0,n()*2],s:[1,.62,1],c});t.add(et(10,6,6),{p:[3,-2,-13],c:Fo,g:3.4,j:0}),t.add(Vn(1.1,6,4),{p:[0,8,-150],c:Mo,g:-5,j:0}),t.setBase([10,-8,36],[.12,.32,.55],1),r(0,108,24,26,.6,o),t.add(et(54,2.2,46),{p:[0,-3,50],c:l}),t.add(et(56,.9,4),{p:[0,-1.6,30],c:f}),t.add(et(13,22,18),{p:[0,22,66],c:l}),t.add(et(20,5,11),{p:[0,34,64],c:o}),t.add(et(18,1.1,.4),{p:[0,34.6,58.4],c:Uo,g:1.1,j:0}),t.add(Ot(.5,.5,14,5),{p:[4,43,66],c:a}),t.add(Vn(.9,6,4),{p:[4,50.5,66],c:Mo,g:-4.5,j:0});for(let[E,y,s]of[[-12,0,1],[12,0,0],[0,10,1]])t.add(Ot(8,7,14,10),{p:[E,y,113],r:[Math.PI/2,0,0],c:a}),t.add(Ot(5.6,5.6,.6,10),{p:[E,y,120.2],r:[Math.PI/2,0,0],c:s?5943551:1711136,g:s?1.4:0,j:0});for(let E=0;E<6;E++)t.add(et(2.5,2,3),{p:[(n()-.5)*40,6+n()*8,10+n()*90],c:Fo,g:2.4+n(),j:0});for(let E=0;E<4;E++)t.add(ui(21-E*1.4,.8,4,10,Math.PI*(.8+n()*.5)),{p:[0,0,1+E*2],r:[0,0,1+n()*2],s:[1,.6,1],c});let m=t.baseMatrix(new Fi);t.clearBase();let i=[Ln(0,0,-146,0,0,-95,9),Ln(0,0,-95,0,0,-18,17),Wn(0,14,-80,8)],_=[Ln(0,0,4,0,0,106,19),Wn(0,24,66,13),Wn(0,2,114,15)];return $0(_,m,i),{hull:t.build(),colliders:i,radius:160}}function $0(n,t,o){for(let l of n)fi.set(l.a[0],l.a[1],l.a[2]).applyMatrix4(t),l.t===xr?o.push(Wn(fi.x,fi.y,fi.z,l.r)):(Oo.set(l.b[0],l.b[1],l.b[2]).applyMatrix4(t),o.push(Ln(fi.x,fi.y,fi.z,Oo.x,Oo.y,Oo.z,l.r)))}function rc(n,t,o,l,a,f){let c=Math.floor(t()*6);n.setBase([o,l,a],[t()*tn,t()*tn,t()*tn],f);let r=[xo,So,5922664,6965818][Math.floor(t()*4)],m;switch(c){case 0:n.add(et(14,.9,8),{c:r}),n.add(et(14.2,1.2,.8),{p:[0,.2,3.6],c:9054756}),m=7.5;break;case 1:n.add(et(1.4,1.4,24),{c:So}),n.add(et(1.4,1.4,24),{p:[4,0,0],c:So});for(let i=-2;i<=2;i++)n.add(et(4,.6,.6),{p:[2,0,i*5],r:[0,.6,0],c:So});m=12;break;case 2:n.add(et(6,6,13),{c:[13134378,2779848,14211280][Math.floor(t()*3)]}),n.add(et(6.2,1,13.2),{p:[0,1.5,0],c:3159098}),m=7.5;break;case 3:n.add(Er(Math.floor(t()*1e6),0,{amp:.35}),{s:5,c:5132888,j:.2}),m=4.5;break;case 4:n.add(Ot(2.2,2.2,12,8),{c:r}),n.add(Ot(2.5,2.5,1,8),{p:[0,4,0],c:So}),m=6.5;break;default:n.add(et(8,5,8),{c:r}),n.add(et(3,2,3),{p:[1,2.8,1],c:Fo,g:2.6,j:0}),m=6;break}return n.clearBase(),m*f}function ac(n,t=45){let o=new nn(n),l=new nn(n),a=9214122,f=3818064,c=7334143;o.add(ui(t,3,10,80),{c:a}),o.add(ui(t+3.3,1,6,80),{c:f}),o.add(ui(t-2.7,.5,4,80),{c,g:2.6,j:0});for(let r=0;r<12;r++){let m=r*tn/12,i=Math.cos(m),_=Math.sin(m);o.add(et(7,9,10),{p:[i*t,_*t,0],r:[0,0,m],c:r%3===0?12897496:a}),o.add(et(.6,7.6,10.5),{p:[i*(t+3.6),_*(t+3.6),0],r:[0,0,m],c,g:2.3,j:0})}for(let r=0;r<4;r++){let m=r*tn/4+tn/8,i=Math.cos(m),_=Math.sin(m);o.add(et(16,4,4),{p:[i*(t+10),_*(t+10),0],r:[0,0,m],c:f}),o.add(Hi(3.2,7,6),{p:[i*(t+17),_*(t+17),0],r:[0,0,m-Math.PI/2],c:a}),o.add(Vn(1.6,8,6),{p:[i*(t+21),_*(t+21),0],c,g:4,j:0})}l.add(ui(t-5.5,.6,4,72),{c,g:3,j:0});for(let r=0;r<24;r++){let m=r*tn/24,i=Math.cos(m),_=Math.sin(m);l.add(et(2.2,.8,.8),{p:[i*(t-5.5),_*(t-5.5),0],r:[0,0,m],c:r%2?16777215:c,g:2.5,j:0})}return{frame:o.build(),inner:l.build(),R:t,innerR:t-3}}function lv(n){let t=new nn(n),o=6287584;t.add(Ot(7.6,8.6,1.4,6),{p:[0,.4,0],c:3818576}),t.add(Ot(6.6,6.6,.3,6),{p:[0,1.2,0],c:2304562}),t.add(ui(6.9,.32,4,6),{p:[0,1.25,0],r:[Math.PI/2,0,Math.PI/6],c:o,g:2.6,j:0}),t.add(ui(3.2,.25,4,6),{p:[0,1.3,0],r:[Math.PI/2,0,Math.PI/6],c:o,g:2.2,j:0});for(let l=0;l<6;l++){let a=l*tn/6+tn/12,f=Math.cos(a),c=Math.sin(a);t.add(et(.6,.6,.6),{p:[f*7.9,1.25,c*7.9],c:o,g:-3,j:0}),t.add(et(1.6,.2,.5),{p:[f*5,1.32,c*5],r:[0,-a,0],c:o,g:1.8,j:0})}return{geometry:t.build(),colliders:[]}}function J0(n,t){let o=new nn(n),l=t.concrete;o.add(et(12,3.8,9),{p:[0,1.6,0],c:l}),o.add(et(13,.9,10),{p:[0,3.9,0],c:5591626}),o.add(et(12.4,2.6,2.4),{p:[0,.9,5],r:[-.55,0,0],c:l}),o.add(et(7.5,.55,.3),{p:[0,2.7,4.62],c:16762976,g:1.3,j:0}),o.add(et(2.3,2.8,.4),{p:[4,1.4,-4.62],c:3815990}),o.add(Ot(.9,1.1,1.3,6),{p:[-3.5,4.9,-1.5],c:5591626}),o.add(et(.3,.3,.3),{p:[-3.5,5.7,-1.5],c:Mo,g:-3,j:0}),o.add(Ot(.12,.12,4,4),{p:[4.5,6,2],c:3158060});for(let a=0;a<4;a++)o.add(et(1.6,.7,1),{p:[-6.6+a*1.5*(a%2?1:.6),.35,5.6+a%2*.3],r:[0,n()*.4,0],c:t.sandbags,j:.12});return{geometry:o.build(),colliders:[Wn(-3,1.6,0,5.3),Wn(3,1.6,0,5.3)]}}function ep(n){let t=new nn(n),o=6179390;return t.add(et(.45,.45,4.6),{p:[0,1.25,0],r:[.6,0,0],c:o}),t.add(et(.45,.45,4.6),{p:[0,1.25,0],r:[-.6,0,0],c:o}),t.add(et(4.6,.45,.45),{p:[0,1.25,0],r:[0,0,.6],c:5127732}),{geometry:t.build(),colliders:[Wn(0,1.2,0,2)]}}function tp(n,t){let o=new nn(n);for(let l=0;l<2;l++)for(let a=0;a<5-l;a++){let f=-3.4+a*1.7+l*.85,c=Math.abs(f)*Math.abs(f)*.06;o.add(et(1.65,.72,.95),{p:[f,.36+l*.7,c],r:[0,-f*.12+(n()-.5)*.15,(n()-.5)*.08],c:t.sandbags,j:.12})}return{geometry:o.build(),colliders:[Wn(-2.6,.7,.4,1.3),Wn(0,.7,0,1.3),Wn(2.6,.7,.4,1.3)]}}function np(n){let t=new nn(n),o=4078132,l=2762532,a=5917242;t.add(et(4.2,1.6,7),{p:[0,1.4,0],c:o}),t.add(et(3.8,1.1,2),{p:[0,1.25,-4.2],r:[.5,0,0],c:o});for(let f of[-1,1]){t.add(et(1.1,1.3,7.6),{p:[f*2.5,.7,0],c:l});for(let c=0;c<4;c++)t.add(Ot(.55,.55,.3,8),{p:[f*3.1,.65,-2.7+c*1.8],r:[0,0,Math.PI/2],c:1973274})}return t.add(Ot(1.5,1.8,1.1,8),{p:[.4,2.7,.6],r:[.15,0,.22],c:a}),t.add(Ot(.22,.25,4.6,6),{p:[.6,2.4,-2.4],r:[Math.PI/2+.35,.3,0],c:l}),t.add(et(.8,.5,.8),{p:[-1,2.2,2.4],c:Fo,g:1.6,j:0}),t.add(et(.5,.4,.6),{p:[1.4,2.1,-1.5],c:Fo,g:1.2,j:0}),{geometry:t.build(),colliders:[Wn(0,1.6,-1.8,2.8),Wn(0,1.6,1.8,2.8)]}}function ip(n){let t=new nn(n),o=6975094,l=4869718,a=2788040;t.add(Ot(8.5,4,46,6),{p:[0,0,0],r:[Math.PI/2,0,0],s:[1,1,.62],c:o}),t.add(Hi(4,12,6),{p:[0,0,-29],r:[-Math.PI/2,0,0],s:[1,1,.62],c:l}),t.add(et(30,1.4,12),{p:[-4,-1.5,8],r:[0,0,.18],c:l}),t.add(et(12,1.2,9),{p:[11,-3,12],r:[.3,.4,-.5],c:l}),t.add(et(1.4,10,8),{p:[0,7,18],r:[-.3,0,0],c:o}),t.add(et(17,.6,1.2),{p:[0,2.8,-6],c:a}),t.add(et(4.5,1.2,3),{p:[0,3.6,-16],c:8378623,g:.9,j:0});for(let f=0;f<4;f++)t.add(ui(7.4-f*.5,.45,4,8,Math.PI*1.1),{p:[0,0,23+f*1.6],r:[0,0,.4+n()],s:[1,.64,1],c:3814964});return t.add(et(3,2,2.4),{p:[2.5,2.4,4],c:Fo,g:2.6,j:0}),t.add(et(2,1.4,2),{p:[-3.5,1,20],c:Fo,g:3,j:0}),t.add(Vn(.6,6,4),{p:[0,12,21],c:Mo,g:-4,j:0}),{geometry:t.build(),colliders:[Ln(0,.5,-30,0,.5,-6,5.6),Ln(0,.5,-6,0,.5,23,7.5),Ln(-18,-1.2,8,8,-1.2,8,3.2)]}}function op(n){let t=new nn(n),o=7238264,l=4869716,a=34;for(let f=0;f<4;f++){let c=f*tn/4+tn/8,r=Math.cos(c),m=Math.sin(c);t.add(Ot(.22,.3,a,4),{p:[r*1.2,a/2,m*1.2],r:[m*.06,0,-r*.06],c:o})}for(let f=3;f<a-2;f+=4.5){let c=2.6-f*.035;t.add(et(c*1.9,.18,.18),{p:[0,f,c*.95*.72],c:l}),t.add(et(c*1.9,.18,.18),{p:[0,f,-c*.95*.72],c:l}),t.add(et(.18,.18,c*1.9),{p:[c*.95*.72,f,0],c:l}),t.add(et(.18,.18,c*1.9),{p:[-c*.95*.72,f,0],c:l})}return t.add(Hi(2.6,1.1,10),{p:[1.8,a*.72,0],r:[0,0,-1.9],c:13685976}),t.add(Hi(1.8,.8,10),{p:[-1.5,a*.55,.6],r:[.3,0,1.8],c:13685976}),t.add(et(2.2,1.6,2.2),{p:[0,1,0],c:l}),t.add(Ot(.12,.12,6,4),{p:[0,a+3,0],c:o}),t.add(Vn(.55,6,4),{p:[0,a+6.2,0],c:Mo,g:-5,j:0}),t.add(Vn(.35,6,4),{p:[1.1,a*.5,1.1],c:Mo,g:-3.5,j:0}),{geometry:t.build(),colliders:[Ln(0,0,0,0,a+5,0,1.9)]}}function rp(n){let t=new nn(n),o=14725152,l=1973790;t.add(Ot(2.2,2.2,5,12),{p:[0,3,0],c:13158076}),t.add(Vn(2.2,12,5),{p:[0,5.5,0],s:[1,.45,1],c:13158076}),t.add(Ot(2.26,2.26,.6,12,!0),{p:[0,2,0],c:o}),t.add(Ot(2.26,2.26,.6,12,!0),{p:[0,2.6,0],c:l}),t.add(Ot(2.26,2.26,.6,12,!0),{p:[0,3.2,0],c:o}),t.add(Ot(.35,.35,1,6),{p:[.9,6.2,0],c:5921370}),t.add(Vn(.3,6,4),{p:[.9,6.8,0],c:16747040,g:-4,j:0});for(let a=0;a<4;a++){let f=a*tn/4+.4;t.add(et(.3,1.2,.3),{p:[Math.cos(f)*1.8,.6,Math.sin(f)*1.8],c:5921370})}return{geometry:t.build(),colliders:[Ln(0,1.9,0,0,4.6,0,2.4)]}}function ap(n,t){let o=new nn(n);return o.add(Er(Math.floor(n()*1e6),1),{p:[0,.35,0],c:t.rock,j:.1}),{geometry:o.build(),colliders:[Wn(0,.35,0,.82)]}}function sp(n,t){let o=new nn(n),l=0,a=[10901551,12611644,9061414,12085306];for(let f=0;f<4;f++){let c=2.6-f*.45,r=3.4+n()*1.4;o.add(Er(Math.floor(n()*1e6),0,{sy:1}),{p:[0,l+r/2,0],s:[c,r*.62,c],c:a[f],j:.08}),l+=r*.92}return o.add(Er(Math.floor(n()*1e6),0),{p:[.3,l+.8,0],s:[3.4,1.3,3],c:8010272,j:.08}),{geometry:o.build(),colliders:[Ln(0,0,0,0,l,0,2.2),Wn(.3,l+.8,0,3)]}}function lp(n,t){let o=new nn(n),l=5929530,a=4876850;o.add(Ot(.55,.7,6.5,7),{p:[0,3.25,0],c:l}),o.add(Vn(.55,7,4),{p:[0,6.5,0],c:l});for(let[f,c,r]of[[1,2.6,2.4],[-1,3.6,1.8]])o.add(Ot(.36,.36,1.4,6),{p:[f*.9,c,0],r:[0,0,Math.PI/2],c:a}),o.add(Ot(.36,.4,r,6),{p:[f*1.55,c+r/2,0],c:a}),o.add(Vn(.28,6,4),{p:[f*1.55,c+r+.1,0],c:t.accent,g:1.6,j:0});return o.add(Vn(.35,6,4),{p:[0,7,0],c:t.accent,g:1.8,j:0}),{geometry:o.build(),colliders:[Ln(0,0,0,0,6.5,0,.9)]}}function cp(n){let t=new nn(n),o=4+Math.floor(n()*3);for(let l=0;l<o;l++){let a=l*tn/o+n(),f=l===0?0:.25+n()*.35,c=l===0?11:5+n()*5,r=l===0?1.6:.8+n()*.6;t.add(Hi(r,c,5),{p:[Math.cos(a)*(l?1.4:0),c/2-.3,Math.sin(a)*(l?1.4:0)],r:[Math.sin(a)*f,n()*tn,-Math.cos(a)*f],c:n()<.5?12577018:9097456,g:.12,j:.12})}return{geometry:t.build(),colliders:[Ln(0,0,0,0,9,0,1.6)]}}function fp(n){let t=new nn(n);t.add(Ot(.35,.5,4,6),{p:[0,2,0],c:4864558});for(let o=0;o<4;o++){let l=3.4-o*.7,a=3+o*2.4;t.add(Hi(l,3.6,7),{p:[0,a+1.8,0],r:[0,n(),0],c:2381898}),t.add(Hi(l*.82,1.3,7),{p:[0,a+3,0],r:[0,n(),0],c:15660280})}return{geometry:t.build(),colliders:[Ln(0,0,0,0,12,0,1.4)]}}function up(n){let t=new nn(n),o=5+Math.floor(n()*4),l=0;for(let a=0;a<o;a++){let f=n()*tn,c=a===0?0:1.2+n()*1.6,r=3+n()*7;l=Math.max(l,r),t.add(Ot(.85,.9,r,6),{p:[Math.cos(f)*c,r/2,Math.sin(f)*c],c:n()<.5?2367518:3156520,j:.1})}return t.add(et(3.2,.25,.3),{p:[.4,.15,1.6],r:[0,n()*3,0],c:16734740,g:2.2,j:0}),{geometry:t.build(),colliders:[Ln(0,0,0,0,l,0,2.4)]}}function dp(n){let t=new nn(n);t.add(Ot(1.6,4.2,3.2,8),{p:[0,1.6,0],c:2761762,j:.12}),t.add(Ot(1.5,1.5,.3,8),{p:[0,3.15,0],c:16738842,g:2.8,j:0});for(let o=0;o<5;o++){let l=n()*tn;t.add(et(.25,.2,2.4),{p:[Math.cos(l)*2.4,1.5,Math.sin(l)*2.4],r:[.6,-l,0],c:16734740,g:1.8,j:0})}return{geometry:t.build(),colliders:[Wn(0,1.2,0,3.2)]}}function pp(n,t){let o=new nn(n),l=5916214,a=t.foliage,f=4104288,c=t.accent,r=26;o.add(Ot(1.3,2.4,r,7,!0),{p:[0,r/2,0],c:l});for(let m=0;m<3;m++){let i=m*tn/3+n();o.add(Hi(1.1,6,5),{p:[Math.cos(i)*2.2,1.6,Math.sin(i)*2.2],r:[Math.sin(i)*1,0,-Math.cos(i)*1],c:l})}for(let m=0;m<3;m++){let i=m*tn/3+n(),_=Math.cos(i),E=Math.sin(i),y=r-6+m*2.5;o.add(Ot(.4,.6,7,5,!0),{p:[_*3,y,E*3],r:[E*.9,0,-_*.9],c:l}),o.add(Vn(5.5-m*.6,8,4),{p:[_*5.6,y+3,E*5.6],s:[1,.36,1],c:m%2?f:a,j:.1});for(let s=0;s<2;s++)o.add(Ql(.5,0),{p:[_*5.6+(n()-.5)*6,y+1.2,E*5.6+(n()-.5)*6],c,g:2.2,j:0})}return o.add(Vn(8,9,4),{p:[0,r+2,0],s:[1,.34,1],c:a,j:.1}),o.add(Vn(5,8,4),{p:[.8,r+4.2,-.5],s:[1,.4,1],c:f,j:.1}),{geometry:o.build(),colliders:[Ln(0,0,0,0,r,0,2.6),Wn(0,r+2.5,0,8.5)]}}function hp(n){let t=new nn(n),o=7+Math.floor(n()*3);for(let l=0;l<o;l++){let a=l*tn/o+n()*.4,f=Math.cos(a),c=Math.sin(a),r=2.2+n()*1.2;t.add(et(.7,.08,r),{p:[f*r*.45,.6+n()*.3,c*r*.45],r:[.5,-a+Math.PI/2,0],c:n()<.5?3836464:2781236})}return{geometry:t.build(),colliders:[]}}function mp(n,t){let o=new nn(n),l=7;o.add(Ot(.7,1.1,l,7),{p:[0,l/2,0],c:14209216}),o.add(Vn(4.6,12,5,0),{p:[0,l,0],s:[1,.42,1],c:11553440,j:.1}),o.add(Ot(4.1,4.1,.25,12),{p:[0,l-.25,0],c:t.accent,g:1.4,j:0});for(let a=0;a<6;a++){let f=n()*tn,c=n()*3;o.add(Vn(.35,5,3),{p:[Math.cos(f)*c,l+1.75,Math.sin(f)*c],c:15786224})}return{geometry:o.build(),colliders:[Ln(0,0,0,0,l,0,1.2),Wn(0,l+.5,0,4.4)]}}function gp(n){let t=new nn(n),o=9071174,l=0,a=0,f=.12+n()*.18,c=6,r=2.4;for(let m=0;m<c;m++){let i=f*(1+m*.35);t.add(Ot(.36-m*.025,.42-m*.025,r,6,!0),{p:[l+Math.sin(i)*r/2,a+Math.cos(i)*r/2,0],r:[0,0,-i],c:m%2?o:8019004}),l+=Math.sin(i)*r,a+=Math.cos(i)*r}for(let m=0;m<8;m++){let i=m*tn/8+n()*.3;t.add(et(5.6,.1,1.1),{p:[l+Math.cos(i)*2.6,a-.6,Math.sin(i)*2.6],r:[0,-i,-.42],c:m%2?4102706:3046954})}for(let m=0;m<3;m++)t.add(Ql(.34,0),{p:[l+(n()-.5)*.8,a-.5,(n()-.5)*.8],c:5917226});return{geometry:t.build(),colliders:[Ln(0,0,0,l,a,0,.9)]}}function _p(n,t){let o=new nn(n),l=4+Math.floor(n()*4),a=[11563263,7399679,14708944,10125567],f=0;for(let c=0;c<l;c++){let r=c*tn/l+n(),m=c===0?.05:.3+n()*.4,i=c===0?7+n()*3:2.5+n()*4,_=c===0?1.1:.5+n()*.4,E=Math.cos(r),y=Math.sin(r),s=a[Math.floor(n()*a.length)],C=y*m,te=-E*m;Jo.setFromEuler(vs.set(C,0,te)),oo.set(0,1,0).applyQuaternion(Jo);let B=E*(c?.9:0),Me=y*(c?.9:0);o.add(Ot(_,_*1.05,i,6),{p:[B+oo.x*i/2,oo.y*i/2-.2,Me+oo.z*i/2],r:[C,0,te],c:s,g:.35,j:.12}),o.add(Hi(_,_*2.2,6),{p:[B+oo.x*(i+_*1.1),oo.y*(i+_*1.1)-.2,Me+oo.z*(i+_*1.1)],r:[C,0,te],c:s,g:1.6,j:0}),f=Math.max(f,i)}return{geometry:o.build(),colliders:[Ln(0,0,0,0,f*.8,0,1.6)]}}function vp(n){let t=new nn(n),o=40;t.add(Ot(3.2,3.8,o,6),{p:[0,o/2,0],c:9067224,g:.22,j:.1}),t.add(Hi(3.2,8,6),{p:[0,o+4,0],c:13148415,g:1.8,j:0});for(let l=0;l<3;l++){let a=l*tn/3+n(),f=Math.cos(a),c=Math.sin(a),r=10+n()*10;t.add(Ot(1.3,1.5,r,6),{p:[f*3.4,r/2-.5,c*3.4],r:[c*.25,0,-f*.25],c:5951728,g:.3,j:.1})}return{geometry:t.build(),colliders:[Ln(0,0,0,0,o+6,0,3.8)]}}var cv={bunker:{build:J0,battle:!0,scale:[.95,1.15],spacing:9,align:.25,sink:.3,colors:!1},barricade:{build:ep,battle:!0,scale:[.9,1.25],spacing:2.6,align:.6,sink:.15,hp:45,kind:"barricade"},sandbags:{build:tp,battle:!0,scale:[.95,1.2],spacing:4.2,align:.7,sink:.12},tankWreck:{build:np,battle:!0,scale:[.95,1.2],spacing:5,align:.8,sink:.25},crashedHull:{build:ip,battle:!0,scale:[1,1.25],spacing:26,align:.6,sink:2.2},commTower:{build:op,battle:!0,scale:[.9,1.2],spacing:4,align:0,sink:.2},fuelTank:{build:rp,battle:!0,scale:[.9,1.1],spacing:3,align:0,sink:.1,hp:25,kind:"fuelTank",explosive:!0},rock:{build:ap,scale:[1.6,7.5],spacing:.9,align:.7,sink:.3,place:{minH:-1,maxSlope:.9}},hoodoo:{build:sp,scale:[.9,1.6],spacing:3,align:.1,sink:.2,place:{minH:0,maxSlope:.35}},cactus:{build:lp,scale:[.8,1.3],spacing:1.5,align:0,sink:.1,place:{minH:0,maxSlope:.3}},iceSpike:{build:cp,scale:[.8,1.8],spacing:2.4,align:.4,sink:.3,place:{minH:4,maxSlope:.8}},pine:{build:fp,scale:[.8,1.4],spacing:3,align:0,sink:.2,place:{minH:6,maxSlope:.4}},basalt:{build:up,scale:[.8,1.6],spacing:3,align:.2,sink:.4,place:{minH:2,maxSlope:.6}},vent:{build:dp,scale:[.9,1.6],spacing:4,align:.6,sink:.4,place:{minH:2,maxSlope:.35}},alienTree:{build:pp,scale:[.8,1.5],spacing:7,align:0,sink:.4,place:{minH:2,maxSlope:.4}},fern:{build:hp,scale:[.8,1.6],spacing:1.5,align:.6,sink:.1,place:{minH:.5,maxSlope:.6}},mushroom:{build:mp,scale:[.7,1.5],spacing:4.5,align:.2,sink:.2,place:{minH:.5,maxSlope:.45}},palm:{build:gp,scale:[.85,1.35],spacing:2.5,align:.1,sink:.3,place:{minH:.8,maxH:30,maxSlope:.4}},crystal:{build:_p,scale:[.7,1.8],spacing:2.4,align:.5,sink:.2,place:{minH:-5,maxSlope:.9}},spire:{build:vp,scale:[.6,1.3],spacing:5,align:.1,sink:.6,place:{minH:0,maxSlope:.5}}};var ti=Math.PI*2,wi=700,Ep=1800,er=2500,sc=45,Oa=()=>typeof performance<"u"?performance.now():Date.now(),Ts=null,ta=192,Ba=96,Rr=new oe(.28,.92,-.27).normalize();function xp(){let n=new Uint8Array(ta*Ba*4);for(let t=0;t<Ba;t++){let o=(t+.5)/Ba*Math.PI,l=Math.sin(o),a=-Math.cos(o);for(let f=0;f<ta;f++){let c=(f+.5)/ta*ti,r=-Math.cos(c)*l,m=Math.sin(c)*l,i=r*Rr.x+a*Rr.y+m*Rr.z,_=Math.exp(-i*i*9),E=xa(r*2.1+3.7,a*2.1,m*2.1,4),y=xa(r*3.3+11,a*3.3+7,m*3.3,3),s=xa(r*5.5-4,a*5.5,m*5.5+9,2),C=(t*ta+f)*4;n[C]=Math.min(255,(Sa(.44,.74,E)*(.45+.75*_)+_*.12)*255),n[C+1]=Sa(.5,.74,y)*255,n[C+2]=Sa(.5,.68,s)*_*255,n[C+3]=255}}return n}var Tr=null;function Sp(){if(!Tr){let t=qi(14580241),o=64;Tr=new Uint8Array(o*o*4);for(let l=0;l<o*o;l++){let a=(t()*.7+t()*.3)*255;Tr[l*4]=a,Tr[l*4+1]=t()*255,Tr[l*4+3]=255}}let n=new fr(Tr,64,64,lr,sr);return n.wrapS=n.wrapT=rr,n.magFilter=ar,n.minFilter=Ur,n.generateMipmaps=!0,n.colorSpace=cr,n.needsUpdate=!0,n}var Ga=n=>[n>>16&255,n>>8&255,n&255],fo=n=>n?n.map(([t,o])=>[t,Ga(o)]):void 0,Fa=new oe,bs=new oe,vt=new oe,br=new oe,vv=new Nn,lc=new Fi,Ha=new Je,Mp=new oe(0,0,1);function Ev(n,t){t=t||{};let o=Oa(),l=co[t.envId]?t.envId:"desert",a=t.env||co[l],f=!!t.belt,c=((t.seed|0)>>>0^mr("space:"+(t.index||0)))>>>0,r=qi(c),m=!!(n&&n.isPhone),i=t.starColor&&t.starColor.isColor?t.starColor.clone():new Je(1,.92,.8),_=new Qi;_.name="world:space";let E=[],y=[],s=[],C=[],te=n&&n.camera&&n.camera.far?n.camera.far:3e4,B=Math.max(7e3,Math.min(2e4,te*.66)),Me=r()*ti,Y=I=>I.applyAxisAngle(tl.DEFAULT_UP,Me),ee=f?2600:wi,Te=Y(f?new oe(-.35,-.28,-1).setLength(9e3):new oe(0,-160,-1790).setLength(Ep)),Ce=Y(new oe(170,90,640)),Fe=Y(new oe(.88+(r()-.5)*.3,.36+(r()-.5)*.3,.22+(r()-.5)*.3).normalize()),nt=80+r()*40,ut=Y(new oe(.85,.48+(r()-.5)*.3,.25).normalize().multiplyScalar(ee+560)).add(Te),Nt=new oe().subVectors(Te,Ce).normalize(),We=new ol(i,3.1);We.position.copy(Fe).multiplyScalar(1e3),We.target.position.set(0,0,0);let Bt=i.clone().lerp(new Je(6979839),.6),Ft=new Je(2363930),zt=new il(Bt,Ft,.42);_.add(We,We.target,zt);let rt=new Qi;rt.name="sky";let ue=new Qi;ue.quaternion.setFromEuler(new Vi(r()*ti,r()*ti,r()*ti)),rt.add(ue),_.add(rt);{Ts||(Ts=xp());let I=new fr(Ts,ta,Ba,lr,sr);I.wrapS=rr,I.magFilter=I.minFilter=ar,I.colorSpace=cr,I.needsUpdate=!0,s.push(I);let fe=(()=>{let D={};return i.getHSL(D),D.h})(),_e=new Je().setHSL((fe+.55+r()*.15)%1,.75,.42),le=new Je().setHSL((fe+.85+r()*.2)%1,.65,.36),Re=new to({side:ja,depthWrite:!1,fog:!1}),Be=Zo(I,lo());Re.colorNode=dn(.0025,.003,.009).add(dn(_e.r,_e.g,_e.b).mul(Be.r.mul(.34))).add(dn(le.r,le.g,le.b).mul(Be.g.mul(.2))).mul(Tn(1).sub(Be.b.mul(.7)));let Le=new Ji(B,48,24),K=new wn(Le,Re);K.renderOrder=20,K.frustumCulled=!1,K.name="nebula",ue.add(K),E.push(Le),y.push(Re)}{let I=m?1300:2e3,fe=B*.9,_e=new Float32Array(I*4),le=new Float32Array(I*4);for(let Ae=0;Ae<I;){let me=r()*2-1,ie=r()*ti,z=Math.sqrt(1-me*me),b=z*Math.cos(ie),H=me,j=z*Math.sin(ie),V=b*Rr.x+H*Rr.y+j*Rr.z;if(r()>.3+.7*Math.exp(-V*V*12))continue;let ae=r()<.045,w=Ae*4;_e[w]=b*fe,_e[w+1]=H*fe,_e[w+2]=j*fe,_e[w+3]=fe*.0034*(ae?1.7+r()*.8:.55+r()*.9),Ha.setHSL(.55+r()*.17-(r()<.25?.5:0),.2+r()*.45,.8).multiplyScalar(ae?3+r()*2:.35+r()*.9),le[w]=Ha.r,le[w+1]=Ha.g,le[w+2]=Ha.b,le[w+3]=r(),Ae++}let Re=qr(new Po(_e,4)),Be=qr(new Po(le,4)),Le=new Kr({transparent:!0,depthWrite:!1,blending:Hn,fog:!1});Le.positionNode=Re.xyz,Le.scaleNode=Re.w;let K=lo().sub(.5).length().mul(2);Le.colorNode=Be.rgb.mul(gi(eo.mul(2.2).add(Be.a.mul(60))).mul(.15).add(.85)),Le.opacityNode=Tn(1).sub(Ai(0,1,K)).pow(2);let D=new Or(Le);D.count=I,D.frustumCulled=!1,D.renderOrder=15,D.name="stars",ue.add(D),y.push(Le)}{let I=new Kr({transparent:!0,depthWrite:!1,blending:Hn,fog:!1}),fe=lo().sub(.5).mul(2),_e=fe.length(),le=Tn(1).sub(Ai(.035,.06,_e)),Re=ga(_e.mul(-9)).mul(1.7).add(ga(_e.mul(-3.2)).mul(.32)),Be=Ko(gi(zr(fe.y,fe.x).mul(3))).pow(28).mul(ga(_e.mul(-5))).mul(.55),Le=i,K=i.clone().lerp(new Je(1,1,1),.65);I.colorNode=dn(K.r,K.g,K.b).mul(le.mul(9)).add(dn(Le.r,Le.g,Le.b).mul(Re.add(Be))),I.opacityNode=Tn(1);let D=new Or(I);D.position.copy(Fe).multiplyScalar(B*.8),D.scale.setScalar(B*.5),D.frustumCulled=!1,D.renderOrder=16,D.name="sun",rt.add(D),y.push(I)}let it=a.planetLook,st=hn(Fe.clone()),kt=dl({scene:_,uSunDir:st,isPhone:m}),F=c>>>5&1,J=t.key||"frontier-"+l+"-"+F,Ee=(I,fe,_e)=>{let le=new Je().setHSL((I%1+1)%1,fe,_e);return[le.r*255,le.g*255,le.b*255]},L=r(),be=f?{key:J+":giant",name:"GIANT",type:"gas",paint:"gas",r:ee,seed:40+c%50,stops:[[0,Ee(t.tint||0,.4,.28)],[.3,Ee((t.tint||0)+.05,.42,.52)],[.55,Ee((t.tint||0)+.09,.3,.8)],[.8,Ee((t.tint||0)-.03,.45,.42)],[1,Ee(t.tint||0,.3,.84)]],turb:.14,freq:11,detail:.45,tilt:.25+L*.3,spin:.006,atmo:{c:Ee(t.tint||0,.6,.7).map(I=>I/255),p:3,s:.9,k:1.025},ring:"saturn",gap:60,ringColors:[Ee((t.tint||0)+.05,.25,.55),Ee((t.tint||0)+.08,.2,.85)]}:{key:J+":planet",name:t.planetName||"PLANET",type:"rocky",paint:it.paint,r:wi,seed:7+F*31+mr(l)%40,tilt:.2+L*.35,spin:.004,stops:fo(it.stops),ocean:fo(it.ocean),land:fo(it.land),desert:it.desert!==void 0?Ga(it.desert):void 0,sea:it.sea,clouds:!!it.clouds,atmo:it.atmo,moons:[{r:nt,stops:fo(it.moon)}]},ne=kt.create(be,{x:1,y:0});ne.group.position.copy(Te),kt.runBakes(m?320:400);let _t=[],Ge=null,Ye=null;if(ne.group.traverse(I=>{if(!I.isMesh)return;I.material&&I.material.map&&_t.push(I.material.map);let fe=I.geometry&&I.geometry.parameters?I.geometry.parameters.radius:0;!f&&Math.abs(fe-wi)<.001&&I.material&&I.material.map?Ge=I:!f&&Math.abs(fe-nt)<.001&&(Ye=I)}),Ye&&Ye.position.subVectors(ut,Te),Ge){let I=Sp();s.push(I);let fe=new Yr({roughness:1,metalness:0}),_e=Zo(Ge.material.map,lo()),le=Zo(I,lo().mul(kr(96,48))).r.mul(.6).add(Zo(I,lo().mul(kr(331,165))).g.mul(.4));if(fe.colorNode=_e.rgb.mul(le.mul(.42).add(.79)),it.emissive){let Re=it.emissive;fe.emissiveNode=_e.rgb.mul(_e.rgb).mul(dn(Re[0],Re[1],Re[2]).mul(1.6))}Ge.material=fe,y.push(fe)}let Ke=[];{let I=qi((c^189562133)>>>0),fe=Te.clone().normalize(),_e=[],le=Object.keys(co).filter(Le=>Le!==l);for(let Le=le.length-1;Le>0;Le--){let K=Math.floor(I()*(Le+1)),D=le[Le];le[Le]=le[K],le[K]=D}let Re=Array.isArray(t.backdrops)&&t.backdrops.length?t.backdrops:null,Be=Re?Math.min(Re.length,m?3:4):m?3:4;for(let Le=0;Le<Be;Le++){let K=null;for(let ie=0;ie<60&&!K;ie++){let z=I()*ti,b=(I()-.5)*.9,H=Math.sqrt(1-b*b),j=new oe(Math.cos(z)*H,b,Math.sin(z)*H);j.dot(fe)>Math.cos(.75)||j.dot(Fe)>Math.cos(.45)||_e.some(V=>V.dot(j)>Math.cos(.6))||(K=j)}if(!K)continue;_e.push(K);let D,Ae;if(Re){let ie=Re[Le],z=ie.look;D={key:"frontier-bg-"+ie.id,name:ie.name,type:"rocky",paint:z.paint,r:ie.r||500,seed:11+mr(ie.id)%50,tilt:I()*.5,spin:.012,stops:fo(z.stops),ocean:fo(z.ocean),land:fo(z.land),desert:z.desert!==void 0?Ga(z.desert):void 0,sea:z.sea,clouds:!!z.clouds&&!m,atmo:z.atmo},Ae=4800+I()*2800}else if(Le===0){let ie=I(),z=(b,H,j)=>{let V=new Je().setHSL((b%1+1)%1,H,j);return[V.r*255,V.g*255,V.b*255]};D={key:"frontier-bg-gas-"+c%7,name:"GIANT",type:"gas",paint:"gas",r:900+I()*300,seed:I()*100,stops:[[0,z(ie,.45,.3)],[.3,z(ie+.04,.45,.55)],[.55,z(ie+.08,.35,.82)],[.8,z(ie-.03,.5,.45)],[1,z(ie,.3,.85)]],turb:.1+I()*.08,freq:9+I()*6,detail:.45,tilt:.2+I()*.4,spin:.01,atmo:{c:z(ie,.6,.7).map(b=>b/255),p:3,s:.9,k:1.025},ring:I()<.65?"saturn":"uranus",gap:60,ringColors:[z(ie+.05,.25,.55),z(ie+.08,.2,.85)]},Ae=8200+I()*1200}else{let ie=le[(Le-1)%le.length],z=co[ie].planetLook;D={key:"frontier-bg-"+ie,name:co[ie].name,type:"rocky",paint:z.paint,r:380+I()*320,seed:11+mr(ie)%50,tilt:I()*.5,spin:.012,stops:fo(z.stops),ocean:fo(z.ocean),land:fo(z.land),desert:z.desert!==void 0?Ga(z.desert):void 0,sea:z.sea,clouds:!!z.clouds&&!m,atmo:z.atmo},Ae=4600+I()*2600}let me=kt.create(D,{x:1,y:0});me.group.position.copy(K).multiplyScalar(Ae),me.group.traverse(ie=>{ie.isMesh&&ie.material&&ie.material.map&&_t.push(ie.material.map)}),Ke.push(me)}}let we={position:Te,radius:wi,name:t.planetName||be.name,envId:l},Qt=Mr(Te.x,Te.y,Te.z,wi,null),ot=Mr(ut.x,ut.y,ut.z,nt*.98,null),bt=f?[]:[Qt,ot],at=Oa(),mt=tc(64),St=[];if(f){let fe=r()*ti;for(let _e=0;_e<8;_e++){let le=_e/7*2-1,Re=Y(new oe(le*1700,Math.sin(le*2.2+fe)*90,-380-le*le*320+(r()-.5)*120)),Be=250+r()*80;if(Re.distanceTo(Ce)<Be+220)continue;let Le=new Nn().setFromEuler(new Vi((r()-.5)*.25,r()*ti,(r()-.5)*.25));St.push({center:Re,radius:Be,flat:.22+r()*.08,q:Le})}}else{let I=[[-900,120,-300,330],[950,-80,200,300],[-300,260,1300,260],[600,300,1150,240]],fe=r()<.6?3:2,_e=[0,1,r()<.5?2:3];for(let le=0;le<fe;le++){let Re=I[_e[le]];for(let Be=0;Be<20;Be++){let Le=Y(new oe(Re[0]+(r()-.5)*300,Re[1]+(r()-.5)*200,Re[2]+(r()-.5)*300)),K=Re[3]*(.85+r()*.3);if(Le.length()+K*.5>er-200||Le.distanceTo(Ce)<K+260||Le.distanceTo(Te)<wi+K+180)continue;vt.subVectors(Te,Ce);let D=vt.length();vt.multiplyScalar(1/D);let Ae=Math.max(0,Math.min(D,br.subVectors(Le,Ce).dot(vt)));if(br.copy(Ce).addScaledVector(vt,Ae).distanceTo(Le)<K+200||St.some(ie=>ie.center.distanceTo(Le)<ie.radius+K+150))continue;let me=new Nn().setFromEuler(new Vi((r()-.5)*1.2,r()*ti,(r()-.5)*1.2));St.push({center:Le,radius:K,flat:.32+r()*.2,q:me});break}}}let X=4,de=2,Ne=[],re=f?[t.tint||.07,.3]:{desert:[.06,.32],ice:[.58,.12],lava:[.02,.28],jungle:[.09,.2],ocean:[.08,.15],crystal:[.74,.22]}[l]||[.07,.2];function Xe(I,fe,_e,le,Re){if(mt.overlaps(I,fe,_e,le*.95+4)||vt.set(I,fe,_e).distanceTo(Ce)<le+120)return!1;let Be={kind:"asteroid",position:new oe(I,fe,_e),r:le,size:le,hp:le*7,alive:!0,destructible:le<12,variant:Re?X+Math.floor(r()*de):Math.floor(r()*X),pool:null,idx:-1,color:new Je,collider:null,q:new Nn().setFromEuler(new Vi(r()*ti,r()*ti,r()*ti)),axis:new oe(r()-.5,r()-.5,r()-.5).normalize(),rate:(.06+r()*.32)*Math.min(1,14/le)*(r()<.5?-1:1)};return r()<.12?Be.color.setHSL(re[0]+(r()-.5)*.05,re[1]+.15,.36+r()*.2):Be.color.setHSL(.06+r()*.05,.06+r()*.16,.26+r()*.26),Be.collider=mt.add(Mr(I,fe,_e,le*.86,Be)),Ne.push(Be),!0}{let I=f?m?50:70:m?72:96;for(let fe of St){let _e=2+(r()<.5?1:0);for(let le=0,Re=0;le<_e&&Re<40;Re++)vt.set((r()-.5)*1.1,(r()-.5)*1.1*fe.flat,(r()-.5)*1.1).multiplyScalar(fe.radius).applyQuaternion(fe.q).add(fe.center),Xe(vt.x,vt.y,vt.z,60+r()*60,!0)&&le++;for(let le=0,Re=0;le<I&&Re<I*8;Re++){let Be=r()*2-1,Le=r()*ti,K=Math.sqrt(1-Be*Be),D=Math.cbrt(r())*fe.radius;vt.set(K*Math.cos(Le)*D,Be*D*fe.flat,K*Math.sin(Le)*D).applyQuaternion(fe.q).add(fe.center);let Ae=3+37*Math.pow(r(),2.3);Xe(vt.x,vt.y,vt.z,Ae,Ae>30)&&le++}}}let ke=Jl({spin:!0});y.push(ke);let x=[];for(let I=0;I<X+de;I++){let fe=Ne.filter(D=>D.variant===I);if(!fe.length){x.push(null);continue}let _e=I>=X,le=new nn(qi(c^I*7919));le.add(Er(c%9973+I*131,_e?2:1,{amp:_e?.24:.2,cuts:_e?4:3}),{c:16777215,j:.14});let Re=le.build(),Be=new Po(new Float32Array(fe.length*3),3),Le=new Po(new Float32Array(fe.length*4),4);Re.setAttribute("ctr",Be),Re.setAttribute("spin",Le);let K=new _i(Re,ke,fe.length,{colors:!0,parent:_,name:"rocks"+I});for(let D of fe)D.pool=K,D.idx=K.alloc(),K.setTransform(D.idx,D.position,D.q,D.r),K.setColor(D.idx,D.color),Be.setXYZ(D.idx,D.position.x,D.position.y,D.position.z),Le.setXYZW(D.idx,D.axis.x,D.axis.y,D.axis.z,D.rate);K.commit(),x.push(K),C.push(K),E.push(Re)}let S=Oa(),A=$l({roughness:.55,metalness:.42});y.push(A);let P=null,O=null,G="station",Pe={kind:"structure",destructible:!1,alive:!0};{let I=((t.index||0)+(c&1))%2===0;G=I?"station":"wreck";let fe=null;for(let me=0;me<30&&!fe;me++){let ie=Y(new oe(650+(r()-.5)*400,220+(r()-.5)*200,-900+(r()-.5)*400));me>15&&ie.set((r()-.5)*2600,(r()-.5)*800,(r()-.5)*2600),!(ie.length()>er-450||ie.distanceTo(Te)<wi+420||ie.distanceTo(Ce)<450)&&(St.some(z=>z.center.distanceTo(ie)<z.radius+330)||(fe=ie))}P=fe||Y(new oe(650,220,-900));let _e=new Nn().setFromEuler(new Vi((r()-.5)*.7,r()*ti,(r()-.5)*.7)),le=I?ic(qi(c^22439)):oc(qi(c^16068)),Re=new wn(le.hull,A);Re.position.copy(P),Re.quaternion.copy(_e),Re.name=G,_.add(Re),E.push(le.hull),le.ring&&(O=new wn(le.ring,A),O.position.copy(P),O.quaternion.copy(_e),O.name="stationRing",_.add(O),E.push(le.ring)),lc.compose(P,_e,vt.set(1,1,1));let Be=[];nc(le.colliders,lc,1,Pe,Be);for(let me of Be)mt.add(me);let Le=new nn(qi(c^3563)),K=m?40:55;for(let me=0,ie=0;me<K&&ie<K*6;ie++){let z=r()*2-1,b=r()*ti,H=Math.sqrt(1-z*z),j=95+Math.pow(r(),.8)*240;vt.set(H*Math.cos(b)*j,z*j*.45,H*Math.sin(b)*j).applyQuaternion(_e).add(P);let V=.6+r()*.9;if(mt.overlaps(vt.x,vt.y,vt.z,9*V+3))continue;let ae=rc(Le,r,vt.x,vt.y,vt.z,V);mt.add(Mr(vt.x,vt.y,vt.z,ae*.75,Pe)),me++}let D=Le.build(),Ae=new wn(D,A);Ae.name="debris",Ae.frustumCulled=!1,_.add(Ae),E.push(D)}let Oe=ac(qi(c^27262),sc),At=new Qi;At.name="jumpGate",At.visible=!1;let ge;{let I=null,fe=-1e9,_e=96,le=Math.PI*(3-Math.sqrt(5));for(let Re=0;Re<_e;Re++){let Be=1-(Re+.5)/_e*2,Le=Math.sqrt(1-Be*Be),K=Re*le,D=f?vt.set(Math.cos(K)*Le,Be*.4,Math.sin(K)*Le).multiplyScalar(1100):vt.set(Math.cos(K)*Le,Be,Math.sin(K)*Le).multiplyScalar(wi+560).add(Te),Ae=D.length();if(Ae>er-400)continue;let me=D.distanceTo(P)>420&&D.distanceTo(ut)>nt+320&&D.distanceTo(Ce)>280;for(let z of St)D.distanceTo(z.center)<z.radius+240&&(me=!1);if(!me)continue;let ie=-Ae+r()*150;ie>fe&&(fe=ie,I=D.clone())}ge=I||(f?Y(new oe(0,150,1100)):Te.clone().addScaledVector(vt.subVectors(Ce,Te).normalize(),wi+560))}At.position.copy(ge);let Ve=new wn(Oe.frame,A),Et=new wn(Oe.inner,A);E.push(Oe.frame,Oe.inner);let Ut=hn(0),T;{let I=new ma(Oe.innerR,64),fe=new to({transparent:!0,depthWrite:!1,blending:Hn,side:Mi,fog:!1}),_e=lo().sub(.5).mul(2),le=_e.length(),Re=zr(_e.y,_e.x),Be=gi(Re.mul(5).add(le.mul(14)).sub(eo.mul(3.2))).mul(.5).add(.5),Le=gi(le.mul(26).sub(eo.mul(5))).mul(.5).add(.5).pow(4),K=Ai(.6,1,le),D=Tn(1).sub(Ai(0,.35,le));fe.colorNode=dn(.22,.9,1.35).mul(Be.mul(.3).add(Le.mul(.35)).add(K.mul(.9)).add(D.mul(.5)).mul(Ut)),T=new wn(I,fe),T.renderOrder=8,E.push(I),y.push(fe)}At.add(Ve,Et,T),_.add(At);let Yt=mt.add(Ss(ge.x,ge.y,ge.z,0,0,1,sc,3.4,Pe));Yt.active=!1;let Lt=new oe(0,0,1),En=ec({count:m?140:200,box:240,size:.5,color:11058400,opacity:.5,additive:!0,rng:r});_.add(En.object),y.push(En.object.material);let Kn=Oa();console.log("[frontier/world] space "+l+": sky+planet "+(at-o).toFixed(1)+" ms, rocks "+(S-at).toFixed(1)+" ms, total "+(Kn-o).toFixed(1)+" ms; "+Ne.length+" asteroids in "+St.length+" fields, "+G+", baking "+kt.baking);let jn=!0,Zn=!1,Qn=!1,q=0,Se=!0,Qe=0,ct=!1,pt=new oe,Gt={planet:we},an={};function sn(I,fe){n&&n.events&&n.events.emit&&n.events.emit(I,fe)}function It(I){if(!I.alive)return;I.alive=!1,I.hp=0,I.collider.active=!1,I.pool.free(I.idx);let fe=n&&n.fx;fe&&(fe.explosion&&fe.explosion(I.position,Math.max(.6,I.r/4),16752736),fe.debris&&fe.debris(I.position,Math.round(6+I.r*1.2),I.color,Math.max(.6,I.r/6))),sn("obstacleDestroyed",{position:I.position.clone(),size:I.r,kind:"asteroid"})}let ln={kind:"space",group:_,sunDir:Fe,envId:l,name:t.name||"SECTOR",planet:f?null:we,landmark:G,belt:f,bounds:{center:new oe(0,0,0),radius:er},spawn:{position:Ce,forward:Nt},hazardLevel:null,jumpGatePosition:null,asteroidFields:St,update(I,fe){let _e=fe||n;_e&&_e.scene&&_e.scene.fog&&(_e.scene.fog=null);let le=_e&&_e.camera;le&&rt.position.copy(le.position),ne.update(I,le);for(let Le=0;Le<Ke.length;Le++)Ke[Le].update(I,le);kt.baking&&kt.runBakes(m?2.5:4),O&&O.rotateY(I*.045);let Re=_e&&_e.player,Be=Re&&Re.position;if(Zn){if(q<1){q=Math.min(1,q+I/1.6);let Le=q*q*(3-2*q);At.scale.setScalar(.05+.95*Le),Ut.value=Le}Et.rotation.z-=I*.9,Ve.rotation.z+=I*.08}if(Be&&Re.alive!==!1){let Le=Be.distanceTo(Te);if(f||(jn&&Le<wi*1.06?(jn=!1,sn("enterAtmosphere",Gt)):!jn&&Le>wi*1.12&&(jn=!0)),Zn&&!Qn){let K=vt.subVectors(Be,ge).dot(Lt);if(ct&&K>0!=Qe>0){let D=Qe/(Qe-K||1e-6);br.lerpVectors(pt,Be,D).sub(ge),br.addScaledVector(Lt,-br.dot(Lt)),br.length()<Oe.innerR+1&&(Qn=!0,sn("jumpGate",an))}Qe=K,pt.copy(Be),ct=!0}}for(let Le=0;Le<x.length;Le++)x[Le]&&x[Le].commit()},gravityAt(I,fe){if(f)return fe.set(0,0,0);vt.subVectors(Te,I);let _e=vt.length(),le=wi*2.5;if(_e>=le||_e<1)return fe.set(0,0,0);let Re=1-(_e-wi)/(le-wi);return fe.copy(vt).multiplyScalar(3*Math.min(1,Re)*Re/_e)},heightAt(){return-1/0},groundNormalAt(I,fe,_e){return _e.set(0,1,0)},hazardAt(){return null},collideSphere(I,fe,_e){let le=mt.collide(I.x,I.y,I.z,fe,_e);for(let Re=0;Re<bt.length;Re++){let Be=Ua(bt[Re],I.x,I.y,I.z,fe,Fa);Be>le&&(le=Be,_e.copy(Fa))}return le},raycast(I,fe,_e,le){if(!(_e>0))return!1;let Re=1/0,Be=null;mt.raycast(I.x,I.y,I.z,fe.x,fe.y,fe.z,_e)&&(Re=mt.hit.t,Be=mt.hit.collider.ref,bs.copy(mt.hit.normal));for(let Le=0;Le<bt.length;Le++){let K=Ms(bt[Le],I.x,I.y,I.z,fe.x,fe.y,fe.z,Math.min(_e,Re),Fa);K>=0&&K<Re&&(Re=K,Be=null,bs.copy(Fa))}return Re===1/0?!1:(le&&(le.dist=Re,le.point&&le.point.set(I.x+fe.x*Re,I.y+fe.y*Re,I.z+fe.z*Re),le.normal&&le.normal.copy(bs),le.ref=Be&&Be.destructible||Be&&Be.kind==="asteroid"?Be:null),!0)},obstaclesNear(I,fe,_e){let le=mt.near(I,fe,_e,0);for(let Re=0;Re<bt.length;Re++){let Be=bt[Re],Le=fe+Be.radius;Be.position.distanceToSquared(I)<Le*Le&&(_e[le++]=Be)}return _e.length>le&&(_e.length=le),le},hitObstacle(I,fe,_e){!I||I.kind!=="asteroid"||!I.destructible||!I.alive||!(fe>0)||(I.hp-=fe,I.hp<=0&&It(I))},spawnPoints(I,fe,_e){_e=_e||[],fe=Math.max(0,fe|0);let le=qi((c^mr(I||"air")^Math.imul(++mn,2654435761))>>>0),Re=(D,Ae)=>{(!_e[D]||!_e[D].isVector3)&&(_e[D]=new oe),_e[D].copy(Ae)},Be=n&&n.player,Le=Be&&Be.position?Be.position:Ce,K=0;if(I==="crate"||I==="core"){let D=St.map(Ae=>({c:Ae.center,r:Ae.radius*.9,flat:Ae.flat,q:Ae.q})).concat([{c:P,r:300,flat:.5,q:null}]);for(let Ae=0;Ae<fe*80&&K<fe;Ae++){let me=D[Math.floor(le()*D.length)],ie=le()*2-1,z=le()*ti,b=Math.sqrt(1-ie*ie),H=(.25+.75*Math.cbrt(le()))*me.r;if(vt.set(b*Math.cos(z)*H,ie*H*me.flat,b*Math.sin(z)*H),me.q&&vt.applyQuaternion(me.q),vt.add(me.c),vt.length()>er-150||mt.overlaps(vt.x,vt.y,vt.z,9))continue;let j=!0;for(let V=0;V<K;V++)if(_e[V].distanceTo(vt)<(Ae<fe*40?110:50)){j=!1;break}j&&Re(K++,vt)}}for(let D=0;K<fe&&D<fe*120;D++){let Ae=le()*2-1,me=le()*ti,ie=Math.sqrt(1-Ae*Ae),z=400+le()*800;if(vt.set(ie*Math.cos(me),Ae*.6,ie*Math.sin(me)).normalize().multiplyScalar(z).add(Le),vt.length()>er-200&&vt.setLength(er-200-le()*300),vt.distanceTo(Te)<wi*1.15+80||vt.distanceTo(ut)<nt+80||mt.overlaps(vt.x,vt.y,vt.z,30))continue;let b=!0,H=D<fe*60?260:120;for(let j=0;j<K;j++)if(_e[j].distanceTo(vt)<H){b=!1;break}b&&Re(K++,vt)}return _e.length=K,_e},activateJumpGate(){if(!Zn){Zn=!0,q=0,ct=!1,Qn=!1;let I=n&&n.player;vt.copy(I&&I.position?I.position:Ce).sub(ge),vt.lengthSq()<1&&vt.set(0,0,1),Lt.copy(vt.normalize()),At.quaternion.setFromUnitVectors(Mp,Lt),At.scale.setScalar(.05),At.visible=!0,Yt.nx=Lt.x,Yt.ny=Lt.y,Yt.nz=Lt.z,Yt.active=!0,ln.jumpGatePosition=ge}return ge},dispose(){if(Se){Se=!1,_.parent&&_.parent.remove(_),ne.dispose();for(let I of Ke)I.dispose();for(let I of _t)I.dispose();for(let I of C)I.dispose();for(let I of E)I.dispose();for(let I of y)I.dispose();for(let I of s)I.dispose();mt.clear()}},_debug:{rockRecs:Ne,fields:St,cols:mt,gatePos:ge,moonPos:ut,moonR:nt,landmarkPos:P,bodies:kt,body:ne,timings:{sky:at-o,rocks:S-at,total:Kn-o}}},mn=0;return ln}var Tp=Math.PI/180,Rs=1100,bp=120,Rp=Math.cos(1.6*Tp),Ap=230,yp=3.4,cc=3.4,fc=4.5,uc=460,wp=85,Cp=2.2,dc=6,Pp=8,As=10,ys=10,pc=new oe(0,0,1);function Ar(n,t,o,l){let a=n.index?n.toNonIndexed():n;for(let r of Object.keys(a.attributes))r!=="position"&&a.deleteAttribute(r);let f=a.attributes.position.count,c=new Float32Array(f*3);for(let r=0;r<f;r++)c[r*3]=t,c[r*3+1]=o,c[r*3+2]=l;return a.setAttribute("color",new Ti(c,3)),a}function Lp(){let n=new Cn(1,1,1,10,1,!0);n.rotateX(Math.PI/2),n.translate(0,0,.5);let t=new Cn(.32,.32,1,6,1,!0);return t.rotateX(Math.PI/2),t.translate(0,0,.5),bn([Ar(n,.35,.35,.35),Ar(t,2.2,2.2,2.2)])}function Ip(){let n=[Ar(new Bn(1,.07,4,20),1,1,1),Ar(new Bn(.55,.05,4,16),.8,.8,.8)];for(let t=0;t<4;t++){let o=new Wi(2,.05,.05);o.rotateZ(t*Math.PI/4),n.push(Ar(o,.75,.75,.75))}return bn(n)}function Dp(){let n=[],t=new Bn(1,.045,4,24),o=new Bn(1,.045,4,24);o.rotateX(Math.PI/2);let l=new Bn(1,.045,4,24);l.rotateY(Math.PI/2);let a=new Bn(1,.035,4,24);a.rotateY(Math.PI/4);let f=new Bn(1,.035,4,24);f.rotateY(-Math.PI/4);for(let c of[t,o,l,a,f])n.push(Ar(c,1,1,1));return bn(n)}function Rv(n,t){t=t||{};let o=!!t.arena,l=n.scene,a=X=>(X.visible=!1,X.frustumCulled=!1,l.add(X),X),f=X=>new zi({vertexColors:!0,color:X,transparent:!0,blending:Hn,depthWrite:!1,fog:!1,side:Mi}),c=Lp(),r=Ip(),m=Dp(),i=[];for(let X=0;X<dc;X++)i.push({mesh:a(new wn(c,f(X===0?new Je(3.4,.7,1.4):new Je(3.6,.45,.4)))),life:0});let _=f(new Je(1.3,3.4,.8)),E=[];for(let X=0;X<Pp;X++)E.push({mesh:a(new wn(r,_)),alive:!1,pos:new oe,dir:new oe,target:null,speed:0,life:0,visual:!1,spin:0});let y=f(new Je(1,2.8,.6)),s=[];for(let X=0;X<As;X++)s.push(a(new wn(m,y)));let C=new to({transparent:!0,blending:Hn,depthWrite:!1,fog:!1});{let X=Tn(1).sub(pr.dot(dr).abs().clamp(0,1));C.colorNode=dn(.22,.75,1.6).mul(X.pow(3.2).mul(.85).add(.012))}let te=new Ji(1,24,16),B=[];for(let X=0;X<ys;X++)B.push(a(new wn(te,C)));let Me=new oe,Y=new oe,ee={dist:0,point:new oe,normal:new oe,ref:null},Te=new Je(3.4,.7,1.4),Ce=new Je(2,1.2,4),Fe=new Je(1.3,3.4,.8),nt=()=>typeof n.rng=="function"?n.rng():Math.random(),ut=(X,de)=>{n.audio&&n.audio.play&&n.audio.play(X,de)};function Nt(X){let de=Do[X],Ne=n.player;if(!de||!Ne||!Ne.pw)return null;let re=Ne.pw,Xe=!o&&n.gear&&n.gear.pwdurK||1;switch(X){case"net":re.net=de.dur*Xe,re.nets=Math.min(6,(re.nets||0)+de.charges);break;case"infinity":re.infinity=de.dur*Xe,Ne.energy=1;break;case"emp":o||L(Ne.position,!0);break;case"nano":re.nano=de.dur*Xe;break;default:re[X]=Math.max(re[X]||0,de.dur*Xe)}return ut("upgrade"),n.fx&&n.fx.shockwave&&n.fx.shockwave(Ne.position,.7,We.set(de.glow[0],de.glow[1],de.glow[2])),de}let We=new Je,Bt=!1,Ft=0,zt=0,rt=0;function ue(X,de,Ne,re,Xe){let ke=X.mesh;ke.position.copy(de),ke.quaternion.setFromUnitVectors(pc,Ne),ke.scale.set(Xe,Xe,Math.max(1,re)),ke.visible=!0}function it(X,de,Ne,re){if(!de)return;Bt=!0;let Xe=n.enemies,ke=n.world,x=Rs,S=null;ke&&ke.raycast&&ke.raycast(de,Ne,Rs,ee)&&(x=ee.dist,S=ee.ref);let A=Xe&&Xe.nearestInCone?Xe.nearestInCone(de,Ne,Rp,x):null,P=bp*(re||1)*X;A&&A.alive!==!1?(x=Math.max(1,de.distanceTo(A.position)-(A.radius||2)*.5),Xe.damage&&Xe.damage(A,P,A.position,"player")):S&&ke.hitObstacle&&ke.hitObstacle(S,P,ee.point),ue(i[0],de,Ne,x,.55+.12*Math.sin(n.time.now*60)),i[0].life=.05,rt-=X,rt<=0&&x<Rs-1&&n.fx&&n.fx.sparks&&(rt=.06,Me.copy(de).addScaledVector(Ne,x),n.fx.sparks(Me,Y.copy(Ne).negate(),Te,5)),Ft-=X,Ft<=0&&(Ft=.11,ut("laser",{volume:.45,pitch:.55})),zt-=X,zt<=0&&t.onBeam&&(zt=.1,t.onBeam(de,Ne,x))}let st=1;function kt(X,de,Ne){let re=i[st];st=st+1>=dc?1:st+1,ue(re,X,de,Ne,.6),re.life=.14}function F(X,de,Ne,re,Xe){let ke=null;for(let x of E)if(!x.alive){ke=x;break}ke&&(ke.alive=!0,ke.visual=!!Xe,ke.pos.copy(X),ke.dir.copy(de).normalize(),ke.target=Ne||null,ke.speed=Ap+(re||0),ke.life=cc,ke.spin=nt()*6,ke.mesh.visible=!0,Xe||(ut("missile",{pitch:1.5}),t.onNetShot&&t.onNetShot(X,ke.dir,Ne&&Ne.id?Ne.id:0)))}function J(X){!X||X.alive===!1||(X.isRemote?t.onNetHit&&t.onNetHit(X):X.netT=Math.max(X.netT||0,X.type==="carrier"||X.type==="generator"?1.5:fc),n.fx&&n.fx.sparks&&n.fx.sparks(X.position,Y.set(0,1,0),Fe,16),ut("lock",{pitch:.7}))}function Ee(X){let de=n.enemies,Ne=de&&de.list?de.list:[];for(let re of E){if(!re.alive)continue;re.life-=X;let Xe=re.target&&re.target.alive!==!1&&re.target.position?re.target:null;if(Xe){Me.subVectors(Xe.position,re.pos).normalize();let S=Math.acos(Vt(Me.dot(re.dir),-1,1));if(S>1e-4){let A=Math.min(1,yp*X/S);re.dir.lerp(Me,A).normalize()}}re.pos.addScaledVector(re.dir,re.speed*X);let ke=null;if(Xe&&re.pos.distanceTo(Xe.position)<(Xe.radius||3)+3.5)ke=Xe;else if(!re.visual)for(let S=0;S<Ne.length;S++){let A=Ne[S];if(A.alive!==!1&&re.pos.distanceToSquared(A.position)<((A.radius||3)+3)**2){ke=A;break}}if(ke||re.life<=0){re.alive=!1,re.mesh.visible=!1,ke&&!re.visual&&J(ke);continue}re.spin+=X*7;let x=.9+1.6*Vt(1-re.life/cc,0,1)*1.5;re.mesh.position.copy(re.pos),re.mesh.quaternion.setFromUnitVectors(pc,re.dir),re.mesh.rotateZ(re.spin),re.mesh.scale.setScalar(Math.min(3.2,x))}}function L(X,de){let Ne=n.fx;if(Ne&&(Ne.shockwave&&(Ne.shockwave(X,6,Ce),Ne.shockwave(X,3.2,Ce)),Ne.explosion&&Ne.explosion(X,1.4,Ce),Ne.shake&&n.player&&n.player.position.distanceTo(X)<600&&Ne.shake(.6)),ut("explosionL",{pitch:.6}),!de||o)return;let re=n.enemies,Xe=re&&re.list?re.list.slice():[];for(let ke of Xe){if(!ke.alive)continue;let x=ke.position.distanceTo(X);x>uc||(ke.netT=Math.max(ke.netT||0,Cp),re.damage&&re.damage(ke,wp*(1-.5*x/uc)*(n.player.pw.damage>0?2:1),X,"player"))}}function be(){let X=n.time.now,de=n.player,Ne=0,re=0,Xe=(S,A)=>{if(Ne>=As)return;let P=s[Ne++];P.visible=!0,P.position.copy(S),P.rotation.set(X*.7,X*1.1,0),P.scale.setScalar(A*1.55)},ke=(S,A)=>{if(re>=ys)return;let P=B[re++];P.visible=!0,P.position.copy(S),P.scale.setScalar(A*(1.75+.06*Math.sin(X*6)))};de&&de.alive!==!1&&de.pw&&(de.pw.aegis>0&&(de.pw.aegis>1.5||Math.sin(X*20)>0)&&ke(de.position,de.radius||2.6),de.pw.netted>0&&Xe(de.position,de.radius||2.6));let x=n.enemies&&n.enemies.list?n.enemies.list:[];for(let S=0;S<x.length;S++){let A=x[S];A.alive!==!1&&((A.netT>0||A.flags&8)&&Xe(A.position,A.radius||3),A.flags&4&&ke(A.position,A.radius||2.8))}for(let S=Ne;S<As;S++)s[S].visible=!1;for(let S=re;S<ys;S++)B[S].visible=!1}let ne=.5,_t=null,Ge=[];function Ye(X){let de=n.world,Ne=n.pickups;if(o||!de||!Ne||!de.spawnPoints||!n.player||n.player.alive===!1||(de!==_t&&(_t=de,ne=.6),ne-=X,ne>0))return;let re=0;for(let S=0;S<Ne.list.length;S++)Ne.list[S].kind==="power"&&re++;let Xe=de.kind==="surface";if(re>=(Xe?5:7)){ne=2;return}let x=Xe||nt()<.5?"crate":"air";if(de.spawnPoints(x,1,Ge),Ge.length){let S=Ca(nt,de.envId,Xe?"surface":"space");Ne.spawn("power",Ge[0],{power:S,life:90})}ne=re<3?.5:5+nt()*4}function Ke(X){!Bt&&i[0].life<=0&&(i[0].mesh.visible=!1),Bt=!1;for(let de of i)de.life>0&&(de.life-=X,de.life<=0&&(de.mesh.visible=!1));Ee(X),be(),Ye(X)}let we=[],Qt=[],ot=[],bt=[],at={x:0,y:0,behind:!1};function mt(X,de,Ne,re){we.length=0,ot.length=0;let Xe=n.player;if(Xe&&Xe.pw&&Xe.alive!==!1){for(let S of wa){let A=S.id==="net"?Xe.pw.nets:Xe.pw[S.id];if(!(A>0)||S.id==="emp")continue;let P=Qt[we.length];P||(P={name:"",color:"",frac:0,text:""},Qt.push(P)),P.name=S.short,P.color=S.color,S.id==="net"?(P.text="\xD7"+A,P.frac=Vt(Xe.pw.net/S.dur,0,1)):(P.text=A>=60?Math.floor(A/60)+":"+String(Math.floor(A%60)).padStart(2,"0"):Math.ceil(A)+"s",P.frac=Vt(A/S.dur,0,1)),we.push(P)}if(Xe.pw.netted>0){let S=Qt[we.length];S||(S={name:"",color:"",frac:0,text:""},Qt.push(S)),S.name="NETTED",S.color="#ff6a6a",S.text=Math.ceil(Xe.pw.netted)+"s",S.frac=Vt(Xe.pw.netted/fc,0,1),we.push(S)}let x=n.pickups?n.pickups.list:[];for(let S=0;S<x.length&&ot.length<10;S++){let A=x[S];if(A.kind!=="power"||A.claimT>0)continue;let P=A.position.distanceTo(Xe.position);if(P>1600||(de(A.position,at),at.behind||at.x<0||at.x>Ne||at.y<0||at.y>re))continue;let O=Do[A.power];if(!O)continue;let G=bt[ot.length];G||(G={x:0,y:0,color:"",label:"",dist:0},bt.push(G)),G.x=at.x,G.y=at.y,G.color=O.color,G.label=O.short,G.dist=P,ot.push(G)}}X.powers=we,X.items=ot;let ke=Xe&&Xe.weaponName||"";Xe&&Xe.pw&&(Xe.pw.laser>0&&(ke="LASER BEAM"),Xe.pw.nets>0?ke+=" \xB7 NETS \xD7"+Xe.pw.nets:Xe.pw.storm>0&&(ke+=" \xB7 MISSILE STORM")),X.weaponName=ke}function St(){for(let X of i)X.life=0,X.mesh.visible=!1;for(let X of E)X.alive=!1,X.mesh.visible=!1;for(let X of s)X.visible=!1;for(let X of B)X.visible=!1;_t=null}return{activate:Nt,laser:it,remoteBeam:kt,launchNet:F,emp:L,update:Ke,hud:mt,clear:St}}var Sn="#5fe3ff",vn="#ffd25a",wr="#ff4a5a",na="#ff9a3c",la="#ff4fd8",ia="#6dff9a",Np="#58b6ff",Up="#a8dcff",oa='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',on=Math.PI*2,hc={space:1,surface:1,transition:1},Op={planet:0,pickup:1,gate:2,enemy:3,objective:4,story:4,derelict:5},Fp=["rgba(95,227,255,0.55)",vn,Sn,wr,la,"#7dffb0"],ws=[wr,la,vn],mc=["upgrade0","upgrade1","upgrade2"],Cs=["toggleTilt","toggleInvert","toggleAutoFire"],gc=["TILT STEERING","INVERT Y","AUTO-FIRE"],Hp=["Steer by tilting the phone","Stick up points the nose down","Fires when an enemy is in your sights"],_c=["fire","missile","boost","brake","jump","cam","pause","mute","start","toggleTilt","toggleInvert","toggleAutoFire","home","resume","retry","upgrade0","upgrade1","upgrade2","campaign","newCampaign","map","hangar","respawn"],Bo=["fire","fireA","boost","missile","missileE","brake","jump","cam","mute","muted","pause","map","hangar"],sa={};for(let n=0;n<Bo.length;n++)sa[Bo[n]]=["f:"+Bo[n]+":0","f:"+Bo[n]+":1"];var vc=["perf0","perf1","perf2","perf3","perf4","perf5","perf6"],Bp=["mc0","mc1","mc2","mc3","mc4","mc5","mc6","mc7"],Gp=/HYPER|JUMP|WARP/i,kp=/ATMOS|DESCEN|RE-?ENTRY|LANDING|ENTERING/i,Vp=/HULL|SHIELD|MISSILE|LOCK|CRITICAL|DANGER|HAZARD|INCOMING/i,zp={brake:!0,jump:!1},Ps={tilt:!1,invertY:!1,autoFire:!1,cameraMode:"chase"},yr=[["LEFT THUMB","drag to steer"],["FIRE","hold to shoot"],["MISSILE","keep a target in sight to lock, then tap"],["BOOST \xB7 BRAKE","hold   (JUMP on planets)"],["KEYS","WASD steer \xB7 SPACE fire \xB7 E missile \xB7 SHIFT boost"],["","X brake \xB7 Q jump \xB7 C camera \xB7 P pause \xB7 ENTER start"]],pn=(n,t,o)=>n<t?t:n>o?o:n,Ec=[];function Ho(n){return n=Math.round(n),n>=0&&n<5e3?Ec[n]||(Ec[n]=""+n):""+n}var xc=[],Sc=[];function ka(n){if(!(n>0))return"";if(n<995){let o=Math.round(n/10);return xc[o]||(xc[o]=o*10+" m")}let t=Math.min(9999,Math.round(n/100));return Sc[t]||(Sc[t]=(t/10).toFixed(1)+" km")}var ra=n=>Math.round(n||0).toLocaleString("en-US"),Mc=new Map;function aa(n,t){if(typeof n=="string")return n||t;let o;if(typeof n=="number")o=n&16777215;else if(n&&typeof n.r=="number")o=pn(Math.round(n.r*255),0,255)<<16|pn(Math.round(n.g*255),0,255)<<8|pn(Math.round(n.b*255),0,255);else return t;let l=Mc.get(o);return l===void 0&&(l="#"+o.toString(16).padStart(6,"0"),Mc.set(o,l)),l}function To(n,t){let o=n.charAt(0)==="#"?n.slice(1):n;o.length===3&&(o=o[0]+o[0]+o[1]+o[1]+o[2]+o[2]);let l=parseInt(o,16);return o.length!==6||isNaN(l)?n:"rgba("+(l>>16&255)+","+(l>>8&255)+","+(l&255)+","+t+")"}function Bi(n,t,o,l,a,f){f=Math.max(0,Math.min(f,l/2,a/2)),n.beginPath(),n.roundRect?n.roundRect(t,o,l,a,f):(n.moveTo(t+f,o),n.arcTo(t+l,o,t+l,o+a,f),n.arcTo(t+l,o+a,t,o+a,f),n.arcTo(t,o+a,t,o,f),n.arcTo(t,o,t+l,o,f),n.closePath())}var ca=44,Ls=new Float32Array(ca),Tc=new Float32Array(ca),bc=new Float32Array(ca);{let n=1234567,t=()=>(n=n*1103515245+12345&2147483647)/2147483647;for(let o=0;o<ca;o++)Ls[o]=t()*on,Tc[o]=.7+t()*1.1,bc[o]=t()}function yv(n){let t=n.getContext("2d"),o=document.createElement("canvas");o.width=o.height=4;let l=o.getContext("2d"),a="letterSpacing"in t,f=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,c=1,r=1,m=1,i=1,_=0,E=0,y=!1,s={boost:{x:0,y:0},missile:{x:0,y:0},sit:{x:0,y:0},sit2:{x:0,y:0}},C=new Map,te={};for(let e=0;e<_c.length;e++)te[_c[e]]=0;let B={resize:at,draw:Ir,hit:Qt,setCampaign:Me,mode:"",W:1,H:1,pressed:te,focus:-1,screenAge:0,drawMs:0};function Me(e){if(e=!!e,e!==y&&(y=e,E>0)){E++,C.clear(),yt.clear(),j=null;for(let u=0;u<3;u++)Ct[u].gen=-1;bt(),mt()}}function Y(e,u,d,g,h,p,v){return{size:e,weight:u,color:d,spacing:g||0,outline:!!h,upper:!!p,font:"",cache:new Map,max:v||48}}let ee={title:Y(50,900,"#ffffff",11),eyebrow:Y(10.5,800,Sn,5,!1,!0),sub:Y(10,700,"rgba(230,242,255,0.75)",2.6,!1,!0),best:Y(12.5,800,vn,2.5),newBest:Y(16,900,vn,4),h1:Y(30,900,"#ffffff",8,!0,!0),h2:Y(20,900,"#ffffff",6,!1,!0),h2red:Y(20,900,"#ff5a6e",6,!1,!0),big:Y(46,900,"#ffffff",1),label:Y(8.5,800,"rgba(255,255,255,0.58)",1.6,!1,!0),sector:Y(9,800,Sn,3,!1,!0),obj:Y(12.5,800,"#ffffff",.5,!1,!0),objS:Y(10.5,800,"#ffffff",.3,!1,!0),hint:Y(10.5,600,"rgba(225,240,255,0.9)",.3),notice:Y(11,700,"#ffffff",.4),weapon:Y(9,800,Sn,1.4,!1,!0),locked:Y(8.5,900,vn,3,!0),tag:Y(7.5,900,vn,1.5),alt:Y(8.5,800,"rgba(255,255,255,0.58)",1.6),tileV:Y(19,900,"#ffffff",1),steer:Y(9,800,"rgba(200,240,255,0.85)",3,!0),trans:Y(26,900,"#ffffff",9,!0,!0),transSub:Y(10.5,800,"rgba(200,236,255,0.9)",5,!0,!0),tiny:Y(8,700,"rgba(160,230,255,0.8)",1)},Te=[];for(let e in ee)Te.push(ee[e]);let Ce={fps:"",perf:"",perfS:"",score:"",credits:"",val:"",num:"",tiny:"",btnNum:""},Fe=(e,u)=>e+" "+Math.round(u*i*10)/10+"px "+oa;function nt(){Ce.fps=Fe(800,15),Ce.perf=Fe(600,9.5),Ce.perfS=Fe(600,9),Ce.score=Fe(800,16),Ce.credits=Fe(700,11),Ce.val=Fe(700,10),Ce.num=Fe(800,15),Ce.tiny=Fe(700,8.5),Ce.btnNum=Fe(900,12.5);for(let e=0;e<Te.length;e++){let u=Te[e];u.font=Fe(u.weight,u.size),u.cache.clear()}}let ut=e=>Math.round(e*m)/m;function Nt(e,u){let d=document.createElement("canvas");d.width=Math.max(1,Math.ceil(e*m)),d.height=Math.max(1,Math.ceil(u*m));let g=d.getContext("2d");return g.setTransform(m,0,0,m,0,0),{c:d,g,w:d.width/m,h:d.height/m,tw:0,pad:0,used:0}}function We(e,u,d,g,h,p){let v=C.get(e);return v===void 0&&(v=Nt(u,d),g(v.g,u,d,h,p),C.set(e,v)),v}function Bt(e,u){e.font=u.font,a&&(e.letterSpacing=(u.spacing*i).toFixed(2)+"px")}function Ft(e,u){let d=e.cache.get(u);if(d===void 0){let g=e.upper?u.toUpperCase():u;Bt(l,e);let h=a?e.spacing*i:0,p=Math.max(1,l.measureText(g).width-h),v=Math.ceil((e.outline?3:1.5)*i),R=Math.ceil(e.size*i*1.45)+v*2;d=Nt(p+v*2+h,R);let k=d.g;Bt(k,e),k.textBaseline="middle",k.textAlign="left",e.outline&&(k.lineJoin="round",k.lineWidth=3*i,k.strokeStyle="rgba(0,0,0,0.5)",k.strokeText(g,v,R/2)),k.fillStyle=e.color,k.fillText(g,v,R/2),d.tw=p,d.pad=v,e.cache.size>=e.max&&zt(e.cache),e.cache.set(u,d)}return d.used=_,d}function zt(e){for(let[u,d]of e)_-d.used>60&&e.delete(u);e.size>120&&e.clear()}function rt(e,u,d,g,h,p){if(!u)return 0;let v=Ft(e,u);return t.globalAlpha=p,t.drawImage(v.c,ut(d-v.pad-v.tw*h),ut(g-v.h/2),v.w,v.h),v.tw}function ue(e,u,d,g,h,p,v){if(!u)return 0;let R=Ft(e,u),k=R.tw>v?v/R.tw:1;return t.globalAlpha=p,t.drawImage(R.c,ut(d-(R.pad+R.tw*h)*k),ut(g-R.h/2),R.w*k,R.h),R.tw*k}let it="",st=null,kt=null,F="",J=-1;function Ee(){it="",st=null,kt=null,F="",J=-1,t.textBaseline="middle",t.lineCap="round",t.lineJoin="round",t.globalAlpha=1}function L(e){e!==st&&(t.fillStyle=e,st=e)}function be(e){e!==kt&&(t.strokeStyle=e,kt=e)}function ne(e){e!==J&&(t.lineWidth=e,J=e)}function _t(e,u,d,g,h,p){g!==it&&(t.font=g,it=g),p!==F&&(t.textAlign=p,F=p),L(h),t.fillText(e,u,d)}let Ge=[];for(let e=0;e<32;e++)Ge.push({id:"",x:0,y:0,w:0,h:0,cx:0,cy:0,r:0});let Ye=0;function Ke(e,u,d,g,h){if(Ye>=Ge.length)return;let p=Ge[Ye++];p.id=e,p.x=u,p.y=d,p.w=g,p.h=h,p.cx=u+g/2,p.cy=d+h/2,p.r=0}function we(e,u,d,g){if(Ye>=Ge.length)return;let h=Ge[Ye++];h.id=e,h.cx=u,h.cy=d,h.r=g,h.x=u-g,h.y=d-g,h.w=h.h=2*g}function Qt(e,u){let d=null,g=1e9,h=10*i,p=5*i;for(let v=Ye-1;v>=0;v--){let R=Ge[v],k;if(R.r>0){let Z=e-R.cx,ve=u-R.cy;k=Math.sqrt(Z*Z+ve*ve)/(R.r+h)}else k=Math.max(Math.abs(e-R.cx)/(R.w/2+p),Math.abs(u-R.cy)/(R.h/2+p));k<=1&&k<g&&(g=k,d=R.id)}return d}function ot(e,u,d){let g=u*Math.PI/180;e.x=s.fx+Math.cos(g)*d,e.y=s.fy+Math.sin(g)*d}function bt(){let e=i;s.perfX=6*e,s.perfY=6*e,s.perfW=160*e,s.tb=38*e,s.tbY=10*e,s.pauseX=c-10*e-s.tb,s.muteX=s.pauseX-s.tb-7*e,s.camX=s.muteX-s.tb-7*e,s.mapX=s.camX-s.tb-7*e,s.hangarX=s.mapX-s.tb-7*e,s.scW=124*e,s.scH=s.tb,s.scR=(y?s.hangarX:s.camX)-10*e,s.scX=s.scR-s.scW,s.scY=s.tbY;let u=s.perfX+s.perfW+10*e,d=s.scX-10*e;s.obW=Math.max(150*e,Math.min(310*e,d-u)),s.obH=66*e,s.obY=4*e;let g=c/2;g-s.obW/2<u&&(g=u+s.obW/2),g+s.obW/2>d&&(g=d-s.obW/2),s.obCx=g,s.obX=g-s.obW/2,s.obBarX=s.obX+s.obW*.12,s.obBarW=s.obW*.76,s.obBarY=42*e,s.fr=46*e,s.sr=30*e,s.fx=c-82*e,s.fy=r-78*e,ot(s.boost,180,92*e),ot(s.missile,228,92*e),ot(s.sit,276,92*e),ot(s.sit2,230,170*e),s.radR=46*e,s.wingW=150*e,s.wingH=58*e;let h=s.radR+8*e+s.wingW;s.dcx=Math.min(c/2,s.boost.x-s.sr-14*e-h),s.dashB=r-8*e,s.radCx=s.dcx,s.radCy=s.dashB-s.radR,s.lwX=s.dcx-h,s.rwX=s.dcx+s.radR+8*e,s.wY=s.dashB-s.wingH,s.segGap=2*e,s.segH=7*e,s.segW=(s.wingW-24*e-9*s.segGap)/10,s.dmgR=Math.min(c,r)*.31,s.arrL=c*.4,s.arrR=pn(s.missile.x-s.sr-18*e-c/2,c*.2,c*.4),s.arrU=pn(r/2-s.obY-s.obH-10*e,r*.2,r*.4),s.arrD=pn(s.radCy-s.radR-12*e-r/2,r*.15,r*.4),s.noteX=s.perfX,s.noteW=250*e,s.noteH=20*e,s.warnY=s.obY+s.obH+15*e,s.ghostX=Math.max(96*e,c*.15),s.ghostY=r-112*e,s.wide=c/r>=1.5,s.wide?(s.mCardW=Math.min(360*e,c*.42),s.mCardX=c-16*e-s.mCardW,s.mCardH=300*e,s.mCardY=Math.max(s.tbY+s.tb+8*e,(r-s.mCardH)/2+12*e),s.mCardY+s.mCardH>r-8*e&&(s.mCardH=r-8*e-s.mCardY),s.mLX=s.mCardX/2+4*e,s.mY=Math.max(96*e,r*.27)):(s.mLX=c/2,s.mY=Math.max(92*e,r*.16)),s.mStartW=240*e,s.mStartH=52*e,s.mStartY=s.mY+116*e,s.upY0=26*e,s.upCardY=90*e,s.obGrad=t.createLinearGradient(s.obBarX,0,s.obBarX+s.obBarW,0),s.obGrad.addColorStop(0,la),s.obGrad.addColorStop(1,Sn),s.noteGrad=t.createLinearGradient(s.noteX,0,s.noteX+s.noteW,0),s.noteGrad.addColorStop(0,"rgba(6,12,24,0.78)"),s.noteGrad.addColorStop(.6,"rgba(6,12,24,0.5)"),s.noteGrad.addColorStop(1,"rgba(6,12,24,0)");let p=Math.min(c,r),v=Math.hypot(c,r);s.vig=t.createRadialGradient(c/2,r/2,p*.32,c/2,r/2,v*.58),s.vig.addColorStop(0,"rgba(255,30,50,0)"),s.vig.addColorStop(1,"rgba(255,30,50,0.7)"),s.trGrad=[];let R=["rgba(60,120,255,","rgba(95,227,255,","rgba(255,120,40,"];for(let k=0;k<3;k++){let Z=t.createRadialGradient(c/2,r/2,0,c/2,r/2,v*.6);Z.addColorStop(0,R[k]+"0.42)"),Z.addColorStop(.5,R[k]+"0.14)"),Z.addColorStop(1,R[k]+"0)"),s.trGrad.push(Z)}s.menuGrad=t.createLinearGradient(0,0,0,r),s.menuGrad.addColorStop(0,"rgba(2,3,10,0.6)"),s.menuGrad.addColorStop(.55,"rgba(2,3,10,0.2)"),s.menuGrad.addColorStop(1,"rgba(2,3,10,0.65)")}function at(e,u,d){let g=Math.max(1,e),h=Math.max(1,u),p=Math.min(d||1,f?1.5:2);if(!(g===c&&h===r&&p===m&&E>0)){c=g,r=h,m=p,n.width=Math.round(c*m),n.height=Math.round(r*m),i=pn(Math.min(r/393,c/800),.7,1.7),B.W=c,B.H=r,E++,C.clear(),yt.clear(),j=null,lt=-1,ye=-1;for(let v=0;v<3;v++)Ct[v].gen=-1;nt(),bt(),mt()}}function mt(){We(vc[3],s.perfW,72*i,re),We("obj",s.obW,s.obH,Xe),We("score",s.scW,s.scH,ke),We("wingL",s.wingW,s.wingH,Oe),We("wingR",s.wingW,s.wingH,At),We("radar",2*s.radR+4*i,2*s.radR+4*i,G),We("ret",48*i,48*i,ge),We("glowG",96*i,96*i,O,vn),We("glowC",96*i,96*i,O,Sn);for(let u=0;u<2;u++){for(let d=7;d<Bo.length;d++)We(sa[Bo[d]][u],s.tb,s.tb,S,Bo[d],u);for(let d=0;d<7;d++){let g=Bo[d],h=2*(d<2?s.fr:s.sr)+16*i;We(sa[g][u],h,h,P,g,u)}}let e=Math.min(70,r*.16);lt=ye=e,We("stickB",2*e+8*i,2*e+8*i,Ve,e),We("stickG",2*e+8*i,2*e+8*i,Ve,e),We("stickK",e*.84+6*i,e*.84+6*i,Et,e),Ft(ee.locked,"LOCKED"),Ft(ee.tag,"LOCK"),Ft(ee.alt,"ALT"),Ft(ee.steer,"DRAG TO STEER")}function St(e,u,d,g,h,p,v,R){let k=e.createLinearGradient(0,d,0,d+h);if(k.addColorStop(0,R?"rgba(16,30,54,0.86)":"rgba(14,27,48,0.62)"),k.addColorStop(1,R?"rgba(6,12,26,0.84)":"rgba(5,10,22,0.55)"),Bi(e,u,d,g,h,p),e.fillStyle=k,e.fill(),e.lineWidth=1,e.strokeStyle="rgba(170,225,255,0.17)",e.stroke(),e.beginPath(),e.moveTo(u+p,d+1.5),e.lineTo(u+g-p,d+1.5),e.strokeStyle="rgba(255,255,255,0.08)",e.stroke(),v){let Z=Math.min(12*i,g*.25,h*.45),ve=.75;e.strokeStyle=v,e.lineWidth=1.6*i,e.lineCap="round",e.beginPath(),e.moveTo(u+ve,d+p+Z),e.lineTo(u+ve,d+p),e.arcTo(u+ve,d+ve,u+p,d+ve,p-ve),e.lineTo(u+p+Z,d+ve),e.moveTo(u+g-ve,d+h-p-Z),e.lineTo(u+g-ve,d+h-p),e.arcTo(u+g-ve,d+h-ve,u+g-p,d+h-ve,p-ve),e.lineTo(u+g-p-Z,d+h-ve),e.stroke()}}function X(e,u,d,g,h,p,v,R,k){e.font=p+" "+h*i+"px "+oa;let Z=a&&k?k*i:0;a&&(e.letterSpacing=Z+"px"),e.fillStyle=v,e.textAlign=R,e.textBaseline="middle",e.fillText(u,d+(R==="center"?Z/2:R==="right"?Z:0),g),a&&(e.letterSpacing="0px")}function de(e,u,d,g,h){e.font=g+" "+d*i+"px "+oa;let p=a&&h?h*i:0;a&&(e.letterSpacing=p+"px");let v=e.measureText(u).width-p;return a&&(e.letterSpacing="0px"),v}function Ne(e,u,d,g){e.beginPath(),e.moveTo(u,d-g),e.lineTo(u+g,d),e.lineTo(u,d+g),e.lineTo(u-g,d),e.closePath()}function re(e,u,d){Bi(e,0,0,u,d,8*i),e.fillStyle="rgba(4,8,16,0.52)",e.fill(),e.fillStyle="rgba(95,227,255,0.6)",e.fillRect(0,9*i,2*i,d-18*i)}function Xe(e,u,d){St(e,.5,.5,u-1,d-1,11*i,"rgba(95,227,255,0.55)"),Bi(e,u*.12,s.obBarY,u*.76,4*i,2*i),e.fillStyle="rgba(255,255,255,0.13)",e.fill()}function ke(e,u,d){St(e,.5,.5,u-1,d-1,10*i,null),X(e,"SCORE",9*i,13*i,8,800,"rgba(255,255,255,0.55)","left",1.6);let g=de(e,"CREDITS",8,800,1.6);X(e,"CREDITS",9*i,28*i,8,800,"rgba(255,255,255,0.55)","left",1.6),e.fillStyle=vn,Ne(e,9*i+g+7*i,28*i,3*i),e.fill()}function x(e,u,d,g,h,p){if(e.save(),e.translate(d,g),e.scale(h,h),e.strokeStyle=p,e.fillStyle=p,e.lineCap="round",e.lineJoin="round",e.lineWidth=2,e.beginPath(),u==="cross")e.lineWidth=1.9,e.arc(0,0,8.5,0,on),e.stroke(),e.beginPath(),e.moveTo(-14,0),e.lineTo(-5,0),e.moveTo(5,0),e.lineTo(14,0),e.moveTo(0,-14),e.lineTo(0,-5),e.moveTo(0,5),e.lineTo(0,14),e.stroke(),e.beginPath(),e.arc(0,0,2,0,on),e.fill();else if(u==="up2"||u==="down2"){let v=u==="up2"?1:-1;e.lineWidth=2.6;for(let R=0;R<2;R++){let k=(R*7-3.5)*v;e.moveTo(-7,k+4*v),e.lineTo(0,k-3*v),e.lineTo(7,k+4*v)}e.stroke()}else if(u==="rocket")e.rotate(Math.PI/4),e.moveTo(0,-11),e.quadraticCurveTo(4.6,-6,4,3),e.lineTo(4,6),e.lineTo(-4,6),e.lineTo(-4,3),e.quadraticCurveTo(-4.6,-6,0,-11),e.fill(),e.beginPath(),e.moveTo(4,0),e.lineTo(8,8),e.lineTo(4,6),e.closePath(),e.moveTo(-4,0),e.lineTo(-8,8),e.lineTo(-4,6),e.closePath(),e.fill(),e.globalAlpha*=.7,e.beginPath(),e.moveTo(-2.5,7.5),e.lineTo(0,12.5),e.lineTo(2.5,7.5),e.fill();else if(u==="jump")e.lineWidth=2.4,e.moveTo(-7,-2),e.lineTo(0,-9),e.lineTo(7,-2),e.moveTo(0,-9),e.lineTo(0,5),e.moveTo(-9,10),e.lineTo(9,10),e.stroke();else if(u==="cam")Bi(e,-10,-6,20,14,3.5),e.lineWidth=1.9,e.stroke(),e.beginPath(),e.arc(0,1,4,0,on),e.stroke(),e.fillRect(-4,-9.5,8,3.5);else if(u==="pause")e.fillRect(-6.5,-8.5,4.6,17),e.fillRect(1.9,-8.5,4.6,17);else if(u==="map")e.lineWidth=1.9,e.arc(-1,1,6,0,on),e.stroke(),e.beginPath(),e.ellipse(-1,1,11,3.6,-.35,0,on),e.stroke(),e.beginPath(),e.moveTo(8,-10),e.lineTo(9.2,-7.2),e.lineTo(12,-6),e.lineTo(9.2,-4.8),e.lineTo(8,-2),e.lineTo(6.8,-4.8),e.lineTo(4,-6),e.lineTo(6.8,-7.2),e.closePath(),e.fill();else if(u==="hangar"){e.lineWidth=2,e.beginPath();for(let v=0;v<6;v++){let R=v*Math.PI/3+Math.PI/6;e[v?"lineTo":"moveTo"](Math.cos(R)*9,Math.sin(R)*9)}e.closePath(),e.stroke(),e.beginPath(),e.arc(0,0,3.2,0,on),e.fill()}else(u==="mute"||u==="muted")&&(e.moveTo(-10,-4),e.lineTo(-5,-4),e.lineTo(1,-9),e.lineTo(1,9),e.lineTo(-5,4),e.lineTo(-10,4),e.closePath(),e.fill(),e.lineWidth=2,e.beginPath(),u==="muted"?(e.moveTo(4.5,-4.5),e.lineTo(11.5,4.5),e.moveTo(11.5,-4.5),e.lineTo(4.5,4.5),e.stroke()):(e.arc(2,0,5.5,-.85,.85),e.stroke(),e.beginPath(),e.arc(2,0,10,-.85,.85),e.stroke()));e.restore()}function S(e,u,d,g,h){Bi(e,.5,.5,u-1,d-1,11*i),e.fillStyle=h?"rgba(95,227,255,0.3)":"rgba(8,16,30,0.5)",e.fill(),e.lineWidth=1,e.strokeStyle=h?"rgba(170,240,255,0.95)":"rgba(170,225,255,0.26)",e.stroke(),x(e,g==="muted"?"muted":g,u/2,d/2,i*.95,h?"#ffffff":"rgba(235,248,255,0.9)")}let A={fire:{col:Sn,ic:"cross",label:"FIRE"},fireA:{col:Sn,ic:"cross",label:"FIRE",tag:"AUTO"},boost:{col:vn,ic:"up2",label:"BOOST",track:!0},missile:{col:na,ic:"rocket",label:"",track:!0},missileE:{col:na,ic:"rocket",label:"",track:!0,dim:!0},brake:{col:Up,ic:"down2",label:"BRAKE"},jump:{col:ia,ic:"jump",label:"JUMP"}};function P(e,u,d,g,h){let p=A[g],v=u/2,R=d/2,k=g==="fire"||g==="fireA",Z=k?s.fr:s.sr,ve=p.col;p.dim&&(e.globalAlpha=.5);let He=e.createRadialGradient(v,R-Z*.35,Z*.1,v,R,Z);if(He.addColorStop(0,h?To(ve,.5):"rgba(34,54,84,0.6)"),He.addColorStop(1,h?To(ve,.24):"rgba(6,12,26,0.55)"),e.beginPath(),e.arc(v,R,Z,0,on),e.fillStyle=He,e.fill(),e.lineWidth=(h?2.4:1.7)*i,e.strokeStyle=To(ve,h?1:.75),e.beginPath(),e.arc(v,R,Z-e.lineWidth/2,0,on),e.stroke(),e.lineWidth=1,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(v,R,Z-5*i,0,on),e.stroke(),p.track&&(e.lineWidth=3*i,e.strokeStyle="rgba(255,255,255,0.1)",e.beginPath(),e.arc(v,R,Z+4.5*i,0,on),e.stroke()),k){e.strokeStyle=To(ve,.6),e.lineWidth=2*i,e.beginPath();for(let ze=0;ze<4;ze++){let xt=ze*Math.PI/2+Math.PI/4;e.moveTo(v+Math.cos(xt)*(Z-1*i),R+Math.sin(xt)*(Z-1*i)),e.lineTo(v+Math.cos(xt)*(Z-6*i),R+Math.sin(xt)*(Z-6*i))}e.stroke()}let je=h?"#ffffff":To(ve===Sn?"#e8fbff":ve,.95);k?(x(e,p.ic,v,R-6*i,i*1.2,je),X(e,p.label,v,R+22*i,10,900,h?"#ffffff":"rgba(235,250,255,0.92)","center",2.5),p.tag&&X(e,p.tag,v,R-31*i,7.5,900,vn,"center",1.5)):p.label?(x(e,p.ic,v,R-5*i,i*.95,je),X(e,p.label,v,R+15*i,7.5,900,h?"#ffffff":"rgba(235,250,255,0.85)","center",1.2)):x(e,p.ic,v,R-6*i,i*.85,je),e.globalAlpha=1}function O(e,u,d,g){let h=u/2,p=e.createRadialGradient(h,h,0,h,h,h);p.addColorStop(0,To(g,.5)),p.addColorStop(.5,To(g,.18)),p.addColorStop(1,To(g,0)),e.fillStyle=p,e.fillRect(0,0,u,d)}function G(e,u,d){let g=u/2,h=d/2,p=s.radR,v=e.createRadialGradient(g,h,0,g,h,p);v.addColorStop(0,"rgba(10,30,50,0.72)"),v.addColorStop(1,"rgba(4,10,22,0.62)"),e.beginPath(),e.arc(g,h,p,0,on),e.fillStyle=v,e.fill(),e.beginPath(),e.moveTo(g,h),e.arc(g,h,p-2*i,-Math.PI/2-.6,-Math.PI/2+.6),e.closePath(),e.fillStyle="rgba(95,227,255,0.08)",e.fill(),e.lineWidth=1,e.strokeStyle="rgba(95,227,255,0.14)",e.beginPath(),e.arc(g,h,p*.5,0,on),e.stroke(),e.beginPath(),e.moveTo(g-p+3*i,h),e.lineTo(g+p-3*i,h),e.moveTo(g,h-p+3*i),e.lineTo(g,h+p-3*i),e.stroke(),e.strokeStyle="rgba(95,227,255,0.55)",e.lineWidth=1.5*i,e.beginPath(),e.arc(g,h,p-.75*i,0,on),e.stroke(),e.lineWidth=1.2*i,e.strokeStyle="rgba(95,227,255,0.45)",e.beginPath();for(let R=0;R<12;R++){let k=R*on/12,Z=R%3===0?6:3;e.moveTo(g+Math.cos(k)*(p-1.5*i),h+Math.sin(k)*(p-1.5*i)),e.lineTo(g+Math.cos(k)*(p-Z*i),h+Math.sin(k)*(p-Z*i))}e.stroke(),e.fillStyle=Sn,e.beginPath(),e.moveTo(g,h-6*i),e.lineTo(g+4.5*i,h+4.5*i),e.lineTo(g,h+2*i),e.lineTo(g-4.5*i,h+4.5*i),e.closePath(),e.fill()}function Pe(e,u,d){e.fillStyle="rgba(255,255,255,0.1)";for(let g=0;g<10;g++)e.fillRect(u+g*(s.segW+s.segGap),d,s.segW,s.segH)}function Oe(e,u,d){St(e,.5,.5,u-1,d-1,10*i,"rgba(95,227,255,0.5)"),X(e,"SHIELD",12*i,11*i,8,800,"rgba(170,215,255,0.75)","left",1.6),X(e,"HULL",12*i,33*i,8,800,"rgba(190,255,205,0.7)","left",1.6),Pe(e,12*i,17*i),Pe(e,12*i,39*i)}function At(e,u,d){St(e,.5,.5,u-1,d-1,10*i,"rgba(95,227,255,0.5)"),X(e,"SPD",12*i,13*i,8,800,"rgba(255,255,255,0.55)","left",1.6),X(e,"m/s",69*i,14*i,8,700,"rgba(255,255,255,0.45)","left",.5),X(e,"BOOST",12*i,30*i,8,800,"rgba(255,225,150,0.7)","left",1.6),Bi(e,50*i,27*i,u-62*i,6*i,3*i),e.fillStyle="rgba(255,255,255,0.1)",e.fill()}function ge(e,u,d){let g=u/2,h=d/2,p=10*i;for(let v=0;v<2;v++)e.lineCap="round",e.strokeStyle=v?"rgba(170,245,255,0.85)":"rgba(0,0,0,0.35)",e.lineWidth=(v?1.5:3.5)*i,e.beginPath(),e.arc(g,h,p,-Math.PI*.42,Math.PI*.42),e.stroke(),e.beginPath(),e.arc(g,h,p,Math.PI*.58,Math.PI*1.42),e.stroke(),e.beginPath(),e.moveTo(g-p-9*i,h),e.lineTo(g-p-3*i,h),e.moveTo(g+p+3*i,h),e.lineTo(g+p+9*i,h),e.moveTo(g,h+p+3*i),e.lineTo(g,h+p+7*i),e.stroke();e.fillStyle="rgba(170,245,255,0.95)",e.beginPath(),e.arc(g,h,1.4*i,0,on),e.fill()}function Ve(e,u,d,g){let h=u/2,p=d/2,v=e.createRadialGradient(h,p,g*.2,h,p,g);v.addColorStop(0,"rgba(95,227,255,0.03)"),v.addColorStop(1,"rgba(95,227,255,0.13)"),e.beginPath(),e.arc(h,p,g,0,on),e.fillStyle=v,e.fill(),e.lineWidth=1.6*i,e.strokeStyle="rgba(160,240,255,0.55)",e.stroke(),e.fillStyle="rgba(160,240,255,0.55)";for(let R=0;R<4;R++){let k=R*Math.PI/2,Z=Math.cos(k),ve=Math.sin(k),He=g-9*i;e.beginPath(),e.moveTo(h+Z*(He+4*i),p+ve*(He+4*i)),e.lineTo(h+Z*He-ve*4*i,p+ve*He+Z*4*i),e.lineTo(h+Z*He+ve*4*i,p+ve*He-Z*4*i),e.closePath(),e.fill()}}function Et(e,u,d,g){let h=u/2,p=d/2,v=g*.42,R=e.createRadialGradient(h,p-v*.4,v*.1,h,p,v);R.addColorStop(0,"rgba(200,250,255,0.75)"),R.addColorStop(1,"rgba(95,227,255,0.38)"),e.beginPath(),e.arc(h,p,v,0,on),e.fillStyle=R,e.fill(),e.lineWidth=1.5*i,e.strokeStyle="rgba(255,255,255,0.8)",e.stroke()}function Ut(e,u,d,g,h,p){let v=Math.min(d/2,14*i);if(h>0){let R=e.createLinearGradient(0,0,u,d);R.addColorStop(0,p?"rgba(95,227,255,0.62)":"rgba(95,227,255,0.40)"),R.addColorStop(1,p?"rgba(130,95,255,0.52)":"rgba(120,80,255,0.30)"),Bi(e,1,1,u-2,d-2,v),e.fillStyle=R,e.fill(),e.strokeStyle=p?"#c8f6ff":"rgba(95,227,255,0.9)",e.lineWidth=1.5*i,e.stroke(),e.save(),Bi(e,1,1,u-2,d-2,v),e.clip();let k=e.createLinearGradient(0,0,0,d*.55);k.addColorStop(0,"rgba(255,255,255,0.18)"),k.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=k,e.fillRect(0,0,u,d*.55),e.restore()}else Bi(e,1,1,u-2,d-2,v),e.fillStyle=p?"rgba(95,227,255,0.24)":"rgba(10,18,32,0.55)",e.fill(),e.strokeStyle=p?"rgba(170,240,255,0.95)":"rgba(255,255,255,0.26)",e.lineWidth=1,e.stroke();h===2?X(e,g,u/2,d/2+1,19,900,"#ffffff","center",6):h===1?X(e,g,u/2,d/2+1,16,900,"#ffffff","center",4):X(e,g,u/2,d/2+1,12.5,800,"rgba(240,248,255,0.95)","center",2)}function T(e,u,d,g){let h=42*i,p=22*i;Bi(e,u,d,h,p,p/2),e.fillStyle=g?"rgba(95,227,255,0.35)":"rgba(255,255,255,0.07)",e.fill(),e.lineWidth=1.2*i,e.strokeStyle=g?Sn:"rgba(255,255,255,0.28)",e.stroke(),e.beginPath(),e.arc(g?u+h-p/2:u+p/2,d+p/2,p/2-3.5*i,0,on),e.fillStyle=g?"#ffffff":"rgba(255,255,255,0.45)",e.fill(),X(e,g?"ON":"OFF",u-8*i,d+p/2,9,900,g?Sn:"rgba(255,255,255,0.4)","right",1.5)}function Yt(e){return 36*i+e*42*i}function Lt(e,u,d,g){St(e,.5,.5,u-1,d-1,16*i,"rgba(95,227,255,0.6)",!0),X(e,"PILOT SETTINGS",18*i,20*i,9.5,800,Sn,"left",4);for(let v=0;v<3;v++){let R=Yt(v),k=!!(g&1<<v);v&&(e.fillStyle="rgba(255,255,255,0.07)",e.fillRect(16*i,R-3*i,u-32*i,1)),X(e,gc[v],18*i,R+12*i,12,800,"#ffffff","left",1.5),X(e,Hp[v],18*i,R+27*i,9,600,"rgba(220,235,255,0.55)","left",.2),T(e,u-18*i-42*i,R+9*i,k)}let h=Yt(3)+6*i;e.fillStyle="rgba(95,227,255,0.22)",e.fillRect(16*i,h-8*i,u-32*i,1),X(e,"CONTROLS",18*i,h+6*i,9.5,800,Sn,"left",4);let p=112*i;for(let v=0;v<yr.length;v++){let R=h+24*i+v*15*i;if(R>d-8*i)break;yr[v][0]&&X(e,yr[v][0],18*i,R,8.5,900,"rgba(160,235,255,0.95)","left",1.2),X(e,yr[v][1],yr[v][0]==="KEYS"||!yr[v][0]?54*i:p,R,9,600,"rgba(230,240,255,0.78)","left",.2)}}function En(e,u,d){let g=u/2;e.save(),e.translate(g,d*.5),e.scale(1,d*.5/(u*.5));let h=e.createRadialGradient(0,0,0,0,0,u*.5);h.addColorStop(0,"rgba(95,227,255,0.16)"),h.addColorStop(.6,"rgba(95,227,255,0.06)"),h.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=h,e.fillRect(-u*.5,-u*.5,u,u),e.restore(),X(e,"ORBIT DASH",g,12*i,10.5,800,Sn,"center",6);let p=de(e,"ORBIT DASH",10.5,800,6)/2+12*i;e.fillStyle="rgba(95,227,255,0.5)",e.fillRect(g-p-40*i,12*i,40*i,1),e.fillRect(g+p,12*i,40*i,1),X(e,"FRONTIER",g,48*i,50,900,"#ffffff","center",11),X(e,"DOGFIGHTS  \xB7  PLANETFALL  \xB7  HYPERSPACE",g,84*i,10,700,"rgba(230,242,255,0.75)","center",2.6)}function Kn(e,u,d,g,h){let p=h?"#ff5a6e":vn;Bi(e,1,1,u-2,d-2,d/2),e.fillStyle=h?"rgba(60,4,12,0.62)":"rgba(50,36,4,0.6)",e.fill(),e.lineWidth=1.2*i,e.strokeStyle=To(p,.85),e.stroke();let v=14*i,R=d/2;e.fillStyle=p,e.beginPath(),e.moveTo(v,R-6*i),e.lineTo(v+7*i,R+6*i),e.lineTo(v-7*i,R+6*i),e.closePath(),e.fill(),e.fillStyle="rgba(0,0,0,0.85)",e.fillRect(v-.9*i,R-2.5*i,1.8*i,4.6*i),e.fillRect(v-.9*i,R+3*i,1.8*i,1.6*i),X(e,g,26*i,d/2+.5,11.5,900,p,"left",2.5)}function jn(e,u,d,g,h){let p=u/2;if(h){X(e,h,p,11*i,11,800,Sn,"center",6);let k=de(e,h,11,800,6)/2+14*i,Z=e.createLinearGradient(p-k-70*i,0,p-k,0);Z.addColorStop(0,"rgba(95,227,255,0)"),Z.addColorStop(1,"rgba(95,227,255,0.8)"),e.fillStyle=Z,e.fillRect(p-k-70*i,11*i,70*i,1.2*i);let ve=e.createLinearGradient(p+k,0,p+k+70*i,0);ve.addColorStop(0,"rgba(95,227,255,0.8)"),ve.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=ve,e.fillRect(p+k,11*i,70*i,1.2*i)}e.font="900 "+30*i+"px "+oa;let v=a?8*i:0;a&&(e.letterSpacing=v+"px"),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=4*i,e.strokeStyle="rgba(0,0,0,0.45)",e.strokeText(g,p+v/2,38*i),e.fillStyle="#ffffff",e.fillText(g,p+v/2,38*i),a&&(e.letterSpacing="0px");let R=e.createLinearGradient(p-80*i,0,p+80*i,0);R.addColorStop(0,"rgba(95,227,255,0)"),R.addColorStop(.5,"rgba(95,227,255,0.9)"),R.addColorStop(1,"rgba(95,227,255,0)"),e.fillStyle=R,e.fillRect(p-80*i,58*i,160*i,2*i)}function Zn(e,u,d,g){St(e,.5,.5,u-1,d-1,10*i,null,!0),X(e,g,u/2,12*i,8,800,"rgba(255,255,255,0.55)","center",2)}function Qn(e,u,d,g,h,p){switch(e.save(),e.translate(d,g),e.scale(h,h),e.strokeStyle=p,e.fillStyle=p,e.lineWidth=2.3,e.lineCap="round",e.lineJoin="round",e.beginPath(),u){case"rapid":for(let v=-1;v<=1;v++)e.moveTo(v*6-2.5,9),e.lineTo(v*6+2.5,-9);e.stroke();break;case"power":e.moveTo(3,-12),e.lineTo(-6,1),e.lineTo(0,1),e.lineTo(-3,12),e.lineTo(6,-1),e.lineTo(0,-1),e.closePath(),e.fill();break;case"twin":e.moveTo(-4.5,10),e.lineTo(-4.5,-9),e.moveTo(4.5,10),e.lineTo(4.5,-9),e.stroke(),e.beginPath(),e.arc(-4.5,-11,2.2,0,on),e.arc(4.5,-11,2.2,0,on),e.fill();break;case"spread":for(let v=-1;v<=1;v++)e.moveTo(0,10),e.lineTo(v*9,-8);e.stroke();break;case"plasma":e.arc(0,0,5.5,0,on),e.fill(),e.beginPath(),e.lineWidth=1.6,e.arc(0,0,10.5,0,on),e.stroke();break;case"homing":e.moveTo(-10,9),e.quadraticCurveTo(-8,-7,8,-7),e.stroke(),e.beginPath(),e.moveTo(3,-12),e.lineTo(9,-7),e.lineTo(3,-2),e.stroke();break;case"missiles":e.restore(),x(e,"rocket",d,g,h*1.05,p);return;case"shield":case"regen":e.moveTo(0,-11),e.lineTo(9,-7),e.lineTo(8.5,2),e.quadraticCurveTo(6,9,0,12),e.quadraticCurveTo(-6,9,-8.5,2),e.lineTo(-9,-7),e.closePath(),e.stroke(),u==="regen"&&(e.beginPath(),e.moveTo(1.5,-6.5),e.lineTo(-3.5,1),e.lineTo(.5,1),e.lineTo(-1.5,7.5),e.lineTo(3.5,-.5),e.lineTo(-.5,-.5),e.closePath(),e.fill());break;case"hull":for(let v=0;v<6;v++){let R=v*Math.PI/3+Math.PI/6;v?e.lineTo(Math.cos(R)*11,Math.sin(R)*11):e.moveTo(Math.cos(R)*11,Math.sin(R)*11)}e.closePath(),e.stroke(),e.beginPath(),e.moveTo(0,-5),e.lineTo(0,5),e.moveTo(-5,0),e.lineTo(5,0),e.stroke();break;case"engine":for(let v=0;v<3;v++){let R=8-v*7;e.moveTo(-8,R+3),e.lineTo(0,R-4),e.lineTo(8,R+3)}e.stroke();break;case"magnet":e.lineWidth=4,e.arc(0,0,7.5,Math.PI,0),e.lineTo(7.5,9),e.moveTo(-7.5,0),e.lineTo(-7.5,9),e.stroke();break;case"armor":e.moveTo(-10,-8),e.lineTo(10,-8),e.moveTo(-10,-1),e.lineTo(10,-1),e.moveTo(-8,6),e.lineTo(8,6),e.moveTo(-5,12),e.lineTo(5,12),e.stroke();break;default:e.moveTo(0,-12),e.lineTo(3.5,-3.5),e.lineTo(12,0),e.lineTo(3.5,3.5),e.lineTo(0,12),e.lineTo(-3.5,3.5),e.lineTo(-12,0),e.lineTo(-3.5,-3.5),e.closePath(),e.fill()}e.restore()}function q(e,u,d,g){g.length=0;let h=String(u||"").split(/\s+/),p="";for(let v=0;v<h.length;v++){let R=p?p+" "+h[v]:h[v];p&&e.measureText(R).width>d?(g.push(p),p=h[v]):p=R}return p&&g.push(p),g}let Se=[];function Qe(e,u,d,g){let h=aa(g.color,Sn),p=14*i;St(e,.5,.5,u-1,d-1,p,null,!0),e.save(),Bi(e,.5,.5,u-1,d-1,p),e.clip();let v=e.createLinearGradient(0,0,0,d*.62);v.addColorStop(0,h),v.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.26,e.fillStyle=v,e.fillRect(0,0,u,d*.62),e.globalAlpha=1,e.fillStyle=h,e.fillRect(0,0,u,4*i),e.restore(),e.globalAlpha=.5,e.strokeStyle=h,e.lineWidth=1.2*i,Bi(e,.5,.5,u-1,d-1,p),e.stroke(),e.globalAlpha=1;let R=u/2,k=46*i,Z=23*i;e.beginPath(),e.arc(R,k,Z,0,on),e.fillStyle="rgba(0,0,0,0.38)",e.fill(),e.lineWidth=2*i,e.strokeStyle=h,e.stroke(),e.globalAlpha=.3,e.lineWidth=1*i,e.beginPath(),e.arc(R,k,Z+5*i,0,on),e.stroke(),e.globalAlpha=1,Qn(e,String(g.id||""),R,k,i*1.05,h);let ve=String(g.name||g.id||"").toUpperCase(),He=16.5;for(;He>10&&de(e,ve,He,900,1.2)>u-22*i;)He-=.5;X(e,ve,u/2,88*i,He,900,"#ffffff","center",1.2),e.font="500 "+11.5*i+"px "+oa,a&&(e.letterSpacing="0px");let je=q(e,g.desc,u-30*i,Se);for(let Zt=0;Zt<je.length&&Zt<4;Zt++)X(e,je[Zt],u/2,110*i+Zt*15*i,11.5,500,"rgba(230,240,255,0.82)","center",0);let ze=g.level|0,xt=g.maxLevel|0,Wt=ze>0?"LEVEL "+ze+"  \u2192  "+(ze+1):"NEW SYSTEM";if(e.fillStyle="rgba(255,255,255,0.08)",e.fillRect(18*i,d-52*i,u-36*i,1),X(e,Wt,u/2,d-37*i,9.5,900,h,"center",2),xt>0&&xt<=10){let Zt=14*i,gn=4*i,Rn=xt*Zt+(xt-1)*gn;for(let Xt=0;Xt<xt;Xt++){let Mn=u/2-Rn/2+Xt*(Zt+gn);e.globalAlpha=Xt<ze?1:Xt===ze?.9:.25,e.fillStyle=Xt<ze?h:Xt===ze?"#ffffff":"rgba(255,255,255,0.6)",e.fillRect(Mn,d-24*i,Zt,4*i)}e.globalAlpha=1}else X(e,"TAP TO INSTALL",u/2,d-20*i,8,800,"rgba(255,255,255,0.42)","center",2)}let ct=-1,pt="",Gt=null,an=null,sn="",It="",ln=0,mn=NaN,I="0",fe=NaN,_e="0",le=NaN,Re="",Be=NaN,Le=null,K=null,D=null,Ae=null,me="",ie=NaN,z="",b=null,H="",j=null,V=null,ae=null,w=null,N=0,lt=-1,ye=-1,$e="",ft=0,Rt=-1e9,en=NaN,ht="",dt=NaN,Dt="",yt=new Map,wt={},Ct=[];for(let e=0;e<3;e++)Ct.push({id:null,name:null,desc:null,color:null,level:-1,maxLevel:-1,w:0,h:0,gen:-1,s:null});function tt(e,u,d,g){t.globalAlpha=g,t.drawImage(e.c,ut(u),ut(d),e.w,e.h)}function $t(e){let u=e.perfLines,d=u?Math.min(u.length,6):0,g=We(vc[d],s.perfW,(36+d*12)*i,re);tt(g,s.perfX,s.perfY,1);let h=e.fps|0;h!==ct&&(ct=h,pt=h+" FPS");let p=s.perfX+9*i;_t(pt,p,s.perfY+13*i,Ce.fps,h>=55?ia:h>=40?vn:wr,"left"),(e.backend!==Gt||e.quality!==an||ln<=0)&&(Gt=e.backend,an=e.quality,ln=30,It=(e.backend||"\u2014")+" \xB7 "+(e.quality||1)+"x \xB7 HUD "+B.drawMs.toFixed(2)+" ms"),ln--,_t(It,p,s.perfY+27*i,Ce.perf,"rgba(255,255,255,0.62)","left");for(let v=0;v<d;v++)_t(u[v],p,s.perfY+(40+v*12)*i,Ce.perfS,"rgba(200,230,255,0.78)","left");return s.perfY+(36+d*12)*i}function In(e,u){tt(We("obj",s.obW,s.obH,Xe),s.obX,s.obY,1),(e.sector!==Be||e.sectorName!==Le||e.envName!==K||e.mode!==D||e.sectorLine!==Ae)&&(Be=e.sector,Le=e.sectorName,K=e.envName,D=e.mode,Ae=e.sectorLine,me=e.sectorLine?e.sectorLine:"SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")+(e.mode==="surface"&&e.envName?"  \xB7  "+e.envName:"")),ue(ee.sector,me,s.obCx,s.obY+13*i,.5,1,s.obW-20*i);let d=e.objective,g=d&&d.text?d.text:"";if(g){let h=s.obW-36*i,p=Ft(ee.obj,g).tw>h?ee.objS:ee.obj,v=Math.min(Ft(p,g).tw,h),R=s.obCx-(v+13*i)/2,k=s.obY+28*i;t.globalAlpha=1,L(la),t.beginPath(),t.moveTo(R+4*i,k-4.5*i),t.lineTo(R+8.5*i,k),t.lineTo(R+4*i,k+4.5*i),t.lineTo(R-.5*i,k),t.closePath(),t.fill(),ue(p,g,R+13*i,k,0,1,h);let Z=pn(d.progress||0,0,1);Z>0&&(L(s.obGrad),t.fillRect(s.obBarX,s.obY+s.obBarY,s.obBarW*Z,4*i))}if(e.hint){let h=.78+.22*Math.sin(u*3),p=Ft(ee.hint,e.hint),v=Math.min(p.tw,s.obW-30*i),R=s.obCx-(v+10*i)/2,k=s.obY+56*i;t.globalAlpha=h,ne(1.8*i),be(Sn),t.beginPath(),t.moveTo(R,k-3.5*i),t.lineTo(R+3.5*i,k),t.lineTo(R,k+3.5*i),t.stroke(),ue(ee.hint,e.hint,R+10*i,k,0,h,s.obW-30*i)}tt(We("score",s.scW,s.scH,ke),s.scX,s.scY,1),e.score!==mn&&(mn=e.score,I=ra(e.score)),e.credits!==fe&&(fe=e.credits,_e=ra(e.credits)),t.globalAlpha=1,_t(I,s.scR-9*i,s.scY+13.5*i,Ce.score,"#ffffff","right"),_t(_e,s.scR-9*i,s.scY+28*i,Ce.credits,vn,"right")}function $n(e,u,d){let g=te[e]>0?1:0;tt(We(sa[d][g],s.tb,s.tb,S,d,g),u,s.tbY,1),Ke(e,u,s.tbY,s.tb,s.tb)}function di(e,u,d,g,h,p){let v=p?1:0,R=2*h+16*i,k=We(sa[u][v],R,R,P,u,v);tt(k,d-k.w/2,g-k.h/2,1),we(e,d,g,h)}function ji(e,u,d,g,h){let p=We(e===vn?"glowG":e===wr?"glowR":"glowC",96*i,96*i,O,e);t.globalAlpha=h,t.drawImage(p.c,u-g/2,d-g/2,g,g)}function zn(e,u){let d=e.showControls||zp,g=e.settings||Ps;te.fire>0&&ji(Sn,s.fx,s.fy,s.fr*3,.8),di("fire",g.autoFire?"fireA":"fire",s.fx,s.fy,s.fr,te.fire>0);let h=pn(e.energy||0,0,1),p=e.boosting!==void 0?!!e.boosting:te.boost>0&&h>.02,v=s.boost.x,R=s.boost.y;p&&ji(vn,v,R,s.sr*3.4,.6+.4*Math.sin(u*14)),di("boost","boost",v,R,s.sr,p||te.boost>0),h>.005&&(t.globalAlpha=.95,ne(3*i),be(h<.2?"#ff7a4a":vn),t.beginPath(),t.arc(v,R,s.sr+4.5*i,-Math.PI/2,-Math.PI/2+on*h),t.stroke());let k=e.missiles|0,Z=e.lock,ve=Z?pn(Z.progress||0,0,1):0,He=ve>=1&&k>0,je=s.missile.x,ze=s.missile.y;He&&ji(vn,je,ze,s.sr*3.4,.55+.35*Math.sin(u*10)),di("missile",k>0?"missile":"missileE",je,ze,s.sr,te.missile>0),ve>0&&k>0&&(t.globalAlpha=He?1:.9,ne(3*i),be(vn),t.beginPath(),t.arc(je,ze,s.sr+4.5*i,-Math.PI/2,-Math.PI/2+on*ve),t.stroke()),t.globalAlpha=1,_t(Ho(k),je,ze+13*i,Ce.btnNum,k>0?"#ffffff":"rgba(255,255,255,0.4)","center"),He&&rt(ee.tag,"LOCK",je,ze-s.sr-11*i,.5,1),d.brake&&d.jump?(di("brake","brake",s.sit.x,s.sit.y,s.sr,te.brake>0),di("jump","jump",s.sit2.x,s.sit2.y,s.sr,te.jump>0)):d.jump?di("jump","jump",s.sit.x,s.sit.y,s.sr,te.jump>0):d.brake&&di("brake","brake",s.sit.x,s.sit.y,s.sr,te.brake>0)}function ro(e,u,d,g,h){if(d>0){t.globalAlpha=h,L(g),t.beginPath();for(let p=0;p<10;p++){let v=p/10;if(d<=v)break;t.rect(e+p*(s.segW+s.segGap),u,Math.min(1,(d-v)*10)*s.segW,s.segH)}t.fill()}}function bo(e,u){let d=We("wingL",s.wingW,s.wingH,Oe),g=We("wingR",s.wingW,s.wingH,At);tt(d,s.lwX,s.wY,1),tt(g,s.rwX,s.wY,1);let h=e.maxShield>0?pn((e.shield||0)/e.maxShield,0,1):0,p=e.maxHull>0?pn((e.hull||0)/e.maxHull,0,1):0;ro(s.lwX+12*i,s.wY+17*i,h,Np,1);let v=p<=.28;ro(s.lwX+12*i,s.wY+39*i,p,p>.55?ia:v?wr:vn,v?.55+.45*Math.sin(u*9):1),t.globalAlpha=1;let R=s.lwX+s.wingW-12*i;_t(Ho(Math.ceil(e.shield||0)),R,s.wY+11*i,Ce.val,h>0?"#d6ebff":"rgba(255,120,130,0.9)","right"),_t(Ho(Math.ceil(e.hull||0)),R,s.wY+33*i,Ce.val,v?"#ff8a96":"#e4ffe9","right");let k=s.rwX,Z=s.wY;if(_t(Ho(e.speed||0),k+66*i,Z+13.5*i,Ce.num,"#ffffff","right"),e.altitude!=null){rt(ee.alt,"ALT",k+94*i,Z+13*i,0,1),t.globalAlpha=1,_t(Ho(Math.max(0,e.altitude)),k+s.wingW-12*i,Z+13.5*i,Ce.val,"#ffffff","right");let xt=e.exitAltitude||420,Wt=pn(e.altitude/xt,0,1);L("rgba(255,255,255,0.12)"),t.fillRect(k+94*i,Z+20*i,s.wingW-106*i,2*i),L(Wt>=1?ia:Sn),t.fillRect(k+94*i,Z+20*i,(s.wingW-106*i)*Wt,2*i)}let ve=pn(e.energy||0,0,1);if(ve>0){let xt=e.boosting!==void 0?!!e.boosting:te.boost>0&&ve>.02;t.globalAlpha=1,L(xt?"#fff0b8":ve<.2?"#ff7a4a":vn),t.fillRect(k+50*i,Z+27*i,(s.wingW-62*i)*ve,6*i)}let He=e.maxMissiles|0,je=e.missiles|0,ze=0;if(He>0&&He<=10){let xt=4*i,Wt=2.5*i,Zt=k+s.wingW-12*i;ze=He*xt+(He-1)*Wt;let gn=Zt-ze,Rn=Z+41.5*i;t.globalAlpha=1,L("rgba(255,255,255,0.15)"),t.beginPath();for(let Xt=je;Xt<He;Xt++)t.rect(gn+Xt*(xt+Wt),Rn,xt,9*i);if(t.fill(),je>0){L(na),t.beginPath();for(let Xt=0;Xt<je&&Xt<He;Xt++)t.rect(gn+Xt*(xt+Wt),Rn,xt,9*i);t.fill()}}else He>0&&(t.globalAlpha=1,_t(Ho(je),k+s.wingW-12*i,Z+46*i,Ce.val,na,"right"),ze=20*i);e.weaponName&&ue(ee.weapon,e.weaponName,k+12*i,Z+46*i,0,1,s.wingW-30*i-ze),Ro(e)}function Ro(e){let u=s.radR,d=s.radCx,g=s.radCy,h=We("radar",2*u+4*i,2*u+4*i,G);tt(h,d-h.w/2,g-h.h/2,1);let p=e.radar,v=p&&p.blips,R=v?v.length:0;if(R){let k=u-6*i,Z=1.6*i,ve=2.2*i,He=4*i;for(let je=0;je<6;je++){let ze=!1;t.beginPath();for(let xt=0;xt<R;xt++){let Wt=v[xt],Zt=Op[Wt.kind];if(Zt===void 0&&(Zt=1),Zt!==je)continue;let gn=Wt.x||0,Rn=Wt.y||0,Xt=gn*gn+Rn*Rn;if(Xt>1){let ii=1/Math.sqrt(Xt);gn*=ii,Rn*=ii}let Mn=d+gn*k,An=g-Rn*k;je===0?(t.moveTo(Mn+5*i,An),t.arc(Mn,An,5*i,0,on)):je===1?t.rect(Mn-Z,An-Z,2*Z,2*Z):je===2?(t.moveTo(Mn+3.5*i,An),t.arc(Mn,An,3.5*i,0,on)):je===3?t.rect(Mn-ve,An-ve,2*ve,2*ve):je===5?(t.moveTo(Mn,An-ve*1.3),t.lineTo(Mn+ve*1.3,An),t.lineTo(Mn,An+ve*1.3),t.lineTo(Mn-ve*1.3,An),t.closePath()):(t.moveTo(Mn,An-He),t.lineTo(Mn+He,An),t.lineTo(Mn,An+He),t.lineTo(Mn-He,An),t.closePath()),ze=!0}ze&&(t.globalAlpha=1,je===2?(ne(1.6*i),be(Sn),t.stroke()):(L(Fp[je]),t.fill()))}}p&&p.range!==ie&&(ie=p.range,z=ka(p.range)),z&&rt(ee.tiny,z,d,g+u-11*i,.5,.85)}function uo(e){return pn((e.size||10)+4*i,10*i,120*i)}function Go(e){let u=e.targets,d=u?u.length:0;if(!d)return;for(let h=0;h<3;h++){let p=!1;t.beginPath();for(let v=0;v<d;v++){let R=u[v];if(!R.onScreen)continue;let k=R.locked?2:R.isObjective?1:0;if(k!==h)continue;let Z=uo(R),ve=Math.max(4*i,Z*.36),He=R.x-Z,je=R.x+Z,ze=R.y-Z,xt=R.y+Z;if(t.moveTo(He,ze+ve),t.lineTo(He,ze),t.lineTo(He+ve,ze),t.moveTo(je-ve,ze),t.lineTo(je,ze),t.lineTo(je,ze+ve),t.moveTo(je,xt-ve),t.lineTo(je,xt),t.lineTo(je-ve,xt),t.moveTo(He+ve,xt),t.lineTo(He,xt),t.lineTo(He,xt-ve),k===1){let Wt=ze-8*i;t.moveTo(R.x,Wt-4*i),t.lineTo(R.x+4*i,Wt),t.lineTo(R.x,Wt+4*i),t.lineTo(R.x-4*i,Wt),t.closePath()}p=!0}p&&(t.globalAlpha=1,ne(3.6*i),be("rgba(0,0,0,0.38)"),t.stroke(),ne((h===2?2.2:1.6)*i),be(ws[h]),t.stroke(),h===1&&(L(la),t.fill()))}let g=0;for(let h=0;h<d;h++){let p=u[h];if(!p.onScreen)continue;let v=uo(p),R=p.locked?2:p.isObjective?1:0,k=p.y+v+5*i,Z=p.hpFrac;if(Z>=0&&Z<.999){let ve=Math.max(20*i,v*1.3),He=p.x-ve/2;t.globalAlpha=.9,L("rgba(0,0,0,0.55)"),t.fillRect(He-1,k-1,ve+2,3.5*i+2),L(R===0?"#ff6a78":ws[R]),t.fillRect(He,k,ve*Z,3.5*i),k+=5*i}p.dist>0&&g<ao&&(v>11*i||R>0)&&(ko[g]=p.x,po[g]=k+6*i,Ao[g]=ka(p.dist),g++)}tr(g)}let ao=16,ko=new Float32Array(ao),po=new Float32Array(ao),Ao=[];for(let e=0;e<ao;e++)Ao.push("");function tr(e){if(!e)return;let u=11*i,d=5.1*i,g=7*i;t.globalAlpha=1,t.beginPath();for(let h=0;h<e;h++){let p=Ao[h].length*d+g,v=ko[h]-p/2,R=po[h]-u/2;t.roundRect?t.roundRect(v,R,p,u,u/2):t.rect(v,R,p,u)}L("rgba(4,8,18,0.55)"),t.fill();for(let h=0;h<e;h++)_t(Ao[h],ko[h],po[h]+.5,Ce.tiny,"rgba(255,240,250,0.95)","center")}function ua(e){let u=e.targets,d=u?u.length:0;if(!d)return;let g=c/2,h=r/2,p=10*i,v=4*i,R=6.5*i;for(let Z=0;Z<3;Z++){let ve=!1;t.beginPath();for(let He=0;He<d;He++){let je=u[He];if(je.onScreen||(je.locked?2:je.isObjective?1:0)!==Z)continue;let xt=je.angle||0,Wt=Math.cos(xt),Zt=Math.sin(xt),gn=nr(Wt,Zt),Rn=g+Wt*gn,Xt=h+Zt*gn;t.moveTo(Rn+Wt*p,Xt+Zt*p),t.lineTo(Rn-Wt*v-Zt*R,Xt-Zt*v+Wt*R),t.lineTo(Rn-Wt*1*i,Xt-Zt*1*i),t.lineTo(Rn-Wt*v+Zt*R,Xt-Zt*v-Wt*R),t.closePath(),ve=!0}ve&&(t.globalAlpha=.95,ne(3*i),be("rgba(0,0,0,0.4)"),t.stroke(),L(ws[Z]),t.fill())}let k=0;for(let Z=0;Z<d&&k<ao;Z++){let ve=u[Z];if(ve.onScreen||!(ve.isObjective||ve.locked)||!(ve.dist>0))continue;let He=ve.angle||0,je=Math.cos(He),ze=Math.sin(He),xt=nr(je,ze)-18*i;ko[k]=g+je*xt,po[k]=h+ze*xt,Ao[k]=ka(ve.dist),k++}tr(k)}function nr(e,u){let d=e>=0?s.arrR:s.arrL,g=u>=0?s.arrD:s.arrU;return 1/Math.sqrt(e*e/(d*d)+u*u/(g*g))}function ir(e,u,d,g){let h=Math.cos(g)*d,p=Math.sin(g)*d;t.beginPath(),t.moveTo(e+p,u-h),t.lineTo(e+h,u+p),t.lineTo(e-p,u+h),t.lineTo(e-h,u-p),t.closePath()}function Cr(e,u){let d=e.lock;if(!d)return;let g=pn(d.progress||0,0,1),h=g>=1,p=d.x,v=d.y,R=h?(15+1.6*Math.sin(u*12))*i:(42-25*g)*i,k=h?0:(1-g)*2.6;ir(p,v,R,k),t.globalAlpha=h?1:.5+.5*g,ne(4.2*i),be("rgba(0,0,0,0.35)"),t.stroke(),ne((h?2.4:1.7)*i),be(vn),t.stroke(),h?(ir(p,v,R*.42,0),t.globalAlpha=.45,L(vn),t.fill(),rt(ee.locked,"LOCKED",p,v-R-9*i,.5,1)):(t.globalAlpha=.85,ne(2.2*i),be(vn),t.beginPath(),t.arc(p,v,R+6*i,-Math.PI/2,-Math.PI/2+on*g),t.stroke())}function Jn(e){let u=e.damageDirs,d=u?u.length:0;if(!d)return;let g=c/2,h=r/2,p=s.dmgR;t.lineCap="butt";for(let v=0;v<d;v++){let R=u[v],k=pn(R.alpha||0,0,1);if(k<=.01)continue;let Z=(R.angle||0)-Math.PI/2;t.beginPath(),t.arc(g,h,p,Z-.34,Z+.34),t.globalAlpha=k*.22,ne(9*i),be(wr),t.stroke(),t.globalAlpha=k*.95,ne(2.6*i),be("#ff5a6e"),t.stroke(),t.beginPath(),t.arc(g,h,p,Z-.15,Z+.15),ne(5*i),t.stroke(),t.beginPath(),t.arc(g,h,p-5.5*i,Z-.1,Z+.1),t.globalAlpha=k*.9,ne(1.4*i),be("#ffd6dc"),t.stroke()}t.lineCap="round"}function ho(e,u){let d=e.maxHull>0?(e.hull||0)/e.maxHull:1,g=0;d>0&&d<.3&&(g=.2+.6*(.3-d)+.14*Math.sin(u*6));let h=e.damageDirs;if(h)for(let p=0;p<h.length;p++){let v=h[p].alpha||0,R=v*v*.45;R>g&&(g=R)}g>.01&&(t.globalAlpha=pn(g,0,1),L(s.vig),t.fillRect(0,0,c,r))}function mo(e,u){let d=e.joystick;if(d&&d.radius>0){let Z=d.radius;Math.abs(Z-lt)>.5&&(lt=Z,C.delete("stickB"),C.delete("stickK"));let ve=We("stickB",2*Z+8*i,2*Z+8*i,Ve,Z),He=We("stickK",Z*.84+6*i,Z*.84+6*i,Et,Z);tt(ve,d.ox-ve.w/2,d.oy-ve.h/2,.95);let je=d.x-d.ox,ze=d.y-d.oy,xt=Math.sqrt(je*je+ze*ze);if(xt>Z&&(je*=Z/xt,ze*=Z/xt),xt>3){let Wt=Math.atan2(ze,je);t.globalAlpha=Math.min(1,xt/Z)*.9,ne(3*i),be(Sn),t.beginPath(),t.arc(d.ox,d.oy,Z,Wt-.45,Wt+.45),t.stroke()}tt(He,d.ox+je-He.w/2,d.oy+ze-He.h/2,1);return}let g=e.settings||Ps,h=(e.t||0)-Rt;if(g.tilt||h>8||e.mode==="transition")return;let p=h<6.5?1:(8-h)/1.5,v=Math.min(70,r*.16);Math.abs(v-ye)>.5&&(ye=v,C.delete("stickG"));let R=We("stickG",2*v+8*i,2*v+8*i,Ve,v),k=.3+.12*Math.sin(u*4);tt(R,s.ghostX-R.w/2,s.ghostY-R.h/2,k*p),rt(ee.steer,"DRAG TO STEER",s.ghostX,s.ghostY+v+14*i,.5,.85*p)}function go(e,u){let d=e.notices,g=d?Math.min(d.length,5):0,h=u;for(let p=0;p<g;p++){let v=d[p],R=pn(v.alpha==null?1:v.alpha,0,1);R<=.01||!v.text||(t.globalAlpha=R,L(s.noteGrad),t.fillRect(s.noteX,h,s.noteW,s.noteH),L(aa(v.color,Sn)),t.fillRect(s.noteX,h,3*i,s.noteH),ue(ee.notice,v.text,s.noteX+11*i,h+s.noteH/2,0,R,s.noteW-24*i),h+=s.noteH+4*i)}}function xi(e){let u=yt.get(e);if(u===void 0){let d=Vp.test(e),g=de(l,e.toUpperCase(),11.5,900,2.5);u=Nt(g+40*i,24*i),Kn(u.g,g+40*i,24*i,e.toUpperCase(),d),yt.size>=24&&yt.clear(),yt.set(e,u)}return u}function Vo(e,u){let d=e.warnings,g=e.banner,h=d?Math.min(d.length,g&&g.alpha>.01&&g.text?1:3):0;if(!h)return;let p=.62+.38*Math.sin(u*7);for(let v=0;v<h;v++){if(!d[v])continue;let R=xi(d[v]);tt(R,c/2-R.w/2,s.warnY+v*27*i-R.h/2,p)}}function zo(e){let u=e.banner;if(!u||!(u.alpha>.01)||!u.text)return;if(u.text!==j||(u.sub||"")!==V||!ae){j=u.text,V=u.sub||"";let g=String(j).toUpperCase(),h=String(V).toUpperCase(),p=Math.min(c-20*i,Math.max(de(l,g,30,900,8)+40*i,de(l,h,11,800,6)+200*i));ae=Nt(p,64*i),jn(ae.g,p,64*i,g,h)}let d=e.warnings&&e.warnings.length?s.warnY+14*i:s.warnY-8*i;tt(ae,c/2-ae.w/2,d,pn(u.alpha,0,1))}function Wo(e){let u=We("ret",48*i,48*i,ge),d=e.aim&&e.aim.x>0?e.aim.x:c/2,g=e.aim&&e.aim.y>0?e.aim.y:r/2;tt(u,d-u.w/2,g-u.h/2,1)}function Xo(e){let u=e.transition,d=pn(u.alpha||0,0,1),g=e.t||0;if(!(d<=.003)){if(u.text!==w&&(w=u.text,N=w?Gp.test(w)?1:kp.test(w)?2:0:0),t.globalAlpha=d*.9,L("#02040b"),t.fillRect(0,0,c,r),t.globalAlpha=d,L(s.trGrad[N]),t.fillRect(0,0,c,r),N===1){let h=c/2,p=r/2,v=Math.sqrt(h*h+p*p);t.beginPath();for(let R=0;R<ca;R++){let k=(g*Tc[R]*.8+bc[R])%1,Z=v*(.06+k*k*1.05),ve=Z+v*(.04+k*.32),He=Math.cos(Ls[R]),je=Math.sin(Ls[R]);t.moveTo(h+He*Z,p+je*Z),t.lineTo(h+He*ve,p+je*ve)}t.globalAlpha=d*.75,ne(1.6*i),be("rgba(200,245,255,0.9)"),t.stroke()}if(u.text){let h=r*.46;rt(ee.trans,u.text,c/2,h,.5,d);let p=220*i*(.35+.65*d);t.globalAlpha=d*.85,L(N===2?na:Sn),t.fillRect(c/2-p/2,h+22*i,p,2*i);let v=N===2?e.envName:N===0?e.sectorName:"";v&&rt(ee.transSub,v,c/2,h+38*i,.5,d*.9)}}}function Fn(e,u,d,g,h,p,v,R,k){let Z=wt[e];Z||(Z=wt[e]={label:"",w:0,h:0,kind:-1,gen:-1,s0:null,s1:null}),(Z.label!==p||Z.w!==g||Z.h!==h||Z.kind!==v||Z.gen!==E)&&(Z.label=p,Z.w=g,Z.h=h,Z.kind=v,Z.gen=E,Z.s0=Z.s1=null);let ve=te[e]>0,He=ve?Z.s1:Z.s0;He||(He=Nt(g,h),Ut(He.g,g,h,p,v,ve),ve?Z.s1=He:Z.s0=He),tt(He,u,d,R),k&&Ke(e,u,d,g,h)}function qo(e){let u=e.settings||Ps;t.globalAlpha=1,L(s.menuGrad),t.fillRect(0,0,c,r);let d=s.mLX,g=We("title",440*i,100*i,En);tt(g,d-g.w/2,s.mY-12*i,1),e.best>0&&(e.best!==le&&(le=e.best,Re="BEST  "+ra(e.best)),rt(ee.best,Re,d,s.mY+94*i,.5,1)),Fn("campaign",d-s.mStartW/2,s.mStartY,s.mStartW,s.mStartH,e.campaignLabel||"CAMPAIGN",2,1,!0);let h=s.mStartY+s.mStartH+10*i,p=38*i;if(e.hasSave){let v=(s.mStartW-10*i)/2;Fn("start",d-s.mStartW/2,h,v,p,"ENDLESS",0,1,!0),Fn("newCampaign",d-s.mStartW/2+v+10*i,h,v,p,"NEW GAME",0,1,!0)}else Fn("start",d-s.mStartW/2,h,s.mStartW,p,"ENDLESS RUN",0,1,!0);if(s.wide){let v=(u.tilt?1:0)|(u.invertY?2:0)|(u.autoFire?4:0);tt(We(Bp[v],s.mCardW,s.mCardH,Lt,v),s.mCardX,s.mCardY,1);for(let R=0;R<3;R++){let k=s.mCardY+Yt(R)-2*i,Z=s.mCardX+8*i,ve=s.mCardW-16*i,He=40*i;te[Cs[R]]>0&&(t.globalAlpha=1,L("rgba(95,227,255,0.16)"),t.fillRect(Z,k,ve,He)),Ke(Cs[R],Z,k,ve,He)}}else{let v=Math.min(260*i,c-40*i),R=34*i;for(let k=0;k<3;k++){let Z=k===0?u.tilt:k===1?u.invertY:u.autoFire;Fn(Cs[k],c/2-v/2,s.mStartY+s.mStartH+62*i+k*(R+8*i),v,R,gc[k]+(Z?":  ON":":  OFF"),0,1,!0)}}Fn("home",12*i,r-48*i,108*i,36*i,"\u25C0 MENU",0,1,!0),$n("mute",c-10*i-s.tb,e.muted?"muted":"mute")}function pi(e){t.globalAlpha=.66,L("#02040a"),t.fillRect(0,0,c,r),rt(ee.h1,"PAUSED",c/2,r*.27,.5,1),e.sector!==b&&(b=e.sector,H="SECTOR "+(e.sector||1)+(e.sectorName?"  \xB7  "+e.sectorName:"")),rt(ee.sub,H,c/2,r*.27+30*i,.5,1);let u=230*i,d=r*.27+56*i;if(Fn("resume",c/2-u/2,d,u,50*i,"RESUME",1,1,!0),y){let g=(u-10*i)/2;Fn("map",c/2-u/2,d+60*i,g,40*i,"GALAXY MAP",0,1,!0),Fn("hangar",c/2-u/2+g+10*i,d+60*i,g,40*i,"HANGAR",0,1,!0),Fn("home",c/2-u/2,d+110*i,u,36*i,"SAVE & QUIT",0,1,!0)}else Fn("home",c/2-u/2,d+62*i,u,40*i,"\u25C0 MENU",0,1,!0);$n("mute",c-10*i-s.tb,e.muted?"muted":"mute")}function Pr(e){let u=e.over||e,d=e.t||0,g=B.screenAge,h=pn(g/.5,0,1),p=1-(1-h)*(1-h)*(1-h),v=(1-p)*16*i;t.globalAlpha=.64*p,L("#02030a"),t.fillRect(0,0,c,r);let R=Math.max(42*i,r*.14);if(rt(ee.h2red,"SHIP DESTROYED",c/2,R+v,.5,p),u.campaign){rt(ee.sub,u.campaign,c/2,R+34*i+v,.5,p);let Xt=200*i,Mn=48*i,An=14*i,ii=R+70*i+v,wo=g>.7,oi=p*(wo?1:.55);Fn("respawn",c/2-Xt-An/2,ii,Xt,Mn,"RESPAWN",1,oi,wo),Fn("home",c/2+An/2,ii,Xt,Mn,"SAVE & QUIT",0,oi,wo);return}u.score!==en&&(en=u.score,ht=ra(u.score)),rt(ee.big,ht,c/2,R+44*i+v,.5,p),u.newBest?rt(ee.newBest,"NEW BEST!",c/2,R+82*i+v,.5,p*(.65+.35*Math.sin(d*6))):(u.best!==dt&&(dt=u.best,Dt="BEST  "+ra(u.best)),rt(ee.best,Dt,c/2,R+82*i+v,.5,p*.95));let k=104*i,Z=48*i,ve=10*i,He=R+102*i+v,je=Gi;for(let Xt=0;Xt<3;Xt++){let Mn=c/2-(3*k+2*ve)/2+Xt*(k+ve);tt(We(je[Xt],k,Z,Zn,je[Xt]),Mn,He,p);let An=Xt===0?u.sector||e.sector||1:Xt===1?u.kills!=null?u.kills:e.kills||0:e.credits||0;rt(ee.tileV,Ho(An),Mn+k/2,He+31*i,.5,p)}let ze=180*i,xt=48*i,Wt=14*i,Zt=Math.min(r-xt-14*i,He+Z+22*i),gn=g>.7,Rn=p*(gn?1:.55);Fn("retry",c/2-ze-Wt/2,Zt,ze,xt,"RETRY",1,Rn,gn),Fn("home",c/2+Wt/2,Zt,ze,xt,"\u25C0 MENU",0,Rn,gn)}let Gi=["SECTOR","KILLS","CREDITS"];function ki(e){let u=B.screenAge,d=pn(u/.3,0,1);t.globalAlpha=.6*d,L("#02040c"),t.fillRect(0,0,c,r),rt(ee.eyebrow,"HYPERSPACE JUMP COMPLETE",c/2,s.upY0,.5,d),rt(ee.h2,"CHOOSE AN UPGRADE",c/2,s.upY0+24*i,.5,d);let g=e.upgrade&&e.upgrade.offers,h=g?Math.min(3,g.length):0;if(!h)return;let p=16*i,v=Math.min(232*i,(c-40*i-p*(h-1))/h),R=Math.min(214*i,r-s.upCardY-34*i),k=h*v+(h-1)*p,Z=c/2-k/2,ve=u>.55;for(let He=0;He<h;He++){let je=g[He],ze=Ct[He];(ze.id!==je.id||ze.name!==je.name||ze.desc!==je.desc||ze.color!==je.color||ze.level!==(je.level|0)||ze.maxLevel!==(je.maxLevel|0)||ze.w!==v||ze.h!==R||ze.gen!==E)&&(ze.id=je.id,ze.name=je.name,ze.desc=je.desc,ze.color=je.color,ze.level=je.level|0,ze.maxLevel=je.maxLevel|0,ze.w=v,ze.h=R,ze.gen=E,ze.s=Nt(v,R),Qe(ze.s.g,v,R,je));let xt=pn((u-.06-He*.08)/.35,0,1),Wt=1-(1-xt)*(1-xt)*(1-xt),Zt=Z+He*(v+p),gn=s.upCardY+(1-Wt)*22*i,Rn=te[mc[He]]>0||B.focus===He;Rn&&ji(vn,Zt+v/2,gn+R/2,R*1.5,.35*Wt),tt(ze.s,Zt,gn,Wt),Rn&&(t.globalAlpha=Wt,ne(2.2*i),be("#ffffff"),t.beginPath(),t.roundRect?t.roundRect(Zt-2*i,gn-2*i,v+4*i,R+4*i,16*i):t.rect(Zt-2*i,gn-2*i,v+4*i,R+4*i),t.stroke()),ve&&Ke(mc[He],Zt,gn,v,R)}rt(ee.label,"TAP A CARD TO INSTALL",c/2,Math.min(r-12*i,s.upCardY+R+18*i),.5,ve?.85:.4)}let Ni=new Map;function hi(e){let u=Ni.get(e);return u||(u=Y(8.5,900,e,1.3,!0,!0),Ni.set(e,u)),u}function Ui(e){let u=e.powers,d=u?Math.min(u.length,4):0;if(!d)return;let g=128*i,h=20*i,p=c-10*i-g,v=s.tbY+s.tb+8*i;for(let R=0;R<d;R++){let k=u[R],Z=aa(k.color,Sn);t.globalAlpha=.72,L("rgba(4,10,22,0.78)"),t.fillRect(p,v,g,h),t.globalAlpha=.35,L(Z),t.fillRect(p,v,g*pn(k.frac,0,1),h),t.globalAlpha=1,L(Z),t.fillRect(p,v,3*i,h),ue(hi(Z),k.name,p+9*i,v+h/2,0,1,g-52*i),rt(ee.notice,k.text,p+g-6*i,v+h/2,1,1),v+=h+4*i}}function Oi(e){let u=e.items,d=u?u.length:0;for(let g=0;g<d;g++){let h=u[g],p=aa(h.color,vn),v=(h.dist<300?9:7)*i;t.globalAlpha=.9,ne(1.8*i),be(p),t.beginPath(),t.moveTo(h.x,h.y-v),t.lineTo(h.x+v,h.y),t.lineTo(h.x,h.y+v),t.lineTo(h.x-v,h.y),t.closePath(),t.stroke(),h.dist<900&&rt(hi(p),h.label,h.x,h.y-v-8*i,.5,pn(1.4-h.dist/900,.35,1))}}function ni(e,u){let d=e.markers,g=d?d.length:0;for(let h=0;h<g;h++){let p=d[h],v=aa(p.color,ia),R=(p.dist<200?11:8)*i,k=p.onScreen?.95:.6+.3*Math.sin(u*5);t.globalAlpha=k,ne(1.8*i),be(v),t.beginPath();for(let Z=0;Z<6;Z++){let ve=Z*Math.PI/3;t[Z?"lineTo":"moveTo"](p.x+Math.cos(ve)*R,p.y+Math.sin(ve)*R)}t.closePath(),t.stroke(),p.progress>0&&(ne(3.2*i),be(p.salvaging?"#ffffff":v),t.beginPath(),t.arc(p.x,p.y,R+5*i,-Math.PI/2,-Math.PI/2+on*pn(p.progress,0,1)),t.stroke()),(p.dist<650||p.story||p.salvaging)&&(rt(hi(v),p.label,p.x,p.y-R-9*i,.5,k),p.salvaging?rt(ee.locked,"SALVAGING "+Ho(p.progress*100)+"%",p.x,p.y+R+13*i,.5,1):rt(ee.tiny,ka(p.dist),p.x,p.y+R+10*i,.5,k*.9))}}function Ci(e){let u=e.boss;if(!u)return;let d=Math.min(420*i,c*.5),g=7*i,h=c/2-d/2,p=s.obY+s.obH+26*i;rt(hi(vn),u.name,c/2,p-9*i,.5,1),t.globalAlpha=.8,L("rgba(10,6,4,0.75)"),t.fillRect(h-2*i,p-2*i,d+4*i,g+4*i),t.globalAlpha=1,L("#ff5a3c"),t.fillRect(h,p,d*pn(u.frac,0,1),g)}function Lr(e,u){ho(e,u),Oi(e),e.markers&&ni(e,u),Go(e),Cr(e,u),Wo(e),Jn(e),mo(e,u),bo(e,u),ua(e),zn(e,u),$n("cam",s.camX,"cam"),$n("mute",s.muteX,e.muted?"muted":"mute"),$n("pause",s.pauseX,"pause"),y&&($n("map",s.mapX,"map"),$n("hangar",s.hangarX,"hangar")),In(e,u),Ui(e),Ci(e),Vo(e,u),zo(e)}function yo(e){let u=e.t||0,d=e.mode||"menu";if(d!==$e){let g=$e;$e=d,ft=u,hc[d]&&(g===""||g==="menu"||g==="over")&&(Rt=u),d==="upgrade"&&(B.focus=-1)}B.mode=$e,B.screenAge=u-ft}function Ir(e){let u=performance.now();_++,yo(e),Ye=0,t.setTransform(m,0,0,m,0,0),t.clearRect(0,0,c,r),Ee();let d=e.t||0,g=$e;g==="menu"?qo(e):g==="paused"?(Lr(e,d),Ye=0,pi(e)):g==="over"?Pr(e):g==="upgrade"?ki(e):Lr(e,d),e.transition&&Xo(e);let h=$t(e);hc[g]&&go(e,h+8*i),t.globalAlpha=1;let p=performance.now()-u;B.drawMs=B.drawMs?B.drawMs*.95+p*.05:p}return B}var Wp={fire:1,boost:1,brake:1},Xp={missile:1,jump:1,cam:1,pause:1},qp={space:1,surface:1,transition:1},Rc=["upgrade0","upgrade1","upgrade2"],Yp={Space:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Tab:1},Kp={invertY:!1,tilt:!1,autoFire:!1},jp=600,Zp=.08,Qp=.35,$p=.15,Jp=.35,eh=.06,th=.3,nh=7,ih=12,oh=Math.PI/180,fa=(n,t,o)=>n<t?t:n>o?o:n;function Is(n,t,o){if(n<=t)return 0;let l=Math.min(1,(n-t)/(1-t));return(1-o)*l+o*l*l*l}var Ac=()=>(typeof performance<"u"?performance.now():Date.now())||1;function Cv(n,t,o){let l={steerX:0,steerY:0,fire:!1,missile:!1,boost:!1,brake:!1,jump:!1,cam:!1,pause:!1,taps:[]},a=t&&t.pressed?t.pressed:null,f=typeof window<"u"?window:null,c=typeof document<"u"?document:null,r=typeof navigator<"u"?navigator:null,m=[];for(let q=0;q<12;q++)m.push({pid:-1,id:"",kind:0,sx:0,sy:0});let i={fire:0,boost:0,brake:0},_={missile:0,jump:0,cam:0,pause:0},E=[],y={ox:0,oy:0,x:0,y:0,radius:60},s=-1,C=Object.create(null),te={fire:!1,boost:!1,brake:!1},B=0,Me=0,Y=!1,ee=0,Te=0,Ce=0,Fe=new Uint8Array(20),nt={fire:!1,boost:!1,brake:!1},ut=!1,Nt=!1,We=0,Bt=0,Ft=0,zt=4.9,rt=!1,ue=!1,it=0,st=0,kt=()=>n.settings||Kp,F=()=>t&&t.mode||"",J=()=>t&&t.W||(f?f.innerWidth:800),Ee=()=>t&&t.H||(f?f.innerHeight:400),L=q=>!(t&&t.screenAge<q);function be(q,Se){if(a&&a[q]!==void 0){let Qe=a[q]+Se;a[q]=Qe>0?Qe:0}}function ne(q){_[q]=Ac()}function _t(q,Se){let Qe=_[q];return Qe?(_[q]=0,Se-Qe<jp):!1}function Ge(q){for(let Se=0;Se<E.length;Se++)if(E[Se]===q)return;E.length<16&&E.push(q)}function Ye(q){t&&(t.focus=q)}function Ke(q){let Se=t&&t.focus>=0?t.focus:-1;Ye(Se<0?q>0?0:2:fa(Se+q,0,2))}function we(){let q=t&&t.focus>=0?t.focus:-1;q<0?Ye(1):Ge(Rc[q])}function Qt(){let q=F();q==="menu"?Ge("campaign"):q==="over"?L(.7)&&Ge("retry"):q==="paused"?Ge("resume"):q==="upgrade"&&L(.55)&&we()}function ot(){if(o&&o.getBoundingClientRect){let q=o.getBoundingClientRect();it=q.left||0,st=q.top||0}}function bt(q){try{o.setPointerCapture&&o.setPointerCapture(q.pointerId)}catch{}}function at(q){if(q.cancelable&&q.preventDefault(),q.pointerType==="mouse"&&q.button!==0)return;ot(),Ve();let Se=q.clientX-it,Qe=q.clientY-st,ct=t&&t.hit?t.hit(Se,Qe):null;if(ct){let pt=null;for(let Gt=0;Gt<m.length;Gt++)if(m[Gt].pid===-1){pt=m[Gt];break}if(!pt)return;pt.pid=q.pointerId,pt.id=ct,pt.sx=Se,pt.sy=Qe,Wp[ct]?(pt.kind=1,i[ct]++):Xp[ct]?(pt.kind=2,ne(ct)):pt.kind=3,be(ct,1),bt(q);return}s<0&&qp[F()]&&Se<J()*.45&&(s=q.pointerId,y.radius=Math.min(70,Ee()*.16),y.ox=y.x=Se,y.oy=y.y=Qe,bt(q))}function mt(q){if(q.pointerId!==s)return;let Se=q.clientX-it,Qe=q.clientY-st;y.x=Se,y.y=Qe;let ct=Se-y.ox,pt=Qe-y.oy,Gt=Math.sqrt(ct*ct+pt*pt),an=y.radius*1.15;if(Gt>an){let sn=(Gt-an)/Gt;y.ox+=ct*sn,y.oy+=pt*sn}}function St(q,Se){let Qe=q.pointerId;if(Qe===s){s=-1;return}for(let ct=0;ct<m.length;ct++){let pt=m[ct];if(pt.pid===Qe){if(be(pt.id,-1),pt.kind===1)i[pt.id]=Math.max(0,i[pt.id]-1);else if(pt.kind===3&&Se){let Gt=q.clientX-it,an=q.clientY-st,sn=Gt-pt.sx,It=an-pt.sy;(t&&t.hit&&t.hit(Gt,an)===pt.id||sn*sn+It*It<400)&&Ge(pt.id)}pt.pid=-1,pt.id="",pt.kind=0}}}let X=q=>St(q,!0),de=q=>St(q,!1);function Ne(q,Se){te[q]!==Se&&(te[q]=Se,be(q,Se?1:-1))}function re(){Ne("fire",!!C.Space),Ne("boost",!!(C.ShiftLeft||C.ShiftRight)),Ne("brake",!!C.KeyX)}function Xe(q){if(q.ctrlKey||q.metaKey||q.altKey)return;let Se=q.code;Yp[Se]&&q.cancelable&&q.preventDefault();let Qe=!C[Se]&&!q.repeat;if(C[Se]=!0,Qe){let ct=F();switch(Se){case"KeyE":ne("missile"),be("missile",1);break;case"KeyQ":ne("jump"),be("jump",1);break;case"KeyC":ne("cam"),be("cam",1);break;case"KeyP":case"Escape":ne("pause");break;case"Enter":case"NumpadEnter":Qt();break;case"KeyM":Ge("mute");break;case"Digit1":case"Digit2":case"Digit3":case"Numpad1":case"Numpad2":case"Numpad3":ct==="upgrade"&&L(.55)&&Ge(Rc[Se.charCodeAt(Se.length-1)-49]);break;case"ArrowLeft":case"KeyA":ct==="upgrade"&&Ke(-1);break;case"ArrowRight":case"KeyD":ct==="upgrade"&&Ke(1);break}}re()}function ke(q){let Se=q.code;C[Se]&&(C[Se]=!1,Se==="KeyE"?be("missile",-1):Se==="KeyQ"?be("jump",-1):Se==="KeyC"&&be("cam",-1),re())}function x(q,Se,Qe){if(Se===0){let Gt=ih*Qe;return Math.abs(q)<=Gt?0:q-(q>0?Gt:-Gt)}q*Se<0&&(q=0);let ct=nh*Qe,pt=Se-q;return Math.abs(pt)<=ct?Se:q+(pt>0?ct:-ct)}function S(){if(!r||!r.getGamepads)return!1;let q=r.getGamepads();if(q){for(let Se=0;Se<q.length;Se++)if(q[Se]&&q[Se].connected!==!1)return!0}return!1}let A=(q,Se)=>{let Qe=q[Se];return!!Qe&&(Qe.pressed||Qe.value>.5)};function P(q,Se){nt[q]!==Se&&(nt[q]=Se,be(q,Se?1:-1))}let O=["jump","missile","","cam","","missile","","","","pause"];function G(q){let Se=F();if(Se==="menu"||Se==="over"||Se==="paused"||Se==="upgrade"){q===0||q===9?Se==="paused"&&q===9?ne("pause"):Qt():Se==="upgrade"&&(q===14||q===15)&&Ke(q===14?-1:1);return}let Qe=O[q];Qe&&(ne(Qe),be(Qe,1))}function Pe(q){let Se=q<O.length?O[q]:"";Se&&a&&a[Se]>0&&be(Se,-1)}function Oe(){if(ee=0,Te=0,!Y||!r||!r.getGamepads)return;let q=r.getGamepads(),Se=null;if(q){for(let It=0;It<q.length;It++)if(q[It]&&q[It].connected!==!1){Se=q[It];break}}if(!Se){P("fire",!1),P("boost",!1),P("brake",!1);return}let Qe=Se.buttons||[],ct=Se.axes||[],pt=ct.length>0?ct[0]:0,Gt=ct.length>1?ct[1]:0;A(Qe,14)?pt=-1:A(Qe,15)&&(pt=1),A(Qe,12)?Gt=-1:A(Qe,13)&&(Gt=1);let an=Math.sqrt(pt*pt+Gt*Gt);if(an>0){let It=Is(Math.min(1,an),$p,Jp)/an;ee=pt*It,Te=-Gt*It}let sn=Math.min(Qe.length,Fe.length);for(let It=0;It<sn;It++){let ln=A(Qe,It)?1:0,mn=Fe[It];Fe[It]=ln,ln&&!mn?G(It):!ln&&mn&&Pe(It)}F()==="upgrade"&&Math.abs(pt)>.6&&Math.abs(Ce)<=.6&&Ke(pt>0?1:-1),Ce=pt,P("fire",A(Qe,7)),P("boost",A(Qe,4)),P("brake",A(Qe,2)||A(Qe,6))}function At(q){let Se=q.accelerationIncludingGravity;if(!Se||Se.x==null)return;let Qe=typeof screen<"u"?screen.orientation:null,ct=(Qe&&Qe.angle||f&&f.orientation||0)*oh,pt=Math.cos(ct),Gt=Math.sin(ct),an=Se.x*pt-Se.y*Gt,sn=Se.z||0;Nt?(We+=(an-We)*.35,Bt+=(sn-Bt)*.35):(We=an,Bt=sn,Nt=!0),rt&&(rt=!1,Ft=fa(We,-3,3),zt=Bt)}function ge(q){q===ut||!f||(ut=q,q?f.addEventListener("devicemotion",At):(f.removeEventListener("devicemotion",At),Nt=!1))}function Ve(){if(ue||!kt().tilt)return;let q=typeof DeviceMotionEvent<"u"?DeviceMotionEvent:null;q&&typeof q.requestPermission=="function"&&(ue=!0,q.requestPermission().catch(()=>{}))}function Et(){Nt?(Ft=fa(We,-3,3),zt=Bt):rt=!0}function Ut(){for(let q=0;q<m.length;q++){let Se=m[q];Se.pid=-1,Se.id="",Se.kind=0}i.fire=i.boost=i.brake=0,s=-1;for(let q in C)C[q]=!1;if(te.fire=te.boost=te.brake=!1,nt.fire=nt.boost=nt.brake=!1,B=Me=0,a)for(let q in a)a[q]=0}function T(){Ut(),_.missile=_.jump=_.cam=_.pause=0,E.length=0,l.taps.length=0,l.steerX=l.steerY=0,l.fire=l.boost=l.brake=l.missile=l.jump=l.cam=l.pause=!1}function Yt(){let q=Ac(),Se=kt();ge(!!Se.tilt),Oe();let Qe=0,ct=0,pt=n.time&&n.time.dt>0?Math.min(n.time.dt,.1):1/60,Gt=(C.ArrowRight||C.KeyD?1:0)-(C.ArrowLeft||C.KeyA?1:0),an=(C.ArrowUp||C.KeyW?1:0)-(C.ArrowDown||C.KeyS?1:0);if(B=x(B,Gt,pt),Me=x(Me,an,pt),s>=0){let It=y.radius>0?y.radius:60,ln=(y.x-y.ox)/It,mn=-(y.y-y.oy)/It,I=Math.sqrt(ln*ln+mn*mn);if(I>1e-6){let fe=Is(Math.min(1,I),Zp,Qp)/I;Qe=ln*fe,ct=mn*fe}}else if(B!==0||Me!==0)Qe=B,ct=Me;else if(ee!==0||Te!==0)Qe=ee,ct=Te;else if(Se.tilt&&Nt){let It=-(We-Ft)/4.1202,ln=-(Bt-zt)/(9.81*.35),mn=Math.sqrt(It*It+ln*ln);if(mn>1e-6){let I=Is(Math.min(1,mn),eh,th)/mn;Qe=It*I,ct=ln*I}}Se.invertY&&(ct=-ct),l.steerX=fa(Qe,-1,1),l.steerY=fa(ct,-1,1),l.fire=i.fire>0||te.fire||nt.fire,l.boost=i.boost>0||te.boost||nt.boost,l.brake=i.brake>0||te.brake||nt.brake,l.missile=_t("missile",q),l.jump=_t("jump",q),l.cam=_t("cam",q),l.pause=_t("pause",q);let sn=l.taps;sn.length=0;for(let It=0;It<E.length;It++)sn.push(E[It]);return E.length=0,l}let Lt=()=>Ut(),En=()=>{c&&c.hidden&&Ut()},Kn=()=>{Y=!0},jn=()=>{Y=S()},Zn=q=>{q.cancelable&&q.preventDefault()};o&&(o.style&&(o.style.touchAction="none"),o.addEventListener("pointerdown",at,{passive:!1}),o.addEventListener("pointermove",mt),o.addEventListener("pointerup",X),o.addEventListener("pointercancel",de),o.addEventListener("contextmenu",Zn)),f&&(f.addEventListener("keydown",Xe),f.addEventListener("keyup",ke),f.addEventListener("blur",Lt),f.addEventListener("resize",ot),f.addEventListener("gamepadconnected",Kn),f.addEventListener("gamepaddisconnected",jn)),c&&c.addEventListener("visibilitychange",En),Y=S(),ot();function Qn(){ge(!1),o&&(o.removeEventListener("pointerdown",at),o.removeEventListener("pointermove",mt),o.removeEventListener("pointerup",X),o.removeEventListener("pointercancel",de),o.removeEventListener("contextmenu",Zn)),f&&(f.removeEventListener("keydown",Xe),f.removeEventListener("keyup",ke),f.removeEventListener("blur",Lt),f.removeEventListener("resize",ot),f.removeEventListener("gamepadconnected",Kn),f.removeEventListener("gamepaddisconnected",jn)),c&&c.removeEventListener("visibilitychange",En)}return{read:Yt,calibrateTilt:Et,reset:T,dispose:Qn,get joystick(){return s>=0?y:null}}}function Iv(n,t){let o=n.camera,l=new oe,a=new oe,f=new oe,c=new oe,r=new oe,m=new oe(0,1,0),i=new Nn,_=!0,E=66,y=0,s=!1,C=1;function te(B){B!==s&&(s=B,t&&(B?o.add(t.group):o.remove(t.group)),n.player&&n.player.setVisible&&n.player.setVisible(!B))}return{snap(){_=!0},setAspect(B){C=B},get cockpit(){return s},update(B,Me){let Y=n.player;if(!Y)return;Y.forward(c),Y.up(r);let ee=n.settings.cameraMode==="cockpit"&&Me!=="menu"&&Me!=="over"&&Y.alive!==!1;if(te(ee),Me==="menu")y+=B*.1,o.position.set(Y.position.x+Math.cos(y)*15,Y.position.y+4+Math.sin(y*.7)*2,Y.position.z+Math.sin(y)*15),o.up.set(0,1,0),o.lookAt(Y.position.x-c.x*6,Y.position.y+1,Y.position.z-c.z*6);else if(s)l.set(0,.62,-.9).applyQuaternion(Y.quaternion),o.position.copy(Y.position).add(l),o.quaternion.copy(Y.quaternion),Y.object&&Y.object.userData&&Y.object.userData.bank&&o.rotateZ(Y.object.userData.bank*.6);else{let Fe=Y.mode==="hover",nt=(Fe?14:12.5)+(Y.boosting?4:0)+Vt((Y.speed||0)/150,0,1)*2;if(a.set(0,Fe?4.4:3.4,nt).applyQuaternion(Y.quaternion),Fe&&(a.y=Math.max(a.y,3.6)),_?l.copy(a):l.lerp(a,1-Math.exp(-B*(Fe?6:7))),o.position.copy(Y.position).add(l),Fe&&n.world&&n.world.heightAt){let ut=n.world.heightAt(o.position.x,o.position.z)+2.5;o.position.y<ut&&(o.position.y=ut)}Fe?m.set(0,1,0):(m.lerp(r,_?1:1-Math.exp(-B*3)),m.lengthSq()<1e-6&&m.set(0,1,0),m.normalize()),f.copy(Y.position).addScaledVector(c,24).addScaledVector(r,1.8),o.up.copy(m),o.lookAt(f)}let Te=(s?74:66)+(Y.boosting?9:0)+Vt(((Y.speed||70)-70)/80,-.5,1)*4;C<1&&(Te=Math.min(100,Te/Math.max(.55,C)*.75)),E=_?Te:no(E,Te,4,B),Math.abs(o.fov-E)>.05&&(o.fov=E,o.updateProjectionMatrix());let Ce=n.fx;Ce&&Ce.shakeOffset&&(o.position.add(Ce.shakeOffset),Ce.shakeRoll&&o.rotateZ(Ce.shakeRoll)),_=!1}}}export{qi as a,rh as b,hl as c,mr as d,ah as e,Vt as f,no as g,as as h,pl as i,ss as j,sh as k,Ma as l,fh as m,_i as n,mh as o,bn as p,B_ as q,Al as r,wl as s,Do as t,K_ as u,Z_ as v,Q_ as w,co as x,iv as y,$l as z,ec as A,tc as B,nc as C,lv as D,cv as E,Ev as F,Rv as G,yv as H,Cv as I,Iv as J};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
